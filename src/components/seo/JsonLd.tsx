import { SITE_CONFIG } from "@/lib/site-config";
import {
  ACTIVE_LOCALES,
  CA_ORIGIN,
  EU_ORIGIN,
  IS_CANADA,
  IS_EUROPE,
  IS_UKRAINE,
  toRegionalPrice,
  UA_ORIGIN,
  US_ORIGIN,
} from "@/lib/region-config";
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
import {
  OFFICIAL_VIDEOS,
  getLocalizedVideo,
  getVideoWatchUi,
  type VideoSlug,
} from "@/data/videos";
import { Locale } from "@/i18n/types";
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
            availableLanguage: [
              "English",
              "Spanish",
              "French",
              "German",
              "Polish",
              "Dutch",
              "Ukrainian",
              "Russian",
            ],
          },
          {
            "@type": "ContactPoint",
            contactType: "sales",
            email: SITE_CONFIG.ordersEmail,
            telephone: SITE_CONFIG.phoneDisplay,
            availableLanguage: [
              "English",
              "Spanish",
              "French",
              "German",
              "Polish",
              "Dutch",
              "Ukrainian",
              "Russian",
            ],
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
        areaServed: IS_UKRAINE
          ? [{ "@type": "Country", name: "Ukraine" }]
          : IS_EUROPE
          ? [
              { "@type": "Place", name: "European Union" },
              { "@type": "Country", name: "Germany" },
              { "@type": "Country", name: "Poland" },
              { "@type": "Country", name: "Netherlands" },
              { "@type": "Country", name: "France" },
              { "@type": "Country", name: "Spain" },
              { "@type": "Country", name: "Italy" },
              { "@type": "Country", name: "Belgium" },
              { "@type": "Country", name: "Austria" },
              { "@type": "Country", name: "Czechia" },
              { "@type": "Country", name: "Slovakia" },
              { "@type": "Country", name: "Romania" },
              { "@type": "Country", name: "Hungary" },
              { "@type": "Country", name: "Norway" },
              { "@type": "Country", name: "Denmark" },
              { "@type": "Country", name: "United Kingdom" },
              { "@type": "Country", name: "Switzerland" },
            ]
          : IS_CANADA
          ? [{ "@type": "Country", name: "Canada" }]
          : [
              { "@type": "Country", name: "United States" },
              { "@type": "Country", name: "Canada" },
              { "@type": "Country", name: "Poland" },
              { "@type": "Country", name: "Netherlands" },
              { "@type": "Country", name: "Germany" },
              { "@type": "Country", name: "United Kingdom" },
              { "@type": "Country", name: "Ukraine" },
              { "@type": "Place", name: "European Union" },
              { "@type": "Country", name: "Australia" },
              { "@type": "Country", name: "United Arab Emirates" },
              { "@type": "Country", name: "Israel" },
            ],
        ...(IS_CANADA || IS_EUROPE || IS_UKRAINE
          ? {
              parentOrganization: {
                "@type": "Organization",
                "@id": `${US_ORIGIN}/#organization`,
                name: SITE_CONFIG.brandName,
                url: `${US_ORIGIN}/`,
              },
            }
          : {
              subOrganization: [
                {
                  "@type": "OnlineStore",
                  "@id": `${CA_ORIGIN}/#organization`,
                  name: "Evminov Spine Systems Canada",
                  url: `${CA_ORIGIN}/`,
                  areaServed: { "@type": "Country", name: "Canada" },
                },
                {
                  "@type": "OnlineStore",
                  "@id": `${EU_ORIGIN}/#organization`,
                  name: "Evminov Spine Systems Europe",
                  url: `${EU_ORIGIN}/`,
                  areaServed: { "@type": "Place", name: "European Union" },
                },
                {
                  "@type": "OnlineStore",
                  "@id": `${UA_ORIGIN}/#organization`,
                  name: "Evminov Spine Systems Ukraine",
                  url: `${UA_ORIGIN}/`,
                  areaServed: { "@type": "Country", name: "Ukraine" },
                },
              ],
            }),
        sameAs: [
          SITE_CONFIG.youtubeChannelUrl,
          "https://evminov.com/",
          "https://evminov.od.ua/",
          `${US_ORIGIN}/`,
          `${CA_ORIGIN}/`,
          `${EU_ORIGIN}/`,
          `${UA_ORIGIN}/`,
        ],
        knowsAbout: IS_UKRAINE
          ? [
              "Профілактор Євмінова",
              "Вертебральне розвантаження хребта під нахилом",
              "Петля Гліссона",
              "Кріплення до цегляних і бетонних стін та підлогові стійки",
              "Пряма доставка по Україні (3–5 робочих днів)",
            ]
          : IS_EUROPE
          ? [
              "Inclined Spine Decompression",
              "Evminov Method",
              "Inversion Table Alternatives",
              "Glisson Cervical Traction Loop",
              "Carpathian Pine Spine Conditioning Boards",
              "European Brick and Concrete Wall Mounting",
              "Duty-Free EU-Ukraine HS 9506.91 Workshop Dispatch",
            ]
          : IS_CANADA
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
          {
            "@type": "CommunicateAction",
            target: SITE_CONFIG.telegramHref,
          },
        ],
        hasMerchantReturnPolicy: buildMerchantReturnPolicy(),
      },
      ...(!IS_CANADA && !IS_EUROPE && !IS_UKRAINE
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
        inLanguage: ACTIVE_LOCALES.map((loc) => getRegionalHreflang(loc)),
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
    applicableCountry: IS_UKRAINE
      ? "UA"
      : IS_EUROPE
      ? [
          "DE",
          "PL",
          "NL",
          "BE",
          "FR",
          "ES",
          "IT",
          "AT",
          "CZ",
          "SK",
          "RO",
          "HU",
          "NO",
          "DK",
          "IE",
          "PT",
          "SE",
          "GB",
          "CH",
        ]
      : IS_CANADA
      ? "CA"
      : ["US", "PL", "NL", "BE", "DE", "FR", "ES", "IT", "GB"],
    returnPolicyCategory:
      "https://schema.org/MerchantReturnFiniteReturnWindow",
    merchantReturnDays: SITE_CONFIG.compliance.trialDays,
    returnMethod: "https://schema.org/ReturnByMail",
    returnFees: "https://schema.org/ReturnFeesCustomerResponsibility",
    refundType: "https://schema.org/FullRefund",
  };
}

