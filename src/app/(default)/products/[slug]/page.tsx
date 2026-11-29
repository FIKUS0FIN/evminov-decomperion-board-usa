import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllProductSlugs, getProductBySlug } from "@/data/products";
import { getLocalizedProduct } from "@/i18n/locales/catalog";
import { IS_CANADA } from "@/lib/region-config";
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
  const lp = getLocalizedProduct(product, "en");
  return buildPageMetadata({
    path: `/products/${product.slug}/`,
    lang: "en",
    title: `${lp.name} — $${product.directPriceUsd}${IS_CANADA ? " CAD" : ""}`,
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
  return <ProductDetailView product={product} lang="en" />;
}
