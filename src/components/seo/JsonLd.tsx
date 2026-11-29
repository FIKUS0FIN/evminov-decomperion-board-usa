import { SITE_CONFIG } from "@/lib/site-config";
import { CA_ORIGIN, IS_CANADA, US_ORIGIN } from "@/lib/region-config";
import {
  getProductPrice,
  OFFICIAL_ACCESSORIES,
  ProductItem,
  PRODUCTS,
} from "@/data/products";
import { GuideItem, getGuideWordCount } from "@/data/guides";
import {
  GLOBAL_BRAND_RATING,
  PRODUCT_RATING_SUMMARY,
  VERIFIED_REVIEWS,
  getReviewsForProduct,
} from "@/data/reviews";
import { CENTERS } from "@/data/heritage";
import { ComparisonPageData } from "@/data/comparisons";
import { ConditionPageData } from "@/data/conditions";
import { Locale, LOCALE_META } from "@/i18n/types";
import { getDictionary } from "@/i18n/dictionaries";
import { getLocalizedProduct } from "@/i18n/locales/catalog";
import {
  getLocalizedComparisonMeta,
  getLocalizedConditionMeta,
  getLocalizedGuideMeta,
} from "@/i18n/content-meta";
import { getCanonicalUrl, getRegionalHreflang } from "@/lib/url";

