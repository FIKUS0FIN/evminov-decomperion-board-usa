"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Award, CheckCircle2, Star } from "lucide-react";
import { Locale } from "@/i18n/types";
import {
  GLOBAL_BRAND_RATING,
  PRODUCT_RATING_SUMMARY,
  ReviewSegment,
  VERIFIED_REVIEWS,
} from "@/data/reviews";
import { getLocalizedHref } from "@/lib/url";

type ReviewFilter =
  | "all"
  | "3-piece-travel-board"
  | "2-piece-folding-board"
  | ReviewSegment;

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
    verifiedBuyer: string;
    shareCta: string;
    filters: Record<ReviewFilter, string>;
  }
> = {
  en: {
    badge: "30 Years of Proven Owner Satisfaction (1996–2026)",
    heading: "4.9 ★ Rated by Real Evminov Owners Across North America",
    subtitle:
      "Consistent 4.9 / 5 evaluations across families, CDL drivers, software engineers, clinicians, and strength athletes using our patented Carpathian pine decompression system.",
    ratingOutOf: "/ 5.0",
    totalVerifiedLabel: "verified evaluations",
    provenBanner: "30-Year Heritage • US & EU Patented",
    star5Label: "5 Stars",
    star4Label: "4 Stars",
    verifiedBuyer: "Verified Owner",
    shareCta: "Own an Evminov Board? Submit Your Review & Routine →",
    filters: {
      all: "All Reviews",
      "3-piece-travel-board": "3-Piece Flagship",
      "2-piece-folding-board": "2-Piece Compact",
      "drivers-tactical": "CDL & Tactical",
      "it-medical": "IT & Clinicians",
      "athletes-family": "Athletes & Family",
    },
  },
  es: {
    badge: "30 Años de Reseñas Sobresalientes (1996–2026)",
    heading: "Calificación 4.9 ★ por Propietarios Reales en EE. UU. y Canadá",
    subtitle:
      "Evaluaciones consistentes de 4.9 / 5 entre familias, conductores CDL, ingenieros, dentistas y deportistas que usan el método original desde 1996.",
    ratingOutOf: "/ 5.0",
    totalVerifiedLabel: "reseñas verificadas",
    provenBanner: "30 Años de Trayectoria • Patentado",
    star5Label: "5 Estrellas",
    star4Label: "4 Estrellas",
    verifiedBuyer: "Propietario Verificado",
    shareCta: "¿Ya tienes tu Tabla Evminov? Comparte tu Reseña →",
    filters: {
      all: "Todas",
      "3-piece-travel-board": "3 Piezas (245 cm)",
      "2-piece-folding-board": "2 Piezas Compacta",
      "drivers-tactical": "Conductores y Táctico",
      "it-medical": "IT y Clínicos",
      "athletes-family": "Deporte y Familia",
    },
  },
  fr: {
    badge: "30 Ans de Satisfaction Prouvée (1996–2026)",
    heading: "Noté 4.9 ★ par les Propriétaires Evminov en Amérique du Nord",
    subtitle:
      "Évaluations constantes à 4.9 / 5 parmi les familles, chauffeurs longue distance, développeurs, dentistes et sportifs utilisant nos planches en pin des Carpates.",
    ratingOutOf: "/ 5.0",
    totalVerifiedLabel: "avis vérifiés",
    provenBanner: "30 Ans d'Héritage • Breveté US & UE",
    star5Label: "5 Étoiles",
    star4Label: "4 Étoiles",
    verifiedBuyer: "Propriétaire Vérifié",
    shareCta: "Vous possédez une planche ? Partagez votre avis →",
    filters: {
      all: "Tous les Avis",
      "3-piece-travel-board": "3 Pièces (245 cm)",
      "2-piece-folding-board": "2 Pièces Compacte",
      "drivers-tactical": "Chauffeurs & Tactique",
      "it-medical": "IT & Praticiens",
      "athletes-family": "Sport & Famille",
    },
  },
  de: {
    badge: "30 Jahre Bewährte Kundenzufriedenheit (1996–2026)",
    heading: "4.9 ★ Bewertung durch echte Evminov-Besitzer in Nordamerika",
    subtitle:
      "Durchgehend 4.9 / 5 Sterne von Familien, Fernfahrern, Software-Ingenieuren, Zahnärzten und Kraftsportlern auf unseren handgefertigten Karpaten-Kiefer-Boards.",
    ratingOutOf: "/ 5.0",
    totalVerifiedLabel: "verifizierte Bewertungen",
    provenBanner: "30 Jahre Erfahrung • Patentiert",
    star5Label: "5 Sterne",
    star4Label: "4 Sterne",
    verifiedBuyer: "Verifizierter Besitzer",
    shareCta: "Eigenes Evminov Board? Erfahrung teilen →",
    filters: {
      all: "Alle Bewertungen",
      "3-piece-travel-board": "3-teilig Vollformat",
      "2-piece-folding-board": "2-teilig Kompakt",
      "drivers-tactical": "Fahrer & Einsatzkräfte",
      "it-medical": "IT & Medizin",
      "athletes-family": "Sport & Familie",
    },
  },
  uk: {
    badge: "30 років найвищої довіри та відгуків (1996–2026)",
    heading: "Оцінка 4.9 ★ від реальних власників Профілактора Євмінова",
    subtitle:
      "Стабільно високі оцінки від родин, далекобійників, ІТ-спеціалістів, стоматологів, ветеранів та атлетів у США й Канаді, які займаються на оригінальному полотні з 1996 року.",
    ratingOutOf: "/ 5.0",
    totalVerifiedLabel: "перевірених оцінок",
    provenBanner: "30 років практики • Патенти США та ЄС",
    star5Label: "5 зірок",
    star4Label: "4 зірки",
    verifiedBuyer: "Перевірений власник",
    shareCta: "Уже користуєтесь Профілактором? Залиште відгук →",
    filters: {
      all: "Усі відгуки",
      "3-piece-travel-board": "Модель із 3-х частин",
      "2-piece-folding-board": "Компактна з 2-х частин",
      "drivers-tactical": "Водії та тактика",
      "it-medical": "ІТ та лікарі",
      "athletes-family": "Спорт і родина",
    },
  },
  ru: {
    badge: "30 лет высочайших отзывов и доверия (1996–2026)",
    heading: "Оценка 4.9 ★ от реальных владельцев Профилактора Евминова",
    subtitle:
      "Стабильно высокие оценки от семей, дальнобойщиков, ИТ-инженеров, стоматологов, ветеранов и спортсменов в США и Канаде, которые доверяют оригинальной методике с 1996 года.",
    ratingOutOf: "/ 5.0",
    totalVerifiedLabel: "проверенных оценок",
    provenBanner: "30 лет практики • Патенты США и ЕС",
    star5Label: "5 звёзд",
    star4Label: "4 звезды",
    verifiedBuyer: "Проверенный владелец",
    shareCta: "Уже пользуетесь Профилактором? Оставьте отзыв →",
    filters: {
      all: "Все отзывы",
      "3-piece-travel-board": "Модель из 3-х частей",
      "2-piece-folding-board": "Компактная из 2-х частей",
      "drivers-tactical": "Водители и тактика",
      "it-medical": "ИТ и врачи",
      "athletes-family": "Спорт и семья",
    },
  },
};

