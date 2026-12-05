#!/usr/bin/env node
/**
 * Full-Site 5-Language SEO, Compliance, Schema & AI Indexer Verification Gate
 * Ported & upgraded from smistaelinstallatio for evminovusa.com.
 */

import crypto from "crypto";
import fs from "fs";
import path from "path";

const SITE_REGION = process.env.NEXT_PUBLIC_SITE_REGION?.toUpperCase();
const IS_CANADA = SITE_REGION === "CA";
const IS_EUROPE = SITE_REGION === "EU";
const IS_UKRAINE = SITE_REGION === "UA";
const CANONICAL_ORIGIN = IS_CANADA
  ? "https://evminovcanada.com"
  : IS_EUROPE
  ? "https://evminov.shop"
  : IS_UKRAINE
  ? "https://evminovsboard.kyiv.ua"
  : "https://evminovusa.com";
const ALLOWED_HREFLANG_ORIGINS = [
  "https://evminovusa.com",
  "https://evminovcanada.com",
  "https://evminov.shop",
  "https://evminovsboard.kyiv.ua",
];
const OUT_DIR = path.resolve(process.cwd(), "out");
const INDEXNOW_KEY = "e7f4b29c1a8345d0b6e9c2f1a8d7304b";

const args = process.argv.slice(2);
const liveFlagIndex = args.indexOf("--live");
const isLiveMode = liveFlagIndex !== -1;
const liveBaseUrl = (
  isLiveMode && args[liveFlagIndex + 1] && !args[liveFlagIndex + 1].startsWith("--")
    ? args[liveFlagIndex + 1]
    : process.env.LIVE_SITE_URL || CANONICAL_ORIGIN
).replace(/\/$/, "");

const errors = [];
const warnings = [];

const FORBIDDEN_PATTERNS = [
  { regex: /\bbackbrush\b/i, label: "Forbidden legacy name 'BackBrush'" },
  { regex: /dQw4w9WgXcQ/i, label: "Rickroll placeholder YouTube ID" },
  { regex: /555-7746|555-SPINE|555-38-89|555-0199/i, label: "Fake 555 phone number" },
  { regex: /4242\s*4242\s*4242\s*4242/i, label: "Fake Stripe test card prompt" },
  { regex: /FDA\s+Listed\s*[—-]\s*Class\s+I/i, label: "Unverified FDA Class I Medical Device claim" },
  { regex: /HIPAA-Compliant/i, label: "Unverified HIPAA compliance claim" },
  { regex: /apex-root\.com/i, label: "Staging subdomain apex-root.com leak" },
];

function recordError(context, message) {
  errors.push(`[ERROR] [${context}] ${message}`);
}

function recordWarning(context, message) {
  warnings.push(`[WARN]  [${context}] ${message}`);
}

function extractLocsFromSitemapXml(xml) {
  const urls = [];
  const regex = /<loc>\s*(https?:\/\/[^<\s]+)\s*<\/loc>/gi;
  let match;
  while ((match = regex.exec(xml)) !== null) {
    urls.push(match[1].trim());
  }
  return Array.from(new Set(urls));
}

function pathnameToOutHtmlPath(pathname) {
  const clean = pathname.replace(/^\/+|\/+$/g, "");
  if (!clean) return path.join(OUT_DIR, "index.html");
  return path.join(OUT_DIR, clean, "index.html");
}

function expectedLangForPath(pathname) {
  if (pathname === "/es/" || pathname.startsWith("/es/")) return "es";
  if (pathname === "/fr/" || pathname.startsWith("/fr/")) return "fr";
  if (pathname === "/de/" || pathname.startsWith("/de/")) return "de";
  if (pathname === "/pl/" || pathname.startsWith("/pl/")) return "pl";
  if (pathname === "/nl/" || pathname.startsWith("/nl/")) return "nl";
  if (pathname === "/it/" || pathname.startsWith("/it/")) return "it";
  if (pathname === "/cs/" || pathname.startsWith("/cs/")) return "cs";
  if (pathname === "/sk/" || pathname.startsWith("/sk/")) return "sk";
  if (pathname === "/ro/" || pathname.startsWith("/ro/")) return "ro";
  if (pathname === "/pt/" || pathname.startsWith("/pt/")) return "pt";
  if (pathname === "/sv/" || pathname.startsWith("/sv/")) return "sv";
  if (pathname === "/hu/" || pathname.startsWith("/hu/")) return "hu";
  if (pathname === "/he/" || pathname.startsWith("/he/")) return "he";
  if (pathname === "/uk/" || pathname.startsWith("/uk/")) return "uk";
  if (pathname === "/ru/" || pathname.startsWith("/ru/")) return "ru";
  return IS_UKRAINE ? "uk" : "en";
}

const ISO_8601_DATE_OR_DATETIME_RE =
  /^\d{4}-\d{2}-\d{2}(?:T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2}))?$/;
const ISO_8601_DATETIME_TZ_RE =
  /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/;

function hasSchemaType(node, typeName) {
  const t = node?.["@type"];
  return t === typeName || (Array.isArray(t) && t.includes(typeName));
}

function countSchemaType(node, typeName) {
  if (!node || typeof node !== "object") return 0;
  if (Array.isArray(node)) {
    return node.reduce((sum, item) => sum + countSchemaType(item, typeName), 0);
  }
  let count = hasSchemaType(node, typeName) ? 1 : 0;
  for (const val of Object.values(node)) {
    if (val && typeof val === "object") {
      count += countSchemaType(val, typeName);
    }
  }
  return count;
}

function auditReturnPolicy(policy, relContext) {
  if (!policy || typeof policy !== "object") return;
  const fees = policy.returnFees;
  if (fees === "https://schema.org/ReturnShippingFees") {
    const amt = policy.returnShippingFeesAmount;
    const hasValue =
      amt &&
      typeof amt === "object" &&
      amt.value !== undefined &&
      amt.value !== null &&
      String(amt.value).trim() !== "" &&
      typeof amt.currency === "string" &&
      amt.currency.trim() !== "";
    if (!hasValue) {
      recordError(
        relContext,
        'MerchantReturnPolicy with ReturnShippingFees is missing "returnShippingFeesAmount" (value + currency)'
      );
    }
  } else if (
    fees === "https://schema.org/ReturnFeesCustomerResponsibility" ||
    fees === "https://schema.org/FreeReturn"
  ) {
    if (policy.returnShippingFeesAmount !== undefined) {
      recordError(
        relContext,
        `MerchantReturnPolicy with ${fees} must not set "returnShippingFeesAmount"`
      );
    }
  }
}

