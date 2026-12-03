import type { AuthEnv } from "./auth";

export interface ServerConversionInput {
  request: Request;
  env: AuthEnv;
  isCanada: boolean;
  isEurope?: boolean;
  isUkraine?: boolean;
  siteOrigin: string;
  orderRef: string;
  mode: string;
  productSlug: string;
  productName: string;
  totalUsd: number;
  currency: "USD" | "CAD" | "EUR" | "UAH";
  email: string;
  phone: string;
  name: string;
  notes: string;
  locale: string;
  shipping: string;
  stateOrCountry: string;
}

export const META_WELLNESS_CATEGORY = "Home Fitness & Stretching Equipment";

const SENSITIVE_HEALTH_TERM_RE =
  /(\/conditions\/|herniat|hernia|sciatica|ciatica|scoliosis|stenosis|bulging|spondylolisthesis|radiculopath|protrusion|\bpain\b|грыж|гриж|ішіас|ишиас|сколіоз|сколиоз)/i;

export function isSensitiveHealthPathOrQuery(rawUrl: string): boolean {
  if (!rawUrl) return false;
  return SENSITIVE_HEALTH_TERM_RE.test(rawUrl);
}

export function sanitizeMetaEventSourceUrl(
  rawReferer: string,
  siteOrigin: string
): string {
  const cleanOrigin = siteOrigin.replace(/\/+$/, "");
  const fallback = `${cleanOrigin}/order/`;
  const trimmed = (rawReferer || "").trim();
  if (!trimmed) return fallback;
  try {
    const parsed = new URL(trimmed);
    const fullCheck = `${parsed.pathname}${parsed.search}`;
    if (isSensitiveHealthPathOrQuery(fullCheck)) {
      return fallback;
    }
    const cleanPath = parsed.pathname.endsWith("/")
      ? parsed.pathname
      : `${parsed.pathname}/`;
    return `${parsed.origin}${cleanPath}`;
  } catch {
    return fallback;
  }
}

export function sanitizeMetaContentName(productName: string): string {
  const clean = (productName || "").trim();
  if (!clean || isSensitiveHealthPathOrQuery(clean)) {
    return "Evminov Wooden Inclined Stretching Board";
  }
  return clean;
}

export interface ServerLeadClassification {
  leadChannel:
    | "order_wizard"
    | "warranty"
    | "b2b_quote"
    | "vip_kit"
    | "quiz_plan"
    | "calc_protocol";
  ga4SpecificEvent: string;
  metaEventName: "Lead" | "CompleteRegistration" | "Purchase";
}

export function parseCookies(cookieHeader: string | null): Record<string, string> {
  const out: Record<string, string> = {};
  if (!cookieHeader) return out;
  for (const part of cookieHeader.split(";")) {
    const idx = part.indexOf("=");
    if (idx <= 0) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    if (!key) continue;
    try {
      out[key] = decodeURIComponent(val);
    } catch {
      out[key] = val;
    }
  }
  return out;
}

function hashSeedToDigits(seed: string): string {
  let h1 = 2166136261;
  let h2 = 16777619;
  for (let i = 0; i < seed.length; i++) {
    const ch = seed.charCodeAt(i);
    h1 ^= ch;
    h1 = Math.imul(h1, 16777619);
    h2 ^= ch + i;
    h2 = Math.imul(h2, 2246822519);
  }
  const part1 = String((h1 >>> 0) % 900000000 + 100000000);
  const part2 = String((h2 >>> 0) % 900000000 + 100000000);
  return `${part1}.${part2}`;
}

export function extractGaClientId(
  cookieHeader: string | null,
  fallbackSeed: string
): string {
  const cookies = parseCookies(cookieHeader);
  const ga = cookies._ga;
  if (ga) {
    const match = ga.match(/^GA\d+\.\d+\.(\d+\.\d+)$/);
    if (match?.[1]) {
      return match[1];
    }
  }
  return hashSeedToDigits(fallbackSeed || "evminov");
}

