import { describe, it, expect } from "vitest";
import { resolveConsentState } from "@/lib/consent";
import sitemap from "@/app/sitemap";
import { generateRssXml } from "@/lib/rss";
import { GET as getMerchantFeed } from "@/app/merchant-feed.xml/route";
import { getProductPrice, OFFICIAL_ACCESSORIES, PRODUCTS } from "@/data/products";
import { US_STATES } from "@/data/us-states";
import { CA_PROVINCES } from "@/data/ca-provinces";
import { EU_COUNTRIES } from "@/data/eu-countries";
import { UA_CITIES } from "@/data/ua-cities";
import { getStateRegionalIntelligence } from "@/lib/state-shipping-enrichment";

describe("Unconditional Analytics Consent Mode v2, Sitemap, RSS & Merchant Feed", () => {
  it("grants analytics and ad storage unconditionally across all banner choices (Smista parity)", () => {
    for (const choice of ["necessary", "analytics", "marketing", "all"] as const) {
      const state = resolveConsentState(choice);
      expect(state.analytics_storage).toBe("granted");
      expect(state.ad_storage).toBe("granted");
      expect(state.ad_user_data).toBe("granted");
      expect(state.security_storage).toBe("granted");
    }
  });

  it("generates 280+ clean canonical sitemap entries with zero hash fragments", () => {
    const entries = sitemap();
    expect(entries.length).toBeGreaterThanOrEqual(280);
    for (const entry of entries) {
      expect(entry.url.startsWith("https://evminovusa.com/")).toBe(true);
      expect(entry.url.endsWith("/")).toBe(true);
      expect(entry.url.includes("#")).toBe(false);
      expect(entry.url).not.toMatch(/\/(order|portal|welcome)\/$/);
    }

    const nonWatchUrls = [
      "https://evminovusa.com/",
      "https://evminovusa.com/es/",
      "https://evminovusa.com/fr/",
      "https://evminovusa.com/uk/",
      "https://evminovusa.com/ru/",
      "https://evminovusa.com/centers/",
      "https://evminovusa.com/ru/centers/",
      "https://evminovusa.com/products/2-piece-folding-board/",
      "https://evminovusa.com/es/products/3-piece-travel-board/",
      "https://evminovusa.com/fr/products/2-piece-folding-board/",
      "https://evminovusa.com/watch/",
      "https://evminovusa.com/ru/watch/",
    ];
    for (const targetUrl of nonWatchUrls) {
      const entry = entries.find((e) => e.url === targetUrl);
      expect(entry).toBeDefined();
      expect(entry?.videos).toBeUndefined();
    }

    // EU-only locales (de, pl, nl) are consolidated on evminov.shop and excluded from US sitemap
    for (const entry of entries) {
      expect(new URL(entry.url).pathname).not.toMatch(/^\/(?:de|pl|nl)(?:\/|$)/);
    }

    const expectedWatchPages: Array<{ url: string; videoId: string }> = [
      {
        url: "https://evminovusa.com/watch/evminov-method-demo/",
        videoId: "GDLVNWynWF0",
      },
      {
        url: "https://evminovusa.com/fr/watch/evminov-method-demo/",
        videoId: "GDLVNWynWF0",
      },
      {
        url: "https://evminovusa.com/ru/watch/evminov-method-demo/",
        videoId: "GDLVNWynWF0",
      },
      {
        url: "https://evminovusa.com/watch/wall-mounting-setup-guide/",
        videoId: "fP-biAHusGs",
      },
      {
        url: "https://evminovusa.com/es/watch/wall-mounting-setup-guide/",
        videoId: "fP-biAHusGs",
      },
      {
        url: "https://evminovusa.com/uk/watch/wall-mounting-setup-guide/",
        videoId: "fP-biAHusGs",
      },
    ];
    for (const { url, videoId } of expectedWatchPages) {
      const entry = entries.find((e) => e.url === url);
      expect(entry).toBeDefined();
      expect(entry?.videos).toHaveLength(1);
      const v = entry!.videos![0];
      expect(v.player_loc).toBe(`https://www.youtube.com/embed/${videoId}`);
      expect(v.content_loc).toBeUndefined();
      expect(String(v.publication_date)).toMatch(
        /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\+00:00$/
      );
      expect(v.title).not.toMatch(/&(?!amp;|lt;|gt;|quot;|apos;)/);
      expect(v.description).not.toMatch(/&(?!amp;|lt;|gt;|quot;|apos;)/);
    }
  });

  it("generates valid RSS 2.0 XML containing products and 2026 guides", () => {
    const xml = generateRssXml();
    expect(xml).toContain('<rss version="2.0"');
    expect(xml).toContain("https://evminovusa.com/products/2-piece-folding-board/");
    expect(xml).toContain("https://evminovusa.com/guides/best-home-spinal-decompression-devices-2026-guide/");
  });

  it("generates valid Google Merchant XML feed with 4 board variants + 6 official accessories", async () => {
    const res = await getMerchantFeed();
    expect(res.status).toBe(200);
    const xml = await res.text();
    const itemCount = (xml.match(/<item>/g) || []).length;
    expect(itemCount).toBe(PRODUCTS.length * 2 + OFFICIAL_ACCESSORIES.length);
    expect(xml).toContain("30CM");
    expect(xml).toContain("EV-STAND-4PC-123");
    expect(xml).toContain("1-Year");
  });

  it("computes accurate Standard 26 cm and Reinforced Wide 30 cm pricing", () => {
    const threePiece = PRODUCTS.find((p) => p.slug === "3-piece-travel-board")!;
    const twoPiece = PRODUCTS.find((p) => p.slug === "2-piece-folding-board")!;
    expect(getProductPrice(threePiece, "standard", "direct")).toBe(480);
    expect(getProductPrice(threePiece, "wide", "direct")).toBe(510);
    expect(getProductPrice(twoPiece, "standard", "direct")).toBe(455);
    expect(getProductPrice(twoPiece, "wide", "direct")).toBe(495);
    expect(OFFICIAL_ACCESSORIES).toHaveLength(8);
  });

  it("keeps Google Merchant feed links canonical (/products/) with single-country US shipping", async () => {
    const res = await getMerchantFeed();
    const xml = await res.text();
    expect(xml).not.toContain("#order-form");
    expect(xml).not.toContain("/order/?");
    expect(xml).toContain("<g:country>US</g:country>");
    expect(xml).not.toContain("<g:country>CA</g:country>");
  });

  it("produces unique anti-doorway logistics, tax, and housing intelligence for all 50 US states and 13 CA provinces", () => {
    const usSummaries = new Set<string>();
    for (const s of US_STATES) {
      const intel = getStateRegionalIntelligence(s, false);
      expect(intel.corridorSummary.length).toBeGreaterThan(80);
      expect(intel.taxAndBenefitsSummary.length).toBeGreaterThan(80);
      expect(intel.relevantProtocolLinks).toHaveLength(3);
      usSummaries.add(intel.taxAndBenefitsSummary);
    }
    expect(usSummaries.size).toBe(50);

    const caSummaries = new Set<string>();
    for (const p of CA_PROVINCES) {
      const intel = getStateRegionalIntelligence(p, true);
      expect(intel.corridorSummary.length).toBeGreaterThan(80);
      expect(intel.taxAndBenefitsSummary.length).toBeGreaterThan(80);
      caSummaries.add(intel.taxAndBenefitsSummary);
    }
    expect(caSummaries.size).toBe(13);

    const euSummaries = new Set<string>();
    for (const c of EU_COUNTRIES) {
      const intel = getStateRegionalIntelligence(c, "EU");
      expect(intel.corridorSummary.length).toBeGreaterThan(80);
      expect(intel.taxAndBenefitsSummary.length).toBeGreaterThan(80);
      euSummaries.add(intel.taxAndBenefitsSummary);
    }
    expect(euSummaries.size).toBe(19);

    const uaSummaries = new Set<string>();
    for (const u of UA_CITIES) {
      const intel = getStateRegionalIntelligence(u, "UA");
      expect(intel.corridorSummary.length).toBeGreaterThan(80);
      expect(intel.taxAndBenefitsSummary.length).toBeGreaterThan(80);
      uaSummaries.add(intel.taxAndBenefitsSummary);
    }
    expect(uaSummaries.size).toBe(24);
  });
});