export function JsonLdScript({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function OrganizationAndWebsiteSchema({ lang }: { lang: Locale }) {
  const origin = SITE_CONFIG.canonicalOrigin;
  const orgId = `${origin}/#organization`;
  const siteId = `${origin}/#website`;

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "Store"],
        "@id": orgId,
        name: SITE_CONFIG.brandName,
        legalName: SITE_CONFIG.legalName,
        url: `${origin}/`,
        logo: `${origin}/images/authentic/evminov-official-logo.png`,
        image: `${origin}/images/social/evminov-decompression-studio-preview.jpg`,
        foundingDate: String(SITE_CONFIG.foundingYear),
        telephone: SITE_CONFIG.phoneDisplay,
        email: SITE_CONFIG.supportEmail,
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "customer support",
            email: SITE_CONFIG.supportEmail,
            telephone: SITE_CONFIG.phoneDisplay,
            availableLanguage: ["English", "Spanish", "French", "German", "Ukrainian", "Russian"],
          },
          {
            "@type": "ContactPoint",
            contactType: "sales",
            email: SITE_CONFIG.ordersEmail,
            telephone: SITE_CONFIG.phoneDisplay,
            availableLanguage: ["English", "Spanish", "French", "German", "Ukrainian", "Russian"],
          },
        ],
        address: {
          "@type": "PostalAddress",
          streetAddress: SITE_CONFIG.address.street,
          addressLocality: SITE_CONFIG.address.city,
          addressRegion: SITE_CONFIG.address.state,
          postalCode: SITE_CONFIG.address.postalCode,
          addressCountry: SITE_CONFIG.address.country,
        },
        areaServed: IS_CANADA
          ? [{ "@type": "Country", name: "Canada" }]
          : [
              { "@type": "Country", name: "United States" },
              { "@type": "Country", name: "Canada" },
              { "@type": "Country", name: "Ukraine" },
              { "@type": "Place", name: "European Union" },
            ],
        ...(IS_CANADA
          ? {
              parentOrganization: {
                "@type": "Organization",
                "@id": `${US_ORIGIN}/#organization`,
                name: SITE_CONFIG.brandName,
                url: `${US_ORIGIN}/`,
              },
            }
          : {
              subOrganization: {
                "@type": "OnlineStore",
                "@id": `${CA_ORIGIN}/#organization`,
                name: "Evminov Spine Systems Canada",
                url: `${CA_ORIGIN}/`,
                areaServed: { "@type": "Country", name: "Canada" },
              },
            }),
        sameAs: [
          SITE_CONFIG.youtubeChannelUrl,
          "https://evminov.com/",
          "https://evminov.od.ua/",
          `${US_ORIGIN}/`,
          `${CA_ORIGIN}/`,
        ],
        knowsAbout: IS_CANADA
          ? [
              "Inclined Spine Decompression",
              "Evminov Method",
              "Inversion Table Alternatives",
              "Glisson Cervical Traction Loop",
              "Carpathian Pine Spine Conditioning Boards",
              "Canadian Condo Steel Stud and Free-Standing Mounting",
              "Canadian Extended Health and CRA Line 33099 Receipts",
            ]
          : [
              "Inclined Spine Decompression",
              "Evminov Method",
              "Inversion Table Alternatives",
              "Glisson Cervical Traction Loop",
              "Carpathian Pine Spine Conditioning Boards",
              "16-Inch US Wood Stud Wall Mounting",
              "HSA and FSA Pre-Tax Wellness Receipts",
            ],
        potentialAction: [
          {
            "@type": "OrderAction",
            target: {
              "@type": "EntryPoint",
              urlTemplate: `${origin}/order/`,
              actionPlatform: [
                "http://schema.org/DesktopWebPlatform",
                "http://schema.org/MobileWebPlatform",
              ],
            },
          },
          {
            "@type": "CommunicateAction",
            target: SITE_CONFIG.whatsappHref,
          },
        ],
      },
      ...(!IS_CANADA
        ? [
            {
              "@type": "Store",
              "@id": `${origin}/#glendale-hub`,
              name: "Evminov Spine Systems — US Operations & Fulfillment Hub",
              parentOrganization: { "@id": orgId },
              url: `${origin}/shipping/california/`,
              telephone: SITE_CONFIG.phoneDisplay,
              email: SITE_CONFIG.supportEmail,
              priceRange: "$$",
              address: {
                "@type": "PostalAddress",
                streetAddress: SITE_CONFIG.address.street,
                addressLocality: SITE_CONFIG.address.city,
                addressRegion: SITE_CONFIG.address.state,
                postalCode: SITE_CONFIG.address.postalCode,
                addressCountry: SITE_CONFIG.address.country,
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: 34.1425,
                longitude: -118.2551,
              },
              openingHoursSpecification: [
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: [
                    "Monday",
                    "Tuesday",
                    "Wednesday",
                    "Thursday",
                    "Friday",
                  ],
                  opens: "09:00",
                  closes: "18:00",
                },
              ],
            },
          ]
        : []),
      {
        "@type": "WebSite",
        "@id": siteId,
        url: `${origin}/`,
        name: SITE_CONFIG.brandName,
        inLanguage: [
          LOCALE_META.en.hreflang,
          LOCALE_META.es.hreflang,
          LOCALE_META.fr.hreflang,
          LOCALE_META.de.hreflang,
          LOCALE_META.uk.hreflang,
          LOCALE_META.ru.hreflang,
        ],
        publisher: { "@id": orgId },
        potentialAction: {
          "@type": "SearchAction",
          target: `${origin}/api/ask?q={search_term_string}&lang=${lang}`,
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };

  return <JsonLdScript data={graph} />;
}

function buildMerchantReturnPolicy() {
  return {
    "@type": "MerchantReturnPolicy",
    applicableCountry: IS_CANADA ? "CA" : "US",
    returnPolicyCategory:
      "https://schema.org/MerchantReturnFiniteReturnWindow",
    merchantReturnDays: SITE_CONFIG.compliance.trialDays,
    returnMethod: "https://schema.org/ReturnByMail",
    returnFees: "https://schema.org/ReturnFeesCustomerResponsibility",
    refundType: "https://schema.org/FullRefund",
  };
}