function buildOfferShippingDetails(mode: "direct" | "express") {
  if (mode === "express") {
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
          maxValue: 2,
          unitCode: "DAY",
        },
        transitTime: {
          "@type": "QuantitativeValue",
          minValue: 2,
          maxValue: 5,
          unitCode: "DAY",
        },
      },
    };
  }

  const northAmericaDirectShipping = {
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
        maxValue: 3,
        unitCode: "DAY",
      },
      transitTime: {
        "@type": "QuantitativeValue",
        minValue: 10,
        maxValue: 16,
        unitCode: "DAY",
      },
    },
  };

  const europeDirectShipping = {
    "@type": "OfferShippingDetails",
    shippingRate: {
      "@type": "MonetaryAmount",
      value: "0",
      currency: SITE_CONFIG.currency,
    },
    shippingDestination: {
      "@type": "DefinedRegion",
      addressCountry: ["PL", "NL", "BE", "DE", "FR", "ES", "IT", "AT", "GB", "UA"],
    },
    deliveryTime: {
      "@type": "ShippingDeliveryTime",
      handlingTime: {
        "@type": "QuantitativeValue",
        minValue: 1,
        maxValue: 3,
        unitCode: "DAY",
      },
      transitTime: {
        "@type": "QuantitativeValue",
        minValue: 7,
        maxValue: 14,
        unitCode: "DAY",
      },
    },
  };

  const worldwideAirShipping = {
    "@type": "OfferShippingDetails",
    shippingRate: {
      "@type": "MonetaryAmount",
      value: String(toRegionalPrice(65)),
      currency: SITE_CONFIG.currency,
    },
    shippingDestination: {
      "@type": "DefinedRegion",
      addressCountry: ["AU", "NZ", "AE", "IL", "JP", "SG", "MX", "BR"],
    },
    deliveryTime: {
      "@type": "ShippingDeliveryTime",
      handlingTime: {
        "@type": "QuantitativeValue",
        minValue: 1,
        maxValue: 3,
        unitCode: "DAY",
      },
      transitTime: {
        "@type": "QuantitativeValue",
        minValue: 10,
        maxValue: 18,
        unitCode: "DAY",
      },
    },
  };

  const ukraineDirectShipping = {
    "@type": "OfferShippingDetails",
    shippingRate: {
      "@type": "MonetaryAmount",
      value: "0",
      currency: SITE_CONFIG.currency,
    },
    shippingDestination: {
      "@type": "DefinedRegion",
      addressCountry: "UA",
    },
    deliveryTime: {
      "@type": "ShippingDeliveryTime",
      handlingTime: {
        "@type": "QuantitativeValue",
        minValue: 1,
        maxValue: 2,
        unitCode: "DAY",
      },
      transitTime: {
        "@type": "QuantitativeValue",
        minValue: 3,
        maxValue: 5,
        unitCode: "DAY",
      },
    },
  };

  if (IS_UKRAINE) {
    return [ukraineDirectShipping];
  }

  if (IS_EUROPE) {
    return [europeDirectShipping, worldwideAirShipping];
  }

  return [
    northAmericaDirectShipping,
    europeDirectShipping,
    worldwideAirShipping,
  ];
}

