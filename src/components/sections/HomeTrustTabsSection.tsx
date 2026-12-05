"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Hammer,
  Home,
  Quote,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { Locale } from "@/i18n/types";
import {
  FOUNDER_ONBOARDING_COPY,
  MOUNTING_CRAFTSMANSHIP_COPY,
} from "@/i18n/locales/home-part2";
import { getLocalizedHref } from "@/lib/url";
import { OptimizedImage } from "@/components/ui/OptimizedImage";

type TrustTabId = "mounting" | "craft" | "heritage";

const CRAFT_ITEMS = [
  { idx: 0, src: "/images/products/board-perspective-view.jpg" },
  { idx: 1, src: "/images/authentic/evminov-steel-carriage-pin.jpg" },
  { idx: 2, src: "/images/products/board-studio-incline.jpg" },
  { idx: 3, src: "/images/authentic/ladder-hooks-carriage-closeup.jpg" },
] as const;

interface TrustTabsCopy {
  tablistAria: string;
  tabMounting: string;
  tabCraft: string;
  tabHeritage: string;
  patentPill: string;
  craftChecklist: [string, string, string];
}

const TRUST_TABS_COPY: Record<Locale, TrustTabsCopy> = {
  en: {
    tablistAria: "Mounting, Quality & Heritage Tabs",
    tabMounting: "Home Setup & Mounting",
    tabCraft: "Wood & Build Quality",
    tabHeritage: "Patents & Heritage (1996)",
    patentPill: "US Patent 6,869,387 B2 • EU Patent EP 1 038 512 B1 • Hologram Passport",
    craftChecklist: [
      "Elastic multi-layer Carpathian resonant pine deck flexes under spine load",
      "Precision steel couplers & sliding carriage with 5-second angle pin",
      "Every unit ships with a serialized factory passport & 1-year warranty",
    ],
  },
  es: {
    tablistAria: "Pestañas de Montaje, Calidad e Historia",
    tabMounting: "Instalación en Casa",
    tabCraft: "Madera y Calidad",
    tabHeritage: "Patentes e Historia (1996)",
    patentPill: "Patente EE. UU. 6,869,387 B2 • Patente UE EP 1 038 512 B1 • Pasaporte",
    craftChecklist: [
      "Tablero elástico multicapa de pino resonante de los Cárpatos",
      "Acopladores de acero de precisión y carro deslizante con ajuste en 5 s",
      "Cada unidad incluye pasaporte oficial numerado y garantía de 1 año",
    ],
  },
  fr: {
    tablistAria: "Onglets Installation, Qualité et Héritage",
    tabMounting: "Installation à Domicile",
    tabCraft: "Bois & Fabrication",
    tabHeritage: "Brevets & Histoire (1996)",
    patentPill: "Brevet US 6,869,387 B2 • Brevet UE EP 1 038 512 B1 • Passeport",
    craftChecklist: [
      "Plateau élastique multicouche en pin résonant des Carpates",
      "Raccords acier de précision et chariot coulissant réglable en 5 s",
      "Chaque planche est livrée avec passeport numéroté et garantie 1 an",
    ],
  },
  de: {
    tablistAria: "Tabs zu Montage, Qualität & Tradition",
    tabMounting: "Montage Zuhause",
    tabCraft: "Holz & Verarbeitung",
    tabHeritage: "Patente & Historie (1996)",
    patentPill: "US-Patent 6,869,387 B2 • EU-Patent EP 1 038 512 B1 • Werkspass",
    craftChecklist: [
      "Elastisches Mehrschicht-Deck aus resonanter Karpaten-Kiefer",
      "Präzisions-Stahlkupplungen & Gleitschlitten mit 5-Sekunden-Verstellung",
      "Jedes Board mit nummeriertem Werkspass & 1 Jahr Garantie",
    ],
  },
  pl: {
    tablistAria: "Zakładki: Montaż, Jakość i Historia",
    tabMounting: "Montaż w Domu",
    tabCraft: "Drewno i Wykonanie",
    tabHeritage: "Patenty i Historia (1996)",
    patentPill: "Patent USA 6,869,387 B2 • Patent UE EP 1 038 512 B1 • Paszport",
    craftChecklist: [
      "Sprężysty wielowarstwowy pokład z rezonującej sosny karpackiej",
      "Precyzyjne stalowe złącza i wózek z regulacją kąta w 5 sekund",
      "Każda deska z numerowanym paszportem fabrycznym i 1 rokiem gwarancji",
    ],
  },
  nl: {
    tablistAria: "Tabbladen voor Montage, Kwaliteit & Erfgoed",
    tabMounting: "Thuis Installeren",
    tabCraft: "Hout & Bouwkwaliteit",
    tabHeritage: "Patenten & Historie (1996)",
    patentPill: "VS-patent 6,869,387 B2 • EU-patent EP 1 038 512 B1 • Fabriekspas",
    craftChecklist: [
      "Veerkrachtig meerlaags dek van resonerend Karpatisch grenen",
      "Precisie stalen koppelingen en slede met 5-seconden hoekpen",
      "Elk board wordt geleverd met serienummerpaspoort & 1 jaar garantie",
    ],
  },
  uk: {
    tablistAria: "Вкладки: Монтаж, Якість та Історія",
    tabMounting: "Монтаж вдома",
    tabCraft: "Дерево та якість",
    tabHeritage: "Патенти та історія (1996)",
    patentPill: "Патент США 6,869,387 B2 • Патент ЄС EP 1 038 512 B1 • Техпаспорт із голограмою",
    craftChecklist: [
      "Пружна багатошарова панель із резонансної карпатської сосни (Світла / Темний Горіх)",
      "Точні сталеві муфти та рухома каретка зі зміною кута за 5 секунд",
      "Офіційний техпаспорт із серійним номером і гарантія 1 рік від виробника",
    ],
  },
  ru: {
    tablistAria: "Вкладки: Монтаж, Качество и История",
    tabMounting: "Монтаж дома",
    tabCraft: "Дерево и качество",
    tabHeritage: "Патенты и история (1996)",
    patentPill: "Патент США 6,869,387 B2 • Патент ЕС EP 1 038 512 B1 • Техпаспорт с голограммой",
    craftChecklist: [
      "Упругая многослойная панель из резонансной карпатской сосны (Светлая / Тёмный Орех)",
      "Точные стальные муфты и скользящая каретка со сменой угла за 5 секунд",
      "Официальный техпаспорт с серийным номером и гарантия 1 год",
    ],
  },
};

