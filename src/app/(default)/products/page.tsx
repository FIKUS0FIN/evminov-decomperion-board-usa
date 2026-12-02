import type { Metadata } from "next";
import { getDictionary } from "@/i18n/dictionaries";
import { DEFAULT_SITE_LOCALE } from "@/lib/region-config";
import { buildPageMetadata } from "@/lib/page-metadata";
import { ProductsHubView } from "@/components/pages/HubViews";

const sections = getDictionary(DEFAULT_SITE_LOCALE).sections;

export const metadata: Metadata = buildPageMetadata({
  path: "/products/",
  lang: DEFAULT_SITE_LOCALE,
  title: sections.catalogTitle,
  description: sections.catalogSubtitle,
});

export default function ProductsPage() {
  return <ProductsHubView lang={DEFAULT_SITE_LOCALE} />;
}
