import Link from "next/link";
import { ShieldCheck, Award, FileCheck2 } from "lucide-react";
import { Locale } from "@/i18n/types";
import { IS_CANADA, IS_EUROPE, IS_UKRAINE } from "@/lib/region-config";
import { getLocalizedHref } from "@/lib/url";

interface ReviewBarCopy {
  badge: string;
  reviewedByLabel: string;
  reviewedByValue: string;
  patentsLabel: string;
  patentsValue: string;
  classificationLabel: string;
  classificationValue: string;
  updatedLabel: string;
  updatedValue: string;
  centersLink: string;
  disclaimerLink: string;
}

const REVIEW_BAR_COPY: Record<Locale, ReviewBarCopy> = {
  en: {
    badge: "YMYL & Methodology Transparency • Est. 1996",
    reviewedByLabel: "Reviewed by",
    reviewedByValue: "Evminov Center Biomechanics & Spine Conditioning Board (30 Years Heritage)",
    patentsLabel: "Patents",
    patentsValue: "US 6,869,387 B2 • EU EP 1 038 512 B1",
    classificationLabel: "Classification",
    classificationValue: IS_UKRAINE
      ? "Official Evminov Spine Conditioning Equipment (Made in Ukraine) — Non-surgical head-up unloading; consult your clinician for acute symptoms."
      : IS_EUROPE
      ? "General Wellness & Spine Conditioning Equipment (HS 9506.91 — 0% EU Duty) — Non-surgical head-up unloading; consult your clinician for acute symptoms."
      : IS_CANADA
      ? "General Wellness & Spine Conditioning Equipment (HS 9506.91.0030) — Non-surgical head-up unloading; not a medical diagnosis."
      : "General Wellness & Spine Conditioning Equipment (HTS 9506.91.0030) — Non-surgical head-up unloading; consult your clinician for acute symptoms.",
    updatedLabel: "Last Reviewed",
    updatedValue: "November 2026",
    centersLink: "Evminov Heritage & Patents",
    disclaimerLink: "Wellness Disclaimer",
  },
  es: {
    badge: "Transparencia YMYL y Metodología • Desde 1996",
    reviewedByLabel: "Revisado por",
    reviewedByValue: "Consejo de Biomecánica del Centro Evminov (30 años de trayectoria)",
    patentsLabel: "Patentes",
    patentsValue: "EE. UU. 6,869,387 B2 • UE EP 1 038 512 B1",
    classificationLabel: "Clasificación",
    classificationValue:
      "Equipo de Bienestar General y Acondicionamiento Espinal (HTS 9506.91.0030) — Descarga inclinada sin cirugía; consulte a su médico ante síntomas agudos.",
    updatedLabel: "Última revisión",
    updatedValue: "Noviembre 2026",
    centersLink: "Historia y Patentes",
    disclaimerLink: "Aviso de Bienestar",
  },
  fr: {
    badge: "Transparence YMYL & Méthodologie • Depuis 1996",
    reviewedByLabel: "Vérifié par",
    reviewedByValue: "Comité de Biomécanique du Centre Evminov (30 ans d'expertise)",
    patentsLabel: "Brevets",
    patentsValue: "US 6,869,387 B2 • UE EP 1 038 512 B1",
    classificationLabel: "Classification",
    classificationValue:
      "Équipement de Bien-Être Général et Conditionnement Vertébral (SH 9506.91.0030) — Décompression douce sans chirurgie; avis médical recommandé en phase aiguë.",
    updatedLabel: "Dernière révision",
    updatedValue: "Novembre 2026",
    centersLink: "Centres & Brevets",
    disclaimerLink: "Avis Bien-Être",
  },
  de: {
    badge: "Methodik- & YMYL-Transparenz • Seit 1996",
    reviewedByLabel: "Geprüft durch",
    reviewedByValue: "Biomechanik-Beirat des Evminov Zentrums (30 Jahre Erfahrung)",
    patentsLabel: "Patente",
    patentsValue: "US 6,869,387 B2 • EU EP 1 038 512 B1",
    classificationLabel: "Klassifizierung",
    classificationValue:
      "Allgemeines Wellness- & Wirbelsäulentrainingsgerät (HS 9506.91.0030) — Sanfte Schräg-Entlastung ohne Operation; kein Ersatz für ärztliche Diagnose.",
    updatedLabel: "Zuletzt geprüft",
    updatedValue: "November 2026",
    centersLink: "Zentren & Patente",
    disclaimerLink: "Wellness-Hinweis",
  },
  pl: {
    badge: "Przejrzystość Metodyki i YMYL • Od 1996",
    reviewedByLabel: "Zweryfikowano przez",
    reviewedByValue: "Radę Biomechaniki i Profilaktyki Kręgosłupa Centrum Jewminowa (30 lat doświadczenia)",
    patentsLabel: "Patenty",
    patentsValue: "US 6,869,387 B2 • UE EP 1 038 512 B1",
    classificationLabel: "Klasyfikacja",
    classificationValue:
      "Sprzęt do ogólnego wellness i kondycjonowania kręgosłupa (kod HS 9506.91.0030) — niechirurgiczne odciążenie głową w górę; przy ostrych objawach skonsultuj się z lekarzem.",
    updatedLabel: "Ostatni przegląd",
    updatedValue: "Listopad 2026",
    centersLink: "Dziedzictwo i Patenty Jewminowa",
    disclaimerLink: "Informacja Wellness",
  },
  nl: {
    badge: "YMYL & Methodiek-Transparantie • Sinds 1996",
    reviewedByLabel: "Gecontroleerd door",
    reviewedByValue: "Biomechanische Raad van het Evminov Centrum (30 jaar praktijkervaring)",
    patentsLabel: "Patenten",
    patentsValue: "US 6,869,387 B2 • EU EP 1 038 512 B1",
    classificationLabel: "Classificatie",
    classificationValue:
      "Algemeen Wellness- & Wervelkolom-Trainingsapparaat (HS 9506.91.0030) — Niet-chirurgische ontlasting met hoofd omhoog; geen vervanging voor medische diagnose.",
    updatedLabel: "Laatst gecontroleerd",
    updatedValue: "November 2026",
    centersLink: "Erfgoed & Patenten",
    disclaimerLink: "Wellness-disclaimer",
  },
  uk: {
    badge: "Прозорість методики та експертний огляд • З 1996 року",
    reviewedByLabel: "Перевірено",
    reviewedByValue: "Методична та біомеханічна рада Центру Євмінова (30 років досвіду)",
    patentsLabel: "Патенти",
    patentsValue: "США 6,869,387 B2 • ЄС EP 1 038 512 B1",
    classificationLabel: "Статус",
    classificationValue:
      "Оздоровче обладнання для розвантаження хребта (код 9506.91.0030) — м’яка безопераційна методика; при гострому болю проконсультуйтесь із лікарем.",
    updatedLabel: "Оновлено",
    updatedValue: "Листопад 2026",
    centersLink: "Історія та патенти Центру",
    disclaimerLink: "Оздоровчий дисклеймер",
  },
  ru: {
    badge: "Прозрачность методики и экспертная проверка • С 1996 года",
    reviewedByLabel: "Проверено",
    reviewedByValue: "Методический и биомеханический совет Центра Евминова (30 лет опыта)",
    patentsLabel: "Патенты",
    patentsValue: "США 6,869,387 B2 • ЕС EP 1 038 512 B1",
    classificationLabel: "Статус",
    classificationValue:
      "Оздоровительное оборудование для разгрузки позвоночника (код 9506.91.0030) — мягкая безоперационная методика; при острой боли обратитесь к врачу.",
    updatedLabel: "Обновлено",
    updatedValue: "Ноябрь 2026",
    centersLink: "История и патенты Центра",
    disclaimerLink: "Дисклеймер",
  },
};

