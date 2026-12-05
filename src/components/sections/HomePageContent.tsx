import Link from "next/link";
import dynamic from "next/dynamic";
import { ArrowRight, Award, CheckCircle2, MessageCircle, Play, ShieldCheck } from "lucide-react";
import { Locale } from "@/i18n/types";
import { getDictionary } from "@/i18n/dictionaries";
import { HOME_MATRIX_COPY } from "@/i18n/locales/home-part1";
import { HOMEPAGE_EXTRA_COPY } from "@/i18n/locales/home-part2";
import { getLocalizedFaqs } from "@/i18n/locales/faq-and-exercises";
import { getLocalizedComparison } from "@/i18n/locales/comparisons-i18n";
import { getLocalizedCondition } from "@/i18n/locales/conditions-i18n";
import { getLocalizedGuide } from "@/i18n/locales/guides-i18n";
import { SITE_CONFIG } from "@/lib/site-config";
import { IS_CANADA, IS_EUROPE, IS_UKRAINE } from "@/lib/region-config";
import { getLocalizedHref } from "@/lib/url";
import { formatUSD } from "@/lib/physics";
import { COMPARISONS } from "@/data/comparisons";
import { CONDITIONS } from "@/data/conditions";
import { GUIDES } from "@/data/guides";
import { PRODUCTS } from "@/data/products";
import { OptimizedImage } from "@/components/ui/OptimizedImage";
import { TelegramIcon } from "@/components/ui/TelegramIcon";
import { HeroShowcaseGallery } from "@/components/sections/HeroShowcaseGallery";
import { ProductCatalogSection } from "@/components/sections/ProductCatalogSection";
import { VideoSpotlightSection } from "@/components/sections/VideoSpotlightSection";
import { HomeTrustTabsSection } from "@/components/sections/HomeTrustTabsSection";
import { HomeFaqAccordion } from "@/components/sections/HomeFaqAccordion";
import {
  FaqJsonLd,
  HomepageRichSchemas,
  ImageLicenseJsonLd,
} from "@/components/seo/JsonLd";

const BiomechanicalCalculator = dynamic(() =>
  import("@/components/sections/BiomechanicalCalculator").then(
    (m) => m.BiomechanicalCalculator
  )
);
const InversionVisualComparison = dynamic(() =>
  import("@/components/sections/InversionVisualComparison").then(
    (m) => m.InversionVisualComparison
  )
);
const InteractiveUsDeliverySection = dynamic(() =>
  import("@/components/sections/InteractiveUsDeliverySection").then(
    (m) => m.InteractiveUsDeliverySection
  )
);
const VerifiedReviewsSection = dynamic(() =>
  import("@/components/sections/VerifiedReviewsSection").then(
    (m) => m.VerifiedReviewsSection
  )
);

const HERO_VIDEO_TEASER: Record<
  Locale,
  { title: string; subtitle: string; badge: string }
> = {
  en: {
    title: "Watch Official 4-Min Demo & Setup Guide",
    subtitle: "See real head-up exercises & home mounting on YouTube",
    badge: "2 Videos • 4:15",
  },
  es: {
    title: "Ver Demostración Oficial (4 min) e Instalación",
    subtitle: "Vea ejercicios reales cabeza arriba y montaje en casa",
    badge: "2 Videos • 4:15",
  },
  fr: {
    title: "Voir la Démo Officielle (4 min) & Montage",
    subtitle: "Exercices réels tête en haut et installation à domicile",
    badge: "2 Vidéos • 4:15",
  },
  de: {
    title: "Offizielle 4-Min.-Demo & Montage ansehen",
    subtitle: "Echte Kopf-oben-Übungen & Wandaufbau im Video",
    badge: "2 Videos • 4:15",
  },
  pl: {
    title: "Zobacz Oficjalne Demo (4 min) i Montaż",
    subtitle: "Prawdziwe ćwiczenia głową w górę i montaż na YouTube",
    badge: "2 Filmy • 4:15",
  },
  nl: {
    title: "Bekijk Officiële 4-Min Demo & Montagegids",
    subtitle: "Echte hoofd-omhoog oefeningen & wandmontage op YouTube",
    badge: "2 Video's • 4:15",
  },
  uk: {
    title: "Дивитись офіційне відео-демо (4 хв) і монтаж",
    subtitle: "Реальні вправи головою вгору та встановлення вдома",
    badge: "2 Відео • 4:15",
  },
  ru: {
    title: "Смотреть официальное видео-демо (4 мин) и монтаж",
    subtitle: "Реальные упражнения головой вверх и установка дома",
    badge: "2 Видео • 4:15",
  },
};

