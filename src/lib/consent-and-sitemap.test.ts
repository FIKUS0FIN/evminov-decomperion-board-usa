import { describe, it, expect } from "vitest";
import { resolveConsentState } from "@/lib/consent";
import sitemap from "@/app/sitemap";
import { generateRssXml } from "@/lib/rss";
import { GET as getMerchantFeed } from "@/app/merchant-feed.xml/route";
import { getProductPrice, OFFICIAL_ACCESSORIES, PRODUCTS } from "@/data/products";
import { US_STATES } from "@/data/us-states";
import { CA_PROVINCES } from "@/data/ca-provinces";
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

    const expectedVideoUrls = [
      "https://evminovusa.com/",
      "https://evminovusa.com/fr/",
      "https://evminovusa.com/pl/",
      "https://evminovusa.com/nl/",
      "https://evminovusa.com/centers/",
      "https://evminovusa.com/products/2-piece-folding-board/",
      "https://evminovusa.com/de/products/3-piece-travel-board/",
      "https://evminovusa.com/pl/products/3-piece-travel-board/",
      "https://evminovusa.com/nl/products/2-piece-folding-board/",
    ];
    for (const targetUrl of expectedVideoUrls) {
      const entry = entries.find((e) => e.url === targetUrl);
      expect(entry).toBeDefined();
      expect(entry?.videos).toHaveLength(2);
      for (const v of entry!.videos!) {
        expect(v.player_loc).toMatch(/^https:\/\/www\.youtube\.com\/embed\//);
        expect(v.content_loc).toBeUndefined();
        expect(String(v.publication_date)).toMatch(
          /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\+00:00$/
        );
        expect(v.title).not.toMatch(/&(?!amp;|lt;|gt;|quot;|apos;)/);
        expect(v.description).not.toMatch(/&(?!amp;|lt;|gt;|quot;|apos;)/);
      }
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
    expect(OFFICIAL_ACCESSORIES).toHaveLength(6);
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
  });
});