export function ClinicalMethodologyReviewBar({ lang }: { lang: Locale }) {
  const c = REVIEW_BAR_COPY[lang];

  return (
    <aside
      aria-label={c.badge}
      className="mt-6 rounded-2xl border border-teal-200 bg-teal-50/60 p-4 text-xs text-slate-700 sm:p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-teal-200/70 pb-2.5">
        <span className="inline-flex items-center gap-1.5 font-bold uppercase tracking-wider text-teal-900">
          <ShieldCheck className="h-4 w-4 text-teal-700" />
          <span>{c.badge}</span>
        </span>
        <span className="font-semibold text-slate-600">
          {c.updatedLabel}: <strong className="text-slate-900">{c.updatedValue}</strong>
        </span>
      </div>

      <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
        <p className="flex items-start gap-2">
          <Award className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-700" />
          <span>
            <strong className="text-slate-900">{c.reviewedByLabel}:</strong> {c.reviewedByValue}
          </span>
        </p>
        <p className="flex items-start gap-2">
          <FileCheck2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-700" />
          <span>
            <strong className="text-slate-900">{c.patentsLabel}:</strong> {c.patentsValue}
          </span>
        </p>
      </div>

      <p className="mt-2.5 leading-relaxed text-slate-600">
        <strong className="text-slate-900">{c.classificationLabel}:</strong> {c.classificationValue}
      </p>

      <div className="mt-3 flex flex-wrap gap-4 text-[11px] font-bold text-teal-800">
        <Link href={getLocalizedHref("/centers/", lang)} className="underline hover:text-teal-950">
          {c.centersLink} →
        </Link>
        <Link
          href={getLocalizedHref("/wellness-disclaimer/", lang)}
          className="underline hover:text-teal-950"
        >
          {c.disclaimerLink} →
        </Link>
      </div>
    </aside>
  );
}
