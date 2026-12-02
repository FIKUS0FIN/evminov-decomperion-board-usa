import type { Metadata } from "next";
import { Locale } from "@/i18n/types";
import { ACTIVE_NON_DEFAULT_LOCALES } from "@/lib/region-config";
import { getVideoWatchUi } from "@/data/videos";
import { buildPageMetadata } from "@/lib/page-metadata";
import { VideosHubPage } from "@/components/pages/VideosHubPage";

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
  const ui = getVideoWatchUi(lang);
  return buildPageMetadata({
    path: "/watch/",
    lang,
    title: ui.hubMetaTitle,
    description: ui.hubMetaDescription,
  });
}

export default async function LocalizedWatchHubPage({
  params,
}: {
  params: Promise<{ lang: Locale }>;
}) {
  const { lang } = await params;
  return <VideosHubPage lang={lang} />;
}

