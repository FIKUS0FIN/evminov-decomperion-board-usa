import type { Metadata } from "next";
import { DEFAULT_SITE_LOCALE, IS_UKRAINE } from "@/lib/region-config";
import { buildPageMetadata } from "@/lib/page-metadata";
import { ConditionsHubView } from "@/components/pages/HubViews";

export const metadata: Metadata = buildPageMetadata({
  path: "/conditions/",
  lang: DEFAULT_SITE_LOCALE,
  title: IS_UKRAINE
    ? "Програми занять на Профілакторі Євмінова за показаннями"
    : "Targeted Spine Wellness Programs by Goal",
  description: IS_UKRAINE
    ? "Низькокутові комплекси розвантаження та зміцнення спини при грижі L4–S1, ішіасі, протрузіях, болю в шиї та для відновлення спортсменів."
    : "Explore low-angle Evminov decompression routines for L4-S1 disc comfort, sciatica relief, heavy lifter recovery, tech-neck, and family posture.",
});

export default function ConditionsPage() {
  return <ConditionsHubView lang={DEFAULT_SITE_LOCALE} />;
}
