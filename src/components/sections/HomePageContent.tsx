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
import { IS_CANADA, IS_EUROPE, IS_ONLINE_PAYMENT_LIVE, IS_UKRAINE } from "@/lib/region-config";
import { getLocalizedHref } from "@/lib/url";
import { calculateHsaPrice, formatKlarnaBiWeekly, formatUSD } from "@/lib/physics";
import { COMPARISONS } from "@/data/comparisons";
import { CONDITIONS } from "@/data/conditions";
import { GUIDES } from "@/data/guides";
import { PRODUCTS } from "@/data/products";
import { OptimizedImage } from "@/components/ui/OptimizedImage";
import { TelegramIcon } from "@/components/ui/TelegramIcon";
import { HeroShowcaseGallery } from "@/components/sections/HeroShowcaseGallery";
import { VideoSpotlightSection } from "@/components/sections/VideoSpotlightSection";
import { ClinicalPathwaysNav } from "@/components/sections/ClinicalPathwaysNav";
import { ProductCatalogSection } from "@/components/sections/ProductCatalogSection";
import { AthleteAndDeskSection } from "@/components/sections/AthleteAndDeskSection";
import { PediatricFamilySection } from "@/components/sections/PediatricFamilySection";
import { FounderAndOnboardingSection } from "@/components/sections/FounderAndOnboardingSection";
import { MountingAndCraftsmanshipSection } from "@/components/sections/MountingAndCraftsmanshipSection";
import { ExerciseGallerySection } from "@/components/sections/ExerciseGallerySection";
import { RegionalMarketBrief } from "@/components/sections/RegionalMarketBrief";
import { OwnerScenariosAndReviewsSection } from "@/components/sections/OwnerScenariosAndReviewsSection";
import { LocalTrustMirrorSection } from "@/components/sections/LocalTrustMirrorSection";
import {
  FaqJsonLd,
  HomepageRichSchemas,
  ImageLicenseJsonLd,
} from "@/components/seo/JsonLd";

