import { AuthEnv, jsonResponse } from "../../_lib/auth";

export interface PromoValidationResult {
  ok: true;
  valid: boolean;
  code: string;
  discountPct: number;
  label: string;
}

const BUILTIN_PARTNER_CODES: Record<string, { discountPct: number; label: string }> = {
  EVMINOV5: { discountPct: 5, label: "Evminov Official Welcome (5% Off)" },
  PHYSIO5: { discountPct: 5, label: "Physiotherapist Partner (5% Off)" },
  CLINIC5: { discountPct: 5, label: "Partner Clinic Code (5% Off)" },
  FRIEND5: { discountPct: 5, label: "Friend Referral (5% Off)" },
  BACKCARE5: { discountPct: 5, label: "Spine Wellness Community (5% Off)" },
  CLINIC10: { discountPct: 10, label: "Partner Clinic Code (10% Off)" },
  PARTNER10: { discountPct: 10, label: "Verified Clinic Partner (10% Off)" },
};

export async function evaluatePromoCode(
  rawCode: string,
  db?: AuthEnv["DB"]
): Promise<PromoValidationResult> {
  const code = String(rawCode || "").trim().toUpperCase().slice(0, 32);
  if (!code || !/^[A-Z0-9-]{4,32}$/.test(code)) {
    return { ok: true, valid: false, code, discountPct: 0, label: "" };
  }

  if (db) {
    try {
      const row = await db
        .prepare(
          "SELECT code, discount_pct, label, active FROM promo_codes WHERE upper(code) = ? LIMIT 1"
        )
        .bind(code)
        .first<{
          code?: string;
          discount_pct?: number;
          label?: string;
          active?: number;
        }>();
      if (row && Number(row.active ?? 1) === 1 && Number(row.discount_pct || 0) > 0) {
        return {
          ok: true,
          valid: true,
          code: String(row.code || code).toUpperCase(),
          discountPct: Math.min(25, Math.max(1, Number(row.discount_pct))),
          label: String(row.label || "Partner Promo Code"),
        };
      }
    } catch {
      // Fall back to deterministic built-in rules if promo_codes table is not provisioned
    }
  }

  if (/^EV-REF-[A-Z0-9]{6}$/.test(code)) {
    return {
      ok: true,
      valid: true,
      code,
      discountPct: 5,
      label: "Friend Referral (5% Off)",
    };
  }

  if (/^EV-PT-[A-Z0-9]{4,10}$/.test(code)) {
    return {
      ok: true,
      valid: true,
      code,
      discountPct: 5,
      label: "Verified Clinic / PT Partner (5% Off)",
    };
  }

  if (/^EV-CR-[A-Z0-9]{4,10}$/.test(code)) {
    return {
      ok: true,
      valid: true,
      code,
      discountPct: 5,
      label: "Creator Partner Code (5% Off)",
    };
  }

  const builtin = BUILTIN_PARTNER_CODES[code];
  if (builtin) {
    return {
      ok: true,
      valid: true,
      code,
      discountPct: builtin.discountPct,
      label: builtin.label,
    };
  }

  return { ok: true, valid: false, code, discountPct: 0, label: "" };
}

export const onRequestGet: PagesFunction<AuthEnv> = async ({ request, env }) => {
  const url = new URL(request.url);
  const rawCode = url.searchParams.get("code") || url.searchParams.get("ref") || "";
  const result = await evaluatePromoCode(rawCode, env.DB);
  return jsonResponse(result, 200);
};
