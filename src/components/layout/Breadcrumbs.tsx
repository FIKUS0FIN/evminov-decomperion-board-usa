"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Home } from "lucide-react";
import { Locale, NON_DEFAULT_LOCALES } from "@/i18n/types";
import { getCanonicalUrl, getLocalizedHref } from "@/lib/url";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { BREADCRUMB_COPY } from "@/i18n/locales/chrome";

const SEGMENT_LABELS: Record<string, Record<Locale, string>> = {
  products: { en: "Boards", es: "Tablas", fr: "Planches", de: "Boards", pl: "Deski", nl: "Boards", uk: "Дошки", ru: "Доски" },
  compare: { en: "Compare", es: "Comparar", fr: "Comparer", de: "Vergleich", pl: "Porównanie", nl: "Vergelijken", uk: "Порівняння", ru: "Сравнение" },
  conditions: { en: "Spine Goals", es: "Objetivos", fr: "Objectifs", de: "Rückenziele", pl: "Programy", nl: "Rugdoelen", uk: "Програми", ru: "Программы" },
  guides: { en: "Guides", es: "Guías", fr: "Guides", de: "Ratgeber", pl: "Poradniki", nl: "Gidsen", uk: "Гайди", ru: "Статьи" },
  watch: { en: "Watch Videos", es: "Videos", fr: "Vidéos", de: "Videos", pl: "Wideo", nl: "Video's", uk: "Відео", ru: "Видео" },
  "evminov-method-demo": {
    en: "Evminov Method Demo",
    es: "Demostración del Método Evminov",
    fr: "Démo Méthode Evminov",
    de: "Evminov Methoden-Demo",
    pl: "Pokaz Metody Jewminowa",
    nl: "Evminov Methode Demo",
    uk: "Демонстрація методики Євмінова",
    ru: "Демонстрация методики Евминова",
  },
  "wall-mounting-setup-guide": {
    en: "Wall Mounting & Setup Guide",
    es: "Guía de Montaje en Pared",
    fr: "Guide de Fixation Murale",
    de: "Wandmontage-Anleitung",
    pl: "Instrukcja Montażu Ściennego",
    nl: "Wandmontage Gids",
    uk: "Інструкція монтажу на стіну",
    ru: "Инструкция по монтажу к стене",
  },
  shipping: { en: "US, CA, EU & Global Shipping", es: "Envíos EE. UU., Canadá, UE y Mundo", fr: "Livraison USA, Canada, UE & Monde", de: "USA, Kanada, EU & Weltweiter Versand", pl: "Wysyłka Polska, UE, USA i Świat", nl: "Verzending NL, BE, EU, VS & Wereldwijd", uk: "Доставка США, Канада, ЄС і Світ", ru: "Доставка США, Канада, ЕС и Мир" },
  centers: { en: "Heritage 1996", es: "Historia 1996", fr: "Histoire 1996", de: "Tradition 1996", pl: "Dziedzictwo 1996", nl: "Erfgoed 1996", uk: "Історія 1996", ru: "История 1996" },
  calculator: { en: "Angle Calculator", es: "Calculadora", fr: "Calculateur", de: "Winkelrechner", pl: "Kalkulator kąta", nl: "Hoekcalculator", uk: "Калькулятор", ru: "Калькулятор" },
  order: { en: "Order Board", es: "Pedir Tabla", fr: "Commander", de: "Bestellen", pl: "Zamów", nl: "Bestellen", uk: "Замовлення", ru: "Заказ" },
  portal: { en: "Patient Portal", es: "Portal Paciente", fr: "Portail Patient", de: "Patientenportal", pl: "Portal Pacjenta", nl: "Patiëntenportaal", uk: "Кабінет Пацієнта", ru: "Кабинет Пациента" },
  welcome: { en: "Owner Setup", es: "Instalación", fr: "Installation", de: "Einrichtung", pl: "Konfiguracja", nl: "Installatie", uk: "Налаштування", ru: "Настройка" },
  privacy: { en: "Privacy Policy", es: "Privacidad", fr: "Confidentialité", de: "Datenschutz", pl: "Prywatność", nl: "Privacybeleid", uk: "Конфіденційність", ru: "Конфиденциальность" },
  terms: { en: "Terms of Service", es: "Términos", fr: "Conditions", de: "AGB", pl: "Regulamin", nl: "Voorwaarden", uk: "Умови", ru: "Условия" },
  "shipping-returns": { en: "Shipping & Returns", es: "Envíos y Devoluciones", fr: "Livraison & Retours", de: "Versand & Rückgabe", pl: "Wysyłka i Zwroty", nl: "Verzending & Retour", uk: "Доставка і повернення", ru: "Доставка и возврат" },
  "wellness-disclaimer": { en: "Wellness Disclaimer", es: "Aviso de Bienestar", fr: "Avis Bien-Être", de: "Wellness-Hinweis", pl: "Zastrzeżenie", nl: "Wellness-disclaimer", uk: "Застереження", ru: "Дисклеймер" },
  "3-piece-travel-board": {
    en: "3-Piece Folding Board",
    es: "Tabla Plegable 3 Piezas",
    fr: "Planche Pliable 3 Pièces",
    de: "3-teiliges Klapp-Board",
    pl: "Składana deska 3-częściowa",
    nl: "3-Delig Opvouwbaar Board",
    uk: "Розбірна дошка з 3 частин",
    ru: "Разборная доска из 3 частей",
  },
  "2-piece-folding-board": {
    en: "2-Piece Folding Board",
    es: "Tabla Compacta 2 Piezas",
    fr: "Planche Compacte 2 Pièces",
    de: "2-teiliges Kompakt-Board",
    pl: "Kompaktowa deska 2-częściowa",
    nl: "2-Delig Compact Board",
    uk: "Компактна дошка з 2 частин",
    ru: "Компактная доска из 2 частей",
  },
};

