import type { Metadata } from "next";
import { Locale, NON_DEFAULT_LOCALES } from "@/i18n/types";
import { getVideoWatchUi } from "@/data/videos";
import { buildPageMetadata } from "@/lib/page-metadata";
import { VideosHubPage } from "@/components/pages/VideosHubPage";

export const dynamicParams = false;

export function generateStaticParams() {
  return NON_DEFAULT_LOCALES.map((lang) => ({ lang }));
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

