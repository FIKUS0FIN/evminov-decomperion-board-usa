"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, ShieldCheck, Star, Truck } from "lucide-react";
import { Locale } from "@/i18n/types";
import { getDictionary } from "@/i18n/dictionaries";
import {
  getProductPrice,
  OFFICIAL_ACCESSORIES,
  ProductItem,
  PRODUCTS,
} from "@/data/products";
import { PRODUCT_RATING_SUMMARY } from "@/data/reviews";
import { VerifiedReviewsSection } from "@/components/sections/VerifiedReviewsSection";
import { AuthenticWorkshopGallery } from "@/components/sections/AuthenticWorkshopGallery";
import { FactoryPassportAuthenticityCard } from "@/components/sections/FactoryPassportAuthenticityCard";
import {
  calculateHsaPrice,
  formatKlarnaBiWeekly,
  formatUSD,
} from "@/lib/physics";
import { buildPrefilledOrderUrl, getLocalizedHref } from "@/lib/url";
import { SITE_CONFIG } from "@/lib/site-config";
import { IS_CANADA, IS_EUROPE, IS_ONLINE_PAYMENT_LIVE, IS_UKRAINE } from "@/lib/region-config";
import { useHsaSavings } from "@/context/HsaSavingsContext";
import { sendEcommerceEvent, sendGTMEvent } from "@/lib/gtm";
import { OptimizedImage } from "@/components/ui/OptimizedImage";
import { LiteYouTube } from "@/components/ui/LiteYouTube";
import {
  FaqJsonLd,
  ImageLicenseJsonLd,
  ProductJsonLd,
} from "@/components/seo/JsonLd";
import {
  ACCESSORIES_SECTION_COPY,
  EU_PRIVATE_CARRIER_CALLOUT,
  getLocalizedFinish,
  getLocalizedProduct,
  PRODUCT_DETAIL_COPY,
} from "@/i18n/locales/catalog";
import { getRegionalMarketBrief } from "@/lib/regional-content";
import { RegionalMarketBrief } from "@/components/sections/RegionalMarketBrief";
import { InteractiveRoomVisualizerSection } from "@/components/sections/InteractiveRoomVisualizerSection";
import { WoodCraftsmanshipInspector } from "@/components/sections/WoodCraftsmanshipInspector";

const DIRECT_PAYMENT_PDP_NOTE: Record<Locale, string> = {
  en: "$0 charged today • Direct payment details sent after order confirmation",
  es: "$0 hoy • Datos de pago directo enviados tras confirmar el pedido",
  fr: "0 $ facturé aujourd'hui • Coordonnées de paiement envoyées après validation",
  de: "0 $ heute • Direkte Zahlungsdaten nach Bestellbestätigung",
  pl: "0 opłaty dziś • Dane do płatności wyślemy po potwierdzeniu zamówienia",
  nl: "$0 vandaag • Directe betaalgegevens na bevestiging van bestelling",
  uk: "0 ₴ передоплати • Прямі реквізити надсилаємо після підтвердження замовлення",
  ru: "Без предоплаты • Прямые реквизиты отправляем после подтверждения заказа",
};

const BASE_PDP_CRO: Record<
  Locale,
  {
    lmnHelperLink: string;
    videoHeading: string;
    videoSub: string;
    demoTitle: string;
    mountTitle: string;
    playVideoPrefix: string;
    verifiedEvaluationsSuffix: string;
    stdWidthTitle: string;
    stdWidthSub: string;
    wideWidthTitle: string;
    wideWidthSub: string;
    compareHeading: string;
    colFeature: string;
    colThreePiece: string;
    colTwoPiece: string;
    activeBadge: string;
    rows: Array<{ label: string; three: string; two: string }>;
  }