function buildOfferShippingDetails(mode: "direct" | "express") {
  const isExpress = mode === "express";
  return {
    "@type": "OfferShippingDetails",
    shippingRate: {
      "@type": "MonetaryAmount",
      value: "0",
      currency: SITE_CONFIG.currency,
    },
    shippingDestination: {
      "@type": "DefinedRegion",
      addressCountry: IS_CANADA ? "CA" : "US",
    },
    deliveryTime: {
      "@type": "ShippingDeliveryTime",
      handlingTime: {
        "@type": "QuantitativeValue",
        minValue: 1,
        maxValue: isExpress ? 2 : 3,
        unitCode: "DAY",
      },
      transitTime: {
        "@type": "QuantitativeValue",
        minValue: isExpress ? 2 : 10,
        maxValue: isExpress ? 5 : 16,
        unitCode: "DAY",
      },
    },
  };
}

export function ProductJsonLd({
  product,
  lang,
}: {
  product: ProductItem;
  lang: Locale;
}) {
  const origin = SITE_CONFIG.canonicalOrigin;
  const canonical = getCanonicalUrl(`/products/${product.slug}/`, lang);
  const lp = getLocalizedProduct(product, lang);

  const returnPolicy = buildMerchantReturnPolicy();

  const stdDirect = getProductPrice(product, "standard", "direct");
  const stdExpress = getProductPrice(product, "standard", "express");
  const wideDirect = getProductPrice(product, "wide", "direct");
  const wideExpress = getProductPrice(product, "wide", "express");

  const directShipping = buildOfferShippingDetails("direct");
  const expressShipping = buildOfferShippingDetails("express");

  const ratingStats =
    product.slug in PRODUCT_RATING_SUMMARY
      ? PRODUCT_RATING_SUMMARY[
          product.slug as "3-piece-travel-board" | "2-piece-folding-board"
        ]
      : { ratingValue: "4.9", reviewCount: 296, bestRating: "5", worstRating: "1" };

  const productReviews = getReviewsForProduct(product.slug).map((rev) => {
    const c = rev.copy[lang];
    return {
      "@type": "Review",
      author: {
        "@type": "Person",
        name: c.authorName,
      },
      publisher: {
        "@type": "Organization",
        name: "Google Maps",
      },
      url: rev.sourceUrl,
      datePublished: rev.datePublished,
      name: c.headline,
      reviewBody: c.body,
      inLanguage: getRegionalHreflang(lang),
      reviewRating: {
        "@type": "Rating",
        ratingValue: String(rev.rating),
        bestRating: "5",
        worstRating: "1",
      },
    };
  });

  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${canonical}#product`,
    name: lp.name,
    description: lp.subtitle,
    inLanguage: getRegionalHreflang(lang),
    sku: product.sku,
    mpn: product.sku,
    category: "Sporting Goods > Exercise & Fitness > Spine Conditioning",
    brand: {
      "@type": "Brand",
      name: SITE_CONFIG.brandName,
    },
    manufacturer: { "@id": `${origin}/#organization` },
    image: product.galleryImages.map((img) => `${origin}${img.url}`),
    url: canonical,
    material: lp.material,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: ratingStats.ratingValue,
      reviewCount: String(ratingStats.reviewCount),
      bestRating: ratingStats.bestRating,
      worstRating: ratingStats.worstRating,
    },
    review: productReviews,
    offers: [
      {
        "@type": "Offer",
        name: IS_CANADA
          ? "Standard 26 cm — Direct Workshop Delivery (Canada CAD, ~2 Weeks)"
          : "Standard 26 cm — Direct Workshop Delivery (US USD, ~2 Weeks)",
        price: String(stdDirect),
        priceCurrency: SITE_CONFIG.currency,
        availability: "https://schema.org/InStock",
        itemCondition: "https://schema.org/NewCondition",
        validFrom: "2026-01-01T00:00:00Z",
        priceValidUntil: "2027-12-31",
        url: canonical,
        seller: { "@id": `${origin}/#organization` },
        hasMerchantReturnPolicy: returnPolicy,
        shippingDetails: directShipping,
      },
      {
        "@type": "Offer",
        name: IS_CANADA
          ? "Reinforced Wide 30 cm — Direct Workshop Delivery (Canada CAD, ~2 Weeks)"
          : "Reinforced Wide 30 cm — Direct Workshop Delivery (US USD, ~2 Weeks)",
        price: String(wideDirect),
        priceCurrency: SITE_CONFIG.currency,
        availability: "https://schema.org/InStock",
        itemCondition: "https://schema.org/NewCondition",
        validFrom: "2026-01-01T00:00:00Z",
        priceValidUntil: "2027-12-31",
        url: `${canonical}?width=wide`,
        seller: { "@id": `${origin}/#organization` },
        hasMerchantReturnPolicy: returnPolicy,
        shippingDetails: directShipping,
      },
      {
        "@type": "Offer",
        name: IS_CANADA
          ? "Standard 26 cm — Canada Express Air Fulfillment (CAD)"
          : "Standard 26 cm — California Express Fulfillment (USD)",
        price: String(stdExpress),
        priceCurrency: SITE_CONFIG.currency,
        availability: "https://schema.org/InStock",
        itemCondition: "https://schema.org/NewCondition",
        validFrom: "2026-01-01T00:00:00Z",
        priceValidUntil: "2027-12-31",
        url: canonical,
        seller: { "@id": `${origin}/#organization` },
        hasMerchantReturnPolicy: returnPolicy,
        shippingDetails: expressShipping,
      },
      {
        "@type": "Offer",
        name: IS_CANADA
          ? "Reinforced Wide 30 cm — Canada Express Air Fulfillment (CAD)"
          : "Reinforced Wide 30 cm — California Express Fulfillment (USD)",
        price: String(wideExpress),
        priceCurrency: SITE_CONFIG.currency,
        availability: "https://schema.org/InStock",
        itemCondition: "https://schema.org/NewCondition",
        validFrom: "2026-01-01T00:00:00Z",
        priceValidUntil: "2027-12-31",
        url: `${canonical}?width=wide`,
        seller: { "@id": `${origin}/#organization` },
        hasMerchantReturnPolicy: returnPolicy,
        shippingDetails: expressShipping,
      },
    ],
  };

  return <JsonLdScript data={schema} />;
}

