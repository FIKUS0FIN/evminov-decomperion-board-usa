"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Home,
  Luggage,
  Mail,
  Share2,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Locale } from "@/i18n/types";
import { getDictionary } from "@/i18n/dictionaries";
import {
  buildCalculatorShareText,
  buildCalculatorSvgAria,
  CALCULATOR_COPY,
  getLocalizedBoardRecReason,
  getLocalizedProduct,
} from "@/i18n/locales/catalog";
import {
  calculateHsaPrice,
  calculateTractionPhysics,
  ConditionGoal,
  formatUSD,
  inchesToCm,
  inchesToFeet,
  lbsToKg,
  recommendBoardModel,
  recommendIncline,
} from "@/lib/physics";
import { buildPrefilledOrderUrl, getCanonicalUrl } from "@/lib/url";
import { getProductPrice, PRODUCTS } from "@/data/products";
import { IS_EUROPE, IS_UKRAINE } from "@/lib/region-config";
import { useHsaSavings } from "@/context/HsaSavingsContext";
import {
  getAttributionSummary,
  sendEcommerceEvent,
  sendGTMEvent,
  trackLeadEvent,
} from "@/lib/gtm";
import { TurnstileWidget } from "@/components/ui/TurnstileWidget";

const GOAL_KEYS: ConditionGoal[] = [
  "hernia",
  "sciatica",
  "posture",
  "athlete",
  "pediatric",
];

type BuildProfile = "standard" | "wide";

export interface SimpleCalcCopy {
  step1Goal: string;
  step2Build: string;
  buildStandardTitle: string;
  buildStandardSub: string;
  buildWideTitle: string;
  buildWideSub: string;
  step3Storage: string;
  storageHomeTitle: string;
  storageHomeSub: string;
  storageTravelTitle: string;
  storageTravelSub: string;
  recAngleLabel: string;
  safeRangeShort: string;
  drawerToggle: string;
}

