import { describe, it, expect } from "vitest";
import { LOCALES } from "@/i18n/types";
import { getDictionary } from "@/i18n/dictionaries";
import {
  buildPrefilledOrderUrl,
  getCanonicalUrl,
  getCrossRegionStoreUrl,
  getHreflangAlternates,
  getLocalizedHref,
  getRegionalHreflang,
} from "@/lib/url";
import { PRODUCTS } from "@/data/products";
import { COMPARISONS } from "@/data/comparisons";
import { GUIDES } from "@/data/guides";
import { GLOBAL_FAQS } from "@/data/faq";
import { CENTERS } from "@/data/heritage";
import { CONDITIONS } from "@/data/conditions";
import { VERIFIED_REVIEWS, GLOBAL_BRAND_RATING, formatLocalizedPublishedRelative } from "@/data/reviews";
import { CLINICS_B2B_COPY } from "@/i18n/locales/clinics";
import { US_STATES } from "@/data/us-states";
import {
  getLocalizedComparisonMeta,
  getLocalizedConditionMeta,
  getLocalizedGuideMeta,
} from "@/i18n/content-meta";

describe("5-Language URL Routing & Single-Source-of-Truth Integrity", () => {
  it("routes English to root `/` and non-default locales to `/<lang>/`", () => {
    expect(getLocalizedHref("/products/", "en")).toBe("/products/");
    expect(getLocalizedHref("/products/", "es")).toBe("/es/products/");
    expect(getLocalizedHref("/products/", "fr")).toBe("/fr/products/");
    expect(getLocalizedHref("/products/", "de")).toBe("/de/products/");
    expect(getLocalizedHref("/products/", "pl")).toBe("/pl/products/");
    expect(getLocalizedHref("/products/", "nl")).toBe("/nl/products/");
    expect(getLocalizedHref("/products/", "uk")).toBe("/uk/products/");
    expect(getLocalizedHref("/products/", "ru")).toBe("/ru/products/");
    expect(getLocalizedHref("/es/guides/", "en")).toBe("/guides/");
  });

  it("builds exact canonical URLs and full reciprocal 25/30-tag 4-domain hreflang maps", () => {
    expect(getCanonicalUrl("/", "en")).toBe("https://evminovusa.com/");
    expect(getCanonicalUrl("/order/", "uk")).toBe("https://evminovusa.com/uk/order/");
    expect(getCanonicalUrl("/products/", "es")).toBe("https://evminovusa.com/es/products/");
    expect(getCanonicalUrl("/shipping/", "fr")).toBe("https://evminovusa.com/fr/shipping/");

    const alts = getHreflangAlternates("/products/standard-pine-board/");
    expect(Object.keys(alts)).toHaveLength(25);
    expect(alts["en-US"]).toBe("https://evminovusa.com/products/standard-pine-board/");
    expect(alts["en-CA"]).toBe("https://evminovcanada.com/products/standard-pine-board/");
    expect(alts["en-GB"]).toBe("https://evminov.shop/products/standard-pine-board/");
    expect(alts["en-IE"]).toBe("https://evminov.shop/products/standard-pine-board/");
    expect(alts["es-US"]).toBe("https://evminovusa.com/es/products/standard-pine-board/");
    expect(alts["es-ES"]).toBe("https://evminov.shop/es/products/standard-pine-board/");
    expect(alts["es-CA"]).toBeUndefined();
    expect(alts["fr-CA"]).toBe("https://evminovcanada.com/fr/products/standard-pine-board/");
    expect(alts["fr-US"]).toBe("https://evminovusa.com/fr/products/standard-pine-board/");
    expect(alts["fr-FR"]).toBe("https://evminov.shop/fr/products/standard-pine-board/");
    expect(alts["fr-BE"]).toBe("https://evminov.shop/fr/products/standard-pine-board/");
    expect(alts["de-DE"]).toBe("https://evminov.shop/de/products/standard-pine-board/");
    expect(alts["de-AT"]).toBe("https://evminov.shop/de/products/standard-pine-board/");
    expect(alts["de-CH"]).toBe("https://evminov.shop/de/products/standard-pine-board/");
    expect(alts["de-US"]).toBeUndefined();
    expect(alts["de-CA"]).toBeUndefined();
    expect(alts["pl-PL"]).toBe("https://evminov.shop/pl/products/standard-pine-board/");
    expect(alts["pl-US"]).toBeUndefined();
    expect(alts["pl-CA"]).toBeUndefined();
    expect(alts["nl-NL"]).toBe("https://evminov.shop/nl/products/standard-pine-board/");
    expect(alts["nl-BE"]).toBe("https://evminov.shop/nl/products/standard-pine-board/");
    expect(alts["nl-US"]).toBeUndefined();
    expect(alts["nl-CA"]).toBeUndefined();
    expect(alts["uk-UA"]).toBe("https://evminovsboard.kyiv.ua/products/standard-pine-board/");
    expect(alts["uk-PL"]).toBe("https://evminov.shop/uk/products/standard-pine-board/");
    expect(alts["uk-US"]).toBe("https://evminovusa.com/uk/products/standard-pine-board/");
    expect(alts["uk-CA"]).toBe("https://evminovcanada.com/uk/products/standard-pine-board/");
    expect(alts["ru-UA"]).toBe("https://evminovsboard.kyiv.ua/ru/products/standard-pine-board/");
    expect(alts["ru"]).toBe("https://evminov.shop/ru/products/standard-pine-board/");
    expect(alts["ru-US"]).toBe("https://evminovusa.com/ru/products/standard-pine-board/");
    expect(alts["ru-CA"]).toBe("https://evminovcanada.com/ru/products/standard-pine-board/");
    expect(alts["x-default"]).toBe("https://evminovusa.com/products/standard-pine-board/");

    const homeAlts = getHreflangAlternates("/");
    expect(Object.keys(homeAlts)).toHaveLength(34);
    expect(homeAlts["it-IT"]).toBe("https://evminov.shop/it/");
    expect(homeAlts["it-CH"]).toBe("https://evminov.shop/it/");
    expect(homeAlts["cs-CZ"]).toBe("https://evminov.shop/cs/");
    expect(homeAlts["sk-SK"]).toBe("https://evminov.shop/sk/");
    expect(homeAlts["ro-RO"]).toBe("https://evminov.shop/ro/");
    expect(homeAlts["pt-PT"]).toBe("https://evminov.shop/pt/");
    expect(homeAlts["sv-SE"]).toBe("https://evminov.shop/sv/");
    expect(homeAlts["hu-HU"]).toBe("https://evminov.shop/hu/");
    expect(homeAlts["he-IL"]).toBe("https://evminov.shop/he/");

    expect(getRegionalHreflang("uk", "CA")).toBe("uk-CA");
    expect(getRegionalHreflang("uk", "UA")).toBe("uk-UA");
    expect(getRegionalHreflang("ru", "UA")).toBe("ru-UA");
    expect(getRegionalHreflang("de", "CA")).toBe("en-CA");
    expect(getRegionalHreflang("uk", "US")).toBe("uk-US");
    expect(getRegionalHreflang("uk", "EU")).toBe("uk-PL");
    expect(getRegionalHreflang("de", "EU")).toBe("de-DE");
    expect(getRegionalHreflang("pl", "EU")).toBe("pl-PL");
    expect(getRegionalHreflang("nl", "EU")).toBe("nl-NL");
    expect(getRegionalHreflang("en", "EU")).toBe("en-GB");
    expect(getCrossRegionStoreUrl("/uk/guides/", "uk", "CA")).toBe(
      "https://evminovcanada.com/uk/guides/"
    );
    expect(getCrossRegionStoreUrl("/uk/guides/", "uk", "UA")).toBe(
      "https://evminovsboard.kyiv.ua/guides/"
    );
    expect(getCrossRegionStoreUrl("/fr/products/3-piece-travel-board/", "fr", "CA")).toBe(
      "https://evminovcanada.com/fr/products/3-piece-travel-board/"
    );
    expect(getCrossRegionStoreUrl("/de/products/3-piece-travel-board/", "de", "CA")).toBe(
      "https://evminovcanada.com/products/3-piece-travel-board/"
    );
    expect(getCrossRegionStoreUrl("/de/products/3-piece-travel-board/", "de", "EU")).toBe(
      "https://evminov.shop/de/products/3-piece-travel-board/"
    );
    expect(getCrossRegionStoreUrl("/shipping/california/", "en", "CA")).toBe(
      "https://evminovcanada.com/shipping/"
    );
    expect(getCrossRegionStoreUrl("/shipping/california/", "en", "EU")).toBe(
      "https://evminov.shop/shipping/"
    );
    expect(getCrossRegionStoreUrl("/shipping/california/", "en", "UA")).toBe(
      "https://evminovsboard.kyiv.ua/shipping/"
    );
    expect(getCrossRegionStoreUrl("/products/1-piece-solid-board/", "uk", "US")).toBe(
      "https://evminovusa.com/uk/products/"
    );
    expect(getCrossRegionStoreUrl("/products/1-piece-solid-board/", "de", "EU")).toBe(
      "https://evminov.shop/de/products/1-piece-solid-board/"
    );

    const euUaAlts = getHreflangAlternates("/products/1-piece-solid-board/", ["uk", "ru"]);
    expect(Object.keys(euUaAlts)).toHaveLength(16);
    expect(euUaAlts["en-GB"]).toBe("https://evminov.shop/products/1-piece-solid-board/");
    expect(euUaAlts["de-DE"]).toBe("https://evminov.shop/de/products/1-piece-solid-board/");
    expect(euUaAlts["uk-UA"]).toBe("https://evminovsboard.kyiv.ua/products/1-piece-solid-board/");
    expect(euUaAlts["ru-UA"]).toBe("https://evminovsboard.kyiv.ua/ru/products/1-piece-solid-board/");
    expect(euUaAlts["x-default"]).toBe("https://evminov.shop/products/1-piece-solid-board/");
  });

  it("builds deep-linked pre-filled order URLs", () => {
    const url = buildPrefilledOrderUrl({
      lang: "es",
      product: "wide-heavy-duty-board",
      shipping: "express",
      stand: true,
      step: 2,
    });
    expect(url).toContain("/es/order/?");
    expect(url).toContain("product=wide-heavy-duty-board");
    expect(url).toContain("stand=1");
    expect(url).toContain("#order-form");
  });

  it("provides populated dictionaries for all 5 languages", () => {
    for (const loc of LOCALES) {
      const d = getDictionary(loc);
      expect(d.hero.title.length).toBeGreaterThan(10);
      expect(d.nav.orderNow.length).toBeGreaterThan(2);
      expect(d.footer.privacy.length).toBeGreaterThan(3);
    }
  });

  it("has all 50 US states, 12 conditions, 18 comparisons, 30 guides, 16 Google Maps reviews, 4 verified Odesa branches, and 2 verified products without legacy bugs", () => {
    expect(US_STATES).toHaveLength(50);
    expect(PRODUCTS).toHaveLength(2);
    expect(CONDITIONS).toHaveLength(12);
    expect(COMPARISONS).toHaveLength(18);
    expect(GUIDES).toHaveLength(30);
    expect(VERIFIED_REVIEWS).toHaveLength(16);
    expect(GLOBAL_BRAND_RATING.ratingValue).toBe("4.9");
    expect(GLOBAL_BRAND_RATING.reviewCount).toBe(296);

    for (const rev of VERIFIED_REVIEWS) {
      expect(rev.source).toBe("google_maps");
      expect(rev.sourceUrl).toMatch(/^https:\/\/maps\.app\.goo\.gl\//);
      for (const loc of LOCALES) {
        expect(rev.copy[loc].headline.length).toBeGreaterThan(8);
        expect(rev.copy[loc].body.length).toBeGreaterThan(20);
      }
    }

    const odesaBranches = CENTERS.filter((c) => c.id.startsWith("odesa-"));
    expect(odesaBranches).toHaveLength(4);
    for (const branch of odesaBranches) {
      expect(branch.googleMapsUrl).toMatch(/^https:\/\/maps\.app\.goo\.gl\//);
      expect(branch.googleRating).toBeGreaterThanOrEqual(4.5);
      expect(branch.googleReviewCount).toBeGreaterThanOrEqual(40);
      for (const loc of LOCALES) {
        expect(branch.localized[loc].name.length).toBeGreaterThan(5);
      }
    }

    const validProductSlugs = new Set(PRODUCTS.map((p) => p.slug));
    for (const c of COMPARISONS) {
      expect(validProductSlugs.has(c.recommendedProductSlug)).toBe(true);
      for (const loc of LOCALES) {
        const meta = getLocalizedComparisonMeta(c.slug, loc, { title: "", description: "" });
        expect(meta.title.length).toBeGreaterThan(10);
        expect(meta.description.length).toBeGreaterThan(30);
      }
    }
    for (const g of GUIDES) {
      expect(validProductSlugs.has(g.recommendedProductSlug)).toBe(true);
      for (const loc of LOCALES) {
        const meta = getLocalizedGuideMeta(g.slug, loc, { title: "", description: "" });
        expect(meta.title.length).toBeGreaterThan(10);
        expect(meta.description.length).toBeGreaterThan(30);
      }
    }
    for (const cond of CONDITIONS) {
      for (const loc of LOCALES) {
        const meta = getLocalizedConditionMeta(cond.slug, loc, { title: "", description: "" });
        expect(meta.title.length).toBeGreaterThan(10);
        expect(meta.description.length).toBeGreaterThan(30);
      }
    }

    const serialized = JSON.stringify({
      PRODUCTS,
      COMPARISONS,
      GUIDES,
      GLOBAL_FAQS,
      CENTERS,
      CONDITIONS,
      VERIFIED_REVIEWS,
      CLINICS_B2B_COPY,
    });
    expect(serialized).not.toMatch(/backbrush/i);
    expect(serialized).not.toMatch(/78 Kanatna/i);
    expect(serialized).not.toMatch(/dQw4w9WgXcQ/i);
    expect(serialized).not.toMatch(/555-7746|555-SPINE|555-38-89|555-0199/);
    expect(serialized).not.toMatch(/apex-root\.com/i);
    expect(serialized).not.toMatch(/FDA Listed/i);
    expect(serialized).not.toMatch(/HIPAA-Compliant/i);
  });

  it("produces unique US vs Canada regional market briefs and semantic cross-links", async () => {
    const {
      getRegionalMarketBrief,
      rankRelatedGuides,
      rankRelatedComparisons,
      regionalizeBodyText,
    } = await import("@/lib/regional-content");
    const { IS_CANADA } = await import("@/lib/region-config");

    const enBrief = getRegionalMarketBrief({
      silo: "guide",
      slug: "drx9000-spinal-decompression-therapy-cost-vs-home-board-guide",
      lang: "en",
    });

    for (const loc of LOCALES) {
      const brief = getRegionalMarketBrief({
        silo: "guide",
        slug: "drx9000-spinal-decompression-therapy-cost-vs-home-board-guide",
        lang: loc,
      });
      expect(brief.heading.length).toBeGreaterThan(8);
      expect(brief.bullets.length).toBeGreaterThanOrEqual(2);
      expect(brief.regionalFaqs.length).toBeGreaterThanOrEqual(1);
      if (loc !== "en") {
        expect(brief.provenanceLine).not.toBe(enBrief.provenanceLine);
      }
      if (loc !== "uk" && loc !== "ru") {
        expect(formatLocalizedPublishedRelative("3 місяці тому", loc)).not.toBe("3 місяці тому");
      } else {
        expect(formatLocalizedPublishedRelative("3 місяці тому", loc).length).toBeGreaterThan(5);
      }
      if (IS_CANADA) {
        expect(brief.heading + " " + brief.bullets.join(" ")).toMatch(/CAD|CRA|Sun Life|Manulife/i);
      } else {
        expect(brief.heading + " " + brief.bullets.join(" ")).toMatch(/HSA|FSA|USD|502|US|EU|HS 9506\.91/i);
      }
    }

    const relatedGuides = rankRelatedGuides(
      "si-joint-pain-vs-sciatica-self-check-and-unloading",
      "sciatica disc SI joint lower back pain decompression",
      GUIDES,
      4
    );
    expect(relatedGuides).toHaveLength(4);
    expect(relatedGuides.some((g) => g.slug === "si-joint-pain-vs-sciatica-self-check-and-unloading")).toBe(false);

    const relatedComparisons = rankRelatedComparisons(
      "evminov-vs-reverse-hyper-machine",
      "reverse hyper herniated disc lumbar decompression",
      COMPARISONS,
      4
    );
    expect(relatedComparisons).toHaveLength(4);
    expect(relatedComparisons.some((c) => c.slug === "evminov-vs-reverse-hyper-machine")).toBe(false);

    const regText = regionalizeBodyText("Use HSA/FSA pre-tax receipts from Glendale, CA.", "en");
    if (IS_CANADA) {
      expect(regText).not.toContain("HSA/FSA");
    } else {
      expect(regText).toContain("HSA/FSA");
    }
  });

  it("includes Israel (he RTL) storefront on EU platform and IL shipping destination", async () => {
    const { EU_WAVE1_LOCALES, IS_ONLINE_PAYMENT_LIVE, isEuWave1Locale } = await import("@/lib/region-config");
    const { EU_WAVE1_STOREFRONTS } = await import("@/data/eu-wave1-storefronts");
    const { getEuCountryBySlug } = await import("@/data/eu-countries");
    const { getHreflangAlternates } = await import("@/lib/url");

    expect(IS_ONLINE_PAYMENT_LIVE).toBe(false);
    expect(EU_WAVE1_LOCALES).toContain("he");
    expect(isEuWave1Locale("he")).toBe(true);
    expect(EU_WAVE1_STOREFRONTS.he.hreflangMain).toBe("he-IL");
    expect(EU_WAVE1_STOREFRONTS.he.boards).toHaveLength(4);
    expect(EU_WAVE1_STOREFRONTS.he.accessories).toHaveLength(10);

    const ilCountry = getEuCountryBySlug("israel");
    expect(ilCountry?.code).toBe("IL");
    expect(ilCountry?.region).toBe("Mediterranean & Israel");

    const homeAlternates = getHreflangAlternates("/");
    expect(homeAlternates["he-IL"]).toBe("https://evminov.shop/he/");
  });
});
