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
  sendMetaCapiEvent,
  sha256Normalized,
} from "../../functions/_lib/server-analytics";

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
      lead_channel: "order_wizard",
    });
  });

  it("validates US and CA 1-click GTM container JSON schemas (exportFormatVersion 2)", () => {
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
});
