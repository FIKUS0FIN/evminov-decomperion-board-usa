import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/page-metadata";
import { DEFAULT_SITE_LOCALE, IS_CANADA, IS_EUROPE, IS_UKRAINE } from "@/lib/region-config";
import { PatientPortalDashboard } from "@/components/sections/PatientPortalDashboard";

export const metadata: Metadata = buildPageMetadata({
  path: "/portal/",
  lang: DEFAULT_SITE_LOCALE,
  title: IS_UKRAINE
    ? "Кабінет клієнта Україна — Замовлення, Таймер і Гарантія"
    : IS_EUROPE
    ? "Customer & Patient Portal — Orders, Timer, EUR Invoice & Warranty"
    : IS_CANADA
    ? "Customer & Patient Portal — Orders, Timer, CRA/Extended Health & Warranty"
    : "Customer & Patient Portal — Orders, Timer, HSA/FSA & Warranty",
  description: IS_UKRAINE
    ? "Особистий кабінет Evminov Україна: відстеження доставки Новою Поштою, прив’язка замовлення EV-..., таймер занять та гарантія 1 рік."
    : IS_EUROPE
    ? "Access the Evminov Europe Customer & Patient Portal: live EU order tracking, EV-... linking, session timer, itemized EUR invoice (HS 9506.91), and 1-year warranty."
    : IS_CANADA
    ? "Access the Evminov Canada Customer & Patient Portal: live order tracking, link EV-... order references, session timer, CAD Extended Health / CRA Line 33099 receipt kit, and 1-year warranty."
    : "Access the Evminov Spine Systems Customer & Patient Portal: live order tracking, link EV-... order references, session timer, printable HSA/FSA LMN kit, and 1-year warranty.",
  noIndex: true,
});

export default function PatientPortalPage() {
  return <PatientPortalDashboard lang={DEFAULT_SITE_LOCALE} />;
}