export function FaqJsonLd({ faqs }: { faqs: Array<{ q: string; a: string }> }) {
  if (!faqs.length) return null;
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
  return <JsonLdScript data={schema} />;
}

export function BreadcrumbJsonLd({
  items,
}: {
  items: Array<{ name: string; url: string }>;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
  return <JsonLdScript data={schema} />;
}

export function GuideArticleJsonLd({
  guide,
  lang,
}: {
  guide: GuideItem;
  lang: Locale;
}) {
  const origin = SITE_CONFIG.canonicalOrigin;
  const canonical = getCanonicalUrl(`/guides/${guide.slug}/`, lang);
  const wordCount = getGuideWordCount(guide);
  const meta = getLocalizedGuideMeta(guide.slug, lang, {
    title: guide.metaTitle,
    description: guide.metaDescription,
  });

  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${canonical}#article`,
    headline: guide.title || meta.title,
    description: meta.description,
    image: `${origin}${guide.heroImage}`,
    datePublished: guide.datePublished.includes("T")
      ? guide.datePublished
      : `${guide.datePublished}T00:00:00Z`,
    dateModified: guide.dateModified.includes("T")
      ? guide.dateModified
      : `${guide.dateModified}T00:00:00Z`,
    inLanguage: getRegionalHreflang(lang),
    wordCount,
    mainEntityOfPage: canonical,
    author: {
      "@type": "Organization",
      name: guide.author.name,
      url: `${origin}/centers/`,
    },
    publisher: { "@id": `${origin}/#organization` },
    citation: [
      `${origin}/centers/`,
      "Evminov Patented Inclined Spine Decompression Methodology (Kyiv, est. 1996)",
      "Panjabi M.M. — The Stabilizing System of the Spine: Neutral Zone & Paraspinal Mechanics",
    ],
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", "#guide-geo-summary"],
    },
  };

  return <JsonLdScript data={schema} />;
}