export function extractGaSessionId(
  cookieHeader: string | null,
  measurementId: string
): string | undefined {
  const cleanId = measurementId.trim().replace(/^G-/i, "");
  if (!cleanId) return undefined;
  const cookies = parseCookies(cookieHeader);
  const raw = cookies[`_ga_${cleanId}`];
  if (!raw) return undefined;

  // GS1 format: GS1.1.<sessionId>.<count>.<engaged>.<timestamp>...
  const gs1Match = raw.match(/^GS1\.\d+\.(\d+)/);
  if (gs1Match?.[1]) return gs1Match[1];

  // GS2 format: GS2.1.s<sessionId>$o1$g0$t...
  const gs2Match = raw.match(/^GS2\.\d+\.(?:[^$]*\$)*s(\d+)/);
  if (gs2Match?.[1]) return gs2Match[1];

  return undefined;
}

export function extractMetaCookies(
  cookieHeader: string | null
): { fbp?: string; fbc?: string } {
  const cookies = parseCookies(cookieHeader);
  return {
    ...(cookies._fbp ? { fbp: cookies._fbp } : {}),
    ...(cookies._fbc ? { fbc: cookies._fbc } : {}),
  };
}

export async function sha256Normalized(value: string): Promise<string> {
  const normalized = value.trim().toLowerCase();
  if (!normalized) return "";
  const bytes = new TextEncoder().encode(normalized);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export function normalizePhoneForHash(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (!digits) return "";
  if (digits.length === 10) return `1${digits}`;
  return digits;
}

export function classifyServerLead(
  mode: string,
  notes: string
): ServerLeadClassification {
  if (mode === "order_reservation") {
    return {
      leadChannel: "order_wizard",
      ga4SpecificEvent: "order_reservation_submit",
      metaEventName: "Lead",
    };
  }
  if (mode === "warranty_registration") {
    return {
      leadChannel: "warranty",
      ga4SpecificEvent: "warranty_registered",
      metaEventName: "CompleteRegistration",
    };
  }
  if (/\[B2B CLINIC/i.test(notes)) {
    return {
      leadChannel: "b2b_quote",
      ga4SpecificEvent: "b2b_clinic_quote_submit",
      metaEventName: "Lead",
    };
  }
  if (/VIP Lead Magnet/i.test(notes)) {
    return {
      leadChannel: "vip_kit",
      ga4SpecificEvent: "vip_lead_magnet_submit",
      metaEventName: "Lead",
    };
  }
  if (/Quiz Goal:/i.test(notes)) {
    return {
      leadChannel: "quiz_plan",
      ga4SpecificEvent: "quiz_plan_lead_submit",
      metaEventName: "Lead",
    };
  }
  return {
    leadChannel: "calc_protocol",
    ga4SpecificEvent: "email_protocol_lead",
    metaEventName: "Lead",
  };
}

export function extractAttributionFromNotes(
  notes: string
): Record<string, string> {
  const out: Record<string, string> = {};
  const idx = notes.indexOf("Attribution:");
  if (idx === -1) return out;
  const attrSegment = notes.slice(idx + "Attribution:".length).trim();
  for (const part of attrSegment.split("|")) {
    const trimmed = part.trim();
    const eq = trimmed.indexOf("=");
    if (eq <= 0) continue;
    const key = trimmed.slice(0, eq).trim().toLowerCase();
    const val = trimmed.slice(eq + 1).trim().slice(0, 100);
    if (!val) continue;
    if (key === "channel") out.traffic_channel = val;
    else if (key === "source") out.utm_source = val;
    else if (key === "medium") out.utm_medium = val;
    else if (key === "campaign") out.utm_campaign = val;
    else if (key === "ref") out.traffic_referrer = val;
  }
  return out;
}

const DEFAULT_GA4_MEASUREMENT_ID_US = "G-9SCC22BSS9";
const DEFAULT_GA4_MEASUREMENT_ID_CA = "G-C5BKFLJSWK";
const DEFAULT_GA4_MEASUREMENT_ID_EU = "G-YW103J2P86";
const DEFAULT_GA4_MEASUREMENT_ID_UA = "G-83DKDDNTTK";

function resolveGa4Credentials(input: ServerConversionInput): {
  measurementId: string;
  apiSecret: string;
} {
  const measurementId = String(
    (input.isUkraine
      ? input.env.GA4_MEASUREMENT_ID_UA || DEFAULT_GA4_MEASUREMENT_ID_UA
      : input.isEurope
      ? input.env.GA4_MEASUREMENT_ID_EU || DEFAULT_GA4_MEASUREMENT_ID_EU
      : input.isCanada
      ? input.env.GA4_MEASUREMENT_ID_CA || DEFAULT_GA4_MEASUREMENT_ID_CA
      : input.env.GA4_MEASUREMENT_ID || DEFAULT_GA4_MEASUREMENT_ID_US) || ""
  ).trim();
  const apiSecret = String(
    (input.isUkraine
      ? input.env.GA4_API_SECRET_UA || input.env.GA4_API_SECRET
      : input.isEurope
      ? input.env.GA4_API_SECRET_EU || input.env.GA4_API_SECRET
      : input.isCanada
      ? input.env.GA4_API_SECRET_CA || input.env.GA4_API_SECRET
      : input.env.GA4_API_SECRET) || ""
  ).trim();
  return { measurementId, apiSecret };
}

export async function sendGa4MeasurementEvent(
  input: ServerConversionInput
): Promise<{ sent: boolean; skipped?: boolean; status?: number }> {
  const { measurementId, apiSecret } = resolveGa4Credentials(input);

  if (!measurementId || !apiSecret) {
    return { sent: false, skipped: true };
  }

  const cookieHeader = input.request.headers.get("cookie");
  const clientId = extractGaClientId(cookieHeader, input.orderRef);
  const sessionId = extractGaSessionId(cookieHeader, measurementId);
  const classification = classifyServerLead(input.mode, input.notes);
  const attr = extractAttributionFromNotes(input.notes);
  const numericValue =
    Number.isFinite(input.totalUsd) && input.totalUsd > 0 ? input.totalUsd : 0;

  const sharedParams: Record<string, string | number> = {
    currency: input.currency,
    value: numericValue,
    transaction_id: input.orderRef,
    lead_channel: classification.leadChannel,
    product_slug: input.productSlug,
    shipping_mode: input.shipping,
    site_region: input.isUkraine ? "UA" : input.isEurope ? "EU" : input.isCanada ? "CA" : "US",
    locale: input.locale,
    tracking_source: "server_mp",
    engagement_time_msec: 1,
    ...attr,
  };
  if (sessionId && /^\d+$/.test(sessionId)) {
    sharedParams.session_id = Number(sessionId);
  }

  const endpoint = `https://www.google-analytics.com/mp/collect?measurement_id=${encodeURIComponent(
    measurementId
  )}&api_secret=${encodeURIComponent(apiSecret)}`;

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        client_id: clientId,
        events: [
          {
            name: classification.ga4SpecificEvent,
            params: sharedParams,
          },
          {
            name: "generate_lead",
            params: {
              ...sharedParams,
              lead_event: classification.ga4SpecificEvent,
            },
          },
        ],
      }),
    });
    return { sent: res.ok, status: res.status };
  } catch {
    return { sent: false };
  }
}

