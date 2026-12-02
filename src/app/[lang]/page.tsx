import { notFound } from "next/navigation";
import { Locale } from "@/i18n/types";
import {
  ACTIVE_NON_DEFAULT_LOCALES,
  EU_WAVE1_LOCALES,
  IS_EUROPE,
  isEuWave1Locale,
} from "@/lib/region-config";
import { HomePageContent } from "@/components/sections/HomePageContent";
import { EuWave1Storefront } from "@/components/pages/EuWave1Storefront";

export const dynamicParams = false;

export function generateStaticParams() {
  const langs: string[] = [
    ...ACTIVE_NON_DEFAULT_LOCALES,
    ...(IS_EUROPE ? EU_WAVE1_LOCALES : []),
  ];
  return langs.map((lang) => ({ lang }));
}

export default async function LocalizedHomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (IS_EUROPE && isEuWave1Locale(lang)) {
    return <EuWave1Storefront lang={lang} />;
  }
  if (!(ACTIVE_NON_DEFAULT_LOCALES as readonly string[]).includes(lang)) {
    notFound();
  }
  return <HomePageContent lang={lang as Locale} />;
}