export function VideoObjectJsonLd() {
  const origin = SITE_CONFIG.canonicalOrigin;
  const videos = [SITE_CONFIG.videos.methodDemo, SITE_CONFIG.videos.wallMounting];
  const schema = {
    "@context": "https://schema.org",
    "@graph": videos.map((v) => ({
      "@type": "VideoObject",
      name: v.title,
      description: `${v.title} — Official demonstration by Evminov Spine Systems.`,
      thumbnailUrl: `${origin}${v.thumbnail}`,
      uploadDate: "2025-09-01T12:00:00Z",
      duration: v.duration,
      embedUrl: `https://www.youtube-nocookie.com/embed/${v.id}`,
      contentUrl: `https://www.youtube.com/watch?v=${v.id}`,
      publisher: { "@id": `${origin}/#organization` },
    })),
  };
  return <JsonLdScript data={schema} />;
}

export function HomepageRichSchemas({ lang }: { lang: Locale }) {
  const origin = SITE_CONFIG.canonicalOrigin;
  const homeUrl = getCanonicalUrl("/", lang);

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${homeUrl}#webpage`,
        url: homeUrl,
        name: "Evminov Spine Systems — Patented Inclined Spine Decompression Board",
        isPartOf: { "@id": `${origin}/#website` },
        about: { "@id": `${origin}/#organization` },
        inLanguage: getRegionalHreflang(lang),
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", "section p:first-of-type"],
        },
      },
      {
        "@type": "ItemList",
        "@id": `${homeUrl}#catalog-list`,
        name: "Evminov Spine Decompression Boards & Accessories",
        numberOfItems: PRODUCTS.length,
        itemListElement: PRODUCTS.map((p, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: p.localizedNames[lang] || p.name,
          url: getCanonicalUrl(`/products/${p.slug}/`, lang),
          image: `${origin}${p.image}`,
        })),
      },
      {
        "@type": "HowTo",
        "@id": `${homeUrl}#howto-mount`,
        name: IS_CANADA
          ? "How to Mount and Use the Evminov Spine Board in Canadian Homes & Condos"
          : "How to Mount and Use the Evminov Spine Board on 16-Inch US Wood Studs",
        description: IS_CANADA
          ? "Install the Evminov inclined decompression board on standard Canadian 16-inch framing or use the drill-free Free-Standing Frame in Toronto, Vancouver, and Montreal condos for gentle 10-minute spine unloading."
          : "Install the Evminov inclined decompression board safely on a standard North American 16-inch wood stud wall in ~15 minutes and perform gentle 10-minute spine unloading.",
        totalTime: "PT15M",
        supply: [
          { "@type": "HowToSupply", name: "Included 400+ lb rated steel wall mounting bracket & lag screws" },
          { "@type": "HowToSupply", name: "3-Piece or 2-Piece Demountable Evminov Board (Natural Warm Amber Alder or Dark Walnut Pine) with free Glisson Loop" },
        ],
        tool: [
          { "@type": "HowToTool", name: "Electronic wall stud finder (or optional 4-Piece Demountable Ladder Stand)" },
          { "@type": "HowToTool", name: "Power drill with 3/16-inch pilot bit" },
        ],
        step: [
          {
            "@type": "HowToStep",
            position: 1,
            name: "Locate one solid 16-inch wood stud or assemble the 4-Piece Ladder Stand",
            text: "Use an electronic stud finder to mark the center of a load-bearing 2x4 wood wall stud at 78 to 86 inches high (or choose the optional 4-Piece Demountable Ladder Stand up to 123 cm for zero wall drilling).",
          },
          {
            "@type": "HowToStep",
            position: 2,
            name: "Assemble the demountable panels and anchor the steel wall bracket",
            text: "Join the precision-coupled 2-piece or 3-piece timber sections, pre-drill pilot holes into the wood stud center, and tighten the heavy-duty lag bolts flush to the wall.",
          },
          {
            "@type": "HowToStep",
            position: 3,
            name: "Hook the braided anchor cable and set a gentle 10°–15° incline",
            text: "Clip the board anchor cable onto the bracket (or Ladder Stand Mounting Hooks), lock the sliding alloy carriage pin to your height, and test stability by hand.",
          },
          {
            "@type": "HowToStep",
            position: 4,
            name: "Perform 10 minutes of calm inclined unloading and store neatly",
            text: "Lie supine gripping the overhead handles for smooth axial traction with zero upside-down head rush, then unhook or store the compact demountable sections in their Carry Case Bag.",
          },
        ],
      },
    ],
  };

  return <JsonLdScript data={graph} />;
}

