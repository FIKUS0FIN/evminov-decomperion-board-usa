import { REGION_CONFIG } from "@/lib/region-config";

type ClarityFn = ((command: string, ...args: unknown[]) => void) & {
  q?: IArguments[];
};

type WindowWithAnalytics = Window & {
  dataLayer?: Record<string, unknown>[];
  clarity?: ClarityFn;
};

export const GTM_ID =
  process.env.NEXT_PUBLIC_GTM_ID ||
  (REGION_CONFIG.region === "EU"
    ? "GTM-NKCTD2XB"
    : REGION_CONFIG.region === "UA"
    ? "GTM-TQ3RZ5L8"
    : "");
export const CLARITY_ID_US = "zk40l7z943";
export const CLARITY_ID_CA = "zkpynx0qn8";
export const CLARITY_ID_EU = "zmrdbm8et5";
export const CLARITY_ID_UA = "zmrq94uxv3";

export const CLARITY_ID =
  process.env.NEXT_PUBLIC_CLARITY_ID ||
  (REGION_CONFIG.region === "CA"
    ? CLARITY_ID_CA
    : REGION_CONFIG.region === "EU"
    ? CLARITY_ID_EU
    : REGION_CONFIG.region === "UA"
    ? CLARITY_ID_UA
    : CLARITY_ID_US);

export function resolveClarityId(hostname?: string, pathname?: string): string {
  const rawHost =
    hostname ?? (typeof window !== "undefined" ? window.location.hostname : "");
  const rawPath =
    pathname ?? (typeof window !== "undefined" ? window.location.pathname : "");
  const lowerHost = rawHost.trim().toLowerCase();
  const lowerPath = rawPath.trim().toLowerCase();

  if (
    !lowerHost ||
    lowerHost.endsWith(".pages.dev") ||
    lowerHost === "localhost" ||
    lowerHost === "127.0.0.1" ||
    lowerPath === "/admin" ||
    lowerPath.startsWith("/admin/")
  ) {
    return "";
  }

  if (lowerHost === "evminovusa.com" || lowerHost === "www.evminovusa.com") {
    return CLARITY_ID_US;
  }
  if (lowerHost === "evminovcanada.com" || lowerHost === "www.evminovcanada.com") {
    return CLARITY_ID_CA;
  }
  if (lowerHost === "evminov.shop" || lowerHost === "www.evminov.shop") {
    return CLARITY_ID_EU;
  }
  if (
    lowerHost === "evminovsboard.kyiv.ua" ||
    lowerHost === "www.evminovsboard.kyiv.ua"
  ) {
    return CLARITY_ID_UA;
  }

  return "";
}
export const CF_ANALYTICS_TOKEN_US = "98efbc9e09aa4777b3b2406b1bf00c77";
export const CF_ANALYTICS_TOKEN_CA = "6159e1358fd9402e8d5bc996210b22e3";
export const CF_ANALYTICS_TOKEN_EU = process.env.NEXT_PUBLIC_CF_ANALYTICS_TOKEN_EU || "";
export const CF_ANALYTICS_TOKEN_UA = process.env.NEXT_PUBLIC_CF_ANALYTICS_TOKEN_UA || "";
export const CF_ANALYTICS_TOKEN =
  process.env.NEXT_PUBLIC_CF_ANALYTICS_TOKEN ||
  (REGION_CONFIG.region === "EU"
    ? CF_ANALYTICS_TOKEN_EU
    : REGION_CONFIG.region === "UA"
    ? CF_ANALYTICS_TOKEN_UA
    : REGION_CONFIG.region === "CA"
    ? CF_ANALYTICS_TOKEN_CA
    : CF_ANALYTICS_TOKEN_US);

