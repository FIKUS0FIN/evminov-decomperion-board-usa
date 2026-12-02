import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Locale } from "@/i18n/types";
import { ACTIVE_NON_DEFAULT_LOCALES } from "@/lib/region-config";
import { getAllProductSlugs, getProductBySlug } from "@/data/products";
import { getLocalizedProduct } from "@/i18n/locales/catalog";
import { IS_CANADA } from "@/lib/region-config";
import { buildPageMetadata } from "@/lib/page-metadata";
import { ProductDetailView } from "@/components/pages/ProductDetailView";

export const dynamicParams = false;

export function generateStaticParams() {
  return ACTIVE_NON_DEFAULT_LOCALES.flatMap((lang) =>
    getAllProductSlugs().map((slug) => ({ lang, slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: Locale; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};
  const lp = getLocalizedProduct(product, lang);
  return buildPageMetadata({
    path: `/products/${product.slug}/`,
    lang,
    title: `${lp.name} — $${product.directPriceUsd}${IS_CANADA ? " CAD" : ""}`,
    description: lp.subtitle,
    image: product.image,
    productPriceUsd: product.directPriceUsd,
  });
}

export default async function LocalizedProductDetailPage({
  params,
}: {
  params: Promise<{ lang: Locale; slug: string }>;
}) {
  const { lang, slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();
  return <ProductDetailView product={product} lang={lang} />;
}
