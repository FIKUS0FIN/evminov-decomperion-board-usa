import {
  getProductPrice,
  OFFICIAL_ACCESSORIES,
  PRODUCTS,
} from "@/data/products";
import { getLocalizedProduct } from "@/i18n/locales/catalog";
import { Locale } from "@/i18n/types";
import {
  DEFAULT_SITE_LOCALE,
  IS_CANADA,
  IS_EUROPE,
  IS_UKRAINE,
} from "@/lib/region-config";
import { SITE_CONFIG } from "@/lib/site-config";

const EU_MERCHANT_COUNTRIES = [
  "DE",
  "PL",
  "NL",
  "FR",
  "ES",
  "IT",
  "BE",
  "AT",
  "IE",
  "CZ",
  "SK",
  "PT",
  "SE",
  "RO",
  "HU",
  "NO",
  "DK",
  "GB",
  "IL",
] as const;

const FEED_COPY: Record<
  Locale,
  {
    titleSuffix: string;
    standardShort: string;
    wideShort: string;
    standardLabel: string;
    wideLabel: string;
    productCategory: string;
    accessoryCategory: string;
    productType: string;
    accessoryType: string;
    finishesNote: string;
    receiptEu: string;
    receiptCa: string;
    receiptUs: string;
    receiptUa: string;
    deliveryEu: string;
    deliveryUa: string;
    deliveryNa: string;
    shippingEu: string;
    shippingUa: string;
    shippingNaDirect: string;
    shippingNaExpress: string;
    accWarranty: string;
    channelSuffix: string;
  }