export function VerifiedReviewsSection({
  lang,
  productSlug,
}: {
  lang: Locale;
  productSlug?: "3-piece-travel-board" | "2-piece-folding-board" | string;
}) {
  const ui = REVIEWS_UI[lang];
  const initialFilter: ReviewFilter =
    productSlug === "3-piece-travel-board" || productSlug === "2-piece-folding-board"
      ? productSlug
      : "all";
  const [filter, setFilter] = useState<ReviewFilter>(initialFilter);

  const stats =
    productSlug && productSlug in PRODUCT_RATING_SUMMARY
      ? PRODUCT_RATING_SUMMARY[
          productSlug as "3-piece-travel-board" | "2-piece-folding-board"
        ]
      : GLOBAL_BRAND_RATING;

  const visibleReviews = VERIFIED_REVIEWS.filter((r) => {
    if (filter === "all") return true;
    if (filter === "3-piece-travel-board" || filter === "2-piece-folding-board") {
      return r.productSlug === filter;
    }
    return r.segment === filter;
  });

  const filterKeys: ReviewFilter[] = [
    "all",
    "3-piece-travel-board",
    "2-piece-folding-board",
    "drivers-tactical",
    "it-medical",
    "athletes-family",
  ];

  return (
    <section
      id="verified-reviews"
      className="mx-auto max-w-7xl px-4 py-14 sm:py-16"
    >
      {/* Top 30-Year Rating Summary Card */}
      <div className="rounded-3xl border border-amber-200/80 bg-gradient-to-br from-slate-950 via-[#0B1F3A] to-[#0D3B46] p-6 text-white shadow-xl sm:p-8">
        <div className="grid items-center gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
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

          <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-5 backdrop-blur-sm lg:col-span-5">
            <div className="flex items-center justify-between gap-4">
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
                  aria-label="4.9 out of 5 stars"
                >
                  {[0, 1, 2, 3, 4].map((idx) => (
                    <Star key={idx} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="mt-1.5 text-xs font-semibold text-slate-300">
                  {stats.reviewCount}+ {ui.totalVerifiedLabel}
                </p>
              </div>

              <div className="flex-1 space-y-2 text-xs">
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
      <div className="no-scrollbar mt-6 flex gap-2 overflow-x-auto pb-1">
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

      {/* Review Cards Grid */}
      <div className="mt-6 grid gap-5 md:grid-cols-2">
        {visibleReviews.map((review) => {
          const item = review.copy[lang];
          return (
            <article
              key={review.id}
              className="flex flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-xs transition hover:border-amber-300 hover:shadow-md"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1 text-amber-500">
                  {[0, 1, 2, 3, 4].map((idx) => (
                    <Star
                      key={idx}
                      className="h-4 w-4 fill-amber-400 text-amber-400"
                    />
                  ))}
                  <span className="ml-1.5 inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-extrabold text-emerald-800">
                    <CheckCircle2 className="h-3 w-3" />
                    {ui.verifiedBuyer}
                  </span>
                </div>
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-700">
                  {item.angleBadge}
                </span>
              </div>

              <h3 className="mt-3 font-display text-base font-black text-slate-950 sm:text-lg">
                “{item.headline}”
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                {item.body}
              </p>

              <div className="mt-4 border-t border-slate-100 pt-3 text-xs">
                <p className="font-extrabold text-slate-950">
                  {item.authorName}{" "}
                  <span className="font-medium text-slate-500">
                    • {item.roleLocation}
                  </span>
                </p>
                <p className="mt-1 font-semibold text-teal-800">{item.modelUsed}</p>
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-6 flex justify-center">
        <Link
          href={getLocalizedHref("/welcome/", lang)}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-2xl border border-slate-300 bg-white px-5 py-2.5 text-xs font-extrabold text-slate-900 shadow-xs transition hover:border-teal-700 hover:text-teal-800"
        >
          <span>{ui.shareCta}</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
