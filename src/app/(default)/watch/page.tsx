import type { Metadata } from "next";
import { getVideoWatchUi } from "@/data/videos";
import { DEFAULT_SITE_LOCALE } from "@/lib/region-config";
import { buildPageMetadata } from "@/lib/page-metadata";
import { VideosHubPage } from "@/components/pages/VideosHubPage";

const ui = getVideoWatchUi(DEFAULT_SITE_LOCALE);

export const metadata: Metadata = buildPageMetadata({
  path: "/watch/",
  lang: DEFAULT_SITE_LOCALE,
  title: ui.hubMetaTitle,
  description: ui.hubMetaDescription,
});

export default function WatchHubPage() {
  return <VideosHubPage lang={DEFAULT_SITE_LOCALE} />;
}