const HERO_ACTION_COPY: Record<
  Locale,
  {
    seeModelsCta: string;
    orderNowCta: string;
    trialAndGlisson: string;
    hsaReceiptLink: string;
    allConditionsLink: string;
    clinicsLink: string;
  }
> = {
  en: {
    seeModelsCta: "See Models & Prices",
    orderNowCta: "Order Now",
    trialAndGlisson: "60-Day Home Trial • Free Glisson Loop",
    hsaReceiptLink: IS_CANADA ? "Extended Health / CRA Receipt" : "HSA/FSA LMN Receipt",
    allConditionsLink: "All Spine Programs",
    clinicsLink: "For Clinics & Studios",
  },
  es: {
    seeModelsCta: "Ver Modelos y Precios",
    orderNowCta: "Pedir Ahora",
    trialAndGlisson: "Prueba 60 Días • Lazo Glisson Gratis",
    hsaReceiptLink: IS_CANADA ? "Recibo Extended Health / CRA" : "Recibo HSA/FSA LMN",
    allConditionsLink: "Todos los Programas",
    clinicsLink: "Para Clínicas",
  },
  fr: {
    seeModelsCta: "Voir Modèles & Prix",
    orderNowCta: "Commander",
    trialAndGlisson: "Essai 60 Jours • Sangle Glisson Offerte",
    hsaReceiptLink: IS_CANADA ? "Reçu Assurance / ARC" : "Reçu HSA/FSA LMN",
    allConditionsLink: "Tous les Programmes",
    clinicsLink: "Pour Cliniques",
  },
  de: {
    seeModelsCta: "Modelle & Preise ansehen",
    orderNowCta: "Jetzt bestellen",
    trialAndGlisson: "60 Tage Test • Glisson-Schlaufe gratis",
    hsaReceiptLink: "Detaillierte Rechnung",
    allConditionsLink: "Alle Programme",
    clinicsLink: "Für Praxen & Studios",
  },
  pl: {
    seeModelsCta: "Zobacz Modele i Ceny",
    orderNowCta: "Zamów teraz",
    trialAndGlisson: "60 dni testu • Pętla Glissona gratis",
    hsaReceiptLink: "Faktura / HSA LMN",
    allConditionsLink: "Wszystkie programy",
    clinicsLink: "Dla klinik i studiów",
  },
  nl: {
    seeModelsCta: "Bekijk Modellen & Prijzen",
    orderNowCta: "Nu bestellen",
    trialAndGlisson: "60 dagen proef • Gratis Glisson-lus",
    hsaReceiptLink: "Gespecificeerde factuur",
    allConditionsLink: "Alle programma's",
    clinicsLink: "Voor klinieken",
  },
  uk: {
    seeModelsCta: "Моделі та ціни",
    orderNowCta: "Замовити зараз",
    trialAndGlisson: "60 днів тесту • Петля Гліссона у подарунок",
    hsaReceiptLink: IS_CANADA ? "Інвойс Extended Health / CRA" : "Інвойс для HSA/FSA (LMN)",
    allConditionsLink: "Усі програми",
    clinicsLink: "Для клінік і студій",
  },
  ru: {
    seeModelsCta: "Модели и цены",
    orderNowCta: "Заказать сейчас",
    trialAndGlisson: "60 дней теста • Петля Глиссона в подарок",
    hsaReceiptLink: IS_CANADA ? "Инвойс Extended Health / CRA" : "Инвойс для HSA/FSA (LMN)",
    allConditionsLink: "Все программы",
    clinicsLink: "Для клиник и студий",
  },
};