export function HomeTrustTabsSection({ lang }: { lang: Locale }) {
  const [activeTab, setActiveTab] = useState<TrustTabId>("mounting");
  const mc = MOUNTING_CRAFTSMANSHIP_COPY[lang];
  const fc = FOUNDER_ONBOARDING_COPY[lang];
  const tc = TRUST_TABS_COPY[lang];

  const tabs: Array<{ id: TrustTabId; label: string }> = [
    { id: "mounting", label: tc.tabMounting },
    { id: "craft", label: tc.tabCraft },
    { id: "heritage", label: tc.tabHeritage },
  ];

  return (
    <section id="mounting" className="border-y border-slate-200 bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-amber-800">
              <Wrench className="h-3.5 w-3.5" />
              <span>{mc.badge}</span>
            </span>
            <h2 className="mt-3 font-display text-2xl font-black tracking-tight text-slate-950 sm:text-3xl md:text-4xl">
              {mc.heading}
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">{mc.subtitle}</p>
          </div>

          <div
            role="tablist"
            aria-label={tc.tablistAria}
            className="no-scrollbar flex min-w-0 max-w-full gap-2 overflow-x-auto pb-1 lg:shrink-0"
          >
            {tabs.map((tab) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`min-h-[42px] shrink-0 cursor-pointer rounded-2xl border px-4 py-2 text-xs font-extrabold transition ${
                    selected
                      ? "border-[#0B1F3A] bg-[#0B1F3A] text-white shadow-sm"
                      : "border-slate-200 bg-slate-50 text-slate-700 hover:border-teal-600 hover:text-slate-950"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab 1: Home Mounting */}
        {activeTab === "mounting" && (
          <div className="mt-7 grid grid-cols-1 gap-5 lg:grid-cols-2">
            <div className="min-w-0 rounded-3xl border-2 border-teal-600/30 bg-teal-50/30 p-5 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-700 px-3 py-1 text-xs font-extrabold text-white">
                  <Hammer className="h-3.5 w-3.5" />
                  {mc.opt1Badge}
                </span>
                <span className="text-xs font-bold text-teal-800">{mc.opt1Tag}</span>
              </div>
              <h3 className="mt-3 font-display text-xl font-black text-slate-950 sm:text-2xl">
                {mc.opt1Title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {mc.opt1Desc}
              </p>
              <ul className="mt-4 space-y-2 text-xs text-slate-700 sm:text-sm">
                {mc.opt1Bullets.map((pt) => (
                  <li key={pt} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="min-w-0 rounded-3xl border border-slate-200 bg-slate-50 p-5 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0B1F3A] px-3 py-1 text-xs font-extrabold text-emerald-300">
                  <Home className="h-3.5 w-3.5" />
                  {mc.opt2Badge}
                </span>
                <span className="text-xs font-bold text-slate-600">{mc.opt2Tag}</span>
              </div>
              <h3 className="mt-3 font-display text-xl font-black text-slate-950 sm:text-2xl">
                {mc.opt2Title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {mc.opt2Desc}
              </p>
              <ul className="mt-4 space-y-2 text-xs text-slate-700 sm:text-sm">
                {mc.opt2Bullets.map((pt) => (
                  <li key={pt} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <Link
                href={getLocalizedHref("/products/2-piece-folding-board/", lang)}
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-extrabold text-teal-700 hover:underline"
              >
                <span>{mc.opt2Cta}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        )}

        {/* Tab 2: Wood & Build Quality */}
        {activeTab === "craft" && (
          <div className="mt-7 space-y-6">
            <div className="grid gap-3 rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4 md:grid-cols-3">
              {tc.craftChecklist.map((line) => (
                <div key={line} className="flex items-start gap-2 text-xs font-semibold text-slate-800">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{line}</span>
                </div>
              ))}
            </div>

            <div className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 lg:grid lg:grid-cols-4 lg:overflow-visible lg:pb-0">
              {CRAFT_ITEMS.map(({ idx, src }) => {
                const item = mc.gallery[idx];
                if (!item) return null;
                return (
                  <article
                    key={src}
                    className="w-[74vw] max-w-[280px] shrink-0 snap-start overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition hover:shadow-md lg:w-auto lg:max-w-none"
                  >
                    <div className="relative aspect-[4/3] w-full bg-[#F4F7F9]">
                      <OptimizedImage
                        src={src}
                        alt={item.title}
                        fill
                        sizes="(max-width: 1024px) 280px, 25vw"
                        className="object-contain p-1.5"
                      />
                      <span className="absolute left-2.5 top-2.5 rounded-full bg-slate-950/85 px-2.5 py-0.5 text-[10px] font-bold text-emerald-300">
                        {item.badge}
                      </span>
                    </div>
                    <div className="p-4">
                      <h3 className="font-display text-sm font-extrabold text-slate-950">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">
                        {item.desc}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}

        {/* Tab 3: Heritage & Patents Since 1996 */}
        {activeTab === "heritage" && (
          <div className="mt-7 grid grid-cols-1 items-center gap-6 rounded-3xl border border-slate-200 bg-slate-50/70 p-5 sm:p-8 lg:grid-cols-12">
            <div className="min-w-0 space-y-4 lg:col-span-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm">
                <OptimizedImage
                  src="/images/authentic/vyacheslav-evminov-founder.jpg"
                  alt={fc.founderName}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-top"
                />
                <div className="absolute bottom-3 left-3 right-3 rounded-xl bg-slate-950/85 p-3 text-white backdrop-blur">
                  <p className="text-xs font-extrabold">{fc.founderName}</p>
                  <p className="text-[11px] text-emerald-300">{fc.founderTitle}</p>
                </div>
              </div>
              <blockquote className="rounded-2xl border border-emerald-200 bg-white p-4 text-xs italic leading-relaxed text-slate-800">
                <Quote className="mb-1 h-4 w-4 text-emerald-700" />
                &ldquo;{fc.founderQuote}&rdquo;
              </blockquote>
            </div>

            <div className="min-w-0 lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0B1F3A] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-emerald-300">
                <Award className="h-3.5 w-3.5" />
                <span>{fc.heritageBadge}</span>
              </span>
              <h3 className="mt-3 font-display text-2xl font-black tracking-tight text-slate-950">
                {fc.heritageHeading}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                {fc.founderSummary}
              </p>

              <p className="mt-4 inline-flex items-center gap-2 rounded-xl border border-sky-200 bg-sky-50 px-3.5 py-2 text-xs font-bold text-[#023373]">
                <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-600" />
                <span>{tc.patentPill}</span>
              </p>

              <ol className="mt-5 grid gap-3 sm:grid-cols-2">
                {fc.timeline.map((step) => (
                  <li
                    key={step.year}
                    className="rounded-2xl border border-slate-200 bg-white p-3.5"
                  >
                    <span className="text-xs font-black text-teal-700">{step.year}</span>
                    <p className="mt-0.5 text-sm font-extrabold text-slate-950">
                      {step.title}
                    </p>
                    <p className="mt-1 text-xs text-slate-600">{step.desc}</p>
                  </li>
                ))}
              </ol>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <Link
                  href={getLocalizedHref("/centers/", lang)}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0B1F3A] px-5 py-3 text-xs font-bold text-white transition hover:bg-teal-800"
                >
                  <span>{fc.ctaCenters}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href={getLocalizedHref("/portal/", lang)}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-xs font-bold text-slate-900 transition hover:border-emerald-600 hover:bg-emerald-50"
                >
                  <span>{fc.ctaPortal}</span>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
