"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Award, ExternalLink, MapPin, Star } from "lucide-react";
import { Locale } from "@/i18n/types";
import {
  CenterBranchId,
  formatLocalizedPublishedRelative,
  GLOBAL_BRAND_RATING,
  PRODUCT_RATING_SUMMARY,
  ReviewSegment,
  VERIFIED_REVIEWS,
} from "@/data/reviews";
import { getLocalizedHref } from "@/lib/url";

type ReviewFilter = "all" | ReviewSegment | CenterBranchId;

const REVIEWS_UI: Record<
  Locale,
  {
    badge: string;
    heading: string;
    subtitle: string;
    ratingOutOf: string;
    totalVerifiedLabel: string;
    provenBanner: string;
    star5Label: string;
    star4Label: string;
    starsAriaOutOf5: string;
    verifyOnMaps: string;
    originalLabel: string;
    translatedLabel: string;
    sourceAttribution: string;
    shareCta: string;
    filters: Record<ReviewFilter, string>;
  }
> = {
  en: {
    badge: "30 Years of Physical Centers & Verified Evaluations (1996–2026)",
    heading: "4.9 ★ Verified Evaluations & Official Evminov Stores",
    subtitle:
      "Unmodified 5★ client evaluations across official Evminov methodology centers & stores (296+ verified evaluations). Click any review badge to inspect directly on Google Maps.",
    ratingOutOf: "/ 5.0",
    totalVerifiedLabel: "verified evaluations & official stores",
    provenBanner: "Source: Official Stores & Google Maps Profiles • 4 Odesa Branches",
    star5Label: "5 Stars",
    star4Label: "4 Stars",
    starsAriaOutOf5: "out of 5 stars",
    verifyOnMaps: "Verify on Google Maps",
    originalLabel: "Original review on Google Maps",
    translatedLabel: "Translated from Google Maps review",
    sourceAttribution: "Every quote above comes from a public 5★ review on official Evminov Center Google Maps profiles.",
    shareCta: "Already Own an Evminov Board? Explore Your Owner Portal →",
    filters: {
      all: "All 16 Reviews",
      "back-comfort": "Back & Lumbar Comfort",
      "posture-family": "Posture & Family",
      "massage-instructors": "Instructors & Massage",
      "odesa-prymorskyi": "Prymorskyi (4.9★)",
      "odesa-tairova": "Tairova (4.5★)",
      "odesa-cheremushky": "Cheremushky (4.5★)",
      "odesa-kotovskoho": "Kotovskoho (4.7★)",
    },
  },
  es: {
    badge: "30 Años, Evaluaciones Verificadas y Tiendas Oficiales (1996–2026)",
    heading: "4.9 ★ Evaluaciones Verificadas y Tiendas Oficiales Evminov",
    subtitle:
      "Opiniones reales de 5★ en tiendas oficiales y 4 centros físicos Evminov (296+ evaluaciones verificadas). Haz clic en cualquier enlace para comprobar la ficha en Google Maps.",
    ratingOutOf: "/ 5.0",
    totalVerifiedLabel: "evaluaciones verificadas y tiendas oficiales",
    provenBanner: "Fuente: Tiendas Oficiales y Perfiles Google Maps (4 sedes)",
    star5Label: "5 Estrellas",
    star4Label: "4 Estrellas",
    starsAriaOutOf5: "de 5 estrellas",
    verifyOnMaps: "Verificar en Google Maps",
    originalLabel: "Reseña original en Google Maps",
    translatedLabel: "Traducido de reseña de Google Maps",
    sourceAttribution: "Cada testimonio proviene de una reseña pública de 5★ en perfiles oficiales de Google Maps.",
    shareCta: "¿Ya tienes tu Tabla Evminov? Abrir Portal de Propietarios →",
    filters: {
      all: "Las 16 Reseñas",
      "back-comfort": "Espalda y Lumbar",
      "posture-family": "Postura y Familia",
      "massage-instructors": "Instructores y Masaje",
      "odesa-prymorskyi": "Prymorskyi (4.9★)",
      "odesa-tairova": "Tairova (4.5★)",
      "odesa-cheremushky": "Cheremushky (4.5★)",
      "odesa-kotovskoho": "Kotovskoho (4.7★)",
    },
  },
  fr: {
    badge: "30 Ans, Évaluations Vérifiées & Boutiques Officielles (1996–2026)",
    heading: "4,9 ★ Évaluations Vérifiées & Centres Officiels Evminov",
    subtitle:
      "Avis clients 5★ issus de boutiques officielles et de 4 centres physiques Evminov (296+ évaluations vérifiées). Cliquez sur le lien pour vérifier sur Google Maps.",
    ratingOutOf: "/ 5.0",
    totalVerifiedLabel: "évaluations vérifiées & boutiques officielles",
    provenBanner: "Source : Boutiques Officielles & Fiches Google Maps (4 centres)",
    star5Label: "5 Étoiles",
    star4Label: "4 Étoiles",
    starsAriaOutOf5: "sur 5 étoiles",
    verifyOnMaps: "Vérifier sur Google Maps",
    originalLabel: "Avis d'origine sur Google Maps",
    translatedLabel: "Traduit depuis l'avis Google Maps",
    sourceAttribution: "Chaque témoignage provient d'un avis public 5★ vérifiable sur Google Maps.",
    shareCta: "Vous possédez déjà une planche ? Accéder au Portail →",
    filters: {
      all: "Tous les 16 Avis",
      "back-comfort": "Dos & Lombaires",
      "posture-family": "Posture & Famille",
      "massage-instructors": "Coachs & Massage",
      "odesa-prymorskyi": "Prymorskyi (4.9★)",
      "odesa-tairova": "Tairova (4.5★)",
      "odesa-cheremushky": "Cheremushky (4.5★)",
      "odesa-kotovskoho": "Kotovskoho (4.7★)",
    },
  },
  de: {
    badge: "30 Jahre, Verifizierte Bewertungen & Offizielle Shops (1996–2026)",
    heading: "4,9 ★ Verifizierte Bewertungen & Offizielle Ewminow-Standorte",
    subtitle:
      "Echte 5★-Kundenbewertungen über offizielle Shops und 4 physische Ewminow-Zentren (296+ verifizierte Bewertungen). Jeder Eintrag führt direkt zu Google Maps.",
    ratingOutOf: "/ 5.0",
    totalVerifiedLabel: "verifizierte Bewertungen & offizielle Standorte",
    provenBanner: "Quelle: Offizielle Shops & Google-Maps-Profile (4 Standorte)",
    star5Label: "5 Sterne",
    star4Label: "4 Sterne",
    starsAriaOutOf5: "von 5 Sternen",
    verifyOnMaps: "Auf Google Maps prüfen",
    originalLabel: "Originalbewertung auf Google Maps",
    translatedLabel: "Übersetzt aus Google-Maps-Rezension",
    sourceAttribution: "Jedes Zitat stammt aus einer öffentlichen 5★-Bewertung auf Google Maps.",
    shareCta: "Bereits ein Evminov Board? Zum Besitzer-Portal →",
    filters: {
      all: "Alle 16 Bewertungen",
      "back-comfort": "Rücken & Lendenbereich",
      "posture-family": "Haltung & Familie",
      "massage-instructors": "Trainer & Massage",
      "odesa-prymorskyi": "Prymorskyj (4.9★)",
      "odesa-tairova": "Tairowa (4.5★)",
      "odesa-cheremushky": "Tscheremuschky (4.5★)",
      "odesa-kotovskoho": "Kotowskoho (4.7★)",
    },
  },
  pl: {
    badge: "30 Lat Centrów Stacjonarnych i Zweryfikowanych Ocen (1996–2026)",
    heading: "4,9 ★ Zweryfikowane Oceny i Oficjalne Sklepy Jewminowa",
    subtitle:
      "Autentyczne opinie klientów 5★ z oficjalnych sklepów i 4 stacjonarnych centrów metody Jewminowa (296+ zweryfikowanych ocen). Kliknij link, aby sprawdzić profil w Google Maps.",
    ratingOutOf: "/ 5.0",
    totalVerifiedLabel: "zweryfikowanych ocen i oficjalnych sklepów",
    provenBanner: "Źródło: Oficjalne Sklepy i Profile Google Maps • 4 Oddziały",
    star5Label: "5 Gwiazdek",
    star4Label: "4 Gwiazdki",
    starsAriaOutOf5: "na 5 gwiazdek",
    verifyOnMaps: "Sprawdź w Google Maps",
    originalLabel: "Oryginalna opinia w Google Maps",
    translatedLabel: "Przetłumaczono z opinii Google Maps",
    sourceAttribution: "Każdy cytat pochodzi z publicznej recenzji 5★ na oficjalnych profilach Centrum Jewminowa w Google Maps.",
    shareCta: "Masz już Deskę Jewminowa? Otwórz Portal Właściciela →",
    filters: {
      all: "Wszystkie 16 Opinii",
      "back-comfort": "Plecy i Lędźwia",
      "posture-family": "Postawa i Rodzina",
      "massage-instructors": "Instruktorzy i Masaż",
      "odesa-prymorskyi": "Prymorski (4.9★)",
      "odesa-tairova": "Tairowa (4.5★)",
      "odesa-cheremushky": "Czeremuszki (4.5★)",
      "odesa-kotovskoho": "Kotowskiego (4.7★)",
    },
  },
  nl: {
    badge: "30 Jaar Fysieke Centra & Geverifieerde Beoordelingen (1996–2026)",
    heading: "4,9 ★ Geverifieerde Beoordelingen & Officiële Evminov Winkels",
    subtitle:
      "Ongewijzigde 5★ klantbeoordelingen bij officiële winkels en 4 fysieke Evminov-centra (296+ geverifieerde reviews). Klik op een review om direct op Google Maps te controleren.",
    ratingOutOf: "/ 5.0",
    totalVerifiedLabel: "geverifieerde beoordelingen & officiële winkels",
    provenBanner: "Bron: Officiële Winkels & Google Maps-profielen • 4 Vestigingen",
    star5Label: "5 Sterren",
    star4Label: "4 Sterren",
    starsAriaOutOf5: "van de 5 sterren",
    verifyOnMaps: "Bekijk op Google Maps",
    originalLabel: "Originele review op Google Maps",
    translatedLabel: "Vertaald uit Google Maps-review",
    sourceAttribution: "Elk citaat boven komt uit een openbare 5★-beoordeling op officiële Google Maps-profielen van Evminov Centra.",
    shareCta: "Heeft u al een Evminov Board? Open uw Eigenaarsportaal →",
    filters: {
      all: "Alle 16 Reviews",
      "back-comfort": "Rug & Lendencomfort",
      "posture-family": "Houding & Gezin",
      "massage-instructors": "Instructeurs & Massage",
      "odesa-prymorskyi": "Prymorskyi (4.9★)",
      "odesa-tairova": "Tairova (4.5★)",
      "odesa-cheremushky": "Cheremushky (4.5★)",
      "odesa-kotovskoho": "Kotovskoho (4.7★)",
    },
  },
  uk: {
    badge: "30 років практики, перевірені оцінки та офіційні представництва (1996–2026)",
    heading: "4.9 ★ — Перевірені оцінки та офіційні магазини Євмінова",
    subtitle:
      "Живі 5★ відгуки відвідувачів з офіційних магазинів і 4 фізичних філій Центру Євмінова (296+ перевірених оцінок). Кожен відгук веде прямо на профіль у Google Maps.",
    ratingOutOf: "/ 5.0",
    totalVerifiedLabel: "перевірені оцінки та офіційні представництва",
    provenBanner: "Джерело: офіційні представництва та профілі Google Maps • 4 філії в Одесі",
    star5Label: "5 зірок",
    star4Label: "4 зірки",
    starsAriaOutOf5: "з 5 зірок",
    verifyOnMaps: "Перевірити в Google Maps",
    originalLabel: "Оригінальний відгук з Google Maps",
    translatedLabel: "Перекладено з відгуку Google Maps",
    sourceAttribution: "Усі відгуки нижче взяті без вигадок із публічних профілів філій Центру Євмінова у Google Maps.",
    shareCta: "Уже замовили Профілактор? Перейти в Кабінет Власника →",
    filters: {
      all: "Усі 16 відгуків",
      "back-comfort": "Спина та поперек",
      "posture-family": "Постава і родина",
      "massage-instructors": "Тренери ЛФК і масаж",
      "odesa-prymorskyi": "Приморський (4.9★)",
      "odesa-tairova": "Таїрова (4.5★)",
      "odesa-cheremushky": "Черемушки (4.5★)",
      "odesa-kotovskoho": "Котовського (4.7★)",
    },
  },
  ru: {
    badge: "30 лет практики, проверенные оценки и официальные магазины (1996–2026)",
    heading: "4.9 ★ — Проверенные оценки и официальные магазины Евминова",
    subtitle:
      "Живые 5★ отзывы клиентов официальных магазинов и 4 физических филиалов Центра Евминова (296+ проверенных оценок). У каждого отзыва есть прямая ссылка на Google Maps.",
    ratingOutOf: "/ 5.0",
    totalVerifiedLabel: "проверенные оценки и официальные магазины",
    provenBanner: "Источник: официальные магазины и профили Google Maps • 4 филиала в Одессе",
    star5Label: "5 звёзд",
    star4Label: "4 звезды",
    starsAriaOutOf5: "из 5 звёзд",
    verifyOnMaps: "Проверить на Google Maps",
    originalLabel: "Оригинальный отзыв на Google Maps",
    translatedLabel: "Переведено из отзыва на Google Maps",
    sourceAttribution: "Все отзывы ниже взяты без изменений из публичных профилей филиалов Центра Евминова на Google Maps.",
    shareCta: "Уже приобрели Профилактор? Перейти в Кабинет Владельца →",
    filters: {
      all: "Все 16 отзывов",
      "back-comfort": "Спина и поясница",
      "posture-family": "Осанка и семья",
      "massage-instructors": "Тренеры ЛФК и массаж",
      "odesa-prymorskyi": "Приморский (4.9★)",
      "odesa-tairova": "Таирова (4.5★)",
      "odesa-cheremushky": "Черёмушки (4.5★)",
      "odesa-kotovskoho": "Котовского (4.7★)",
    },
  },
};

