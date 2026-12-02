import type { Metadata } from "next";
import { DEFAULT_SITE_LOCALE, IS_UKRAINE } from "@/lib/region-config";
import { buildPageMetadata } from "@/lib/page-metadata";
import { CentersHeritageView } from "@/components/pages/HubViews";

export const metadata: Metadata = buildPageMetadata({
  path: "/centers/",
  lang: DEFAULT_SITE_LOCALE,
  title: IS_UKRAINE
    ? "Методика Євмінова з 1996 року, патенти та 4 філії в Одесі"
    : "Evminov Heritage Since 1996, Patents & Global Centers",
  description: IS_UKRAINE
    ? "Історія В’ячеслава Євмінова, патенти (UA 27976, US 6,869,387 B2, EP 1 038 512 B1), виробництво в Україні та клінічні центри в Києві й Одесі."
    : "Discover Vyacheslav Evminov's story, international patents (US 6,869,387 B2, EP 1 038 512 B1), Glendale CA operations hub, and historic Kyiv center.",
});

export default function CentersPage() {
  return <CentersHeritageView lang={DEFAULT_SITE_LOCALE} />;
}