> = {
  en: {
    lmnHelperLink: IS_EUROPE
      ? "Need an itemized EUR invoice or doctor's note template? Open helper →"
      : IS_CANADA
      ? "Claiming via Extended Health / HSA? Build & print a free doctor's note template →"
      : "Using HSA/FSA before Dec 31? Build & print a free LMN template for your doctor →",
    videoHeading: "Official Technique & Wall Mounting Walkthroughs",
    videoSub: "Verified demonstrations from the official @evminoviusa channel.",
    demoTitle: "Evminov Method Carriage & Glisson Cervical Decompression Demo",
    mountTitle: "16-Inch North American Wood Stud Wall Mounting Guide",
    playVideoPrefix: "Play video",
    verifiedEvaluationsSuffix: "verified evaluations & official stores",
    stdWidthTitle: "26 cm Standard",
    stdWidthSub: "≤ 100 kg (220 lbs)",
    wideWidthTitle: "30 cm Wide",
    wideWidthSub: "> 100 kg (up to 330 lbs)",
    compareHeading: "3-Piece Full-Length vs 2-Piece Compact — Quick Choice Guide",
    colFeature: "Specification",
    colThreePiece: "3-Piece Folding (230–245 cm)",
    colTwoPiece: "2-Piece Compact (Spine Toothbrush)",
    activeBadge: "Viewing",
    rows: [
      {
        label: "Full Length & Sections",
        three: "3 sections • full 230–245 cm clinical span",
        two: "2 sections • compact daily posture board",
      },
      {
        label: "Packed / Closet Footprint",
        three: "Packs under 120 cm (2-bag case option)",
        two: "Fast 2-half closet storage (1-bag case option)",
      },
      {
        label: "Panel Width Options",
        three: "26 cm Standard (≤100 kg) or 30 cm Wide (≤150 kg)",
        two: "26 cm Standard (≤100 kg) or 30 cm Wide (≤150 kg)",
      },
      {
        label: "Ideal For",
        three: "Disc conditioning, tall athletes & full-length glide",
        two: "Condos, apartments, desks & rapid daily setup",
      },
    ],
  },
  es: {
    lmnHelperLink: IS_EUROPE
      ? "¿Necesitas factura en EUR o justificante médico? Abre la plantilla →"
      : IS_CANADA
      ? "¿Usas seguro de salud en Canadá? Prepara gratis tu plantilla médica →"
      : "¿Usas HSA/FSA o factura detallada? Crea tu plantilla LMN gratis →",
    videoHeading: "Videos oficiales de uso e instalación en pared",
    videoSub: "Demostraciones verificadas del canal oficial @evminoviusa.",
    demoTitle: "Técnica oficial Evminov y fronda cervical de Glisson",
    mountTitle: "Guía de instalación en pared de ladrillo, hormigón o viga 16\"",
    playVideoPrefix: "Reproducir video",
    verifiedEvaluationsSuffix: "evaluaciones verificadas y tiendas oficiales",
    stdWidthTitle: "26 cm Estándar",
    stdWidthSub: "Hasta 100 kg (220 lbs)",
    wideWidthTitle: "30 cm Reforzada",
    wideWidthSub: "> 100 kg (hasta 150 kg)",
    compareHeading: "Modelo 3 piezas vs 2 piezas compacta — comparativa rápida",
    colFeature: "Característica",
    colThreePiece: "Plegable 3 piezas (230–245 cm)",
    colTwoPiece: "Compacta 2 piezas",
    activeBadge: "Viendo",
    rows: [
      {
        label: "Longitud y secciones",
        three: "3 secciones • longitud clínica completa 230–245 cm",
        two: "2 secciones • higiene postural diaria compacta",
      },
      {
        label: "Almacenamiento",
        three: "Bajo 120 cm embalado (opción 2 bolsas)",
        two: "Cabe rápido en clóset (opción 1 funda)",
      },
      {
        label: "Anchos disponibles",
        three: "26 cm estándar (≤100 kg) o 30 cm reforzada (≤150 kg)",
        two: "26 cm estándar (≤100 kg) o 30 cm reforzada (≤150 kg)",
      },
      {
        label: "Recomendada para",
        three: "Deportistas altos y recorrido completo de carro",
        two: "Departamentos, oficinas y guardado en segundos",
      },
    ],
  },
  fr: {
    lmnHelperLink:
      "Assurance santé / mutuelle / HSA ? Créez gratuitement votre attestation →",
    videoHeading: "Démonstrations officielles & installation murale",
    videoSub: "Vidéos vérifiées de la chaîne officielle @evminoviusa.",
    demoTitle: "Démonstration technique Evminov et sangle cervicale de Glisson",
    mountTitle: "Guide de fixation murale (béton, brique ou montants bois 16\")",
    playVideoPrefix: "Lire la vidéo",
    verifiedEvaluationsSuffix: "évaluations vérifiées & boutiques officielles",
    stdWidthTitle: "26 cm Standard",
    stdWidthSub: "Jusqu'à 100 kg",
    wideWidthTitle: "30 cm Large renforcée",
    wideWidthSub: "> 100 kg (jusqu'à 150 kg)",
    compareHeading: "Planche 3 pièces vs 2 pièces compacte — comparatif rapide",
    colFeature: "Critère",
    colThreePiece: "Pliable 3 pièces (230–245 cm)",
    colTwoPiece: "Compacte 2 pièces",
    activeBadge: "Consultée",
    rows: [
      {
        label: "Longueur & sections",
        three: "3 sections • pleine longueur clinique 230–245 cm",
        two: "2 sections • format compact quotidien",
      },
      {
        label: "Rangement",
        three: "Moins de 120 cm démontée (option 2 housses)",
        two: "Rangement rapide en placard (option 1 housse)",
      },
      {
        label: "Largeurs",
        three: "26 cm standard (≤100 kg) ou 30 cm large (≤150 kg)",
        two: "26 cm standard (≤100 kg) ou 30 cm large (≤150 kg)",
      },
      {
        label: "Idéale pour",
        three: "Grands gabarits, sportifs et amplitude maximale",
        two: "Appartements, condos et routine express",
      },
    ],
  },
  de: {
    lmnHelperLink:
      "Privatkasse / Gesundheitsbudget / HSA nutzen? Kostenlose Vorlage erstellen →",
    videoHeading: "Offizielle Anwendungs- & Wandmontage-Videos",
    videoSub: "Verifizierte Anleitungen vom offiziellen Kanal @evminoviusa.",
    demoTitle: "Offizielle Evminov-Technik & Glisson-Schlinge Demonstration",
    mountTitle: "Wandmontage-Anleitung (Beton, Mauerwerk & 16\"-Holzständer)",
    playVideoPrefix: "Video abspielen",
    verifiedEvaluationsSuffix: "verifizierte Bewertungen & offizielle Shops",
    stdWidthTitle: "26 cm Standard",
    stdWidthSub: "Bis 100 kg",
    wideWidthTitle: "30 cm Verstärkt Breit",
    wideWidthSub: "> 100 kg (bis 150 kg)",
    compareHeading: "3-teilig Vollformat vs. 2-teilig Kompakt — Schnellvergleich",
    colFeature: "Merkmal",
    colThreePiece: "3-teilig faltbar (230–245 cm)",
    colTwoPiece: "2-teilig kompakt",
    activeBadge: "Aktiv",
    rows: [
      {
        label: "Länge & Teile",
        three: "3 Segmente • volle klinische Länge 230–245 cm",
        two: "2 Segmente • kompaktes tägliches Rückenboard",
      },
      {
        label: "Verstauen",
        three: "Packmaß unter 120 cm (optional 2 Taschen)",
        two: "Blitzschnell im Schrank verstaubar (1 Tasche)",
      },
      {
        label: "Breiten",
        three: "26 cm Standard (≤100 kg) oder 30 cm Breit (≤150 kg)",
        two: "26 cm Standard (≤100 kg) oder 30 cm Breit (≤150 kg)",
      },
      {
        label: "Optimal für",
        three: "Sportler, große Personen & voller Schlittenweg",
        two: "Wohnungen, Homeoffice & tägliche Kurz-Routine",
      },
    ],
  },
  pl: {
    lmnHelperLink: IS_EUROPE
      ? "Potrzebujesz faktury imiennej EUR lub wzoru zaświadczenia? Otwórz generator →"
      : IS_CANADA
      ? "Korzystasz z Extended Health w Kanadzie? Utwórz szablon zaświadczenia →"
      : "Potrzebujesz faktury imiennej (UE) lub szablonu LMN (HSA/FSA)? Utwórz wzór →",
    videoHeading: "Oficjalne filmy z techniką ćwiczeń i montażem",
    videoSub: "Zweryfikowane instrukcje z oficjalnego kanału @evminoviusa.",
    demoTitle: "Oficjalna demonstracja metody Jewminowa i pętli Glissona",
    mountTitle: "Instrukcja montażu ściennego (beton, cegła, drewno) i na stojaku",
    playVideoPrefix: "Odtwórz wideo",
    verifiedEvaluationsSuffix: "zweryfikowanych ocen i oficjalnych sklepów",
    stdWidthTitle: "26 cm Standard",
    stdWidthSub: "Do 100 kg",
    wideWidthTitle: "30 cm Wzmocniona",
    wideWidthSub: "> 100 kg (do 150 kg)",
    compareHeading: "Składana 3-częściowa vs 2-częściowa kompaktowa — szybkie porównanie",
    colFeature: "Parametr",
    colThreePiece: "Składana 3-częściowa (230–245 cm)",
    colTwoPiece: "Kompaktowa 2-częściowa",
    activeBadge: "Oglądasz",
    rows: [
      {
        label: "Długość i segmenty",
        three: "3 segmenty • pełna długość kliniczna 230–245 cm",
        two: "2 segmenty • kompaktowa codzienna higiena kręgosłupa",
      },
      {
        label: "Przechowywanie",
        three: "Po spakowaniu poniżej 120 cm (opcja 2 pokrowce)",
        two: "Szybkie chowanie w szafie (opcja 1 pokrowiec)",
      },
      {
        label: "Szerokości panelu",
        three: "26 cm Standard (≤100 kg) lub 30 cm Wzmocniona (≤150 kg)",
        two: "26 cm Standard (≤100 kg) lub 30 cm Wzmocniona (≤150 kg)",
      },
      {
        label: "Najlepsza dla",
        three: "Osób wysokich, sportowców i pełnego zakresu ślizgu",
        two: "Mieszkań, biur i szybkiej codziennej rutyny 10 min",
      },
    ],
  },
  nl: {
    lmnHelperLink: IS_CANADA
      ? "Via Extended Health / HSA declareren? Maak gratis een artsenbrief-sjabloon →"
      : "Factuur op naam voor vitaliteitsbudget of HSA/FSA? Maak gratis uw sjabloon →",
    videoHeading: "Officiële techniek- & wandmontagevideo's",
    videoSub: "Geverifieerde demonstraties van het officiële @evminoviusa-kanaal.",
    demoTitle: "Officiële Evminov-methode & Glisson-lus demonstratie",
    mountTitle: "Montagegids voor wandankers (steen, beton, hout) & standaard",
    playVideoPrefix: "Video afspelen",
    verifiedEvaluationsSuffix: "geverifieerde beoordelingen & officiële winkels",
    stdWidthTitle: "26 cm Standaard",
    stdWidthSub: "Tot 100 kg",
    wideWidthTitle: "30 cm Versterkt Breed",
    wideWidthSub: "> 100 kg (tot 150 kg)",
    compareHeading: "3-delig volledige lengte vs. 2-delig compact — snelle keuzegids",
    colFeature: "Specificatie",
    colThreePiece: "3-delig opvouwbaar (230–245 cm)",
    colTwoPiece: "2-delig compact",
    activeBadge: "Bekeken",
    rows: [
      {
        label: "Lengte & delen",
        three: "3 segmenten • volledige klinische lengte 230–245 cm",
        two: "2 segmenten • compact dagelijks houdingsboard",
      },
      {
        label: "Opbergen",
        three: "Pakmaat onder 120 cm (optie 2-tassenset)",
        two: "Snel op te bergen in kast (optie 1 draagtas)",
      },
      {
        label: "Breedte-opties",
        three: "26 cm Standaard (≤100 kg) of 30 cm Breed (≤150 kg)",
        two: "26 cm Standaard (≤100 kg) of 30 cm Breed (≤150 kg)",
      },
      {
        label: "Ideaal voor",
        three: "Sporters, lange personen & volledige schuifslag",
        two: "Appartementen, thuiswerkplek & snelle dagelijkse sessie",
      },
    ],
  },
  uk: {
    lmnHelperLink: IS_EUROPE
      ? "Потрібен іменний інвойс EUR чи шаблон довідки? Сформуйте безкоштовно →"
      : IS_CANADA
      ? "Подаєте на канадську страховку? Сформуйте та роздрукуйте шаблон довідки →"
      : "Потрібен іменний інвойс або шаблон LMN для HSA/FSA? Створіть довідку →",
    videoHeading: "Офіційні відео техніки занять і монтажу на стіну",
    videoSub: "Перевірені інструкції з офіційного каналу @evminoviusa.",
    demoTitle: "Демонстрація занять на Профілакторі Євмінова та з петлею Гліссона",
    mountTitle: "Монтаж кріплення на цеглу, бетон або дерев’яний брус 16\"",
    playVideoPrefix: "Відтворити відео",
    verifiedEvaluationsSuffix: "перевірених оцінок та офіційних магазинів",
    stdWidthTitle: "26 см Стандарт",
    stdWidthSub: "До 100 кг",
    wideWidthTitle: "30 см Посилена широка",
    wideWidthSub: "> 100 кг (до 150 кг)",
    compareHeading: "Профілактор з 3-х частин чи компактний з 2-х частин — що обрати",
    colFeature: "Параметр",
    colThreePiece: "З 3-х частин (повні 230–245 см)",
    colTwoPiece: "З 2-х частин («Зубна щітка»)",
    activeBadge: "Дивитесь",
    rows: [
      {
        label: "Довжина та секції",
        three: "3 секції • повна клінічна довжина 230–245 см",
        two: "2 секції • компактний формат для щоденної гігієни спини",
      },
      {
        label: "Зберігання вдома",
        three: "У складеному вигляді до 120 см (опція — 2 сумки)",
        two: "Миттєво ховається в шафу чи під ліжко (опція — 1 сумка)",
      },
      {
        label: "Варіанти ширини",
        three: "26 см стандарт (до 100 кг) або 30 см посилена (до 150 кг)",
        two: "26 см стандарт (до 100 кг) або 30 см посилена (до 150 кг)",
      },
      {
        label: "Найкраще підходить",
        three: "Для високого зросту, спорту та повного ходу каретки",
        two: "Для квартир, орендованого житла та занять за 10 хвилин",
      },
    ],
  },
  ru: {
    lmnHelperLink: IS_EUROPE
      ? "Нужен именной инвойс EUR или шаблон справки? Подготовьте бесплатно →"
      : IS_CANADA
      ? "Подаёте на канадскую страховку? Подготовьте шаблон справки для врача →"
      : "Нужен именной инвойс или шаблон LMN для HSA/FSA? Создайте справку →",
    videoHeading: "Официальные видео техники занятий и монтажа на стену",
    videoSub: "Проверенные инструкции с официального канала @evminoviusa.",
    demoTitle: "Демонстрация занятий на Профилакторе Евминова и с петлёй Глиссона",
    mountTitle: "Монтаж крепления в бетон, кирпич или деревянную стойку 16\"",
    playVideoPrefix: "Воспроизвести видео",
    verifiedEvaluationsSuffix: "проверенных оценок и официальных магазинов",
    stdWidthTitle: "26 см Стандарт",
    stdWidthSub: "До 100 кг",
    wideWidthTitle: "30 см Усиленная широкая",
    wideWidthSub: "> 100 кг (до 150 кг)",
    compareHeading: "Модель из 3-х частей или компактная из 2-х частей — что выбрать",
    colFeature: "Параметр",
    colThreePiece: "Из 3-х частей (полные 230–245 см)",
    colTwoPiece: "Из 2-х частей («Зубная щётка»)",
    activeBadge: "Смотрите",
    rows: [
      {
        label: "Длина и секции",
        three: "3 секции • полная клиническая длина 230–245 см",
        two: "2 секции • компактный формат для ежедневной гигиены спины",
      },
      {
        label: "Хранение дома",
        three: "В разобранном виде до 120 см (опция — 2 сумки)",
        two: "Легко убирается в шкаф или под кровать (опция — 1 чехол)",
      },
      {
        label: "Варианты ширины",
        three: "26 см стандарт (до 100 кг) или 30 см усиленная (до 150 кг)",
        two: "26 см стандарт (до 100 кг) или 30 см усиленная (до 150 кг)",
      },
      {
        label: "Лучше всего для",
        three: "Высокого роста, спорта и полного хода каретки",
        two: "Квартир, съёмного жилья и быстрой разминки за 10 минут",
      },
    ],
  },
};