export async function sendMetaCapiEvent(
  input: ServerConversionInput
): Promise<{ sent: boolean; skipped?: boolean; status?: number }> {
  const pixelId = String(input.env.META_PIXEL_ID || "").trim();
  const accessToken = String(input.env.META_CAPI_ACCESS_TOKEN || "").trim();
  if (!pixelId || !accessToken) {
    return { sent: false, skipped: true };
  }

  const cookieHeader = input.request.headers.get("cookie");
  const { fbp, fbc } = extractMetaCookies(cookieHeader);
  const classification = classifyServerLead(input.mode, input.notes);
  const metaEventName =
    input.mode === "stripe_paid" ? "Purchase" : classification.metaEventName;

  const normalizedPhone = normalizePhoneForHash(input.phone);
  const nameParts = input.name.trim().split(/\s+/).filter(Boolean);
  const firstName = nameParts[0] || "";
  const lastName = nameParts.length > 1 ? nameParts.slice(1).join(" ") : "";

  const [emHash, phHash, fnHash, lnHash] = await Promise.all([
    sha256Normalized(input.email),
    normalizedPhone ? sha256Normalized(normalizedPhone) : Promise.resolve(""),
    firstName ? sha256Normalized(firstName) : Promise.resolve(""),
    lastName ? sha256Normalized(lastName) : Promise.resolve(""),
  ]);

  const cfIp = input.request.headers.get("cf-connecting-ip");
  const xff = input.request.headers.get("x-forwarded-for");
  const clientIp = (cfIp || (xff ? xff.split(",")[0] : "") || "").trim();
  const userAgent = (input.request.headers.get("user-agent") || "").trim();
  const referer = (input.request.headers.get("referer") || "").trim();

  const userData: Record<string, unknown> = {};
  if (emHash) userData.em = [emHash];
  if (phHash) userData.ph = [phHash];
  if (fnHash) userData.fn = [fnHash];
  if (lnHash) userData.ln = [lnHash];
  if (clientIp) userData.client_ip_address = clientIp;
  if (userAgent) userData.client_user_agent = userAgent;
  if (fbp) userData.fbp = fbp;
  if (fbc) userData.fbc = fbc;

  const eventPayload: Record<string, unknown> = {
    event_name: metaEventName,
    event_time: Math.floor(Date.now() / 1000),
    event_id: input.orderRef,
    action_source: "website",
    event_source_url: sanitizeMetaEventSourceUrl(referer, input.siteOrigin),
    user_data: userData,
    custom_data: {
      currency: input.currency,
      value:
        Number.isFinite(input.totalUsd) && input.totalUsd > 0
          ? input.totalUsd
          : 0,
      content_name: sanitizeMetaContentName(input.productName),
      content_category: META_WELLNESS_CATEGORY,
      content_ids: [input.productSlug],
      content_type: "product",
      lead_channel: classification.leadChannel,
      site_region: input.isUkraine ? "UA" : input.isEurope ? "EU" : input.isCanada ? "CA" : "US",
    },
  };

  const body: Record<string, unknown> = {
    data: [eventPayload],
  };
  const testCode = String(input.env.META_TEST_EVENT_CODE || "").trim();
  if (testCode) {
    body.test_event_code = testCode;
  }

  const endpoint = `https://graph.facebook.com/v21.0/${encodeURIComponent(
    pixelId
  )}/events?access_token=${encodeURIComponent(accessToken)}`;

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    return { sent: res.ok, status: res.status };
  } catch {
    return { sent: false };
  }
}