const VARIANT_LABELS: Record<
  Locale,
  {
    stdSize: string;
    wideSize: string;
    lightColor: string;
    darkColor: string;
    shortStdSize: string;
    shortWideSize: string;
    shortLightColor: string;
    shortDarkColor: string;
  }
> = {
  en: {
    stdSize: "Standard 26 cm (up to 100 kg / 220 lbs)",
    wideSize: "Reinforced Wide 30 cm (>100 kg / up to 330 lbs)",
    lightColor: "Light Natural Carpathian Pine",
    darkColor: "Dark Walnut Pine",
    shortStdSize: "Standard 26 cm",
    shortWideSize: "Wide 30 cm",
    shortLightColor: "Light Pine",
    shortDarkColor: "Dark Walnut",
  },
  es: {
    stdSize: "Estándar 26 cm (hasta 100 kg / 220 lb)",
    wideSize: "Reforzada Ancha 30 cm (>100 kg / hasta 150 kg)",
    lightColor: "Pino Natural Claro de los Cárpatos",
    darkColor: "Nogal Oscuro (Pino)",
    shortStdSize: "Estándar 26 cm",
    shortWideSize: "Ancha 30 cm",
    shortLightColor: "Pino Claro",
    shortDarkColor: "Nogal Oscuro",
  },
  fr: {
    stdSize: "Standard 26 cm (jusqu'à 100 kg / 220 lb)",
    wideSize: "Renforcée Large 30 cm (>100 kg / jusqu'à 150 kg)",
    lightColor: "Pin Naturel Clair des Carpates",
    darkColor: "Pin Noyer Foncé",
    shortStdSize: "Standard 26 cm",
    shortWideSize: "Large 30 cm",
    shortLightColor: "Pin Clair",
    shortDarkColor: "Noyer Foncé",
  },
  de: {
    stdSize: "Standard 26 cm (bis 100 kg / 220 lbs)",
    wideSize: "Verstärkt Breit 30 cm (>100 kg / bis 150 kg)",
    lightColor: "Helle Natur-Karpatenkiefer",
    darkColor: "Dunkler Nussbaum (Kiefer)",
    shortStdSize: "Standard 26 cm",
    shortWideSize: "Breit 30 cm",
    shortLightColor: "Helle Kiefer",
    shortDarkColor: "Dunkler Nussbaum",
  },
  pl: {
    stdSize: "Standard 26 cm (do 100 kg / 220 lbs)",
    wideSize: "Wzmocniona Szeroka 30 cm (>100 kg / do 150 kg)",
    lightColor: "Jasna Naturalna Sosna Karpacka",
    darkColor: "Ciemny Orzech (Sosna)",
    shortStdSize: "Standard 26 cm",
    shortWideSize: "Szeroka 30 cm",
    shortLightColor: "Jasna Sosna",
    shortDarkColor: "Ciemny Orzech",
  },
  nl: {
    stdSize: "Standaard 26 cm (tot 100 kg / 220 lbs)",
    wideSize: "Versterkt Breed 30 cm (>100 kg / tot 150 kg)",
    lightColor: "Licht Natuurlijk Karpatisch Grenen",
    darkColor: "Donker Walnoot Grenen",
    shortStdSize: "Standaard 26 cm",
    shortWideSize: "Breed 30 cm",
    shortLightColor: "Licht Grenen",
    shortDarkColor: "Donker Walnoot",
  },
  uk: {
    stdSize: "Стандартна 26 см (до 100 кг)",
    wideSize: "Посилена широка 30 см (понад 100 кг / до 150 кг)",
    lightColor: "Світла натуральна сосна",
    darkColor: "Темний горіх (сосна)",
    shortStdSize: "Стандарт 26 см",
    shortWideSize: "Широка 30 см",
    shortLightColor: "Світла сосна",
    shortDarkColor: "Темний горіх",
  },
  ru: {
    stdSize: "Стандартная 26 см (до 100 кг)",
    wideSize: "Усиленная широкая 30 см (свыше 100 кг / до 150 кг)",
    lightColor: "Светлая натуральная сосна",
    darkColor: "Тёмный орех (сосна)",
    shortStdSize: "Стандарт 26 см",
    shortWideSize: "Широкая 30 см",
    shortLightColor: "Светлая сосна",
    shortDarkColor: "Тёмный орех",
  },
};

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
  const vLabels = VARIANT_LABELS[lang];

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

  const variantSpecs: Array<{
    widthKey: "standard" | "wide";
    finishKey: "light" | "dark";
    skuSuffix: string;
    sizeLabel: string;
    colorLabel: string;
    shortSizeLabel: string;
    shortColorLabel: string;
    directPrice: number;
    expressPrice: number;
  }> = [
    {
      widthKey: "standard",
      finishKey: "light",
      skuSuffix: "26CM-LIGHT",
      sizeLabel: vLabels.stdSize,
      colorLabel: vLabels.lightColor,
      shortSizeLabel: vLabels.shortStdSize,
      shortColorLabel: vLabels.shortLightColor,
      directPrice: stdDirect,
      expressPrice: stdExpress,
    },
    {
      widthKey: "standard",
      finishKey: "dark",
      skuSuffix: "26CM-DARK",
      sizeLabel: vLabels.stdSize,
      colorLabel: vLabels.darkColor,
      shortSizeLabel: vLabels.shortStdSize,
      shortColorLabel: vLabels.shortDarkColor,
      directPrice: stdDirect,
      expressPrice: stdExpress,
    },
    {
      widthKey: "wide",
      finishKey: "light",
      skuSuffix: "30CM-LIGHT",
      sizeLabel: vLabels.wideSize,
      colorLabel: vLabels.lightColor,
      shortSizeLabel: vLabels.shortWideSize,
      shortColorLabel: vLabels.shortLightColor,
      directPrice: wideDirect,
      expressPrice: wideExpress,
    },
    {
      widthKey: "wide",
      finishKey: "dark",
      skuSuffix: "30CM-DARK",
      sizeLabel: vLabels.wideSize,
      colorLabel: vLabels.darkColor,
      shortSizeLabel: vLabels.shortWideSize,
      shortColorLabel: vLabels.shortDarkColor,
      directPrice: wideDirect,
      expressPrice: wideExpress,
    },
  ];

  const hasVariant = variantSpecs.map((vs) => {
    const variantSku = `${product.sku}-${vs.skuSuffix}`;
    const variantUrl = `${canonical}?width=${vs.widthKey}&finish=${vs.finishKey}`;
    const widthTag = vs.widthKey === "wide" ? "Wide 30 cm" : "Standard 26 cm";
    const finishTag = vs.finishKey === "dark" ? "Dark" : "Light";
    return {
      "@type": "Product",
      "@id": `${canonical}#variant-${vs.skuSuffix.toLowerCase()}`,
      name: `${lp.name} — ${vs.shortSizeLabel}, ${vs.shortColorLabel}`,
      description: lp.subtitle,
      inLanguage: getRegionalHreflang(lang),
      sku: variantSku,
      mpn: variantSku,
      inProductGroupWithID: product.sku,
      size: vs.sizeLabel,
      color: vs.colorLabel,
      material: lp.material,
      category: "Sporting Goods > Exercise & Fitness > Spine Conditioning",
      brand: {
        "@type": "Brand",
        name: SITE_CONFIG.brandName,
      },
      manufacturer: { "@id": `${origin}/#organization` },
      image: [`${origin}${product.image}`],
      url: variantUrl,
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
          name: `${widthTag} ${finishTag} — ${
            IS_UKRAINE
              ? "Пряма доставка по Україні (UAH, 3–5 робочих днів)"
              : IS_EUROPE
              ? "EU Direct Workshop Delivery (EUR, 1–2 Weeks)"
              : IS_CANADA
              ? "Direct Workshop Delivery (Canada CAD, ~2 Weeks)"
              : "Direct Workshop Delivery (US USD, ~2 Weeks)"
          }`,
          price: String(vs.directPrice),
          priceCurrency: SITE_CONFIG.currency,
          availability: "https://schema.org/InStock",
          itemCondition: "https://schema.org/NewCondition",
          validFrom: "2026-01-01T00:00:00Z",
          priceValidUntil: "2027-12-31",
          url: variantUrl,
          seller: { "@id": `${origin}/#organization` },
          hasMerchantReturnPolicy: returnPolicy,
          shippingDetails: directShipping,
        },
        ...(!IS_EUROPE && !IS_UKRAINE
          ? [
              {
                "@type": "Offer",
                name: `${widthTag} ${finishTag} — ${IS_CANADA ? "Canada Express Air Fulfillment (CAD)" : "California Express Fulfillment (USD)"}`,
                price: String(vs.expressPrice),
                priceCurrency: SITE_CONFIG.currency,
                availability: "https://schema.org/InStock",
                itemCondition: "https://schema.org/NewCondition",
                validFrom: "2026-01-01T00:00:00Z",
                priceValidUntil: "2027-12-31",
                url: `${variantUrl}&shipping=express`,
                seller: { "@id": `${origin}/#organization` },
                hasMerchantReturnPolicy: returnPolicy,
                shippingDetails: expressShipping,
              },
            ]
          : []),
      ],
    };
  });

  const schema = {
    "@context": "https://schema.org",
    "@type": "ProductGroup",
    "@id": `${canonical}#product-group`,
    productGroupID: product.sku,
    name: lp.name,
    description: lp.subtitle,
    inLanguage: getRegionalHreflang(lang),
    category: "Sporting Goods > Exercise & Fitness > Spine Conditioning",
    brand: {
      "@type": "Brand",
      name: SITE_CONFIG.brandName,
    },
    manufacturer: { "@id": `${origin}/#organization` },
    image: product.galleryImages.map((img) => `${origin}${img.url}`),
    url: canonical,
    material: lp.material,
    variesBy: ["https://schema.org/size", "https://schema.org/color"],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: ratingStats.ratingValue,
      reviewCount: String(ratingStats.reviewCount),
      bestRating: ratingStats.bestRating,
      worstRating: ratingStats.worstRating,
    },
    review: productReviews,
    hasVariant,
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
    name: items.map((item) => item.name).join(" › "),
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
  return <JsonLdScript data={schema} />;
}

