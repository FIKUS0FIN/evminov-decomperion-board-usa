"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  Calculator,
  CheckCircle2,
  ChevronRight,
  FileText,
  GraduationCap,
  Layers,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { Locale } from "@/i18n/types";
import {
  CLINICS_B2B_COPY,
  PRACTITIONER_TRAINING_COPY,
} from "@/i18n/locales/clinics";
import { BREADCRUMB_COPY } from "@/i18n/locales/chrome";
import {
  HOOKS_PRICE,
  PRODUCTS,
  STAND_PRICE,
  WALL_PANEL_WIDE_PRICE,
} from "@/data/products";
import { IS_EUROPE, IS_UKRAINE } from "@/lib/region-config";
import { formatUSD } from "@/lib/physics";
import { SITE_CONFIG } from "@/lib/site-config";
import { getCanonicalUrl, getLocalizedHref } from "@/lib/url";
import {
  getAttributionSummary,
  sendGTMEvent,
  setClarityTag,
  trackLeadEvent,
} from "@/lib/gtm";
import { OptimizedImage } from "@/components/ui/OptimizedImage";
import { TelegramIcon } from "@/components/ui/TelegramIcon";
import { TurnstileWidget } from "@/components/ui/TurnstileWidget";

function formatAsciiInt(value: number): string {
  const sign = value < 0 ? "-" : "";
  const digits = String(Math.abs(Math.round(value))).replace(
    /\B(?=(\d{3})+(?!\d))/g,
    ","
  );
  return `${sign}${digits}`;
}
import {
  BreadcrumbJsonLd,
  ClinicsB2bJsonLd,
  FaqJsonLd,
  ImageLicenseJsonLd,
} from "@/components/seo/JsonLd";

const STAND_PLUS_HOOKS_PRICE = STAND_PRICE + HOOKS_PRICE; // 4-Piece Ladder Stand + Mounting Hooks

function getDiscountRate(stations: number): number {
  if (stations >= 7) return 0.15;
  if (stations >= 4) return 0.1;
  if (stations >= 2) return 0.05;
  return 0;
}

const PARTNER_AFFILIATE_COPY: Record<
  Locale,
  {
    badge: string;
    heading: string;
    subtitle: string;
    cards: Array<{ title: string; detail: string }>;
    ctaBtn: string;
    posterLink: string;
    embedLink: string;
    prefillNote: string;
  }