export function resolveCloudflareAnalyticsToken(hostname?: string): string {
  const rawHost =
    hostname ?? (typeof window !== "undefined" ? window.location.hostname : "");
  const lower = rawHost.trim().toLowerCase();
  if (!lower) return "";

  if (
    lower === "evminovsboard.kyiv.ua" ||
    lower === "www.evminovsboard.kyiv.ua" ||
    lower === "evminov-decompression-board-ua.pages.dev" ||
    lower.endsWith(".evminov-decompression-board-ua.pages.dev")
  ) {
    return process.env.NEXT_PUBLIC_CF_ANALYTICS_TOKEN_UA || CF_ANALYTICS_TOKEN_UA;
  }

  if (
    lower === "evminov.shop" ||
    lower === "www.evminov.shop" ||
    lower === "evminov-decompression-board-eu.pages.dev" ||
    lower.endsWith(".evminov-decompression-board-eu.pages.dev")
  ) {
    return process.env.NEXT_PUBLIC_CF_ANALYTICS_TOKEN_EU || CF_ANALYTICS_TOKEN_EU;
  }

  if (
    lower === "evminovcanada.com" ||
    lower === "www.evminovcanada.com" ||
    lower === "evminov-decompression-board-ca.pages.dev" ||
    lower.endsWith(".evminov-decompression-board-ca.pages.dev")
  ) {
    return process.env.NEXT_PUBLIC_CF_ANALYTICS_TOKEN_CA || CF_ANALYTICS_TOKEN_CA;
  }

  if (
    lower === "evminovusa.com" ||
    lower === "www.evminovusa.com" ||
    lower === "evminov-decompression-board-usa.pages.dev" ||
    lower.endsWith(".evminov-decompression-board-usa.pages.dev")
  ) {
    return process.env.NEXT_PUBLIC_CF_ANALYTICS_TOKEN || CF_ANALYTICS_TOKEN_US;
  }

  return "";
}

const ATTRIBUTION_KEY = "evminov_attribution_v1";
const FIRST_TOUCH_KEY = "evminov_attribution_first_v1";
const FIRST_TOUCH_TTL_MS = 30 * 24 * 60 * 60 * 1000;
const REFERRAL_CODE_KEY = "evminov_referral_code_v1";
const INTENT_KEY = "evminov_intent_v1";

export const CROSS_DOMAIN_HOSTS = [
  "evminovusa.com",
  "evminovcanada.com",
  "evminov.shop",
  "evminovsboard.kyiv.ua",
] as const;

export function captureReferralCodeFromUrl(): string | null {
  if (typeof window === "undefined") return null;
  try {
    const params = new URLSearchParams(window.location.search);
    const raw = (params.get("ref") || params.get("promo") || "").trim().toUpperCase();
    if (/^[A-Z0-9-]{4,32}$/.test(raw)) {
      window.localStorage.setItem(
        REFERRAL_CODE_KEY,
        JSON.stringify({ code: raw, expiresAt: Date.now() + FIRST_TOUCH_TTL_MS })
      );
      return raw;
    }
  } catch {
    // ignore storage errors
  }
  return getStoredReferralCode();
}

export function getStoredReferralCode(): string | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(REFERRAL_CODE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { code?: string; expiresAt?: number };
    if (!parsed?.code || typeof parsed.expiresAt !== "number" || Date.now() > parsed.expiresAt) {
      window.localStorage.removeItem(REFERRAL_CODE_KEY);
      return null;
    }
    return parsed.code;
  } catch {
    return null;
  }
}
const CLICK_DEDUP_WINDOW_MS = 350;

let sessionStartMs = typeof performance !== "undefined" ? performance.now() : 0;

export function resetForegroundClock(): void {
  sessionStartMs = typeof performance !== "undefined" ? performance.now() : 0;
}

export function getTotalForegroundTime(): number {
  if (typeof performance === "undefined") return 0;
  return Math.max(0, Math.round(performance.now() - sessionStartMs));
}

export type TrafficChannel =
  | "paid_search"
  | "paid_social"
  | "ai_referral"
  | "organic_search"
  | "social"
  | "referral"
  | "direct";

export interface AttributionSnapshot {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  gclid?: string;
  fbclid?: string;
  msclkid?: string;
  referrer?: string;
  landing_path?: string;
  traffic_channel?: TrafficChannel;
  first_touch_source?: string;
  first_touch_landing?: string;
  captured_at?: string;
}

interface FirstTouchRecord {
  source: string;
  landing: string;
  expiresAt: number;
}