export function buildLicensedImageObject(
  imagePath: string,
  caption: string,
  lang: Locale
) {
  const origin = SITE_CONFIG.canonicalOrigin;
  const normalizedPath = imagePath.startsWith("http")
    ? imagePath
    : `${origin}${imagePath.startsWith("/") ? imagePath : `/${imagePath}`}`;
  return {
    "@type": "ImageObject",
    contentUrl: normalizedPath,
    url: normalizedPath,
    name: caption,
    caption,
    creditText: SITE_CONFIG.brandName,
    copyrightNotice: `© 2026 ${SITE_CONFIG.brandName} (${SITE_CONFIG.legalName})`,
    creator: {
      "@type": "Organization",
      "@id": `${origin}/#organization`,
      name: SITE_CONFIG.brandName,
    },
    license: `${getCanonicalUrl("/terms/", lang)}#image-license`,
    acquireLicensePage: getCanonicalUrl("/clinics/", lang),
  };
}

export function ImageLicenseJsonLd({
  images,
  lang,
}: {
  images: Array<{ url: string; caption: string }>;
  lang: Locale;
}) {
  const seen = new Set<string>();
  const uniqueImages = images.filter((img) => {
    if (!img.url || seen.has(img.url)) return false;
    seen.add(img.url);
    return true;
  });
  if (uniqueImages.length === 0) return null;

  const schema = {
    "@context": "https://schema.org",
    "@graph": uniqueImages.map((img) =>
      buildLicensedImageObject(img.url, img.caption, lang)
    ),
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

export function getLocalizedVideoEntries(lang: Locale = "en") {
  return OFFICIAL_VIDEOS.map((item) => {
    const localized = getLocalizedVideo(item.slug, lang);
    return {
      slug: item.slug,
      v: {
        id: item.id,
        duration: item.duration,
        durationSeconds: item.durationSeconds,
        uploadDate: item.uploadDate,
        thumbnail: item.thumbnail,
      },
      title: localized.title,
      desc: localized.description,
      clips: localized.chapters.map((ch) => ({
        name: ch.name,
        startOffset: ch.startOffset,
        endOffset: ch.endOffset,
      })),
    };
  });
}

export function VideoObjectJsonLd({
  lang = "en",
  videoSlug,
}: {
  lang?: Locale;
  videoSlug: VideoSlug;
}) {
  const origin = SITE_CONFIG.canonicalOrigin;
  const watchUrl = getCanonicalUrl(`/watch/${videoSlug}/`, lang);
  const v = getLocalizedVideo(videoSlug, lang);

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${watchUrl}#webpage`,
        url: watchUrl,
        name: v.title,
        inLanguage: getRegionalHreflang(lang),
        isPartOf: { "@id": `${origin}/#website` },
        mainEntity: { "@id": `${watchUrl}#video` },
      },
      {
        "@type": "VideoObject",
        "@id": `${watchUrl}#video`,
        name: v.title,
        description: v.description,
        inLanguage: getRegionalHreflang(lang),
        thumbnailUrl: [
          `${origin}${v.thumbnail}`,
          `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`,
        ],
        uploadDate: v.uploadDate,
        duration: v.duration,
        embedUrl: `https://www.youtube.com/embed/${v.id}`,
        publisher: { "@id": `${origin}/#organization` },
        mainEntityOfPage: { "@id": `${watchUrl}#webpage` },
        hasPart: v.chapters.map((clip) => ({
          "@type": "Clip",
          name: clip.name,
          startOffset: clip.startOffset,
          endOffset: clip.endOffset,
          url: `${watchUrl}?t=${clip.startOffset}`,
        })),
      },
    ],
  };
  return <JsonLdScript data={schema} />;
}