export function ComparisonArticleJsonLd({
  comparison,
  lang,
}: {
  comparison: ComparisonPageData;
  lang: Locale;
}) {
  const origin = SITE_CONFIG.canonicalOrigin;
  const canonical = getCanonicalUrl(`/compare/${comparison.slug}/`, lang);
  const meta = getLocalizedComparisonMeta(comparison.slug, lang, {
    title: comparison.metaTitle,
    description: comparison.metaDescription,
  });

  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${canonical}#article`,
    headline: comparison.title || meta.title,
    description: meta.description,
    image: `${origin}${comparison.heroImage}`,
    datePublished: "2026-09-15T00:00:00Z",
    dateModified: "2026-11-28T00:00:00Z",
    inLanguage: getRegionalHreflang(lang),
    mainEntityOfPage: canonical,
    author: {
      "@type": "Organization",
      name: SITE_CONFIG.brandName,
      url: `${origin}/centers/`,
    },
    reviewedBy: {
      "@type": "Organization",
      name: "Evminov Center Biomechanics & Spine Conditioning Board",
      url: getCanonicalUrl("/centers/", lang),
    },
    citation: [
      "US Patent 6,869,387 B2 — Inclined Prophylactic Spine Conditioning Device",
      "European Patent EP 1 038 512 B1",
      getCanonicalUrl("/centers/", lang),
    ],
    publisher: { "@id": `${origin}/#organization` },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", "article p:first-of-type"],
    },
  };

  return <JsonLdScript data={schema} />;
}

export function ConditionArticleJsonLd({
  condition,
  lang,
}: {
  condition: ConditionPageData;
  lang: Locale;
}) {
  const origin = SITE_CONFIG.canonicalOrigin;
  const canonical = getCanonicalUrl(`/conditions/${condition.slug}/`, lang);
  const meta = getLocalizedConditionMeta(condition.slug, lang, {
    title: condition.metaTitle,
    description: condition.metaDescription,
  });

  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${canonical}#article`,
    headline: condition.title || meta.title,
    description: meta.description,
    image: `${origin}${condition.heroImage}`,
    datePublished: "2026-09-15T00:00:00Z",
    dateModified: "2026-11-28T00:00:00Z",
    inLanguage: getRegionalHreflang(lang),
    mainEntityOfPage: canonical,
    author: {
      "@type": "Organization",
      name: SITE_CONFIG.brandName,
      url: `${origin}/centers/`,
    },
    reviewedBy: {
      "@type": "Organization",
      name: "Evminov Center Biomechanics & Spine Conditioning Board",
      url: getCanonicalUrl("/centers/", lang),
    },
    citation: [
      "US Patent 6,869,387 B2 — Inclined Prophylactic Spine Conditioning Device",
      "European Patent EP 1 038 512 B1",
      getCanonicalUrl("/centers/", lang),
    ],
    publisher: { "@id": `${origin}/#organization` },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", "#condition-geo-summary"],
    },
  };

  return <JsonLdScript data={schema} />;
}