export function classifyTrafficChannel(
  snapshot: AttributionSnapshot
): TrafficChannel {
  const medium = snapshot.utm_medium || "";
  const source = snapshot.utm_source || "";
  const referrer = snapshot.referrer || "";

  if (
    snapshot.gclid ||
    snapshot.msclkid ||
    /cpc|ppc|paid_search|sem/i.test(medium)
  ) {
    return "paid_search";
  }

  if (
    snapshot.fbclid ||
    /paid_social|social_ads|meta|fb_ads/i.test(medium)
  ) {
    return "paid_social";
  }

  if (
    /chatgpt\.com|chat\.openai\.com|perplexity\.ai|claude\.ai|gemini\.google\.com|copilot\.microsoft\.com|you\.com|phind\.com/i.test(
      referrer
    ) ||
    /chatgpt\.com|chat\.openai\.com|perplexity\.ai|claude\.ai|gemini\.google\.com|copilot\.microsoft\.com|you\.com|phind\.com/i.test(
      source
    )
  ) {
    return "ai_referral";
  }

  if (
    /google\.|bing\.|duckduckgo\.|yahoo\.|ecosia\.|search\.brave\./i.test(
      referrer
    )
  ) {
    return "organic_search";
  }

  if (
    /facebook\.|instagram\.|youtube\.|youtu\.be|tiktok\.|reddit\.|linkedin\.|x\.com|t\.co|pinterest\./i.test(
      referrer
    )
  ) {
    return "social";
  }

  if (referrer) {
    return "referral";
  }

  return "direct";
}

