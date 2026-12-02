import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllProductSlugs, getProductBySlug } from "@/data/products";
import { getLocalizedProduct } from "@/i18n/locales/catalog";
import { DEFAULT_SITE_LOCALE } from "@/lib/region-config";
import { formatUSD } from "@/lib/physics";
import { buildPageMetadata } from "@/lib/page-metadata";
import { ProductDetailView } from "@/components/pages/ProductDetailView";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllProductSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};
  const lp = getLocalizedProduct(product, DEFAULT_SITE_LOCALE);
  return buildPageMetadata({
    path: `/products/${product.slug}/`,
    lang: DEFAULT_SITE_LOCALE,
    title: `${lp.name} — ${formatUSD(product.directPriceUsd, DEFAULT_SITE_LOCALE)}`,
    description: lp.subtitle,
    image: product.image,
    productPriceUsd: product.directPriceUsd,
  });
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();
  return <ProductDetailView product={product} lang={DEFAULT_SITE_LOCALE} />;
}
