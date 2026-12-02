import type { Metadata } from "next";
import { DEFAULT_SITE_LOCALE, IS_UKRAINE } from "@/lib/region-config";
import { buildPageMetadata } from "@/lib/page-metadata";
import { ShippingHubView } from "@/components/pages/HubViews";

export const metadata: Metadata = buildPageMetadata({
  path: "/shipping/",
  lang: DEFAULT_SITE_LOCALE,
  title: IS_UKRAINE
    ? "Доставка Профілактора Євмінова по Україні (3–5 робочих днів)"
    : "US 50-State & Global Shipping Directory",
  description: IS_UKRAINE
    ? "Терміни та умови доставки цільного (від 9 550 ₴) і розбірних Профілакторів Євмінова по Києву, Одесі, Львову, Дніпру, Харкову та всіх областях України за 3–5 робочих днів."
    : "Check insured UPS/FedEx transit times from Glendale, California to all 50 US states, plus Canada, European Union, and Ukraine delivery timelines.",
});

export default function ShippingPage() {
  return <ShippingHubView lang={DEFAULT_SITE_LOCALE} />;
}