function auditJsonLdTree(node, relContext) {
  if (!node || typeof node !== "object") return;
  if (Array.isArray(node)) {
    for (const item of node) auditJsonLdTree(item, relContext);
    return;
  }

  if (hasSchemaType(node, "ProductGroup")) {
    if (!node.productGroupID) {
      recordError(relContext, 'ProductGroup schema is missing "productGroupID"');
    }
    if (!Array.isArray(node.variesBy) || node.variesBy.length === 0) {
      recordError(relContext, 'ProductGroup schema is missing non-empty "variesBy"');
    }
    if (!Array.isArray(node.hasVariant) || node.hasVariant.length === 0) {
      recordError(relContext, 'ProductGroup schema is missing non-empty "hasVariant"');
    }
  }

  if (hasSchemaType(node, "ImageObject")) {
    if (!node.contentUrl || !node.license || !node.creditText || !node.creator) {
      recordError(
        relContext,
        'ImageObject schema must include "contentUrl", "license", "creditText", and "creator"'
      );
    }
  }

  if (hasSchemaType(node, "Dataset")) {
    const descLen = typeof node.description === "string" ? node.description.length : 0;
    if (!node.name || descLen < 50 || descLen > 5000) {
      recordError(
        relContext,
        `Dataset schema requires "name" and "description" (50-5000 chars, got ${descLen})`
      );
    }
    const dist = Array.isArray(node.distribution) ? node.distribution : [];
    if (dist.length === 0 || dist.some((d) => !d?.contentUrl)) {
      recordError(relContext, 'Dataset schema requires non-empty "distribution" with "contentUrl"');
    }
  }

  if (hasSchemaType(node, "ProfilePage")) {
    if (!node.mainEntity || !node.mainEntity.name) {
      recordError(relContext, 'ProfilePage schema requires "mainEntity.name"');
    }
  }

  if (hasSchemaType(node, "BreadcrumbList")) {
    if (typeof node.name !== "string" || node.name.trim() === "") {
      recordError(relContext, 'BreadcrumbList schema requires non-empty top-level "name"');
    }
  }

  if (hasSchemaType(node, "ExerciseGym") || hasSchemaType(node, "LocalBusiness")) {
    if (node.aggregateRating !== undefined || node.review !== undefined) {
      recordError(
        relContext,
        "Self-serving aggregateRating/review on ExerciseGym/LocalBusiness violates Google review snippet policy"
      );
    }
  }

  if (hasSchemaType(node, "VideoObject")) {
    const uploadDate = node.uploadDate;
    if (typeof uploadDate !== "string" || !ISO_8601_DATETIME_TZ_RE.test(uploadDate)) {
      recordError(
        relContext,
        `VideoObject "uploadDate" must be ISO 8601 with time and timezone, found "${String(uploadDate)}"`
      );
    } else {
      const parsedTs = Date.parse(uploadDate);
      if (!Number.isFinite(parsedTs) || parsedTs > Date.now()) {
        recordError(
          relContext,
          `VideoObject "uploadDate" is invalid or in the future: "${uploadDate}"`
        );
      }
    }
    if (
      typeof node.contentUrl === "string" &&
      /(?:youtube\.com\/watch|youtu\.be\/)/i.test(node.contentUrl)
    ) {
      recordError(
        relContext,
        `VideoObject "contentUrl" must not point to a YouTube watch page HTML URL: "${node.contentUrl}"`
      );
    }
    if (!node.embedUrl && !node.contentUrl) {
      recordError(relContext, 'VideoObject schema must set "embedUrl" or "contentUrl"');
    }
  }

  if (hasSchemaType(node, "Offer") && Number(node.price) > 0) {
    if (!node.hasMerchantReturnPolicy) {
      recordError(relContext, 'Paid Offer schema is missing "hasMerchantReturnPolicy"');
    }
    if (!node.shippingDetails) {
      recordError(relContext, 'Paid Offer schema is missing "shippingDetails"');
    }
    if (
      node.priceValidUntil !== undefined &&
      (typeof node.validFrom !== "string" ||
        !ISO_8601_DATE_OR_DATETIME_RE.test(node.validFrom))
    ) {
      recordError(
        relContext,
        'Paid Offer with "priceValidUntil" is missing valid ISO 8601 "validFrom"'
      );
    }
  }

  if (hasSchemaType(node, "ProductGroup")) {
    const pgName = typeof node.name === "string" ? node.name.trim() : "";
    if (pgName.length === 0 || pgName.length > 150) {
      recordError(
        relContext,
        `ProductGroup "name" must be 1-150 chars for Google Merchant listings (got ${pgName.length}: "${pgName}")`
      );
    }
    const pgAgg = node.aggregateRating;
    if (
      !pgAgg ||
      typeof pgAgg !== "object" ||
      !pgAgg.ratingValue ||
      (!pgAgg.reviewCount && !pgAgg.ratingCount)
    ) {
      recordError(relContext, 'ProductGroup schema is missing valid "aggregateRating"');
    }
    if (!Array.isArray(node.review) || node.review.length === 0) {
      recordError(relContext, 'ProductGroup schema is missing non-empty "review" array');
    }
    if (!Array.isArray(node.hasVariant) || node.hasVariant.length === 0) {
      recordError(relContext, 'ProductGroup schema is missing non-empty "hasVariant" array');
    }
  }

  if (hasSchemaType(node, "Product")) {
    const productName = typeof node.name === "string" ? node.name.trim() : "";
    if (productName.length === 0 || productName.length > 150) {
      recordError(
        relContext,
        `Product "name" must be 1-150 chars for Google Merchant listings (got ${productName.length}: "${productName}")`
      );
    }
    const offersList = Array.isArray(node.offers)
      ? node.offers
      : node.offers && typeof node.offers === "object"
        ? [node.offers]
        : [];
    if (offersList.length === 0) {
      recordError(relContext, 'Product schema is missing non-empty "offers"');
    }
    if (!node.brand || typeof node.brand !== "object" || !node.brand.name) {
      recordError(relContext, 'Product schema is missing "brand"');
    }
    if (!node.mpn || !node.sku) {
      recordError(relContext, 'Product schema is missing "mpn" or "sku"');
    }
    const agg = node.aggregateRating;
    if (
      !agg ||
      typeof agg !== "object" ||
      !agg.ratingValue ||
      (!agg.reviewCount && !agg.ratingCount)
    ) {
      recordError(relContext, 'Product schema is missing valid "aggregateRating"');
    }
    if (!Array.isArray(node.review) || node.review.length === 0) {
      recordError(relContext, 'Product schema is missing non-empty "review" array');
    }

    for (const offer of offersList) {
      if (!offer || typeof offer !== "object") continue;
      if (hasSchemaType(offer, "AggregateOffer")) {
        for (const reqField of ["lowPrice", "highPrice", "offerCount", "priceCurrency"]) {
          if (
            offer[reqField] === undefined ||
            offer[reqField] === null ||
            String(offer[reqField]).trim() === ""
          ) {
            recordError(
              relContext,
              `AggregateOffer in Product schema is missing "${reqField}"`
            );
          }
        }
      }
      if (hasSchemaType(offer, "Offer") && offer.priceValidUntil !== undefined) {
        if (
          typeof offer.validFrom !== "string" ||
          !ISO_8601_DATE_OR_DATETIME_RE.test(offer.validFrom)
        ) {
          recordError(
            relContext,
            'Product Offer with "priceValidUntil" is missing valid ISO 8601 "validFrom"'
          );
        }
      }
      if (offer.hasMerchantReturnPolicy) {
        const policies = Array.isArray(offer.hasMerchantReturnPolicy)
          ? offer.hasMerchantReturnPolicy
          : [offer.hasMerchantReturnPolicy];
        for (const p of policies) auditReturnPolicy(p, relContext);
      }
    }
  }

  for (const val of Object.values(node)) {
    if (val && typeof val === "object") {
      auditJsonLdTree(val, relContext);
    }
  }
}

