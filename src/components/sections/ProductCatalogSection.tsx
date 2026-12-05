"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calculator,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Gift,
  Plus,
  ShieldCheck,
  Star,
} from "lucide-react";
import { Locale } from "@/i18n/types";
import { getDictionary } from "@/i18n/dictionaries";
import {
  getProductPrice,
  OFFICIAL_ACCESSORIES,
  OfficialAccessory,
  PRODUCTS,
  ProductItem,
} from "@/data/products";
import {
  IS_CANADA,
  IS_EUROPE,
  IS_ONLINE_PAYMENT_LIVE,
  IS_UKRAINE,
} from "@/lib/region-config";
import { PRODUCT_RATING_SUMMARY } from "@/data/reviews";
import { formatKlarnaBiWeekly, formatUSD } from "@/lib/physics";
import { buildPrefilledOrderUrl, getLocalizedHref } from "@/lib/url";
import { OptimizedImage } from "@/components/ui/OptimizedImage";
import { sendEcommerceEvent } from "@/lib/gtm";
import {
  ACCESSORIES_SECTION_COPY,
  CATALOG_SECTION_COPY,
  EU_PRIVATE_CARRIER_CALLOUT,
  formatWeightLimit,
  getLocalizedFinish,
  getLocalizedProduct,
} from "@/i18n/locales/catalog";

const FINISH_SWATCH_COLOR: Record<string, string> = {
  "Light Natural Pine": "bg-[#E6C79C] border-[#C59F6C]",
  "Dark Walnut Pine": "bg-[#5C3A21] border-[#3E2614]",
  "Gym Stealth Black": "bg-slate-900 border-slate-700",
  "Natural Warm Amber Alder": "bg-[#C8844B] border-[#9A5E2F]",
  "Royal Cognac Alder": "bg-[#8B4513] border-[#5E2D0C]",
  "Natural Beech": "bg-[#DFBE93] border-[#B69469]",
  "Matching Pine Tone": "bg-[#D9B382] border-[#B08A5A]",
};

const ARIA_PREV_PHOTO: Record<Locale, string> = {
  en: "Previous photo",
  es: "Foto anterior",
  fr: "Photo précédente",
  de: "Vorheriges Foto",
  pl: "Poprzednie zdjęcie",
  nl: "Vorige foto",
  uk: "Попереднє фото",
  ru: "Предыдущее фото",
};

const ARIA_NEXT_PHOTO: Record<Locale, string> = {
  en: "Next photo",
  es: "Siguiente foto",
  fr: "Photo suivante",
  de: "Nächstes Foto",
  pl: "Następne zdjęcie",
  nl: "Volgende foto",
  uk: "Наступне фото",
  ru: "Следующее фото",
};

const RATING_SUFFIX: Record<Locale, string> = {
  en: "verified evaluations",
  es: "evaluaciones verificadas",
  fr: "évaluations vérifiées",
  de: "verifizierte Bewertungen",
  pl: "zweryfikowanych ocen",
  nl: "geverifieerde beoordelingen",
  uk: "перевірених оцінок",
  ru: "проверенных оценок",
};

const SCROLL_CONTROLS: Record<Locale, { left: string; right: string }> = {
  en: { left: "Scroll left", right: "Scroll right" },
  es: { left: "Desplazar a la izquierda", right: "Desplazar a la derecha" },
  fr: { left: "Faire défiler à gauche", right: "Faire défiler à droite" },
  de: { left: "Nach links scrollen", right: "Nach rechts scrollen" },
  pl: { left: "Przewiń w lewo", right: "Przewiń w prawo" },
  nl: { left: "Naar links scrollen", right: "Naar rechts scrollen" },
  uk: { left: "Прокрутити ліворуч", right: "Прокрутити праворуч" },
  ru: { left: "Прокрутить влево", right: "Прокрутить вправо" },
};

const DIRECT_PAYMENT_CARD_NOTE: Record<Locale, string> = {
  en: "$0 due today • Payment link sent after confirmation",
  es: "$0 hoy • Enlace de pago tras confirmar",
  fr: "0 $ aujourd'hui • Lien de paiement après validation",
  de: "0 $ heute • Zahlungslink nach Bestätigung",
  pl: "0 zł/USD dziś • Link do płatności po potwierdzeniu",
  nl: "$0 vandaag • Betaallink na bevestiging",
  uk: "0 ₴ сьогодні • Реквізити після підтвердження",
  ru: "Без предоплаты • Реквизиты после подтверждения",
};

interface ConfiguratorCopy {
  widthLabel: string;
  standardTitle: string;
  standardSub: string;
  wideTitle: string;
  wideSub: string;
  shippingLabel: string;
  directTitle: string;
  directBadge: string;
  expressTitle: string;
  expressSub: string;
  activeDirectPill: string;
  activeExpressPill: string;
  includedOneLine: string;
  hsaNote: string;
  hsaGuideLink: string;
  euFreeNote: string;
  uaNote: string;
  detailsToggle: string;
  calcHelperText: string;
  calcHelperCta: string;
  fullSpecsLink: string;
  optionalBadge: string;
  optionalSubtitle: string;
  addBtnShort: string;
  wallPanelGroupTitle: string;
  wallPanelGroupBenefit: string;
  carryCaseGroupTitle: string;
  carryCaseGroupBenefit: string;
  standGroupBenefit: string;
  hooksGroupBenefit: string;
}