const InteractiveSpineQuizSection = dynamic(() =>
  import("@/components/sections/InteractiveSpineQuizSection").then(
    (m) => m.InteractiveSpineQuizSection
  )
);
const InteractiveRoomVisualizerSection = dynamic(() =>
  import("@/components/sections/InteractiveRoomVisualizerSection").then(
    (m) => m.InteractiveRoomVisualizerSection
  )
);
const WoodCraftsmanshipInspector = dynamic(() =>
  import("@/components/sections/WoodCraftsmanshipInspector").then(
    (m) => m.WoodCraftsmanshipInspector
  )
);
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
const GlobalHeritageRoiSection = dynamic(() =>
  import("@/components/sections/GlobalHeritageRoiSection").then(
    (m) => m.GlobalHeritageRoiSection
  )
);
const DailySpineRitualBuilder = dynamic(() =>
  import("@/components/sections/DailySpineRitualBuilder").then(
    (m) => m.DailySpineRitualBuilder
  )
);
const PatentsLightboxSection = dynamic(() =>
  import("@/components/sections/PatentsLightboxSection").then(
    (m) => m.PatentsLightboxSection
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
const YearEndLeadMagnetSection = dynamic(() =>
  import("@/components/sections/YearEndLeadMagnetSection").then(
    (m) => m.YearEndLeadMagnetSection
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

const DIRECT_PAYMENT_HERO_NOTE: Record<Locale, string> = {
  en: "$0 due today • Direct payment details after confirmation",
  es: "$0 hoy • Datos de pago directo tras confirmar",
  fr: "0 $ aujourd'hui • Coordonnées de paiement après confirmation",
  de: "0 $ heute • Zahlungsdaten nach Bestätigung",
  pl: "0 zł/USD dziś • Dane do płatności po potwierdzeniu",
  nl: "$0 vandaag • Betaalgegevens na bevestiging",
  uk: "0 ₴ передоплати • Прямі реквізити після підтвердження",
  ru: "Без предоплаты • Прямые реквизиты после подтверждения",
};

function getHeroRegionPill(lang: Locale): string {
  if (IS_UKRAINE) {
    return lang === "ru" ? "Киевская мастерская • 1996" : "Київська майстерня • 1996";
  }
  if (IS_CANADA) {
    if (lang === "fr") return "Canada Direct • CAD";
    if (lang === "uk") return "Канада Direct • CAD";
    if (lang === "ru") return "Канада Direct • CAD";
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
  const faqs = getLocalizedFaqs(lang);
  const minDirectPrice = Math.min(...PRODUCTS.map((p) => p.directPriceUsd));
  const minHsaNet = calculateHsaPrice(minDirectPrice);
  const minInstallment = formatKlarnaBiWeekly(minDirectPrice, lang);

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
            url: "/images/authentic/hero-full-device-traction.jpg",
            caption: h.title,
          },
          {
            url: "/images/authentic/vyacheslav-evminov-founder.jpg",
            caption: "Vyacheslav Evminov — Patented Inclined Spine Decompression Method Founder (1996)",
          },
        ]}
      />

      {/* 1. HERO (Pre-rendered Static HTML + Interactive 6-Photo Gallery) */}
      <section className="regional-hero-bg relative overflow-hidden text-white">
        <div
          aria-hidden="true"
          className="regional-hero-motif pointer-events-none absolute inset-0"
        />
        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-6 px-4 py-6 sm:py-12 md:py-16 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-bold text-emerald-300 sm:px-3.5 sm:py-1.5 sm:text-xs">
                <Award className="h-3.5 w-3.5 shrink-0" />
                <span>{h.badge}</span>
              </span>
              <span className="inline-flex items-center rounded-full border border-amber-400/30 bg-amber-500/10 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-amber-200 sm:text-[11px]">
                {getHeroRegionPill(lang)}
              </span>
            </div>

            <h1 className="mt-3 break-words font-display text-[1.75rem] font-black leading-[1.13] tracking-tight sm:mt-5 sm:text-4xl lg:text-5xl">
              {h.title}{" "}
              <span className="text-emerald-400">{h.titleHighlight}</span>
            </h1>

            <p className="mt-3 max-w-2xl text-[14.5px] leading-relaxed text-slate-300 sm:mt-5 sm:text-lg">
              {h.subtitle}
            </p>

            <ul className="mt-4 grid gap-1.5 text-[13px] text-slate-200 sm:mt-6 sm:grid-cols-2 sm:gap-2.5 sm:text-sm">
              {h.trustItems.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-col gap-2.5 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
              <Link
                href={getLocalizedHref("/order/", lang)}
                data-track-location="hero_order_cta"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl bg-emerald-500 px-6 py-3.5 text-sm font-black text-slate-950 shadow-xl transition hover:bg-emerald-400 sm:w-auto"
              >
                <span>{h.ctaPrimary}</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </Link>
              <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
                <a
                  href="#calculator"
                  className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-1.5 rounded-2xl border border-white/25 bg-white/10 px-3.5 py-3 text-center text-xs font-bold text-white backdrop-blur transition hover:bg-white/20 sm:flex-none sm:px-5 sm:py-3.5 sm:text-sm"
                >
                  <span className="truncate">{h.ctaSecondary}</span>
                </a>
                <a
                  href={SITE_CONFIG.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track-location="hero_whatsapp"
                  className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-2xl bg-[#16A34A] px-3.5 py-3 text-xs font-extrabold text-white shadow-lg transition hover:bg-emerald-500 sm:px-4 sm:py-3.5 sm:text-sm"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={SITE_CONFIG.telegramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track-location="hero_telegram"
                  className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-2xl bg-[#229ED9] px-3.5 py-3 text-xs font-extrabold text-white shadow-lg transition hover:bg-[#1b8cc2] sm:px-4 sm:py-3.5 sm:text-sm"
                >
                  <TelegramIcon className="h-4 w-4 shrink-0" />
                  <span>Telegram</span>
                </a>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-300 sm:mt-6 sm:gap-x-5">
              <span>
                {h.startingFrom}{" "}
                <strong className="text-sm text-white">
                  {formatUSD(minDirectPrice, lang)}
                </strong>
              </span>
              {IS_UKRAINE ? (
                <>
                  <span className="font-semibold text-emerald-300">
                    {lang === "ru"
                      ? "• Петля Глиссона в подарок"
                      : "• Петля Гліссона у подарунок"}
                  </span>
                  <span>
                    {lang === "ru"
                      ? "Доставка 3–5 раб. дней • Наложенный платёж / ФОП"
                      : "Доставка 3–5 роб. днів • Накладений платіж / ФОП"}
                  </span>
                </>
              ) : IS_EUROPE ? (
                <>
                  <span className="font-semibold text-emerald-300">
                    {lang === "de"
                      ? "• 0 % EU-Zoll (HS 9506.91)"
                      : lang === "pl"
                      ? "• 0% Cła UE (HS 9506.91)"
                      : lang === "fr"
                      ? "• 0 % Droits UE (SH 9506.91)"
                      : lang === "es"
                      ? "• 0% Arancel UE (HS 9506.91)"
                      : lang === "nl"
                      ? "• 0% EU-recht (HS 9506.91)"
                      : lang === "uk"
                      ? "• 0% Мита ЄС (HS 9506.91)"
                      : lang === "ru"
                      ? "• 0% Пошлины ЕС (HS 9506.91)"
                      : "• 0% EU Duty (HS 9506.91)"}
                  </span>
                  <span>
                    {lang === "de"
                      ? "Lieferung 1–2 Wochen • EUR-Rechnung"
                      : lang === "pl"
                      ? "Dostawa 1–2 tyg. • Faktura EUR"
                      : lang === "fr"
                      ? "Livraison 1–2 sem. • Facture EUR"
                      : lang === "es"
                      ? "Entrega 1–2 sem. • Factura EUR"
                      : lang === "nl"
                      ? "Levering 1–2 wk • EUR-factuur"
                      : lang === "uk"
                      ? "Доставка 1–2 тижні • Інвойс EUR"
                      : lang === "ru"
                      ? "Доставка 1–2 нед. • Инвойс EUR"
                      : "Delivery 1–2 weeks • EUR Invoice"}
                  </span>
                </>
              ) : (
                <>
                  <Link
                    href={getLocalizedHref(
                      "/guides/hsa-fsa-spinal-decompression-lmn-guide/",
                      lang
                    )}
                    data-track-location="hero_hsa_guide"
                    className="underline decoration-emerald-400/60 underline-offset-2 hover:text-emerald-200"
                  >
                    {h.hsaSavedNote}:{" "}
                    <strong className="text-emerald-300">
                      ~{formatUSD(minHsaNet, lang)}
                    </strong>
                  </Link>
                  {IS_ONLINE_PAYMENT_LIVE ? (
                    <span>
                      {h.klarnaNote}{" "}
                      <strong className="text-white">{minInstallment}</strong>
                    </span>
                  ) : (
                    <span>{DIRECT_PAYMENT_HERO_NOTE[lang]}</span>
                  )}
                </>
              )}
            </div>
          </div>

          <div className="min-w-0 space-y-3 lg:col-span-6">
            <HeroShowcaseGallery lang={lang} />
            <a
              href="#videos"
              className="group flex min-h-[56px] items-center gap-3 rounded-2xl border border-emerald-400/30 bg-white/[0.07] p-2.5 pr-3.5 backdrop-blur-md transition hover:border-emerald-400/70 hover:bg-white/[0.12] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 sm:gap-3.5 sm:pr-4"
            >
              <span className="relative h-12 w-16 shrink-0 overflow-hidden rounded-xl border border-white/15 bg-slate-950 sm:w-20">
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
              <span className="shrink-0 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-300 sm:px-2.5 sm:py-1 sm:text-[11px]">
                {HERO_VIDEO_TEASER[lang].badge}
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* 2. FEATURED VIDEO SPOTLIGHT (Official @evminoviusa Method Demo & Setup Guide) */}
      <VideoSpotlightSection lang={lang} />

      {/* 2B. LOCAL MIRROR OF TRUST (Regional Home Setup, Hubs & Fulfillment) */}
      <LocalTrustMirrorSection lang={lang} />

      {/* 3. 8-CARD CLINICAL PATHWAYS ROUTER */}
      <ClinicalPathwaysNav lang={lang} />

      {/* 3B. INTERACTIVE 60-SECOND SPINE COMFORT & FIT QUIZ */}
      <InteractiveSpineQuizSection lang={lang} />

      {/* 3. PRODUCT CATALOG */}
      <ProductCatalogSection lang={lang} />

      {/* 3C. INTERACTIVE ROOM & WALL VISUALIZER */}
      <InteractiveRoomVisualizerSection lang={lang} />

      {/* 3D. WOOD CRAFTSMANSHIP STUDIO HOTSPOT INSPECTOR */}
      <WoodCraftsmanshipInspector lang={lang} />

      {/* 4. BIOMECHANICAL CALCULATOR */}
      <section id="calculator" className="regional-tint-band py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="max-w-3xl">
            <h2 className="font-display text-3xl font-black tracking-tight text-slate-950 md:text-4xl">
              {s.calculatorTitle}
            </h2>
            <p className="mt-3 text-base text-slate-600">{s.calculatorSubtitle}</p>
          </div>
          <div className="mt-8">
            <BiomechanicalCalculator lang={lang} />
          </div>
        </div>
      </section>

      {/* 5. WHY NOT INVERSION? */}
      <section id="compare" className="mx-auto max-w-7xl px-4 py-16">
        <div className="max-w-3xl">
          <h2 className="font-display text-3xl font-black tracking-tight text-slate-950 md:text-4xl">
            {s.compareTitle}
          </h2>
          <p className="mt-3 text-base text-slate-600">{s.compareSubtitle}</p>
        </div>

        <InversionVisualComparison lang={lang} />

        <div className="mt-8 overflow-x-auto rounded-3xl border border-slate-200 shadow-sm">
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

        <div className="mt-6 flex flex-wrap gap-2.5">
          {COMPARISONS.map((raw) => {
            const c = getLocalizedComparison(raw, lang);
            return (
              <Link
                key={c.slug}
                href={getLocalizedHref(`/compare/${c.slug}/`, lang)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-bold text-slate-800 transition hover:border-teal-600 hover:text-teal-700"
              >
                <span>{c.shortTitle}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            );
          })}
        </div>
      </section>

      {/* 6. GLOBAL HERITAGE + ROI CALCULATOR */}
      <GlobalHeritageRoiSection lang={lang} />

      {/* 7. ATHLETES, DESK WORKERS, NURSES & TACTICAL */}
      <AthleteAndDeskSection lang={lang} />

      {/* 8. "SPINE TOOTHBRUSH" KIDS & FAMILY POSTURE */}
      <PediatricFamilySection lang={lang} />

      {/* 9. FOUNDER STORY & 30-DAY ONBOARDING */}
      <FounderAndOnboardingSection lang={lang} />

      {/* 10. 16" US STUD MOUNTING & CRAFTSMANSHIP */}
      <MountingAndCraftsmanshipSection lang={lang} />

      {/* 11. PROBLEM-AWARE SPINE GOALS HUB */}
      <section className="bg-[#0B1628] py-16 text-white">
        <div className="mx-auto max-w-7xl px-4">
          <div className="max-w-3xl">
            <h2 className="font-display text-3xl font-black tracking-tight md:text-4xl">
              {s.conditionsTitle}
            </h2>
            <p className="mt-3 text-base text-slate-300">{s.conditionsSubtitle}</p>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CONDITIONS.map((raw) => {
              const cond = getLocalizedCondition(raw, lang);
              return (
                <Link
                  key={cond.slug}
                  href={getLocalizedHref(`/conditions/${cond.slug}/`, lang)}
                  className="group flex flex-col rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:border-emerald-400/50 hover:bg-white/10"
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

      {/* 11B. INTERACTIVE 10-MINUTE DAILY SPINE RITUAL BUILDER */}
      <DailySpineRitualBuilder lang={lang} />

      {/* 12. 20 AUTHENTIC EXERCISE PROTOCOLS */}
      <section id="gallery" className="regional-tint-band py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="max-w-3xl">
            <h2 className="font-display text-3xl font-black tracking-tight text-slate-950 md:text-4xl">
              {s.galleryTitle}
            </h2>
            <p className="mt-3 text-base text-slate-600">{s.gallerySubtitle}</p>
          </div>
          <div className="mt-8">
            <ExerciseGallerySection lang={lang} />
          </div>
        </div>
      </section>

      {/* 14. PATENT SCAN LIGHTBOX */}
      <PatentsLightboxSection
        lang={lang}
        title={s.patentsTitle}
        subtitle={s.patentsSubtitle}
      />

      {/* 14B. REGIONAL COMMERCE, BENEFITS & MOUNTING BRIEF (US vs CANADA) */}
      <div className="mx-auto max-w-7xl px-4 pb-8">
        <RegionalMarketBrief
          silo="product"
          slug="3-piece-travel-board"
          lang={lang}
        />
      </div>

      {/* 15. 50-STATE US / 13-PROVINCE CA SHIPPING ESTIMATOR */}
      <InteractiveUsDeliverySection
        lang={lang}
        title={s.shippingTitle}
        subtitle={s.shippingSubtitle}
      />

      {/* 16. REAL OWNER SCENARIOS */}
      <OwnerScenariosAndReviewsSection lang={lang} />

      {/* 16B. 30-YEAR VERIFIED OWNER REVIEWS (4.9/5 HERITAGE) */}
      <VerifiedReviewsSection lang={lang} />

      {/* 17. KNOWLEDGE GUIDES */}
      <section className="regional-tint-band py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-3xl">
              <h2 className="font-display text-3xl font-black tracking-tight text-slate-950 md:text-4xl">
                {s.guidesTitle}
              </h2>
              <p className="mt-3 text-base text-slate-600">{s.guidesSubtitle}</p>
            </div>
            <Link
              href={getLocalizedHref("/guides/", lang)}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-teal-700 hover:underline"
            >
              <span>{extra.allClinicalGuides}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {GUIDES.slice(-6)
              .reverse()
              .map((raw) => {
              const g = getLocalizedGuide(raw, lang);
              return (
                <article
                  key={g.slug}
                  className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-lg"
                >
                  <div className="relative aspect-[16/10] w-full bg-slate-100">
                    <OptimizedImage
                      src={g.heroImage}
                      alt={g.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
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
                    <p className="mt-2 line-clamp-3 flex-1 text-xs leading-relaxed text-slate-600">
                      {g.excerpt}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 18. 15-QUESTION LONG-TAIL FAQ */}
      <section id="faq" className="mx-auto max-w-4xl px-4 py-16">
        <h2 className="font-display text-3xl font-black tracking-tight text-slate-950 md:text-4xl">
          {s.faqTitle}
        </h2>
        <p className="mt-3 text-base text-slate-600">{s.faqSubtitle}</p>

        <div className="mt-8 space-y-3">
          {faqs.map((item) => (
            <details
              key={item.question}
              className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
            >
              <summary className="cursor-pointer list-none font-display text-base font-bold text-slate-950">
                {item.question}
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* 18B. PRE-STRIPE CLEVER LEAD MAGNET: FREE LMN KIT + NEW YEAR VIP PRIORITY */}
      <YearEndLeadMagnetSection lang={lang} />

      {/* 19. FINAL CTA */}
      <section className="bg-gradient-to-r from-[#023373] via-teal-800 to-[#0B1628] py-16 text-white">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 px-4 text-center md:flex-row md:text-left">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-black">{s.finalCtaTitle}</h2>
            <p className="mt-2 text-sm text-teal-100">{s.finalCtaSubtitle}</p>
          </div>
          <Link
            href={getLocalizedHref("/order/", lang)}
            data-track-location="home_bottom_order_cta"
            className="inline-flex shrink-0 items-center gap-2 rounded-2xl bg-emerald-400 px-7 py-4 text-sm font-black text-slate-950 shadow-xl transition hover:bg-emerald-300"
          >
            <ShieldCheck className="h-5 w-5" />
            <span>{s.finalCtaButton}</span>
          </Link>
        </div>
      </section>
    </>
  );
}