function auditHtml(html, expectedCanonical, relContext) {
  const parsed = new URL(expectedCanonical);
  const expectedLang = expectedLangForPath(parsed.pathname);

  // 1. Non-empty pre-rendered body
  if (html.includes('<div id="app"></div>')) {
    recordError(relContext, "Unrendered SPA shell <div id=\"app\"></div> detected");
  }

  // 2. <html lang="...">
  const langMatch = html.match(/<html[^>]*\blang=["']([^"']+)["']/i);
  if (!langMatch || !langMatch[1].toLowerCase().startsWith(expectedLang)) {
    recordError(relContext, `Expected <html lang="${expectedLang}">, found "${langMatch?.[1] || "missing"}"`);
  }

  // 3. <title> and <meta description>
  const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  if (!titleMatch || !titleMatch[1].trim()) {
    recordError(relContext, "Missing or empty <title>");
  }
  const descMatch =
    html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i) ||
    html.match(/<meta[^>]+content=["']([^"']*)["'][^>]+name=["']description["']/i);
  if (!descMatch || !descMatch[1].trim()) {
    recordError(relContext, "Missing or empty <meta name=\"description\">");
  }

  // 4. Exact canonical
  const canonicalMatch =
    html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i) ||
    html.match(/<link[^>]+href=["']([^"']+)["'][^>]+rel=["']canonical["']/i);
  if (!canonicalMatch || canonicalMatch[1].trim() !== expectedCanonical) {
    recordError(relContext, `Canonical mismatch: expected "${expectedCanonical}", found "${canonicalMatch?.[1] || "missing"}"`);
  }

  // 5. Reciprocal & self-referencing hreflang checks
  const isStatePage = /^\/shipping\/[^/]+\/$/.test(parsed.pathname);
  const isEuUaOnlyProduct =
    /^\/(?:(?:es|fr|de|pl|nl|uk|ru)\/)?products\/(?:1-piece-solid-board|2-piece-full-board)\/$/.test(
      parsed.pathname
    );
  const isHomepage = /^\/(?:(?:es|fr|de|pl|nl|uk|ru|it|cs|sk|ro|pt|sv|hu|he)\/)?$/.test(parsed.pathname);
  const requiredHreflangs = isStatePage
    ? [IS_UKRAINE ? "uk-UA" : IS_CANADA ? "en-CA" : IS_EUROPE ? "en-GB" : "en-US", "x-default"]
    : isEuUaOnlyProduct
    ? [
        "en-GB",
        "en-IE",
        "es-ES",
        "fr-FR",
        "fr-BE",
        "de-DE",
        "de-AT",
        "de-CH",
        "pl-PL",
        "nl-NL",
        "nl-BE",
        "uk-UA",
        "uk-PL",
        "ru-UA",
        "ru",
        "x-default",
      ]
    : [
        "en-US",
        "en-CA",
        "en-GB",
        "en-IE",
        "es-US",
        "es-ES",
        "fr-CA",
        "fr-US",
        "fr-FR",
        "fr-BE",
        "de-DE",
        "de-AT",
        "de-CH",
        "pl-PL",
        "nl-NL",
        "nl-BE",
        "uk-UA",
        "uk-PL",
        "uk-US",
        "uk-CA",
        "ru-UA",
        "ru",
        "ru-US",
        "ru-CA",
        ...(isHomepage ? ["it-IT", "it-CH", "cs-CZ", "sk-SK", "ro-RO", "pt-PT", "sv-SE", "hu-HU", "he-IL"] : []),
        "x-default",
      ];

  const foundHreflangTargets = [];
  for (const hl of requiredHreflangs) {
    const regex = new RegExp(
      `<link[^>]+hreflang=["']${hl}["'][^>]+href=["']([^"']+)["']|<link[^>]+href=["']([^"']+)["'][^>]+hreflang=["']${hl}["']`,
      "i"
    );
    const m = html.match(regex);
    if (!m) {
      recordError(relContext, `Missing hreflang="${hl}"`);
    } else {
      const href = (m[1] || m[2]).trim();
      foundHreflangTargets.push(href);
      const validOrigin = ALLOWED_HREFLANG_ORIGINS.some((o) => href.startsWith(o));
      const isBareRoot = ALLOWED_HREFLANG_ORIGINS.includes(href);
      if (!validOrigin || (!href.endsWith("/") && !isBareRoot)) {
        recordError(relContext, `Invalid hreflang="${hl}" URL: "${href}"`);
      }
    }
  }

  if (foundHreflangTargets.length > 0 && !foundHreflangTargets.includes(expectedCanonical)) {
    recordError(
      relContext,
      `Self-referencing hreflang missing for canonical "${expectedCanonical}"`
    );
  }

  // 6. Single H1 presence
  const h1Matches = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)];
  if (h1Matches.length === 0) {
    recordError(relContext, "Missing <h1> heading");
  }

  // 7. JSON-LD validity & no duplicate FAQPage schema + Watch Page video invariants
  const jsonLdRegex = /<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let m;
  let jsonLdCount = 0;
  let faqSchemaCount = 0;
  let breadcrumbCount = 0;
  let videoObjectCount = 0;
  while ((m = jsonLdRegex.exec(html)) !== null) {
    jsonLdCount++;
    try {
      const parsedJson = JSON.parse(m[1].trim());
      if (parsedJson["@type"] === "FAQPage") faqSchemaCount++;
      if (parsedJson["@type"] === "BreadcrumbList") breadcrumbCount++;
      videoObjectCount += countSchemaType(parsedJson, "VideoObject");
      auditJsonLdTree(parsedJson, relContext);
    } catch (err) {
      recordError(relContext, `Invalid JSON-LD: ${err.message}`);
    }
  }
  const isVideoWatchPage = /^(?:\/[a-z]{2})?\/watch\/[^/]+\/$/.test(parsed.pathname);
  const hasYouTubeEmbedIframe =
    /<iframe\b[^>]*\bsrc=["']https:\/\/www\.youtube(?:-nocookie)?\.com\/embed\//i.test(html);
  if (isVideoWatchPage) {
    if (videoObjectCount !== 1) {
      recordError(
        relContext,
        `Dedicated watch page must emit exactly 1 VideoObject JSON-LD, found ${videoObjectCount}`
      );
    }
    if (!hasYouTubeEmbedIframe) {
      recordError(
        relContext,
        "Dedicated watch page is missing above-the-fold YouTube embed <iframe> in SSR HTML"
      );
    }
  } else {
    if (videoObjectCount > 0) {
      recordError(
        relContext,
        `VideoObject JSON-LD must not be emitted on non-watch page (found ${videoObjectCount})`
      );
    }
    if (hasYouTubeEmbedIframe) {
      recordError(
        relContext,
        "YouTube embed <iframe> must not appear in SSR HTML on non-watch pages"
      );
    }
  }
  if (jsonLdCount === 0) recordWarning(relContext, "No JSON-LD found");
  if (faqSchemaCount > 1) {
    recordError(relContext, `Duplicate FAQPage JSON-LD detected (${faqSchemaCount} blocks)`);
  }
  if (breadcrumbCount > 1) {
    recordError(relContext, `Duplicate BreadcrumbList JSON-LD detected (${breadcrumbCount} blocks)`);
  }
  if (/itemType=["']https?:\/\/schema\.org\/FAQPage["']/i.test(html) && faqSchemaCount >= 1) {
    recordError(relContext, "Conflicting Microdata + JSON-LD FAQPage on same page");
  }

  // 8. Declarative WebMCP form presence
  if (!html.includes('toolname="reserve_evminov_board"')) {
    recordError(relContext, 'Missing declarative WebMCP form toolname="reserve_evminov_board"');
  }

  // 9. WCAG alt tag check
  const imgRegex = /<img\b[^>]*>/gi;
  let imgMatch;
  while ((imgMatch = imgRegex.exec(html)) !== null) {
    if (!/\balt\s*=/i.test(imgMatch[0])) {
      recordError(relContext, `<img> missing alt attribute: ${imgMatch[0].slice(0, 100)}`);
    }
  }

  // 10. Ensure noindex is NOT present on any sitemap-listed page
  const robotsMetaMatch = html.match(
    /<meta[^>]+name=["']robots["'][^>]+content=["']([^"']+)["']/i
  ) || html.match(
    /<meta[^>]+content=["']([^"']+)["'][^>]+name=["']robots["']/i
  );
  if (robotsMetaMatch && /\bnoindex\b/i.test(robotsMetaMatch[1])) {
    recordError(relContext, `Sitemap URL unexpectedly has robots="${robotsMetaMatch[1]}"`);
  }

  // 11. Forbidden regressions / legal risks / placeholder leaks
  for (const rule of FORBIDDEN_PATTERNS) {
    if (rule.regex.test(html)) {
      recordError(relContext, `Forbidden pattern found: ${rule.label}`);
    }
  }
}

function getExpectedSisterStoreHrefs(baseOrigin) {
  const lower = baseOrigin.toLowerCase();
  if (lower.includes("evminovcanada.com")) {
    return [
      "https://evminovusa.com/",
      "https://evminov.shop/",
      "https://evminovsboard.kyiv.ua/",
    ];
  }
  if (lower.includes("evminov.shop")) {
    return [
      "https://evminovsboard.kyiv.ua/",
      "https://evminovusa.com/",
      "https://evminovcanada.com/",
    ];
  }
  if (lower.includes("evminovsboard.kyiv.ua")) {
    return [
      "https://evminov.shop/uk/",
      "https://evminovusa.com/uk/",
      "https://evminovcanada.com/uk/",
    ];
  }
  return [
    "https://evminovcanada.com/",
    "https://evminov.shop/",
    "https://evminovsboard.kyiv.ua/",
  ];
}

function auditHeaderStoreSwitchLinks(html, baseOrigin, relContext) {
  const headerLinks = html.match(/<a\b[^>]*data-track-location=["']header_store_switch["'][^>]*>/gi) || [];
  const hrefs = headerLinks
    .map((tag) => tag.match(/\bhref=["']([^"']+)["']/i)?.[1])
    .filter(Boolean);
  for (const expectedHref of getExpectedSisterStoreHrefs(baseOrigin)) {
    if (!hrefs.includes(expectedHref)) {
      recordError(
        relContext,
        `Missing header_store_switch link to "${expectedHref}" (found: ${hrefs.join(", ") || "none"})`
      );
    }
  }
}

async function runStaticAudit() {
  console.log(`\n🔍 [Static SEO & Compliance Gate] Auditing ${OUT_DIR}...`);
  if (!fs.existsSync(OUT_DIR)) {
    recordError("StaticBuild", `Directory ${OUT_DIR} does not exist. Run "npm run build" first.`);
    return;
  }

  const requiredFiles = [
    "robots.txt",
    "sitemap.xml",
    "rss.xml",
    "merchant-feed.xml",
    "favicon.ico",
    "apple-touch-icon.png",
    "icon-192x192.png",
    `${INDEXNOW_KEY}.txt`,
    "llms.txt",
    "llms-full.txt",
    "openapi.json",
    "auth.md",
    "manifest.json",
    "_headers",
    "_redirects",
    "404.html",
    "well-known/ai-catalog.json",
    "well-known/agent-card.json",
    "well-known/mcp/server-card.json",
    "well-known/acp.json",
    "well-known/ucp",
    "well-known/api-catalog",
  ];

  for (const rel of requiredFiles) {
    if (!fs.existsSync(path.join(OUT_DIR, rel))) {
      recordError("DiscoveryFiles", `Missing required file in out/: ${rel}`);
    }
  }

  const sitemapPath = path.join(OUT_DIR, "sitemap.xml");
  if (!fs.existsSync(sitemapPath)) return;

  const xml = fs.readFileSync(sitemapPath, "utf8");
  if (!xml.includes('xmlns:video="http://www.google.com/schemas/sitemap-video/1.1"')) {
    recordError("SitemapVideo", 'out/sitemap.xml is missing xmlns:video="http://www.google.com/schemas/sitemap-video/1.1"');
  }
  if (!xml.includes("<video:player_loc>") || !xml.includes("<video:publication_date>2025-09-01T12:00:00+00:00</video:publication_date>")) {
    recordError("SitemapVideo", "out/sitemap.xml is missing <video:player_loc> or <video:publication_date>2025-09-01T12:00:00+00:00</video:publication_date>");
  }
  const urlBlockRegex = /<url>([\s\S]*?)<\/url>/gi;
  let urlBlockMatch;
  while ((urlBlockMatch = urlBlockRegex.exec(xml)) !== null) {
    const block = urlBlockMatch[1];
    const locMatch = block.match(/<loc>\s*(https?:\/\/[^<\s]+)\s*<\/loc>/i);
    if (!locMatch) continue;
    const locUrl = new URL(locMatch[1].trim());
    const videoTagCount = (block.match(/<video:video>/g) || []).length;
    const isWatchSlug = /^(?:\/[a-z]{2})?\/watch\/[^/]+\/$/.test(locUrl.pathname);
    if (!isWatchSlug && videoTagCount > 0) {
      recordError("SitemapVideo", `Non-watch sitemap URL ${locUrl.pathname} must not include <video:video>`);
    }
    if (isWatchSlug && videoTagCount !== 1) {
      recordError("SitemapVideo", `Watch sitemap URL ${locUrl.pathname} must include exactly 1 <video:video>, found ${videoTagCount}`);
    }
  }
  if (/&(?!amp;|lt;|gt;|quot;|apos;|#\d+;|#x[0-9a-fA-F]+;)/.test(xml)) {
    recordError("SitemapXml", "out/sitemap.xml contains unescaped '&' entity");
  }
  const urls = extractLocsFromSitemapXml(xml);

  const minSitemapUrls = IS_UKRAINE ? 150 : 180;
  if (urls.length < minSitemapUrls) {
    recordError("Sitemap", `Expected at least ${minSitemapUrls} canonical URLs in out/sitemap.xml, found ${urls.length}`);
  }

  if (IS_UKRAINE) {
    for (const url of urls) {
      const p = new URL(url).pathname;
      if (/^\/(?:en|es|fr|de|pl|nl|uk|it|cs|sk|ro)(?:\/|$)/.test(p)) {
        recordError("UkraineLocales", `Ukraine sitemap must not emit foreign or /uk/ route: ${url}`);
      }
    }
  } else if (IS_CANADA) {
    for (const url of urls) {
      const p = new URL(url).pathname;
      if (/^\/(?:es|de|pl|nl|it|cs|sk|ro)(?:\/|$)/.test(p)) {
        recordError("CanadaLocales", `Canada sitemap must not emit retired locale route: ${url}`);
      }
    }
  } else if (!IS_EUROPE) {
    for (const url of urls) {
      const p = new URL(url).pathname;
      if (/^\/(?:de|pl|nl|it|cs|sk|ro)(?:\/|$)/.test(p)) {
        recordError("UsLocales", `US sitemap must not emit EU-only locale route: ${url}`);
      }
    }
  }

  const merchantFeedPath = path.join(OUT_DIR, "merchant-feed.xml");
  if (fs.existsSync(merchantFeedPath)) {
    const feedXml = fs.readFileSync(merchantFeedPath, "utf8");
    const expectedCountry = IS_UKRAINE ? "UA" : IS_CANADA ? "CA" : IS_EUROPE ? "DE" : "US";
    const forbiddenCountries = IS_UKRAINE
      ? ["US", "CA", "DE"]
      : IS_CANADA
      ? ["US", "DE"]
      : IS_EUROPE
      ? ["US", "CA"]
      : ["CA", "DE"];
    const expectedCurrency = IS_UKRAINE ? "UAH" : IS_CANADA ? "CAD" : IS_EUROPE ? "EUR" : "USD";
    if (!feedXml.includes(`<g:country>${expectedCountry}</g:country>`)) {
      recordError("MerchantFeed", `out/merchant-feed.xml missing <g:country>${expectedCountry}</g:country>`);
    }
    for (const forbidden of forbiddenCountries) {
      if (feedXml.includes(`<g:country>${forbidden}</g:country>`)) {
        recordError("MerchantFeed", `out/merchant-feed.xml must not contain <g:country>${forbidden}</g:country>`);
      }
    }
    if (!feedXml.includes(` ${expectedCurrency}</g:price>`)) {
      recordError("MerchantFeed", `out/merchant-feed.xml missing ${expectedCurrency} pricing`);
    }
  }

  const seenTitles = new Map();
  const validRoutes = new Set(urls.map((u) => new URL(u).pathname));

  for (const url of urls) {
    if (url.includes("#")) {
      recordError("Sitemap", `Invalid hash fragment URL in sitemap.xml: ${url}`);
      continue;
    }
    if (!url.startsWith(CANONICAL_ORIGIN)) {
      recordError("Sitemap", `Non-canonical origin in sitemap.xml: ${url}`);
      continue;
    }
    const parsed = new URL(url);
    const htmlPath = pathnameToOutHtmlPath(parsed.pathname);
    if (!fs.existsSync(htmlPath)) {
      recordError("SitemapToHtml", `Missing static HTML for ${url} (${htmlPath})`);
      continue;
    }
    const html = fs.readFileSync(htmlPath, "utf8");
    auditHtml(html, url, parsed.pathname);

    // Check unique titles across all pages
    const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    const pageTitle = titleMatch ? titleMatch[1].trim() : "";
    if (pageTitle) {
      if (seenTitles.has(pageTitle)) {
        recordError(
          parsed.pathname,
          `Duplicate <title> "${pageTitle}" also used on ${seenTitles.get(pageTitle)}`
        );
      } else {
        seenTitles.set(pageTitle, parsed.pathname);
      }
    }

    // Check automated i18n Cyrillic coverage on /uk/ and /ru/ static pages
    if (
      (parsed.pathname.startsWith("/uk/") || parsed.pathname.startsWith("/ru/")) &&
      !parsed.pathname.includes("/shipping/")
    ) {
      const mainMatch = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
      const visibleSource = (mainMatch ? mainMatch[1] : html)
        .replace(/<script[\s\S]*?<\/script>/gi, " ")
        .replace(/<style[\s\S]*?<\/style>/gi, " ")
        .replace(/<svg[\s\S]*?<\/svg>/gi, " ")
        .replace(/<[^>]+>/g, " ");
      const cyrillicChars = (visibleSource.match(/[А-Яа-яЁёІіЇїЄєҐґ]/g) || []).length;
      const latinChars = (visibleSource.match(/[A-Za-z]/g) || []).length;
      const totalLetters = cyrillicChars + latinChars;
      if (totalLetters > 200) {
        const ratio = cyrillicChars / totalLetters;
        if (ratio < 0.6) {
          recordError(
            parsed.pathname,
            `Low Cyrillic translation coverage (${Math.round(ratio * 100)}% < 60% threshold — possible untranslated English block)`
          );
        }
      }
    }

    // Check internal <a href="/..."> links resolve to a real route or file in out/
    const hrefRegex = /<a\b[^>]*\bhref=["'](\/[^"'#?]*)/gi;
    let hrefMatch;
    while ((hrefMatch = hrefRegex.exec(html)) !== null) {
      const targetPath = hrefMatch[1];
      if (
        targetPath === "/" ||
        targetPath.startsWith("/api/") ||
        targetPath.startsWith("/.well-known/") ||
        validRoutes.has(targetPath) ||
        validRoutes.has(`${targetPath}/`)
      ) {
        continue;
      }
      const asFile = path.join(OUT_DIR, targetPath.replace(/^\/+/, ""));
      const asIndex = path.join(OUT_DIR, targetPath.replace(/^\/+|\/+$/g, ""), "index.html");
      if (!fs.existsSync(asFile) && !fs.existsSync(asIndex)) {
        recordError(parsed.pathname, `Broken internal link href="${targetPath}"`);
      }
    }
  }

  const rootHtmlPath = pathnameToOutHtmlPath("/");
  if (fs.existsSync(rootHtmlPath)) {
    auditHeaderStoreSwitchLinks(
      fs.readFileSync(rootHtmlPath, "utf8"),
      CANONICAL_ORIGIN,
      "StaticContent:HeaderStoreSwitch"
    );
  }

  for (const dsFile of [
    "datasets/evminov-axial-traction-biomechanics.csv",
    "datasets/evminov-axial-traction-biomechanics.json",
  ]) {
    const dsPath = path.join(OUT_DIR, dsFile);
    if (!fs.existsSync(dsPath)) {
      recordError("Datasets", `Missing out/${dsFile}`);
    }
  }

  for (const utilPath of ["/order/", "/portal/", "/welcome/"]) {
    const utilHtmlPath = pathnameToOutHtmlPath(utilPath);
    if (!fs.existsSync(utilHtmlPath)) {
      recordError("UtilityPages", `Missing static utility page: ${utilHtmlPath}`);
    } else {
      const utilHtml = fs.readFileSync(utilHtmlPath, "utf8");
      if (!/noindex/i.test(utilHtml)) {
        recordError("UtilityPages", `${utilPath} must emit robots noindex, follow`);
      }
    }
  }

  // Ensure zero broken -opt-10.WEBP blur placeholders and zero SSR client bailouts in all exported HTML files
  const walkHtmlFiles = (dir, acc = []) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) walkHtmlFiles(fullPath, acc);
      else if (entry.name.endsWith(".html")) acc.push(fullPath);
    }
    return acc;
  };
  for (const htmlFile of walkHtmlFiles(OUT_DIR)) {
    const rawHtml = fs.readFileSync(htmlFile, "utf8");
    const relHtml = path.relative(OUT_DIR, htmlFile);
    if (rawHtml.includes("-opt-10.WEBP")) {
      recordError(relHtml, "Found broken -opt-10.WEBP blur placeholder reference in exported HTML");
    }
    if (rawHtml.includes("BAILOUT_TO_CLIENT_SIDE_RENDERING")) {
      recordError(relHtml, "Found BAILOUT_TO_CLIENT_SIDE_RENDERING blocking SSR visibility");
    }
  }

  // Validate AI Agent Readiness Level 5 & Commerce Discovery files
  const authMdPath = path.join(OUT_DIR, "auth.md");
  if (!fs.existsSync(authMdPath)) {
    recordError("AgentDiscovery", "Missing out/auth.md");
  } else {
    const authMd = fs.readFileSync(authMdPath, "utf8");
    if (!/^#\s+.*auth\.md/im.test(authMd)) {
      recordError("AgentDiscovery", "out/auth.md H1 heading must contain 'auth.md'");
    }
  }

  const readJsonOut = (relPath) => {
    const full = path.join(OUT_DIR, relPath);
    if (!fs.existsSync(full)) {
      recordError("AgentDiscovery", `Missing out/${relPath}`);
      return null;
    }
    try {
      return JSON.parse(fs.readFileSync(full, "utf8"));
    } catch (err) {
      recordError("AgentDiscovery", `Invalid JSON in out/${relPath}: ${err.message}`);
      return null;
    }
  };

  for (const cardPath of ["well-known/mcp/server-card.json", "well-known/mcp.json"]) {
    const mcpCard = readJsonOut(cardPath);
    if (mcpCard) {
      if (!mcpCard?.serverInfo?.name || !mcpCard?.transport?.endpoint || !mcpCard?.capabilities) {
        recordError("AgentDiscovery", `${cardPath} missing serverInfo.name, transport.endpoint, or capabilities`);
      }
    }
  }

  for (const a2aPath of ["well-known/agent-card.json", "well-known/agent.json"]) {
    const a2a = readJsonOut(a2aPath);
    if (a2a) {
      if (!Array.isArray(a2a.supportedInterfaces) || a2a.supportedInterfaces.length === 0) {
        recordError("AgentDiscovery", `${a2aPath} missing non-empty supportedInterfaces`);
      }
      if (!Array.isArray(a2a.skills) || a2a.skills.length === 0) {
        recordError("AgentDiscovery", `${a2aPath} missing non-empty skills`);
      }
      const exts = a2a?.capabilities?.extensions;
      if (!Array.isArray(exts) || exts.length === 0) {
        recordError("AgentDiscovery", `${a2aPath} missing capabilities.extensions (AP2)`);
      }
    }
  }

  const aiCatalog = readJsonOut("well-known/ai-catalog.json");
  if (aiCatalog) {
    if (!aiCatalog.specVersion || !aiCatalog?.host?.identifier || !Array.isArray(aiCatalog.entries) || aiCatalog.entries.length === 0) {
      recordError("AgentDiscovery", "well-known/ai-catalog.json missing specVersion, host, or entries");
    } else {
      for (const entry of aiCatalog.entries) {
        const hasUrl = typeof entry.url === "string" && entry.url.length > 0;
        const hasData = entry.data !== undefined;
        if (hasUrl === hasData) {
          recordError("AgentDiscovery", `ai-catalog entry ${entry.identifier} must set exactly one of url or data`);
        }
      }
    }
  }

  const acp = readJsonOut("well-known/acp.json");
  if (acp) {
    if (acp?.protocol?.name !== "acp" || !acp.api_base_url || !Array.isArray(acp.transports) || !Array.isArray(acp?.capabilities?.services)) {
      recordError("AgentDiscovery", "well-known/acp.json missing protocol.name, api_base_url, transports, or capabilities.services");
    }
  }

  const ucp = readJsonOut("well-known/ucp");
  if (ucp && (!ucp?.ucp?.version || !ucp?.ucp?.services)) {
    recordError("AgentDiscovery", "well-known/ucp missing ucp.version or ucp.services");
  }

  const prm = readJsonOut("well-known/oauth-protected-resource");
  if (prm && (!prm.resource || !Array.isArray(prm.authorization_servers))) {
    recordError("AgentDiscovery", "well-known/oauth-protected-resource missing resource or authorization_servers");
  }

  const oauthAs = readJsonOut("well-known/oauth-authorization-server");
  if (oauthAs && (!oauthAs.issuer || !oauthAs.token_endpoint || !oauthAs?.agent_auth?.register_uri)) {
    recordError("AgentDiscovery", "well-known/oauth-authorization-server missing issuer, token_endpoint, or agent_auth");
  }

  const oidc = readJsonOut("well-known/openid-configuration");
  if (oidc && (!oidc.issuer || !oidc.authorization_endpoint || !oidc.jwks_uri)) {
    recordError("AgentDiscovery", "well-known/openid-configuration missing issuer, authorization_endpoint, or jwks_uri");
  }

  for (const jwksPath of ["well-known/http-message-signatures-directory", "well-known/jwks.json"]) {
    const jwks = readJsonOut(jwksPath);
    if (jwks && (!Array.isArray(jwks.keys) || jwks.keys.length === 0 || !jwks.keys[0].x)) {
      recordError("AgentDiscovery", `${jwksPath} must contain at least one public key`);
    }
  }

  const poppy = readJsonOut("well-known/poppy.json");
  if (poppy && (poppy.protocol_version !== "0.1" || !poppy?.organization?.domain)) {
    recordError("AgentDiscovery", "well-known/poppy.json invalid protocol_version or organization.domain");
  }

  const openapi = readJsonOut("openapi.json");
  if (openapi) {
    const hasPaymentInfo = Boolean(openapi?.paths?.["/api/acp/checkout_sessions"]?.post?.["x-payment-info"]);
    if (!openapi?.["x-service-info"] || !hasPaymentInfo) {
      recordError("AgentDiscovery", "openapi.json missing x-service-info or x-payment-info");
    }
  }

  const skillsIdx = readJsonOut("well-known/agent-skills/index.json");
  if (skillsIdx) {
    if (!skillsIdx.$schema || !Array.isArray(skillsIdx.skills) || skillsIdx.skills.length === 0) {
      recordError("AgentDiscovery", "well-known/agent-skills/index.json missing $schema or skills");
    } else {
      for (const sk of skillsIdx.skills) {
        const cleanUrl = String(sk.url || "").replace(/^https?:\/\/[^/]+/, "").replace(/^\/\.well-known\//, "well-known/").replace(/^\/+/, "");
        const skillFile = path.join(OUT_DIR, cleanUrl);
        if (!fs.existsSync(skillFile)) {
          recordError("AgentDiscovery", `Missing skill file referenced in index.json: ${cleanUrl}`);
        } else {
          const actualDigest = "sha256:" + crypto.createHash("sha256").update(fs.readFileSync(skillFile)).digest("hex");
          if (sk.digest !== actualDigest) {
            recordError("AgentDiscovery", `Digest mismatch for ${cleanUrl}: expected ${actualDigest}, got ${sk.digest}`);
          }
        }
      }
    }
  }

  console.log(`✅ Audited ${urls.length} generated static HTML pages (unique titles + zero broken internal links + Agent Readiness L5 artifacts) across 8 locales.`);
}

async function runLiveAudit(baseUrl) {
  console.log(`\n🌐 [Live Crawler, MCP & Redirect Gate] Auditing ${baseUrl}...`);
  const parsedBase = new URL(baseUrl);
  const hostLower = parsedBase.hostname.toLowerCase();
  const liveIsCa = hostLower.includes("evminovcanada.com");
  const liveIsEu = hostLower.includes("evminov.shop");
  const liveIsUa = hostLower.includes("evminovsboard.kyiv.ua");
  const expectedBadge = liveIsCa ? ">CA<" : liveIsEu ? ">EU<" : liveIsUa ? ">UA<" : ">USA<";
  const expectedPhone = liveIsEu || liveIsUa ? "98 900 92 93" : "747) 306-0140";
  const expectedCurrency = liveIsCa ? "cad" : liveIsEu ? "eur" : liveIsUa ? "uah" : "usd";
  const expectedAcpCount = liveIsEu || liveIsUa ? 18 : 12;
  const expectedRubberCents = liveIsCa ? 3500 : liveIsEu ? 1200 : liveIsUa ? 55000 : 2500;
  const expectedCaseCents = liveIsCa ? 13000 : liveIsEu ? 4500 : liveIsUa ? 245000 : 9000;

  const robotsRes = await fetch(`${baseUrl}/robots.txt`);
  const robotsTxt = await robotsRes.text();
  if (robotsRes.status !== 200) {
    recordError("LiveRobots", `GET /robots.txt returned ${robotsRes.status}`);
  } else {
    if (!robotsTxt.includes("Disallow: /*__next.*.txt")) {
      recordError("LiveRobots", "robots.txt is missing Disallow: /*__next.*.txt");
    }
    if (!robotsTxt.includes(`Sitemap: ${baseUrl}/sitemap.xml`)) {
      recordError("LiveRobots", `robots.txt is missing Sitemap: ${baseUrl}/sitemap.xml`);
    }
  }

  const sitemapRes = await fetch(`${baseUrl}/sitemap.xml`);
  if (sitemapRes.status !== 200) {
    recordError("LiveSitemap", `GET /sitemap.xml returned ${sitemapRes.status}`);
    return;
  }
  const urls = extractLocsFromSitemapXml(await sitemapRes.text());
  console.log(`📋 Verifying ${urls.length} live URLs...`);

  const CONCURRENCY = 12;
  for (let i = 0; i < urls.length; i += CONCURRENCY) {
    const batch = urls.slice(i, i + CONCURRENCY);
    await Promise.all(
      batch.map(async (canonical) => {
        const parsed = new URL(canonical);
        const res = await fetch(`${baseUrl}${parsed.pathname}`, { redirect: "manual" });
        if (res.status !== 200) {
          recordError(`LivePage:${parsed.pathname}`, `Expected HTTP 200, got ${res.status}`);
        }
      })
    );
  }

  // 2-cycle sequential HTML -> Markdown -> HTML negotiation check (ensures zero CDN cache poisoning)
  for (let cycle = 1; cycle <= 2; cycle += 1) {
    const htmlRes = await fetch(`${baseUrl}/`, {
      headers: { Accept: "text/html,application/xhtml+xml" },
    });
    const htmlCt = htmlRes.headers.get("content-type") || "";
    const htmlBody = await htmlRes.text();
    if (htmlRes.status !== 200 || !htmlCt.includes("text/html")) {
      recordError(`LiveHtmlNegotiation:Cycle${cycle}`, `Expected text/html, got ${htmlRes.status} (${htmlCt || "none"})`);
    } else if (cycle === 1) {
      if (!htmlBody.includes(expectedBadge)) {
        recordError("LiveContent:LogoBadge", `Homepage missing regional logo badge ${expectedBadge}`);
      }
      if (!htmlBody.includes(expectedPhone)) {
        recordError("LiveContent:Phone", `Homepage missing regional phone ${expectedPhone}`);
      }
      if (!htmlBody.includes("instagram.com/evminovusa")) {
        recordError("LiveContent:Instagram", "Homepage missing Instagram @evminovusa link");
      }
      if (!htmlBody.includes("rubber-tips-legs") || !htmlBody.includes("carry-case-ladder-stand")) {
        recordError("LiveContent:NewAccessories", "Homepage catalog strip missing rubber-tips-legs or carry-case-ladder-stand");
      }
      if (/\b(BackBrush|BACKBRUSH)\b|@gmail\.com|FDA\s*(approved|listed)|180\s*€|Тренажер для стоп/i.test(htmlBody)) {
        recordError("LiveCompliance:Homepage", "Homepage matched forbidden guardrail string");
      }
      auditHeaderStoreSwitchLinks(htmlBody, baseUrl, "LiveContent:HeaderStoreSwitch");
    }

    const mdRes = await fetch(`${baseUrl}/`, {
      headers: { Accept: "text/markdown, text/html;q=0.8" },
    });
    const mdCt = mdRes.headers.get("content-type") || "";
    const mdBody = await mdRes.text();
    if (mdRes.status !== 200 || !mdCt.includes("text/markdown")) {
      recordError(`LiveMarkdownForAgents:Cycle${cycle}`, `Expected text/markdown, got ${mdRes.status} (${mdCt || "none"})`);
    } else if (!mdBody.includes("Evminov")) {
      recordError(`LiveMarkdownForAgents:Cycle${cycle}`, "Markdown body unexpectedly missing Evminov brand content");
    }
  }
  const finalHtmlRes = await fetch(`${baseUrl}/`, {
    headers: { Accept: "text/html,application/xhtml+xml" },
  });
  const finalHtmlCt = finalHtmlRes.headers.get("content-type") || "";
  if (finalHtmlRes.status !== 200 || !finalHtmlCt.includes("text/html")) {
    recordError("LiveHtmlAfterMarkdown", `Expected text/html after Markdown cycle, got ${finalHtmlRes.status} (${finalHtmlCt || "none"})`);
  }

  // Verify /clinics/ practitioner training section
  const clinicsRes = await fetch(`${baseUrl}/clinics/`);
  const clinicsHtml = await clinicsRes.text();
  if (clinicsRes.status !== 200 || !clinicsHtml.includes('id="practitioner-training"')) {
    recordError("LiveClinicsTraining", `GET /clinics/ missing #practitioner-training (status ${clinicsRes.status})`);
  }

  // Verify /llms.txt content and compliance
  const llmsRes = await fetch(`${baseUrl}/llms.txt`);
  const llmsText = await llmsRes.text();
  if (llmsRes.status !== 200 || !(llmsRes.headers.get("content-type") || "").includes("text/markdown")) {
    recordError("LiveLlmsTxt", `GET /llms.txt returned ${llmsRes.status} (${llmsRes.headers.get("content-type") || "none"})`);
  } else {
    if (/\bAlder\b|\bBackBrush\b|@gmail\.com/i.test(llmsText)) {
      recordError("LiveLlmsTxt", "/llms.txt contains forbidden Alder, BackBrush, or @gmail.com string");
    }
    if (!llmsText.includes("Anti-Slip Rubber Leg Tips") && !llmsText.includes("10 Офіційних") && !llmsText.includes("10 Official")) {
      recordError("LiveLlmsTxt", "/llms.txt does not reflect updated 8/10 accessories catalog");
    }
  }

  // Verify live agent-skills index & SHA-256 checksums match actual skill markdown bytes
  const skillsIdxRes = await fetch(`${baseUrl}/.well-known/agent-skills/index.json`);
  if (skillsIdxRes.status !== 200) {
    recordError("LiveAgentSkills", `GET /.well-known/agent-skills/index.json returned ${skillsIdxRes.status}`);
  } else {
    const skillsIdx = await skillsIdxRes.json();
    const skills = Array.isArray(skillsIdx?.skills) ? skillsIdx.skills : [];
    if (skills.length === 0) {
      recordError("LiveAgentSkills", "agent-skills/index.json returned empty skills list");
    }
    for (const sk of skills) {
      const skRes = await fetch(`${baseUrl}${sk.url}`);
      const skBuf = Buffer.from(await skRes.arrayBuffer());
      const actualDigest = "sha256:" + crypto.createHash("sha256").update(skBuf).digest("hex");
      if (skRes.status !== 200 || actualDigest !== sk.digest) {
        recordError("LiveAgentSkills", `Skill ${sk.url} digest mismatch: expected ${sk.digest}, got ${actualDigest} (status ${skRes.status})`);
      }
    }
  }

  // Verify /merchant-feed.xml includes new accessory SKUs and has zero forbidden leaks
  const feedRes = await fetch(`${baseUrl}/merchant-feed.xml`);
  const feedXml = await feedRes.text();
  if (feedRes.status !== 200 || !feedXml.includes("EV-TIPS-RUBBER-2PC") || !feedXml.includes("EV-CASE-LADDER-STAND")) {
    recordError("LiveMerchantFeed", `GET /merchant-feed.xml missing new accessory SKUs (status ${feedRes.status})`);
  } else if (/\bAlder\b|\bBackBrush\b/i.test(feedXml)) {
    recordError("LiveMerchantFeed", "/merchant-feed.xml contains forbidden Alder or BackBrush string");
  }

  // Verify live /api/health
  const healthRes = await fetch(`${baseUrl}/api/health`);
  if (healthRes.status !== 200) {
    recordError("LiveHealth", `GET /api/health returned ${healthRes.status}`);
  }

  // Test MCP initialize
  const mcpRes = await fetch(`${baseUrl}/api/mcp`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "initialize", params: {} }),
  });
  if (mcpRes.status !== 200) {
    recordError("LiveMCP", `POST /api/mcp returned ${mcpRes.status}`);
  }

  // Test NLWeb /api/ask
  const askRes = await fetch(`${baseUrl}/api/ask?q=inversion+table+alternative&lang=en`);
  if (askRes.status !== 200) {
    recordError("LiveNLWeb", `GET /api/ask returned ${askRes.status}`);
  }

  // Verify ACP GET catalog (regional prices & item count)
  const acpGetRes = await fetch(`${baseUrl}/api/acp/checkout_sessions`);
  if (acpGetRes.status !== 200) {
    recordError("LiveACPGet", `GET /api/acp/checkout_sessions returned ${acpGetRes.status}`);
  } else {
    const acpGetJson = await acpGetRes.json();
    const items = Array.isArray(acpGetJson?.items) ? acpGetJson.items : [];
    const rubberItem = items.find((it) => it.id === "rubber-tips-legs");
    const caseItem = items.find((it) => it.id === "carry-case-ladder-stand");
    if (acpGetJson.currency !== expectedCurrency || items.length !== expectedAcpCount) {
      recordError("LiveACPGet", `Expected currency=${expectedCurrency} & ${expectedAcpCount} items, got currency=${acpGetJson.currency} & ${items.length} items`);
    }
    if (!rubberItem || rubberItem.direct_amount_cents !== expectedRubberCents) {
      recordError("LiveACPGet", `Expected rubber-tips-legs=${expectedRubberCents} cents, got ${rubberItem?.direct_amount_cents}`);
    }
    if (!caseItem || caseItem.direct_amount_cents !== expectedCaseCents) {
      recordError("LiveACPGet", `Expected carry-case-ladder-stand=${expectedCaseCents} cents, got ${caseItem?.direct_amount_cents}`);
    }
  }

  // Test ACP POST checkout session with new accessories & exact regional subtotal
  const acpRes = await fetch(`${baseUrl}/api/acp/checkout_sessions`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      items: [
        { id: "rubber-tips-legs", quantity: 1 },
        { id: "carry-case-ladder-stand", quantity: 1 },
      ],
    }),
  });
  if (acpRes.status !== 201) {
    recordError("LiveACP", `POST /api/acp/checkout_sessions returned ${acpRes.status}`);
  } else {
    const acpPostJson = await acpRes.json();
    const expectedSum = expectedRubberCents + expectedCaseCents;
    if (acpPostJson?.currency !== expectedCurrency || acpPostJson?.totals?.subtotal_cents !== expectedSum) {
      recordError("LiveACP", `Expected POST subtotal=${expectedSum} ${expectedCurrency}, got ${acpPostJson?.totals?.subtotal_cents} ${acpPostJson?.currency}`);
    }
  }

  // Verify new Tilda product/accessory media return HTTP 200
  for (const mediaPath of [
    "/images/accessories/rubber-tips-legs-cutout.png",
    "/images/accessories/ladder-stand-carry-case.png",
    "/images/accessories/hooks-on-wall-bars.png",
    "/images/products/3piece-board-front-cutout.png",
    "/images/products/toothbrush-2piece-dark.png",
  ]) {
    const imgRes = await fetch(`${baseUrl}${mediaPath}`, { method: "HEAD" });
    if (imgRes.status !== 200) {
      recordError(`LiveMedia:${mediaPath}`, `HEAD ${mediaPath} returned ${imgRes.status}`);
    }
  }

  // Test single-hop 301 redirects for retired product, sitemap, and learning URLs
  const redirectCases = [
    ["/products/wide-heavy-duty-board/", `${baseUrl}/products/2-piece-folding-board/`],
    ["/ru/products/wide-heavy-duty-board/", `${baseUrl}/ru/products/2-piece-folding-board/`],
    ...(!liveIsUa ? [["/fr/products/wide-heavy-duty-board/", `${baseUrl}/fr/products/2-piece-folding-board/`]] : []),
    ["/sitemap-store.xml", `${baseUrl}/sitemap.xml`],
    ["/sitemap-index.xml", `${baseUrl}/sitemap.xml`],
    ["/learning/", `${baseUrl}/clinics/#practitioner-training`],
  ];
  for (const [legacyPath, expectedTarget] of redirectCases) {
    const redirRes = await fetch(`${baseUrl}${legacyPath}`, { redirect: "manual" });
    const loc = redirRes.headers.get("location");
    if (redirRes.status !== 301 || loc !== expectedTarget) {
      recordError(
        `LiveRedirect:${legacyPath}`,
        `Expected HTTP 301 -> ${expectedTarget}, got ${redirRes.status} -> ${loc}`
      );
    }
  }

  console.log(`✅ Live 4-domain/SEO/Markdown/API/Media audit passed for ${baseUrl} (${urls.length} URLs + all edge checks).`);
}

async function main() {
  if (isLiveMode) {
    await runLiveAudit(liveBaseUrl);
  } else {
    await runStaticAudit();
  }

  if (warnings.length > 0) {
    console.warn(`\n⚠️ ${warnings.length} warning(s):`);
    warnings.slice(0, 20).forEach((w) => console.warn(`  ${w}`));
  }

  if (errors.length > 0) {
    console.error(`\n❌ SEO Gate failed with ${errors.length} error(s):`);
    errors.slice(0, 50).forEach((e) => console.error(`  ${e}`));
    process.exit(1);
  }

  console.log("\n🎉 All Evminov 5-language SEO, Compliance, Schema & AI Discovery checks passed with 0 errors!");
}

main().catch((err) => {
  console.error("Unhandled error:", err);
  process.exit(1);
});