> = {
  en: {
    titleSuffix: "Spinal Decompression Board & Wooden Back Stretcher",
    standardShort: IS_EUROPE || IS_UKRAINE ? "Standard 26 cm, 100 kg" : "Standard 26 cm, 220 lbs",
    wideShort: IS_EUROPE || IS_UKRAINE ? "Wide 30 cm, 150 kg" : "Wide 30 cm, 330 lbs",
    standardLabel: "26 cm Standard",
    wideLabel: "30 cm Reinforced Wide",
    productCategory: "Sporting Goods > Exercise & Fitness > Exercise Benches",
    accessoryCategory: "Sporting Goods > Exercise & Fitness > Exercise Bench Accessories",
    productType: "Home Spinal Decompression Board & Inclined Back Stretcher > Inversion Table Alternative",
    accessoryType: "Evminov Board Official Accessories",
    finishesNote: "Available in Light (Light Natural Pine) or Dark (Dark Walnut Pine). Includes free Glisson Cervical Loop, wall mounting kit, 1-Year Warranty, and",
    receiptEu: "itemized EUR invoice & 0% EU customs duty (HS 9506.91)",
    receiptCa: "itemized Extended Health / HSA receipt",
    receiptUs: "itemized HSA/FSA receipt",
    receiptUa: "official factory passport & 1-year warranty",
    deliveryEu: "1-2 weeks tracked EU Direct delivery.",
    deliveryUa: "3-5 business days delivery across Ukraine.",
    deliveryNa: "~2-week tracked international delivery.",
    shippingEu: "EU Direct Workshop Courier (1-2 Weeks)",
    shippingUa: "Ukraine Delivery (3-5 Business Days)",
    shippingNaDirect: "Direct International Courier Delivery (~2 Weeks)",
    shippingNaExpress: "Priority Express Fulfillment",
    accWarranty: "Official Evminov factory accessory. 1-Year Manufacturer Warranty.",
    channelSuffix: "Official Product Catalog Feed",
  },
  de: {
    titleSuffix: "Rückentrainer & Holz-Streckbank Alternative zur Inversionsbank",
    standardShort: "Standard 26 cm, bis 100 kg",
    wideShort: "Verstärkt Breit 30 cm, bis 150 kg",
    standardLabel: "26 cm Standard",
    wideLabel: "30 cm Breit (bis 150 kg)",
    productCategory: "Sporting Goods > Exercise & Fitness > Exercise Benches",
    accessoryCategory: "Sporting Goods > Exercise & Fitness > Exercise Bench Accessories",
    productType: "Wirbelsäulen-Entlastungsbrett & Rückentrainer > Alternative zur Inversionsbank",
    accessoryType: "Evminov Original-Zubehör",
    finishesNote: "Erhältlich in Hell (Naturkiefer) oder Dunkel (Walnuss-Kiefer). Inklusive kostenloser Glisson-Nackenschlinge, Wandmontage-Set, 1 Jahr Garantie und",
    receiptEu: "detaillierter EUR-Rechnung bei 0 % EU-Zoll (HS 9506.91)",
    receiptCa: "detaillierter Rechnung",
    receiptUs: "detaillierter Wellness-Rechnung",
    receiptUa: "offiziellem Produktpass",
    deliveryEu: "1–2 Wochen verfolgte EU-Direktlieferung.",
    deliveryUa: "3–5 Werktage Lieferung.",
    deliveryNa: "~2 Wochen internationaler Kurierversand.",
    shippingEu: "EU Direktkurier ab Werkstatt (1-2 Wochen)",
    shippingUa: "Kurierlieferung Ukraine (3-5 Werktage)",
    shippingNaDirect: "Internationaler Direktkurier (~2 Wochen)",
    shippingNaExpress: "Express-Versand",
    accWarranty: "Originales Evminov-Werkszubehör mit 1 Jahr Herstellergarantie.",
    channelSuffix: "Offizieller Produktkatalog (DE/AT/CH)",
  },
  pl: {
    titleSuffix: "Deska Rehabilitacyjna na Kręgosłup i Rozciąganie Pleców",
    standardShort: "Standard 26 cm, do 100 kg",
    wideShort: "Wzmocniona Szeroka 30 cm, do 150 kg",
    standardLabel: "26 cm Standard",
    wideLabel: "30 cm Szeroka (do 150 kg)",
    productCategory: "Sporting Goods > Exercise & Fitness > Exercise Benches",
    accessoryCategory: "Sporting Goods > Exercise & Fitness > Exercise Bench Accessories",
    productType: "Deska Jewminowa do Dekompresji Kręgosłupa > Alternatywa dla Ławki Inwersyjnej",
    accessoryType: "Oryginalne Akcesoria Evminov",
    finishesNote: "Dostępna w kolorze Jasnym (Sosna) lub Ciemnym (Orzech). W zestawie gratis Pętla Glissona do szyi, zestaw montażowy, 1 rok gwarancji oraz",
    receiptEu: "szczegółowa faktura EUR przy 0% cła UE (HS 9506.91)",
    receiptCa: "szczegółowy rachunek",
    receiptUs: "szczegółowy rachunek wellness",
    receiptUa: "oficjalny paszport wyrobu",
    deliveryEu: "1–2 tygodnie rejestrowana dostawa kurierska do UE.",
    deliveryUa: "3–5 dni roboczych dostawy.",
    deliveryNa: "~2 tygodnie dostawy międzynarodowej.",
    shippingEu: "Bezpośredni kurier UE (1-2 tygodnie)",
    shippingUa: "Dostawa na Ukrainie (3-5 dni)",
    shippingNaDirect: "Międzynarodowa dostawa kurierska (~2 tyg.)",
    shippingNaExpress: "Wysyłka Ekspresowa",
    accWarranty: "Oryginalne akcesorium fabryczne Evminov z roczną gwarancją producenta.",
    channelSuffix: "Oficjalny Katalog Produktów (PL/UE)",
  },
  nl: {
    titleSuffix: "Houten Rugstrekker & Wervelkolom Ontlastingsbord",
    standardShort: "Standaard 26 cm, tot 100 kg",
    wideShort: "Versterkt Breed 30 cm, tot 150 kg",
    standardLabel: "26 cm Standaard",
    wideLabel: "30 cm Versterkt Breed",
    productCategory: "Sporting Goods > Exercise & Fitness > Exercise Benches",
    accessoryCategory: "Sporting Goods > Exercise & Fitness > Exercise Bench Accessories",
    productType: "Evminov Ontlastingsbord voor Thuis > Inversiebank Alternatief",
    accessoryType: "Originele Evminov Accessoires",
    finishesNote: "Verkrijgbaar in Licht (Grenen) of Donker (Walnoot). Inclusief gratis katoenen Glisson-neklus, wandmontageset, 1 jaar garantie en",
    receiptEu: "gespecificeerde EUR-factuur met 0% EU-invoerrecht (HS 9506.91)",
    receiptCa: "gespecificeerde factuur",
    receiptUs: "gespecificeerd wellness-overzicht",
    receiptUa: "officieel fabriekspaspoort",
    deliveryEu: "1–2 weken aangetekende EU-koeriersbezorging.",
    deliveryUa: "3–5 werkdagen bezorging.",
    deliveryNa: "~2 weken internationale koeriersbezorging.",
    shippingEu: "EU Directe Koerier (1-2 weken)",
    shippingUa: "Bezorging Oekraïne (3-5 werkdagen)",
    shippingNaDirect: "Directe Internationale Koerier (~2 weken)",
    shippingNaExpress: "Priority Express Bezorging",
    accWarranty: "Origineel Evminov fabrieksaccessoire met 1 jaar garantie.",
    channelSuffix: "Officiële Productcatalogus (NL/BE)",
  },
  fr: {
    titleSuffix: "Planche de Décompression Vertébrale & Étirement du Dos",
    standardShort: IS_EUROPE ? "Standard 26 cm, 100 kg" : "Standard 26 cm (220 lbs)",
    wideShort: IS_EUROPE ? "Large 30 cm, 150 kg" : "Large 30 cm (330 lbs)",
    standardLabel: "26 cm Standard",
    wideLabel: "30 cm Large Renforcée",
    productCategory: "Sporting Goods > Exercise & Fitness > Exercise Benches",
    accessoryCategory: "Sporting Goods > Exercise & Fitness > Exercise Bench Accessories",
    productType: "Planche Inclinée de Décompression Lombaire > Alternative Table d'Inversion",
    accessoryType: "Accessoires Officiels Evminov",
    finishesNote: "Disponible en finition Claire (Pin Naturel) ou Foncée (Pin Noyer). Inclut la Sangle Cervicale Glisson offerte, le kit mural, garantie 1 an et",
    receiptEu: "facture EUR détaillée sans droits de douane UE (HS 9506.91)",
    receiptCa: "reçu détaillé assurance santé / HSA Canada",
    receiptUs: "reçu détaillé HSA/FSA",
    receiptUa: "passeport fabricant officiel",
    deliveryEu: "Livraison suivie en Europe sous 1 à 2 semaines.",
    deliveryUa: "Livraison sous 3 à 5 jours ouvrés.",
    deliveryNa: "Livraison internationale suivie en ~2 semaines.",
    shippingEu: "Coursier Direct Europe (1-2 semaines)",
    shippingUa: "Livraison Ukraine (3-5 jours)",
    shippingNaDirect: "Coursier International Direct (~2 semaines)",
    shippingNaExpress: "Expédition Express Prioritaire",
    accWarranty: "Accessoire officiel d'usine Evminov garanti 1 an.",
    channelSuffix: "Catalogue Produits Officiel (FR)",
  },
  es: {
    titleSuffix: "Tabla de Descompresión Espinal y Estiramiento de Espalda",
    standardShort: IS_EUROPE ? "Estándar 26 cm, 100 kg" : "Estándar 26 cm, 220 lbs",
    wideShort: IS_EUROPE ? "Ancha 30 cm, 150 kg" : "Ancha 30 cm, 330 lbs",
    standardLabel: "26 cm Estándar",
    wideLabel: "30 cm Ancha Reforzada",
    productCategory: "Sporting Goods > Exercise & Fitness > Exercise Benches",
    accessoryCategory: "Sporting Goods > Exercise & Fitness > Exercise Bench Accessories",
    productType: "Tabla Inclinada de Descompresión Lumbar > Alternativa a Tabla de Inversión",
    accessoryType: "Accesorios Oficiales Evminov",
    finishesNote: "Disponible en Claro (Pino Natural) u Oscuro (Pino Nogal). Incluye Lazo Cervical de Glisson gratis, kit de pared, garantía de 1 año y",
    receiptEu: "factura EUR detallada con 0% arancel UE (HS 9506.91)",
    receiptCa: "recibo detallado para seguro de salud",
    receiptUs: "recibo detallado HSA/FSA",
    receiptUa: "pasaporte oficial de fábrica",
    deliveryEu: "Entrega rastreada en Europa de 1 a 2 semanas.",
    deliveryUa: "Entrega en 3 a 5 días hábiles.",
    deliveryNa: "Envío internacional rastreado en ~2 semanas.",
    shippingEu: "Mensajería Directa UE (1-2 semanas)",
    shippingUa: "Entrega en Ucrania (3-5 días)",
    shippingNaDirect: "Mensajería Internacional Directa (~2 semanas)",
    shippingNaExpress: "Envío Express Prioritario",
    accWarranty: "Accesorio oficial de fábrica Evminov con garantía de 1 año.",
    channelSuffix: "Catálogo Oficial de Productos (ES)",
  },
  uk: {
    titleSuffix: "Профілактор Євмінова — ортопедична дошка для спини й хребта",
    standardShort: "Стандарт 26 см (до 100 кг)",
    wideShort: "Посилений 30 см (до 150 кг)",
    standardLabel: "26 см Стандарт",
    wideLabel: "30 см Посилений широкий",
    productCategory: "Sporting Goods > Exercise & Fitness > Exercise Benches",
    accessoryCategory: "Sporting Goods > Exercise & Fitness > Exercise Bench Accessories",
    productType: "Профілактор Євмінова для дому > Розгрузка хребта без інверсії",
    accessoryType: "Оригінальні аксесуари Євмінова",
    finishesNote: "Доступний у Світлому (натуральна сосна) або Темному (горіх) кольорі. У комплекті безкоштовна Петля Гліссона, кріплення на стіну, гарантія 1 рік та",
    receiptEu: "деталізований інвойс EUR (0% мита ЄС, HS 9506.91)",
    receiptCa: "деталізований чек",
    receiptUs: "деталізований чек HSA/FSA",
    receiptUa: "офіційний паспорт виробу з голограмою",
    deliveryEu: "Доставка по Європі за 1–2 тижні.",
    deliveryUa: "Доставка по Україні за 3–5 робочих днів або самовивіз (Київ / Одеса).",
    deliveryNa: "Міжнародна доставка кур’єром за ~2 тижні.",
    shippingEu: "Кур’єр по ЄС (1-2 тижні)",
    shippingUa: "Доставка по Україні (3-5 робочих днів)",
    shippingNaDirect: "Міжнародна доставка (~2 тижні)",
    shippingNaExpress: "Експрес-доставка",
    accWarranty: "Оригінальний заводський аксесуар Євмінова з гарантією 1 рік.",
    channelSuffix: "Офіційний каталог товарів (UK)",
  },
  ru: {
    titleSuffix: "Профилактор Евминова — доска для разгрузки спины и позвоночника",
    standardShort: "Стандарт 26 см (до 100 кг)",
    wideShort: "Усиленный 30 см (до 150 кг)",
    standardLabel: "26 см Стандарт",
    wideLabel: "30 см Усиленный широкий",
    productCategory: "Sporting Goods > Exercise & Fitness > Exercise Benches",
    accessoryCategory: "Sporting Goods > Exercise & Fitness > Exercise Bench Accessories",
    productType: "Профилактор Евминова для дома > Разгрузка позвоночника без инверсии",
    accessoryType: "Оригинальные аксессуары Евминова",
    finishesNote: "Доступен в Светлом (натуральная сосна) или Тёмном (орех) цвете. В комплекте бесплатная Петля Глиссона, крепление на стену, гарантия 1 год и",
    receiptEu: "детализированный инвойс EUR (0% пошлины ЕС, HS 9506.91)",
    receiptCa: "детализированный чек",
    receiptUs: "детализированный чек HSA/FSA",
    receiptUa: "официальный паспорт изделия с голограммой",
    deliveryEu: "Доставка по Европе за 1–2 недели.",
    deliveryUa: "Доставка по Украине за 3–5 рабочих дней или самовывоз (Киев / Одесса).",
    deliveryNa: "Международная доставка курьером за ~2 недели.",
    shippingEu: "Курьер по ЕС (1-2 недели)",
    shippingUa: "Доставка по Украине (3-5 рабочих дней)",
    shippingNaDirect: "Международная доставка (~2 недели)",
    shippingNaExpress: "Экспресс-доставка",
    accWarranty: "Оригинальный заводской аксессуар Евминова с гарантией 1 год.",
    channelSuffix: "Официальный каталог товаров (RU)",
  },
};