const CONFIGURATOR_COPY: Record<Locale, ConfiguratorCopy> = {
  en: {
    widthLabel: "1. Choose Board Width (by User Weight)",
    standardTitle: "26 cm Standard",
    standardSub: "Up to 100 kg / 220 lbs",
    wideTitle: "30 cm Reinforced Wide",
    wideSub: ">100 kg (up to 150 kg / 330 lbs)",
    shippingLabel: "2. Choose Delivery Speed",
    directTitle: "Direct from Ukraine (~2 weeks)",
    directBadge: "Best Price",
    expressTitle: IS_CANADA ? "Canada Express (3–6 days)" : "US Express Hub (1–4 days)",
    expressSub: "Fast warehouse dispatch",
    activeDirectPill: "Direct (~2 wks)",
    activeExpressPill: IS_CANADA ? "Canada Express" : "US Express (1–4d)",
    includedOneLine: "Includes: Glisson Neck Loop + Wall Mount Kit + 60-Day Trial + 1-Yr Warranty",
    hsaNote: IS_CANADA
      ? "Extended Health / CRA Line 33099 itemized receipt included (prescription may be required)."
      : "Eligible for ~25–35% pre-tax HSA/FSA savings with provider LMN & plan approval.",
    hsaGuideLink: IS_CANADA ? "Benefits Guide" : "HSA/FSA LMN Guide",
    euFreeNote: "€0 extra shipping • 1–2 weeks • 0% EU customs duty (HS 9506.91)",
    uaNote: "Петля Гліссона у подарунок • Доставка 3–5 роб. днів",
    detailsToggle: "Specs & what's in the box",
    calcHelperText: "Not sure which width or starting angle fits your height & weight?",
    calcHelperCta: "Open Angle & Sizing Calculator",
    fullSpecsLink: "Full spec comparison & box contents",
    optionalBadge: "Optional Add-Ons",
    optionalSubtitle:
      "Not required to start — wall mounting hardware and the Glisson Cervical Loop are already included with every board.",
    addBtnShort: "+ Add",
    wallPanelGroupTitle: "Wall Protection Panel (26 cm / 30 cm)",
    wallPanelGroupBenefit: "Protects drywall & paint behind your board (auto-matched to width).",
    carryCaseGroupTitle: "Protective Carry Case (3-Pc or 2-Pc)",
    carryCaseGroupBenefit: "2-bag set for 3-piece or single fitted bag for 2-piece storage.",
    standGroupBenefit: "Zero wall drilling — freestanding ladder stand for apartments & rentals.",
    hooksGroupBenefit: "Steel hooks for mounting on the Ladder Stand or Swedish wall.",
  },
  es: {
    widthLabel: "1. Elige el Ancho (según tu peso)",
    standardTitle: "26 cm Estándar",
    standardSub: "Hasta 100 kg / 220 lbs",
    wideTitle: "30 cm Reforzada Ancha",
    wideSub: ">100 kg (hasta 150 kg / 330 lbs)",
    shippingLabel: "2. Elige Velocidad de Envío",
    directTitle: "Directo de Ucrania (~2 semanas)",
    directBadge: "Mejor Precio",
    expressTitle: IS_CANADA ? "Canadá Express (3–6 días)" : "EE. UU. Express (1–4 días)",
    expressSub: "Envío rápido local",
    activeDirectPill: "Directo (~2 sem.)",
    activeExpressPill: IS_CANADA ? "Canadá Express" : "Express (1–4 días)",
    includedOneLine: "Incluye: Lazo Glisson + Kit de Pared + Prueba 60 Días + Garantía 1 Año",
    hsaNote: IS_CANADA
      ? "Recibo detallado para Extended Health / CRA Línea 33099 incluido."
      : "Ahorra ~25–35% con HSA/FSA presentando carta LMN médica y aprobación del plan.",
    hsaGuideLink: "Guía HSA/FSA",
    euFreeNote: "€0 envío extra • 1–2 semanas • 0% arancel UE (HS 9506.91)",
    uaNote: "Lazo Glisson gratis • Entrega 3–5 días hábiles",
    detailsToggle: "Especificaciones y contenido",
    calcHelperText: "¿Dudas sobre el ancho o el ángulo inicial para tu estatura y peso?",
    calcHelperCta: "Abrir Calculadora de Ángulo",
    fullSpecsLink: "Ver tabla comparativa y contenido",
    optionalBadge: "Accesorios Opcionales",
    optionalSubtitle:
      "No son obligatorios para empezar — el kit de montaje en pared y el Lazo Glisson ya vienen incluidos.",
    addBtnShort: "+ Añadir",
    wallPanelGroupTitle: "Panel Protector de Pared (26 / 30 cm)",
    wallPanelGroupBenefit: "Protege pintura y pared detrás de tu tabla (ajustado a tu ancho).",
    carryCaseGroupTitle: "Funda de Transporte (3 o 2 Piezas)",
    carryCaseGroupBenefit: "Set de 2 bolsas (3 piezas) o funda individual (2 piezas).",
    standGroupBenefit: "Sin perforar paredes — soporte independiente ideal para alquileres.",
    hooksGroupBenefit: "Ganchos de acero para fijar en el soporte o espaldera.",
  },
  fr: {
    widthLabel: "1. Choisissez la Largeur (selon le poids)",
    standardTitle: "26 cm Standard",
    standardSub: "Jusqu'à 100 kg / 220 lb",
    wideTitle: "30 cm Large Renforcée",
    wideSub: ">100 kg (jusqu'à 150 kg / 330 lb)",
    shippingLabel: "2. Choisissez la Livraison",
    directTitle: "Direct d'Ukraine (~2 semaines)",
    directBadge: "Meilleur Prix",
    expressTitle: IS_CANADA ? "Canada Express (3–6 j)" : "Express USA (1–4 j)",
    expressSub: "Expédition rapide",
    activeDirectPill: "Direct (~2 sem.)",
    activeExpressPill: IS_CANADA ? "Canada Express" : "Express (1–4 j)",
    includedOneLine: "Inclus : Sangle Glisson + Kit Mural + Essai 60 Jours + Garantie 1 An",
    hsaNote: IS_CANADA
      ? "Reçu détaillé inclus pour assurance collective ou crédit d'impôt ARC Ligne 33099."
      : "Éligible HSA/FSA (~25–35% d'économie) avec lettre LMN et accord du régime.",
    hsaGuideLink: IS_CANADA ? "Guide Assurance" : "Guide HSA/FSA",
    euFreeNote: "0 € port en sus • 1–2 semaines • 0 % douane UE (SH 9506.91)",
    uaNote: "Sangle Glisson offerte • Livraison 3–5 j",
    detailsToggle: "Caractéristiques & contenu",
    calcHelperText: "Hésitez-vous sur la largeur ou l'angle adapté à votre taille ?",
    calcHelperCta: "Ouvrir le Calculateur d'Angle",
    fullSpecsLink: "Tableau comparatif complet & contenu",
    optionalBadge: "Accessoires Optionnels",
    optionalSubtitle:
      "Non requis pour débuter — les fixations murales et la sangle Glisson sont déjà incluses avec chaque planche.",
    addBtnShort: "+ Ajouter",
    wallPanelGroupTitle: "Panneau Mural Protecteur (26 / 30 cm)",
    wallPanelGroupBenefit: "Protège vos murs derrière la planche (adapté à la largeur choisie).",
    carryCaseGroupTitle: "Housse de Transport (3 ou 2 Pièces)",
    carryCaseGroupBenefit: "Lot 2 sacs (3 pièces) ou housse simple (2 pièces).",
    standGroupBenefit: "Zéro perçage — support-échelle autoportant pour appartements.",
    hooksGroupBenefit: "Crochets en acier pour support-échelle ou espalier suédois.",
  },
  de: {
    widthLabel: "1. Breite wählen (nach Körpergewicht)",
    standardTitle: "26 cm Standard",
    standardSub: "Bis 100 kg",
    wideTitle: "30 cm Verstärkt Breit",
    wideSub: ">100 kg (bis 150 kg)",
    shippingLabel: "2. Lieferart wählen",
    directTitle: "Direktversand (~2 Wochen)",
    directBadge: "Bester Preis",
    expressTitle: "Express-Versand (1–4 Tage)",
    expressSub: "Schneller Lagerversand",
    activeDirectPill: "Direkt (~2 Wo.)",
    activeExpressPill: "Express (1–4 Tage)",
    includedOneLine: "Inklusive: Glisson-Schlaufe + Wandmontage-Set + 60 Tage Test + 1 Jahr Garantie",
    hsaNote: "Aufgeschlüsselte Rechnung inklusive (Erstattung je nach Tarif/LMN möglich).",
    hsaGuideLink: "Leitfaden ansehen",
    euFreeNote: "€0 Zusatzversand • 1–2 Wochen • 0 % EU-Zoll (HS 9506.91)",
    uaNote: "Glisson-Schlaufe gratis • Lieferung 3–5 Tage",
    detailsToggle: "Technische Daten & Lieferumfang",
    calcHelperText: "Unsicher bei Breite oder Startwinkel für Ihre Körpergröße?",
    calcHelperCta: "Winkel- & Größenrechner öffnen",
    fullSpecsLink: "Vollständiger Vergleich & Lieferumfang",
    optionalBadge: "Optionales Zubehör",
    optionalSubtitle:
      "Nicht zwingend nötig — Wandhalterung und Glisson-Nackenschlaufe sind bereits bei jedem Board enthalten.",
    addBtnShort: "+ Hinzufügen",
    wallPanelGroupTitle: "Wandschutzplatte (26 / 30 cm)",
    wallPanelGroupBenefit: "Schützt Tapete & Wand hinter dem Board (passend zur gewählten Breite).",
    carryCaseGroupTitle: "Schutz-Tragetasche (3- oder 2-teilig)",
    carryCaseGroupBenefit: "2-Taschen-Set für 3-teilig oder Einzeltasche für 2-teilig.",
    standGroupBenefit: "Ohne Bohren — freistehender Leiterständer für Mietwohnungen.",
    hooksGroupBenefit: "Stahlhaken für Leiterständer oder Sprossenwand.",
  },
  pl: {
    widthLabel: "1. Wybierz szerokość (wg wagi)",
    standardTitle: "26 cm Standard",
    standardSub: "Do 100 kg",
    wideTitle: "30 cm Wzmocniona",
    wideSub: ">100 kg (do 150 kg)",
    shippingLabel: "2. Wybierz dostawę",
    directTitle: "Bezpośrednio z Ukrainy (~2 tyg.)",
    directBadge: "Najlepsza cena",
    expressTitle: "Wysyłka Express (1–4 dni)",
    expressSub: "Szybka wysyłka z magazynu",
    activeDirectPill: "Direct (~2 tyg.)",
    activeExpressPill: "Express (1–4 dni)",
    includedOneLine: "W cenie: Pętla Glissona + zestaw ścienny + 60 dni testu + 1 rok gwarancji",
    hsaNote: "Szczegółowa faktura w zestawie (dla planów zdrowotnych / LMN w USA).",
    hsaGuideLink: "Poradnik rozliczeń",
    euFreeNote: "0 € dopłaty za wysyłkę • 1–2 tygodnie • 0% cła UE (HS 9506.91)",
    uaNote: "Pętla Glissona gratis • Dostawa 3–5 dni",
    detailsToggle: "Specyfikacja i zawartość zestawu",
    calcHelperText: "Nie wiesz, jaką szerokość lub kąt początkowy wybrać?",
    calcHelperCta: "Otwórz kalkulator kąta",
    fullSpecsLink: "Pełna tabela porównawcza i zawartość",
    optionalBadge: "Opcjonalne akcesoria",
    optionalSubtitle:
      "Nieobowiązkowe na start — zestaw do montażu na ścianie i pętla Glissona są już w komplecie.",
    addBtnShort: "+ Dodaj",
    wallPanelGroupTitle: "Panel ochronny na ścianę (26 / 30 cm)",
    wallPanelGroupBenefit: "Chroni ścianę i farbę za deską (dopasowany do wybranej szerokości).",
    carryCaseGroupTitle: "Pokrowiec transportowy (3- lub 2-cz.)",
    carryCaseGroupBenefit: "Zestaw 2 toreb (3-cz.) lub 1 torba (2-cz.).",
    standGroupBenefit: "Bez wiercenia w ścianie — wolnostojący stojak do mieszkań.",
    hooksGroupBenefit: "Stalowe haki do stojaka lub drabinki gimnastycznej.",
  },
  nl: {
    widthLabel: "1. Kies breedte (op basis van gewicht)",
    standardTitle: "26 cm Standaard",
    standardSub: "Tot 100 kg",
    wideTitle: "30 cm Versterkt Breed",
    wideSub: ">100 kg (tot 150 kg)",
    shippingLabel: "2. Kies bezorgsnelheid",
    directTitle: "Direct uit Oekraïne (~2 weken)",
    directBadge: "Beste prijs",
    expressTitle: "Express Levering (1–4 dagen)",
    expressSub: "Snelle verzending",
    activeDirectPill: "Direct (~2 wk.)",
    activeExpressPill: "Express (1–4 d.)",
    includedOneLine: "Inbegrepen: Glisson-neklus + muurkit + 60 dagen proef + 1 jaar garantie",
    hsaNote: "Gespecificeerde factuur inbegrepen voor zakelijke of zorgvergoeding.",
    hsaGuideLink: "Bekijk gids",
    euFreeNote: "€0 extra verzending • 1–2 weken • 0% EU-invoerrecht (HS 9506.91)",
    uaNote: "Gratis Glisson-lus • 3–5 werkdagen",
    detailsToggle: "Specificaties & inhoud van de doos",
    calcHelperText: "Twijfelt u over de breedte of starthoek voor uw lengte?",
    calcHelperCta: "Open Hoek- & Maatcalculator",
    fullSpecsLink: "Volledige vergelijkingstabel & inhoud",
    optionalBadge: "Optionele accessoires",
    optionalSubtitle:
      "Niet verplicht om te starten — muurbevestiging en Glisson-neklus zijn al bij elk board inbegrepen.",
    addBtnShort: "+ Toevoegen",
    wallPanelGroupTitle: "Wandbeschermingspaneel (26 / 30 cm)",
    wallPanelGroupBenefit: "Beschermt muur en verf achter het board (aangepast aan uw breedte).",
    carryCaseGroupTitle: "Beschermende draagtas (3- of 2-delig)",
    carryCaseGroupBenefit: "2-delige tassenset (3-delig) of enkele tas (2-delig).",
    standGroupBenefit: "Zonder boren — vrijstaande ladderstandaard voor huurwoningen.",
    hooksGroupBenefit: "Stalen haken voor ladderstandaard of Zweeds wandrek.",
  },
  uk: {
    widthLabel: "1. Оберіть ширину (за вагою користувача)",
    standardTitle: "26 см Стандарт",
    standardSub: "До 100 кг (220 lbs)",
    wideTitle: "30 см Посилена широка",
    wideSub: "Понад 100 кг (до 150 кг)",
    shippingLabel: "2. Оберіть спосіб доставки",
    directTitle: "Прямо з України (~2 тижні)",
    directBadge: "Найвигідніше",
    expressTitle: IS_CANADA ? "Експрес по Канаді (3–6 дн.)" : "Експрес зі складу США (1–4 дні)",
    expressSub: "Швидка відправка зі складу",
    activeDirectPill: "Direct (~2 тиж.)",
    activeExpressPill: IS_CANADA ? "Canada Express" : "US Express (1–4 дні)",
    includedOneLine: "У ціну входить: Петля Гліссона + кріплення на стіну + 60 днів тесту + гарантія 1 рік",
    hsaNote: IS_CANADA
      ? "Надаємо інвойс для Extended Health / CRA Line 33099."
      : "Можлива компенсація HSA/FSA (~25–35% економії) за наявності листа LMN від лікаря та схвалення плану.",
    hsaGuideLink: "Гайд HSA/FSA",
    euFreeNote: "€0 доплати за доставку • 1–2 тижні • 0% мита ЄС (HS 9506.91)",
    uaNote: "Петля Гліссона у подарунок • Доставка 3–5 роб. днів",
    detailsToggle: "Характеристики та комплектація",
    calcHelperText: "Не впевнені, яку ширину або кут обрати під ваш зріст і вагу?",
    calcHelperCta: "Калькулятор кута та розміру",
    fullSpecsLink: "Повна таблиця порівняння та комплектація",
    optionalBadge: "Додаткові аксесуари",
    optionalSubtitle:
      "Необов'язкові для старту — базове кріплення на стіну та Петля Гліссона вже входять у комплект кожної дошки.",
    addBtnShort: "+ Додати",
    wallPanelGroupTitle: "Захисна панель на стіну (26 / 30 см)",
    wallPanelGroupBenefit: "Захищає стіну та шпалери за дошкою (підбирається під вашу ширину).",
    carryCaseGroupTitle: "Захисний чохол для зберігання",
    carryCaseGroupBenefit: "Комплект 2 сумки для 3-секційної або 1 сумка для 2-секційної.",
    standGroupBenefit: "Без свердління стін — підлогова стійка-драбинка для орендованих квартир.",
    hooksGroupBenefit: "Посилені сталеві гачки для стійки або шведської стінки.",
  },
  ru: {
    widthLabel: "1. Выберите ширину (по весу пользователя)",
    standardTitle: "26 см Стандарт",
    standardSub: "До 100 кг (220 lbs)",
    wideTitle: "30 см Усиленная широкая",
    wideSub: "Свыше 100 кг (до 150 кг)",
    shippingLabel: "2. Выберите способ доставки",
    directTitle: "Напрямую из Украины (~2 недели)",
    directBadge: "Лучшая цена",
    expressTitle: IS_CANADA ? "Экспресс по Канаде (3–6 дн.)" : "Экспресс со склада США (1–4 дня)",
    expressSub: "Быстрая отправка со склада",
    activeDirectPill: "Direct (~2 нед.)",
    activeExpressPill: IS_CANADA ? "Canada Express" : "US Express (1–4 дня)",
    includedOneLine: "В цену входит: Петля Глиссона + крепление на стену + 60 дней теста + гарантия 1 год",
    hsaNote: IS_CANADA
      ? "Выдаём инвойс для Extended Health / CRA Line 33099."
      : "Возможна компенсация HSA/FSA (~25–35% экономии) при наличии письма LMN от врача и одобрении плана.",
    hsaGuideLink: "Гайд HSA/FSA",
    euFreeNote: "€0 доплаты за доставку • 1–2 недели • 0% пошлины ЕС (HS 9506.91)",
    uaNote: "Петля Глиссона в подарок • Доставка 3–5 раб. дней",
    detailsToggle: "Характеристики и комплектация",
    calcHelperText: "Сомневаетесь, какую ширину или стартовый угол выбрать под ваш рост и вес?",
    calcHelperCta: "Калькулятор угла и размера",
    fullSpecsLink: "Полная таблица сравнения и комплектация",
    optionalBadge: "Дополнительные аксессуары",
    optionalSubtitle:
      "Необязательны для старта — базовое крепление на стену и Петля Глиссона уже включены в стоимость каждой доски.",
    addBtnShort: "+ Добавить",
    wallPanelGroupTitle: "Защитная панель на стену (26 / 30 см)",
    wallPanelGroupBenefit: "Защищает стену и обои за доской (подбирается под вашу ширину).",
    carryCaseGroupTitle: "Защитный чехол для хранения",
    carryCaseGroupBenefit: "Комплект 2 сумки для 3-секционной или 1 сумка для 2-секционной.",
    standGroupBenefit: "Без сверления стен — напольная стойка-лесенка для съёмного жилья.",
    hooksGroupBenefit: "Усиленные стальные крючки для стойки или шведской стенки.",
  },
};

