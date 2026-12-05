import { createElement, type ReactElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import {
  BreadcrumbJsonLd,
  CalculatorWebAppJsonLd,
  CentersNetworkJsonLd,
  ClinicsB2bJsonLd,
  FounderProfileJsonLd,
  ImageLicenseJsonLd,
  OrganizationAndWebsiteSchema,
  ProductJsonLd,
  ProductsCatalogJsonLd,
  VideoObjectJsonLd,
} from "@/components/seo/JsonLd";
import { OFFICIAL_ACCESSORIES, PRODUCTS } from "@/data/products";
import { getAllVideoSlugs, getVideoBySlug } from "@/data/videos";
import { LOCALES } from "@/i18n/types";
import { ACTIVE_NON_DEFAULT_LOCALES } from "@/lib/region-config";

const ISO_8601_DATETIME_TZ_RE =
  /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/;

function extractJsonLd(element: ReactElement): Record<string, unknown> {
  const html = renderToStaticMarkup(element);
  const match = html.match(
    /<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/
  );
  if (!match) {
    throw new Error(`Expected JSON-LD script in rendered output: ${html}`);
  }
  return JSON.parse(match[1]) as Record<string, unknown>;
}

function collectNodesByType(
  node: unknown,
  targetType: string,
  acc: Array<Record<string, unknown>> = []
): Array<Record<string, unknown>> {
  if (!node || typeof node !== "object") return acc;
  if (Array.isArray(node)) {
    for (const item of node) collectNodesByType(item, targetType, acc);
    return acc;
  }
  const rec = node as Record<string, unknown>;
  const nodeType = rec["@type"];
  if (
    nodeType === targetType ||
    (Array.isArray(nodeType) && nodeType.includes(targetType))
  ) {
    acc.push(rec);
  }
  for (const val of Object.values(rec)) {
    if (val && typeof val === "object") {
      collectNodesByType(val, targetType, acc);
    }
  }
  return acc;
}

describe("JSON-LD Google Search Console Rich Result Compliance", () => {
  it("emits valid ProductJsonLd as ProductGroup with 4 localized variants and compliant Offers across all products and 6 locales", () => {
    for (const product of PRODUCTS) {
      for (const lang of LOCALES) {
        const schema = extractJsonLd(
          createElement(ProductJsonLd, { product, lang })
        );

        expect(schema["@type"]).toBe("ProductGroup");
        expect(typeof schema.name).toBe("string");
        expect((schema.name as string).trim().length).toBeGreaterThan(0);
        expect((schema.name as string).length).toBeLessThanOrEqual(150);
        expect(schema.productGroupID).toBe(product.sku);
        expect(schema.variesBy).toEqual([
          "https://schema.org/size",
          "https://schema.org/color",
        ]);
        expect(schema.aggregateRating).toBeDefined();

        const agg = schema.aggregateRating as Record<string, unknown>;
        expect(agg.ratingValue).toBeTruthy();
        expect(agg.reviewCount).toBeTruthy();

        expect(Array.isArray(schema.review)).toBe(true);
        expect((schema.review as unknown[]).length).toBeGreaterThan(0);

        const variants = schema.hasVariant as Array<Record<string, unknown>>;
        expect(Array.isArray(variants)).toBe(true);
        expect(variants).toHaveLength(4);

        for (const variant of variants) {
          expect(variant["@type"]).toBe("Product");
          expect(typeof variant.name).toBe("string");
          expect((variant.name as string).trim().length).toBeGreaterThan(0);
          expect((variant.name as string).length).toBeLessThanOrEqual(150);
          expect(variant.inProductGroupWithID).toBe(product.sku);
          expect(typeof variant.size).toBe("string");
          expect(typeof variant.color).toBe("string");
          const offers = variant.offers as Array<Record<string, unknown>>;
          expect(Array.isArray(offers)).toBe(true);
          expect(offers).toHaveLength(2);

          for (const offer of offers) {
            expect(offer["@type"]).toBe("Offer");
            expect(offer["@type"]).not.toBe("AggregateOffer");
            expect(typeof offer.validFrom).toBe("string");
            expect(offer.validFrom as string).toMatch(ISO_8601_DATETIME_TZ_RE);
            expect(typeof offer.priceValidUntil).toBe("string");
            expect((offer.priceValidUntil as string).length).toBeGreaterThan(0);

            expect(offer.shippingDetails).toBeDefined();
            const returnPolicy = offer.hasMerchantReturnPolicy as Record<
              string,
              unknown
            >;
            expect(returnPolicy).toBeDefined();
            expect(returnPolicy.returnFees).toBe(
              "https://schema.org/ReturnFeesCustomerResponsibility"
            );
            expect(returnPolicy.returnShippingFeesAmount).toBeUndefined();
          }
        }
      }
    }
  });

  it("emits single-video VideoObjectJsonLd with WebPage.mainEntity, ISO 8601 uploadDate, and localized Clip Key Moments", () => {
    for (const videoSlug of getAllVideoSlugs()) {
      const videoMeta = getVideoBySlug(videoSlug)!;
      for (const lang of LOCALES) {
        const schema = extractJsonLd(
          createElement(VideoObjectJsonLd, { lang, videoSlug })
        );
        const webPages = collectNodesByType(schema, "WebPage");
        expect(webPages).toHaveLength(1);
        const videos = collectNodesByType(schema, "VideoObject");
        expect(videos).toHaveLength(1);

        const video = videos[0];
        const webPage = webPages[0];
        const expectedPrefix = lang === "en" ? "" : `/${lang}`;
        const expectedWatchUrl = `https://evminovusa.com${expectedPrefix}/watch/${videoSlug}/`;

        expect(webPage.url).toBe(expectedWatchUrl);
        expect(webPage.mainEntity).toEqual({ "@id": `${expectedWatchUrl}#video` });
        expect(video["@id"]).toBe(`${expectedWatchUrl}#video`);
        expect(video.mainEntityOfPage).toEqual({ "@id": `${expectedWatchUrl}#webpage` });
        expect(typeof video.uploadDate).toBe("string");
        expect(video.uploadDate as string).toMatch(ISO_8601_DATETIME_TZ_RE);
        const ts = Date.parse(video.uploadDate as string);
        expect(Number.isFinite(ts)).toBe(true);
        expect(ts).toBeLessThanOrEqual(Date.now());
        expect(video.embedUrl).toBe(`https://www.youtube.com/embed/${videoMeta.id}`);
        expect(video.contentUrl).toBeUndefined();
        expect(Array.isArray(video.thumbnailUrl)).toBe(true);
        expect((video.thumbnailUrl as unknown[]).length).toBeGreaterThanOrEqual(2);
        const clips = video.hasPart as Array<Record<string, unknown>>;
        expect(Array.isArray(clips)).toBe(true);
        expect(clips.length).toBe(3);
        for (const clip of clips) {
          expect(clip["@type"]).toBe("Clip");
          expect(typeof clip.startOffset).toBe("number");
          expect(clip.url).toBe(`${expectedWatchUrl}?t=${clip.startOffset}`);
        }
      }
    }
  });

  it("does not emit bare paid Offer nodes in OrganizationAndWebsiteSchema or ClinicsB2bJsonLd without shipping and return policies", () => {
    const schemas = [
      extractJsonLd(createElement(OrganizationAndWebsiteSchema, { lang: "en" })),
      extractJsonLd(
        createElement(ClinicsB2bJsonLd, {
          lang: "en",
          title: "Clinics",
          description: "Clinics B2B",
        })
      ),
    ];

    for (const schema of schemas) {
      const productNodes = collectNodesByType(schema, "Product");
      for (const prod of productNodes) {
        const hasAnyRequired =
          Boolean(prod.offers) ||
          Boolean(prod.review) ||
          Boolean(prod.aggregateRating);
        expect(hasAnyRequired).toBe(true);
      }
      const offerNodes = collectNodesByType(schema, "Offer").filter(
        (offer) => Number(offer.price) > 0
      );
      expect(offerNodes).toHaveLength(0);
    }
  });

  it("localizes ProductJsonLd description and inLanguage for all non-English active locales", () => {
    for (const product of PRODUCTS) {
      for (const lang of ACTIVE_NON_DEFAULT_LOCALES) {
        const schema = extractJsonLd(
          createElement(ProductJsonLd, { product, lang })
        );
        expect(schema.description).not.toBe(product.subtitle);
        expect(typeof schema.inLanguage).toBe("string");
        expect(schema.inLanguage).not.toMatch(/^en-/);
      }
    }
  });

  it("emits valid ProductsCatalogJsonLd with full GSC Product & Merchant schemas for all 6 accessories across 6 locales", () => {
    for (const lang of LOCALES) {
      const schema = extractJsonLd(createElement(ProductsCatalogJsonLd, { lang }));
      const products = collectNodesByType(schema, "Product");
      expect(products).toHaveLength(OFFICIAL_ACCESSORIES.length);

      for (const accProd of products) {
        expect(typeof accProd.name).toBe("string");
        expect((accProd.name as string).trim().length).toBeGreaterThan(0);
        expect((accProd.name as string).length).toBeLessThanOrEqual(150);
        expect(accProd.brand).toBeDefined();
        expect(accProd.mpn).toBeTruthy();
        expect(accProd.sku).toBeTruthy();
        expect(accProd.aggregateRating).toBeDefined();
        expect(Array.isArray(accProd.review)).toBe(true);
        expect((accProd.review as unknown[]).length).toBeGreaterThan(0);

        const offer = accProd.offers as Record<string, unknown>;
        expect(offer["@type"]).toBe("Offer");
        expect(typeof offer.validFrom).toBe("string");
        expect(offer.validFrom as string).toMatch(ISO_8601_DATETIME_TZ_RE);
        expect(offer.shippingDetails).toBeDefined();
        const returnPolicy = offer.hasMerchantReturnPolicy as Record<string, unknown>;
        expect(returnPolicy.returnFees).toBe(
          "https://schema.org/ReturnFeesCustomerResponsibility"
        );
      }
    }
  });

  it("emits valid ImageObject license, Dataset, ProfilePage, named BreadcrumbList, and non-self-serving Centers schema across 6 locales", () => {
    for (const lang of LOCALES) {
      const imgSchema = extractJsonLd(
        createElement(ImageLicenseJsonLd, {
          lang,
          images: [{ url: "/images/authentic/hero-full-device-traction.jpg", caption: "Evminov Board" }],
        })
      );
      const imgNodes = collectNodesByType(imgSchema, "ImageObject");
      expect(imgNodes).toHaveLength(1);
      expect(imgNodes[0].contentUrl).toBeTruthy();
      expect(String(imgNodes[0].license)).toContain("#image-license");
      expect(imgNodes[0].creditText).toBe("Evminov Spine Systems");

      const calcSchema = extractJsonLd(createElement(CalculatorWebAppJsonLd, { lang }));
      const dsNodes = collectNodesByType(calcSchema, "Dataset");
      expect(dsNodes).toHaveLength(1);
      expect(String(dsNodes[0].description).length).toBeGreaterThanOrEqual(50);
      expect(String(dsNodes[0].description).length).toBeLessThanOrEqual(5000);
      const dist = dsNodes[0].distribution as Array<Record<string, unknown>>;
      expect(dist).toHaveLength(2);
      expect(String(dist[0].contentUrl)).toContain(".csv");

      const profSchema = extractJsonLd(
        createElement(FounderProfileJsonLd, {
          lang,
          founderName: "Vyacheslav Evminov",
          founderSubtitle: "Founder",
          bioSummary: "Patented spine conditioning pioneer since 1996.",
        })
      );
      expect(profSchema["@type"]).toBe("ProfilePage");
      const mainEntity = profSchema.mainEntity as Record<string, unknown>;
      expect(mainEntity["@type"]).toBe("Person");
      expect(mainEntity.name).toBe("Vyacheslav Evminov");

      const bcSchema = extractJsonLd(
        createElement(BreadcrumbJsonLd, {
          items: [
            { name: "Home", url: "https://evminovusa.com/" },
            { name: "Guides", url: "https://evminovusa.com/guides/" },
          ],
        })
      );
      expect(bcSchema["@type"]).toBe("BreadcrumbList");
      expect(bcSchema.name).toBe("Home › Guides");

      const centersSchema = extractJsonLd(createElement(CentersNetworkJsonLd, { lang }));
      const gyms = collectNodesByType(centersSchema, "ExerciseGym");
      expect(gyms.length).toBeGreaterThan(0);
      for (const g of gyms) {
        expect(g.aggregateRating).toBeUndefined();
      }
    }
  });
});