function escXml(str: string): string {
  return str
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function getTargetCountriesForFeed(lang: Locale): readonly string[] {
  if (IS_UKRAINE) return ["UA"];
  if (IS_CANADA) return ["CA"];
  if (!IS_EUROPE) return ["US"];
  if (lang === "de") return ["DE", "AT", "CH"];
  if (lang === "pl") return ["PL"];
  if (lang === "nl") return ["NL", "BE"];
  if (lang === "fr") return ["FR", "BE", "CH"];
  if (lang === "es") return ["ES"];
  return EU_MERCHANT_COUNTRIES;
}

function buildFeedShippingXml(
  lang: Locale,
  currency: string,
  expressDelta: number,
  includeExpress: boolean
): string {
  const c = FEED_COPY[lang] || FEED_COPY.en;
  const countries = getTargetCountriesForFeed(lang);
  const serviceName = IS_UKRAINE
    ? c.shippingUa
    : IS_EUROPE
      ? c.shippingEu
      : c.shippingNaDirect;

  const baseShipping = countries
    .map(
      (countryCode) => `      <g:shipping>
        <g:country>${countryCode}</g:country>
        <g:service>${escXml(serviceName)}</g:service>
        <g:price>0.00 ${currency}</g:price>
      </g:shipping>`
    )
    .join("\n");

  if (!includeExpress || IS_EUROPE || IS_UKRAINE) return baseShipping;

  const primaryCountry = IS_CANADA ? "CA" : "US";
  return `${baseShipping}
      <g:shipping>
        <g:country>${primaryCountry}</g:country>
        <g:service>${escXml(c.shippingNaExpress)}</g:service>
        <g:price>${expressDelta}.00 ${currency}</g:price>
      </g:shipping>`;
}

export function buildMerchantFeedXml(lang: Locale): string {
  const effectiveLang: Locale = FEED_COPY[lang] ? lang : DEFAULT_SITE_LOCALE;
  const c = FEED_COPY[effectiveLang];
  const origin = SITE_CONFIG.canonicalOrigin;
  const currency = SITE_CONFIG.currency;
  const localePrefix = effectiveLang === DEFAULT_SITE_LOCALE ? "" : `/${effectiveLang}`;

  const boardItemsXml = PRODUCTS.flatMap((p) => {
    const localizedP = getLocalizedProduct(p, effectiveLang);
    const primaryImage = `${origin}${p.image}`;
    const additionalImages = p.galleryImages
      .map((img) => `${origin}${img.url}`)
      .filter((url) => url !== primaryImage)
      .slice(0, 8)
      .map(
        (url) =>
          `      <g:additional_image_link>${escXml(url)}</g:additional_image_link>`
      )
      .join("\n");

    const boardShortName = p.localizedNames[effectiveLang] || p.localizedNames.en;
    const variants = [
      {
        width: "standard" as const,
        skuSuffix: "26CM",
        shortSize: c.standardShort,
        link: `${origin}${localePrefix}/products/${p.slug}/`,
        sizeLabel: c.standardLabel,
      },
      {
        width: "wide" as const,
        skuSuffix: "30CM",
        shortSize: c.wideShort,
        link: `${origin}${localePrefix}/products/${p.slug}/?width=wide`,
        sizeLabel: c.wideLabel,
      },
    ];

    return variants.map((v) => {
      const directPrice = getProductPrice(p, v.width, "direct");
      const expressPrice = getProductPrice(p, v.width, "express");
      const expressDelta = Math.max(0, expressPrice - directPrice);
      const receiptNote = IS_UKRAINE
        ? c.receiptUa
        : IS_EUROPE
          ? c.receiptEu
          : IS_CANADA
            ? c.receiptCa
            : c.receiptUs;
      const deliveryNote = IS_UKRAINE
        ? c.deliveryUa
        : IS_EUROPE
          ? c.deliveryEu
          : c.deliveryNa;
      const customLabel = IS_UKRAINE
        ? `UA-Direct-${effectiveLang.toUpperCase()}`
        : IS_EUROPE
          ? `EU-Direct-0-Duty-${effectiveLang.toUpperCase()}`
          : IS_CANADA
            ? `CA-HSA-${effectiveLang.toUpperCase()}`
            : `US-HSA-FSA-${effectiveLang.toUpperCase()}`;

      return `    <item>
      <g:id>${escXml(`${p.sku}-${v.skuSuffix}`)}</g:id>
      <g:item_group_id>${escXml(p.sku)}</g:item_group_id>
      <g:title>${escXml(`${boardShortName} — ${c.titleSuffix} (${v.shortSize})`)}</g:title>
      <g:description>${escXml(`${localizedP.subtitle} ${localizedP.keyFeature} ${c.finishesNote} ${receiptNote}. ${deliveryNote}`)}</g:description>
      <g:link>${escXml(v.link)}</g:link>
      <g:image_link>${escXml(primaryImage)}</g:image_link>
${additionalImages}
      <g:availability>in_stock</g:availability>
      <g:price>${directPrice}.00 ${currency}</g:price>
      <g:brand>${escXml(SITE_CONFIG.brandName)}</g:brand>
      <g:mpn>${escXml(`${p.sku}-${v.skuSuffix}`)}</g:mpn>
      <g:identifier_exists>no</g:identifier_exists>
      <g:condition>new</g:condition>
      <g:size>${escXml(v.sizeLabel)}</g:size>
      <g:shipping_weight>${v.width === "wide" ? "16 kg" : "14 kg"}</g:shipping_weight>
      <g:custom_label_0>${customLabel}</g:custom_label_0>
      <g:google_product_category>${escXml(c.productCategory)}</g:google_product_category>
      <g:product_type>${escXml(c.productType)}</g:product_type>
      <g:material>${escXml(localizedP.material)}</g:material>
${buildFeedShippingXml(effectiveLang, currency, expressDelta, !IS_EUROPE && !IS_UKRAINE)}
    </item>`;
    });
  });

  const accessoryItemsXml = OFFICIAL_ACCESSORIES.map((acc) => {
    const accUrl = `${origin}${localePrefix}/products/`;
    const accImage = `${origin}${acc.image}`;
    const rawAccName = acc.name[effectiveLang] || acc.name.en;
    const accTitle =
      rawAccName.startsWith("Evminov") || effectiveLang === "uk" || effectiveLang === "ru"
        ? rawAccName
        : `Evminov ${rawAccName}`;
    const accDesc = `${acc.desc[effectiveLang] || acc.desc.en} (${acc.spec[effectiveLang] || acc.spec.en}). ${c.accWarranty}`;

    return `    <item>
      <g:id>${escXml(acc.sku)}</g:id>
      <g:title>${escXml(accTitle)}</g:title>
      <g:description>${escXml(accDesc)}</g:description>
      <g:link>${escXml(accUrl)}</g:link>
      <g:image_link>${escXml(accImage)}</g:image_link>
      <g:availability>in_stock</g:availability>
      <g:price>${acc.priceUsd}.00 ${currency}</g:price>
      <g:brand>${escXml(SITE_CONFIG.brandName)}</g:brand>
      <g:mpn>${escXml(acc.sku)}</g:mpn>
      <g:identifier_exists>no</g:identifier_exists>
      <g:condition>new</g:condition>
      <g:google_product_category>${escXml(c.accessoryCategory)}</g:google_product_category>
      <g:product_type>${escXml(c.accessoryType)}</g:product_type>
${buildFeedShippingXml(effectiveLang, currency, 0, false)}
    </item>`;
  });

  const itemsXml = [...boardItemsXml, ...accessoryItemsXml].join("\n");
  const channelDesc = `${SITE_CONFIG.legalName} — ${c.titleSuffix} (${currency}). ${IS_UKRAINE ? c.deliveryUa : IS_EUROPE ? c.deliveryEu : c.deliveryNa}`;

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
  <channel>
    <title>${escXml(`${SITE_CONFIG.legalName} — ${c.channelSuffix}`)}</title>
    <link>${origin}${localePrefix}/</link>
    <description>${escXml(channelDesc)}</description>
${itemsXml}
  </channel>
</rss>`;
}