const REVIEWS_TOGGLE_COPY: Record<Locale, { showAll: string; showFewer: string }> = {
  en: { showAll: "Show all reviews", showFewer: "Show fewer reviews" },
  es: { showAll: "Ver todas las reseñas", showFewer: "Ver menos reseñas" },
  fr: { showAll: "Voir tous les avis", showFewer: "Afficher moins d'avis" },
  de: { showAll: "Alle Bewertungen anzeigen", showFewer: "Weniger anzeigen" },
  pl: { showAll: "Pokaż wszystkie opinie", showFewer: "Pokaż mniej" },
  nl: { showAll: "Alle beoordelingen tonen", showFewer: "Minder tonen" },
  uk: { showAll: "Показати всі відгуки", showFewer: "Згорнути відгуки" },
  ru: { showAll: "Показать все отзывы", showFewer: "Свернуть отзывы" },
};

export function VerifiedReviewsSection({
  lang,
  productSlug,
  compactHome = false,
}: {
  lang: Locale;
  productSlug?: "3-piece-travel-board" | "2-piece-folding-board" | string;
  compactHome?: boolean;
}) {
  const ui = REVIEWS_UI[lang];
  const toggleUi = REVIEWS_TOGGLE_COPY[lang];
  const [filter, setFilter] = useState<ReviewFilter>("all");
  const [showAll, setShowAll] = useState(false);

  const stats =
    productSlug && productSlug in PRODUCT_RATING_SUMMARY
      ? PRODUCT_RATING_SUMMARY[
          productSlug as "3-piece-travel-board" | "2-piece-folding-board"
        ]
      : GLOBAL_BRAND_RATING;

  const filteredReviews = VERIFIED_REVIEWS.filter((r) => {
    if (filter === "all") return true;
    if (filter.startsWith("odesa-")) return r.branchId === filter;
    return r.segment === filter;
  });

  const visibleReviews =
    compactHome && !showAll ? filteredReviews.slice(0, 4) : filteredReviews;
  const hasMore = compactHome && filteredReviews.length > 4;

  const filterKeys: ReviewFilter[] = [
    "all",
    "back-comfort",
    "posture-family",
    "massage-instructors",
    "odesa-prymorskyi",
    "odesa-tairova",
    "odesa-cheremushky",
    "odesa-kotovskoho",
  ];

  return (
    <section
      id="verified-reviews"
      className={`mx-auto max-w-7xl px-4 ${compactHome ? "py-12" : "py-14 sm:py-16"}`}
    >
      {/* Top Google Maps Rating Summary Card */}
      <div className="rounded-3xl border border-amber-200/80 bg-gradient-to-br from-slate-950 via-[#0B1F3A] to-[#0D3B46] p-6 text-white shadow-xl sm:p-8">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-amber-300">
              <Award className="h-3.5 w-3.5 shrink-0" />
              <span>{ui.badge}</span>
            </span>
            <h2 className="mt-3 font-display text-2xl font-black tracking-tight sm:text-3xl md:text-4xl">
              {ui.heading}
            </h2>
            <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
              {ui.subtitle}
            </p>
          </div>

          <div className="min-w-0 rounded-2xl border border-white/10 bg-white/[0.06] p-5 backdrop-blur-sm lg:col-span-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="flex items-baseline gap-1.5">
                  <span className="font-display text-4xl font-black text-white">
                    {stats.ratingValue}
                  </span>
                  <span className="text-sm font-bold text-slate-300">
                    {ui.ratingOutOf}
                  </span>
                </div>
                <div
                  className="mt-1 flex items-center gap-1 text-amber-400"
                  aria-label={`${stats.ratingValue} ${ui.starsAriaOutOf5}`}
                >
                  {[0, 1, 2, 3, 4].map((idx) => (
                    <Star key={idx} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="mt-1.5 text-xs font-semibold text-slate-300">
                  {stats.reviewCount}+ {ui.totalVerifiedLabel}
                </p>
              </div>

              <div className="min-w-[140px] flex-1 space-y-2 text-xs">
                <div>
                  <div className="flex justify-between font-bold text-slate-200">
                    <span>{ui.star5Label}</span>
                    <span>{GLOBAL_BRAND_RATING.fiveStarPct}%</span>
                  </div>
                  <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-amber-400"
                      style={{ width: `${GLOBAL_BRAND_RATING.fiveStarPct}%` }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between font-bold text-slate-300">
                    <span>{ui.star4Label}</span>
                    <span>{GLOBAL_BRAND_RATING.fourStarPct}%</span>
                  </div>
                  <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-emerald-400"
                      style={{ width: `${GLOBAL_BRAND_RATING.fourStarPct}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
            <p className="mt-3 border-t border-white/10 pt-2.5 text-[11px] font-bold text-emerald-300">
              ✓ {ui.provenBanner}
            </p>
          </div>
        </div>
      </div>

      {/* Interactive Filter Pills */}
      <div className="no-scrollbar mt-6 flex max-w-full gap-2 overflow-x-auto pb-1">
        {filterKeys.map((fk) => {
          const active = filter === fk;
          return (
            <button
              key={fk}
              type="button"
              onClick={() => setFilter(fk)}
              aria-pressed={active}
              className={`min-h-[42px] shrink-0 cursor-pointer rounded-full border px-4 py-2 text-xs font-bold transition ${
                active
                  ? "border-slate-950 bg-slate-950 text-white shadow-xs"
                  : "border-slate-200 bg-white text-slate-700 hover:border-teal-600 hover:text-slate-950"
              }`}
            >
              {ui.filters[fk]}
            </button>
          );
        })}
      </div>

      {/* Review Cards (Horizontal snap carousel on mobile when compactHome & !showAll) */}
      <div
        className={`mt-6 ${
          compactHome && !showAll
            ? "no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:pb-0"
            : "grid gap-5 md:grid-cols-2"
        }`}
      >
        {visibleReviews.map((review) => {
          const item = review.copy[lang];
          return (
            <article
              key={review.id}
              className={`flex flex-col rounded-3xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-amber-300 hover:shadow-md sm:p-6 ${
                compactHome && !showAll
                  ? "w-[84vw] max-w-[340px] shrink-0 snap-start md:w-auto md:max-w-none"
                  : ""
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <span className="inline-flex items-center gap-0.5 text-amber-500">
                    {[0, 1, 2, 3, 4].map((idx) => (
                      <Star
                        key={idx}
                        className="h-4 w-4 fill-amber-400 text-amber-400"
                      />
                    ))}
                  </span>
                  <a
                    href={review.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-extrabold text-emerald-800 transition hover:bg-emerald-100"
                  >
                    <MapPin className="h-3 w-3" />
                    <span>Google Maps</span>
                    <ExternalLink className="h-2.5 w-2.5" />
                  </a>
                </div>
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-700">
                  {item.angleBadge}
                </span>
              </div>

              <h3 className="mt-3 font-display text-base font-black text-slate-950 sm:text-lg">
                “{item.headline}”
              </h3>
              <p className="mt-2 flex-1 whitespace-pre-line text-sm leading-relaxed text-slate-600">
                {item.body}
              </p>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs">
                <div>
                  <p className="font-extrabold text-slate-950">
                    <a
                      href={review.authorMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline"
                    >
                      {item.authorName}
                    </a>{" "}
                    <span className="font-medium text-slate-500">
                      • {formatLocalizedPublishedRelative(review.publishedRelative, lang)}
                    </span>
                  </p>
                  <p className="mt-0.5 font-semibold text-teal-800">{item.branchLabel}</p>
                  <p className="mt-0.5 text-[11px] text-slate-400">
                    {item.isTranslated ? ui.translatedLabel : ui.originalLabel}
                  </p>
                </div>
                <a
                  href={review.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-[11px] font-extrabold text-teal-800 transition hover:border-teal-600 hover:bg-teal-50"
                >
                  <span>{ui.verifyOnMaps}</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </article>
          );
        })}
      </div>

      <p className="mt-5 text-center text-xs text-slate-500">{ui.sourceAttribution}</p>

      <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
        {hasMore && (
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-2xl bg-slate-950 px-5 py-2.5 text-xs font-extrabold text-white shadow-xs transition hover:bg-teal-800"
          >
            <span>
              {showAll
                ? toggleUi.showFewer
                : `${toggleUi.showAll} (${filteredReviews.length})`}
            </span>
          </button>
        )}
        <Link
          href={getLocalizedHref("/portal/", lang)}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-2xl border border-slate-300 bg-white px-5 py-2.5 text-xs font-extrabold text-slate-900 shadow-xs transition hover:border-teal-700 hover:text-teal-800"
        >
          <span>{ui.shareCta}</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
