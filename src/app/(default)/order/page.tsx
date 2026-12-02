import type { Metadata } from "next";
import { DEFAULT_SITE_LOCALE, IS_UKRAINE } from "@/lib/region-config";
import { buildPageMetadata } from "@/lib/page-metadata";
import { OrderPageView } from "@/components/pages/HubViews";

export const metadata: Metadata = buildPageMetadata({
  path: "/order/",
  lang: DEFAULT_SITE_LOCALE,
  title: IS_UKRAINE
    ? "Замовити Профілактор Євмінова напряму з виробництва"
    : "Configure & Reserve Your Evminov Spine Board",
  description: IS_UKRAINE
    ? "Оберіть розбірну 3- або 2-секційну дошку Євмінова, ширину 26/30 см, колір дерева та доставку Новою Поштою по Україні. Петля Гліссона у подарунок."
    : "Choose your Evminov board model, wood finish, and Glendale CA express or direct delivery. Includes Glisson loop, 60-day trial, and HSA/FSA invoice.",
  noIndex: true,
});

export default function OrderPage() {
  return <OrderPageView lang={DEFAULT_SITE_LOCALE} />;
}
