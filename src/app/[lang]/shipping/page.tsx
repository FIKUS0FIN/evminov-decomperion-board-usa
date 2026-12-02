import type { Metadata } from "next";
import { Locale } from "@/i18n/types";
import { ACTIVE_NON_DEFAULT_LOCALES } from "@/lib/region-config";
import { getDictionary } from "@/i18n/dictionaries";
import { buildPageMetadata } from "@/lib/page-metadata";
import { ShippingHubView } from "@/components/pages/HubViews";

export const dynamicParams = false;
export function generateStaticParams() {
  return ACTIVE_NON_DEFAULT_LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: Locale }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const s = getDictionary(lang).sections;
  return buildPageMetadata({
    path: "/shipping/",
    lang,
    title: s.shippingTitle,
    description: s.shippingSubtitle,
  });
}

export default async function LocalizedShippingPage({
  params,
}: {
  params: Promise<{ lang: Locale }>;
}) {
  const { lang } = await params;
  return <ShippingHubView lang={lang} />;
}
