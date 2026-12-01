import type { Metadata } from "next";
import { getVideoWatchUi } from "@/data/videos";
import { buildPageMetadata } from "@/lib/page-metadata";
import { VideosHubPage } from "@/components/pages/VideosHubPage";

const ui = getVideoWatchUi("en");

export const metadata: Metadata = buildPageMetadata({
  path: "/watch/",
  lang: "en",
  title: ui.hubMetaTitle,
  description: ui.hubMetaDescription,
});

export default function WatchHubPage() {
  return <VideosHubPage lang="en" />;
}