const BASE_SIMPLE_CALC_COPY: Record<Locale, SimpleCalcCopy> = {
  en: {
    step1Goal: "1. Select your goal",
    step2Build: "2. Body build",
    buildStandardTitle: "Standard Build (26 cm)",
    buildStandardSub: "Up to 220 lbs (100 kg) • Up to 6'4\" (193 cm)",
    buildWideTitle: "Reinforced Wide (30 cm)",
    buildWideSub: "Over 220 lbs (up to 330 lbs / 150 kg) or 6'4\"+",
    step3Storage: "3. Storage format",
    storageHomeTitle: "Home Storage (2-Piece)",
    storageHomeSub: "Best for hallway closets or under-bed storage",
    storageTravelTitle: "Compact / Car Trunk (3-Piece)",
    storageTravelSub: "3 shorter segments (~31\" each) for travel & tight spaces",
    recAngleLabel: "Recommended Starting Angle",
    safeRangeShort: "Safe range",
    drawerToggle: "Email protocol or share link",
  },
  es: {
    step1Goal: "1. Elige tu objetivo",
    step2Build: "2. Complexión física",
    buildStandardTitle: "Estándar (26 cm)",
    buildStandardSub: "Hasta 100 kg (220 lbs) • Hasta 193 cm (6'4\")",
    buildWideTitle: "Reforzada Ancha (30 cm)",
    buildWideSub: "Más de 100 kg (hasta 150 kg / 330 lbs) o > 193 cm",
    step3Storage: "3. Formato de guardado",
    storageHomeTitle: "Para casa (2 piezas)",
    storageHomeSub: "Ideal para armario o debajo de la cama",
    storageTravelTitle: "Compacta / Maletero (3 piezas)",
    storageTravelSub: "3 tramos cortos (~80 cm) para viajes o pisos pequeños",
    recAngleLabel: "Ángulo inicial recomendado",
    safeRangeShort: "Rango seguro",
    drawerToggle: "Enviar plan por email o compartir",
  },
  fr: {
    step1Goal: "1. Choisissez votre objectif",
    step2Build: "2. Gabarit",
    buildStandardTitle: "Standard (26 cm)",
    buildStandardSub: "Jusqu'à 100 kg (220 lbs) • Jusqu'à 193 cm",
    buildWideTitle: "Large Renforcée (30 cm)",
    buildWideSub: "Plus de 100 kg (jusqu'à 150 kg / 330 lbs) ou > 193 cm",
    step3Storage: "3. Format de rangement",
    storageHomeTitle: "Maison (2 pièces)",
    storageHomeSub: "Idéal pour placard ou sous le lit",
    storageTravelTitle: "Compacte / Coffre (3 pièces)",
    storageTravelSub: "3 segments courts (~80 cm) pour voyage ou petit espace",
    recAngleLabel: "Angle de départ recommandé",
    safeRangeShort: "Plage sûre",
    drawerToggle: "Envoyer le plan par e-mail ou partager",
  },
  de: {
    step1Goal: "1. Ziel auswählen",
    step2Build: "2. Statur & Gewicht",
    buildStandardTitle: "Standard (26 cm)",
    buildStandardSub: "Bis 100 kg (220 lbs) • Bis 193 cm",
    buildWideTitle: "Verstärkt Breit (30 cm)",
    buildWideSub: "Über 100 kg (bis 150 kg / 330 lbs) oder > 193 cm",
    step3Storage: "3. Lagerformat",
    storageHomeTitle: "Zuhause (2-teilig)",
    storageHomeSub: "Optimal für Flurschrank oder unter dem Bett",
    storageTravelTitle: "Kompakt / Kofferraum (3-teilig)",
    storageTravelSub: "3 kurze Segmente (~80 cm) für Reisen & kleine Räume",
    recAngleLabel: "Empfohlener Startwinkel",
    safeRangeShort: "Sicherer Bereich",
    drawerToggle: "Plan per E-Mail senden oder teilen",
  },
  pl: {
    step1Goal: "1. Wybierz swój cel",
    step2Build: "2. Budowa ciała",
    buildStandardTitle: "Standard (26 cm)",
    buildStandardSub: "Do 100 kg (220 lbs) • Wzrost do 193 cm",
    buildWideTitle: "Wzmocniona Szeroka (30 cm)",
    buildWideSub: "Powyżej 100 kg (do 150 kg / 330 lbs) lub > 193 cm",
    step3Storage: "3. Sposób przechowywania",
    storageHomeTitle: "Do domu (2-częściowa)",
    storageHomeSub: "Wygodna do szafy lub pod łóżko",
    storageTravelTitle: "Kompakt / Bagażnik (3-częściowa)",
    storageTravelSub: "3 krótkie segmenty (~80 cm) w podróż i małe wnętrza",
    recAngleLabel: "Zalecany kąt początkowy",
    safeRangeShort: "Bezpieczny zakres",
    drawerToggle: "Wyślij plan na e-mail lub udostępnij",
  },
  nl: {
    step1Goal: "1. Kies uw doel",
    step2Build: "2. Lichaamsbouw",
    buildStandardTitle: "Standaard (26 cm)",
    buildStandardSub: "Tot 100 kg (220 lbs) • Lengte tot 193 cm",
    buildWideTitle: "Versterkt Breed (30 cm)",
    buildWideSub: "Boven 100 kg (tot 150 kg / 330 lbs) of > 193 cm",
    step3Storage: "3. Opbergformaat",
    storageHomeTitle: "Thuisgebruik (2-delig)",
    storageHomeSub: "Ideaal voor de kast of onder het bed",
    storageTravelTitle: "Compact / Kofferbak (3-delig)",
    storageTravelSub: "3 korte delen (~80 cm) voor reizen & kleine ruimtes",
    recAngleLabel: "Aanbevolen starthoek",
    safeRangeShort: "Veilig bereik",
    drawerToggle: "Mail protocol of deel link",
  },
  uk: {
    step1Goal: "1. Оберіть вашу ціль",
    step2Build: "2. Ваша комплекція",
    buildStandardTitle: "Стандартна (26 см)",
    buildStandardSub: "Вага до 100 кг (220 lbs) • Зріст до 193 см",
    buildWideTitle: "Посилена широка (30 см)",
    buildWideSub: "Понад 100 кг (до 150 кг / 330 lbs) або вище 193 см",
    step3Storage: "3. Формат зберігання",
    storageHomeTitle: "Для дому (2 секції)",
    storageHomeSub: "Зручно ставити в шафу чи під ліжко",
    storageTravelTitle: "Компактна / в авто (3 секції)",
    storageTravelSub: "3 короткі секції (~80 см) для багажника чи подорожей",
    recAngleLabel: "Рекомендований стартовий кут",
    safeRangeShort: "Безпечний діапазон",
    drawerToggle: "Надіслати план на Email або поділитися",
  },
  ru: {
    step1Goal: "1. Выберите вашу цель",
    step2Build: "2. Ваша комплекция",
    buildStandardTitle: "Стандартная (26 см)",
    buildStandardSub: "Вес до 100 кг (220 lbs) • Рост до 193 см",
    buildWideTitle: "Усиленная широкая (30 см)",
    buildWideSub: "Свыше 100 кг (до 150 кг / 330 lbs) или выше 193 см",
    step3Storage: "3. Формат хранения",
    storageHomeTitle: "Для дома (2 секции)",
    storageHomeSub: "Удобно убирать в шкаф или под кровать",
    storageTravelTitle: "Компактная / в авто (3 секции)",
    storageTravelSub: "3 короткие секции (~80 см) для багажника и поездок",
    recAngleLabel: "Рекомендуемый стартовый угол",
    safeRangeShort: "Безопасный диапазон",
    drawerToggle: "Отправить план на Email или поделиться",
  },
};

