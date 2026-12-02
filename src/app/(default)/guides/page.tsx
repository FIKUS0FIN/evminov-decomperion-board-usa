import type { Metadata } from "next";
import { DEFAULT_SITE_LOCALE, IS_UKRAINE } from "@/lib/region-config";
import { buildPageMetadata } from "@/lib/page-metadata";
import { GuidesHubView } from "@/components/pages/HubViews";

export const metadata: Metadata = buildPageMetadata({
  path: "/guides/",
  lang: DEFAULT_SITE_LOCALE,
  title: IS_UKRAINE
    ? "Статті та клінічні гайди з методики Євмінова"
    : "Spine Decompression & Biomechanics Guides",
  description: IS_UKRAINE
    ? "Докладні інструкції щодо безпеки розвантаження при грижі L4–L5, ішіасі, вибору розбірного Профілактора Євмінова та кріплення вдома."
    : "Evidence-informed guides on inversion table safety, lumbar disc biomechanics, athletic barbell recovery, 16-inch US stud wall mounting, and HSA/FSA.",
});

export default function GuidesPage() {
  return <GuidesHubView lang={DEFAULT_SITE_LOCALE} />;
}
