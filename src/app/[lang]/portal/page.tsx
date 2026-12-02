import type { Metadata } from "next";
import { Locale } from "@/i18n/types";
import { ACTIVE_NON_DEFAULT_LOCALES, IS_CANADA, IS_EUROPE, IS_UKRAINE } from "@/lib/region-config";
import { buildPageMetadata } from "@/lib/page-metadata";
import { PatientPortalDashboard } from "@/components/sections/PatientPortalDashboard";

export const dynamicParams = false;
export function generateStaticParams() {
  return ACTIVE_NON_DEFAULT_LOCALES.map((lang) => ({ lang }));
}

const PORTAL_META: Record<Locale, { title: string; description: string }> = {
  en: {
    title: IS_EUROPE
      ? "Customer & Patient Portal — Orders, Timer, EUR Invoice & Warranty"
      : IS_CANADA
      ? "Customer & Patient Portal — Orders, Timer, CRA/Extended Health & Warranty"
      : "Customer & Patient Portal — Orders, Timer, HSA/FSA & Warranty",
    description: IS_EUROPE
      ? "Evminov Europe Customer & Patient Portal with live EU order tracking, EV-... linking, session timer, itemized EUR invoice (HS 9506.91), and 1-year warranty."
      : IS_CANADA
      ? "Evminov Canada Customer & Patient Portal with live order tracking, EV-... linking, session timer, CAD Extended Health / CRA Line 33099 kit, and 1-year warranty."
      : "Evminov Customer & Patient Portal with live order tracking, EV-... linking, session timer, 16-inch stud mounting guide, printable HSA/FSA LMN kit, and 1-year warranty.",
  },
  es: {
    title: IS_EUROPE
      ? "Portal de Cliente Europa — Pedidos, Temporizador y Factura EUR"
      : IS_CANADA
      ? "Portal de Cliente y Paciente Canadá — Pedidos, Temporizador y CRA"
      : "Portal de Cliente y Paciente — Pedidos, Temporizador y HSA/FSA",
    description: IS_EUROPE
      ? "Portal de Cliente Evminov Europa: seguimiento UE, temporizador guiado, factura en EUR (HS 9506.91) y garantía de 1 año."
      : IS_CANADA
      ? "Portal de Cliente Evminov Canadá: seguimiento de pedidos, enlace por código EV-..., temporizador guiado, recibos Extended Health / CRA y garantía de 1 año."
      : "Portal de Cliente Evminov: seguimiento de pedidos en vivo, temporizador guiado, guía de montaje, kit HSA/FSA imprimible y garantía de 1 año.",
  },
  fr: {
    title: IS_EUROPE
      ? "Portail Client Europe — Commandes, Minuteur & Facture EUR"
      : IS_CANADA
      ? "Portail Client & Patient Canada — Commandes, Minuteur & ARC"
      : "Portail Client & Patient — Commandes, Minuteur & HSA/FSA",
    description: IS_EUROPE
      ? "Portail Client Evminov Europe : suivi de commande UE, minuteur de séance, facture détaillée en EUR (SH 9506.91) et garantie 1 an."
      : IS_CANADA
      ? "Portail Client Evminov Canada : suivi de commande en direct, liaison EV-..., minuteur de séance, dossier Assurance Collective / ARC Ligne 33099 et garantie 1 an."
      : "Portail Client Evminov : suivi de commande en direct, minuteur de séance, guide de fixation murale, dossier HSA/FSA imprimable et garantie 1 an.",
  },
  de: {
    title: IS_EUROPE
      ? "Kundenportal Europa — Bestellungen, Timer & EUR-Rechnung"
      : IS_CANADA
      ? "Kunden- & Patientenportal Kanada — Bestellungen, Timer & CRA"
      : "Kunden- & Patientenportal — Bestellungen, Timer & HSA/FSA-Kit",
    description: IS_EUROPE
      ? "Evminov Europa Kundenportal: EU-Bestellstatus, EV-... Verknüpfung, Trainingstimer, EUR-Rechnung (HS 9506.91) und 1 Jahr Garantie."
      : IS_CANADA
      ? "Evminov Kanada Kundenportal: Live-Bestellstatus, EV-... Verknüpfung, Trainingstimer, Extended Health / CRA Unterlagen und 1-Jahres-Garantie."
      : "Evminov Kundenportal: Live-Bestellstatus, Trainingstimer, Wandmontage-Anleitung, HSA/FSA-Unterlagen und 1-Jahres-Garantie.",
  },
  pl: {
    title: IS_EUROPE
      ? "Portal Klienta Europa — Zamówienia, Timer i Faktura EUR"
      : IS_CANADA
      ? "Portal Klienta i Pacjenta Kanada — Zamówienia, Timer i CRA"
      : "Portal Klienta i Pacjenta — Zamówienia, Timer i Gwarancja",
    description: IS_EUROPE
      ? "Portal Klienta Evminov Europa: status dostawy w Polsce i UE, powiązanie EV-..., timer ćwiczeń, faktura EUR (HS 9506.91) i 1 rok gwarancji."
      : IS_CANADA
      ? "Portal Klienta Evminov Kanada: status zamówień na żywo, powiązanie EV-..., timer ćwiczeń, rachunki Extended Health / CRA i 1-roczna gwarancja."
      : "Portal Klienta Evminov: status zamówień na żywo, powiązanie EV-..., timer sesji, instrukcja montażu, dokumenty HSA/FSA i 1-roczna gwarancja.",
  },
  nl: {
    title: IS_EUROPE
      ? "Klantenportaal Europa — Bestellingen, Timer & EUR-Factuur"
      : IS_CANADA
      ? "Klanten- & Patiëntenportaal Canada — Bestellingen, Timer & CRA"
      : "Klanten- & Patiëntenportaal — Bestellingen, Timer & Garantie",
    description: IS_EUROPE
      ? "Evminov Europa Klantenportaal: live EU-bestelstatus, EV-... koppeling, sessietimer, EUR-factuur op naam (HS 9506.91) en 1 jaar garantie."
      : IS_CANADA
      ? "Evminov Canada Klantenportaal: live bestelstatus, EV-... koppeling, sessietimer, Extended Health / CRA-bonnen en 1 jaar garantie."
      : "Evminov Klantenportaal: live bestelstatus, EV-... koppeling, sessietimer, montagehandleiding, HSA/FSA-documentatie en 1 jaar garantie.",
  },
  uk: {
    title: IS_UKRAINE
      ? "Кабінет клієнта Україна — Замовлення, Таймер і Гарантія"
      : IS_EUROPE
      ? "Кабінет Клієнта Європа — Замовлення, Таймер і Інвойс EUR"
      : IS_CANADA
      ? "Кабінет Клієнта і Пацієнта Канада — Замовлення, Таймер і CRA"
      : "Кабінет Клієнта і Пацієнта — Замовлення, Таймер і HSA/FSA",
    description: IS_UKRAINE
      ? "Особистий кабінет Evminov Україна: відстеження Нової Пошти, прив'язка EV-..., таймер занять та гарантія 1 рік."
      : IS_EUROPE
      ? "Кабінет клієнта Evminov Європа: відстеження замовлень у ЄС, прив'язка EV-..., таймер занять, іменний інвойс EUR (HS 9506.91) і 1 рік гарантії."
      : IS_CANADA
      ? "Кабінет клієнта Evminov Канада: статус замовлень, прив'язка EV-..., таймер занять, пакет Extended Health / CRA Line 33099 та 1-річна гарантія."
      : "Кабінет клієнта Профілактора Євмінова: статус замовлень, таймер занять, інструкція монтажу на стійки 16 дюймів, пакет HSA/FSA та 1-річна гарантія.",
  },
  ru: {
    title: IS_UKRAINE
      ? "Кабинет клиента Украина — Заказы, Таймер и Гарантия"
      : IS_EUROPE
      ? "Кабинет Клиента Европа — Заказы, Таймер и Инвойс EUR"
      : IS_CANADA
      ? "Кабинет Клиента и Пациента Канада — Заказы, Таймер и CRA"
      : "Кабинет Клиента и Пациента — Заказы, Таймер и HSA/FSA",
    description: IS_UKRAINE
      ? "Личный кабинет Evminov Украина: отслеживание Новой Почты, привязка заказа EV-..., таймер тренировок и гарантия 1 год."
      : IS_EUROPE
      ? "Кабинет клиента Evminov Европа: отслеживание заказов по ЕС, привязка EV-..., таймер тренировок, именной инвойс EUR (HS 9506.91) и 1 год гарантии."
      : IS_CANADA
      ? "Кабинет клиента Evminov Канада: статус заказов, привязка EV-..., таймер тренировок, пакет Extended Health / CRA Line 33099 и 1-летняя гарантия."
      : "Кабинет клиента Профилактора Евминова: статус заказов, таймер тренировок, гид монтажа, пакет HSA/FSA и регистрация 1-летней гарантии.",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: Locale }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const meta = PORTAL_META[lang];
  return buildPageMetadata({
    path: "/portal/",
    lang,
    title: meta.title,
    description: meta.description,
    noIndex: true,
  });
}

export default async function LocalizedPatientPortalPage({
  params,
}: {
  params: Promise<{ lang: Locale }>;
}) {
  const { lang } = await params;
  return <PatientPortalDashboard lang={lang} />;
}
