import {
  AuthEnv,
  getSessionUser,
  jsonResponse,
  normalizeEmail,
} from "../../_lib/auth";

export interface ClaimOrderCandidate {
  id: string;
  order_ref: string;
  user_id?: string | null;
  customer_email?: string | null;
  customer_phone?: string | null;
  status?: string | null;
}

export function verifyOrderClaimAccess(
  order: ClaimOrderCandidate,
  userId: string,
  userEmail: string,
  verifyContact: string
): { allowed: true } | { allowed: false; status: number; error: string } {
  if (order.user_id && String(order.user_id) !== userId) {
    return {
      allowed: false,
      status: 409,
      error: "This order is already linked to another account.",
    };
  }

  const sameAccountEmail =
    Boolean(userEmail) &&
    normalizeEmail(order.customer_email) === normalizeEmail(userEmail);

  const contactRaw = String(verifyContact || "").trim();
  const emailMatches =
    Boolean(contactRaw) &&
    Boolean(order.customer_email) &&
    normalizeEmail(contactRaw) === normalizeEmail(order.customer_email);

  const orderDigits = String(order.customer_phone || "").replace(/\D/g, "");
  const inputDigits = contactRaw.replace(/\D/g, "");
  const phoneMatches =
    orderDigits.length >= 4 &&
    inputDigits.length >= 4 &&
    orderDigits.endsWith(inputDigits.slice(-4));

  if (sameAccountEmail || emailMatches || phoneMatches) {
    return { allowed: true };
  }

  return {
    allowed: false,
    status: 403,
    error:
      "Verification failed: enter the email or last 4 phone digits used on this order.",
  };
}

export const onRequestPost: PagesFunction<AuthEnv> = async ({ request, env }) => {
  if (!env.DB) {
    return jsonResponse({ ok: false, error: "Database not configured." }, 503);
  }

  const user = await getSessionUser(request, env);
  if (!user) return jsonResponse({ ok: false, error: "Unauthorized" }, 401);

  try {
    const body = (await request.json()) as Record<string, unknown>;
    const cleanRef = String(body.orderRef || "").trim().toUpperCase();
    const verifyContact = String(body.verifyContact || "").trim();

    if (!/^EV-[A-Z0-9]{4,16}$/.test(cleanRef)) {
      return jsonResponse(
        {
          ok: false,
          error: "Enter a valid order reference starting with EV- (e.g. EV-8492A1).",
        },
        400
      );
    }

    const order = await env.DB.prepare(
      "SELECT * FROM orders WHERE upper(order_ref) = ? LIMIT 1"
    )
      .bind(cleanRef)
      .first<Record<string, unknown>>();

    if (!order) {
      return jsonResponse({ ok: false, error: "Order reference not found." }, 404);
    }

    const check = verifyOrderClaimAccess(
      {
        id: String(order.id || ""),
        order_ref: String(order.order_ref || cleanRef),
        user_id: order.user_id ? String(order.user_id) : null,
        customer_email: order.customer_email ? String(order.customer_email) : null,
        customer_phone: order.customer_phone ? String(order.customer_phone) : null,
        status: order.status ? String(order.status) : null,
      },
      user.id,
      user.email,
      verifyContact
    );

    if (!check.allowed) {
      return jsonResponse({ ok: false, error: check.error }, check.status);
    }

    const orderId = String(order.id);
    const nowIso = new Date().toISOString();

    await env.DB.prepare(
      "UPDATE orders SET user_id = ?, updated_at = ? WHERE id = ?"
    )
      .bind(user.id, nowIso, orderId)
      .run();

    await env.DB.prepare(
      `INSERT INTO order_events (id, order_id, event_type, status, message, author_role, author_name, created_at)
       VALUES (?, ?, 'order_linked', ?, ?, 'customer', ?, ?)`
    )
      .bind(
        crypto.randomUUID(),
        orderId,
        String(order.status || "new"),
        `Order ${cleanRef} linked to Patient Portal account (${user.email}).`,
        user.name || user.email,
        nowIso
      )
      .run();

    const eventsRes = await env.DB.prepare(
      "SELECT id, order_id, event_type, status, message, author_role, author_name, created_at FROM order_events WHERE order_id = ? ORDER BY created_at ASC"
    )
      .bind(orderId)
      .all<Record<string, unknown>>();

    return jsonResponse({
      ok: true,
      order: {
        ...order,
        user_id: user.id,
        updated_at: nowIso,
        events: eventsRes.results || [],
      },
    });
  } catch {
    return jsonResponse({ ok: false, error: "Failed to link order." }, 500);
  }
};