function readFirstTouch(): FirstTouchRecord | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(FIRST_TOUCH_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as FirstTouchRecord;
    if (!parsed || typeof parsed.expiresAt !== "number" || Date.now() > parsed.expiresAt) {
      window.localStorage.removeItem(FIRST_TOUCH_KEY);
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function captureAttributionFromUrl(): AttributionSnapshot | null {
  if (typeof window === "undefined") return null;
  try {
    const existingRaw = window.sessionStorage.getItem(ATTRIBUTION_KEY);
    const existing: AttributionSnapshot = existingRaw
      ? (JSON.parse(existingRaw) as AttributionSnapshot)
      : {};

    const params = new URLSearchParams(window.location.search);
    const keys: Array<
      keyof Pick<
        AttributionSnapshot,
        | "utm_source"
        | "utm_medium"
        | "utm_campaign"
        | "utm_term"
        | "utm_content"
        | "gclid"
        | "fbclid"
        | "msclkid"
      >
    > = [
      "utm_source",
      "utm_medium",
      "utm_campaign",
      "utm_term",
      "utm_content",
      "gclid",
      "fbclid",
      "msclkid",
    ];

    const updated: AttributionSnapshot = { ...existing };
    for (const k of keys) {
      const val = params.get(k);
      if (val) updated[k] = val.slice(0, 120);
    }

    if (!updated.landing_path) {
      updated.landing_path = window.location.pathname;
    }
    if (!updated.referrer && document.referrer) {
      try {
        const refUrl = new URL(document.referrer);
        if (
          !refUrl.hostname.includes("evminovusa.com") &&
          !refUrl.hostname.includes("evminovcanada.com") &&
          !refUrl.hostname.includes("evminov.shop") &&
          !refUrl.hostname.includes("evminovsboard.kyiv.ua")
        ) {
          updated.referrer = refUrl.hostname.slice(0, 120);
        }
      } catch {
        // ignore invalid referrer
      }
    }

    updated.traffic_channel = classifyTrafficChannel(updated);
    if (!updated.captured_at) {
      updated.captured_at = new Date().toISOString();
    }

    const derivedSource =
      updated.utm_source || updated.referrer || updated.traffic_channel || "direct";

    let firstTouch = readFirstTouch();
    if (!firstTouch) {
      firstTouch = {
        source: derivedSource.slice(0, 120),
        landing: (updated.landing_path || window.location.pathname).slice(0, 180),
        expiresAt: Date.now() + FIRST_TOUCH_TTL_MS,
      };
      try {
        window.localStorage.setItem(FIRST_TOUCH_KEY, JSON.stringify(firstTouch));
      } catch {
        // ignore storage restrictions
      }
    }

    updated.first_touch_source = firstTouch.source;
    updated.first_touch_landing = firstTouch.landing;

    window.sessionStorage.setItem(ATTRIBUTION_KEY, JSON.stringify(updated));
    return updated;
  } catch {
    return null;
  }
}

function readAttributionSnapshot(): AttributionSnapshot | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(ATTRIBUTION_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as AttributionSnapshot;
  } catch {
    return null;
  }
}

export function getAttributionPayload(): Record<string, string> {
  if (typeof window === "undefined") return {};
  const data = readAttributionSnapshot();
  if (!data) return {};

  const paidClickId = data.gclid
    ? "gclid"
    : data.fbclid
    ? "fbclid"
    : data.msclkid
    ? "msclkid"
    : "none";

  const payload: Record<string, string> = {};
  if (data.traffic_channel) payload.traffic_channel = data.traffic_channel;
  if (data.utm_source) payload.utm_source = data.utm_source;
  if (data.utm_medium) payload.utm_medium = data.utm_medium;
  if (data.utm_campaign) payload.utm_campaign = data.utm_campaign;
  if (data.referrer) payload.referrer = data.referrer;
  if (data.landing_path) payload.landing_path = data.landing_path;
  payload.paid_click_id = paidClickId;
  if (data.first_touch_source) {
    payload.first_touch_source = data.first_touch_source;
  }
  const refCode = getStoredReferralCode();
  if (refCode) {
    payload.referral_code = refCode;
  }
  return payload;
}

export function getAttributionSummary(): string {
  if (typeof window === "undefined") return "";
  const data = readAttributionSnapshot();
  if (!data) return "";
  const parts = [
    data.traffic_channel ? `channel=${data.traffic_channel}` : "",
    data.utm_source ? `source=${data.utm_source}` : "",
    data.utm_medium ? `medium=${data.utm_medium}` : "",
    data.utm_campaign ? `campaign=${data.utm_campaign}` : "",
    data.gclid ? "gclid=present" : "",
    data.fbclid ? "fbclid=present" : "",
    data.msclkid ? "msclkid=present" : "",
    data.referrer ? `ref=${data.referrer}` : "",
    data.landing_path ? `landing=${data.landing_path}` : "",
    data.first_touch_source ? `first=${data.first_touch_source}` : "",
  ].filter(Boolean);
  return parts.join(" | ");
}

const FORBIDDEN_PII_KEYS = new Set([
  "email",
  "phone",
  "customer_email",
  "customer_phone",
  "name",
  "customer_name",
  "full_name",
  "address",
  "street",
  "password",
  "zip",
  "postal_code",
]);

function sanitizeEventParams(
  eventName: string,
  params?: Record<string, unknown>
): Record<string, unknown> | undefined {
  if (!params) return undefined;
  const cleaned: Record<string, unknown> = {};
  for (const [key, val] of Object.entries(params)) {
    const lower = key.toLowerCase();
    if (lower === "email_address" && eventName !== "click_email") continue;
    if (lower === "phone_number" && eventName !== "click_phone") continue;
    if (FORBIDDEN_PII_KEYS.has(lower)) continue;
    if (val !== undefined) {
      cleaned[key] = val;
    }
  }
  return cleaned;
}

const DEDUP_CLICK_EVENTS = new Set([
  "click_whatsapp",
  "click_telegram",
  "click_phone",
  "click_email",
  "click_order_cta",
  "click_portal",
  "click_state_shipping",
  "click_external",
  "click_calculator_cta",
  "click_b2b_cta",
  "click_hsa_lmn_cta",
  "store_region_switch",
  "language_switch",
]);

const recentClickMap = new Map<string, number>();

function isDuplicateClick(
  eventName: string,
  params?: Record<string, unknown>
): boolean {
  if (!DEDUP_CLICK_EVENTS.has(eventName)) return false;
  const targetKey = String(
    params?.location ||
      params?.target_url ||
      params?.external_url ||
      params?.whatsapp_url ||
      params?.telegram_url ||
      params?.phone_number ||
      params?.email_address ||
      params?.state_slug ||
      params?.target_store ||
      params?.target_locale ||
      params?.click_location ||
      "default"
  );
  const dedupKey = `${eventName}:${targetKey}`;
  const now = Date.now();
  const last = recentClickMap.get(dedupKey);
  if (last !== undefined && now - last < CLICK_DEDUP_WINDOW_MS) {
    return true;
  }
  recentClickMap.set(dedupKey, now);
  if (recentClickMap.size > 50) {
    for (const [k, ts] of recentClickMap.entries()) {
      if (now - ts >= CLICK_DEDUP_WINDOW_MS) {
        recentClickMap.delete(k);
      }
    }
  }
  return false;
}

type IntentTier = "cold" | "warm" | "hot" | "converted";

interface IntentState {
  score: number;
  signals: string[];
  tier?: IntentTier;
}

const CONVERSION_INTENT_EVENTS = new Set([
  "generate_lead",
  "order_reservation_submit",
  "purchase",
  "click_whatsapp",
  "click_telegram",
  "click_phone",
]);

const STATIC_INTENT_WEIGHTS: Record<string, number> = {
  view_item: 10,
  video_play: 10,
  hsa_savings_toggle: 15,
  calculator_engage: 15,
  calculator_complete: 20,
  quiz_step_select: 15,
  ai_chat_open: 15,
  ai_chat_message: 25,
  ai_chat_photo_upload: 35,
  lead_form_start: 25,
  begin_checkout: 30,
  add_shipping_info: 35,
  add_payment_info: 45,
};

function computeIntentTier(score: number): IntentTier {
  if (score >= 100) return "converted";
  if (score >= 50) return "hot";
  if (score >= 20) return "warm";
  return "cold";
}

function advanceIntentScore(
  eventName: string,
  params?: Record<string, unknown>
): void {
  if (typeof window === "undefined") return;
  try {
    let signalKey = eventName;
    let delta = 0;

    if (CONVERSION_INTENT_EVENTS.has(eventName)) {
      delta = 100;
    } else if (eventName === "order_step_view") {
      const stepNum = Number(params?.step);
      if (stepNum === 2) {
        signalKey = "order_step_view:2";
        delta = 15;
      } else if (stepNum === 3) {
        signalKey = "order_step_view:3";
        delta = 30;
      } else if (stepNum === 4) {
        signalKey = "order_step_view:4";
        delta = 40;
      }
    } else if (STATIC_INTENT_WEIGHTS[eventName]) {
      delta = STATIC_INTENT_WEIGHTS[eventName];
    }

    if (delta === 0) return;

    const raw = window.sessionStorage.getItem(INTENT_KEY);
    const state: IntentState = raw
      ? (JSON.parse(raw) as IntentState)
      : { score: 0, signals: [], tier: "cold" };

    if (!Array.isArray(state.signals)) state.signals = [];
    const prevTier: IntentTier = state.tier || computeIntentTier(state.score || 0);

    if (CONVERSION_INTENT_EVENTS.has(eventName)) {
      if (state.score < 100) {
        state.score = 100;
      }
      if (!state.signals.includes(signalKey)) {
        state.signals.push(signalKey);
      }
    } else if (!state.signals.includes(signalKey)) {
      state.signals.push(signalKey);
      state.score = (state.score || 0) + delta;
    } else {
      return;
    }

    const nextTier = computeIntentTier(state.score);
    state.tier = nextTier;
    window.sessionStorage.setItem(INTENT_KEY, JSON.stringify(state));

    if (nextTier !== prevTier) {
      setClarityTag("lead_intent_tier", nextTier);
    }
  } catch {
    // ignore storage errors
  }
}

export function resetAnalyticsStateForTests(): void {
  recentClickMap.clear();
  if (typeof window !== "undefined") {
    try {
      window.sessionStorage.removeItem(ATTRIBUTION_KEY);
      window.sessionStorage.removeItem(INTENT_KEY);
      window.localStorage.removeItem(FIRST_TOUCH_KEY);
    } catch {
      // ignore
    }
  }
}

const CLARITY_BRIDGED_EVENTS = new Set([
  // Conversions & Leads
  "generate_lead",
  "order_reservation_submit",
  "stripe_checkout_redirect",
  "purchase",
  "vip_lead_magnet_submit",
  "quiz_plan_lead_submit",
  "email_protocol_lead",
  "b2b_clinic_quote_submit",
  "lmn_template_print",
  "lmn_template_copy",
  "warranty_registered",
  "click_whatsapp",
  "click_telegram",
  "click_phone",
  "click_email",
  "sign_up",
  // Checkout, Auth & Friction
  "begin_checkout",
  "order_step_view",
  "order_option_select",
  "add_to_cart",
  "add_shipping_info",
  "add_payment_info",
  "order_validation_error",
  "order_reservation_error",
  "lead_form_start",
  "lead_form_error",
  "auth_gate_view",
  "auth_google_click",
  "login",
  "auth_error",
  // Product, Quiz, Calculator, AI Chat & Discovery
  "view_item",
  "select_item_variant",
  "hsa_savings_toggle",
  "calculator_engage",
  "calculator_complete",
  "calculator_share",
  "quiz_step_select",
  "quiz_cta_click",
  "b2b_tier_select",
  "b2b_roi_interact",
  "ai_chat_open",
  "ai_chat_message",
  "ai_chat_photo_upload",
  "ai_chat_voice_input",
  "ai_chat_recommendation_shown",
  "ai_chat_order_click",
  "video_play",
  "voice_input_complete",
  "shipping_estimator_select",
  "guide_filter_select",
  "site_search",
  // Navigation, Portal & System
  "click_order_cta",
  "click_calculator_cta",
  "click_b2b_cta",
  "click_hsa_lmn_cta",
  "click_portal",
  "click_state_shipping",
  "click_external",
  "store_region_switch",
  "language_switch",
  "portal_profile_activated",
  "portal_order_linked",
  "portal_operator_message",
  "portal_receipt_print",
  "portal_profile_saved",
  "portal_comfort_logged",
  "portal_timer_start",
  "review_copy_click",
  "page_not_found",
  "js_error",
]);

const CLARITY_PRIORITY_UPGRADE_EVENTS = new Set([
  // All conversions & leads
  "generate_lead",
  "order_reservation_submit",
  "stripe_checkout_redirect",
  "purchase",
  "vip_lead_magnet_submit",
  "quiz_plan_lead_submit",
  "email_protocol_lead",
  "b2b_clinic_quote_submit",
  "lmn_template_print",
  "lmn_template_copy",
  "warranty_registered",
  "click_whatsapp",
  "click_telegram",
  "click_phone",
  "click_email",
  "sign_up",
  // High-intent checkout, AI, friction & errors
  "begin_checkout",
  "add_shipping_info",
  "add_payment_info",
  "order_validation_error",
  "order_reservation_error",
  "lead_form_error",
  "auth_error",
  "ai_chat_message",
  "ai_chat_photo_upload",
  "ai_chat_order_click",
  "js_error",
]);

export function ensureClarityQueue(): ClarityFn | null {
  if (typeof window === "undefined") return null;
  const win = window as WindowWithAnalytics;
  if (typeof win.clarity !== "function") {
    const clarityFn = function () {
      // eslint-disable-next-line prefer-rest-params
      (clarityFn.q = clarityFn.q || []).push(arguments);
    } as ClarityFn;
    win.clarity = clarityFn;
  }
  return win.clarity;
}

export function setClarityTag(
  key: string,
  value: string | number | boolean
): void {
  if (typeof window === "undefined") return;
  try {
    const clarity = ensureClarityQueue();
    if (clarity) clarity("set", key, String(value));
  } catch {
    // ignore
  }
}

function bridgeEventToClarity(
  eventName: string,
  params?: Record<string, unknown>
): void {
  try {
    const clarity = ensureClarityQueue();
    if (clarity && CLARITY_BRIDGED_EVENTS.has(eventName)) {
      clarity("event", eventName);
      if (CLARITY_PRIORITY_UPGRADE_EVENTS.has(eventName)) {
        clarity("upgrade", eventName);
      }
      if (params) {
        if (params.product_slug) {
          clarity("set", "product_slug", String(params.product_slug));
        }
        if (params.state_code) {
          clarity("set", "us_state", String(params.state_code));
        }
        if (params.locale) {
          clarity("set", "page_locale", String(params.locale));
        }
        if (params.board_width) {
          clarity("set", "board_width", String(params.board_width));
        }
        if (params.shipping_mode) {
          clarity("set", "shipping_mode", String(params.shipping_mode));
        }
        if (params.lead_channel) {
          clarity("set", "lead_channel", String(params.lead_channel));
        }
        if (params.quiz_goal) {
          clarity("set", "quiz_goal", String(params.quiz_goal));
        }
      }
    }
  } catch {
    // ignore
  }
}

function emitGTMEvent(
  eventName: string,
  eventParams?: Record<string, unknown>
): boolean {
  if (typeof window === "undefined") return false;
  const sanitized = sanitizeEventParams(eventName, eventParams);
  if (isDuplicateClick(eventName, sanitized)) return false;

  const win = window as WindowWithAnalytics;
  win.dataLayer = win.dataLayer || [];
  win.dataLayer.push({
    event: eventName,
    ...sanitized,
  });

  bridgeEventToClarity(eventName, sanitized);
  advanceIntentScore(eventName, sanitized);
  return true;
}

export function sendGTMEvent(
  eventName: string,
  eventParams?: Record<string, unknown>
): void {
  emitGTMEvent(eventName, eventParams);
}

export interface Ga4Item {
  item_id: string;
  item_name: string;
  item_brand?: string;
  item_category?: string;
  item_variant?: string;
  price: number;
  quantity: number;
}

export function sendEcommerceEvent(
  eventName:
    | "view_item"
    | "add_to_cart"
    | "begin_checkout"
    | "add_shipping_info"
    | "add_payment_info"
    | "purchase",
  options: {
    value: number;
    currency?: string;
    transaction_id?: string;
    shipping_tier?: string;
    items: Ga4Item[];
    extraParams?: Record<string, unknown>;
  }
): void {
  if (typeof window === "undefined") return;
  const currency = options.currency || REGION_CONFIG.currency;
  const sanitizedExtra = sanitizeEventParams(eventName, options.extraParams);
  const attribution = getAttributionPayload();

  const win = window as WindowWithAnalytics;
  win.dataLayer = win.dataLayer || [];
  win.dataLayer.push({ ecommerce: null });
  win.dataLayer.push({
    event: eventName,
    ecommerce: {
      currency,
      value: options.value,
      ...(options.transaction_id ? { transaction_id: options.transaction_id } : {}),
      ...(options.shipping_tier ? { shipping_tier: options.shipping_tier } : {}),
      items: options.items,
    },
    site_region: REGION_CONFIG.region,
    ...attribution,
    ...sanitizedExtra,
  });

  bridgeEventToClarity(eventName, sanitizedExtra);
  advanceIntentScore(eventName, sanitizedExtra);
}

export type LeadChannel =
  | "order_wizard"
  | "whatsapp"
  | "telegram"
  | "phone"
  | "email"
  | "quiz_plan"
  | "calc_protocol"
  | "vip_kit"
  | "lmn_builder"
  | "b2b_quote"
  | "warranty"
  | "ai_chat";

export function trackLeadEvent(options: {
  specificEvent: string;
  leadChannel: LeadChannel;
  leadTier?: "high" | "medium" | "micro";
  value?: number;
  currency?: string;
  productSlug?: string;
  locale?: string;
  meta?: Record<string, unknown>;
}): void {
  if (typeof window === "undefined") return;
  const currency = options.currency || REGION_CONFIG.currency;
  const leadTier = options.leadTier || "high";
  const attribution = getAttributionPayload();

  const basePayload: Record<string, unknown> = {
    lead_channel: options.leadChannel,
    lead_tier: leadTier,
    currency,
    site_region: REGION_CONFIG.region,
    ...attribution,
    ...options.meta,
  };
  if (options.value !== undefined) basePayload.value = options.value;
  if (options.productSlug) basePayload.product_slug = options.productSlug;
  if (options.locale) basePayload.locale = options.locale;

  const fired = emitGTMEvent(options.specificEvent, basePayload);
  if (!fired) return;

  if (options.specificEvent !== "generate_lead") {
    emitGTMEvent("generate_lead", {
      ...basePayload,
      lead_event: options.specificEvent,
      value: options.value ?? 0,
    });
  }

  setClarityTag(
    "lead_status",
    options.leadChannel === "order_wizard" ? "order_submitted" : "lead_captured"
  );
  setClarityTag("lead_channel", options.leadChannel);
}

const META_RESTRICTED_PATH_RE =
  /(\/conditions\/|herniat|hernia|sciatica|ciatica|scoliosis|stenosis|bulging|spondylolisthesis|radiculopath|protrusion|\bpain\b)/i;

export function getMetaSafePageContext(
  pathname: string,
  origin: string
): {
  meta_safe_url: string;
  meta_health_restricted_path: boolean;
  meta_content_category: string;
} {
  const cleanOrigin = (origin || "").replace(/\/+$/, "");
  const cleanPath = (pathname || "/").split(/[?#]/)[0] || "/";
  const isRestricted = META_RESTRICTED_PATH_RE.test(cleanPath);
  const safePath = isRestricted ? "/products/" : cleanPath;
  return {
    meta_safe_url: cleanOrigin ? `${cleanOrigin}${safePath}` : safePath,
    meta_health_restricted_path: isRestricted,
    meta_content_category: "Home Fitness & Stretching Equipment",
  };
}
