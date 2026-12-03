import {
  AuthEnv,
  getRegionalEmailConfig,
  jsonResponse,
  sendTelegramAdminAlert,
} from "../_lib/auth";
import { dispatchServerPurchase } from "../_lib/server-analytics";

const STRIPE_TOLERANCE_SECONDS = 300;

function constantTimeEqualHex(a: string, b: string): boolean {
  if (a.length !== b.length || a.length === 0) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

export async function verifyStripeSignature(
  rawBody: string,
  signatureHeader: string | null,
  webhookSecret: string,
  nowSeconds: number = Math.floor(Date.now() / 1000)
): Promise<boolean> {
  if (!signatureHeader || !webhookSecret) return false;

  let timestamp = 0;
  const v1Signatures: string[] = [];

  for (const part of signatureHeader.split(",")) {
    const idx = part.indexOf("=");
    if (idx <= 0) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    if (key === "t") {
      const parsed = Number(val);
      if (Number.isFinite(parsed)) timestamp = parsed;
    } else if (key === "v1" && val) {
      v1Signatures.push(val.toLowerCase());
    }
  }

  if (!timestamp || v1Signatures.length === 0) return false;
  if (Math.abs(nowSeconds - timestamp) > STRIPE_TOLERANCE_SECONDS) {
    return false;
  }

  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(webhookSecret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const signedBuffer = await crypto.subtle.sign(
    "HMAC",
    key,
    encoder.encode(`${timestamp}.${rawBody}`)
  );
  const expectedHex = Array.from(new Uint8Array(signedBuffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");

  return v1Signatures.some((sig) => constantTimeEqualHex(sig, expectedHex));
}

interface StripeSessionPayload {
  id?: string;
  amount_total?: number | null;
  currency?: string | null;
  payment_intent?: string | null;
  customer_email?: string | null;
  customer_details?: {
    email?: string | null;
    name?: string | null;
    phone?: string | null;
  } | null;
  metadata?: Record<string, string | undefined> | null;
}

interface OrderRow {
  id: string;
  order_ref: string;
  customer_name?: string | null;
  customer_email?: string | null;
  customer_phone?: string | null;
  product_slug?: string | null;
  product_name?: string | null;
  shipping_method?: string | null;
  state_or_country?: string | null;
  customer_notes?: string | null;
  locale?: string | null;
  total_usd?: number | null;
}

export const onRequestPost: PagesFunction<AuthEnv> = async ({
  request,
  env,
}) => {
  const webhookSecret = String(env.STRIPE_WEBHOOK_SECRET || "").trim();
  if (!webhookSecret) {
    return jsonResponse(
      { ok: false, error: "Stripe webhook secret not configured" },
      503
    );
  }

  const rawBody = await request.text();
  const sigHeader = request.headers.get("stripe-signature");
  const isValidSig = await verifyStripeSignature(
    rawBody,
    sigHeader,
    webhookSecret
  );
  if (!isValidSig) {
    return jsonResponse({ ok: false, error: "Invalid Stripe signature" }, 400);
  }

  let event: {
    id?: string;
    type?: string;
    data?: { object?: StripeSessionPayload };
  };
  try {
    event = JSON.parse(rawBody) as typeof event;
  } catch {
    return jsonResponse({ ok: false, error: "Invalid JSON payload" }, 400);
  }

  if (
    event.type !== "checkout.session.completed" &&
    event.type !== "checkout.session.async_payment_succeeded"
  ) {
    return jsonResponse({ received: true, ignored: true });
  }

  const session = event.data?.object || {};
  const orderRef = String(session.metadata?.order_ref || "").trim();
  const rawCurrency = String(session.currency || "usd").toUpperCase();
  const currency: "USD" | "CAD" | "EUR" | "UAH" =
    rawCurrency === "CAD" || rawCurrency === "EUR" || rawCurrency === "UAH"
      ? rawCurrency
      : "USD";
  const amountTotal =
    typeof session.amount_total === "number" && Number.isFinite(session.amount_total)
      ? Math.round((session.amount_total / 100) * 100) / 100
      : 0;

  let orderRow: OrderRow | null = null;
  let alreadyProcessed = false;

  if (env.DB && orderRef) {
    orderRow = await env.DB.prepare(
      `SELECT id, order_ref, customer_name, customer_email, customer_phone,
              product_slug, product_name, shipping_method, state_or_country,
              customer_notes, locale, total_usd
       FROM orders
       WHERE order_ref = ?
       LIMIT 1`
    )
      .bind(orderRef)
      .first<OrderRow>();

    if (orderRow) {
      const existingPaid = await env.DB.prepare(
        `SELECT id FROM order_events WHERE order_id = ? AND event_type = 'stripe_payment_succeeded' LIMIT 1`
      )
        .bind(orderRow.id)
        .first<{ id: string }>();

      if (existingPaid) {
        alreadyProcessed = true;
      } else {
        const nowIso = new Date().toISOString();
        const paymentIntent = String(session.payment_intent || session.id || "");
        await env.DB.prepare(
          `UPDATE orders SET status = 'paid', updated_at = ? WHERE id = ?`
        )
          .bind(nowIso, orderRow.id)
          .run();

        await env.DB.prepare(
          `INSERT INTO order_events (id, order_id, event_type, status, message, author_role, author_name, created_at)
           VALUES (?, ?, 'stripe_payment_succeeded', 'paid', ?, 'system', 'Stripe Webhook', ?)`
        )
          .bind(
            crypto.randomUUID(),
            orderRow.id,
            `Stripe payment confirmed (${currency} ${amountTotal.toFixed(2)}, ref: ${paymentIntent}).`,
            nowIso
          )
          .run();
      }
    }
  }

  if (alreadyProcessed) {
    return jsonResponse({ received: true, deduplicated: true, orderRef });
  }

  const emailCfg = getRegionalEmailConfig(request, env);
  const customerEmail = String(
    session.customer_details?.email ||
      session.customer_email ||
      orderRow?.customer_email ||
      ""
  ).trim();
  const customerName = String(
    session.customer_details?.name || orderRow?.customer_name || ""
  ).trim();
  const customerPhone = String(
    session.customer_details?.phone || orderRow?.customer_phone || ""
  ).trim();
  const effectiveTotal =
    amountTotal > 0 ? amountTotal : Number(orderRow?.total_usd || 0);
  const effectiveRef = orderRef || String(session.id || "STRIPE-PAID");

  const sideEffects: Array<Promise<unknown>> = [
    dispatchServerPurchase({
      request,
      env,
      isCanada: emailCfg.isCanada,
      isEurope: emailCfg.isEurope,
      isUkraine: emailCfg.isUkraine,
      siteOrigin: emailCfg.siteOrigin,
      orderRef: effectiveRef,
      mode: "stripe_paid",
      productSlug: String(orderRow?.product_slug || "evminov-board"),
      productName: String(orderRow?.product_name || "Evminov Board"),
      totalUsd: effectiveTotal,
      currency,
      email: customerEmail,
      phone: customerPhone,
      name: customerName,
      notes: String(orderRow?.customer_notes || ""),
      locale: String(orderRow?.locale || (emailCfg.isUkraine ? "uk" : "en")),
      shipping: String(orderRow?.shipping_method || "direct"),
      stateOrCountry: String(orderRow?.state_or_country || ""),
    }),
  ];

  if (env.TELEGRAM_BOT_TOKEN?.trim() && env.TELEGRAM_CHAT_ID?.trim()) {
    sideEffects.push(
      sendTelegramAdminAlert(
        env,
        [
          `💳 ОПЛАЧЕНО в Stripe (${emailCfg.region}) — ${effectiveRef}`,
          `Сума: ${effectiveTotal.toFixed(2)} ${currency}`,
          orderRow?.product_name ? `Товар: ${orderRow.product_name}` : "",
          customerName ? `Клієнт: ${customerName}` : "",
          customerEmail ? `Email: ${customerEmail}` : "",
          `Адмінка: ${emailCfg.siteOrigin}/admin/`,
        ]
          .filter(Boolean)
          .join("\n")
      )
    );
  }

  await Promise.allSettled(sideEffects);

  return jsonResponse({
    received: true,
    orderRef: effectiveRef,
    paid: true,
    currency,
    value: effectiveTotal,
  });
};