const PLAIN_MODEL_SUMMARY: Record<string, Record<Locale, string>> = {
  "3-piece-travel-board": {
    en: "Full-length 230–245 cm board in 3 compact sections. Best for full decompression exercises, tall users, and everyday family use.",
    es: "Tabla completa de 230–245 cm en 3 secciones. Ideal para toda la rutina de ejercicios, personas altas y uso familiar.",
    fr: "Planche pleine longueur (230–245 cm) en 3 sections. Idéale pour tous les exercices, grandes tailles et usage familial.",
    de: "Volle 230–245 cm Länge in 3 kompakten Teilen. Optimal für alle Übungen, große Nutzer und die ganze Familie.",
    pl: "Pełna długość 230–245 cm w 3 sekcjach. Najlepsza do pełnego zestawu ćwiczeń, wyższych osób i całej rodziny.",
    nl: "Volledige lengte (230–245 cm) in 3 compacte delen. Beste keuze voor alle oefeningen, lange gebruikers en gezinnen.",
    uk: "Повнорозмірна дошка 230–245 см із 3 компактних секцій. Найкращий вибір для повного курсу вправ, високого зросту й усієї родини.",
    ru: "Полноразмерная доска 230–245 см из 3 компактных секций. Лучший выбор для полного курса упражнений, высокого роста и всей семьи.",
  },
  "2-piece-folding-board": {
    en: "Compact 2-section \"Spine Toothbrush\" model. Folds faster for closets or apartments — built for quick 10-minute daily relief.",
    es: "Modelo compacto de 2 piezas («Cepillo Espinal»). Más rápido de guardar en armarios — ideal para alivio diario en 10 minutos.",
    fr: "Modèle compact en 2 sections (« Brosse Vertébrale »). Rapide à ranger en appartement — idéal pour 10 min de détente par jour.",
    de: "Kompaktes 2-teiliges Modell („Wirbelsäulen-Zahnbürste“). Schnell im Schrank verstaut — ideal für tägliche 10-Min.-Entlastung.",
    pl: "Kompaktowy model 2-częściowy („Szczoteczka do kręgosłupa”). Szybkie składanie do szafy — idealny do codziennej 10-min. ulgi.",
    nl: "Compact 2-delig model (\"Ruggengraat-tandenborstel\"). Snel op te bergen in een kast — ideaal voor dagelijks 10 min. herstel.",
    uk: "Компактна модель «Зубна щітка» з 2 частин. Найзручніше складати у шафу — ідеально для швидкої щоденної розгрузки за 10 хв.",
    ru: "Компактная модель «Зубная щётка» из 2 частей. Быстрее складывается в шкаф — идеально для ежедневной разгрузки за 10 минут.",
  },
  "1-piece-solid-board": {
    en: "Classic 1-piece solid panel (230–245 cm) with zero joints. Best value when you mount permanently and don't need folding transport.",
    es: "Panel sólido clásico de 1 pieza (230–245 cm) sin uniones. El mejor precio si no necesitas plegarla ni transportarla.",
    fr: "Planche monobloc classique (230–245 cm) sans raccord. Le meilleur tarif si vous n'avez pas besoin de la démonter.",
    de: "Klassisches einteiliges Massiv-Board (230–245 cm) ohne Verbindung. Bester Preis ohne Faltmechanismus.",
    pl: "Klasyczna jednoczęściowa deska (230–245 cm) bez łączeń. Najlepsza cena, jeśli nie planujesz jej przewozić.",
    nl: "Klassiek massief board uit 1 stuk (230–245 cm) zonder koppeling. Voordeligste keuze als inklappen niet nodig is.",
    uk: "Класичний цільний Профілактор з 1 частини (230–245 см) без стиків. Найвигідніша ціна, якщо не потрібне перевезення.",
    ru: "Классический цельный Профилактор из 1 части (230–245 см) без стыков. Самая выгодная цена, если перевозка не требуется.",
  },
  "2-piece-full-board": {
    en: "Full-length 230–245 cm board split into 2 sections with a rigid steel coupler — easy to fit in elevators and car trunks.",
    es: "Tabla completa de 230–245 cm dividida en 2 secciones — fácil de llevar en ascensor o maletero.",
    fr: "Planche complète 230–245 cm en 2 sections — facile à transporter en ascenseur ou en voiture.",
    de: "Volle 230–245 cm Länge in 2 Teilen mit Stahlkupplung — passt bequem in Aufzug und Kofferraum.",
    pl: "Pełna długość 230–245 cm w 2 sekcjach ze stalowym łącznikiem — łatwa do wniesienia do windy lub bagażnika.",
    nl: "Volledige 230–245 cm lengte in 2 delen met stalen koppeling — past makkelijk in lift en kofferbak.",
    uk: "Повнорозмірний Профілактор 230–245 см з 2 частин зі сталевим замком — зручно заносити в ліфт і перевозити в авто.",
    ru: "Полноразмерный Профилактор 230–245 см из 2 частей со стальным замком — удобно заносить в лифт и возить в машине.",
  },
};