export function VideosHubJsonLd({ lang }: { lang: Locale }) {
  const origin = SITE_CONFIG.canonicalOrigin;
  const hubUrl = getCanonicalUrl("/watch/", lang);
  const ui = getVideoWatchUi(lang);

  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${hubUrl}#collection`,
    url: hubUrl,
    name: ui.hubTitle,
    description: ui.hubSubtitle,
    inLanguage: getRegionalHreflang(lang),
    isPartOf: { "@id": `${origin}/#website` },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: OFFICIAL_VIDEOS.length,
      itemListElement: OFFICIAL_VIDEOS.map((item, idx) => {
        const lv = getLocalizedVideo(item.slug, lang);
        return {
          "@type": "ListItem",
          position: idx + 1,
          name: lv.title,
          url: getCanonicalUrl(`/watch/${item.slug}/`, lang),
        };
      }),
    },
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

const DATASET_META_COPY: Record<Locale, { name: string; description: string }> = {
  en: {
    name: "Evminov Inclined Spine Decompression Axial Traction Reference Dataset (8°–35°)",
    description:
      "Open 90-row biomechanical reference dataset calculating net inclined axial spine traction force (Newtons and lbs) and percent bodyweight unloaded across 8°–35° incline angles and 50–150 kg user weights.",
  },
  es: {
    name: "Conjunto de Datos Biomecánicos de Tracción Axial Evminov (8°–35°)",
    description:
      "Conjunto abierto de 90 filas que calcula la fuerza neta de tracción axial espinal (Newtons y libras) y el porcentaje de descarga corporal en ángulos de 8° a 35° para pesos de 50 a 150 kg.",
  },
  fr: {
    name: "Jeu de Données Biomécaniques de Traction Axiale Evminov (8°–35°)",
    description:
      "Base de référence ouverte de 90 lignes calculant la force nette de traction spinale inclinée (Newtons et livres) et le pourcentage de décharge corporelle entre 8° et 35° pour un poids de 50 à 150 kg.",
  },
  de: {
    name: "Evminov Biomechanischer Datensatz zur Axialtraktion (8°–35°)",
    description:
      "Offener 90-zeiliger Referenzdatensatz zur Berechnung der axialen Zugkraft (Newton und Pfund) und prozentualen Körperentlastung bei Neigungswinkeln von 8° bis 35° für 50–150 kg Körpergewicht.",
  },
  pl: {
    name: "Zbiór Danych Biomechanicznych Trakcji Osiowej Jewminowa (8°–35°)",
    description:
      "Otwarty 90-wierszowy zbiór danych referencyjnych obliczający siłę trakcji osiowej kręgosłupa (niutony i funty) oraz procentowe odciążenie masy ciała pod kątem 8°–35° dla wagi 50–150 kg.",
  },
  nl: {
    name: "Evminov Biomechanische Dataset voor Axiale Tractie (8°–35°)",
    description:
      "Open referentiedataset van 90 rijen voor het berekenen van de netto axiale trekkracht (Newton en pond) en het ontlastingspercentage bij hellingshoeken van 8°–35° voor 50–150 kg lichaamsgewicht.",
  },
  uk: {
    name: "Біомеханічний набір даних осьової тракції Євмінова (8°–35°)",
    description:
      "Відкритий довідковий набір даних із 90 рядків із розрахунком чистої сили осьового розвантаження хребта (Ньютони й фунти) та відсотка знятого навантаження під кутом 8°–35° для ваги 50–150 кг.",
  },
  ru: {
    name: "Биомеханический датасет осевой тракции Евминова (8°–35°)",
    description:
      "Открытый справочный набор данных из 90 строк с расчётом чистой силы осевой разгрузки позвоночника (Ньютоны и фунты) и процента разгрузки массы тела при наклоне 8°–35° для веса 50–150 кг.",
  },
};

