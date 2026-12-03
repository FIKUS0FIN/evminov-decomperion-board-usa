import fs from "fs";
import path from "path";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  classifyServerLead,
  extractAttributionFromNotes,
  extractGaClientId,
  extractGaSessionId,
  extractMetaCookies,
  normalizePhoneForHash,
  sendGa4MeasurementEvent,
  sendGa4PurchaseEvent,
  sendMetaCapiEvent,
  sha256Normalized,
} from "../../functions/_lib/server-analytics";
import {
  onRequestPost as stripeWebhookPost,
  verifyStripeSignature,
} from "../../functions/api/stripe-webhook";
import { onRequestPatch as adminOrdersPatch } from "../../functions/api/admin/orders";
import { sha256Hex } from "../../functions/_lib/auth";

describe("Server-Side Conversion Tracking (GA4 MP, Meta CAPI) & GTM Container JSON", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("extracts GA4 client_id, GS1/GS2 session_id, and Meta _fbp/_fbc cookies with AdBlock fallback", () => {
    const cookieHeader =
      "_ga=GA1.1.123456789.987654321; _ga_ABC123XYZ=GS1.1.1733000123.2.1.1733000200.0.0.0; _ga_DEF999=GS2.1.s1733000999$o1$g1; _fbp=fb.1.1700000.111222; _fbc=fb.1.1700000.AbCdEf";

    expect(extractGaClientId(cookieHeader, "EV-TEST1")).toBe("123456789.987654321");
    expect(extractGaSessionId(cookieHeader, "G-ABC123XYZ")).toBe("1733000123");
    expect(extractGaSessionId(cookieHeader, "G-DEF999")).toBe("1733000999");
    expect(extractMetaCookies(cookieHeader)).toEqual({
      fbp: "fb.1.1700000.111222",
      fbc: "fb.1.1700000.AbCdEf",
    });

    // AdBlock fallback when no cookies are sent
    const fallback1 = extractGaClientId(null, "EV-ORDER-1");
    const fallback2 = extractGaClientId(null, "EV-ORDER-1");
    expect(fallback1).toMatch(/^\d+\.\d+$/);
    expect(fallback1).toBe(fallback2);
  });

  it("normalizes and SHA-256 hashes email and phone values", async () => {
    expect(normalizePhoneForHash("(747) 306-0140")).toBe("17473060140");
    expect(normalizePhoneForHash("+1 747 306 0140")).toBe("17473060140");
    expect(normalizePhoneForHash("")).toBe("");

    const h1 = await sha256Normalized("  User@Example.COM ");
    const h2 = await sha256Normalized("user@example.com");
    expect(h1).toHaveLength(64);
    expect(h1).toBe(h2);
    expect(await sha256Normalized("   ")).toBe("");
  });

  it("classifies all 6 server-side lead modes accurately", () => {
    expect(classifyServerLead("order_reservation", "")).toEqual({
      leadChannel: "order_wizard",
      ga4SpecificEvent: "order_reservation_submit",
      metaEventName: "Lead",
    });
    expect(classifyServerLead("warranty_registration", "")).toEqual({
      leadChannel: "warranty",
      ga4SpecificEvent: "warranty_registered",
      metaEventName: "CompleteRegistration",
    });
    expect(
      classifyServerLead("protocol_lead", "[B2B CLINIC / STUDIO WHOLESALE QUOTE]")
    ).toEqual({
      leadChannel: "b2b_quote",
      ga4SpecificEvent: "b2b_clinic_quote_submit",
      metaEventName: "Lead",
    });
    expect(
      classifyServerLead("protocol_lead", "Lead Source: Homepage Pre-Stripe VIP Lead Magnet")
    ).toEqual({
      leadChannel: "vip_kit",
      ga4SpecificEvent: "vip_lead_magnet_submit",
      metaEventName: "Lead",
    });
    expect(classifyServerLead("protocol_lead", "Quiz Goal: lumbar | Width: wide")).toEqual({
      leadChannel: "quiz_plan",
      ga4SpecificEvent: "quiz_plan_lead_submit",
      metaEventName: "Lead",
    });
    expect(classifyServerLead("protocol_lead", "Goal: hernia | Weight: 175 lbs")).toEqual({
      leadChannel: "calc_protocol",
      ga4SpecificEvent: "email_protocol_lead",
      metaEventName: "Lead",
    });
  });

  it("parses attribution metadata from notes without leaking PII", () => {
    const parsed = extractAttributionFromNotes(
      "Goal: sciatica | Attribution: channel=ai_referral | source=openai | medium=referral | campaign=spine26 | ref=chatgpt.com"
    );
    expect(parsed).toEqual({
      traffic_channel: "ai_referral",
      utm_source: "openai",
      utm_medium: "referral",
      utm_campaign: "spine26",
      traffic_referrer: "chatgpt.com",
    });
  });

  it("sends GA4 Measurement Protocol events with regional CA fallback and zero PII, or skips when unconfigured", async () => {
    const req = new Request("https://evminovcanada.com/api/submit-order", {
      method: "POST",
      headers: {
        cookie: "_ga=GA1.1.555666.777888; _ga_CA999=GS1.1.1733111222.1.1",
      },
    });

    const skipped = await sendGa4MeasurementEvent({
      request: req,
      env: {},
      isCanada: true,
      siteOrigin: "https://evminovcanada.com",
      orderRef: "EV-CA1234",
      mode: "order_reservation",
      productSlug: "3-piece-travel-board",
      productName: "3-Piece Travel Board",
      totalUsd: 777,
      currency: "CAD",
      email: "private@example.com",
      phone: "+15551234567",
      name: "Jane Doe",
      notes: "Attribution: channel=paid_search | source=google",
      locale: "fr",
      shipping: "express",
      stateOrCountry: "Ontario (ON)",
    });
    expect(skipped).toEqual({ sent: false, skipped: true });

    const fetchMock = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(new Response(null, { status: 204 }));

    const result = await sendGa4MeasurementEvent({
      request: req,
      env: {
        GA4_MEASUREMENT_ID_CA: "G-CA999",
        GA4_API_SECRET_CA: "secret_ca",
      },
      isCanada: true,
      siteOrigin: "https://evminovcanada.com",
      orderRef: "EV-CA1234",
      mode: "order_reservation",
      productSlug: "3-piece-travel-board",
      productName: "3-Piece Travel Board",
      totalUsd: 777,
      currency: "CAD",
      email: "private@example.com",
      phone: "+15551234567",
      name: "Jane Doe",
      notes: "Attribution: channel=paid_search | source=google",
      locale: "fr",
      shipping: "express",
      stateOrCountry: "Ontario (ON)",
    });

    expect(result).toEqual({ sent: true, status: 204 });
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0];
    expect(String(url)).toContain("measurement_id=G-CA999");
    expect(String(url)).toContain("api_secret=secret_ca");

    const rawBody = String(init?.body || "");
    expect(rawBody).not.toContain("private@example.com");
    expect(rawBody).not.toContain("5551234567");
    expect(rawBody).not.toContain("Jane Doe");

    const body = JSON.parse(rawBody) as {
      client_id: string;
      events: Array<{ name: string; params: Record<string, unknown> }>;
    };
    expect(body.client_id).toBe("555666.777888");
    expect(body.events.map((e) => e.name)).toEqual([
      "order_reservation_submit",
      "generate_lead",
    ]);
    expect(body.events[0].params).toMatchObject({
      currency: "CAD",
      value: 777,
      transaction_id: "EV-CA1234",
      site_region: "CA",
      tracking_source: "server_mp",
      session_id: 1733111222,
      traffic_channel: "paid_search",
    });

    // Falls back to default US (G-9SCC22BSS9) and CA (G-C5BKFLJSWK) IDs when only API secret is set
    const usFallback = await sendGa4MeasurementEvent({
      request: req,
      env: { GA4_API_SECRET: "secret_us" },
      isCanada: false,
      siteOrigin: "https://evminovusa.com",
      orderRef: "EV-US777",
      mode: "order_reservation",
      productSlug: "3-piece-travel-board",
      productName: "3-Piece Travel Board",
      totalUsd: 595,
      currency: "USD",
      email: "private@example.com",
      phone: "",
      name: "John Doe",
      notes: "",
      locale: "en",
      shipping: "express",
      stateOrCountry: "California (CA)",
    });
    expect(usFallback).toEqual({ sent: true, status: 204 });
    expect(String(fetchMock.mock.calls[1][0])).toContain(
      "measurement_id=G-9SCC22BSS9"
    );

    const caFallback = await sendGa4MeasurementEvent({
      request: req,
      env: { GA4_API_SECRET: "secret_shared" },
      isCanada: true,
      siteOrigin: "https://evminovcanada.com",
      orderRef: "EV-CA777",
      mode: "order_reservation",
      productSlug: "3-piece-travel-board",
      productName: "3-Piece Travel Board",
      totalUsd: 777,
      currency: "CAD",
      email: "private@example.com",
      phone: "",
      name: "John Doe",
      notes: "",
      locale: "fr",
      shipping: "express",
      stateOrCountry: "Ontario (ON)",
    });
    expect(caFallback).toEqual({ sent: true, status: 204 });
    expect(String(fetchMock.mock.calls[2][0])).toContain(
      "measurement_id=G-C5BKFLJSWK"
    );

    // EU skips safely when API secret is unset, and defaults to G-YW103J2P86 when secret is configured
    const euSkipped = await sendGa4MeasurementEvent({
      request: req,
      env: {},
      isCanada: false,
      isEurope: true,
      siteOrigin: "https://evminov.shop",
      orderRef: "EV-EU777",
      mode: "order_reservation",
      productSlug: "3-piece-travel-board",
      productName: "3-Piece Travel Board",
      totalUsd: 445,
      currency: "EUR",
      email: "private@example.com",
      phone: "",
      name: "Anna",
      notes: "",
      locale: "de",
      shipping: "direct",
      stateOrCountry: "Germany (DE)",
    });
    expect(euSkipped).toEqual({ sent: false, skipped: true });

    const euDefaultId = await sendGa4MeasurementEvent({
      request: req,
      env: { GA4_API_SECRET_EU: "secret_eu_default" },
      isCanada: false,
      isEurope: true,
      siteOrigin: "https://evminov.shop",
      orderRef: "EV-EU777B",
      mode: "order_reservation",
      productSlug: "3-piece-travel-board",
      productName: "3-Piece Travel Board",
      totalUsd: 445,
      currency: "EUR",
      email: "private@example.com",
      phone: "",
      name: "Anna",
      notes: "",
      locale: "de",
      shipping: "direct",
      stateOrCountry: "Germany (DE)",
    });
    expect(euDefaultId).toEqual({ sent: true, status: 204 });
    expect(String(fetchMock.mock.calls[3][0])).toContain("measurement_id=G-YW103J2P86");

    const uaDefaultId = await sendGa4MeasurementEvent({
      request: req,
      env: { GA4_API_SECRET_UA: "secret_ua_default" },
      isCanada: false,
      isEurope: false,
      isUkraine: true,
      siteOrigin: "https://evminovsboard.kyiv.ua",
      orderRef: "EV-UA888",
      mode: "order_reservation",
      productSlug: "1-piece-solid-board",
      productName: "1-Piece Solid Evminov Board",
      totalUsd: 9550,
      currency: "UAH",
      email: "client@example.ua",
      phone: "+380989009293",
      name: "Olena",
      notes: "",
      locale: "uk",
      shipping: "direct",
      stateOrCountry: "Kyiv",
    });
    expect(uaDefaultId).toEqual({ sent: true, status: 204 });
    expect(String(fetchMock.mock.calls[4][0])).toContain("measurement_id=G-83DKDDNTTK");
    const uaBody = JSON.parse(String(fetchMock.mock.calls[4][1]?.body || "{}"));
    expect(uaBody.events[0].params).toMatchObject({
      currency: "UAH",
      value: 9550,
      site_region: "UA",
    });

    const euSent = await sendGa4MeasurementEvent({
      request: req,
      env: {
        GA4_MEASUREMENT_ID_EU: "G-EU123456",
        GA4_API_SECRET_EU: "secret_eu",
      },
      isCanada: false,
      isEurope: true,
      siteOrigin: "https://evminov.shop",
      orderRef: "EV-EU778",
      mode: "order_reservation",
      productSlug: "3-piece-travel-board",
      productName: "3-Piece Travel Board",
      totalUsd: 445,
      currency: "EUR",
      email: "private@example.com",
      phone: "",
      name: "Anna",
      notes: "",
      locale: "de",
      shipping: "direct",
      stateOrCountry: "Germany (DE)",
    });
    expect(euSent).toEqual({ sent: true, status: 204 });
    expect(String(fetchMock.mock.calls[5][0])).toContain("measurement_id=G-EU123456");
    const euBody = JSON.parse(String(fetchMock.mock.calls[5][1]?.body || "{}"));
    expect(euBody.events[0].params).toMatchObject({
      currency: "EUR",
      value: 445,
      site_region: "EU",
    });
  });

  it("sends Meta CAPI events with SHA-256 hashed PII and event_id deduplication", async () => {
    const req = new Request("https://evminovusa.com/api/submit-order", {
      method: "POST",
      headers: {
        cookie: "_fbp=fb.1.111.222; _fbc=fb.1.111.xyz",
        "cf-connecting-ip": "203.0.113.10",
        "user-agent": "Mozilla/5.0 TestAgent",
        referer: "https://evminovusa.com/order/",
      },
    });

    const skipped = await sendMetaCapiEvent({
      request: req,
      env: {},
      isCanada: false,
      siteOrigin: "https://evminovusa.com",
      orderRef: "EV-US9999",
      mode: "order_reservation",
      productSlug: "2-piece-folding-board",
      productName: "2-Piece Folding Board",
      totalUsd: 565,
      currency: "USD",
      email: "buyer@example.com",
      phone: "(747) 306-0140",
      name: "John Smith",
      notes: "",
      locale: "en",
      shipping: "express",
      stateOrCountry: "California (CA)",
    });
    expect(skipped).toEqual({ sent: false, skipped: true });

    const fetchMock = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(new Response(JSON.stringify({ events_received: 1 }), { status: 200 }));

    const result = await sendMetaCapiEvent({
      request: req,
      env: {
        META_PIXEL_ID: "1234567890",
        META_CAPI_ACCESS_TOKEN: "meta_token_abc",
        META_TEST_EVENT_CODE: "TEST123",
      },
      isCanada: false,
      siteOrigin: "https://evminovusa.com",
      orderRef: "EV-US9999",
      mode: "order_reservation",
      productSlug: "2-piece-folding-board",
      productName: "2-Piece Folding Board",
      totalUsd: 565,
      currency: "USD",
      email: "buyer@example.com",
      phone: "(747) 306-0140",
      name: "John Smith",
      notes: "",
      locale: "en",
      shipping: "express",
      stateOrCountry: "California (CA)",
    });

    expect(result).toEqual({ sent: true, status: 200 });
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0];
    expect(String(url)).toContain("https://graph.facebook.com/v21.0/1234567890/events");
    const rawBody = String(init?.body || "");
    expect(rawBody).not.toContain("buyer@example.com");
    expect(rawBody).not.toContain("306-0140");
    expect(rawBody).not.toContain("John Smith");

    const payload = JSON.parse(rawBody) as {
      test_event_code?: string;
      data: Array<{
        event_name: string;
        event_id: string;
        user_data: Record<string, unknown>;
        custom_data: Record<string, unknown>;
      }>;
    };
    expect(payload.test_event_code).toBe("TEST123");
    expect(payload.data[0].event_name).toBe("Lead");
    expect(payload.data[0].event_id).toBe("EV-US9999");
    expect(payload.data[0].user_data.em).toEqual([
      await sha256Normalized("buyer@example.com"),
    ]);
    expect(payload.data[0].user_data.ph).toEqual([
      await sha256Normalized("17473060140"),
    ]);
    expect(payload.data[0].user_data.fbp).toBe("fb.1.111.222");
    expect(payload.data[0].custom_data).toMatchObject({
      currency: "USD",
      value: 565,
      content_category: "Home Fitness & Stretching Equipment",
      lead_channel: "order_wizard",
    });

    // Scrubs sensitive /conditions/* referer & diagnostic product labels for Meta 2026 compliance
    const sensitiveReq = new Request("https://evminovusa.com/api/submit-order", {
      method: "POST",
      headers: {
        referer:
          "https://evminovusa.com/conditions/herniated-disc-l4-l5-l5-s1/?goal=sciatica",
      },
    });
    const scrubbedRes = await sendMetaCapiEvent({
      request: sensitiveReq,
      env: {
        META_PIXEL_ID: "1234567890",
        META_CAPI_ACCESS_TOKEN: "meta_token_abc",
      },
      isCanada: false,
      siteOrigin: "https://evminovusa.com",
      orderRef: "EV-US9998",
      mode: "stripe_paid",
      productSlug: "3-piece-travel-board",
      productName: "Sciatica & Hernia Relief Board",
      totalUsd: 595,
      currency: "USD",
      email: "buyer@example.com",
      phone: "",
      name: "John Smith",
      notes: "",
      locale: "en",
      shipping: "express",
      stateOrCountry: "California (CA)",
    });
    expect(scrubbedRes).toEqual({ sent: true, status: 200 });
    const scrubbedPayload = JSON.parse(String(fetchMock.mock.calls[1][1]?.body || "{}")) as {
      data: Array<{
        event_name: string;
        event_source_url: string;
        custom_data: Record<string, unknown>;
      }>;
    };
    expect(scrubbedPayload.data[0].event_name).toBe("Purchase");
    expect(scrubbedPayload.data[0].event_source_url).toBe("https://evminovusa.com/order/");
    expect(scrubbedPayload.data[0].custom_data.content_name).toBe(
      "Evminov Wooden Inclined Stretching Board"
    );
    expect(scrubbedPayload.data[0].custom_data.content_category).toBe(
      "Home Fitness & Stretching Equipment"
    );

    // Strips query strings from safe product referer URLs
    const cleanProductReq = new Request("https://evminovusa.com/api/submit-order", {
      method: "POST",
      headers: {
        referer: "https://evminovusa.com/products/3-piece-travel-board/?utm_source=meta",
      },
    });
    await sendMetaCapiEvent({
      request: cleanProductReq,
      env: {
        META_PIXEL_ID: "1234567890",
        META_CAPI_ACCESS_TOKEN: "meta_token_abc",
      },
      isCanada: false,
      siteOrigin: "https://evminovusa.com",
      orderRef: "EV-US9997",
      mode: "order_reservation",
      productSlug: "3-piece-travel-board",
      productName: "3-Piece Folding Board",
      totalUsd: 480,
      currency: "USD",
      email: "buyer@example.com",
      phone: "",
      name: "John Smith",
      notes: "",
      locale: "en",
      shipping: "direct",
      stateOrCountry: "California (CA)",
    });
    const cleanPayload = JSON.parse(String(fetchMock.mock.calls[2][1]?.body || "{}")) as {
      data: Array<{ event_source_url: string; custom_data: Record<string, unknown> }>;
    };
    expect(cleanPayload.data[0].event_source_url).toBe(
      "https://evminovusa.com/products/3-piece-travel-board/"
    );
    expect(cleanPayload.data[0].custom_data.content_name).toBe("3-Piece Folding Board");
  });

  it("validates US, CA, EU, and UA 1-click GTM container JSON schemas (exportFormatVersion 2)", () => {
    const specs = [
      {
        file: "directives/gtm-container-evminov-leadgen.json",
        publicId: "GTM-TW7J3ZTQ",
        ga4Id: "G-9SCC22BSS9",
      },
      {
        file: "directives/gtm-container-evminov-leadgen-ca.json",
        publicId: "GTM-MLRGFNCV",
        ga4Id: "G-C5BKFLJSWK",
      },
      {
        file: "directives/gtm-container-evminov-leadgen-eu.json",
        publicId: "GTM-NKCTD2XB",
        ga4Id: "G-YW103J2P86",
      },
      {
        file: "directives/gtm-container-evminov-leadgen-ua.json",
        publicId: "GTM-TQ3RZ5L8",
        ga4Id: "G-83DKDDNTTK",
      },
    ];

    for (const spec of specs) {
      const filePath = path.resolve(process.cwd(), spec.file);
      const json = JSON.parse(fs.readFileSync(filePath, "utf-8")) as {
        exportFormatVersion: number;
        containerVersion: {
          container: { publicId: string };
          variable: Array<{
            name: string;
            type: string;
            parameter: Array<{ key: string; value: string }>;
          }>;
          trigger: Array<{ triggerId: string; type: string }>;
          tag: Array<{ tagId: string; type: string; firingTriggerId: string[] }>;
        };
      };

      expect(json.exportFormatVersion).toBe(2);
      expect(json.containerVersion.container.publicId).toBe(spec.publicId);
      expect(json.containerVersion.variable).toHaveLength(18);
      expect(json.containerVersion.variable[0]).toMatchObject({
        name: "Evminov - GA4 Measurement ID",
        type: "c",
      });
      expect(json.containerVersion.variable[0].parameter[0].value).toBe(
        spec.ga4Id
      );
      expect(json.containerVersion.trigger).toHaveLength(3);
      expect(json.containerVersion.tag).toHaveLength(3);
      for (const tag of json.containerVersion.tag) {
        expect(tag.type).toBe("gaawe");
        expect(tag.firingTriggerId).toHaveLength(1);
      }
    }
  });

  it("verifies Stripe webhook HMAC signatures, updates D1 paid status idempotently, and fires GA4 purchase + Meta CAPI Purchase", async () => {
    const secret = "whsec_test_secret_123";
    const nowSec = Math.floor(Date.now() / 1000);
    const payloadObj = {
      id: "evt_test_1",
      type: "checkout.session.completed",
      data: {
        object: {
          id: "cs_test_1",
          amount_total: 59500,
          currency: "usd",
          payment_intent: "pi_test_99",
          customer_details: {
            email: "paidbuyer@example.com",
            name: "Alex Morgan",
            phone: "+17473060140",
          },
          metadata: {
            order_ref: "EV-STRIPE-01",
          },
        },
      },
    };
    const rawBody = JSON.stringify(payloadObj);

    const signStripe = async (ts: number, body: string): Promise<string> => {
      const enc = new TextEncoder();
      const key = await crypto.subtle.importKey(
        "raw",
        enc.encode(secret),
        { name: "HMAC", hash: "SHA-256" },
        false,
        ["sign"]
      );
      const mac = await crypto.subtle.sign(
        "HMAC",
        key,
        enc.encode(`${ts}.${body}`)
      );
      const hex = Array.from(new Uint8Array(mac))
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("");
      return `t=${ts},v1=${hex}`;
    };

    const validSig = await signStripe(nowSec, rawBody);
    expect(await verifyStripeSignature(rawBody, validSig, secret, nowSec)).toBe(true);
    expect(await verifyStripeSignature(`${rawBody} `, validSig, secret, nowSec)).toBe(false);
    const expiredSig = await signStripe(nowSec - 600, rawBody);
    expect(await verifyStripeSignature(rawBody, expiredSig, secret, nowSec)).toBe(false);

    // Direct GA4 MP purchase helper verification
    const fetchMock = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(new Response(JSON.stringify({ events_received: 1 }), { status: 200 }));

    const ga4PurchaseRes = await sendGa4PurchaseEvent({
      request: new Request("https://evminovusa.com/api/stripe-webhook", { method: "POST" }),
      env: { GA4_API_SECRET: "secret_us_purchase" },
      isCanada: false,
      siteOrigin: "https://evminovusa.com",
      orderRef: "EV-STRIPE-01",
      mode: "stripe_paid",
      productSlug: "3-piece-travel-board",
      productName: "3-Piece Folding Board",
      totalUsd: 595,
      currency: "USD",
      email: "paidbuyer@example.com",
      phone: "",
      name: "Alex Morgan",
      notes: "Attribution: channel=paid_search | source=google",
      locale: "en",
      shipping: "express",
      stateOrCountry: "California (CA)",
    });
    expect(ga4PurchaseRes.sent).toBe(true);
    const ga4Body = JSON.parse(String(fetchMock.mock.calls[0][1]?.body || "{}")) as {
      events: Array<{ name: string; params: Record<string, unknown> }>;
    };
    expect(ga4Body.events[0].name).toBe("purchase");
    expect(ga4Body.events[0].params.value).toBe(595);
    expect(ga4Body.events[0].params.transaction_id).toBe("EV-STRIPE-01");

    fetchMock.mockClear();

    // End-to-end stripe-webhook D1 update + idempotent deduplication
    let alreadyPaid = false;
    const dbCalls: Array<{ sql: string; args: unknown[] }> = [];
    const mockDb = {
      prepare(sql: string) {
        return {
          bind(...args: unknown[]) {
            return {
              async first() {
                if (sql.includes("FROM orders")) {
                  return {
                    id: "ord_stripe_1",
                    order_ref: "EV-STRIPE-01",
                    customer_name: "Alex Morgan",
                    customer_email: "paidbuyer@example.com",
                    customer_phone: "+17473060140",
                    product_slug: "3-piece-travel-board",
                    product_name: "3-Piece Folding Board",
                    shipping_method: "express",
                    state_or_country: "California (CA)",
                    customer_notes: "",
                    locale: "en",
                    total_usd: 595,
                  };
                }
                if (sql.includes("FROM order_events")) {
                  return alreadyPaid ? { id: "evt_paid_1" } : null;
                }
                return null;
              },
              async run() {
                dbCalls.push({ sql, args });
                return { success: true };
              },
            };
          },
        };
      },
    } as unknown as D1Database;

    const webhookRes = await stripeWebhookPost({
      request: new Request("https://evminovusa.com/api/stripe-webhook", {
        method: "POST",
        headers: { "stripe-signature": validSig },
        body: rawBody,
      }),
      env: {
        DB: mockDb,
        STRIPE_WEBHOOK_SECRET: secret,
        GA4_API_SECRET: "secret_us",
        META_PIXEL_ID: "1234567890",
        META_CAPI_ACCESS_TOKEN: "meta_token",
      },
    } as unknown as Parameters<typeof stripeWebhookPost>[0]);

    expect(webhookRes.status).toBe(200);
    const webhookJson = (await webhookRes.json()) as {
      received: boolean;
      paid?: boolean;
      value?: number;
    };
    expect(webhookJson.received).toBe(true);
    expect(webhookJson.paid).toBe(true);
    expect(webhookJson.value).toBe(595);
    expect(dbCalls.some((c) => c.sql.includes("UPDATE orders SET status = 'paid'"))).toBe(true);
    expect(dbCalls.some((c) => c.sql.includes("stripe_payment_succeeded"))).toBe(true);
    expect(fetchMock).toHaveBeenCalledTimes(2); // GA4 MP purchase + Meta CAPI Purchase

    // Duplicate webhook delivery skips DB writes & analytics cleanly
    alreadyPaid = true;
    fetchMock.mockClear();
    const dupRes = await stripeWebhookPost({
      request: new Request("https://evminovusa.com/api/stripe-webhook", {
        method: "POST",
        headers: { "stripe-signature": validSig },
        body: rawBody,
      }),
      env: {
        DB: mockDb,
        STRIPE_WEBHOOK_SECRET: secret,
      },
    } as unknown as Parameters<typeof stripeWebhookPost>[0]);
    const dupJson = (await dupRes.json()) as { deduplicated?: boolean };
    expect(dupJson.deduplicated).toBe(true);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("fires GA4 purchase and Meta CAPI Purchase once when admin confirms direct payment (new -> paid)", async () => {
    const rawSession = "admin-manual-paid-token";
    const sessionHash = await sha256Hex(rawSession);
    let purchaseAlreadyTracked = false;
    const dbWrites: Array<{ sql: string; args: unknown[] }> = [];

    const mockDb = {
      prepare(sql: string) {
        return {
          bind(...args: unknown[]) {
            return {
              async first() {
                if (sql.includes("FROM sessions s")) {
                  if (args[0] !== sessionHash) return null;
                  return {
                    id: "adm-1",
                    email: "admin@evminovusa.com",
                    name: "Admin",
                    phone: "",
                    password_hash: null,
                    google_id: null,
                    avatar_url: null,
                    role: "admin",
                    locale: "en",
                    created_at: "2026-12-01T00:00:00Z",
                    last_login_at: "2026-12-01T00:00:00Z",
                  };
                }
                if (sql.includes("FROM orders WHERE id = ?")) {
                  return {
                    id: "ord_manual_1",
                    order_ref: "EV-DIRECT-77",
                    mode: "order_reservation",
                    status: purchaseAlreadyTracked ? "confirmed" : "new",
                    customer_name: "David",
                    customer_email: "david@example.com",
                    customer_phone: "+17473060140",
                    product_slug: "3-piece-travel-board",
                    product_name: "3-Piece Folding Board",
                    finish: "Light Natural Pine",
                    shipping_method: "direct",
                    include_stand: 0,
                    include_hsa_doc: 1,
                    total_usd: 480,
                    state_or_country: "California (CA)",
                    address: "100 Main St",
                    customer_notes: "",
                    locale: "en",
                  };
                }
                if (sql.includes("manual_purchase_tracked")) {
                  return purchaseAlreadyTracked ? { id: "evt_manual_1" } : null;
                }
                return null;
              },
              async all() {
                return { results: [] };
              },
              async run() {
                dbWrites.push({ sql, args });
                return { success: true };
              },
            };
          },
        };
      },
    } as unknown as D1Database;

    const fetchMock = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(new Response(JSON.stringify({ events_received: 1 }), { status: 200 }));

    const res1 = await adminOrdersPatch({
      request: new Request("https://evminovusa.com/api/admin/orders", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Cookie: `evminov_session=${rawSession}`,
        },
        body: JSON.stringify({ id: "ord_manual_1", status: "paid" }),
      }),
      env: {
        DB: mockDb,
        GA4_API_SECRET: "secret_us",
        META_PIXEL_ID: "1234567890",
        META_CAPI_ACCESS_TOKEN: "meta_token",
      },
    } as unknown as Parameters<typeof adminOrdersPatch>[0]);

    expect(res1.status).toBe(200);
    expect(dbWrites.some((w) => w.sql.includes("manual_purchase_tracked"))).toBe(true);
    expect(fetchMock).toHaveBeenCalledTimes(2); // GA4 MP purchase + Meta CAPI Purchase

    // Repeat transition after prior tracking does not duplicate server purchase
    purchaseAlreadyTracked = true;
    fetchMock.mockClear();
    const res2 = await adminOrdersPatch({
      request: new Request("https://evminovusa.com/api/admin/orders", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Cookie: `evminov_session=${rawSession}`,
        },
        body: JSON.stringify({ id: "ord_manual_1", status: "paid" }),
      }),
      env: {
        DB: mockDb,
        GA4_API_SECRET: "secret_us",
        META_PIXEL_ID: "1234567890",
        META_CAPI_ACCESS_TOKEN: "meta_token",
      },
    } as unknown as Parameters<typeof adminOrdersPatch>[0]);

    expect(res2.status).toBe(200);
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