const EU_UA_MOUNT_TITLE: Partial<Record<Locale, string>> = {
  en: "Solid Concrete, Brick & Masonry Wall Mounting Guide",
  es: "Guía de instalación en pared de ladrillo, hormigón o sólida",
  fr: "Guide de fixation murale (béton, brique ou mur plein)",
  de: "Wandmontage-Anleitung (Beton, Mauerwerk & Ziegel)",
  uk: "Монтаж кріплення на цеглу, бетон або міцну стіну",
  ru: "Монтаж крепления в бетон, кирпич или капитальную стену",
};

const PDP_CRO_EXTRA: typeof BASE_PDP_CRO = (Object.keys(BASE_PDP_CRO) as Locale[]).reduce(
  (acc, loc) => {
    const base = BASE_PDP_CRO[loc];
    acc[loc] =
      IS_EUROPE || IS_UKRAINE
        ? {
            ...base,
            mountTitle: EU_UA_MOUNT_TITLE[loc] || base.mountTitle,
            stdWidthSub: base.stdWidthSub.replace(/ \(220 lbs\)/g, ""),
            wideWidthSub: base.wideWidthSub.replace(/\(up to 330 lbs\)/g, "(≤ 150 kg)"),
          }
        : base;
    return acc;
  },
  {} as typeof BASE_PDP_CRO
);