> = {
  en: {
    badge: "Zero-Inventory Partner Track • 15% Commission",
    heading: "PT Clinic & Creator Partner Program (15% Referral Payout)",
    subtitle:
      "Recommend home Evminov boards to patients or followers without stocking inventory — we handle global shipping, 60-day home trial, and itemized wellness receipts.",
    cards: [
      {
        title: "15% Per Referred Board",
        detail: "Earn ~15% on every board order via your custom clinic/creator promo & referral code.",
      },
      {
        title: "Printable A4 QR Poster",
        detail: "Print a clinic-ready QR poster from our Calculator for your waiting room or rehab bay.",
      },
      {
        title: "Embeddable Angle Widget",
        detail: "Drop our live angle & decompression calculator directly onto your clinic website in 1 iframe.",
      },
    ],
    ctaBtn: "Apply for 15% Partner Code →",
    posterLink: "Open A4 QR Poster & Calculator",
    embedLink: "Preview Embed Widget",
    prefillNote: "[PARTNER AFFILIATE / CREATOR 15% PROGRAM] Interested in a clinic/creator referral code, A4 QR poster, and demo unit options.",
  },
  es: {
    badge: "Programa Sin Inventario • 15% de Comisión",
    heading: "Programa para Clínicas de Fisioterapia y Creadores (15%)",
    subtitle:
      "Recomienda la tabla Evminov para uso en casa sin acumular stock: gestionamos envío directo global, prueba de 60 días y factura detallada.",
    cards: [
      {
        title: "15% por Cada Tabla Referida",
        detail: "Gana un 15% con tu código exclusivo de clínica o creador en cada pedido completado.",
      },
      {
        title: "Póster QR A4 Imprimible",
        detail: "Descarga desde nuestra Calculadora un póster QR listo para tu sala de espera.",
      },
      {
        title: "Widget Empotrable en Tu Web",
        detail: "Integra la calculadora de ángulo directamente en tu sitio web mediante iframe.",
      },
    ],
    ctaBtn: "Solicitar Código Socio 15% →",
    posterLink: "Abrir Póster QR A4 y Calculadora",
    embedLink: "Ver Widget Empotrable",
    prefillNote: "[PARTNER AFFILIATE / CREATOR 15% PROGRAM] Interesado en código de referido al 15%, póster QR A4 y opción de unidad demo.",
  },
  fr: {
    badge: "Partenariat Zéro Stock • 15 % de Commission",
    heading: "Programme Partenaire Kinés, Cliniques & Créateurs (15 %)",
    subtitle:
      "Recommandez la planche Evminov à domicile sans gérer de stock : nous assurons l'expédition internationale, l'essai 60 jours et la facture détaillée.",
    cards: [
      {
        title: "15 % par Planche Commandée",
        detail: "Percevez 15 % sur chaque commande liée à votre code clinique ou créateur dédié.",
      },
      {
        title: "Affiche QR A4 Prête à Imprimer",
        detail: "Générez votre affiche QR depuis notre Calculateur pour votre salle d'attente.",
      },
      {
        title: "Widget Calculateur Intégrable",
        detail: "Intégrez notre calculateur d'angle directement sur le site web de votre cabinet.",
      },
    ],
    ctaBtn: "Demander Mon Code Partenaire 15 % →",
    posterLink: "Ouvrir l'Affiche QR A4",
    embedLink: "Aperçu du Widget",
    prefillNote: "[PARTNER AFFILIATE / CREATOR 15% PROGRAM] Demande de code partenaire 15 %, affiche QR A4 et informations d'unité démo.",
  },
  de: {
    badge: "Ohne Lagerbestand • 15 % Provision",
    heading: "Physio-Praxis & Creator Partnerprogramm (15 % Provision)",
    subtitle:
      "Empfehlen Sie Evminov Boards für zu Hause ohne eigenes Lager — wir übernehmen den weltweiten Versand, 60 Tage Testzeit und die Rechnungsstellung.",
    cards: [
      {
        title: "15 % pro Vermitteltem Board",
        detail: "Verdienen Sie 15 % Provision über Ihren individuellen Praxis- oder Creator-Code.",
      },
      {
        title: "Druckfertiges A4 QR-Poster",
        detail: "Laden Sie das QR-Poster direkt im Winkel-Rechner für Ihr Wartezimmer herunter.",
      },
      {
        title: "Einbettbares Rechner-Widget",
        detail: "Integrieren Sie den Neigungswinkel-Rechner per iframe auf Ihrer Praxis-Website.",
      },
    ],
    ctaBtn: "15 % Partnercode Anfragen →",
    posterLink: "A4 QR-Poster & Rechner öffnen",
    embedLink: "Widget-Vorschau",
    prefillNote: "[PARTNER AFFILIATE / CREATOR 15% PROGRAM] Interesse am 15%-Partnercode, A4-QR-Poster und Praxis-Demogerät.",
  },
  pl: {
    badge: "Współpraca Bez Magazynu • 15% Prowizji",
    heading: "Program Partnerski dla Gabinetów i Twórców (15%)",
    subtitle:
      "Polecaj ławki Evminova do domu bez zamrażania kapitału w towarze — my obsługujemy dostawę, 60-dniowy test oraz faktury dla klientów.",
    cards: [
      {
        title: "15% od Każdej Poleconej Deski",
        detail: "Otrzymuj 15% prowizji za każde zamówienie z Twoim kodem gabinetu lub twórcy.",
      },
      {
        title: "Plakat QR A4 do Druku",
        detail: "Wydrukuj gotowy plakat z kodem QR z naszego Kalkulatora do poczekalni.",
      },
      {
        title: "Widżet Kalkulatora na Stronę",
        detail: "Osadź interaktywny kalkulator kąta na stronie swojego gabinetu jednym kodem iframe.",
      },
    ],
    ctaBtn: "Uzyskaj Kod Partnerski 15% →",
    posterLink: "Otwórz Plakat QR A4",
    embedLink: "Podgląd Widżetu",
    prefillNote: "[PARTNER AFFILIATE / CREATOR 15% PROGRAM] Zgłoszenie do programu 15%, plakatu QR A4 i wersji pokazowej.",
  },
  nl: {
    badge: "Zonder Voorraadrisico • 15% Commissie",
    heading: "Fysio- & Creator Partnerprogramma (15% Vergoeding)",
    subtitle:
      "Adviseer Evminov Boards voor thuisgebruik zonder voorraad aan te houden — wij regelen verzending, 60 dagen proef en facturatie.",
    cards: [
      {
        title: "15% per Verwezen Board",
        detail: "Ontvang 15% commissie op elke bestelling via uw eigen praktijk- of creatorcode.",
      },
      {
        title: "A4 QR-Poster voor Wachtkamer",
        detail: "Print direct vanuit onze Calculator een kant-en-klare A4 QR-poster uit.",
      },
      {
        title: "Insluitbare Hoek-Widget",
        detail: "Plaats onze interactieve hoekcalculator rechtstreeks via iframe op uw eigen site.",
      },
    ],
    ctaBtn: "15% Partnercode Aanvragen →",
    posterLink: "Open A4 QR-Poster",
    embedLink: "Bekijk Embed-Widget",
    prefillNote: "[PARTNER AFFILIATE / CREATOR 15% PROGRAM] Aanvraag voor 15% partnercode, A4 QR-poster en demo-opties.",
  },
  uk: {
    badge: "Без витрат на склад • 15% комісії",
    heading: "Партнерська програма для клінік, реабілітологів і блогерів (15%)",
    subtitle:
      "Рекомендуйте Профілактор Євмінова пацієнтам чи підписникам без закупівлі партії на склад — ми самі доставляємо по світу, даємо 60 днів тесту та оформлюємо інвойси.",
    cards: [
      {
        title: "15% з кожного замовлення",
        detail: "Отримуйте 15% партнерської винагороди за персональним кодом клініки чи креатора.",
      },
      {
        title: "Готовий A4 QR-постер",
        detail: "Роздрукуйте постер із QR-кодом прямо з Калькулятора для кабінету чи приймальні.",
      },
      {
        title: "Віджет калькулятора на ваш сайт",
        detail: "Вбудуйте інтерактивний підбір кута нахилу на сайт клініки за 1 хвилину.",
      },
    ],
    ctaBtn: "Подати заявку на 15% партнерство →",
    posterLink: "Відкрити A4 QR-постер",
    embedLink: "Прев’ю віджета",
    prefillNote: "[PARTNER AFFILIATE / CREATOR 15% PROGRAM] Запит на партнерський код 15%, A4 QR-постер і умови для демо-стенду.",
  },
  ru: {
    badge: "Без затрат на склад • 15% комиссии",
    heading: "Партнёрская программа для клиник, специалистов и блогеров (15%)",
    subtitle:
      "Рекомендуйте Профилактор Евминова пациентам и подписчикам без закупки товара на склад — мы берём на себя доставку по миру, 60 дней теста и документы.",
    cards: [
      {
        title: "15% с каждого заказа",
        detail: "Получайте 15% партнёрского вознаграждения по персональному коду клиники или автора.",
      },
      {
        title: "Готовый A4 QR-постер",
        detail: "Распечатайте постер с QR-кодом прямо из Калькулятора для приёмной или зала.",
      },
      {
        title: "Виджет калькулятора на сайт",
        detail: "Встройте интерактивный подбор угла наклона на сайт клиники через один iframe.",
      },
    ],
    ctaBtn: "Запросить партнёрский код 15% →",
    posterLink: "Открыть A4 QR-постер",
    embedLink: "Превью виджета",
    prefillNote: "[PARTNER AFFILIATE / CREATOR 15% PROGRAM] Заявка на партнёрский код 15%, A4 QR-постер и условия по демо-доске.",
  },
};