function getHeroRegionPill(lang: Locale): string {
  if (IS_UKRAINE) {
    return lang === "ru" ? "Киевская мастерская • 1996" : "Київська майстерня • 1996";
  }
  if (IS_CANADA) {
    return "Canada Direct • CAD";
  }
  if (IS_EUROPE) {
    if (lang === "de") return "Europa Direkt • EUR";
    if (lang === "pl") return "Europa Direct • EUR";
    if (lang === "fr") return "Europe Direct • EUR";
    if (lang === "es") return "Europa Directa • EUR";
    if (lang === "uk") return "Європа Direct • EUR";
    if (lang === "ru") return "Европа Direct • EUR";
    return "Europe Direct • EUR";
  }
  if (lang === "es") return "Centro Glendale, CA • EE. UU.";
  if (lang === "fr") return "Centre Glendale, CA • USA";
  if (lang === "uk") return "Хаб Glendale, CA • США";
  if (lang === "ru") return "Хаб Glendale, CA • США";
  return "Glendale, CA Hub • USA";
}

export function HomePageContent({ lang }: { lang: Locale }) {
  const dict = getDictionary(lang);
  const h = dict.hero;
  const s = dict.sections;
  const matrix = HOME_MATRIX_COPY[lang];
  const extra = HOMEPAGE_EXTRA_COPY[lang];
  const ha = HERO_ACTION_COPY[lang];
  const faqs = getLocalizedFaqs(lang);
  const minDirectPrice = Math.min(...PRODUCTS.map((p) => p.directPriceUsd));

  return (
    <>
      <HomepageRichSchemas lang={lang} />
      <FaqJsonLd faqs={faqs.map((f) => ({ q: f.question, a: f.answer }))} />
      <ImageLicenseJsonLd
        lang={lang}
        images={[
          ...PRODUCTS.map((p) => ({
            url: p.image,
            caption: p.localizedNames[lang] || p.name,
          })),
          {
            url: "/images/authentic/home-3piece-ladder-stand.jpg",
            caption: h.title,
          },
          {
            url: "/images/authentic/vyacheslav-evminov-founder.jpg",
            caption: "Vyacheslav Evminov — Patented Inclined Spine Decompression Method Founder (1996)",
          },
        ]}
      />

      {/* 1. COMPACT HERO */}
      <section className="regional-hero-bg relative overflow-hidden text-white">
        <div
          aria-hidden="true"
          className="regional-hero-motif pointer-events-none absolute inset-0"
        />
        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-6 px-4 py-6 sm:py-10 lg:grid-cols-12 lg:gap-10 lg:py-14">
          <div className="min-w-0 lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-bold text-emerald-300 sm:px-3.5 sm:text-xs">
                <Award className="h-3.5 w-3.5 shrink-0" />
                <span>{h.badge}</span>
              </span>
              <span className="inline-flex items-center rounded-full border border-amber-400/30 bg-amber-500/10 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-amber-200 sm:text-[11px]">
                {getHeroRegionPill(lang)}
              </span>
            </div>

            <h1 className="mt-3 break-words font-display text-[1.7rem] font-black leading-[1.13] tracking-tight sm:mt-4 sm:text-4xl lg:text-5xl">
              {h.title}{" "}
              <span className="text-emerald-400">{h.titleHighlight}</span>
            </h1>

            <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-300 sm:mt-4 sm:text-lg">
              {h.subtitle}
            </p>

            <ul className="mt-3.5 grid gap-1.5 text-[12.5px] text-slate-200 sm:mt-5 sm:grid-cols-2 sm:gap-2.5 sm:text-sm">
              {h.trustItems.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-col gap-2.5 sm:mt-6 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href="#catalog"
                data-track-location="hero_see_models_cta"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl bg-emerald-500 px-6 py-3 text-sm font-black text-slate-950 shadow-xl transition hover:bg-emerald-400 sm:w-auto"
              >
                <span>{ha.seeModelsCta}</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </a>
              <div className="flex items-center gap-2">
                <Link
                  href={getLocalizedHref("/order/", lang)}
                  rel="nofollow"
                  data-track-location="hero_order_cta"
                  className="inline-flex min-h-[46px] flex-1 items-center justify-center rounded-2xl border border-white/25 bg-white/10 px-4 py-2.5 text-xs font-bold text-white backdrop-blur transition hover:bg-white/20 sm:flex-none sm:px-5 sm:text-sm"
                >
                  {ha.orderNowCta}
                </Link>
                <a
                  href={SITE_CONFIG.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track-location="hero_whatsapp"
                  className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-2xl bg-[#16A34A] px-4 py-2.5 text-xs font-extrabold text-white shadow-lg transition hover:bg-emerald-500 sm:text-sm"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={SITE_CONFIG.telegramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track-location="hero_telegram"
                  aria-label="Telegram"
                  className="hidden min-h-[46px] items-center justify-center gap-1.5 rounded-2xl bg-[#229ED9] px-3.5 py-2.5 text-xs font-extrabold text-white shadow-lg transition hover:bg-[#1b8cc2] sm:inline-flex sm:text-sm"
                >
                  <TelegramIcon className="h-4 w-4 shrink-0" />
                  <span>Telegram</span>
                </a>
              </div>
            </div>

            {/* Clean Single Hero Price Row */}
            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-300 sm:mt-5">
              <span>
                {h.startingFrom}{" "}
                <strong className="text-sm font-black text-white">
                  {formatUSD(minDirectPrice, lang)}
                </strong>
              </span>
              <span className="font-semibold text-emerald-300">
                • {ha.trialAndGlisson}
              </span>
              {!IS_EUROPE && !IS_UKRAINE && (
                <Link
                  href={getLocalizedHref(
                    "/guides/hsa-fsa-spinal-decompression-lmn-guide/",
                    lang
                  )}
                  data-track-location="hero_hsa_guide"
                  className="underline decoration-emerald-400/60 underline-offset-2 hover:text-emerald-200"
                >
                  {ha.hsaReceiptLink}
                </Link>
              )}
              {IS_EUROPE && (
                <span>• 0% EU Duty (HS 9506.91)</span>
              )}
            </div>
          </div>

          <div className="min-w-0 space-y-3 lg:col-span-6">
            <HeroShowcaseGallery lang={lang} />
            <a
              href="#videos"
              className="group hidden min-h-[56px] items-center gap-3 rounded-2xl border border-emerald-400/30 bg-white/[0.07] p-2.5 pr-3.5 backdrop-blur-md transition hover:border-emerald-400/70 hover:bg-white/[0.12] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 sm:flex sm:gap-3.5 sm:pr-4"
            >
              <span className="relative h-12 w-20 shrink-0 overflow-hidden rounded-xl border border-white/15 bg-slate-950">
                <OptimizedImage
                  src={SITE_CONFIG.videos.methodDemo.thumbnail}
                  alt={HERO_VIDEO_TEASER[lang].title}
                  fill
                  sizes="80px"
                  className="object-cover opacity-85 transition-transform duration-300 group-hover:scale-105"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-slate-950/35">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500 text-slate-950 shadow-md transition-transform group-hover:scale-110">
                    <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
                  </span>
                </span>
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate font-display text-xs font-extrabold text-white group-hover:text-emerald-300 sm:text-sm">
                  {HERO_VIDEO_TEASER[lang].title}
                </p>
                <p className="truncate text-[11px] text-slate-300">
                  {HERO_VIDEO_TEASER[lang].subtitle}
                </p>
              </div>
              <span className="shrink-0 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-2.5 py-1 font-mono text-[11px] font-bold text-emerald-300">
                {HERO_VIDEO_TEASER[lang].badge}
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* 2. PRODUCTS, INTERACTIVE PRICING & 4 GROUPED ACCESSORIES */}
      <ProductCatalogSection lang={lang} compactHome />

      {/* 3. VIDEO SPOTLIGHT */}
      <VideoSpotlightSection lang={lang} compact />

      {/* 4. WHY NOT INVERSION? */}
      <section id="compare" className="mx-auto max-w-7xl px-4 py-12 sm:py-14">
        <div className="max-w-3xl">
          <h2 className="font-display text-2xl font-black tracking-tight text-slate-950 sm:text-3xl md:text-4xl">
            {s.compareTitle}
          </h2>
          <p className="mt-2.5 text-sm text-slate-600 sm:text-base">{s.compareSubtitle}</p>
        </div>

        <div className="hidden md:block">
          <InversionVisualComparison lang={lang} />
        </div>

        <div className="mt-6 overflow-x-auto rounded-3xl border border-slate-200 shadow-sm sm:mt-8">
          <table className="w-full min-w-[600px] border-collapse text-left text-xs sm:text-sm">
            <thead className="bg-[#0B1F3A] text-white">
              <tr>
                <th className="p-3 font-bold sm:p-4">{matrix.colFactor}</th>
                <th className="p-3 font-bold text-emerald-400 sm:p-4">
                  {matrix.colEvminov}
                </th>
                <th className="p-3 font-bold text-slate-300 sm:p-4">
                  {matrix.colInversion}
                </th>
                <th className="p-3 font-bold text-slate-300 sm:p-4">
                  {matrix.colClinic}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {matrix.rows.map((row) => (
                <tr key={row.metric}>
                  <td className="p-3 font-bold text-slate-900 sm:p-4">{row.metric}</td>
                  <td className="bg-emerald-50/50 p-3 font-semibold text-teal-900 sm:p-4">
                    {row.evminov}
                  </td>
                  <td className="p-3 text-slate-600 sm:p-4">{row.inversion}</td>
                  <td className="p-3 text-slate-600 sm:p-4">{row.clinic}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="no-scrollbar mt-5 flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible">
          {COMPARISONS.map((raw) => {
            const c = getLocalizedComparison(raw, lang);
            return (
              <Link
                key={c.slug}
                href={getLocalizedHref(`/compare/${c.slug}/`, lang)}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-bold text-slate-800 transition hover:border-teal-600 hover:text-teal-700"
              >
                <span>{c.shortTitle}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            );
          })}
        </div>
      </section>

      {/* 5. INTERACTIVE ANGLE & SIZING CALCULATOR */}
      <section id="calculator" className="regional-tint-band py-12 sm:py-14">
        <div className="mx-auto max-w-7xl px-4">
          <div className="max-w-3xl">
            <h2 className="font-display text-2xl font-black tracking-tight text-slate-950 sm:text-3xl md:text-4xl">
              {s.calculatorTitle}
            </h2>
            <p className="mt-2.5 text-sm text-slate-600 sm:text-base">
              {s.calculatorSubtitle}
            </p>
          </div>
          <div className="mt-7">
            <BiomechanicalCalculator lang={lang} />
          </div>
        </div>
      </section>

      {/* 6. UNIFIED SPINE GOALS HUB */}
      <section className="bg-[#0B1628] py-12 text-white sm:py-14">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-3xl">
              <h2 className="font-display text-2xl font-black tracking-tight sm:text-3xl md:text-4xl">
                {s.conditionsTitle}
              </h2>
              <p className="mt-2.5 text-sm text-slate-300 sm:text-base">
                {s.conditionsSubtitle}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-xs font-bold">
              <Link
                href={getLocalizedHref("/conditions/", lang)}
                className="inline-flex items-center gap-1 text-emerald-300 hover:underline"
              >
                <span>{ha.allConditionsLink}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href={getLocalizedHref("/clinics/", lang)}
                className="inline-flex items-center gap-1 text-slate-300 hover:text-white hover:underline"
              >
                <span>{ha.clinicsLink}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="no-scrollbar mt-7 flex snap-x snap-mandatory gap-3.5 overflow-x-auto pb-2 md:grid md:grid-cols-4 md:gap-4 md:overflow-visible md:pb-0">
            {CONDITIONS.map((raw) => {
              const cond = getLocalizedCondition(raw, lang);
              return (
                <Link
                  key={cond.slug}
                  href={getLocalizedHref(`/conditions/${cond.slug}/`, lang)}
                  className="group flex w-[78vw] max-w-[290px] shrink-0 snap-start flex-col rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:border-emerald-400/50 hover:bg-white/10 md:w-auto md:max-w-none"
                >
                  <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                    {cond.recommendedAngle}
                  </span>
                  <h3 className="mt-2 font-display text-base font-bold text-white group-hover:text-emerald-300">
                    {cond.shortTitle}
                  </h3>
                  <p className="mt-2 line-clamp-3 flex-1 text-xs leading-relaxed text-slate-300">
                    {cond.summary}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-amber-300">
                    {extra.exploreRoutine} <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. HOME SETUP, WOOD QUALITY & 1996 HERITAGE TABS */}
      <HomeTrustTabsSection lang={lang} />

      {/* 8. VERIFIED REVIEWS, DELIVERY, FEATURED GUIDES & COMPACT FAQ */}
      <VerifiedReviewsSection lang={lang} compactHome />

      <InteractiveUsDeliverySection
        lang={lang}
        title={s.shippingTitle}
        subtitle={s.shippingSubtitle}
      />

      <section className="regional-tint-band py-12 sm:py-14">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-3xl">
              <h2 className="font-display text-2xl font-black tracking-tight text-slate-950 sm:text-3xl md:text-4xl">
                {s.guidesTitle}
              </h2>
              <p className="mt-2.5 text-sm text-slate-600 sm:text-base">{s.guidesSubtitle}</p>
            </div>
            <Link
              href={getLocalizedHref("/guides/", lang)}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-teal-700 hover:underline"
            >
              <span>{extra.allClinicalGuides}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="no-scrollbar mt-7 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:pb-0">
            {GUIDES.slice(-3)
              .reverse()
              .map((raw) => {
                const g = getLocalizedGuide(raw, lang);
                return (
                  <article
                    key={g.slug}
                    className="flex w-[78vw] max-w-[300px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-lg md:w-auto md:max-w-none"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-slate-100 bg-[#F4F7F9]">
                      <OptimizedImage
                        src={g.heroImage}
                        alt={g.title}
                        fill
                        sizes="(max-width: 768px) 300px, 33vw"
                        className="object-contain p-2"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-4 sm:p-5">
                      <span className="text-[11px] font-bold uppercase text-teal-700">
                        {g.category} • {g.readTime}
                      </span>
                      <h3 className="mt-1.5 line-clamp-2 font-display text-base font-bold text-slate-950">
                        <Link
                          href={getLocalizedHref(`/guides/${g.slug}/`, lang)}
                          className="hover:text-teal-700"
                        >
                          {g.title}
                        </Link>
                      </h3>
                      <p className="mt-2 line-clamp-2 flex-1 text-xs leading-relaxed text-slate-600">
                        {g.excerpt}
                      </p>
                    </div>
                  </article>
                );
              })}
          </div>
        </div>
      </section>

      <section id="faq" className="mx-auto max-w-4xl px-4 py-12 sm:py-14">
        <h2 className="font-display text-2xl font-black tracking-tight text-slate-950 sm:text-3xl md:text-4xl">
          {s.faqTitle}
        </h2>
        <p className="mt-2.5 text-sm text-slate-600 sm:text-base">{s.faqSubtitle}</p>

        <HomeFaqAccordion items={faqs} lang={lang} />
      </section>

      {/* 9. FINAL CTA */}
      <section className="bg-gradient-to-r from-[#023373] via-teal-800 to-[#0B1628] py-12 text-white sm:py-14">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 px-4 text-center md:flex-row md:text-left">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-black sm:text-3xl">
              {s.finalCtaTitle}
            </h2>
            <p className="mt-2 text-sm text-teal-100">{s.finalCtaSubtitle}</p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href={getLocalizedHref("/order/", lang)}
              rel="nofollow"
              data-track-location="home_bottom_order_cta"
              className="inline-flex min-h-[48px] shrink-0 items-center gap-2 rounded-2xl bg-emerald-400 px-6 py-3.5 text-sm font-black text-slate-950 shadow-xl transition hover:bg-emerald-300"
            >
              <ShieldCheck className="h-5 w-5" />
              <span>{s.finalCtaButton}</span>
            </Link>
            <a
              href={SITE_CONFIG.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              data-track-location="home_bottom_whatsapp"
              className="inline-flex min-h-[48px] shrink-0 items-center gap-2 rounded-2xl bg-[#16A34A] px-5 py-3.5 text-sm font-extrabold text-white shadow-xl transition hover:bg-emerald-500"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
