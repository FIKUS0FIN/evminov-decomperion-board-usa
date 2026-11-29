import type { Metadata } from "next";
import { getDictionary } from "@/i18n/dictionaries";
import { buildPageMetadata } from "@/lib/page-metadata";
import { ProductsHubView } from "@/components/pages/HubViews";

const sections = getDictionary("en").sections;

export const metadata: Metadata = buildPageMetadata({
  path: "/products/",
  lang: "en",
  title: sections.catalogTitle,
  description: sections.catalogSubtitle,
});

export default function ProductsPage() {
  return <ProductsHubView lang="en" />;
}