export function CalculatorWebAppJsonLd({ lang }: { lang: Locale }) {
  const origin = SITE_CONFIG.canonicalOrigin;
  const calcUrl = getCanonicalUrl("/calculator/", lang);
  const ds = DATASET_META_COPY[lang];

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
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
      },
      {
        "@type": "Dataset",
        "@id": `${calcUrl}#traction-dataset`,
        name: ds.name,
        description: ds.description,
        url: `${calcUrl}#traction-dataset`,
        sameAs: `${origin}/datasets/evminov-axial-traction-biomechanics.json`,
        inLanguage: getRegionalHreflang(lang),
        isAccessibleForFree: true,
        license: "https://creativecommons.org/licenses/by/4.0/",
        creator: { "@id": `${origin}/#organization` },
        keywords: [
          "Evminov board biomechanics",
          "inclined spinal decompression",
          "axial traction physics",
          "incline angle unloading chart",
        ],
        variableMeasured: [
          "incline_angle_degrees",
          "body_weight_kg",
          "net_axial_traction_lbs",
          "net_axial_traction_newtons",
          "recommended_panel_width_cm",
        ],
        distribution: [
          {
            "@type": "DataDownload",
            encodingFormat: "text/csv",
            contentUrl: `${origin}/datasets/evminov-axial-traction-biomechanics.csv`,
          },
          {
            "@type": "DataDownload",
            encodingFormat: "application/json",
            contentUrl: `${origin}/datasets/evminov-axial-traction-biomechanics.json`,
          },
        ],
      },
    ],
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
        },
      };
    }),
  };

  return <JsonLdScript data={schema} />;
}