export async function sendGa4PurchaseEvent(
  input: ServerConversionInput
): Promise<{ sent: boolean; skipped?: boolean; status?: number }> {
  const { measurementId, apiSecret } = resolveGa4Credentials(input);
  if (!measurementId || !apiSecret) {
    return { sent: false, skipped: true };
  }

  const cookieHeader = input.request.headers.get("cookie");
  const clientId = extractGaClientId(cookieHeader, input.orderRef);
  const sessionId = extractGaSessionId(cookieHeader, measurementId);
  const attr = extractAttributionFromNotes(input.notes);
  const numericValue =
    Number.isFinite(input.totalUsd) && input.totalUsd > 0 ? input.totalUsd : 0;

  const purchaseParams: Record<string, unknown> = {
    currency: input.currency,
    value: numericValue,
    transaction_id: input.orderRef,
    shipping_tier: input.shipping,
    site_region: input.isUkraine ? "UA" : input.isEurope ? "EU" : input.isCanada ? "CA" : "US",
    locale: input.locale,
    tracking_source: "server_mp",
    engagement_time_msec: 1,
    items: [
      {
        item_id: input.productSlug || "evminov-board",
        item_name: input.productName || "Evminov Board",
        price: numericValue,
        quantity: 1,
      },
    ],
    ...attr,
  };
  if (sessionId && /^\d+$/.test(sessionId)) {
    purchaseParams.session_id = Number(sessionId);
  }

  const endpoint = `https://www.google-analytics.com/mp/collect?measurement_id=${encodeURIComponent(
    measurementId
  )}&api_secret=${encodeURIComponent(apiSecret)}`;

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        client_id: clientId,
        events: [
          {
            name: "purchase",
            params: purchaseParams,
          },
        ],
      }),
    });
    return { sent: res.ok, status: res.status };
  } catch {
    return { sent: false };
  }
}

export async function dispatchServerConversion(
  input: ServerConversionInput
): Promise<void> {
  await Promise.allSettled([
    sendGa4MeasurementEvent(input),
    sendMetaCapiEvent(input),
  ]);
}

export async function dispatchServerPurchase(
  input: ServerConversionInput
): Promise<void> {
  await Promise.allSettled([
    sendGa4PurchaseEvent(input),
    sendMetaCapiEvent({ ...input, mode: "stripe_paid" }),
  ]);
}