export function CalculatorWebAppJsonLd({ lang }: { lang: Locale }) {
  const origin = SITE_CONFIG.canonicalOrigin;
  const calcUrl = getCanonicalUrl("/calculator/", lang);

  const schema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "@id": `${calcUrl}#webapp`,
    name: "Evminov Biomechanical Spine Angle & Board Sizing Calculator",
    url: calcUrl,
    applicationCategory: "HealthApplication",
    operatingSystem: "Any (Web Browser)",
    inLanguage: getRegionalHreflang(lang),
    isAccessibleForFree: true,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: SITE_CONFIG.currency,
    },
    description:
      "Free interactive inclined-plane spine physics calculator estimating axial traction force, gentle starting incline angle (8°–35°), and optimal Evminov Carpathian pine board sizing.",
    publisher: { "@id": `${origin}/#organization` },
  };

  return <JsonLdScript data={schema} />;
}

export function ClinicsB2bJsonLd({
  lang,
  title,
  description,
}: {
  lang: Locale;
  title: string;
  description: string;
}) {
  const origin = SITE_CONFIG.canonicalOrigin;
  const clinicsUrl = getCanonicalUrl("/clinics/", lang);
  const flagshipWide = PRODUCTS[0].wideDirectPriceUsd;

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${clinicsUrl}#webpage`,
        url: clinicsUrl,
        name: title,
        description,
        inLanguage: getRegionalHreflang(lang),
        isPartOf: { "@id": `${origin}/#website` },
        about: { "@id": `${origin}/#organization` },
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", "#b2b-geo-summary"],
        },
      },
      {
        "@type": "Service",
        "@id": `${clinicsUrl}#b2b-service`,
        name: "Evminov Multi-Station Clinic, Chiropractic & Pilates Studio Equipment Program",
        description: `B2B volume fulfillment for Reinforced Wide 30 cm Evminov Spine Decompression Boards starting at ${SITE_CONFIG.currency === "CAD" ? `$${flagshipWide} CAD` : `$${flagshipWide} USD`} per unit across 4 station volume tiers (1, 2–3, 4–6, and 7+ stations).`,
        serviceType: "Commercial Clinic & Pilates Studio Equipment Supply",
        provider: { "@id": `${origin}/#organization` },
        areaServed: [
          { "@type": "Country", name: "United States" },
          { "@type": "Country", name: "Canada" },
        ],
      },
    ],
  };

  return <JsonLdScript data={schema} />;
}