export function ProductDetailView({
  product,
  lang,
}: {
  product: ProductItem;
  lang: Locale;
}) {
  const ui = getDictionary(lang).productUi;
  const pd = PRODUCT_DETAIL_COPY[lang];
  const cro = PDP_CRO_EXTRA[lang];
  const accCopy = ACCESSORIES_SECTION_COPY[lang];
  const lp = getLocalizedProduct(product, lang);
  const { applyHsaSavings, toggleHsaSavings } = useHsaSavings();
  const [activeImg, setActiveImg] = useState(product.galleryImages[0]?.url || product.image);
  const [selectedFinish, setSelectedFinish] = useState(product.finishes[0]);
  const [boardWidth, setBoardWidth] = useState<"standard" | "wide">("standard");
  const [shipping, setShipping] = useState<"express" | "direct">(
    IS_EUROPE || IS_UKRAINE ? "direct" : "express"
  );

  const activePrice = getProductPrice(product, boardWidth, shipping);
  const ratingStats =
    product.slug in PRODUCT_RATING_SUMMARY
      ? PRODUCT_RATING_SUMMARY[
          product.slug as keyof typeof PRODUCT_RATING_SUMMARY
        ]
      : { ratingValue: "4.9", reviewCount: 296 };
  const wideDelta = Math.max(
    0,
    getProductPrice(product, "wide", shipping) -
      getProductPrice(product, "standard", shipping)
  );
  const shownPrice = applyHsaSavings ? calculateHsaPrice(activePrice) : activePrice;
  const viewTrackedRef = useRef(false);

  useEffect(() => {
    if (viewTrackedRef.current) return;
    viewTrackedRef.current = true;
    sendEcommerceEvent("view_item", {
      value: activePrice,
      items: [
        {
          item_id: product.sku,
          item_name: product.name,
          item_brand: "Evminov",
          item_category: "Spine Decompression Board",
          item_variant: `${boardWidth}_${shipping}`,
          price: activePrice,
          quantity: 1,
        },
      ],
      extraParams: {
        product_slug: product.slug,
        locale: lang,
      },
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product.slug]);

  const related = PRODUCTS.filter((p) => p.slug !== product.slug).slice(0, 3);
  const regionalBrief = getRegionalMarketBrief({
    silo: "product",
    slug: product.slug,
    lang,
  });
  const mergedFaqs = [...lp.faqs, ...regionalBrief.regionalFaqs];

  return (
    <>
      <ProductJsonLd product={product} lang={lang} />
      <FaqJsonLd faqs={mergedFaqs} />
      <ImageLicenseJsonLd
        lang={lang}
        images={product.galleryImages.map((g) => ({
          url: g.url,
          caption: `${lp.name} — ${g.label}`,
        }))}
      />

      <div className="mx-auto max-w-7xl px-4 py-8 md:py-14">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Gallery */}
          <div className="min-w-0 lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-slate-200 bg-[#F4F7F9] shadow-sm">
              <OptimizedImage
                src={activeImg}
                alt={lp.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-contain p-3"
              />
            </div>
            <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto pb-0.5 sm:grid sm:grid-cols-6 sm:overflow-visible">
              {lp.galleryImages.map((img) => (
                <button
                  key={img.url}
                  type="button"
                  onClick={() => setActiveImg(img.url)}
                  aria-label={img.label}
                  className={`relative aspect-[4/3] w-[68px] shrink-0 overflow-hidden rounded-xl border-2 bg-[#F4F7F9] transition sm:w-auto ${
                    activeImg === img.url
                      ? "border-teal-700"
                      : "border-slate-200 opacity-75 hover:opacity-100"
                  }`}
                >
                  <OptimizedImage
                    src={img.url}
                    alt={img.label}
                    fill
                    sizes="120px"
                    className="object-contain p-1"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Purchase Panel */}
          <div className="min-w-0 lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-block rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-teal-800">
                {lp.badge}
              </span>
              <a
                href="#verified-reviews"
                className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-bold text-amber-950 transition hover:bg-amber-100"
              >
                <span className="inline-flex items-center gap-0.5 text-amber-500">
                  {[0, 1, 2, 3, 4].map((idx) => (
                    <Star key={idx} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  ))}
                </span>
                <span>
                  {ratingStats.ratingValue} ★ ({ratingStats.reviewCount}+ {cro.verifiedEvaluationsSuffix})
                </span>
              </a>
            </div>
            <h1 className="mt-3 break-words font-display text-2xl font-black tracking-tight text-slate-950 sm:text-3xl md:text-4xl">
              {lp.name}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              {lp.subtitle}
            </p>

            {IS_EUROPE && product.slug === "1-piece-solid-board" && (
              <div className="mt-4 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-xs text-amber-950 sm:text-sm">
                <p className="font-extrabold">{EU_PRIVATE_CARRIER_CALLOUT[lang].title}</p>
                <p className="mt-1 leading-relaxed text-amber-900">
                  {EU_PRIVATE_CARRIER_CALLOUT[lang].body}
                </p>
              </div>
            )}

            {/* Price & HSA Toggle */}
            <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <p className="text-3xl font-black text-slate-950">
                    {formatUSD(shownPrice, lang)}
                    {applyHsaSavings && (
                      <span className="ml-2 text-base font-normal text-slate-400 line-through">
                        {formatUSD(activePrice, lang)}
                      </span>
                    )}
                  </p>
                  {!IS_EUROPE && !IS_UKRAINE && (
                    <p className="mt-1 text-xs text-slate-600">
                      {IS_ONLINE_PAYMENT_LIVE
                        ? `${ui.klarnaLabel} ${formatKlarnaBiWeekly(activePrice, lang)} ${pd.klarnaAprSuffix}`
                        : DIRECT_PAYMENT_PDP_NOTE[lang]}
                    </p>
                  )}
                </div>
                {!IS_EUROPE && !IS_UKRAINE && (
                  <button
                    type="button"
                    onClick={toggleHsaSavings}
                    className={`min-h-[40px] rounded-xl border px-3 py-1.5 text-xs font-bold ${
                      applyHsaSavings
                        ? "border-emerald-600 bg-emerald-100 text-emerald-900"
                        : "border-slate-300 bg-white text-slate-700"
                    }`}
                  >
                    {applyHsaSavings ? pd.hsaAppliedBtn : pd.hsaApplyBtn}
                  </button>
                )}
              </div>

              <div className={`mt-4 grid grid-cols-1 gap-2 ${IS_EUROPE || IS_UKRAINE ? "" : "min-[380px]:grid-cols-2"}`}>
                {!IS_EUROPE && !IS_UKRAINE && (
                  <button
                    type="button"
                    onClick={() => {
                      setShipping("express");
                      sendGTMEvent("select_item_variant", {
                        product_slug: product.slug,
                        variant_type: "shipping",
                        variant_value: "express",
                        price: getProductPrice(product, boardWidth, "express"),
                        locale: lang,
                      });
                    }}
                    className={`min-h-[56px] rounded-xl border p-3 text-left text-xs transition ${
                      shipping === "express"
                        ? "border-teal-700 bg-white font-bold text-slate-950 shadow-sm"
                        : "border-slate-200 text-slate-600"
                    }`}
                  >
                    <span className="block">{ui.usExpressLabel}</span>
                    <span className="mt-0.5 block text-sm font-black text-teal-800">
                      {formatUSD(getProductPrice(product, boardWidth, "express"), lang)}
                    </span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setShipping("direct");
                    sendGTMEvent("select_item_variant", {
                      product_slug: product.slug,
                      variant_type: "shipping",
                      variant_value: "direct",
                      price: getProductPrice(product, boardWidth, "direct"),
                      locale: lang,
                    });
                  }}
                  className={`min-h-[56px] rounded-xl border p-3 text-left text-xs transition ${
                    shipping === "direct"
                      ? "border-teal-700 bg-white font-bold text-slate-950 shadow-sm"
                      : "border-slate-200 text-slate-600"
                  }`}
                >
                  <span className="block">{ui.directPriceLabel}</span>
                  <span className="mt-0.5 block text-sm font-black text-slate-900">
                    {formatUSD(getProductPrice(product, boardWidth, "direct"), lang)}
                  </span>
                </button>
              </div>
              {!IS_UKRAINE && (
                <div className="mt-3 border-t border-slate-200 pt-2.5">
                  <Link
                    href={`${getLocalizedHref("/guides/hsa-fsa-spinal-decompression-lmn-guide/", lang)}#lmn-builder`}
                    data-track-location="pdp_lmn_helper"
                    className="inline-flex items-center text-xs font-bold text-teal-800 hover:underline"
                  >
                    {cro.lmnHelperLink}
                  </Link>
                </div>
              )}
            </div>

            {/* Width Selector: Standard 26 cm vs Reinforced Wide 30 cm */}
            <div className="mt-5">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                26 cm / 30 cm
              </p>
              <div className="mt-2 grid grid-cols-1 gap-2 min-[380px]:grid-cols-2">
                <button
                  type="button"
                  onClick={() => {
                    setBoardWidth("standard");
                    sendGTMEvent("select_item_variant", {
                      product_slug: product.slug,
                      variant_type: "width",
                      variant_value: "standard",
                      price: getProductPrice(product, "standard", shipping),
                      locale: lang,
                    });
                  }}
                  className={`min-h-[56px] rounded-xl border px-3 py-2.5 text-left text-xs font-bold transition ${
                    boardWidth === "standard"
                      ? "border-slate-950 bg-slate-950 text-white"
                      : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  <span className="block">{cro.stdWidthTitle}</span>
                  <span className="mt-0.5 block text-[11px] font-normal opacity-80">
                    {cro.stdWidthSub}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setBoardWidth("wide");
                    sendGTMEvent("select_item_variant", {
                      product_slug: product.slug,
                      variant_type: "width",
                      variant_value: "wide",
                      price: getProductPrice(product, "wide", shipping),
                      locale: lang,
                    });
                  }}
                  className={`min-h-[56px] rounded-xl border px-3 py-2.5 text-left text-xs font-bold transition ${
                    boardWidth === "wide"
                      ? "border-slate-950 bg-slate-950 text-white"
                      : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  <span className="block">
                    {cro.wideWidthTitle} (+{formatUSD(wideDelta, lang)})
                  </span>
                  <span className="mt-0.5 block text-[11px] font-normal opacity-80">
                    {cro.wideWidthSub}
                  </span>
                </button>
              </div>
            </div>

            {/* Finish Selector */}
            <div className="mt-4">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                {ui.finishes}
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {product.finishes.map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => {
                      setSelectedFinish(f);
                      sendGTMEvent("select_item_variant", {
                        product_slug: product.slug,
                        variant_type: "finish",
                        variant_value: f,
                        price: activePrice,
                        locale: lang,
                      });
                    }}
                    className={`min-h-[42px] rounded-xl px-4 py-2 text-xs font-bold transition ${
                      selectedFinish === f
                        ? "bg-slate-950 text-white"
                        : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    {getLocalizedFinish(f, lang)}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link
                href={`${buildPrefilledOrderUrl({
                  lang,
                  product: product.slug,
                  finish: selectedFinish,
                  shipping,
                  step: 1,
                }).replace("#order-form", "")}&width=${boardWidth}#order-form`}
                data-track-handled="true"
                onClick={() =>
                  sendEcommerceEvent("begin_checkout", {
                    value: activePrice,
                    items: [
                      {
                        item_id: product.sku,
                        item_name: product.name,
                        item_brand: "Evminov",
                        item_category: "Spine Decompression Board",
                        item_variant: `${boardWidth}_${shipping}`,
                        price: activePrice,
                        quantity: 1,
                      },
                    ],
                    extraParams: {
                      location: "pdp_primary",
                      product_slug: product.slug,
                      board_width: boardWidth,
                      shipping_mode: shipping,
                      locale: lang,
                    },
                  })
                }
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-teal-700 px-6 py-4 text-sm font-black text-white shadow-lg transition hover:bg-teal-800"
              >
                <span>{ui.orderModel}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={`${buildPrefilledOrderUrl({
                  lang,
                  product: product.slug,
                  finish: selectedFinish,
                  shipping,
                  stand: true,
                  step: 1,
                }).replace("#order-form", "")}&width=${boardWidth}#order-form`}
                data-track-handled="true"
                onClick={() => {
                  const standItem = OFFICIAL_ACCESSORIES.find(
                    (a) => a.id === "ladder-stand-4pc"
                  );
                  const standPrice = standItem?.priceUsd ?? 0;
                  sendEcommerceEvent("begin_checkout", {
                    value: activePrice + standPrice,
                    items: [
                      {
                        item_id: product.sku,
                        item_name: product.name,
                        item_brand: "Evminov",
                        item_category: "Spine Decompression Board",
                        item_variant: `${boardWidth}_${shipping}`,
                        price: activePrice,
                        quantity: 1,
                      },
                      ...(standItem
                        ? [
                            {
                              item_id: standItem.sku,
                              item_name: standItem.name.en,
                              item_brand: "Evminov",
                              item_category: "Accessory",
                              price: standItem.priceUsd,
                              quantity: 1,
                            },
                          ]
                        : []),
                    ],
                    extraParams: {
                      location: "pdp_add_stand",
                      product_slug: product.slug,
                      board_width: boardWidth,
                      shipping_mode: shipping,
                      locale: lang,
                    },
                  });
                }}
                className="inline-flex items-center justify-center rounded-2xl border border-slate-300 px-5 py-4 text-xs font-bold text-slate-900 hover:bg-slate-50"
              >
                + {ui.addStand}
              </Link>
            </div>

            <div className="mt-5 flex flex-wrap gap-4 text-xs text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-teal-700" />
                {ui.trialBadge}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Truck className="h-4 w-4 text-teal-700" />
                {pd.shipsEverywhere}
              </span>
            </div>

            {/* What's Included */}
            <div className="mt-7 border-t border-slate-200 pt-6">
              <h2 className="font-display text-lg font-extrabold text-slate-950">
                {ui.whatsIncluded}
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-slate-700">
                {lp.includes.map((inc) => (
                  <li key={inc} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Specs Table */}
        <section className="mt-14 rounded-3xl border border-slate-200 bg-slate-50 p-6 md:p-8">
          <h2 className="font-display text-2xl font-black text-slate-950">
            {ui.specsTitle}
          </h2>
          <dl className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { label: pd.skuLabel, val: product.sku },
              { label: pd.constructionLabel, val: lp.construction },
              { label: ui.weightLimit, val: lp.weightLimitLabel },
              { label: ui.heightLimit, val: lp.heightLimitLabel },
              { label: ui.material, val: lp.material },
              { label: pd.boardWeightLabel, val: lp.boardWeightLabel },
              { label: ui.inclineRange, val: lp.inclineRange },
              { label: ui.storageProfile, val: lp.foldedDepth },
              { label: pd.mountingLabel, val: lp.mobility },
            ].map((spec) => (
              <div key={spec.label} className="rounded-2xl bg-white p-4 shadow-sm">
                <dt className="text-xs font-bold uppercase text-slate-500">
                  {spec.label}
                </dt>
                <dd className="mt-1 text-sm font-semibold text-slate-900">
                  {spec.val}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Authenticity & Real Workshop Gallery */}
        <FactoryPassportAuthenticityCard lang={lang} />
        <AuthenticWorkshopGallery lang={lang} compact />

        {/* Official @evminoviusa Video Walkthroughs */}
        <section className="mt-12">
          <h2 className="font-display text-2xl font-black text-slate-950">
            {cro.videoHeading}
          </h2>
          <p className="mt-1 text-sm text-slate-600">{cro.videoSub}</p>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <div>
              <LiteYouTube
                videoId={SITE_CONFIG.videos.methodDemo.id}
                title={cro.demoTitle}
                thumbnail={SITE_CONFIG.videos.methodDemo.thumbnail}
                playAriaPrefix={cro.playVideoPrefix}
                watchHref={getLocalizedHref("/watch/evminov-method-demo/", lang)}
              />
              <p className="mt-2 text-xs font-bold text-slate-800">
                <Link
                  href={getLocalizedHref("/watch/evminov-method-demo/", lang)}
                  className="hover:text-teal-700 hover:underline"
                >
                  {cro.demoTitle} →
                </Link>
              </p>
            </div>
            <div>
              <LiteYouTube
                videoId={SITE_CONFIG.videos.wallMounting.id}
                title={cro.mountTitle}
                thumbnail={SITE_CONFIG.videos.wallMounting.thumbnail}
                playAriaPrefix={cro.playVideoPrefix}
                watchHref={getLocalizedHref("/watch/wall-mounting-setup-guide/", lang)}
              />
              <p className="mt-2 text-xs font-bold text-slate-800">
                <Link
                  href={getLocalizedHref("/watch/wall-mounting-setup-guide/", lang)}
                  className="hover:text-teal-700 hover:underline"
                >
                  {cro.mountTitle} →
                </Link>
              </p>
            </div>
          </div>
        </section>

        {/* 3-Piece vs 2-Piece Quick Comparison */}
        {((!IS_UKRAINE && !IS_EUROPE) ||
          product.slug === "3-piece-travel-board" ||
          product.slug === "2-piece-folding-board") && (
          <section className="mt-12">
            <h2 className="font-display text-2xl font-black text-slate-950">
              {cro.compareHeading}
            </h2>
            <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
              <table className="w-full min-w-[560px] text-left text-xs sm:text-sm">
                <thead className="border-b border-slate-200 bg-slate-50 text-slate-900">
                  <tr>
                    <th className="px-4 py-3 font-extrabold">{cro.colFeature}</th>
                    <th
                      className={`px-4 py-3 font-extrabold ${
                        product.slug === "3-piece-travel-board" ? "bg-emerald-50 text-emerald-950" : ""
                      }`}
                    >
                      {cro.colThreePiece}
                      {product.slug === "3-piece-travel-board" && (
                        <span className="ml-2 rounded-full bg-emerald-600 px-2 py-0.5 text-[10px] font-black text-white">
                          {cro.activeBadge}
                        </span>
                      )}
                    </th>
                    <th
                      className={`px-4 py-3 font-extrabold ${
                        product.slug === "2-piece-folding-board" ? "bg-emerald-50 text-emerald-950" : ""
                      }`}
                    >
                      {cro.colTwoPiece}
                      {product.slug === "2-piece-folding-board" && (
                        <span className="ml-2 rounded-full bg-emerald-600 px-2 py-0.5 text-[10px] font-black text-white">
                          {cro.activeBadge}
                        </span>
                      )}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {cro.rows.map((row) => (
                    <tr key={row.label}>
                      <td className="px-4 py-3 font-bold text-slate-900">{row.label}</td>
                      <td
                        className={`px-4 py-3 ${
                          product.slug === "3-piece-travel-board" ? "bg-emerald-50/40 font-semibold text-slate-900" : ""
                        }`}
                      >
                        {row.three}
                      </td>
                      <td
                        className={`px-4 py-3 ${
                          product.slug === "2-piece-folding-board" ? "bg-emerald-50/40 font-semibold text-slate-900" : ""
                        }`}
                      >
                        {row.two}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Official Accessories Add-Ons */}
        <section className="mt-12">
          <h2 className="font-display text-2xl font-black text-slate-950">
            {accCopy.title}
          </h2>
          <p className="mt-1 text-sm text-slate-600">{accCopy.shippingBanner}</p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {OFFICIAL_ACCESSORIES.map((acc) => (
              <div
                key={acc.id}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white p-4 shadow-xs"
              >
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-teal-700">
                  {acc.tag[lang]}
                </span>
                <h3 className="mt-1 font-display text-sm font-extrabold text-slate-950">
                  {acc.name[lang]}
                </h3>
                <p className="mt-1 text-xs text-slate-600">{acc.spec[lang]}</p>
                <div className="mt-auto flex items-center justify-between pt-3">
                  <span className="text-base font-black text-slate-950">
                    {formatUSD(acc.priceUsd, lang)}
                  </span>
                  <Link
                    href={`${getLocalizedHref("/order/", lang)}?product=${product.slug}&width=${boardWidth}&addon=${acc.id}&step=1#order-form`}
                    data-track-handled="true"
                    onClick={() =>
                      sendEcommerceEvent("add_to_cart", {
                        value: acc.priceUsd,
                        items: [
                          {
                            item_id: acc.sku,
                            item_name: acc.name.en,
                            item_brand: "Evminov",
                            item_category: "Accessory",
                            price: acc.priceUsd,
                            quantity: 1,
                          },
                        ],
                        extraParams: {
                          location: "pdp_accessory",
                          addon_id: acc.id,
                          product_slug: product.slug,
                          locale: lang,
                        },
                      })
                    }
                    className="rounded-lg bg-slate-950 px-2.5 py-1.5 text-[11px] font-bold text-white hover:bg-teal-700"
                  >
                    {accCopy.addToOrder} →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Room & Wall Visualizer + Craftsmanship Hotspot Studio */}
        <div className="-mx-4 mt-8 overflow-x-clip sm:mx-0 sm:mt-10 sm:overflow-hidden sm:rounded-3xl sm:border sm:border-stone-200/80">
          <InteractiveRoomVisualizerSection lang={lang} />
        </div>
        <div className="-mx-4 mt-4 overflow-x-clip sm:mx-0 sm:mt-6">
          <WoodCraftsmanshipInspector lang={lang} />
        </div>

        {/* 30-Year Verified Owner Reviews */}
        <div className="mt-8 border-t border-slate-200 pt-2">
          <VerifiedReviewsSection lang={lang} productSlug={product.slug} />
        </div>

        <RegionalMarketBrief silo="product" slug={product.slug} lang={lang} />

        {/* Product FAQs */}
        {mergedFaqs.length > 0 && (
          <section className="mt-12">
            <h2 className="font-display text-2xl font-black text-slate-950">
              {pd.faqsHeading}
            </h2>
            <div className="mt-4 space-y-3">
              {mergedFaqs.map((faq) => (
                <details
                  key={faq.q}
                  open
                  className="rounded-2xl border border-slate-200 bg-white p-5"
                >
                  <summary className="cursor-pointer font-bold text-slate-950">
                    {faq.q}
                  </summary>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>
          </section>
        )}

        {/* Related Models */}
        <section className="mt-14 border-t border-slate-200 pt-10">
          <h2 className="font-display text-2xl font-black text-slate-950">
            {pd.relatedHeading}
          </h2>
          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {related.map((item) => {
              const rl = getLocalizedProduct(item, lang);
              return (
              <Link
                key={item.slug}
                href={getLocalizedHref(`/products/${item.slug}/`, lang)}
                className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-teal-600"
              >
                <p className="text-xs font-bold text-teal-700">{rl.badge}</p>
                <p className="mt-1 font-display text-base font-bold text-slate-950">
                  {rl.name}
                </p>
                <p className="mt-2 text-sm font-black text-slate-900">
                  {pd.fromPrefix} {formatUSD(item.directPriceUsd, lang)}
                </p>
              </Link>
              );
            })}
          </div>
        </section>
      </div>
    </>
  );
}