export function ProductCard({
  product,
  lang,
  headingLevel = "h3",
  selectedWidth = "standard",
  selectedShipping = "direct",
}: {
  product: ProductItem;
  lang: Locale;
  headingLevel?: "h2" | "h3";
  selectedWidth?: "standard" | "wide";
  selectedShipping?: "direct" | "express";
}) {
  const CardTitleTag = headingLevel;
  const ui = getDictionary(lang).productUi;
  const cc = CATALOG_SECTION_COPY[lang];
  const cfg = CONFIGURATOR_COPY[lang];
  const lp = getLocalizedProduct(product, lang);

  const effectiveShipping: "direct" | "express" =
    IS_EUROPE || IS_UKRAINE ? "direct" : selectedShipping;
  const activePrice = getProductPrice(product, selectedWidth, effectiveShipping);
  const activeWeightLbs =
    selectedWidth === "wide" ? product.wideWeightLimitLbs : product.weightLimitLbs;
  const activeWidthLabel =
    selectedWidth === "wide" ? cfg.wideTitle : cfg.standardTitle;
  const activeShippingLabel =
    effectiveShipping === "express" ? cfg.activeExpressPill : cfg.activeDirectPill;

  const gallery =
    product.galleryImages.length > 0
      ? product.galleryImages
      : [{ url: product.image, label: lp.name }];
  const [imgIdx, setImgIdx] = useState(0);
  const activeSlide = gallery[imgIdx] ?? gallery[0];

  const prevImg = () =>
    setImgIdx((prev) => (prev === 0 ? gallery.length - 1 : prev - 1));
  const nextImg = () =>
    setImgIdx((prev) => (prev === gallery.length - 1 ? 0 : prev + 1));

  const plainSummary =
    PLAIN_MODEL_SUMMARY[product.slug]?.[lang] || lp.subtitle;

  const orderHref = buildPrefilledOrderUrl({
    lang,
    product: product.slug,
    width: selectedWidth,
    shipping: effectiveShipping,
    step: 2,
  });

  return (
    <article className="flex min-w-0 flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:shadow-xl">
      {/* Interactive Product Mini-Gallery */}
      <div className="bg-[#F4F7F9]">
        <div className="group relative aspect-[16/10] w-full overflow-hidden sm:aspect-[4/3]">
          <OptimizedImage
            src={activeSlide.url}
            alt={`${lp.name} — ${activeSlide.label}`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 45vw"
            className="object-contain p-2 transition-transform duration-300"
          />

          <div className="pointer-events-none absolute inset-x-3 top-3 flex items-start justify-between gap-2">
            <span className="min-w-0 max-w-full rounded-full bg-slate-950/90 px-2.5 py-1 text-[10px] leading-tight font-bold text-amber-300 backdrop-blur sm:px-3 sm:text-[11px]">
              {lp.badge}
            </span>
            {product.popular && (
              <span className="shrink-0 rounded-full bg-emerald-500 px-2.5 py-1 text-[10px] leading-tight font-black uppercase text-slate-950 shadow">
                {cc.mostPopular}
              </span>
            )}
          </div>

          {gallery.length > 1 && (
            <>
              <button
                type="button"
                onClick={prevImg}
                aria-label={ARIA_PREV_PHOTO[lang]}
                className="absolute left-2.5 top-1/2 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-slate-200/80 bg-white/90 text-slate-800 shadow-sm backdrop-blur transition hover:bg-slate-950 hover:text-white sm:h-10 sm:w-10"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={nextImg}
                aria-label={ARIA_NEXT_PHOTO[lang]}
                className="absolute right-2.5 top-1/2 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-slate-200/80 bg-white/90 text-slate-800 shadow-sm backdrop-blur transition hover:bg-slate-950 hover:text-white sm:h-10 sm:w-10"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
              <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2">
                <span className="max-w-[75%] truncate rounded-full bg-slate-950/80 px-2.5 py-0.5 text-[10px] font-bold text-white backdrop-blur-sm">
                  {activeSlide.label}
                </span>
                <span className="shrink-0 rounded-full bg-slate-950/75 px-2 py-0.5 text-[10px] font-bold text-slate-200 backdrop-blur-sm">
                  {imgIdx + 1} / {gallery.length}
                </span>
              </div>
            </>
          )}
        </div>

        {/* Horizontal Thumbnail Strip (single compact row with scroll) */}
        {gallery.length > 1 && (
          <div className="no-scrollbar hidden gap-1.5 overflow-x-auto border-t border-slate-200/70 bg-white/80 px-3 py-2 sm:flex">
            {gallery.map((item, idx) => {
              const isSelected = idx === imgIdx;
              return (
                <button
                  key={`${item.url}-${idx}`}
                  type="button"
                  onClick={() => setImgIdx(idx)}
                  aria-label={item.label}
                  aria-pressed={isSelected}
                  className={`relative aspect-[4/3] w-[calc((100%-30px)/6)] min-w-[54px] shrink-0 cursor-pointer overflow-hidden rounded-lg border bg-[#F4F7F9] transition ${
                    isSelected
                      ? "border-teal-600 ring-2 ring-teal-500/30"
                      : "border-slate-200 opacity-75 hover:opacity-100"
                  }`}
                >
                  <OptimizedImage
                    src={item.url}
                    alt={item.label}
                    fill
                    sizes="80px"
                    className="object-contain p-0.5"
                  />
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-6">
        {product.slug in PRODUCT_RATING_SUMMARY && (
          <div className="mb-1.5 flex items-center gap-1.5 text-xs">
            <span className="inline-flex items-center gap-0.5 text-amber-500">
              {[0, 1, 2, 3, 4].map((idx) => (
                <Star key={idx} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              ))}
            </span>
            <span className="font-black text-slate-950">
              {
                PRODUCT_RATING_SUMMARY[
                  product.slug as "3-piece-travel-board" | "2-piece-folding-board"
                ].ratingValue
              }
            </span>
            <span className="font-semibold text-slate-500">
              (
              {
                PRODUCT_RATING_SUMMARY[
                  product.slug as "3-piece-travel-board" | "2-piece-folding-board"
                ].reviewCount
              }{" "}
              {RATING_SUFFIX[lang]})
            </span>
          </div>
        )}

        <CardTitleTag className="font-display text-lg font-extrabold text-slate-950 sm:text-xl">
          <Link
            href={getLocalizedHref(`/products/${product.slug}/`, lang)}
            className="hover:text-teal-700"
          >
            {lp.name}
          </Link>
        </CardTitleTag>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
          {plainSummary}
        </p>

        {/* Finish Swatches */}
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          {product.finishes.map((finish) => (
            <span
              key={finish}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700"
            >
              <span
                className={`h-2.5 w-2.5 rounded-full border ${
                  FINISH_SWATCH_COLOR[finish] || "bg-amber-200 border-amber-400"
                }`}
                aria-hidden="true"
              />
              {getLocalizedFinish(finish, lang)}
            </span>
          ))}
        </div>

        {/* Single-Price Checkout Box (replaces 4-5 overlapping numbers) */}
        <div className="mt-4 rounded-2xl border-2 border-teal-700/20 bg-gradient-to-b from-slate-50 to-white p-3.5 sm:p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="rounded-full bg-[#0B1F3A] px-2.5 py-0.5 text-[11px] font-bold text-white">
                {activeWidthLabel}
              </span>
              {!IS_EUROPE && !IS_UKRAINE && (
                <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-900">
                  {activeShippingLabel}
                </span>
              )}
            </div>
            <span className="text-3xl font-black tracking-tight text-slate-950">
              {formatUSD(activePrice, lang)}
            </span>
          </div>

          <p className="mt-2.5 flex items-start gap-1.5 text-xs font-semibold text-teal-900">
            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
            <span>{cfg.includedOneLine}</span>
          </p>

          <div className="mt-2 border-t border-slate-200/80 pt-2 text-[11px] leading-relaxed text-slate-600">
            {IS_UKRAINE ? (
              <p className="font-semibold text-emerald-800">{cfg.uaNote}</p>
            ) : IS_EUROPE ? (
              <p className="font-semibold text-emerald-800">{cfg.euFreeNote}</p>
            ) : (
              <>
                <p>
                  {cfg.hsaNote}{" "}
                  <Link
                    href={getLocalizedHref(
                      "/guides/hsa-fsa-spinal-decompression-lmn-guide/",
                      lang
                    )}
                    data-track-location="catalog_hsa_guide"
                    className="font-bold text-teal-700 underline decoration-teal-600/40 underline-offset-2 hover:text-teal-900"
                  >
                    {cfg.hsaGuideLink}
                  </Link>
                </p>
                <p className="mt-1 text-slate-500">
                  {IS_ONLINE_PAYMENT_LIVE
                    ? `${ui.klarnaLabel} ${formatKlarnaBiWeekly(activePrice, lang)} ${cc.klarnaAprSuffix}`
                    : DIRECT_PAYMENT_CARD_NOTE[lang]}
                </p>
              </>
            )}
          </div>
        </div>

        {/* Desktop Spec Summary + Collapsible Mobile Details */}
        <dl className="mt-3 hidden grid-cols-2 gap-2 rounded-xl bg-slate-50 p-3 text-xs sm:grid">
          <div>
            <dt className="text-slate-500">{ui.weightLimit}</dt>
            <dd className="font-bold text-slate-900">
              {formatWeightLimit(activeWeightLbs, lang)}
            </dd>
          </div>
          <div>
            <dt className="text-slate-500">{ui.heightLimit}</dt>
            <dd className="font-bold text-slate-900">{lp.heightLimitLabel}</dd>
          </div>
        </dl>

        <details className="group mt-3 rounded-xl border border-slate-200/80 bg-slate-50/70 px-3 py-2 text-xs sm:hidden">
          <summary className="flex cursor-pointer list-none items-center justify-between font-bold text-slate-800">
            <span>{cfg.detailsToggle}</span>
            <ChevronDown className="h-4 w-4 text-slate-500 transition group-open:rotate-180" />
          </summary>
          <div className="mt-2.5 space-y-2 border-t border-slate-200/80 pt-2.5">
            <div className="grid grid-cols-2 gap-2">
              <div>
                <p className="text-[11px] text-slate-500">{ui.weightLimit}</p>
                <p className="font-bold text-slate-900">
                  {formatWeightLimit(activeWeightLbs, lang)}
                </p>
              </div>
              <div>
                <p className="text-[11px] text-slate-500">{ui.heightLimit}</p>
                <p className="font-bold text-slate-900">{lp.heightLimitLabel}</p>
              </div>
            </div>
            <ul className="space-y-1 text-slate-700">
              {lp.includes.slice(1, 4).map((inc) => (
                <li key={inc} className="flex items-start gap-1.5">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-700" />
                  <span>{inc}</span>
                </li>
              ))}
            </ul>
          </div>
        </details>

        {IS_EUROPE && product.slug === "1-piece-solid-board" && (
          <div className="mt-3 rounded-xl border border-amber-300/80 bg-amber-50/90 p-3 text-xs text-amber-950">
            <p className="font-extrabold">{EU_PRIVATE_CARRIER_CALLOUT[lang].title}</p>
            <p className="mt-1 leading-relaxed text-amber-900">
              {EU_PRIVATE_CARRIER_CALLOUT[lang].body}
            </p>
          </div>
        )}

        {/* Primary & Secondary CTAs */}
        <div className="mt-auto grid grid-cols-1 gap-2 pt-4 sm:grid-cols-2">
          <Link
            href={orderHref}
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
                    price: activePrice,
                    quantity: 1,
                  },
                ],
                extraParams: {
                  location: "catalog_card",
                  product_slug: product.slug,
                  width: selectedWidth,
                  shipping: effectiveShipping,
                  locale: lang,
                },
              })
            }
            className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl bg-teal-700 px-4 py-2.5 text-center text-xs font-extrabold text-white shadow-sm transition hover:bg-teal-800 sm:order-2"
          >
            <span>
              {ui.orderModel} — {formatUSD(activePrice, lang)}
            </span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0" />
          </Link>
          <Link
            href={getLocalizedHref(`/products/${product.slug}/`, lang)}
            onClick={() =>
              sendEcommerceEvent("view_item", {
                value: activePrice,
                items: [
                  {
                    item_id: product.sku,
                    item_name: product.name,
                    item_brand: "Evminov",
                    item_category: "Spine Decompression Board",
                    price: activePrice,
                    quantity: 1,
                  },
                ],
                extraParams: {
                  location: "catalog_card",
                  product_slug: product.slug,
                  locale: lang,
                },
              })
            }
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-slate-300 px-3 py-2.5 text-center text-xs font-bold text-slate-800 transition hover:bg-slate-50 sm:order-1"
          >
            {ui.viewDetails}
          </Link>
        </div>
      </div>
    </article>
  );
}

export function ProductCatalogSection({
  lang,
  headingLevel = "h2",
  compactHome = false,
}: {
  lang: Locale;
  headingLevel?: "h1" | "h2";
  compactHome?: boolean;
}) {
  const HeadingTag = headingLevel;
  const SubHeadingTag = headingLevel === "h1" ? "h2" : "h3";
  const ItemHeadingTag = headingLevel === "h1" ? "h3" : "h4";
  const dict = getDictionary(lang);
  const cc = CATALOG_SECTION_COPY[lang];
  const acc = ACCESSORIES_SECTION_COPY[lang];
  const cfg = CONFIGURATOR_COPY[lang];
  const boxScrollRef = useRef<HTMLDivElement>(null);

  const [selectedWidth, setSelectedWidth] = useState<"standard" | "wide">("standard");
  const [selectedShipping, setSelectedShipping] = useState<"direct" | "express">("direct");

  const effectiveShipping: "direct" | "express" =
    IS_EUROPE || IS_UKRAINE ? "direct" : selectedShipping;

  const refProduct = PRODUCTS[0];
  const wideDiff = refProduct
    ? getProductPrice(refProduct, "wide", effectiveShipping) -
      getProductPrice(refProduct, "standard", effectiveShipping)
    : 30;
  const expressDiff = refProduct
    ? getProductPrice(refProduct, selectedWidth, "express") -
      getProductPrice(refProduct, selectedWidth, "direct")
    : 0;

  // Group accessories cleanly into 4 purpose-driven cards
  const findAcc = (id: OfficialAccessory["id"]) =>
    OFFICIAL_ACCESSORIES.find((a) => a.id === id);
  const standAcc = findAcc("ladder-stand-4pc");
  const wallAcc =
    findAcc(selectedWidth === "wide" ? "wall-panel-wide-2pc" : "wall-panel-standard-2pc") ||
    findAcc("wall-panel-standard-2pc");
  const caseAcc = findAcc("carry-case-2bag-3pc") || findAcc("carry-case-1bag-2pc");
  const ladderCaseAcc = findAcc("carry-case-ladder-stand");
  const hooksAcc = findAcc("mounting-hooks");
  const rubberTipsAcc = findAcc("rubber-tips-legs");

  const groupedAccessories = [
    standAcc
      ? {
          item: standAcc,
          title: standAcc.name[lang],
          benefit: cfg.standGroupBenefit,
        }
      : null,
    ladderCaseAcc
      ? {
          item: ladderCaseAcc,
          title: ladderCaseAcc.name[lang],
          benefit: ladderCaseAcc.spec[lang],
        }
      : null,
    wallAcc
      ? {
          item: wallAcc,
          title: cfg.wallPanelGroupTitle,
          benefit: cfg.wallPanelGroupBenefit,
        }
      : null,
    caseAcc
      ? {
          item: caseAcc,
          title: cfg.carryCaseGroupTitle,
          benefit: cfg.carryCaseGroupBenefit,
        }
      : null,
    hooksAcc
      ? {
          item: hooksAcc,
          title: hooksAcc.name[lang],
          benefit: cfg.hooksGroupBenefit,
        }
      : null,
    rubberTipsAcc
      ? {
          item: rubberTipsAcc,
          title: rubberTipsAcc.name[lang],
          benefit: rubberTipsAcc.spec[lang],
        }
      : null,
  ].filter((x): x is { item: OfficialAccessory; title: string; benefit: string } => x !== null);

  const visibleBoxItems = cc.boxItems.filter(
    (item) =>
      !item.src.includes("soft-foot") && !item.src.includes("carriage-foot")
  );

  const scrollBox = (dir: -1 | 1) => {
    boxScrollRef.current?.scrollBy({
      left: dir * 320,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="catalog"
      className={`mx-auto max-w-7xl px-4 ${
        headingLevel === "h1" ? "py-7 sm:py-10 md:py-12" : "py-10 sm:py-14"
      }`}
    >
      <div className="max-w-3xl">
        <span className="text-xs font-extrabold uppercase tracking-wider text-teal-700">
          {cc.eyebrow}
        </span>
        <HeadingTag className="mt-1 break-words font-display text-[1.65rem] font-black leading-[1.15] tracking-tight text-slate-950 sm:text-3xl md:text-4xl">
          {dict.sections.catalogTitle}
        </HeadingTag>
        <p className="mt-2.5 text-sm text-slate-600 sm:text-base">
          {dict.sections.catalogSubtitle}
        </p>
      </div>

      {/* Unified Interactive Configurator Bar (Width + Delivery Speed -> 1 clear price) */}
      <div className="mt-6 rounded-3xl border border-slate-200 bg-slate-50/90 p-3.5 shadow-xs sm:p-5">
        <div
          className={`grid gap-4 ${
            !IS_EUROPE && !IS_UKRAINE ? "lg:grid-cols-2" : "lg:grid-cols-1"
          }`}
        >
          {/* Step 1: Board Width */}
          <div>
            <p className="mb-2 text-xs font-extrabold uppercase tracking-wide text-slate-700">
              {cfg.widthLabel}
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setSelectedWidth("standard")}
                aria-pressed={selectedWidth === "standard"}
                className={`flex min-h-[54px] min-w-0 cursor-pointer flex-col items-start justify-center rounded-2xl border-2 px-3 py-2 text-left transition sm:px-4 ${
                  selectedWidth === "standard"
                    ? "border-teal-700 bg-white shadow-sm ring-2 ring-teal-500/20"
                    : "border-slate-200 bg-white/70 hover:border-slate-300"
                }`}
              >
                <span className="text-xs font-black text-slate-950 sm:text-sm">
                  {cfg.standardTitle}
                </span>
                <span className="text-[11px] font-medium text-slate-500">
                  {cfg.standardSub}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedWidth("wide")}
                aria-pressed={selectedWidth === "wide"}
                className={`flex min-h-[54px] min-w-0 cursor-pointer flex-col items-start justify-center rounded-2xl border-2 px-3 py-2 text-left transition sm:px-4 ${
                  selectedWidth === "wide"
                    ? "border-teal-700 bg-white shadow-sm ring-2 ring-teal-500/20"
                    : "border-slate-200 bg-white/70 hover:border-slate-300"
                }`}
              >
                <div className="flex w-full flex-wrap items-center justify-between gap-1">
                  <span className="text-xs font-black text-slate-950 sm:text-sm">
                    {cfg.wideTitle}
                  </span>
                  {wideDiff > 0 && (
                    <span className="shrink-0 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-extrabold text-amber-900">
                      +{formatUSD(wideDiff, lang)}
                    </span>
                  )}
                </div>
                <span className="text-[11px] font-medium text-slate-500">
                  {cfg.wideSub}
                </span>
              </button>
            </div>
          </div>

          {/* Step 2: Delivery Speed (US & Canada only) */}
          {!IS_EUROPE && !IS_UKRAINE && (
            <div>
              <p className="mb-2 text-xs font-extrabold uppercase tracking-wide text-slate-700">
                {cfg.shippingLabel}
              </p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedShipping("direct")}
                  aria-pressed={selectedShipping === "direct"}
                  className={`flex min-h-[54px] min-w-0 cursor-pointer flex-col items-start justify-center rounded-2xl border-2 px-3 py-2 text-left transition sm:px-4 ${
                    selectedShipping === "direct"
                      ? "border-emerald-600 bg-white shadow-sm ring-2 ring-emerald-500/20"
                      : "border-slate-200 bg-white/70 hover:border-slate-300"
                  }`}
                >
                  <div className="flex w-full flex-wrap items-center justify-between gap-1">
                    <span className="text-xs font-black text-slate-950 sm:text-sm">
                      {cfg.directTitle}
                    </span>
                    <span className="hidden shrink-0 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-extrabold text-emerald-900 sm:inline-block">
                      {cfg.directBadge}
                    </span>
                  </div>
                  <span className="text-[11px] font-semibold text-emerald-700 sm:hidden">
                    {cfg.directBadge}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedShipping("express")}
                  aria-pressed={selectedShipping === "express"}
                  className={`flex min-h-[54px] min-w-0 cursor-pointer flex-col items-start justify-center rounded-2xl border-2 px-3 py-2 text-left transition sm:px-4 ${
                    selectedShipping === "express"
                      ? "border-teal-700 bg-white shadow-sm ring-2 ring-teal-500/20"
                      : "border-slate-200 bg-white/70 hover:border-slate-300"
                  }`}
                >
                  <div className="flex w-full flex-wrap items-center justify-between gap-1">
                    <span className="text-xs font-black text-slate-950 sm:text-sm">
                      {cfg.expressTitle}
                    </span>
                    {expressDiff > 0 && (
                      <span className="shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-extrabold text-slate-700">
                        +{formatUSD(expressDiff, lang)}
                      </span>
                    )}
                  </div>
                  <span className="text-[11px] font-medium text-slate-500">
                    {cfg.expressSub}
                  </span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Product Cards */}
      {IS_UKRAINE && PRODUCTS.length > 2 ? (
        <div className="mt-8 space-y-8">
          <div className="mx-auto max-w-3xl rounded-3xl border-2 border-emerald-500/40 bg-gradient-to-b from-emerald-50/60 to-white p-3.5 shadow-md sm:p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-emerald-950 px-4 py-2.5 text-xs font-bold text-emerald-200">
              <span>
                {lang === "ru"
                  ? "Выбор №1 в Украине • Цельная панель из 1 части (самая выгодная цена)"
                  : lang === "uk"
                  ? "Вибір №1 в Україні • Цільна панель з 1 частини (найнижча ціна)"
                  : "#1 Choice in Ukraine • 1-Piece Solid Evminov Board"}
              </span>
              <span className="rounded-full bg-emerald-400/20 px-2.5 py-0.5 text-[11px] font-black text-white">
                {formatUSD(
                  getProductPrice(PRODUCTS[0], selectedWidth, effectiveShipping),
                  lang
                )}
              </span>
            </div>
            <ProductCard
              product={PRODUCTS[0]}
              lang={lang}
              headingLevel={SubHeadingTag}
              selectedWidth={selectedWidth}
              selectedShipping={effectiveShipping}
            />
          </div>

          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 md:grid-cols-3">
            {PRODUCTS.slice(1).map((product) => (
              <ProductCard
                key={product.slug}
                product={product}
                lang={lang}
                headingLevel={SubHeadingTag}
                selectedWidth={selectedWidth}
                selectedShipping={effectiveShipping}
              />
            ))}
          </div>
        </div>
      ) : (
        <div
          className={`mx-auto mt-7 grid grid-cols-1 gap-6 ${
            PRODUCTS.length >= 3 ? "max-w-7xl md:grid-cols-3" : "max-w-5xl md:grid-cols-2"
          }`}
        >
          {PRODUCTS.map((product) => (
            <ProductCard
              key={product.slug}
              product={product}
              lang={lang}
              headingLevel={SubHeadingTag}
              selectedWidth={selectedWidth}
              selectedShipping={effectiveShipping}
            />
          ))}
        </div>
      )}

      {/* Sizing Helper Bar (with required /calculator/ route) */}
      <div className="mx-auto mt-6 flex max-w-5xl flex-col items-start justify-between gap-3 rounded-2xl border border-teal-200 bg-teal-50/70 px-4 py-3 sm:flex-row sm:items-center">
        <div className="flex items-center gap-2 text-xs font-semibold text-teal-950 sm:text-sm">
          <Calculator className="h-4 w-4 shrink-0 text-teal-700" />
          <span>{cfg.calcHelperText}</span>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href={getLocalizedHref("/calculator/", lang)}
            data-track-location="catalog_helper_calc"
            className="inline-flex items-center gap-1.5 rounded-xl bg-white px-3.5 py-2 text-xs font-extrabold text-teal-800 shadow-2xs ring-1 ring-teal-200 transition hover:bg-teal-700 hover:text-white"
          >
            <span>{cfg.calcHelperCta}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          {compactHome && (
            <Link
              href={getLocalizedHref("/products/", lang)}
              className="text-xs font-bold text-teal-800 underline underline-offset-2 hover:text-teal-950"
            >
              {cfg.fullSpecsLink}
            </Link>
          )}
        </div>
      </div>

      {/* Streamlined 4-Card Official Accessories Strip (Horizontal Swipe on Mobile) */}
      <div className="mt-10 sm:mt-12">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-slate-700">
            {cfg.optionalBadge}
          </span>
          <SubHeadingTag className="mt-2 font-display text-xl font-black tracking-tight text-slate-950 sm:text-2xl">
            {acc.title}
          </SubHeadingTag>
          <p className="mt-1 text-xs text-slate-600 sm:text-sm">
            {cfg.optionalSubtitle}
          </p>
        </div>

        <div className="no-scrollbar mt-5 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 md:grid md:grid-cols-3 md:gap-4 md:overflow-visible md:pb-0">
          {groupedAccessories.map(({ item, title, benefit }) => {
            const targetProduct =
              item.compatibleWith !== "all"
                ? item.compatibleWith
                : IS_UKRAINE
                ? "1-piece-solid-board"
                : "3-piece-travel-board";
            const orderHref = buildPrefilledOrderUrl({
              lang,
              product: targetProduct,
              width: selectedWidth,
              shipping: effectiveShipping,
              addon: item.id,
              step: 1,
            });
            return (
              <article
                key={item.id}
                id={item.id}
                className="flex w-[74vw] max-w-[260px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition hover:border-teal-500/60 hover:shadow-md md:w-auto md:max-w-none"
              >
                <Link
                  href={orderHref}
                  rel="nofollow"
                  data-track-location="catalog_accessory_card"
                  className="relative block aspect-[16/10] w-full bg-[#F4F7F9]"
                >
                  <OptimizedImage
                    src={item.image}
                    alt={title}
                    fill
                    sizes="(max-width: 768px) 260px, 25vw"
                    className="object-contain p-2"
                  />
                </Link>
                <div className="flex flex-1 flex-col p-3.5">
                  <Link
                    href={orderHref}
                    rel="nofollow"
                    data-track-location="catalog_accessory_card"
                    className="block hover:text-teal-700"
                  >
                    <ItemHeadingTag className="line-clamp-2 font-display text-sm font-extrabold text-slate-950 transition hover:text-teal-700">
                      {title}
                    </ItemHeadingTag>
                  </Link>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600">
                    {benefit}
                  </p>
                  <div className="mt-auto flex items-center justify-between gap-2 border-t border-slate-100 pt-3">
                    <span className="text-base font-black text-slate-950">
                      {formatUSD(item.priceUsd, lang)}
                    </span>
                    <Link
                      href={orderHref}
                      rel="nofollow"
                      data-track-handled="true"
                      onClick={() =>
                        sendEcommerceEvent("add_to_cart", {
                          value: item.priceUsd,
                          items: [
                            {
                              item_id: item.sku,
                              item_name: item.name.en,
                              item_brand: "Evminov",
                              item_category: "Accessory",
                              price: item.priceUsd,
                              quantity: 1,
                            },
                          ],
                          extraParams: {
                            location: "catalog_accessory",
                            addon_id: item.id,
                            product_slug: targetProduct,
                            locale: lang,
                          },
                        })
                      }
                      className="inline-flex min-h-[36px] items-center gap-1 rounded-xl bg-slate-950 px-3 py-1.5 text-[11px] font-bold text-white transition hover:bg-teal-700"
                    >
                      <Plus className="h-3 w-3" />
                      <span>{cfg.addBtnShort.replace(/^\+\s*/, "")}</span>
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Full Spec Comparison Matrix & Box Contents (Shown on /products/, omitted on compactHome) */}
      {!compactHome && (
        <>
          <div className="mt-14 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 md:p-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-teal-700">
                  {cc.matrixEyebrow}
                </span>
                <SubHeadingTag className="mt-1 font-display text-2xl font-black text-slate-950">
                  {cc.matrixTitle}
                </SubHeadingTag>
              </div>
              <Link
                href={getLocalizedHref("/calculator/", lang)}
                data-track-location="catalog_matrix_calc"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-700 hover:underline"
              >
                {cc.matrixCalcCta} <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200">
              <table className="w-full min-w-[720px] border-collapse text-left text-xs sm:text-sm">
                <thead className="bg-[#0B1F3A] text-white">
                  <tr>
                    <th className="p-3.5 font-bold">{cc.tableHeaders.model}</th>
                    <th className="p-3.5 font-bold">{cc.tableHeaders.construction}</th>
                    <th className="p-3.5 font-bold">{cc.tableHeaders.maxWeightHeight}</th>
                    <th className="p-3.5 font-bold">{cc.tableHeaders.boardWeight}</th>
                    <th className="p-3.5 font-bold">{cc.tableHeaders.bestFor}</th>
                    <th className="p-3.5 font-bold text-emerald-300">
                      {selectedWidth === "wide" ? cfg.wideTitle : cfg.standardTitle}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {PRODUCTS.map((p) => {
                    const lp = getLocalizedProduct(p, lang);
                    const rowPrice = getProductPrice(
                      p,
                      selectedWidth,
                      effectiveShipping
                    );
                    return (
                      <tr key={p.slug} className="hover:bg-slate-50/70">
                        <td className="p-3.5 font-extrabold text-slate-950">
                          <Link
                            href={getLocalizedHref(`/products/${p.slug}/`, lang)}
                            className="hover:text-teal-700 hover:underline"
                          >
                            {lp.name}
                          </Link>
                        </td>
                        <td className="p-3.5 text-slate-700">{lp.construction}</td>
                        <td className="p-3.5 font-semibold text-slate-900">
                          {formatWeightLimit(
                            selectedWidth === "wide"
                              ? p.wideWeightLimitLbs
                              : p.weightLimitLbs,
                            lang
                          )}{" "}
                          • {lp.heightLimitLabel}
                        </td>
                        <td className="p-3.5 text-slate-600">{lp.boardWeightLabel}</td>
                        <td className="p-3.5 text-slate-600">{lp.mobility}</td>
                        <td className="whitespace-nowrap p-3.5 font-black text-teal-800">
                          {formatUSD(rowPrice, lang)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-10 rounded-3xl border border-emerald-200/80 bg-emerald-50/40 p-5 md:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white">
                  <Gift className="h-4 w-4" />
                </span>
                <div>
                  <SubHeadingTag className="font-display text-base font-black text-slate-950 sm:text-lg">
                    {cc.boxTitle}
                  </SubHeadingTag>
                  <p className="text-xs text-slate-600">{cc.boxSubtitle}</p>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => scrollBox(-1)}
                  aria-label={SCROLL_CONTROLS[lang].left}
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-2xs transition hover:border-teal-600 hover:text-teal-700"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollBox(1)}
                  aria-label={SCROLL_CONTROLS[lang].right}
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-2xs transition hover:border-teal-600 hover:text-teal-700"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div
              ref={boxScrollRef}
              className="no-scrollbar mt-4 flex snap-x snap-mandatory gap-3.5 overflow-x-auto pb-1 sm:gap-4"
            >
              {visibleBoxItems.map((item) => (
                <div
                  key={item.src}
                  className="w-[80vw] max-w-[280px] shrink-0 snap-start overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs sm:w-[300px] sm:max-w-none lg:w-[calc(33.333%-11px)]"
                >
                  <div className="relative aspect-[16/10] w-full bg-[#F4F7F9]">
                    <OptimizedImage
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 768px) 280px, 340px"
                      className="object-contain p-1.5"
                    />
                    <span className="absolute left-2.5 top-2.5 rounded-full bg-slate-950/85 px-2.5 py-0.5 text-[10px] font-bold text-emerald-300">
                      {item.tag}
                    </span>
                  </div>
                  <div className="p-3.5">
                    <ItemHeadingTag className="font-display text-sm font-extrabold text-slate-950">
                      {item.title}
                    </ItemHeadingTag>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </section>
  );
}