export function FounderProfileJsonLd({
  lang,
  founderName,
  founderSubtitle,
  bioSummary,
}: {
  lang: Locale;
  founderName: string;
  founderSubtitle: string;
  bioSummary: string;
}) {
  const origin = SITE_CONFIG.canonicalOrigin;
  const centersUrl = getCanonicalUrl("/centers/", lang);
  const profileUrl = `${centersUrl}#founder-story`;

  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${centersUrl}#founder-profile`,
    url: profileUrl,
    name: `${founderName} — ${founderSubtitle}`,
    inLanguage: getRegionalHreflang(lang),
    dateCreated: "1996-01-01T00:00:00Z",
    dateModified: "2026-11-29T00:00:00Z",
    isPartOf: { "@id": `${origin}/#website` },
    mainEntity: {
      "@type": "Person",
      "@id": `${origin}/#vyacheslav-evminov`,
      name: founderName,
      alternateName: "Vyacheslav Evminov",
      jobTitle: founderSubtitle,
      description: bioSummary,
      image: `${origin}/images/authentic/vyacheslav-evminov-founder.jpg`,
      url: profileUrl,
      worksFor: { "@id": `${origin}/#organization` },
      sameAs: [
        "https://patents.google.com/patent/US6869387B2/en",
        "https://evminov.com/",
      ],
    },
  };

  return <JsonLdScript data={schema} />;
}
