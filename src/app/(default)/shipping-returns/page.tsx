import type { Metadata } from "next";
import { DEFAULT_SITE_LOCALE, IS_UKRAINE } from "@/lib/region-config";
import { buildPageMetadata } from "@/lib/page-metadata";
import { LegalPageView } from "@/components/pages/HubViews";

export const metadata: Metadata = buildPageMetadata({
  path: "/shipping-returns/",
  lang: DEFAULT_SITE_LOCALE,
  title: IS_UKRAINE
    ? "Доставка, повернення та 60 днів домашнього тесту"
    : "Shipping Policy & 60-Day Risk-Free Home Trial",
  description: IS_UKRAINE
    ? "Умови доставки Новою Поштою по Україні за 1–3 дні, самовивіз у Києві та Одесі й процедура повернення протягом 60 днів."
    : "Glendale CA 1-4 day express shipping across all 50 US states, global workshop delivery, and 60-day home trial return procedure.",
});

export default function ShippingReturnsPage() {
  return <LegalPageView type="shipping-returns" />;
}
