import type { Metadata } from "next";
import { Locale } from "@/i18n/types";
import { ACTIVE_NON_DEFAULT_LOCALES } from "@/lib/region-config";
import { getDictionary } from "@/i18n/dictionaries";
import { buildPageMetadata } from "@/lib/page-metadata";
import { WelcomePageView } from "@/components/pages/HubViews";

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
  const f = getDictionary(lang).footer;
  return buildPageMetadata({
    path: "/welcome/",
    lang,
    title: f.welcomeQr,
    description: "Evminov Spine Systems 16-inch US wood stud mounting video and verified owner feedback hub.",
    noIndex: true,
  });
}

export default async function LocalizedWelcomePage({
  params,
}: {
  params: Promise<{ lang: Locale }>;
}) {
  const { lang } = await params;
  return <WelcomePageView lang={lang} />;
}
