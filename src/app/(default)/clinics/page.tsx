import type { Metadata } from "next";
import { DEFAULT_SITE_LOCALE } from "@/lib/region-config";
import { buildPageMetadata } from "@/lib/page-metadata";
import { CLINICS_B2B_COPY } from "@/i18n/locales/clinics";
import { ClinicsB2bPage } from "@/components/pages/ClinicsB2bPage";

export const metadata: Metadata = buildPageMetadata({
  path: "/clinics/",
  lang: DEFAULT_SITE_LOCALE,
  title: CLINICS_B2B_COPY[DEFAULT_SITE_LOCALE].metaTitle,
  description: CLINICS_B2B_COPY[DEFAULT_SITE_LOCALE].metaDescription,
  image: "/images/authentic/clinic-rehab-center-1.jpg",
});

export default function ClinicsPage() {
  return <ClinicsB2bPage lang={DEFAULT_SITE_LOCALE} />;
}
