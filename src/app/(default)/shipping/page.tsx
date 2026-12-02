import type { Metadata } from "next";
import { DEFAULT_SITE_LOCALE, IS_UKRAINE } from "@/lib/region-config";
import { buildPageMetadata } from "@/lib/page-metadata";
import { ShippingHubView } from "@/components/pages/HubViews";

export const metadata: Metadata = buildPageMetadata({
  path: "/shipping/",
  lang: DEFAULT_SITE_LOCALE,
  title: IS_UKRAINE
    ? "Доставка Профілактора Євмінова по Україні (Нова Пошта 1–3 дні)"
    : "US 50-State & Global Shipping Directory",
  description: IS_UKRAINE
    ? "Терміни та умови доставки розбірного Профілактора Євмінова Новою Поштою по Києву, Одесі, Львову, Дніпру, Харкову та всіх областях України."
    : "Check insured UPS/FedEx transit times from Glendale, California to all 50 US states, plus Canada, European Union, and Ukraine delivery timelines.",
});

export default function ShippingPage() {
  return <ShippingHubView lang={DEFAULT_SITE_LOCALE} />;
}
