import {
  AuthEnv,
  getRegionalEmailConfig,
  getSessionUser,
  jsonResponse,
  normalizeEmail,
} from "../../_lib/auth";
import {
  buildAbandonedCheckoutHtml,
  buildReviewRequestHtml,
  getAbandonedCheckoutEmailCopy,
  getEmailLocalePrefix,
  getReviewRequestEmailCopy,
  resolveUserPreferredEmailLocale,
} from "../../_lib/email-i18n";

interface OrderFollowupRow {
  id: string;
  order_ref: string;
  user_id?: string | null;
  customer_name?: string | null;
  customer_email?: string | null;
  product_slug?: string | null;
  product_name?: string | null;
  status?: string | null;
  locale?: string | null;
  updated_at?: string | null;
}

function deriveReferralCode(row: OrderFollowupRow): string {
  const seed = String(row.user_id || row.order_ref || row.id)
    .replace(/[^a-zA-Z0-9]/g, "")
    .toUpperCase();
  return `EV-REF-${(seed || "SPINE1").padEnd(6, "X").slice(0, 6)}`;
}

export const onRequestPost: PagesFunction<AuthEnv> = async ({ request, env }) => {
  if (!env.DB) {
    return jsonResponse({ ok: false, error: "Database unavailable" }, 503);
  }

  const adminUser = await getSessionUser(request, env);
  const cronSecret = String(env.CRON_SECRET || "").trim();
  const authHeader = request.headers.get("Authorization") || "";
  const isCronAuthorized = Boolean(cronSecret) && authHeader === `Bearer ${cronSecret}`;

  if ((!adminUser || adminUser.role !== "admin") && !isCronAuthorized) {
    return jsonResponse({ ok: false, error: "Forbidden" }, 403);
  }

  let body: {
    orderId?: string;
    batch?: boolean;
    minDaysDelivered?: number;
    minHoursPending?: number;
    followupType?: "review_request" | "abandoned_checkout";
    force?: boolean;
  } = {};
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return jsonResponse({ ok: false, error: "Invalid JSON body" }, 400);
  }

  const orderId = String(body.orderId || "").trim();
  const batch = Boolean(body.batch);
  const force = Boolean(body.force);
  const followupType: "review_request" | "abandoned_checkout" =
    body.followupType === "abandoned_checkout"
      ? "abandoned_checkout"
      : "review_request";
  const eventTypeKey =
    followupType === "abandoned_checkout"
      ? "abandoned_recovery_sent"
      : "review_request_sent";

  if (!orderId && !batch) {
    return jsonResponse({ ok: false, error: "Provide orderId or batch: true" }, 400);
  }

  let candidates: OrderFollowupRow[] = [];

  if (orderId) {
    const single = await env.DB.prepare(
      `SELECT id, order_ref, user_id, customer_name, customer_email, product_slug, product_name, status, locale, updated_at
       FROM orders
       WHERE id = ?
       LIMIT 1`
    )
      .bind(orderId)
      .first<OrderFollowupRow>();

    if (!single) {
      return jsonResponse({ ok: false, error: "Order not found" }, 404);
    }
    const email = normalizeEmail(String(single.customer_email || ""));
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return jsonResponse({ ok: false, error: "Order has no valid customer email" }, 400);
    }
    candidates = [single];
  } else if (followupType === "abandoned_checkout") {
    const hours = Math.max(1, Math.min(72, Number(body.minHoursPending) || 2));
    const upperCutoffIso = new Date(Date.now() - hours * 3_600_000).toISOString();
    const lowerCutoffIso = new Date(Date.now() - 14 * 86_400_000).toISOString();
    const res = await env.DB.prepare(
      `SELECT o.id, o.order_ref, o.user_id, o.customer_name, o.customer_email, o.product_slug, o.product_name, o.status, o.locale, o.updated_at
       FROM orders o
       WHERE o.mode = 'order_reservation'
         AND o.status IN ('new', 'pending', 'awaiting_payment')
         AND o.updated_at <= ?
         AND o.created_at >= ?
         AND NOT EXISTS (
           SELECT 1 FROM order_events e
           WHERE e.order_id = o.id AND e.event_type = 'abandoned_recovery_sent'
         )
       ORDER BY o.updated_at ASC
       LIMIT 25`
    )
      .bind(upperCutoffIso, lowerCutoffIso)
      .all<OrderFollowupRow>();
    candidates = res.results || [];
  } else {
    const days = Math.max(1, Math.min(90, Number(body.minDaysDelivered) || 14));
    const cutoffIso = new Date(Date.now() - days * 86_400_000).toISOString();
    const res = await env.DB.prepare(
      `SELECT o.id, o.order_ref, o.user_id, o.customer_name, o.customer_email, o.product_slug, o.product_name, o.status, o.locale, o.updated_at
       FROM orders o
       WHERE o.status = 'delivered'
         AND o.updated_at <= ?
         AND NOT EXISTS (
           SELECT 1 FROM order_events e
           WHERE e.order_id = o.id AND e.event_type = 'review_request_sent'
         )
       ORDER BY o.updated_at ASC
       LIMIT 25`
    )
      .bind(cutoffIso)
      .all<OrderFollowupRow>();
    candidates = res.results || [];
  }

  const emailCfg = getRegionalEmailConfig(request, env);
  const results: Array<{
    orderId: string;
    orderRef: string;
    status: "sent" | "already_sent" | "skipped_no_email" | "email_failed";
    locale?: string;
  }> = [];

  let sentCount = 0;
  let skippedCount = 0;

  for (const row of candidates) {
    const customerEmail = normalizeEmail(String(row.customer_email || ""));
    if (!customerEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail)) {
      skippedCount++;
      results.push({ orderId: row.id, orderRef: row.order_ref, status: "skipped_no_email" });
      continue;
    }

    if (orderId && !force) {
      const existingEvent = await env.DB.prepare(
        `SELECT id FROM order_events WHERE order_id = ? AND event_type = ? LIMIT 1`
      )
        .bind(row.id, eventTypeKey)
        .first<{ id: string }>();

      if (existingEvent) {
        skippedCount++;
        results.push({ orderId: row.id, orderRef: row.order_ref, status: "already_sent" });
        continue;
      }
    }

    if (!emailCfg.apiKey) {
      results.push({ orderId: row.id, orderRef: row.order_ref, status: "email_failed" });
      continue;
    }

    const effectiveLang = await resolveUserPreferredEmailLocale(env.DB, {
      userId: row.user_id,
      email: customerEmail,
      fallbackLang: row.locale,
      isUkraine: emailCfg.isUkraine,
    });
    const localePrefix = getEmailLocalePrefix(effectiveLang, emailCfg.isUkraine);
    const portalUrl = `${emailCfg.siteOrigin}${localePrefix}/portal/`;
    const referralCode = deriveReferralCode(row);
    const orderShareUrl = `${emailCfg.siteOrigin}${localePrefix}/order/?ref=${referralCode}`;
    const orderRef = String(row.order_ref || row.id);
    const productName = String(row.product_name || "Evminov Board");
    const productSlug = String(row.product_slug || "3-piece-travel-board");
    const customerName = String(row.customer_name || "").trim() || (effectiveLang === "uk" ? "Клієнт" : "Customer");
    const resumeOrderUrl = `${emailCfg.siteOrigin}${localePrefix}/order/?product=${encodeURIComponent(productSlug)}&step=1#order-form`;

    const subject =
      followupType === "abandoned_checkout"
        ? getAbandonedCheckoutEmailCopy(effectiveLang, emailCfg).subject(orderRef)
        : getReviewRequestEmailCopy(effectiveLang, emailCfg).subject(orderRef);
    const html =
      followupType === "abandoned_checkout"
        ? buildAbandonedCheckoutHtml({
            lang: effectiveLang,
            cfg: emailCfg,
            customerName,
            orderRef,
            productName,
            resumeOrderUrl,
          })
        : buildReviewRequestHtml({
            lang: effectiveLang,
            cfg: emailCfg,
            customerName,
            orderRef,
            productName,
            referralCode,
            portalUrl,
            orderShareUrl,
          });
    const threadId = `<order-${orderRef.toLowerCase()}@${emailCfg.threadDomain}>`;

    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${emailCfg.apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: emailCfg.fromOrders,
        to: [customerEmail],
        reply_to: emailCfg.replyTo || emailCfg.ordersEmail,
        subject,
        headers: {
          "In-Reply-To": threadId,
          References: threadId,
        },
        html,
      }),
    });

    if (!resendRes.ok) {
      results.push({
        orderId: row.id,
        orderRef,
        status: "email_failed",
        locale: effectiveLang,
      });
      continue;
    }

    const authorName = adminUser?.role === "admin"
      ? adminUser.name || adminUser.email
      : "Automated Follow-up";

    const eventNote =
      followupType === "abandoned_checkout"
        ? `Sent abandoned checkout recovery email (${effectiveLang}).`
        : `Sent post-delivery review & photo check-in (${effectiveLang}, ref: ${referralCode}).`;

    await env.DB.prepare(
      `INSERT INTO order_events (id, order_id, event_type, status, message, author_role, author_name, created_at)
       VALUES (?, ?, ?, ?, ?, 'admin', ?, ?)`
    )
      .bind(
        crypto.randomUUID(),
        row.id,
        eventTypeKey,
        String(row.status || (followupType === "abandoned_checkout" ? "pending" : "delivered")),
        eventNote,
        authorName,
        new Date().toISOString()
      )
      .run();

    sentCount++;
    results.push({
      orderId: row.id,
      orderRef,
      status: "sent",
      locale: effectiveLang,
    });
  }

  return jsonResponse({
    ok: true,
    sentCount,
    skippedCount,
    results,
  });
};
