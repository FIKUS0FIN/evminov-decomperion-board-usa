import type { Metadata } from "next";
import { DEFAULT_SITE_LOCALE, IS_UKRAINE } from "@/lib/region-config";
import { buildPageMetadata } from "@/lib/page-metadata";
import { LegalPageView } from "@/components/pages/HubViews";

export const metadata: Metadata = buildPageMetadata({
  path: "/wellness-disclaimer/",
  lang: DEFAULT_SITE_LOCALE,
  title: IS_UKRAINE
    ? "Застереження щодо занять та оздоровче призначення"
    : "General Wellness Equipment & Safety Disclaimer",
  description: IS_UKRAINE
    ? "Протипоказання, правила безпечного низькокутового розвантаження спини (8°–35°) і рекомендації щодо консультації з лікарем."
    : "HTS 9506.91.0030 general wellness classification, HSA/FSA LMN guidance, and spine exercise contraindications.",
});

export default function WellnessDisclaimerPage() {
  return <LegalPageView type="wellness-disclaimer" />;
}
