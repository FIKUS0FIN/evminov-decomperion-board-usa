import type { Metadata } from "next";
import { DEFAULT_SITE_LOCALE, IS_UKRAINE } from "@/lib/region-config";
import { buildPageMetadata } from "@/lib/page-metadata";
import { LegalPageView } from "@/components/pages/HubViews";

export const metadata: Metadata = buildPageMetadata({
  path: "/privacy/",
  lang: DEFAULT_SITE_LOCALE,
  title: IS_UKRAINE ? "Політика конфіденційності та захисту даних" : "Privacy Policy (CCPA & GDPR)",
  description: IS_UKRAINE
    ? "Як Evminov Spine Systems Україна захищає персональні дані замовлень і обробляє аналітику."
    : "How Evminov Spine Systems protects customer data, handles cookies honestly under Consent Mode v2, and respects CCPA/GDPR rights.",
});

export default function PrivacyPage() {
  return <LegalPageView type="privacy" />;
}