function formatSegment(segment: string, lang: Locale): string {
  if (SEGMENT_LABELS[segment]) return SEGMENT_LABELS[segment][lang];
  return segment
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export function Breadcrumbs({ lang }: { lang: Locale }) {
  const pathname = usePathname() || "/";
  const rawSegments = pathname.split("/").filter(Boolean);
  const segments =
    rawSegments.length > 0 &&
    (NON_DEFAULT_LOCALES as readonly string[]).includes(rawSegments[0])
      ? rawSegments.slice(1)
      : rawSegments;

  if (segments.length === 0 || segments[0] === "_not-found") return null;

  const homeHref = getLocalizedHref("/", lang);
  const crumbs = [
    { name: BREADCRUMB_COPY[lang].home, href: homeHref, url: getCanonicalUrl("/", lang) },
  ];

  let acc = "";
  for (const seg of segments) {
    acc += `/${seg}`;
    const href = getLocalizedHref(`${acc}/`, lang);
    crumbs.push({
      name: formatSegment(seg, lang),
      href,
      url: getCanonicalUrl(`${acc}/`, lang),
    });
  }

  // Detail & B2B views emit their own page-specific localized BreadcrumbJsonLd
  const hasDetailBreadcrumbSchema =
    segments[0] === "clinics" ||
    (segments.length >= 2 &&
      ["conditions", "guides", "compare", "shipping", "watch"].includes(segments[0]));

  return (
    <div className="border-b border-slate-100 bg-slate-50/70">
      {!hasDetailBreadcrumbSchema && (
        <BreadcrumbJsonLd items={crumbs.map((c) => ({ name: c.name, url: c.url }))} />
      )}
      <nav
        aria-label={BREADCRUMB_COPY[lang].navAria}
        className="no-scrollbar mx-auto flex max-w-7xl items-center gap-1.5 overflow-x-auto px-4 py-2.5 text-xs text-slate-600"
      >
        {crumbs.map((crumb, idx) => {
          const isLast = idx === crumbs.length - 1;
          return (
            <span key={crumb.href} className="inline-flex items-center gap-1.5 whitespace-nowrap">
              {idx > 0 && <ChevronRight className="h-3.5 w-3.5 text-slate-400" />}
              {isLast ? (
                <span className="font-semibold text-slate-900" aria-current="page">
                  {crumb.name}
                </span>
              ) : (
                <Link
                  href={crumb.href}
                  className="inline-flex items-center gap-1 hover:text-teal-700"
                >
                  {idx === 0 && <Home className="h-3.5 w-3.5" />}
                  <span>{crumb.name}</span>
                </Link>
              )}
            </span>
          );
        })}
      </nav>
    </div>
  );
}