const cleanMetricCalc = (s: string) =>
  IS_EUROPE || IS_UKRAINE
    ? s
        .replace(/Up to 220 lbs \(100 kg\) • Up to 6'4" \(193 cm\)/g, "Up to 100 kg • Up to 193 cm")
        .replace(/Over 220 lbs \(up to 330 lbs \/ 150 kg\) or 6'4"\+/g, "Over 100 kg (up to 150 kg) or > 193 cm")
        .replace(/ \(220 lbs\)/g, "")
        .replace(/\(hasta 150 kg \/ 330 lbs\)/g, "(hasta 150 kg)")
        .replace(/\(jusqu'à 150 kg \/ 330 lbs\)/g, "(jusqu'à 150 kg)")
        .replace(/\(bis 150 kg \/ 330 lbs\)/g, "(bis 150 kg)")
        .replace(/\(do 150 kg \/ 330 lbs\)/g, "(do 150 kg)")
        .replace(/\(tot 150 kg \/ 330 lbs\)/g, "(tot 150 kg)")
        .replace(/\(до 150 кг \/ 330 lbs\)/g, "(до 150 кг)")
        .replace(/\(\~31" each\)/g, "(~80 cm each)")
        .trim()
    : s;

export const SIMPLE_CALC_COPY: Record<Locale, SimpleCalcCopy> = (
  Object.keys(BASE_SIMPLE_CALC_COPY) as Locale[]
).reduce((acc, loc) => {
  const base = BASE_SIMPLE_CALC_COPY[loc];
  let patched = base;
  if (IS_EUROPE || IS_UKRAINE) {
    patched = {
      ...base,
      buildStandardSub: cleanMetricCalc(base.buildStandardSub),
      buildWideSub: cleanMetricCalc(base.buildWideSub),
      storageTravelSub: cleanMetricCalc(base.storageTravelSub),
    };
  }
  if (IS_UKRAINE && loc === "uk") {
    patched = {
      ...patched,
      storageHomeTitle: "Для дому — Цільний (1-секц.)",
      storageHomeSub: "Найвигідніший монолітний стандарт (від 9 550 ₴)",
    };
  } else if (IS_UKRAINE && loc === "ru") {
    patched = {
      ...patched,
      storageHomeTitle: "Для дома — Цельный (1-секц.)",
      storageHomeSub: "Самый выгодный монолитный стандарт (от 9 550 ₴)",
    };
  } else if (IS_EUROPE) {
    const euHomeSub: Partial<Record<Locale, string>> = {
      en: "2-Piece Full Board (€225 EUR) • Zero EU duty",
      es: "Modelo completo 2 piezas (€225 EUR) • Sin arancel UE",
      fr: "Modèle complet 2 pièces (225 € EUR) • 0 % droits UE",
      de: "2-teiliges Vollboard (€225 EUR) • 0 % EU-Zoll",
      pl: "Pełna deska 2-częściowa (€225 EUR) • 0% cła UE",
      nl: "Volledig 2-delig board (€225 EUR) • 0% EU-invoerrecht",
      uk: "Суцільнорозмірний 2-секц. (€225 EUR) • 0% мита ЄС",
      ru: "Полноразмерный 2-секц. (€225 EUR) • 0% пошлины ЕС",
    };
    patched = {
      ...patched,
      storageHomeSub: euHomeSub[loc] || patched.storageHomeSub,
    };
  }
  acc[loc] = patched;
  return acc;
}, {} as Record<Locale, SimpleCalcCopy>);

export function BiomechanicalCalculator({ lang }: { lang: Locale }) {
  const dict = getDictionary(lang);
  const c = dict.calculatorUi;
  const cx = CALCULATOR_COPY[lang];
  const sc = SIMPLE_CALC_COPY[lang];
  const { applyHsaSavings } = useHsaSavings();

  const [goal, setGoal] = useState<ConditionGoal>("hernia");
  const [build, setBuild] = useState<BuildProfile>("standard");
  const [portable, setPortable] = useState(false);
  const [angleOverride, setAngleOverride] = useState<number | null>(null);
  const [showProtocolDrawer, setShowProtocolDrawer] = useState(false);

  const [leadEmail, setLeadEmail] = useState("");
  const [leadSent, setLeadSent] = useState(false);
  const [leadBusy, setLeadBusy] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileResetKey, setTurnstileResetKey] = useState(0);
  const [shareCopied, setShareCopied] = useState(false);
  const engagedRef = useRef(false);
  const formStartedRef = useRef(false);
  const mountedAtRef = useRef<number>(0);

  useEffect(() => {
    mountedAtRef.current = Date.now();
  }, []);

  const weightLbs = build === "wide" ? 240 : 175;
  const heightIn = build === "wide" ? 77 : 70;

  const trackEngage = (control: string) => {
    if (engagedRef.current) return;
    engagedRef.current = true;
    sendGTMEvent("calculator_engage", {
      control,
      goal,
      locale: lang,
    });
  };

  // Hydrate shared calculator deep links (?goal=sciatica&weight=210&angle=18)
  useEffect(() => {
    if (typeof window === "undefined") return;
    const rafId = window.requestAnimationFrame(() => {
      const qs = new URLSearchParams(window.location.search);
      const qGoal = qs.get("goal");
      if (
        qGoal === "hernia" ||
        qGoal === "sciatica" ||
        qGoal === "posture" ||
        qGoal === "athlete" ||
        qGoal === "pediatric"
      ) {
        setGoal(qGoal);
      }
      const qWeight = Number(qs.get("weight"));
      if (Number.isFinite(qWeight) && qWeight >= 65 && qWeight <= 330) {
        setBuild(qWeight > 210 ? "wide" : "standard");
      }
      const qAngle = Number(qs.get("angle"));
      if (Number.isFinite(qAngle) && qAngle >= 8 && qAngle <= 35) {
        setAngleOverride(qAngle);
      }
    });
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const inclineRec = recommendIncline(goal);
  const angle = angleOverride ?? inclineRec.startAngle;
  const localizedInclineRec = cx.inclineRecs[goal];
  const physics = calculateTractionPhysics(weightLbs, angle);
  const boardRec = recommendBoardModel(weightLbs, heightIn, portable);
  const regionalSlug =
    IS_UKRAINE && !portable
      ? "1-piece-solid-board"
      : IS_EUROPE && !portable
        ? "2-piece-full-board"
        : boardRec.slug;
  const matchedProduct =
    PRODUCTS.find((p) => p.slug === regionalSlug) || PRODUCTS[0];
  const localizedProduct = getLocalizedProduct(matchedProduct, lang);

  const baseDirect = getProductPrice(matchedProduct, boardRec.width, "direct");
  const shownDirect =
    !IS_EUROPE && !IS_UKRAINE && applyHsaSavings
      ? calculateHsaPrice(baseDirect)
      : baseDirect;

  // Dynamic support stand geometry for the live 3D board stage
  const rad = (angle * Math.PI) / 180;
  const tipX = 48 + Math.cos(rad) * 238;
  const tipY = 132 - Math.sin(rad) * 238;

  const baseOrderHref = buildPrefilledOrderUrl({
    lang,
    product: matchedProduct.slug,
    angle,
    goal,
    step: 1,
  });
  const prefilledHref =
    boardRec.width === "wide"
      ? baseOrderHref.replace("#order-form", "&width=wide#order-form")
      : baseOrderHref;

  const handleShareProtocol = async () => {
    const shareUrl = `${getCanonicalUrl("/calculator/", lang)}?goal=${goal}&weight=${weightLbs}&angle=${angle}`;
    const shareText = buildCalculatorShareText(
      lang,
      angle,
      physics.netTractionLbs,
      physics.estimatedDiscUnloadingPct,
      localizedProduct.name
    );
    sendGTMEvent("calculator_share", {
      goal,
      angle,
      product_slug: matchedProduct.slug,
    });
    try {
      if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
        await navigator.share({
          title: cx.shareTitle,
          text: shareText,
          url: shareUrl,
        });
        return;
      }
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        await navigator.clipboard.writeText(`${shareText} ${shareUrl}`);
        setShareCopied(true);
        window.setTimeout(() => setShareCopied(false), 3000);
      }
    } catch {
      // user cancelled native share sheet
    }
  };

  const handleGoalChange = (nextGoal: ConditionGoal) => {
    setGoal(nextGoal);
    setAngleOverride(null);
    const rec = recommendIncline(nextGoal);
    sendGTMEvent("calculator_complete", {
      goal: nextGoal,
      weight_lbs: weightLbs,
      recommended_model: boardRec.slug,
      angle: rec.startAngle,
      board_width: boardRec.width,
      locale: lang,
    });
  };

  const handleEmailPlan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!leadEmail.trim() || leadBusy) return;
    setLeadBusy(true);
    const attr = getAttributionSummary();
    try {
      const res = await fetch("/api/submit-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "protocol_lead",
          email: leadEmail.trim(),
          name: "",
          product: matchedProduct.slug,
          productName: localizedProduct.name,
          totalUsd: baseDirect,
          notes: `Goal: ${goal} | Weight: ${weightLbs} lbs | Height: ${inchesToFeet(heightIn)} | Angle: ${angle}° | Net Pull: ${physics.netTractionLbs} lbs | Model: ${localizedProduct.name}${attr ? ` | Attribution: ${attr}` : ""}`,
          calculatorData: {
            goal,
            goalLabel: localizedInclineRec.label,
            goalDescription: localizedInclineRec.description,
            weightLbs,
            weightKg: lbsToKg(weightLbs),
            heightLabel: inchesToFeet(heightIn),
            heightCm: inchesToCm(heightIn),
            angle,
            safeWindow: `${inclineRec.startAngle}°–${inclineRec.maxAngle}°`,
            netTractionLbs: physics.netTractionLbs,
            percentBodyWeight: physics.percentBodyWeight,
            discUnloadingPct: physics.estimatedDiscUnloadingPct,
            durationMin: inclineRec.durationMin,
            recommendedModel: localizedProduct.name,
            recommendedSlug: matchedProduct.slug,
            boardWidth: boardRec.width,
            priceUsd: baseDirect,
            prefilledOrderPath: prefilledHref,
          },
          lang,
          website: honeypot,
          dwellMs: mountedAtRef.current > 0 ? Date.now() - mountedAtRef.current : 1500,
          ...(turnstileToken ? { turnstileToken } : {}),
        }),
      });
      if (!res.ok) {
        sendGTMEvent("lead_form_error", {
          form_name: "calculator_protocol_lead",
          status: res.status,
          locale: lang,
        });
      } else {
        trackLeadEvent({
          specificEvent: "email_protocol_lead",
          leadChannel: "calc_protocol",
          leadTier: "high",
          value: baseDirect,
          productSlug: matchedProduct.slug,
          locale: lang,
          meta: {
            goal,
            angle,
            board_width: boardRec.width,
          },
        });
      }
      setLeadSent(true);
    } catch {
      sendGTMEvent("lead_form_error", {
        form_name: "calculator_protocol_lead",
        locale: lang,
      });
      setLeadSent(true);
    } finally {
      setLeadBusy(false);
      setTurnstileResetKey((prev) => prev + 1);
    }
  };

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-4 shadow-[0_24px_60px_-24px_rgba(11,31,58,0.18)] sm:p-7 md:p-8">
      <div className="grid gap-6 lg:grid-cols-12 lg:gap-7">
        {/* LEFT COLUMN: 3 TAP-ONLY STEPS (ZERO SLIDERS) */}
        <div className="min-w-0 space-y-5 lg:col-span-7">
          {/* 1. Primary Goal */}
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-teal-700">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{sc.step1Goal}</span>
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {GOAL_KEYS.map((goalKey) => {
                const active = goal === goalKey;
                return (
                  <button
                    key={goalKey}
                    type="button"
                    aria-pressed={active}
                    onClick={() => handleGoalChange(goalKey)}
                    className={`inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-xl px-3.5 py-2.5 text-xs font-bold transition ${
                      active
                        ? "bg-[#0B1F3A] text-white shadow-md ring-2 ring-emerald-500/40"
                        : "border border-slate-200 bg-slate-50 text-slate-700 hover:border-teal-300 hover:bg-teal-50/40"
                    }`}
                  >
                    {active && (
                      <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    )}
                    <span>{cx.goals[goalKey]}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Body Build (2 Tap Cards) */}
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
              {sc.step2Build}
            </p>
            <div className="mt-2.5 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                aria-pressed={build === "standard"}
                onClick={() => {
                  setBuild("standard");
                  trackEngage("build_standard");
                }}
                className={`min-h-[64px] cursor-pointer rounded-2xl border p-3.5 text-left transition ${
                  build === "standard"
                    ? "border-teal-700 bg-teal-50/75 ring-2 ring-teal-700/20"
                    : "border-slate-200 bg-slate-50/60 hover:border-teal-300"
                }`}
              >
                <p className="text-sm font-extrabold text-slate-950">
                  {sc.buildStandardTitle}
                </p>
                <p className="mt-0.5 text-xs text-slate-600">
                  {sc.buildStandardSub}
                </p>
              </button>
              <button
                type="button"
                aria-pressed={build === "wide"}
                onClick={() => {
                  setBuild("wide");
                  trackEngage("build_wide");
                }}
                className={`min-h-[64px] cursor-pointer rounded-2xl border p-3.5 text-left transition ${
                  build === "wide"
                    ? "border-teal-700 bg-teal-50/75 ring-2 ring-teal-700/20"
                    : "border-slate-200 bg-slate-50/60 hover:border-teal-300"
                }`}
              >
                <p className="text-sm font-extrabold text-slate-950">
                  {sc.buildWideTitle}
                </p>
                <p className="mt-0.5 text-xs text-slate-600">
                  {sc.buildWideSub}
                </p>
              </button>
            </div>
          </div>

          {/* 3. Storage Format (2 Tap Cards) */}
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
              {sc.step3Storage}
            </p>
            <div className="mt-2.5 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                aria-pressed={!portable}
                onClick={() => {
                  setPortable(false);
                  trackEngage("storage_home");
                }}
                className={`min-h-[64px] cursor-pointer rounded-2xl border p-3.5 text-left transition ${
                  !portable
                    ? "border-teal-700 bg-teal-50/75 ring-2 ring-teal-700/20"
                    : "border-slate-200 bg-slate-50/60 hover:border-teal-300"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-sm font-extrabold text-slate-950">
                    <Home className="h-4 w-4 shrink-0 text-teal-700" />
                    <span>{sc.storageHomeTitle}</span>
                  </span>
                  <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-slate-500">
                    {IS_UKRAINE ? (lang === "ru" ? "1 секция" : "1 секція") : cx.twoPiecePill}
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-600">
                  {sc.storageHomeSub}
                </p>
              </button>
              <button
                type="button"
                aria-pressed={portable}
                onClick={() => {
                  setPortable(true);
                  trackEngage("storage_travel");
                }}
                className={`min-h-[64px] cursor-pointer rounded-2xl border p-3.5 text-left transition ${
                  portable
                    ? "border-teal-700 bg-teal-50/75 ring-2 ring-teal-700/20"
                    : "border-slate-200 bg-slate-50/60 hover:border-teal-300"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-sm font-extrabold text-slate-950">
                    <Luggage className="h-4 w-4 shrink-0 text-teal-700" />
                    <span>{sc.storageTravelTitle}</span>
                  </span>
                  <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-slate-500">
                    {cx.threePiecePill}
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-600">
                  {sc.storageTravelSub}
                </p>
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: CLEAR ANGLE + MODEL RESULT CARD */}
        <div className="relative flex min-w-0 flex-col justify-between overflow-hidden rounded-3xl border border-emerald-500/30 bg-gradient-to-b from-[#071529] via-[#0B1F3A] to-[#081A2A] p-4 text-white shadow-2xl sm:p-6 lg:col-span-5">
          {/* Ambient Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-emerald-500/20 blur-3xl"
          />

          <div className="relative z-10">
            {/* Hero Recommended Angle Header */}
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-400">
                  {sc.recAngleLabel}
                </p>
                <div className="mt-1 flex flex-wrap items-baseline gap-2">
                  <span className="font-display text-4xl font-black text-white sm:text-5xl">
                    {angle}°
                  </span>
                  <span className="rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-0.5 text-xs font-bold text-emerald-300">
                    {sc.safeRangeShort}: {inclineRec.startAngle}°–{inclineRec.maxAngle}°
                  </span>
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-right">
                <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-300">
                  {c.dailyDuration}
                </p>
                <p className="text-sm font-black text-white">
                  {inclineRec.durationMin} {cx.minUnit}
                </p>
              </div>
            </div>

            <p className="mt-3 text-xs font-bold text-emerald-200">
              {localizedInclineRec.label}
            </p>
            <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-300">
              {localizedInclineRec.description}
            </p>

            {/* Clean Live-Tilting Board Diagram */}
            <div className="mt-4 overflow-hidden rounded-2xl border border-emerald-400/20 bg-[#061121] px-3 py-2.5 shadow-inner">
              <svg
                viewBox="0 0 340 156"
                className="h-32 w-full sm:h-36"
                role="img"
                aria-label={buildCalculatorSvgAria(
                  lang,
                  angle,
                  physics.netTractionLbs
                )}
              >
                <defs>
                  <linearGradient id="calcWoodTop" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#B47638" />
                    <stop offset="50%" stopColor="#E0A965" />
                    <stop offset="100%" stopColor="#C88B49" />
                  </linearGradient>
                  <linearGradient id="calcWoodSide" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#6D411A" />
                    <stop offset="100%" stopColor="#8C5826" />
                  </linearGradient>
                  <linearGradient id="calcFloor" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#34D399" stopOpacity="0.2" />
                    <stop offset="100%" stopColor="#0F766E" stopOpacity="0.02" />
                  </linearGradient>
                  <radialGradient id="calcDiscGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#34D399" stopOpacity="0.95" />
                    <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
                  </radialGradient>
                </defs>

                <polygon points="18,140 322,140 336,154 4,154" fill="url(#calcFloor)" />
                <line x1="18" y1="140" x2="322" y2="140" stroke="#334155" strokeWidth="1.5" />

                <rect x={tipX - 16} y="135" width="34" height="5" rx="2.5" fill="#475569" />
                <rect
                  x={tipX - 3}
                  y={Math.max(12, tipY - 3)}
                  width="8"
                  height={Math.max(12, 137 - Math.max(12, tipY - 3))}
                  rx="3"
                  fill="#64748B"
                />
                <circle cx={tipX + 1} cy={tipY + 2} r="3.5" fill="#34D399" />

                <ellipse cx="170" cy="141" rx="112" ry="3.5" fill="#020617" opacity="0.55" />

                <path
                  d="M 88 134 A 40 40 0 0 0 84 118"
                  fill="none"
                  stroke="#F59E0B"
                  strokeWidth="1.5"
                  strokeDasharray="3 2"
                />
                <text x="95" y="133" fill="#FBBF24" fontSize="11" fontWeight="800">
                  {angle}°
                </text>

                <g
                  style={{
                    transform: `rotate(${-angle}deg)`,
                    transformOrigin: "48px 132px",
                    transition: "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                >
                  <rect x="48" y="131" width="238" height="5.5" rx="2.5" fill="url(#calcWoodSide)" />
                  <rect x="48" y="124" width="238" height="7.5" rx="3" fill="url(#calcWoodTop)" />
                  <line x1="54" y1="126" x2="280" y2="126" stroke="#FDE68A" strokeOpacity="0.45" strokeWidth="1" />

                  <rect x="226" y="117" width="24" height="7" rx="2" fill="#94A3B8" />
                  <rect x="235" y="107" width="4.5" height="11" rx="2" fill="#CBD5E1" />
                  <rect x="230" y="104" width="15" height="4" rx="2" fill="#10B981" />

                  <path
                    d="M 80 118 L 146 118 L 204 116"
                    stroke="#E2E8F0"
                    strokeWidth="7"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 200 116 L 232 108"
                    stroke="#94A3B8"
                    strokeWidth="3.8"
                    strokeLinecap="round"
                  />
                  <circle cx="218" cy="111" r="8" fill="#F8FAFC" />

                  {[142, 156, 170, 184].map((cxPos, i) => (
                    <g key={cxPos}>
                      <circle
                        cx={cxPos}
                        cy="117"
                        r="6.5"
                        fill="url(#calcDiscGlow)"
                        className="animate-spine-pulse"
                        style={{ animationDelay: `${i * 0.22}s` }}
                      />
                      <circle cx={cxPos} cy="117" r="2.3" fill="#6EE7B7" />
                    </g>
                  ))}

                  <path
                    d="M 126 105 L 104 105 M 109 101.5 L 104 105 L 109 108.5"
                    stroke="#34D399"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                </g>
              </svg>
            </div>

            {/* Recommended Model Box */}
            <div className="mt-4 rounded-2xl border border-emerald-400/25 bg-emerald-500/5 p-4">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-300">
                  {c.recommendedBoard}
                </p>
                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-slate-300">
                  <ShieldCheck className="h-3 w-3 text-emerald-400" />
                  {cx.trialShort}
                </span>
              </div>
              <div className="mt-1 flex items-baseline justify-between gap-2">
                <p className="text-sm font-black text-white sm:text-base">
                  {localizedProduct.name}
                  {boardRec.width === "wide" ? cx.wideSuffix : ""}
                </p>
                <span className="shrink-0 text-xl font-black text-emerald-400">
                  {formatUSD(shownDirect, lang)}
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                {boardRec.width === "wide"
                  ? getLocalizedBoardRecReason("wide-heavy-duty-board", lang)
                  : getLocalizedBoardRecReason(boardRec.slug, lang)}
              </p>
            </div>
          </div>

          {/* Primary CTA + Optional Collapsible Email / Share Drawer */}
          <div className="relative z-10 mt-5 flex flex-col gap-2.5">
            <Link
              href={prefilledHref}
              data-track-handled="true"
              onClick={() =>
                sendEcommerceEvent("begin_checkout", {
                  value: baseDirect,
                  items: [
                    {
                      item_id: matchedProduct.sku,
                      item_name: matchedProduct.name,
                      item_brand: "Evminov",
                      item_category: "Spine Decompression Board",
                      item_variant: `${boardRec.width}_direct`,
                      price: baseDirect,
                      quantity: 1,
                    },
                  ],
                  extraParams: {
                    location: "calculator_result",
                    goal,
                    angle,
                    product_slug: matchedProduct.slug,
                    board_width: boardRec.width,
                    locale: lang,
                  },
                })
              }
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl bg-emerald-500 px-5 py-3.5 text-sm font-black text-slate-950 shadow-[0_12px_30px_-8px_rgba(16,185,129,0.65)] transition hover:-translate-y-0.5 hover:bg-emerald-400"
            >
              <span>{c.ctaOrderPrefilled}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <button
              type="button"
              aria-expanded={showProtocolDrawer}
              onClick={() => setShowProtocolDrawer((prev) => !prev)}
              className="inline-flex min-h-[40px] w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-slate-300 transition hover:bg-white/10 hover:text-white"
            >
              <Mail className="h-3.5 w-3.5 text-emerald-400" />
              <span>{sc.drawerToggle}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${
                  showProtocolDrawer ? "rotate-180" : ""
                }`}
              />
            </button>

            {showProtocolDrawer && (
              <div className="space-y-2.5 rounded-2xl border border-white/15 bg-white/5 p-3.5">
                <p className="text-xs font-bold text-emerald-200">
                  {c.emailProtocolTitle}
                </p>
                {leadSent ? (
                  <p className="flex items-center gap-1.5 text-xs font-semibold text-emerald-300">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>{c.emailProtocolSuccess}</span>
                  </p>
                ) : (
                  <form
                    onSubmit={handleEmailPlan}
                    className="relative flex flex-col gap-2"
                  >
                    <input
                      type="text"
                      name="website"
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                      className="pointer-events-none absolute -left-[9999px] h-0 w-0 opacity-0"
                    />
                    <div className="flex flex-col gap-2 sm:flex-row">
                      <input
                        type="email"
                        required
                        value={leadEmail}
                        onFocus={() => {
                          if (!formStartedRef.current) {
                            formStartedRef.current = true;
                            sendGTMEvent("lead_form_start", {
                              form_name: "calculator_protocol_lead",
                              locale: lang,
                            });
                          }
                        }}
                        onChange={(e) => setLeadEmail(e.target.value)}
                        placeholder={cx.emailPlaceholder}
                        className="min-w-0 flex-1 rounded-xl border border-white/20 bg-white px-3 py-2 text-sm text-slate-900 focus:border-emerald-400 focus:outline-none"
                      />
                      <button
                        type="submit"
                        disabled={leadBusy}
                        className="min-h-[40px] cursor-pointer rounded-xl bg-teal-600 px-4 py-2 text-xs font-extrabold text-white transition hover:bg-teal-500 disabled:opacity-50"
                      >
                        {c.emailProtocolButton}
                      </button>
                    </div>
                    <TurnstileWidget
                      action="protocol_lead"
                      onToken={setTurnstileToken}
                      resetKey={turnstileResetKey}
                    />
                  </form>
                )}
                <button
                  type="button"
                  onClick={handleShareProtocol}
                  className="inline-flex min-h-[40px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-bold text-slate-200 transition hover:bg-white/10 hover:text-white"
                >
                  <Share2 className="h-3.5 w-3.5 text-emerald-400" />
                  <span>{shareCopied ? cx.shareCopiedBtn : cx.shareBtn}</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
