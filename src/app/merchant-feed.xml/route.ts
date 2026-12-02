import {
  getProductPrice,
  OFFICIAL_ACCESSORIES,
  PRODUCTS,
} from "@/data/products";
import { IS_CANADA, IS_EUROPE, IS_UKRAINE } from "@/lib/region-config";
import { SITE_CONFIG } from "@/lib/site-config";

export const dynamic = "force-static";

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
] as const;

function escXml(str: string): string {
  return str
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function buildFeedShippingXml(
  currency: string,
  expressDelta: number,
  includeExpress: boolean
): string {
  if (IS_UKRAINE) {
    return `      <g:shipping>
        <g:country>UA</g:country>
        <g:service>Nova Poshta Ukraine Courier (1-3 Business Days)</g:service>
        <g:price>0.00 ${currency}</g:price>
      </g:shipping>`;
  }
  if (IS_EUROPE) {
    return EU_MERCHANT_COUNTRIES.map(
      (countryCode) => `      <g:shipping>
        <g:country>${countryCode}</g:country>
        <g:service>EU Direct Workshop Courier (5-12 Business Days)</g:service>
        <g:price>0.00 ${currency}</g:price>
      </g:shipping>`
    ).join("\n");
  }
  const primaryCountry = IS_CANADA ? "CA" : "US";
  const directBlock = `      <g:shipping>
        <g:country>${primaryCountry}</g:country>
        <g:service>Direct International Courier Delivery (~2 Weeks)</g:service>
        <g:price>0.00 ${currency}</g:price>
      </g:shipping>`;
  if (!includeExpress) return directBlock;
  return `${directBlock}
      <g:shipping>
        <g:country>${primaryCountry}</g:country>
        <g:service>Priority Express Fulfillment</g:service>
        <g:price>${expressDelta}.00 ${currency}</g:price>
      </g:shipping>`;
}

/**
 * Static Google Merchant Center, Bing Shopping, Pinterest & Meta Catalog XML Feed.
 * Dynamically emits USD (evminovusa.com), CAD (evminovcanada.com), EUR (evminov.shop), or UAH (evminovsboard.kyiv.ua),
 * including both Standard 26 cm & Reinforced Wide 30 cm board variants plus all 6 official accessories.
 */
export async function GET(): Promise<Response> {
  const origin = SITE_CONFIG.canonicalOrigin;
  const currency = SITE_CONFIG.currency;
  const defaultPathPrefix = IS_UKRAINE ? "" : "";

  const boardItemsXml = PRODUCTS.flatMap((p) => {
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

    const boardShortName = IS_UKRAINE ? p.localizedNames.uk : p.localizedNames.en;
    const variants = [
      {
        width: "standard" as const,
        skuSuffix: "26CM",
        shortSize:
          IS_EUROPE || IS_UKRAINE
            ? "Standard 26 cm, 100 kg"
            : "Standard 26 cm, 220 lbs",
        link: `${origin}${defaultPathPrefix}/products/${p.slug}/`,
        sizeLabel: "26 cm Standard",
      },
      {
        width: "wide" as const,
        skuSuffix: "30CM",
        shortSize:
          IS_EUROPE || IS_UKRAINE ? "Wide 30 cm, 150 kg" : "Wide 30 cm, 330 lbs",
        link: `${origin}${defaultPathPrefix}/products/${p.slug}/?width=wide`,
        sizeLabel: "30 cm Reinforced Wide",
      },
    ];

    return variants.map((v) => {
      const directPrice = getProductPrice(p, v.width, "direct");
      const expressPrice = getProductPrice(p, v.width, "express");
      const expressDelta = Math.max(0, expressPrice - directPrice);
      const receiptNote = IS_UKRAINE
        ? "official factory passport, Glisson Cervical Loop, and 1-year warranty"
        : IS_EUROPE
        ? "itemized EUR invoice & 0% EU customs duty (HS 9506.91)"
        : IS_CANADA
        ? "itemized Extended Health / HSA receipt"
        : "itemized HSA/FSA receipt";
      const deliveryNote = IS_UKRAINE
        ? "1-3 business days Nova Poshta delivery across Ukraine."
        : IS_EUROPE
        ? "5-12 business days tracked EU Direct delivery."
        : "~2-week tracked international delivery.";
      const customLabel = IS_UKRAINE
        ? "UA-Direct-Factory-Warranty"
        : IS_EUROPE
        ? "EU-Direct-0-Duty-HS950691"
        : IS_CANADA
        ? "Extended-Health-HSA-Canada"
        : "HSA-FSA-Eligible-With-LMN";

      return `    <item>
      <g:id>${escXml(`${p.sku}-${v.skuSuffix}`)}</g:id>
      <g:item_group_id>${escXml(p.sku)}</g:item_group_id>
      <g:title>${escXml(`${boardShortName} — Spinal Decompression Board & Wooden Back Stretcher (${v.shortSize})`)}</g:title>
      <g:description>${escXml(`${p.subtitle} ${p.keyFeature} Available in Light (Natural Warm Amber Alder) or Dark (Dark Walnut Pine). Includes free Glisson Cervical Loop, wall mounting kit, 1-Year Warranty, and ${receiptNote}. ${deliveryNote}`)}</g:description>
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
      <g:google_product_category>Sporting Goods &gt; Exercise &amp; Fitness &gt; Exercise Benches</g:google_product_category>
      <g:product_type>Home Spinal Decompression Board &amp; Inclined Back Stretcher &gt; Inversion Table Alternative</g:product_type>
      <g:material>${escXml(p.material)}</g:material>
${buildFeedShippingXml(currency, expressDelta, !IS_EUROPE && !IS_UKRAINE)}
    </item>`;
    });
  });

  const accessoryItemsXml = OFFICIAL_ACCESSORIES.map((acc) => {
    const accUrl = `${origin}/products/`;
    const accImage = `${origin}${acc.image}`;
    const rawAccName = IS_UKRAINE ? acc.name.uk : acc.name.en;
    const accTitle =
      rawAccName.startsWith("Evminov") || IS_UKRAINE
        ? rawAccName
        : `Evminov ${rawAccName}`;
    const accDesc = IS_UKRAINE
      ? `${acc.desc.uk} (${acc.spec.uk}). Оригінальний аксесуар Evminov із гарантією 1 рік.`
      : `${acc.desc.en} (${acc.spec.en}). Official Evminov factory accessory compatible with US, Canada & Europe folding boards. 1-Year Manufacturer Warranty.`;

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
      <g:google_product_category>Sporting Goods &gt; Exercise &amp; Fitness &gt; Exercise Bench Accessories</g:google_product_category>
      <g:product_type>Evminov Board Official Accessories</g:product_type>
${buildFeedShippingXml(currency, 0, false)}
    </item>`;
  });

  const itemsXml = [...boardItemsXml, ...accessoryItemsXml].join("\n");
  const channelDesc = IS_UKRAINE
    ? "Офіційні розбірні 3- та 2-секційні Профілактори Євмінова (26 см Стандарт і 30 см Посилений) та 6 заводських аксесуарів із доставкою Новою Поштою по Україні за 1–3 дні і гарантією 1 рік."
    : IS_EUROPE
    ? "Official demountable 3-piece and 2-piece Evminov Spine Decompression Boards (26 cm Standard &amp; 30 cm Reinforced Wide) and 6 factory accessories delivered across Europe &amp; UK in 5-12 business days with 0% EU customs duty and a 1-Year Warranty."
    : "Official demountable 3-piece and 2-piece Evminov Spine Decompression Boards (26 cm Standard &amp; 30 cm Reinforced Wide) and 6 factory accessories delivered across the USA and Canada in ~2 weeks with a 1-Year Warranty.";

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
  <channel>
    <title>${escXml(SITE_CONFIG.legalName)} — Official Product Catalog Feed</title>
    <link>${origin}/</link>
    <description>${channelDesc}</description>
${itemsXml}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
