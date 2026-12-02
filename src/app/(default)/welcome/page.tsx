import type { Metadata } from "next";
import { DEFAULT_SITE_LOCALE, IS_UKRAINE } from "@/lib/region-config";
import { buildPageMetadata } from "@/lib/page-metadata";
import { WelcomePageView } from "@/components/pages/HubViews";

export const metadata: Metadata = buildPageMetadata({
  path: "/welcome/",
  lang: DEFAULT_SITE_LOCALE,
  title: IS_UKRAINE
    ? "Інструкція зі встановлення, відео та стартовий комплекс"
    : "Owner Setup Guide, Mounting Video & Review Hub",
  description: IS_UKRAINE
    ? "Відеоінструкція з монтажу Профілактора Євмінова на стіну або стійку-драбинку та базові вправи першого тижня."
    : "Watch the official 16-inch US wood stud mounting video and starter exercise guide for your Evminov Spine Decompression Board.",
  noIndex: true,
});

export default function WelcomePage() {
  return <WelcomePageView />;
}
