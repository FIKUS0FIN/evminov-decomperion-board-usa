import type { Metadata } from "next";
import { DEFAULT_SITE_LOCALE, IS_UKRAINE } from "@/lib/region-config";
import { buildPageMetadata } from "@/lib/page-metadata";
import { LegalPageView } from "@/components/pages/HubViews";

export const metadata: Metadata = buildPageMetadata({
  path: "/terms/",
  lang: DEFAULT_SITE_LOCALE,
  title: IS_UKRAINE
    ? "Умови використання та 1 рік гарантії на Профілактор"
    : "Terms of Service & 1-Year Frame Warranty",
  description: IS_UKRAINE
    ? "Умови замовлення, прозора вартість у гривнях (UAH), гарантія 12 місяців на каркас та захист патентних прав Євмінова."
    : "Evminov Spine Systems ordering terms, pricing clarity, 1-year timber frame warranty, and patent rights.",
});

export default function TermsPage() {
  return <LegalPageView type="terms" />;
}