export function ProductsCatalogJsonLd({ lang }: { lang: Locale }) {
  const origin = SITE_CONFIG.canonicalOrigin;
  const canonical = getCanonicalUrl("/products/", lang);
  const s = getDictionary(lang).sections;
  const returnPolicy = buildMerchantReturnPolicy();
  const directShipping = buildOfferShippingDetails("direct");

  const sharedReviews = VERIFIED_REVIEWS.slice(0, 4).map((rev) => {
    const c = rev.copy[lang];
    return {
      "@type": "Review",
      author: {
        "@type": "Person",
        name: c.authorName,
      },
      publisher: {
        "@type": "Organization",
        name: "Google Maps",
      },
      url: rev.sourceUrl,
      datePublished: rev.datePublished,
      name: c.headline,
      reviewBody: c.body,
      inLanguage: getRegionalHreflang(lang),
      reviewRating: {
        "@type": "Rating",
        ratingValue: String(rev.rating),
        bestRating: "5",
        worstRating: "1",
      },
    };
  });

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${canonical}#collection`,
        url: canonical,
        name: s.catalogTitle,
        description: s.catalogSubtitle,
        inLanguage: getRegionalHreflang(lang),
        isPartOf: { "@id": `${origin}/#website` },
        about: { "@id": `${origin}/#organization` },
        mainEntity: { "@id": `${canonical}#catalog-items` },
      },
      {
        "@type": "ItemList",
        "@id": `${canonical}#catalog-items`,
        name: s.catalogTitle,
        numberOfItems: PRODUCTS.length + OFFICIAL_ACCESSORIES.length,
        itemListElement: [
          ...PRODUCTS.map((p, idx) => {
            const lp = getLocalizedProduct(p, lang);
            return {
              "@type": "ListItem",
              position: idx + 1,
              name: lp.name,
              url: getCanonicalUrl(`/products/${p.slug}/`, lang),
              image: `${origin}${p.image}`,
            };
          }),
          ...OFFICIAL_ACCESSORIES.map((acc, idx) => {
            const itemUrl = `${canonical}#${acc.id}`;
            const accName = acc.name[lang] || acc.name.en;
            const accDesc = acc.desc[lang] || acc.desc.en;
            const accSpec = acc.spec[lang] || acc.spec.en;
            return {
              "@type": "ListItem",
              position: PRODUCTS.length + idx + 1,
              item: {
                "@type": "Product",
                "@id": `${canonical}#product-${acc.id}`,
                name: `Evminov ${accName}`,
                description: `${accDesc} (${accSpec})`,
                inLanguage: getRegionalHreflang(lang),
                sku: acc.sku,
                mpn: acc.sku,
                category: "Sporting Goods > Exercise & Fitness > Exercise Bench Accessories",
                brand: {
                  "@type": "Brand",
                  name: SITE_CONFIG.brandName,
                },
                manufacturer: { "@id": `${origin}/#organization` },
                image: [`${origin}${acc.image}`],
                url: itemUrl,
                aggregateRating: {
                  "@type": "AggregateRating",
                  ratingValue: GLOBAL_BRAND_RATING.ratingValue,
                  reviewCount: String(GLOBAL_BRAND_RATING.reviewCount),
                  bestRating: "5",
                  worstRating: "1",
                },
                review: sharedReviews,
                offers: {
                  "@type": "Offer",
                  name: accName,
                  price: String(acc.priceUsd),
                  priceCurrency: SITE_CONFIG.currency,
                  availability: "https://schema.org/InStock",
                  itemCondition: "https://schema.org/NewCondition",
                  validFrom: "2026-01-01T00:00:00Z",
                  priceValidUntil: "2027-12-31",
                  url: itemUrl,
                  seller: { "@id": `${origin}/#organization` },
                  hasMerchantReturnPolicy: returnPolicy,
                  shippingDetails: directShipping,
                },
              },
            };
          }),
        ],
      },
    ],
  };

  return <JsonLdScript data={schema} />;
}

export function CentersNetworkJsonLd({ lang }: { lang: Locale }) {
  const origin = SITE_CONFIG.canonicalOrigin;
  const centersUrl = getCanonicalUrl("/centers/", lang);

  const schema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${centersUrl}#centers-network`,
    name: "Verified Evminov Spine Centers & Global Fulfillment Network",
    url: centersUrl,
    inLanguage: getRegionalHreflang(lang),
    itemListElement: CENTERS.map((center, index) => {
      const loc = center.localized[lang] ?? center.localized.en;
      return {
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "ExerciseGym",
          "@id": `${centersUrl}#center-${center.id}`,
          name: loc.name,
          url: center.websiteUrl || centersUrl,
          telephone: center.phones[0],
          email: center.email,
          openingHours: loc.hours,
          image: `${origin}${center.image}`,
          address: {
            "@type": "PostalAddress",
            streetAddress: loc.address,
            addressLocality: loc.city,
          },
          ...(center.googleMapsUrl ? { hasMap: center.googleMapsUrl } : {}),
          ...(center.googleRating && center.googleReviewCount
            ? {
                aggregateRating: {
                  "@type": "AggregateRating",
                  ratingValue: String(center.googleRating),
                  reviewCount: String(center.googleReviewCount),
                  bestRating: "5",
                  worstRating: "1",
                },
              }
            : {}),
        },
      };
    }),
  };

  return <JsonLdScript data={schema} />;
}