export function ClinicsB2bPage({ lang }: { lang: Locale }) {
  const copy = CLINICS_B2B_COPY[lang];
  const bc = BREADCRUMB_COPY[lang];
  const calc = copy.calculator;

  // Live regional base price for 3-Piece Reinforced Wide 30 cm Direct ($510 USD / $735 CAD)
  const flagshipBoard = PRODUCTS[0];
  const wideUnitPrice = flagshipBoard.wideDirectPriceUsd;
  const currency = SITE_CONFIG.currency;

  const B2B_FEE_PRESET = IS_UKRAINE
    ? { def: 700, min: 350, max: 1800, step: 50 }
    : IS_EUROPE
    ? { def: 45, min: 25, max: 120, step: 5 }
    : { def: 45, min: 25, max: 75, step: 5 };

  const [stations, setStations] = useState<number>(3);
  const [finish, setFinish] = useState<"light" | "dark">("light");
  const [includeWallPanels, setIncludeWallPanels] = useState<boolean>(true);
  const [includeFreestandingStands, setIncludeFreestandingStands] =
    useState<boolean>(false);
  const [weeklySessions, setWeeklySessions] = useState<number>(18);
  const [sessionFee, setSessionFee] = useState<number>(B2B_FEE_PRESET.def);

  // Wholesale Quote Request Form state
  const [clinicName, setClinicName] = useState("");
  const [contactName, setContactName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [stateOrProvince, setStateOrProvince] = useState("");
  const [notes, setNotes] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [orderRef, setOrderRef] = useState<string | null>(null);
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileResetKey, setTurnstileResetKey] = useState(0);
  const roiInteractedRef = useRef(false);
  const formStartedRef = useRef(false);
  const mountedAtRef = useRef<number>(0);

  useEffect(() => {
    mountedAtRef.current = Date.now();
  }, []);

  const trackRoiInteract = (control: string) => {
    if (roiInteractedRef.current) return;
    roiInteractedRef.current = true;
    sendGTMEvent("b2b_roi_interact", {
      control,
      stations,
      locale: lang,
    });
  };

  const trackQuoteFormStart = () => {
    if (formStartedRef.current) return;
    formStartedRef.current = true;
    sendGTMEvent("lead_form_start", {
      form_name: "b2b_clinic_quote",
      locale: lang,
    });
  };

  const discountRate = getDiscountRate(stations);
  const discountPercent = Math.round(discountRate * 100);
  const boardsSubtotal = stations * wideUnitPrice;
  const discountAmount = Math.round(boardsSubtotal * discountRate);
  const perStationAddonCost =
    (includeWallPanels ? WALL_PANEL_WIDE_PRICE : 0) +
    (includeFreestandingStands ? STAND_PLUS_HOOKS_PRICE : 0);
  const addonsTotal = stations * perStationAddonCost;
  const netBundleTotal = boardsSubtotal - discountAmount + addonsTotal;
  const perStationNet = Math.round(netBundleTotal / stations);

  const weeklyGross = weeklySessions * sessionFee;
  const paybackWeeks = (netBundleTotal / Math.max(1, weeklyGross)).toFixed(1);

  const finishLabel =
    finish === "light" ? calc.finishLight : calc.finishDark;

  const b2bPrefillMessage = encodeURIComponent(
    `${copy.hero.whatsappPrefill}\n\n• Bundle: ${stations}x 3-Piece Wide 30 cm\n• Finish: ${finishLabel}\n• Wall Panels (30 cm): ${
      includeWallPanels ? "Yes" : "No"
    }\n• Freestanding Stands + Hooks: ${
      includeFreestandingStands ? "Yes" : "No"
    }\n• Est. Net Total: ${formatUSD(netBundleTotal, lang)} (-${discountPercent}% B2B Tier)${
      clinicName ? `\n• Clinic/Studio: ${clinicName}` : ""
    }`
  );
  const prefilledWhatsappUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${b2bPrefillMessage}`;
  const prefilledTelegramUrl = `${SITE_CONFIG.telegramHref}?text=${b2bPrefillMessage}`;

  const handleSelectTier = (presetStations: number) => {
    setStations(presetStations);
    setClarityTag("lead_channel", "b2b_quote");
    sendGTMEvent("b2b_tier_select", {
      stations: presetStations,
      locale: lang,
    });
    const el = document.getElementById("b2b-calculator");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleQuoteSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg(calc.errorInvalidEmail);
      sendGTMEvent("lead_form_error", {
        form_name: "b2b_clinic_quote",
        reason: "invalid_email",
        locale: lang,
      });
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/submit-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "protocol_lead",
          name: `${contactName.trim() || "Clinic Partner"}${
            clinicName.trim() ? ` (${clinicName.trim()})` : ""
          }`,
          email: trimmedEmail,
          phone: phone.trim(),
          product: flagshipBoard.slug,
          productName: `B2B Wholesale Quote — ${stations}x Reinforced Wide 30 cm (-${discountPercent}%)`,
          finish: finishLabel,
          shipping: "direct",
          includeStand: includeFreestandingStands,
          includeHsaDoc: true,
          totalUsd: netBundleTotal,
          stateOrCountry: stateOrProvince.trim() || (SITE_CONFIG.currency === "CAD" ? "Canada" : "US"),
          lang,
          website: honeypot,
          dwellMs: mountedAtRef.current > 0 ? Date.now() - mountedAtRef.current : 1500,
          ...(turnstileToken ? { turnstileToken } : {}),
          notes: [
            "[B2B CLINIC / STUDIO WHOLESALE QUOTE]",
            `Clinic/Studio: ${clinicName.trim() || "Not specified"}`,
            `Contact: ${contactName.trim() || "Not specified"}`,
            `Stations: ${stations}x 3-Piece Reinforced Wide 30 cm`,
            `Finish: ${finishLabel}`,
            `Wide 30 cm Wall Panels (+$${WALL_PANEL_WIDE_PRICE}): ${includeWallPanels ? "Yes" : "No"}`,
            `4-Pc Stands + Hooks (+$${STAND_PLUS_HOOKS_PRICE}): ${includeFreestandingStands ? "Yes" : "No"}`,
            `Discount Tier: ${discountPercent}% (-$${discountAmount} ${currency})`,
            `Est. Net Total: $${netBundleTotal} ${currency} (~$${perStationNet}/station)`,
            notes.trim() ? `Notes: ${notes.trim()}` : "",
            getAttributionSummary() ? `Attribution: ${getAttributionSummary()}` : "",
          ]
            .filter(Boolean)
            .join(" | "),
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        orderRef?: string;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setErrorMsg(data.error || calc.errorSubmitFailed);
        sendGTMEvent("lead_form_error", {
          form_name: "b2b_clinic_quote",
          status: response.status,
          locale: lang,
        });
        return;
      }

      setOrderRef(data.orderRef || "EV-B2B-QUOTE");
      trackLeadEvent({
        specificEvent: "b2b_clinic_quote_submit",
        leadChannel: "b2b_quote",
        leadTier: "high",
        value: netBundleTotal,
        currency,
        productSlug: flagshipBoard.slug,
        locale: lang,
        meta: {
          stations,
          discount_percent: discountPercent,
          include_wall_panels: includeWallPanels,
          include_stands: includeFreestandingStands,
          has_phone: Boolean(phone.trim()),
        },
      });
    } catch {
      setErrorMsg(calc.errorSubmitFailed);
      sendGTMEvent("lead_form_error", {
        form_name: "b2b_clinic_quote",
        locale: lang,
      });
    } finally {
      setSubmitting(false);
      setTurnstileResetKey((prev) => prev + 1);
    }
  };

  return (
    <div className="bg-white">
      <BreadcrumbJsonLd
        items={[
          { name: bc.home, url: getCanonicalUrl("/", lang) },
          { name: copy.breadcrumbCurrent, url: getCanonicalUrl("/clinics/", lang) },
        ]}
      />
      <ClinicsB2bJsonLd
        lang={lang}
        title={copy.metaTitle}
        description={copy.metaDescription}
      />
      <FaqJsonLd faqs={copy.faqs} />
      <ImageLicenseJsonLd
        lang={lang}
        images={[
          {
            url: "/images/authentic/clinic-rehab-center-1.jpg",
            caption: copy.hero.badge,
          },
          {
            url: "/images/centers/kyiv-center-room.png",
            caption: "Multi-Station Evminov Rehabilitation Clinic & Pilates Studio Room",
          },
        ]}
      />

      {/* 1. HERO & ANSWER-FIRST GEO SUMMARY */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0B1628] via-[#0B1F3A] to-[#0D3B46] text-white">
        <div className="mx-auto max-w-7xl px-4 pb-14 pt-6 md:pb-20 md:pt-8">
          <nav
            aria-label={bc.navAria}
            className="mb-6 flex flex-wrap items-center gap-1.5 text-xs font-semibold text-slate-300"
          >
            <Link href={getLocalizedHref("/", lang)} className="hover:text-white">
              {bc.home}
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
            <span className="text-emerald-300">{copy.breadcrumbCurrent}</span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-emerald-300">
                <Building2 className="h-4 w-4 shrink-0" />
                <span>{copy.hero.badge}</span>
              </span>

              <h1 className="mt-5 font-display text-3xl font-black leading-[1.15] tracking-tight sm:text-4xl lg:text-5xl">
                {copy.hero.h1}
              </h1>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
                {copy.hero.subtitle}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#b2b-calculator"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-2xl bg-emerald-500 px-6 py-3 text-sm font-black text-slate-950 shadow-lg transition hover:bg-emerald-400"
                >
                  <Calculator className="h-4 w-4 shrink-0" />
                  <span>{copy.hero.primaryCta}</span>
                </a>
                <a
                  href={prefilledWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track-location="clinics_hero"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-2xl border border-emerald-400/40 bg-[#16A34A]/90 px-5 py-3 text-sm font-bold text-white backdrop-blur transition hover:bg-[#16A34A]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" />
                  <span>{copy.hero.whatsappCta}</span>
                </a>
                <a
                  href={prefilledTelegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track-location="clinics_hero_telegram"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-2xl border border-sky-400/40 bg-[#229ED9]/90 px-5 py-3 text-sm font-bold text-white backdrop-blur transition hover:bg-[#229ED9]"
                >
                  <TelegramIcon className="h-4 w-4 shrink-0" />
                  <span>Telegram</span>
                </a>
              </div>
            </div>

            <div className="space-y-3 lg:col-span-5">
              <div className="grid grid-cols-2 gap-3">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/15 shadow-lg">
                  <OptimizedImage
                    src="/images/authentic/clinic-rehab-center-1.jpg"
                    alt={copy.hero.photoMainAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 50vw, 22vw"
                    className="object-cover"
                  />
                </div>
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/15 shadow-lg">
                  <OptimizedImage
                    src="/images/centers/kyiv-center-room.png"
                    alt={copy.hero.photoRoomAlt}
                    fill
                    sizes="(max-width: 1024px) 50vw, 22vw"
                    className="object-cover"
                  />
                </div>
              </div>
              <p className="rounded-xl border border-white/10 bg-white/[0.06] px-3.5 py-2.5 text-xs leading-relaxed text-slate-200">
                {copy.hero.photoCaption}
              </p>
            </div>
          </div>

          {/* 4 KPI Strip */}
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {copy.hero.kpis.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/10 bg-white/[0.06] p-4 backdrop-blur"
              >
                <p className="font-display text-2xl font-black text-emerald-400">
                  {stat.val}
                </p>
                <p className="mt-0.5 text-sm font-extrabold text-white">
                  {stat.label}
                </p>
                <p className="mt-0.5 text-xs text-slate-300">{stat.sub}</p>
              </div>
            ))}
          </div>

          {/* Answer-First GEO / AEO Summary Box */}
          <aside
            id="b2b-geo-summary"
            className="mt-8 rounded-3xl border border-emerald-400/35 bg-emerald-500/[0.1] p-6 backdrop-blur"
          >
            <p className="text-xs font-extrabold uppercase tracking-wider text-emerald-300">
              {copy.geoSummary.eyebrow}
            </p>
            <h2 className="mt-1.5 font-display text-xl font-black text-white sm:text-2xl">
              {copy.geoSummary.heading}
            </h2>
            <p className="mt-2 max-w-5xl text-sm leading-relaxed text-slate-100 sm:text-base">
              {copy.geoSummary.body}
            </p>
          </aside>
        </div>
      </section>

      {/* 2. 4 B2B BUYER VERTICALS */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:py-16">
        <div className="max-w-3xl">
          <h2 className="font-display text-2xl font-black tracking-tight text-slate-950 sm:text-3xl md:text-4xl">
            {copy.verticalsHeading}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
            {copy.verticalsSub}
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {copy.verticals.map((v) => (
            <article
              key={v.title}
              className="flex flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-xs transition hover:border-teal-600 hover:shadow-md"
            >
              <span className="self-start rounded-full bg-teal-50 px-3 py-1 text-xs font-extrabold text-teal-800">
                {v.badge}
              </span>
              <h3 className="mt-3 font-display text-xl font-black text-slate-950">
                {v.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                {v.desc}
              </p>
              <p className="mt-4 rounded-xl bg-slate-50 px-3.5 py-2.5 text-xs font-bold text-slate-800">
                {v.spec}
              </p>
              <Link
                href={getLocalizedHref(v.linkPath, lang)}
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-extrabold text-teal-700 hover:text-teal-900"
              >
                <span>{v.linkLabel}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* 3. B2B CAPITAL & THROUGHPUT COMPARISON TABLE */}
      <section className="border-y border-slate-200 bg-slate-50 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="max-w-3xl">
            <h2 className="font-display text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">
              {copy.comparisonHeading}
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              {copy.comparisonSub}
            </p>
          </div>

          <div className="mt-8 overflow-x-auto rounded-3xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-[#0B1F3A] text-white">
                  <th className="px-5 py-4 font-display text-xs font-extrabold uppercase tracking-wider">
                    {copy.comparisonHeaders[0]}
                  </th>
                  <th className="bg-emerald-900/50 px-5 py-4 font-display text-xs font-extrabold uppercase tracking-wider text-emerald-300">
                    {copy.comparisonHeaders[1]}
                  </th>
                  <th className="px-5 py-4 font-display text-xs font-extrabold uppercase tracking-wider text-slate-300">
                    {copy.comparisonHeaders[2]}
                  </th>
                  <th className="px-5 py-4 font-display text-xs font-extrabold uppercase tracking-wider text-slate-300">
                    {copy.comparisonHeaders[3]}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {copy.comparisonRows.map((row) => (
                  <tr key={row.feature} className="hover:bg-slate-50/80">
                    <td className="px-5 py-4 font-bold text-slate-950">
                      {row.feature}
                    </td>
                    <td className="bg-emerald-50/45 px-5 py-4 font-semibold text-emerald-950">
                      {row.evminov}
                    </td>
                    <td className="px-5 py-4 text-slate-600">{row.motorized}</td>
                    <td className="px-5 py-4 text-slate-600">{row.basicTraction}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 4. VOLUME PARTNER TIERS */}
      <section className="mx-auto max-w-7xl px-4 pb-6 pt-14 sm:pt-16">
        <div className="max-w-3xl">
          <h2 className="font-display text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">
            {copy.tiersHeading}
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">{copy.tiersSub}</p>
        </div>

        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {copy.volumeTiers.map((tier) => {
            const isActive = discountPercent === tier.discountPercent;
            return (
              <button
                key={tier.stationsLabel}
                type="button"
                onClick={() => handleSelectTier(tier.presetStations)}
                className={`flex min-h-[160px] flex-col rounded-3xl border p-5 text-left transition ${
                  isActive
                    ? "border-emerald-600 bg-emerald-50/70 ring-2 ring-emerald-500/30 shadow-md"
                    : "border-slate-200 bg-white hover:border-teal-600 hover:shadow-sm"
                }`}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span className="font-display text-lg font-black text-slate-950">
                    {tier.stationsLabel}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-1 text-[11px] font-black ${
                      tier.discountPercent > 0
                        ? "bg-emerald-600 text-white"
                        : "bg-slate-200 text-slate-800"
                    }`}
                  >
                    {tier.discountBadge}
                  </span>
                </div>
                <p className="mt-2.5 text-sm font-extrabold text-slate-900">
                  {tier.title}
                </p>
                <p className="mt-1.5 flex-1 text-xs leading-relaxed text-slate-600">
                  {tier.desc}
                </p>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-extrabold text-teal-700">
                  {copy.applyTierLabel} <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 5. INTERACTIVE MULTI-STATION BUNDLE & ROI CALCULATOR + B2B QUOTE FORM */}
      <section
        id="b2b-calculator"
        className="mx-auto max-w-7xl px-4 py-12 sm:py-16"
      >
        <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-50 via-white to-emerald-50/35 p-5 shadow-xl sm:p-8 lg:p-10">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-100 px-3.5 py-1 text-xs font-extrabold text-teal-900">
              <Layers className="h-3.5 w-3.5" />
              <span>{calc.eyebrow}</span>
            </span>
            <h2 className="mt-3 font-display text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">
              {calc.heading}
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">{calc.subtitle}</p>
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            {/* LEFT: Interactive Bundle & ROI Controls */}
            <div className="space-y-6 lg:col-span-6">
              {/* Station Counter */}
              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <label
                    htmlFor="b2b-stations-range"
                    className="text-sm font-extrabold text-slate-900"
                  >
                    {calc.stationsLabel}
                  </label>
                  <span className="rounded-full bg-[#0B1F3A] px-3.5 py-1 text-sm font-black text-emerald-300">
                    {stations}{" "}
                    {stations === 1
                      ? calc.stationsUnitSingular
                      : calc.stationsUnitPlural}{" "}
                    ({discountPercent > 0 ? `-${discountPercent}%` : "0%"})
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2">
                  {[1, 2, 3, 4, 5, 6, 8, 10].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => {
                        setStations(num);
                        trackRoiInteract("stations_preset");
                      }}
                      className={`min-h-[44px] min-w-[44px] rounded-xl border px-3 text-sm font-black transition ${
                        stations === num
                          ? "border-teal-700 bg-teal-700 text-white"
                          : "border-slate-200 bg-slate-50 text-slate-800 hover:border-teal-500"
                      }`}
                    >
                      {num}
                    </button>
                  ))}
                </div>

                <input
                  id="b2b-stations-range"
                  type="range"
                  min={1}
                  max={10}
                  step={1}
                  value={stations}
                  onChange={(e) => {
                    setStations(Number(e.target.value));
                    trackRoiInteract("stations_slider");
                  }}
                  className="mt-4 w-full accent-teal-700"
                />
              </div>

              {/* Wood Finish Toggle */}
              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <p className="text-sm font-extrabold text-slate-900">
                  {calc.finishLabel}
                </p>
                <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => setFinish("light")}
                    className={`min-h-[46px] rounded-xl border px-3.5 py-2.5 text-left text-xs font-bold transition ${
                      finish === "light"
                        ? "border-emerald-600 bg-emerald-50 text-emerald-950 ring-1 ring-emerald-500/30"
                        : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    {calc.finishLight}
                  </button>
                  <button
                    type="button"
                    onClick={() => setFinish("dark")}
                    className={`min-h-[46px] rounded-xl border px-3.5 py-2.5 text-left text-xs font-bold transition ${
                      finish === "dark"
                        ? "border-emerald-600 bg-emerald-50 text-emerald-950 ring-1 ring-emerald-500/30"
                        : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    {calc.finishDark}
                  </button>
                </div>
              </div>

              {/* Studio Add-Ons */}
              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <p className="text-sm font-extrabold text-slate-900">
                  {calc.addonsLabel}
                </p>
                <div className="mt-3 space-y-3">
                  <label className="flex min-h-[44px] cursor-pointer items-start gap-3 rounded-xl border border-slate-200 p-3 transition hover:bg-slate-50">
                    <input
                      type="checkbox"
                      checked={includeWallPanels}
                      onChange={(e) => {
                        setIncludeWallPanels(e.target.checked);
                        trackRoiInteract("addon_wall_panel");
                      }}
                      className="mt-0.5 h-5 w-5 rounded border-slate-300 text-teal-700"
                    />
                    <span className="text-xs leading-relaxed">
                      <strong className="block text-slate-950">
                        {calc.addonWallPanelLabel}
                      </strong>
                      <span className="text-slate-600">{calc.addonWallPanelSub}</span>
                    </span>
                  </label>

                  <label className="flex min-h-[44px] cursor-pointer items-start gap-3 rounded-xl border border-slate-200 p-3 transition hover:bg-slate-50">
                    <input
                      type="checkbox"
                      checked={includeFreestandingStands}
                      onChange={(e) => {
                        setIncludeFreestandingStands(e.target.checked);
                        trackRoiInteract("addon_stands");
                      }}
                      className="mt-0.5 h-5 w-5 rounded border-slate-300 text-teal-700"
                    />
                    <span className="text-xs leading-relaxed">
                      <strong className="block text-slate-950">
                        {calc.addonStandLabel}
                      </strong>
                      <span className="text-slate-600">{calc.addonStandSub}</span>
                    </span>
                  </label>
                </div>
              </div>

              {/* Illustrative Payback Sliders */}
              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <p className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
                  <TrendingUp className="h-4 w-4 text-emerald-600" />
                  <span>{calc.paybackHeading}</span>
                </p>

                <div className="mt-4 space-y-4">
                  <div>
                    <div className="flex justify-between text-xs font-bold text-slate-700">
                      <label htmlFor="b2b-sessions-range">
                        {calc.weeklySessionsLabel}
                      </label>
                      <span className="text-slate-950">{weeklySessions} / wk</span>
                    </div>
                    <input
                      id="b2b-sessions-range"
                      type="range"
                      min={5}
                      max={60}
                      step={1}
                      value={weeklySessions}
                      onChange={(e) => {
                        setWeeklySessions(Number(e.target.value));
                        trackRoiInteract("weekly_sessions");
                      }}
                      className="mt-2 w-full accent-emerald-600"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-bold text-slate-700">
                      <label htmlFor="b2b-fee-range">{calc.sessionFeeLabel}</label>
                      <span className="text-slate-950">
                        {formatUSD(sessionFee, lang)}
                      </span>
                    </div>
                    <input
                      id="b2b-fee-range"
                      type="range"
                      min={B2B_FEE_PRESET.min}
                      max={B2B_FEE_PRESET.max}
                      step={B2B_FEE_PRESET.step}
                      value={sessionFee}
                      onChange={(e) => {
                        setSessionFee(Number(e.target.value));
                        trackRoiInteract("session_fee");
                      }}
                      className="mt-2 w-full accent-emerald-600"
                    />
                  </div>
                </div>
              </div>

              {/* Live Summary Box */}
              <div className="rounded-2xl bg-[#0B192C] p-6 text-white shadow-lg">
                <p className="text-xs font-extrabold uppercase tracking-wider text-emerald-400">
                  {calc.summaryTitle}
                </p>

                <dl className="mt-4 space-y-2.5 text-sm">
                  <div className="flex justify-between gap-2 text-slate-300">
                    <dt>{calc.baseEquipmentLabel}</dt>
                    <dd className="font-bold text-white">
                      {formatUSD(boardsSubtotal, lang)}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2 text-emerald-300">
                    <dt>
                      {calc.volumeDiscountLabel} (-{discountPercent}%)
                    </dt>
                    <dd className="font-extrabold">
                      -{formatUSD(discountAmount, lang)}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2 text-slate-300">
                    <dt>{calc.addonsTotalLabel}</dt>
                    <dd className="font-bold text-white">
                      +{formatUSD(addonsTotal, lang)}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-2 border-t border-white/15 pt-3">
                    <dt className="font-display text-base font-black text-white">
                      {calc.netBundleLabel}
                    </dt>
                    <dd className="font-display text-2xl font-black text-emerald-400">
                      {formatUSD(netBundleTotal, lang)}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2 text-xs text-slate-300">
                    <dt>{calc.perStationLabel}</dt>
                    <dd className="font-bold text-white">
                      ~{formatUSD(perStationNet, lang)}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2 border-t border-white/10 pt-2.5 text-xs text-sky-300">
                    <dt>{calc.estWeeklyRevenueLabel}</dt>
                    <dd className="font-bold">
                      {formatUSD(weeklyGross, lang)}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2 text-xs text-amber-300">
                    <dt>{calc.estPaybackLabel}</dt>
                    <dd className="font-extrabold">
                      ~{paybackWeeks} {calc.weeksSuffix}
                    </dd>
                  </div>
                </dl>

                <p className="mt-4 text-[11px] leading-relaxed text-slate-400">
                  {calc.paybackDisclaimer}
                </p>
              </div>
            </div>

            {/* RIGHT: Commercial Invoice & W-9 Quote Request Form */}
            <div id="b2b-quote-form" className="lg:col-span-6 scroll-mt-24">
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-md sm:p-7">
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                    <FileText className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-black text-slate-950">
                      {calc.formHeading}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {calc.formSub}
                    </p>
                  </div>
                </div>

                {orderRef ? (
                  <div className="mt-6 rounded-2xl border-2 border-emerald-500/40 bg-emerald-50 p-6">
                    <div className="flex items-center gap-2 text-emerald-800">
                      <CheckCircle2 className="h-6 w-6 shrink-0" />
                      <p className="font-display text-lg font-black">
                        {calc.successTitle}
                      </p>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-slate-700">
                      {calc.successBody}
                    </p>
                    <p className="mt-3 inline-block rounded-lg bg-white px-3 py-1.5 font-mono text-xs font-extrabold text-emerald-900 shadow-xs">
                      {calc.orderRefLabel}: {orderRef}
                    </p>
                    <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      <a
                        href={prefilledWhatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-track-location="clinics_calculator"
                        className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-4 py-3 text-sm font-black text-white shadow transition hover:bg-emerald-700"
                      >
                        <MessageCircle className="h-4 w-4 shrink-0" />
                        <span>{calc.whatsappDeskBtn}</span>
                      </a>
                      <a
                        href={prefilledTelegramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-track-location="clinics_calculator_telegram"
                        className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#229ED9] px-4 py-3 text-sm font-black text-white shadow transition hover:bg-[#1b8cc2]"
                      >
                        <TelegramIcon className="h-4 w-4 shrink-0" />
                        <span>Telegram (@evminovusa)</span>
                      </a>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleQuoteSubmit} className="mt-6 space-y-4">
                    {/* Silent honeypot anti-spam field */}
                    <input
                      type="text"
                      name="website"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                      className="hidden"
                      aria-hidden="true"
                    />

                    <div>
                      <label
                        htmlFor="b2b-clinic-name"
                        className="block text-xs font-bold text-slate-800"
                      >
                        {calc.clinicNameLabel}
                      </label>
                      <input
                        id="b2b-clinic-name"
                        type="text"
                        value={clinicName}
                        onFocus={trackQuoteFormStart}
                        onChange={(e) => setClinicName(e.target.value)}
                        placeholder={calc.clinicNamePlaceholder}
                        className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-300 px-3.5 py-2 text-base text-slate-950 focus:border-teal-700 focus:outline-none sm:text-sm"
                      />
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="b2b-contact-name"
                          className="block text-xs font-bold text-slate-800"
                        >
                          {calc.contactNameLabel}
                        </label>
                        <input
                          id="b2b-contact-name"
                          type="text"
                          value={contactName}
                          onFocus={trackQuoteFormStart}
                          onChange={(e) => setContactName(e.target.value)}
                          placeholder={calc.contactNamePlaceholder}
                          className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-300 px-3.5 py-2 text-base text-slate-950 focus:border-teal-700 focus:outline-none sm:text-sm"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="b2b-email"
                          className="block text-xs font-bold text-slate-800"
                        >
                          {calc.emailLabel}
                        </label>
                        <input
                          id="b2b-email"
                          type="email"
                          required
                          value={email}
                          onFocus={trackQuoteFormStart}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder={calc.emailPlaceholder}
                          className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-300 px-3.5 py-2 text-base text-slate-950 focus:border-teal-700 focus:outline-none sm:text-sm"
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="b2b-phone"
                          className="block text-xs font-bold text-slate-800"
                        >
                          {calc.phoneLabel}
                        </label>
                        <input
                          id="b2b-phone"
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder={calc.phonePlaceholder}
                          className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-300 px-3.5 py-2 text-base text-slate-950 focus:border-teal-700 focus:outline-none sm:text-sm"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="b2b-state"
                          className="block text-xs font-bold text-slate-800"
                        >
                          {calc.stateLabel}
                        </label>
                        <input
                          id="b2b-state"
                          type="text"
                          value={stateOrProvince}
                          onChange={(e) => setStateOrProvince(e.target.value)}
                          placeholder={calc.statePlaceholder}
                          className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-300 px-3.5 py-2 text-base text-slate-950 focus:border-teal-700 focus:outline-none sm:text-sm"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="b2b-notes"
                        className="block text-xs font-bold text-slate-800"
                      >
                        {calc.notesLabel}
                      </label>
                      <textarea
                        id="b2b-notes"
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder={calc.notesPlaceholder}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-base text-slate-950 focus:border-teal-700 focus:outline-none sm:text-sm"
                      />
                    </div>

                    {errorMsg && (
                      <p className="rounded-xl bg-rose-50 px-3.5 py-2.5 text-xs font-bold text-rose-700">
                        {errorMsg}
                      </p>
                    )}

                    <TurnstileWidget
                      action="protocol_lead"
                      onToken={setTurnstileToken}
                      resetKey={turnstileResetKey}
                    />

                    <div className="space-y-2.5 pt-1">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl bg-[#0B1F3A] px-5 py-3 text-sm font-black text-white shadow-md transition hover:bg-teal-800 disabled:opacity-60"
                      >
                        <Sparkles className="h-4 w-4 shrink-0 text-emerald-400" />
                        <span>
                          {submitting ? calc.submittingBtn : calc.submitBtn}
                        </span>
                      </button>

                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                        <a
                          href={prefilledWhatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-track-location="clinics_bottom"
                          className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-2xl border border-emerald-500/40 bg-emerald-50 px-4 py-2.5 text-xs font-extrabold text-emerald-900 transition hover:bg-[#16A34A] hover:text-white sm:text-sm"
                        >
                          <MessageCircle className="h-4 w-4 shrink-0" />
                          <span>{calc.whatsappDeskBtn}</span>
                        </a>
                        <a
                          href={prefilledTelegramUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-track-location="clinics_bottom_telegram"
                          className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-2xl border border-sky-500/40 bg-sky-50 px-4 py-2.5 text-xs font-extrabold text-sky-900 transition hover:bg-[#229ED9] hover:text-white sm:text-sm"
                        >
                          <TelegramIcon className="h-4 w-4 shrink-0" />
                          <span>Telegram (@evminovusa)</span>
                        </a>
                      </div>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5b. ZERO-INVENTORY PT / CHIRO / CREATOR AFFILIATE PROGRAM (15%) */}
      {(() => {
        const aff = PARTNER_AFFILIATE_COPY[lang];
        const handleApplyAffiliate = () => {
          setNotes((prev) =>
            prev.includes("[PARTNER AFFILIATE")
              ? prev
              : prev
              ? `${aff.prefillNote}\n${prev}`
              : aff.prefillNote
          );
          sendGTMEvent("b2b_affiliate_cta_click", { locale: lang });
          const formEl = document.getElementById("b2b-quote-form");
          if (formEl) {
            formEl.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        };
        return (
          <section className="mx-auto max-w-5xl px-4 pb-10">
            <div className="rounded-3xl border border-teal-200 bg-gradient-to-br from-teal-50 via-white to-emerald-50/70 p-6 shadow-sm sm:p-8">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-700 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white">
                <Sparkles className="h-3.5 w-3.5" />
                <span>{aff.badge}</span>
              </span>
              <h2 className="mt-3 font-display text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">
                {aff.heading}
              </h2>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-700 sm:text-base">
                {aff.subtitle}
              </p>

              <div className="mt-6 grid gap-4 md:grid-cols-3">
                {aff.cards.map((card) => (
                  <div
                    key={card.title}
                    className="rounded-2xl border border-teal-100 bg-white p-4 shadow-xs"
                  >
                    <h3 className="font-display text-sm font-black text-slate-950">
                      {card.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                      {card.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleApplyAffiliate}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl bg-teal-700 px-5 py-2.5 text-xs font-black text-white shadow-sm transition hover:bg-teal-800 sm:text-sm"
                >
                  <span>{aff.ctaBtn}</span>
                </button>
                <Link
                  href={getLocalizedHref("/calculator/", lang)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-extrabold text-slate-900 transition hover:bg-slate-100 sm:text-sm"
                >
                  <span>{aff.posterLink}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/embed/calculator/"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-extrabold text-slate-900 transition hover:bg-slate-100 sm:text-sm"
                >
                  <span>{aff.embedLink}</span>
                </Link>
              </div>
            </div>
          </section>
        );
      })()}

      {/* 5c. PRACTITIONER TRAINING & METHODOLOGY COURSES */}
      {(() => {
        const training = PRACTITIONER_TRAINING_COPY[lang];
        const handleRequestTraining = () => {
          setNotes((prev) =>
            prev.includes("[PRACTITIONER TRAINING")
              ? prev
              : prev
              ? `${training.prefillNote}\n${prev}`
              : training.prefillNote
          );
          sendGTMEvent("b2b_training_cta_click", { locale: lang });
          const formEl = document.getElementById("b2b-quote-form");
          if (formEl) {
            formEl.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        };
        return (
          <section id="practitioner-training" className="mx-auto max-w-5xl px-4 pb-10">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0B1F3A] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-emerald-300">
                <GraduationCap className="h-3.5 w-3.5" />
                <span>{training.badge}</span>
              </span>
              <h2 className="mt-3 font-display text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">
                {training.heading}
              </h2>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-700 sm:text-base">
                {training.subtitle}
              </p>

              <div className="mt-6 grid gap-5 md:grid-cols-2">
                {training.modules.map((mod, idx) => (
                  <div
                    key={mod.tag}
                    className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5"
                  >
                    <div className="inline-flex items-center gap-1.5 rounded-lg bg-teal-50 px-2.5 py-1 text-[11px] font-extrabold text-teal-800 ring-1 ring-teal-200">
                      <BookOpen className="h-3.5 w-3.5" />
                      <span>{mod.tag}</span>
                    </div>
                    <h3 className="mt-2.5 font-display text-base font-black text-slate-950 sm:text-lg">
                      {idx + 1}. {mod.title}
                    </h3>
                    <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-700 sm:text-sm">
                      {mod.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-teal-200/70 bg-teal-50/50 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
                <div>
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-teal-800">
                    {training.deliverablesHeading}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {training.deliverables.map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-white px-3 py-1.5 text-xs font-bold text-slate-900 shadow-xs ring-1 ring-slate-200"
                      >
                        <Award className="h-3.5 w-3.5 shrink-0 text-teal-700" />
                        <span>{item}</span>
                      </span>
                    ))}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleRequestTraining}
                  className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#0B1F3A] px-5 py-2.5 text-xs font-black text-white shadow-sm transition hover:bg-teal-800 sm:text-sm"
                >
                  <span>{training.ctaBtn}</span>
                </button>
              </div>
            </div>
          </section>
        );
      })()}

      {/* 6. B2B FAQs & BOTTOM CTA */}
      <section className="mx-auto max-w-5xl px-4 pb-16 pt-6">
        <div className="max-w-3xl">
          <h2 className="font-display text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">
            {copy.faqsHeading}
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">{copy.faqsSub}</p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {copy.faqs.map((faq) => (
            <article
              key={faq.q}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
            >
              <h3 className="font-display text-base font-black text-slate-950">
                {faq.q}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                {faq.a}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-10 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
          <h3 className="font-display text-xl font-black text-slate-950">
            {copy.bottomCta.heading}
          </h3>
          <p className="mt-2 text-sm text-slate-600">{copy.bottomCta.body}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href={getLocalizedHref("/products/3-piece-travel-board/", lang)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-teal-700 px-5 py-2.5 text-xs font-extrabold text-white transition hover:bg-teal-800 sm:text-sm"
            >
              <span>{copy.bottomCta.catalogBtn}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href={getLocalizedHref("/centers/", lang)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-xs font-extrabold text-slate-900 transition hover:bg-slate-100 sm:text-sm"
            >
              <span>{copy.bottomCta.centersBtn}</span>
            </Link>
          </div>

          <p className="mt-6 flex items-start gap-2 border-t border-slate-200 pt-4 text-xs leading-relaxed text-slate-500">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
            <span>{copy.bottomCta.complianceNotice}</span>
          </p>
        </div>
      </section>
    </div>
  );
}
