import type { Metadata } from "next";
import { DEFAULT_SITE_LOCALE, IS_UKRAINE } from "@/lib/region-config";
import { buildPageMetadata } from "@/lib/page-metadata";
import { CompareHubView } from "@/components/pages/HubViews";

export const metadata: Metadata = buildPageMetadata({
  path: "/compare/",
  lang: DEFAULT_SITE_LOCALE,
  title: IS_UKRAINE
    ? "Дошка Євмінова vs Інверсійний стіл, Teeter та клініки"
    : "Evminov Board vs. Inversion Tables, Teeter & Clinics",
  description: IS_UKRAINE
    ? "Порівняння біомеханіки, безпеки для тиску й суглобів, габаритів та вартості Профілактора Євмінова з інверсійними столами та сеансами клінічної тракції."
    : "Side-by-side biomechanical, safety, space, and cost comparisons between the Evminov inclined spine board and inversion tables, foam stretchers, or clinic visits.",
});

export default function ComparePage() {
  return <CompareHubView lang={DEFAULT_SITE_LOCALE} />;
}
