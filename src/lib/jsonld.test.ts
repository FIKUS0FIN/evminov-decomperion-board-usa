import { createElement, type ReactElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import {
  OrganizationAndWebsiteSchema,
  ProductJsonLd,
  VideoObjectJsonLd,
} from "@/components/seo/JsonLd";
import { PRODUCTS } from "@/data/products";
import { LOCALES } from "@/i18n/types";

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
  it("emits valid ProductJsonLd with Offer array, validFrom, and ReturnFeesCustomerResponsibility across all products and 6 locales", () => {
    for (const product of PRODUCTS) {
      for (const lang of LOCALES) {
        const schema = extractJsonLd(
          createElement(ProductJsonLd, { product, lang })
        );

        expect(schema["@type"]).toBe("Product");
        expect(schema.aggregateRating).toBeDefined();

        const agg = schema.aggregateRating as Record<string, unknown>;
        expect(agg.ratingValue).toBeTruthy();
        expect(agg.reviewCount).toBeTruthy();

        expect(Array.isArray(schema.review)).toBe(true);
        expect((schema.review as unknown[]).length).toBeGreaterThan(0);

        expect(Array.isArray(schema.offers)).toBe(true);
        const offers = schema.offers as Array<Record<string, unknown>>;
        expect(offers.length).toBeGreaterThan(0);

        for (const offer of offers) {
          expect(offer["@type"]).toBe("Offer");
          expect(offer["@type"]).not.toBe("AggregateOffer");
          expect(typeof offer.validFrom).toBe("string");
          expect(offer.validFrom as string).toMatch(ISO_8601_DATETIME_TZ_RE);
          expect(typeof offer.priceValidUntil).toBe("string");
          expect((offer.priceValidUntil as string).length).toBeGreaterThan(0);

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
  });

  it("emits VideoObjectJsonLd with ISO 8601 uploadDate including timezone in the past", () => {
    const schema = extractJsonLd(createElement(VideoObjectJsonLd));
    const videos = collectNodesByType(schema, "VideoObject");
    expect(videos.length).toBeGreaterThan(0);

    for (const video of videos) {
      expect(typeof video.uploadDate).toBe("string");
      expect(video.uploadDate as string).toMatch(ISO_8601_DATETIME_TZ_RE);
      const ts = Date.parse(video.uploadDate as string);
      expect(Number.isFinite(ts)).toBe(true);
      expect(ts).toBeLessThanOrEqual(Date.now());
    }
  });

  it("does not emit bare Product nodes in OrganizationAndWebsiteSchema without offers, review, or aggregateRating", () => {
    const schema = extractJsonLd(
      createElement(OrganizationAndWebsiteSchema, { lang: "en" })
    );
    const productNodes = collectNodesByType(schema, "Product");
    for (const prod of productNodes) {
      const hasAnyRequired =
        Boolean(prod.offers) ||
        Boolean(prod.review) ||
        Boolean(prod.aggregateRating);
      expect(hasAnyRequired).toBe(true);
    }
  });
});
