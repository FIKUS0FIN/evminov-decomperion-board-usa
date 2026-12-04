// @vitest-environment jsdom
import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  captureAttributionFromUrl,
  CF_ANALYTICS_TOKEN_CA,
  CF_ANALYTICS_TOKEN_EU,
  CF_ANALYTICS_TOKEN_US,
  CLARITY_ID_CA,
  CLARITY_ID_EU,
  CLARITY_ID_UA,
  CLARITY_ID_US,
  classifyTrafficChannel,
  getAttributionPayload,
  resetAnalyticsStateForTests,
  resolveClarityId,
  resolveCloudflareAnalyticsToken,
  sendEcommerceEvent,
  sendGTMEvent,
  trackLeadEvent,
} from "@/lib/gtm";

type ClarityCall = [string, ...unknown[]];

function getWindowAnalytics() {
  return window as Window & {
    dataLayer?: Record<string, unknown>[];
    clarity?: ((cmd: string, ...args: unknown[]) => void) & { q?: unknown[] };
  };
}

describe("Lead-Generation & Funnel Analytics Engine", () => {
  let clarityCalls: ClarityCall[];

  beforeEach(() => {
    resetAnalyticsStateForTests();
    clarityCalls = [];
    const win = getWindowAnalytics();
    win.dataLayer = [];
    win.clarity = ((cmd: string, ...args: unknown[]) => {
      clarityCalls.push([cmd, ...args]);
    }) as ((cmd: string, ...args: unknown[]) => void) & { q?: unknown[] };
    window.history.replaceState({}, "", "/");
    Object.defineProperty(document, "referrer", {
      value: "",
      configurable: true,
    });
  });

  it("classifies paid_search, paid_social, ai_referral, organic_search, social, and direct traffic channels", () => {
    expect(classifyTrafficChannel({ gclid: "test-gclid" })).toBe("paid_search");
    expect(classifyTrafficChannel({ utm_medium: "cpc" })).toBe("paid_search");
    expect(classifyTrafficChannel({ fbclid: "test-fbclid" })).toBe("paid_social");
    expect(classifyTrafficChannel({ referrer: "chatgpt.com" })).toBe("ai_referral");
    expect(classifyTrafficChannel({ referrer: "perplexity.ai" })).toBe("ai_referral");
    expect(classifyTrafficChannel({ utm_source: "claude.ai" })).toBe("ai_referral");
    expect(classifyTrafficChannel({ referrer: "www.google.com" })).toBe("organic_search");
    expect(classifyTrafficChannel({ referrer: "www.youtube.com" })).toBe("social");
    expect(classifyTrafficChannel({})).toBe("direct");
  });

  it("persists session and 30-day first-touch attribution while stripping internal referrers", () => {
    Object.defineProperty(document, "referrer", {
      value: "https://chatgpt.com/c/123",
      configurable: true,
    });
    window.history.replaceState(
      {},
      "",
      "/products/3-piece-travel-board/?utm_source=openai&utm_campaign=spine2026"
    );

    const snap = captureAttributionFromUrl();
    expect(snap).not.toBeNull();
    expect(snap?.traffic_channel).toBe("ai_referral");
    expect(snap?.utm_source).toBe("openai");
    expect(snap?.referrer).toBe("chatgpt.com");
    expect(snap?.first_touch_source).toBe("openai");

    const payload = getAttributionPayload();
    expect(payload.traffic_channel).toBe("ai_referral");
    expect(payload.paid_click_id).toBe("none");
    expect(payload.first_touch_source).toBe("openai");

    // Internal referrer should not overwrite or be stored as external referrer
    resetAnalyticsStateForTests();
    Object.defineProperty(document, "referrer", {
      value: "https://evminovcanada.com/order/",
      configurable: true,
    });
    window.history.replaceState({}, "", "/order/");
    const internalSnap = captureAttributionFromUrl();
    expect(internalSnap?.referrer).toBeUndefined();
    expect(internalSnap?.traffic_channel).toBe("direct");
  });

  it("strips raw PII keys while preserving boolean flags, product metadata, and public business phone on click_phone", () => {
    sendGTMEvent("order_reservation_submit", {
      email: "secret@example.com",
      phone: "+15551234567",
      customer_name: "John Doe",
      address: "123 Main St",
      has_phone: true,
      product_slug: "3-piece-travel-board",
      value: 595,
      currency: "USD",
    });

    const dl = getWindowAnalytics().dataLayer!;
    expect(dl).toHaveLength(1);
    expect(dl[0]).toMatchObject({
      event: "order_reservation_submit",
      has_phone: true,
      product_slug: "3-piece-travel-board",
      value: 595,
      currency: "USD",
    });
    expect(dl[0]).not.toHaveProperty("email");
    expect(dl[0]).not.toHaveProperty("phone");
    expect(dl[0]).not.toHaveProperty("customer_name");
    expect(dl[0]).not.toHaveProperty("address");

    sendGTMEvent("click_phone", {
      phone_number: "+17473060140",
      location: "footer",
    });
    expect(dl[1].phone_number).toBe("+17473060140");
  });

  it("deduplicates rapid duplicate click events within 350ms", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-01T10:00:00Z"));

    sendGTMEvent("click_whatsapp", { location: "hero_whatsapp" });
    sendGTMEvent("click_whatsapp", { location: "hero_whatsapp" });

    const dl = getWindowAnalytics().dataLayer!;
    expect(dl).toHaveLength(1);
    expect(
      clarityCalls.filter(([cmd, ev]) => cmd === "event" && ev === "click_whatsapp")
    ).toHaveLength(1);

    vi.advanceTimersByTime(400);
    sendGTMEvent("click_whatsapp", { location: "hero_whatsapp" });
    expect(dl).toHaveLength(2);
    vi.useRealTimers();
  });

  it("deduplicates rapid trackLeadEvent click_whatsapp calls so generate_lead fires only once", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-01T10:05:00Z"));

    trackLeadEvent({
      specificEvent: "click_whatsapp",
      leadChannel: "whatsapp",
      leadTier: "high",
      locale: "en",
      meta: { location: "header_pill" },
    });
    trackLeadEvent({
      specificEvent: "click_whatsapp",
      leadChannel: "whatsapp",
      leadTier: "high",
      locale: "en",
      meta: { location: "header_pill" },
    });

    const dl = getWindowAnalytics().dataLayer!;
    expect(dl.map((e) => e.event)).toEqual(["click_whatsapp", "generate_lead"]);
    vi.useRealTimers();
  });

  it("tracks and deduplicates click_telegram leads identically to click_whatsapp", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-01T10:10:00Z"));

    trackLeadEvent({
      specificEvent: "click_telegram",
      leadChannel: "telegram",
      leadTier: "high",
      locale: "en",
      meta: { location: "header_pill_telegram" },
    });
    trackLeadEvent({
      specificEvent: "click_telegram",
      leadChannel: "telegram",
      leadTier: "high",
      locale: "en",
      meta: { location: "header_pill_telegram" },
    });

    const dl = getWindowAnalytics().dataLayer!;
    expect(dl.map((e) => e.event)).toEqual(["click_telegram", "generate_lead"]);
    vi.useRealTimers();
  });

  it("pushes GA4 ecommerce reset + structured items and bridges to Clarity", () => {
    sendEcommerceEvent("begin_checkout", {
      value: 480,
      currency: "USD",
      items: [
        {
          item_id: "EV-3PC-26",
          item_name: "Evminov 3-Piece Travel Board",
          item_brand: "Evminov",
          item_category: "Spine Decompression Board",
          price: 480,
          quantity: 1,
        },
      ],
      extraParams: { product_slug: "3-piece-travel-board", locale: "en" },
    });

    const dl = getWindowAnalytics().dataLayer!;
    expect(dl[0]).toEqual({ ecommerce: null });
    expect(dl[1]).toMatchObject({
      event: "begin_checkout",
      product_slug: "3-piece-travel-board",
      ecommerce: {
        currency: "USD",
        value: 480,
        items: [
          expect.objectContaining({
            item_id: "EV-3PC-26",
            price: 480,
            quantity: 1,
          }),
        ],
      },
    });
    expect(clarityCalls).toContainEqual(["event", "begin_checkout"]);
    expect(clarityCalls).toContainEqual(["upgrade", "begin_checkout"]);
  });

  it("trackLeadEvent emits both specific event and canonical generate_lead with Clarity upgrades and tags", () => {
    trackLeadEvent({
      specificEvent: "vip_lead_magnet_submit",
      leadChannel: "vip_kit",
      leadTier: "high",
      value: 455,
      currency: "USD",
      productSlug: "3-piece-travel-board",
      locale: "en",
      meta: { has_phone: true },
    });

    const dl = getWindowAnalytics().dataLayer!;
    expect(dl.map((e) => e.event)).toEqual([
      "vip_lead_magnet_submit",
      "generate_lead",
    ]);
    expect(dl[1]).toMatchObject({
      event: "generate_lead",
      lead_event: "vip_lead_magnet_submit",
      lead_channel: "vip_kit",
      lead_tier: "high",
      value: 455,
      currency: "USD",
    });

    expect(clarityCalls).toContainEqual(["event", "vip_lead_magnet_submit"]);
    expect(clarityCalls).toContainEqual(["upgrade", "vip_lead_magnet_submit"]);
    expect(clarityCalls).toContainEqual(["event", "generate_lead"]);
    expect(clarityCalls).toContainEqual(["upgrade", "generate_lead"]);
    expect(clarityCalls).toContainEqual(["set", "lead_status", "lead_captured"]);
    expect(clarityCalls).toContainEqual(["set", "lead_channel", "vip_kit"]);
    expect(clarityCalls).toContainEqual(["set", "lead_intent_tier", "converted"]);
  });

  it("progresses session lead_intent_tier from cold -> warm -> hot -> converted", () => {
    // view_item (+10 -> cold, still no upgrade from cold)
    sendGTMEvent("view_item", { product_slug: "2-piece-folding-board" });
    expect(
      clarityCalls.filter(([cmd, k]) => cmd === "set" && k === "lead_intent_tier")
    ).toEqual([]);

    // calculator_engage (+15 -> 25 -> warm)
    sendGTMEvent("calculator_engage", { control: "angle" });
    expect(clarityCalls).toContainEqual(["set", "lead_intent_tier", "warm"]);

    // begin_checkout (+30 -> 55 -> hot)
    sendGTMEvent("begin_checkout", { product_slug: "2-piece-folding-board" });
    expect(clarityCalls).toContainEqual(["set", "lead_intent_tier", "hot"]);

    // generate_lead (100 -> converted)
    sendGTMEvent("generate_lead", { lead_channel: "calc_protocol", value: 455 });
    expect(clarityCalls).toContainEqual(["set", "lead_intent_tier", "converted"]);
  });

  it("resolves region-strict Cloudflare Web Analytics tokens per hostname", () => {
    expect(resolveCloudflareAnalyticsToken("evminovusa.com")).toBe(CF_ANALYTICS_TOKEN_US);
    expect(resolveCloudflareAnalyticsToken("www.evminovusa.com")).toBe(CF_ANALYTICS_TOKEN_US);
    expect(resolveCloudflareAnalyticsToken("evminovcanada.com")).toBe(CF_ANALYTICS_TOKEN_CA);
    expect(resolveCloudflareAnalyticsToken("www.evminovcanada.com")).toBe(CF_ANALYTICS_TOKEN_CA);
    expect(resolveCloudflareAnalyticsToken("evminov.shop")).toBe(CF_ANALYTICS_TOKEN_EU);
    expect(resolveCloudflareAnalyticsToken("www.evminov.shop")).toBe(CF_ANALYTICS_TOKEN_EU);
    expect(resolveCloudflareAnalyticsToken("localhost")).toBe("");
    expect(resolveCloudflareAnalyticsToken("127.0.0.1")).toBe("");
  });

  it("resolves runtime-strict Microsoft Clarity IDs and excludes staging previews, localhost, and /admin/", () => {
    expect(resolveClarityId("evminovusa.com", "/")).toBe(CLARITY_ID_US);
    expect(resolveClarityId("www.evminovusa.com", "/products/")).toBe(CLARITY_ID_US);
    expect(resolveClarityId("evminovcanada.com", "/")).toBe(CLARITY_ID_CA);
    expect(resolveClarityId("www.evminovcanada.com", "/order/")).toBe(CLARITY_ID_CA);
    expect(resolveClarityId("evminov.shop", "/")).toBe(CLARITY_ID_EU);
    expect(resolveClarityId("www.evminov.shop", "/de/")).toBe(CLARITY_ID_EU);
    expect(resolveClarityId("evminovsboard.kyiv.ua", "/")).toBe(CLARITY_ID_UA);
    expect(resolveClarityId("www.evminovsboard.kyiv.ua", "/ru/")).toBe(CLARITY_ID_UA);

    expect(resolveClarityId("evminov-decompression-board-ua.pages.dev", "/")).toBe("");
    expect(resolveClarityId("evminov-decompression-board-eu.pages.dev", "/")).toBe("");
    expect(resolveClarityId("evminov-decompression-board-ca.pages.dev", "/")).toBe("");
    expect(resolveClarityId("evminov-decompression-board-usa.pages.dev", "/")).toBe("");
    expect(resolveClarityId("localhost", "/")).toBe("");
    expect(resolveClarityId("127.0.0.1", "/")).toBe("");
    expect(resolveClarityId("evminovusa.com", "/admin/")).toBe("");
    expect(resolveClarityId("evminovusa.com", "/admin")).toBe("");
  });
});
