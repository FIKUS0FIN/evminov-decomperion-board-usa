"use client";

import { useEffect, useRef, useState } from "react";
import {
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  Lock,
  LogOut,
  MessageCircle,
  Mic,
  MicOff,
  Package,
  ShieldCheck,
  Truck,
  UserCheck,
} from "lucide-react";
import { Locale } from "@/i18n/types";
import { getDictionary } from "@/i18n/dictionaries";
import { AUTH_UI_COPY } from "@/i18n/locales/auth";
import { AuthCard } from "@/components/auth/AuthCard";
import { useAuth } from "@/components/auth/useAuth";
import { FactoryPassportAuthenticityCard } from "@/components/sections/FactoryPassportAuthenticityCard";
import { TurnstileWidget } from "@/components/ui/TurnstileWidget";
import { TelegramIcon } from "@/components/ui/TelegramIcon";
import { ViberIcon } from "@/components/ui/ViberIcon";
import { getLocalizedHref } from "@/lib/url";
import {
  ACCESSORIES_SECTION_COPY,
  EU_PRIVATE_CARRIER_CALLOUT,
  formatWeightLimit,
  getLocalizedFinish,
  getLocalizedProduct,
  ORDER_WIZARD_COPY,
} from "@/i18n/locales/catalog";
import { localizeTransitDays } from "@/i18n/locales/chrome";
import {
  getProductPrice,
  OFFICIAL_ACCESSORIES,
  OfficialAccessoryId,
  PRODUCTS,
} from "@/data/products";
import { US_STATES } from "@/data/us-states";
import { CA_PROVINCES } from "@/data/ca-provinces";
import { UA_CITIES } from "@/data/ua-cities";
import {
  IS_CANADA,
  IS_EUROPE,
  IS_ONLINE_PAYMENT_LIVE,
  IS_UKRAINE,
  REGION_CONFIG,
  SITE_REGION,
} from "@/lib/region-config";
import {
  classifyDestinationZone,
  EUROPE_COUNTRY_OPTIONS,
  getDefaultDestinationForLocale,
  getLongHaulSurcharge,
  INTL_SHIPPING_COPY,
  WORLDWIDE_LONG_HAUL_OPTIONS,
} from "@/lib/international-shipping";
import {
  calculateHsaPrice,
  formatKlarnaBiWeekly,
  formatUSD,
} from "@/lib/physics";
import { SITE_CONFIG } from "@/lib/site-config";
import {
  Ga4Item,
  getAttributionSummary,
  getStoredReferralCode,
  sendEcommerceEvent,
  sendGTMEvent,
  setClarityTag,
  trackLeadEvent,
} from "@/lib/gtm";

const PROMO_UI_COPY: Record<
  Locale,
  { toggle: string; placeholder: string; apply: string; applied: string; invalid: string; remove: string; discountLine: string }
> = {
  en: { toggle: "Have a promo or friend referral code?", placeholder: "e.g. EVMINOV5 or EV-REF-...", apply: "Apply", applied: "Applied", invalid: "Code not recognized", remove: "Remove", discountLine: "Promo Discount" },
  es: { toggle: "¿Tienes código promocional o de referido?", placeholder: "ej. EVMINOV5 o EV-REF-...", apply: "Aplicar", applied: "Aplicado", invalid: "Código no válido", remove: "Quitar", discountLine: "Descuento Promo" },
  fr: { toggle: "Code promo ou parrainage ?", placeholder: "ex. EVMINOV5 ou EV-REF-...", apply: "Appliquer", applied: "Appliqué", invalid: "Code non valide", remove: "Retirer", discountLine: "Remise Promo" },
  de: { toggle: "Promo- oder Empfehlungscode vorhanden?", placeholder: "z.B. EVMINOV5 oder EV-REF-...", apply: "Einlösen", applied: "Aktiv", invalid: "Code ungültig", remove: "Entfernen", discountLine: "Aktionsrabatt" },
  pl: { toggle: "Masz kod rabatowy lub polecający?", placeholder: "np. EVMINOV5 lub EV-REF-...", apply: "Zastosuj", applied: "Aktywny", invalid: "Nieprawidłowy kod", remove: "Usuń", discountLine: "Rabat" },
  nl: { toggle: "Heeft u een kortings- of vriendencode?", placeholder: "bijv. EVMINOV5 of EV-REF-...", apply: "Toepassen", applied: "Actief", invalid: "Ongeldige code", remove: "Verwijderen", discountLine: "Korting" },
  uk: { toggle: "Маєте промокод або реферальний код?", placeholder: "напр. EVMINOV5 або EV-REF-...", apply: "Застосувати", applied: "Застосовано", invalid: "Код не знайдено", remove: "Прибрати", discountLine: "Знижка за промокодом" },
  ru: { toggle: "Есть промокод или реферальный код?", placeholder: "напр. EVMINOV5 или EV-REF-...", apply: "Применить", applied: "Применён", invalid: "Код не найден", remove: "Убрать", discountLine: "Скидка по промокоду" },
};

const BUNDLE_PRESETS_COPY: Record<
  Locale,
  {
    heading: string;
    activeLabel: string;
    zeroDrillTitle: string;
    zeroDrillSub: string;
    wallSafeTitle: string;
    wallSafeSub: string;
    travelTitle: string;
    travelSub: string;
  }
> = {
  en: {
    heading: "1-Click Recommended Setup Kits",
    activeLabel: "Active Kit",
    zeroDrillTitle: "Zero-Drill Apartment Kit",
    zeroDrillSub: "4-Piece Ladder Stand (no wall holes)",
    wallSafeTitle: "Wall Protection Kit",
    wallSafeSub: "2-Piece Protective Wall Panel",
    travelTitle: "Travel & Closet Storage Kit",
    travelSub: "Fitted Protective Carry Case Set",
  },
  es: {
    heading: "Kits de Instalación en 1 Clic",
    activeLabel: "Kit Activo",
    zeroDrillTitle: "Kit Sin Taladrar (Alquiler)",
    zeroDrillSub: "Soporte-Escalera de 4 Piezas",
    wallSafeTitle: "Kit Protección de Pared",
    wallSafeSub: "Panel Protector de Pared (2 piezas)",
    travelTitle: "Kit de Viaje y Almacenamiento",
    travelSub: "Funda Protectora a Medida",
  },
  fr: {
    heading: "Kits d'Installation en 1 Clic",
    activeLabel: "Kit Actif",
    zeroDrillTitle: "Kit Sans Perçage (Location)",
    zeroDrillSub: "Support-Échelle 4 Pièces",
    wallSafeTitle: "Kit Protection Murale",
    wallSafeSub: "Panneau Mural Protecteur (2 pièces)",
    travelTitle: "Kit Voyage & Rangement",
    travelSub: "Housse de Transport Ajustée",
  },
  de: {
    heading: "1-Klick Setup-Pakete",
    activeLabel: "Aktiv",
    zeroDrillTitle: "Ohne-Bohren Mietwohnungs-Kit",
    zeroDrillSub: "4-teiliger Leiterständer",
    wallSafeTitle: "Wandschutz-Set",
    wallSafeSub: "2-teilige Wandschutzplatte",
    travelTitle: "Reise- & Aufbewahrungs-Kit",
    travelSub: "Passgenaues Tragetaschen-Set",
  },
  pl: {
    heading: "Zestawy Startowe 1-Kliknięciem",
    activeLabel: "Aktywny",
    zeroDrillTitle: "Zestaw Bez Wiercenia",
    zeroDrillSub: "4-częściowy stojak drabinkowy",
    wallSafeTitle: "Zestaw Ochrony Ściany",
    wallSafeSub: "2-częściowy panel ochronny na ścianę",
    travelTitle: "Zestaw Podróżny i Pokrowiec",
    travelSub: "Dopasowany pokrowiec ochronny",
  },
  nl: {
    heading: "1-Klik Aanbevolen Sets",
    activeLabel: "Actief",
    zeroDrillTitle: "Zonder-Boren Huurwoning Set",
    zeroDrillSub: "4-delige ladderstandaard",
    wallSafeTitle: "Wandbeschermingsset",
    wallSafeSub: "2-delig wandbeschermingspaneel",
    travelTitle: "Reis- & Opbergset",
    travelSub: "Op maat gemaakte draagtas",
  },
  uk: {
    heading: "Готові комплекти в 1 клік",
    activeLabel: "Обрано",
    zeroDrillTitle: "Комплект «Без свердління стін»",
    zeroDrillSub: "Підлогова стійка-драбинка (4 частини)",
    wallSafeTitle: "Комплект «Захист стіни»",
    wallSafeSub: "Захисна панель на стіну (2 частини)",
    travelTitle: "Комплект «Подорожі та зберігання»",
    travelSub: "Фірмові захисні чохли",
  },
  ru: {
    heading: "Готовые комплекты в 1 клик",
    activeLabel: "Выбрано",
    zeroDrillTitle: "Комплект «Без сверления стен»",
    zeroDrillSub: "Напольная стойка-лесенка (4 части)",
    wallSafeTitle: "Комплект «Защита стены»",
    wallSafeSub: "Защитная панель на стену (2 части)",
    travelTitle: "Комплект «Поездки и хранение»",
    travelSub: "Фирменные защитные чехлы",
  },
};

interface FastOrderCopy {
  step1Label: string;
  step2Label: string;
  continueStep2: string;
  payNowBtn: string;
  accessoriesToggle: string;
  accessoriesAddedSuffix: string;
  notesToggle: string;
  guestBadge: string;
  signInToggle: string;
  hideSignInToggle: string;
  autofilledBadge: string;
  mobileTotalLabel: string;
  shippingRegionNote: string;
  editConfigBtn: string;
}

export const FAST_ORDER_COPY: Record<Locale, FastOrderCopy> = {
  en: {
    step1Label: "1. Board & Shipping",
    step2Label: "2. Delivery & Pay",
    continueStep2: "Continue to Delivery & Pay",
    payNowBtn: "Continue to Secure Checkout",
    accessoriesToggle: "Add Official Accessories (Optional)",
    accessoriesAddedSuffix: "selected",
    notesToggle: "Add delivery note or voice memo (optional)",
    guestBadge: "Guest checkout enabled — no account required. Order tracking link sent to email.",
    signInToggle: "Have an account? Sign in to autofill",
    hideSignInToggle: "Hide sign in",
    autofilledBadge: "Account connected (details autofilled)",
    mobileTotalLabel: "Total",
    shippingRegionNote: "Direct international air courier selected automatically for destinations outside US & Canada.",
    editConfigBtn: "Edit",
  },
  es: {
    step1Label: "1. Tabla y Envío",
    step2Label: "2. Entrega y Pago",
    continueStep2: "Continuar a Entrega y Pago",
    payNowBtn: "Continuar al Pago Seguro",
    accessoriesToggle: "Añadir Accesorios Oficiales (Opcional)",
    accessoriesAddedSuffix: "seleccionados",
    notesToggle: "Añadir nota de entrega o voz (opcional)",
    guestBadge: "Compra sin registro — no necesitas cuenta. Seguimiento enviado a tu correo.",
    signInToggle: "¿Ya tienes cuenta? Inicia sesión para autocompletar",
    hideSignInToggle: "Ocultar acceso",
    autofilledBadge: "Cuenta conectada (datos autocompletados)",
    mobileTotalLabel: "Total",
    shippingRegionNote: "Envío directo internacional seleccionado automáticamente fuera de EE. UU. y Canadá.",
    editConfigBtn: "Editar",
  },
  fr: {
    step1Label: "1. Planche & Livraison",
    step2Label: "2. Coordonnées & Paiement",
    continueStep2: "Continuer vers Livraison & Paiement",
    payNowBtn: "Passer au Paiement Sécurisé",
    accessoriesToggle: "Ajouter des Accessoires Officiels (Optionnel)",
    accessoriesAddedSuffix: "sélectionné(s)",
    notesToggle: "Ajouter une note ou mémo vocal (optionnel)",
    guestBadge: "Commande sans compte activée — lien de suivi envoyé directement par e-mail.",
    signInToggle: "Déjà un compte ? Se connecter pour préremplir",
    hideSignInToggle: "Masquer la connexion",
    autofilledBadge: "Compte connecté (coordonnées préremplies)",
    mobileTotalLabel: "Total",
    shippingRegionNote: "Expédition directe internationale sélectionnée automatiquement hors USA & Canada.",
    editConfigBtn: "Modifier",
  },
  de: {
    step1Label: "1. Board & Versand",
    step2Label: "2. Lieferung & Zahlung",
    continueStep2: "Weiter zu Lieferung & Zahlung",
    payNowBtn: "Zur Sicheren Zahlung",
    accessoriesToggle: "Offizielles Zubehör hinzufügen (Optional)",
    accessoriesAddedSuffix: "ausgewählt",
    notesToggle: "Lieferhinweis oder Sprachnotiz hinzufügen (optional)",
    guestBadge: "Gast-Checkout aktiv — kein Konto nötig. Sendungsverfolgung per E-Mail.",
    signInToggle: "Bereits ein Konto? Zum Ausfüllen anmelden",
    hideSignInToggle: "Anmeldung ausblenden",
    autofilledBadge: "Konto verbunden (Daten automatisch ausgefüllt)",
    mobileTotalLabel: "Gesamt",
    shippingRegionNote: "Direktversand wird außerhalb der USA & Kanadas automatisch gewählt.",
    editConfigBtn: "Ändern",
  },
  pl: {
    step1Label: "1. Ławka i Dostawa",
    step2Label: "2. Dane i Płatność",
    continueStep2: "Przejdź do Danych i Płatności",
    payNowBtn: "Przejdź do Bezpiecznej Płatności",
    accessoriesToggle: "Dodaj Oficjalne Akcesoria (Opcjonalnie)",
    accessoriesAddedSuffix: "wybrano",
    notesToggle: "Dodaj uwagę do dostawy lub notatkę głosową (opcjonalnie)",
    guestBadge: "Szybkie zakupy bez rejestracji — link do śledzenia wyślemy na e-mail.",
    signInToggle: "Masz już konto? Zaloguj się, aby uzupełnić dane",
    hideSignInToggle: "Ukryj logowanie",
    autofilledBadge: "Konto połączone (dane uzupełnione)",
    mobileTotalLabel: "Suma",
    shippingRegionNote: "Bezpośredni kurier lotniczy wybrany automatycznie dla dostaw poza USA i Kanadę.",
    editConfigBtn: "Zmień",
  },
  nl: {
    step1Label: "1. Board & Verzending",
    step2Label: "2. Gegevens & Betalen",
    continueStep2: "Verder naar Gegevens & Betalen",
    payNowBtn: "Naar Veilig Afrekenen",
    accessoriesToggle: "Officiële Accessoires Toevoegen (Optioneel)",
    accessoriesAddedSuffix: "geselecteerd",
    notesToggle: "Bezorgnotitie of spraakmemo toevoegen (optioneel)",
    guestBadge: "Afrekenen als gast — geen account vereist. Track & trace per e-mail.",
    signInToggle: "Al een account? Inloggen om vooraf in te vullen",
    hideSignInToggle: "Inloggen verbergen",
    autofilledBadge: "Account gekoppeld (gegevens ingevuld)",
    mobileTotalLabel: "Totaal",
    shippingRegionNote: "Internationale directe koerier automatisch geselecteerd buiten de VS & Canada.",
    editConfigBtn: "Wijzig",
  },
  uk: {
    step1Label: "1. Дошка та доставка",
    step2Label: "2. Контакти та оплата",
    continueStep2: "Перейти до оформлення",
    payNowBtn: "Перейти до безпечної оплати",
    accessoriesToggle: "Додати офіційні аксесуари (за бажанням)",
    accessoriesAddedSuffix: "обрано",
    notesToggle: "Додати коментар або голосову нотатку (необовʼязково)",
    guestBadge: "Швидке замовлення без реєстрації — трекінг надійде одразу на ваш Email.",
    signInToggle: "Вже є акаунт? Увійти для автозаповнення",
    hideSignInToggle: "Сховати вхід",
    autofilledBadge: "Акаунт підключено (дані заповнено)",
    mobileTotalLabel: "Разом",
    shippingRegionNote: "Пряма міжнародна доставка обрана автоматично для країн поза США та Канадою.",
    editConfigBtn: "Змінити",
  },
  ru: {
    step1Label: "1. Доска и доставка",
    step2Label: "2. Контакты и оплата",
    continueStep2: "Перейти к оформлению",
    payNowBtn: "Перейти к безопасной оплате",
    accessoriesToggle: "Добавить официальные аксессуары (по желанию)",
    accessoriesAddedSuffix: "выбрано",
    notesToggle: "Добавить комментарий или голосовую заметку (необязательно)",
    guestBadge: "Быстрый заказ без регистрации — ссылка для отслеживания придёт на Email.",
    signInToggle: "Уже есть аккаунт? Войти для автозаполнения",
    hideSignInToggle: "Скрыть вход",
    autofilledBadge: "Аккаунт подключён (данные заполнены)",
    mobileTotalLabel: "Итого",
    shippingRegionNote: "Прямая международная доставка выбрана автоматически для стран вне США и Канады.",
    editConfigBtn: "Изменить",
  },
};

const BASE_CONFIG_COPY: Record<
  Locale,
  {
    widthHeading: string;
    standardWidth: string;
    standardWidthSub: string;
    wideWidth: string;
    wideWidthSub: string;
  }
> = {
  en: {
    widthHeading: "Select Board Width (26 cm / 30 cm)",
    standardWidth: "Standard Width — 26 cm",
    standardWidthSub: "Up to 100 kg (220 lbs) • Up to 6'4\"",
    wideWidth: "Reinforced Wide — 30 cm",
    wideWidthSub: "For users over 100 kg (up to 330 lbs / 150 kg) • 6'9\"",
  },
  es: {
    widthHeading: "Selecciona el Ancho (26 cm / 30 cm)",
    standardWidth: "Ancho Estándar — 26 cm",
    standardWidthSub: "Hasta 100 kg (220 lbs) • Hasta 193 cm",
    wideWidth: "Reforzada Ancha — 30 cm",
    wideWidthSub: "Para peso superior a 100 kg (hasta 150 kg / 330 lbs)",
  },
  fr: {
    widthHeading: "Choisissez la Largeur (26 cm / 30 cm)",
    standardWidth: "Largeur Standard — 26 cm",
    standardWidthSub: "Jusqu'à 100 kg (220 lbs) • 193 cm",
    wideWidth: "Large Renforcée — 30 cm",
    wideWidthSub: "Pour plus de 100 kg (jusqu'à 150 kg / 330 lbs)",
  },
  de: {
    widthHeading: "Board-Breite wählen (26 cm / 30 cm)",
    standardWidth: "Standardbreite — 26 cm",
    standardWidthSub: "Bis 100 kg (220 lbs) • Bis 193 cm",
    wideWidth: "Verstärkt Breit — 30 cm",
    wideWidthSub: "Für über 100 kg Körpergewicht (bis 150 kg / 330 lbs)",
  },
  pl: {
    widthHeading: "Wybierz Szerokość (26 cm / 30 cm)",
    standardWidth: "Szerokość Standardowa — 26 cm",
    standardWidthSub: "Do 100 kg (220 lbs) • Wzrost do 193 cm",
    wideWidth: "Wzmocniona Szeroka — 30 cm",
    wideWidthSub: "Dla wagi powyżej 100 kg (do 150 kg / 330 lbs) • 205 cm",
  },
  nl: {
    widthHeading: "Kies Boardbreedte (26 cm / 30 cm)",
    standardWidth: "Standaardbreedte — 26 cm",
    standardWidthSub: "Tot 100 kg (220 lbs) • Tot 193 cm",
    wideWidth: "Versterkt Breed — 30 cm",
    wideWidthSub: "Voor gebruikers boven 100 kg (tot 150 kg / 330 lbs)",
  },
  uk: {
    widthHeading: "Оберіть ширину панелі (26 см / 30 см)",
    standardWidth: "Стандартна ширина — 26 см",
    standardWidthSub: "Для ваги до 100 кг (220 lbs) • Зріст до 193 см",
    wideWidth: "Посилена широка — 30 см",
    wideWidthSub: "Для ваги понад 100 кг (до 150 кг / 330 lbs)",
  },
  ru: {
    widthHeading: "Выберите ширину панели (26 см / 30 см)",
    standardWidth: "Стандартная ширина — 26 см",
    standardWidthSub: "Для веса до 100 кг (220 lbs) • Рост до 193 см",
    wideWidth: "Усиленная широкая — 30 см",
    wideWidthSub: "Для веса более 100 кг (до 150 кг / 330 lbs)",
  },
};

const toMetricWidthText = (s: string) =>
  IS_EUROPE || IS_UKRAINE
    ? s
        .replace(/\(220 lbs\)/g, "")
        .replace(/up to 330 lbs \/ 150 kg/g, "up to 150 kg")
        .replace(/ \/ 330 lbs/g, "")
        .replace(/Up to 6'4"/g, "Up to 193 cm")
        .replace(/• 6'9"/g, "• Up to 205 cm")
        .replace(/\s{2,}/g, " ")
        .trim()
    : s;

const CONFIG_COPY: Record<Locale, (typeof BASE_CONFIG_COPY)[Locale]> = (
  Object.keys(BASE_CONFIG_COPY) as Locale[]
).reduce((acc, loc) => {
  const c = BASE_CONFIG_COPY[loc];
  acc[loc] = {
    ...c,
    standardWidthSub: toMetricWidthText(c.standardWidthSub),
    wideWidthSub: toMetricWidthText(c.wideWidthSub),
  };
  return acc;
}, {} as Record<Locale, (typeof BASE_CONFIG_COPY)[Locale]>);

const ORDER_DRAFT_STORAGE_KEY = "evminov_order_draft_v1";

const STRIPE_TRUST_COPY: Record<Locale, { title: string; subtitle: string }> = {
  en: {
    title: "256-Bit Encrypted Stripe Checkout & LMN Documentation",
    subtitle:
      "Supports Card, Apple Pay, Google Pay, Link & Klarna • Official Apex Root LLC US/CA itemized receipt • HSA/FSA eligible with provider LMN",
  },
  es: {
    title: "Pago Cifrado en Stripe 256-bit y Recibo HSA/FSA",
    subtitle:
      "Tarjeta, Apple Pay, Google Pay, Link y Klarna • Recibo oficial de Apex Root LLC • Apto para HSA/FSA con carta LMN médica",
  },
  fr: {
    title: "Paiement Sécurisé Stripe 256-bit & Reçu Détaillé",
    subtitle:
      "Carte, Apple Pay, Google Pay, Link et Klarna • Facture officielle Apex Root LLC • Compatible remboursements santé avec LMN",
  },
  de: {
    title: "Verschlüsselter Stripe-Checkout & LMN-Beleg",
    subtitle:
      "Karte, Apple Pay, Google Pay, Link & Klarna • Offizielle Apex Root LLC Rechnung • HSA/FSA-fähig mit ärztlichem LMN",
  },
  pl: {
    title: "Szyfrowana Płatność Stripe 256-bit i Dokumentacja",
    subtitle:
      "Karta, Apple Pay, Google Pay, Link i Klarna • Oficjalny rachunek Apex Root LLC • HSA/FSA",
  },
  nl: {
    title: "256-Bit Versleutelde Stripe Checkout & Factuur",
    subtitle:
      "Kaart, Apple Pay, Google Pay, Link & Klarna • Officiële Apex Root LLC factuur • HSA/FSA",
  },
  uk: {
    title: "Захищена оплата через Stripe (256-bit) та документи для HSA/FSA",
    subtitle:
      "Підтримка карт, Apple Pay, Google Pay, Link і Klarna • Офіційний інвойс Apex Root LLC • Документи для HSA/FSA за наявності LMN",
  },
  ru: {
    title: "Защищённая оплата Stripe (256-bit) и документы для HSA/FSA",
    subtitle:
      "Карты, Apple Pay, Google Pay, Link и Klarna • Официальный счёт Apex Root LLC • Подходит для HSA/FSA при наличии LMN",
  },
};

const EU_STRIPE_TRUST_COPY: Record<Locale, { title: string; subtitle: string }> = {
  en: {
    title: "0% EU Duty & Itemized EUR Commercial Invoice",
    subtitle:
      "Card, SEPA Transfer, Apple Pay & Google Pay • Official EUR Invoice (HS 9506.91) • 0% EU customs duty on folding boards",
  },
  es: {
    title: "0 % Arancel UE y Factura Comercial en EUR",
    subtitle:
      "Tarjeta, transferencia SEPA, Apple Pay y Google Pay • Factura oficial en EUR (HS 9506.91) • 0 % arancel UE",
  },
  fr: {
    title: "0 % Droits UE & Facture Officielle en EUR",
    subtitle:
      "Carte, virement SEPA, Apple Pay & Google Pay • Facture détaillée EUR (HS 9506.91) • 0 % droits de douane UE",
  },
  de: {
    title: "0 % EU-Zoll & Detaillierte EUR-Rechnung",
    subtitle:
      "Karte, SEPA-Überweisung, Apple Pay & Google Pay • Offizielle EUR-Rechnung (HS 9506.91) • 0 % EU-Zoll auf Faltboards",
  },
  pl: {
    title: "0% Cła UE i Faktura Handlowa w EUR",
    subtitle:
      "Karta, przelew SEPA, Apple Pay i Google Pay • Oficjalna faktura EUR (HS 9506.91) • 0% cła przy wysyłce do UE",
  },
  nl: {
    title: "0% EU-Invoerrechten & Gedetailleerde EUR-Factuur",
    subtitle:
      "Kaart, SEPA-overschrijving, Apple Pay & Google Pay • Officiële EUR-factuur (HS 9506.91) • 0% EU-invoerrechten",
  },
  uk: {
    title: "0% Мита ЄС та Офіційний Інвойс у EUR",
    subtitle:
      "Картка, SEPA, Apple Pay та Google Pay • Офіційний інвойс в євро (HS 9506.91) • 0% мита ЄС на розбірні моделі",
  },
  ru: {
    title: "0% Пошлины ЕС и Официальный Инвойс в EUR",
    subtitle:
      "Карта, SEPA, Apple Pay и Google Pay • Официальный счёт в евро (HS 9506.91) • 0% пошлины ЕС на разборные модели",
  },
};

const DIRECT_PAYMENT_TRUST_COPY: Record<
  Locale,
  { usCa: { title: string; subtitle: string }; eu: { title: string; subtitle: string } }
> = {
  en: {
    usCa: {
      title: "$0 Charged Today — Direct Payment Details After Confirmation",
      subtitle:
        "Until the New Year, online card/Klarna checkout is paused. After you confirm your order, our coordinator verifies sizing & shipping and emails/WhatsApps official direct payment details plus your itemized HSA/FSA LMN receipt.",
    },
    eu: {
      title: "€0 Charged Today — Direct Payment Details & 0% EU Duty (HS 9506.91)",
      subtitle:
        "Until the New Year, online card checkout is paused. After you confirm your order, our EU desk verifies delivery and sends official direct payment details (SEPA / bank transfer) + itemized EUR invoice.",
    },
  },
  es: {
    usCa: {
      title: "$0 Cobrado Hoy — Datos de Pago Directo Tras Confirmar",
      subtitle:
        "Hasta Año Nuevo, el pago online con tarjeta/Klarna está en pausa. Al enviar el pedido verificamos tu talla y envío y te enviamos los datos oficiales de pago directo por correo y WhatsApp + recibo HSA/FSA.",
    },
    eu: {
      title: "0 € Cobrados Hoy — Datos de Pago Directo y 0 % Arancel UE",
      subtitle:
        "Hasta Año Nuevo, el pago online con tarjeta está en pausa. Tras confirmar tu pedido te enviamos los datos oficiales para transferencia SEPA / pago directo y tu factura en EUR.",
    },
  },
  fr: {
    usCa: {
      title: "0 $ Prélevé Aujourd'hui — Coordonnées de Paiement Après Confirmation",
      subtitle:
        "Jusqu'au Nouvel An, le paiement par carte/Klarna est en pause. Après validation, notre équipe confirme votre configuration et vous envoie les coordonnées bancaires officielles par e-mail/WhatsApp + facture détaillée.",
    },
    eu: {
      title: "0 € Prélevé Aujourd'hui — Virement SEPA / Coordonnées Directes",
      subtitle:
        "Jusqu'au Nouvel An, le paiement en ligne par carte est en pause. Après confirmation, notre équipe UE vous envoie les coordonnées bancaires officielles et votre facture EUR (0 % droits UE).",
    },
  },
  de: {
    usCa: {
      title: "0 $ Heute Fällig — Direkte Zahlungsdaten Nach Bestätigung",
      subtitle:
        "Bis Neujahr ist der Online-Karten-/Klarna-Checkout pausiert. Nach Ihrer Bestellung prüft unser Team Maße & Versand und sendet offizielle Überweisungsdaten per E-Mail/WhatsApp inkl. LMN-Rechnung.",
    },
    eu: {
      title: "0 € Heute Fällig — Direkte Zahlungsdaten & 0 % EU-Zoll",
      subtitle:
        "Bis Neujahr ist der Online-Kartencheckout pausiert. Nach Ihrer Bestätigung sendet Ihnen unser EU-Team die offiziellen SEPA-/Zahlungsdaten und die EUR-Rechnung (HS 9506.91).",
    },
  },
  pl: {
    usCa: {
      title: "0 Opłaty Dziś — Dane do Płatności po Potwierdzeniu",
      subtitle:
        "Do Nowego Roku płatność kartą/Klarna online jest wstrzymana. Po złożeniu zamówienia potwierdzamy dopasowanie i wysyłamy oficjalne dane do przelewu na e-mail i WhatsApp.",
    },
    eu: {
      title: "0 € Opłaty Dziś — Przelew Bezpośredni i 0% Cła UE (HS 9506.91)",
      subtitle:
        "Do Nowego Roku płatność kartą online jest wstrzymana. Po potwierdzeniu zamówienia nasz zespół UE wyśle oficjalne dane do przelewu SEPA / płatności oraz fakturę w EUR.",
    },
  },
  nl: {
    usCa: {
      title: "$0 Vandaag Afgeschreven — Directe Betaalgegevens Na Bevestiging",
      subtitle:
        "Tot Nieuwjaar is online betalen met kaart/Klarna gepauzeerd. Na uw reservering bevestigen wij maat en verzending en mailen/WhatsAppen wij de officiële directe betaalgegevens.",
    },
    eu: {
      title: "€0 Vandaag Afgeschreven — Directe Betaalgegevens & 0% EU-Invoerrechten",
      subtitle:
        "Tot Nieuwjaar is online kaartbetaling gepauzeerd. Na bevestiging ontvangt u van ons EU-team de officiële SEPA-/bankgegevens en een gedetailleerde EUR-factuur.",
    },
  },
  uk: {
    usCa: {
      title: "Без оплати на сайті — прямі реквізити після підтвердження замовлення",
      subtitle:
        "До Нового року онлайн-оплата Stripe та Klarna тимчасово вимкнена. Після оформлення та підтвердження замовлення менеджер надішле вам офіційні прямі реквізити для оплати (Email / WhatsApp) та інвойс.",
    },
    eu: {
      title: "0 € передоплати на сайті — прямі реквізити після підтвердження",
      subtitle:
        "До Нового року онлайн-оплата карткою вимкнена. Після оформлення та підтвердження замовлення наш менеджер надішле офіційні прямі реквізити (SEPA / рахунок у EUR) та інвойс (0% мита ЄС HS 9506.91).",
    },
  },
  ru: {
    usCa: {
      title: "Без оплаты на сайте — прямые реквизиты после подтверждения заказа",
      subtitle:
        "До Нового года онлайн-оплата Stripe и Klarna временно отключена. После оформления и подтверждения заказа менеджер отправит вам официальные прямые реквизиты (Email / WhatsApp) и инвойс.",
    },
    eu: {
      title: "0 € предоплаты на сайте — прямые реквизиты после подтверждения",
      subtitle:
        "До Нового года онлайн-оплата картой отключена. После оформления и подтверждения заказа наш менеджер отправит официальные прямые реквизиты (SEPA / счёт в EUR) и инвойс (0% пошлины ЕС).",
    },
  },
};

const DIRECT_CONFIRM_CTA: Record<Locale, string> = {
  en: "Confirm Order — Get Payment Details",
  es: "Confirmar Pedido — Recibir Datos de Pago",
  fr: "Confirmer — Recevoir les Coordonnées",
  de: "Bestellen — Zahlungsdaten Erhalten",
  pl: "Potwierdź — Otrzymaj Dane do Płatności",
  nl: "Bevestig — Ontvang Betaalgegevens",
  uk: "Підтвердити замовлення — отримати реквізити",
  ru: "Подтвердить заказ — получить реквизиты",
};

const DIRECT_SIDEBAR_NOTE: Record<Locale, string> = {
  en: "$0 due today — direct payment details sent after order confirmation",
  es: "$0 hoy — datos de pago directo enviados tras confirmar el pedido",
  fr: "0 $ aujourd'hui — coordonnées de paiement envoyées après confirmation",
  de: "0 $ heute — direkte Zahlungsdaten nach Bestellbestätigung",
  pl: "0 opłaty dziś — dane do płatności wyślemy po potwierdzeniu",
  nl: "$0 vandaag — directe betaalgegevens na orderbevestiging",
  uk: "0 передоплати сьогодні — прямі реквізити надішлемо після підтвердження",
  ru: "Без предоплаты сегодня — прямые реквизиты отправим после подтверждения",
};

function getOrderTrustCopy(lang: Locale): { title: string; subtitle: string } {
  if (IS_UKRAINE) {
    return lang === "ru"
      ? {
          title: "Бронирование без предоплаты и официальная гарантия производителя",
          subtitle:
            "Наложенный платёж на Новой Почте, оплата на счёт ФЛП (IBAN), Приват24 / Monobank • Отправка по Украине за 3–5 рабочих дней",
        }
      : {
          title: "Бронювання без передплати та офіційна гарантія виробника",
          subtitle:
            "Накладений платіж на Новій Пошті, рахунок ФОП (IBAN), Приват24 / Monobank • Відправка по Україні за 3–5 робочих днів",
        };
  }
  if (!IS_ONLINE_PAYMENT_LIVE) {
    return IS_EUROPE
      ? DIRECT_PAYMENT_TRUST_COPY[lang].eu
      : DIRECT_PAYMENT_TRUST_COPY[lang].usCa;
  }
  if (IS_EUROPE) {
    return EU_STRIPE_TRUST_COPY[lang];
  }
  return STRIPE_TRUST_COPY[lang];
}

const UA_CHECKOUT_COPY = {
  uk: {
    deliveryHeading: "Спосіб доставки по Україні",
    deliveryOptions: {
      np_branch: "Нова Пошта — у відділення або поштомат",
      np_courier: "Кур'єр Нової Пошти до дверей",
      pickup_kyiv: "Самовивіз у Києві (Центр Євмінова)",
      pickup_odesa: "Самовивіз в Одесі",
    },
    branchLabel: "Номер відділення / поштомату Нової Пошти (за наявності)",
    branchPlaceholder: "Наприклад: Відділення №15",
    paymentHeading: "Бажаний спосіб оплати",
    paymentOptions: {
      cod: "Накладений платіж (оплата при отриманні)",
      iban_fop: "Рахунок ФОП (IBAN) / Приват24 / Monobank",
      manager: "Уточнити спосіб оплати з менеджером",
    },
    optgroupLabel: "Міста та області України (Нова Пошта • 3–5 робочих днів)",
    kyivOption: "Київ та Київська область — 3–5 робочих днів (або самовивіз)",
    zoneTitle: "Доставка по Україні (3–5 робочих днів) • Ціна напряму від виробника",
    zoneBody:
      "Також доступний самовивіз у Києві та Одесі. У комплекті — настінне кріплення, петля Гліссона, паспорт і гарантія виробника.",
  },
  ru: {
    deliveryHeading: "Способ доставки по Украине",
    deliveryOptions: {
      np_branch: "Новая Почта — в отделение или почтомат",
      np_courier: "Курьер Новой Почты до двери",
      pickup_kyiv: "Самовывоз в Киеве (Центр Евминова)",
      pickup_odesa: "Самовывоз в Одессе",
    },
    branchLabel: "Номер отделения / почтомата Новой Почты (если знаете)",
    branchPlaceholder: "Например: Отделение №15",
    paymentHeading: "Предпочтительный способ оплаты",
    paymentOptions: {
      cod: "Наложенный платёж (оплата при получении)",
      iban_fop: "Счёт ФЛП (IBAN) / Приват24 / Monobank",
      manager: "Уточнить способ оплаты с менеджером",
    },
    optgroupLabel: "Города и области Украины (Новая Почта • 3–5 рабочих дней)",
    kyivOption: "Киев и Киевская область — 3–5 рабочих дней (или самовывоз)",
    zoneTitle: "Доставка по Украине (3–5 рабочих дней) • Цена напрямую от производителя",
    zoneBody:
      "Также доступен самовывоз в Киеве и Одессе. В комплекте — настенное крепление, петля Глиссона, паспорт и гарантия производителя.",
  },
};

export function OrderWizard({ lang }: { lang: Locale }) {
  const t = getDictionary(lang).orderUi;
  const ow = ORDER_WIZARD_COPY[lang];
  const accCopy = ACCESSORIES_SECTION_COPY[lang];
  const cfg = CONFIG_COPY[lang];
  const f = FAST_ORDER_COPY[lang];
  const authCopy = AUTH_UI_COPY[lang];
  const intl = INTL_SHIPPING_COPY[lang];
  const uaCopy = UA_CHECKOUT_COPY[lang === "ru" ? "ru" : "uk"];
  const trustCopy = getOrderTrustCopy(lang);
  const { user, setUser, loading: authLoading, googleOAuthEnabled, logout } = useAuth();

  const defaultDestination = getDefaultDestinationForLocale(lang, SITE_REGION);
  const defaultProduct = IS_UKRAINE
    ? PRODUCTS[0]
    : PRODUCTS.find((item) => item.slug === "3-piece-travel-board") || PRODUCTS[0];

  const [step, setStep] = useState<1 | 2>(1);
  const [productSlug, setProductSlug] = useState(defaultProduct.slug);
  const [boardWidth, setBoardWidth] = useState<"standard" | "wide">("standard");
  const [finish, setFinish] = useState(defaultProduct.finishes[0]);
  const [shipping, setShipping] = useState<"express" | "direct">(() =>
    classifyDestinationZone(defaultDestination) !== "north_america"
      ? "direct"
      : "express"
  );
  const [selectedAddons, setSelectedAddons] = useState<OfficialAccessoryId[]>([]);
  const [showAccessories, setShowAccessories] = useState(false);
  const [showNotes, setShowNotes] = useState(false);
  const [showSignIn, setShowSignIn] = useState(false);

  const includeStand = selectedAddons.includes("ladder-stand-4pc");
  const toggleAddon = (id: OfficialAccessoryId) => {
    const isRemoving = selectedAddons.includes(id);
    const accItem = OFFICIAL_ACCESSORIES.find((a) => a.id === id);
    if (isRemoving) {
      sendGTMEvent("order_option_select", {
        option_type: "addon_removed",
        addon_id: id,
        product_slug: productSlug,
        locale: lang,
      });
    } else if (accItem) {
      sendEcommerceEvent("add_to_cart", {
        value: accItem.priceUsd,
        items: [
          {
            item_id: accItem.sku,
            item_name: accItem.name.en,
            item_brand: "Evminov",
            item_category: "Accessory",
            price: accItem.priceUsd,
            quantity: 1,
          },
        ],
        extraParams: {
          location: "order_wizard_addon",
          addon_id: id,
          product_slug: productSlug,
          locale: lang,
        },
      });
    }
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };
  const [includeHsaDoc, setIncludeHsaDoc] = useState(true);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [stateOrCountry, setStateOrCountry] = useState(defaultDestination);
  const handleDestinationChange = (nextDest: string, track = false) => {
    setStateOrCountry(nextDest);
    const nextZone = classifyDestinationZone(nextDest);
    if (nextZone !== "north_america") {
      setShipping("direct");
    }
    if (track) {
      const hasSurcharge = getLongHaulSurcharge(nextDest) > 0;
      sendGTMEvent("order_option_select", {
        option_type: "destination",
        destination_zone: nextZone,
        has_surcharge: hasSurcharge,
        product_slug: productSlug,
        locale: lang,
      });
    }
  };
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [uaDeliveryMethod, setUaDeliveryMethod] = useState<
    "np_branch" | "np_courier" | "pickup_kyiv" | "pickup_odesa"
  >("np_branch");
  const [uaNpBranch, setUaNpBranch] = useState("");
  const [uaPaymentMethod, setUaPaymentMethod] = useState<
    "cod" | "iban_fop" | "manager"
  >("cod");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [orderRef, setOrderRef] = useState<string | null>(null);
  const [copiedOrderRef, setCopiedOrderRef] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileResetKey, setTurnstileResetKey] = useState(0);
  const [recording, setRecording] = useState(false);
  const [showPromo, setShowPromo] = useState(false);
  const [promoInput, setPromoInput] = useState("");
  const [appliedPromo, setAppliedPromo] = useState<{
    code: string;
    discountPct: number;
    label: string;
  } | null>(null);
  const [promoError, setPromoError] = useState("");
  const [promoChecking, setPromoChecking] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const mountedAtRef = useRef<number>(0);
  const beginCheckoutTrackedRef = useRef(false);
  const lastTrackedStepRef = useRef<number | null>(null);
  const maxStepReachedRef = useRef<number>(1);
  const submittedOrderRef = useRef(false);

  // Hydrate deep-link query params (?product=...&step=...) + saved sessionStorage draft on client mount
  useEffect(() => {
    mountedAtRef.current = Date.now();
    const qs = new URLSearchParams(window.location.search);
    const qsProduct = qs.get("product");
    const matchedProduct =
      qsProduct && PRODUCTS.some((item) => item.slug === qsProduct)
        ? PRODUCTS.find((item) => item.slug === qsProduct)!
        : null;

    if (matchedProduct) {
      setProductSlug(matchedProduct.slug);
      setFinish(matchedProduct.finishes[0]);
    }

    const qsWidth = qs.get("width");
    if (qsWidth === "wide" || qsProduct === "wide-heavy-duty-board") {
      setBoardWidth("wide");
    } else if (qsWidth === "standard") {
      setBoardWidth("standard");
    }

    const qsFinish = qs.get("finish");
    const activeProd = matchedProduct || defaultProduct;
    const normalizedQsFinish =
      qsFinish === "Natural Warm Amber Alder" || qsFinish === "Royal Cognac Alder"
        ? "Light Natural Pine"
        : qsFinish === "Dark Walnut Stain"
          ? "Dark Walnut Pine"
          : qsFinish;
    if (normalizedQsFinish && activeProd.finishes.includes(normalizedQsFinish)) {
      setFinish(normalizedQsFinish);
    }

    const qsState = qs.get("state");
    const qsShipping = qs.get("shipping");
    if (qsState) {
      handleDestinationChange(qsState);
      if (classifyDestinationZone(qsState) === "north_america" && qsShipping === "direct") {
        setShipping("direct");
      }
    } else if (
      qsShipping === "direct" ||
      (qsShipping === "express" && classifyDestinationZone(defaultDestination) === "north_america")
    ) {
      setShipping(qsShipping);
    }

    const qsAddons: OfficialAccessoryId[] = [];
    if (qs.get("stand") === "1") {
      qsAddons.push("ladder-stand-4pc");
    }
    const rawAccessoryParams: string[] = [];
    const singleAddon = qs.get("addon");
    if (singleAddon) rawAccessoryParams.push(singleAddon);
    const listAddons = qs.get("accessories");
    if (listAddons) {
      rawAccessoryParams.push(
        ...listAddons
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean)
      );
    }
    for (const candidateId of rawAccessoryParams) {
      const typedId = candidateId as OfficialAccessoryId;
      if (
        OFFICIAL_ACCESSORIES.some((a) => a.id === typedId) &&
        !qsAddons.includes(typedId)
      ) {
        qsAddons.push(typedId);
      }
    }
    if (qsAddons.length > 0) {
      setSelectedAddons(qsAddons);
      setShowAccessories(true);
    }

    const angle = qs.get("angle");
    const goal = qs.get("goal");
    if (angle || goal) {
      setNotes(
        `${ow.calcPrefillPrefix}: ${goal ? `${ow.calcGoalWord}=${goal}` : ""}${
          angle ? ` ${ow.calcAngleWord}=${angle}°` : ""
        }`.trim()
      );
      setShowNotes(true);
    }

    const qsStep = Number(qs.get("step"));
    if (qsStep === 2 || qsStep === 3 || qsStep === 4) {
      setStep(2);
    }

    const initialRefCode = (qs.get("ref") || qs.get("promo") || getStoredReferralCode() || "")
      .trim()
      .toUpperCase();
    if (/^[A-Z0-9-]{4,32}$/.test(initialRefCode)) {
      setPromoInput(initialRefCode);
      setShowPromo(true);
      void (async () => {
        try {
          const res = await fetch(
            `/api/promo/validate?code=${encodeURIComponent(initialRefCode)}`
          );
          if (!res.ok) return;
          const data = (await res.json()) as {
            valid?: boolean;
            code?: string;
            discountPct?: number;
            label?: string;
          };
          if (data.valid && data.code && data.discountPct) {
            setAppliedPromo({
              code: data.code,
              discountPct: data.discountPct,
              label: data.label || data.code,
            });
          }
        } catch {
          // ignore network errors during silent hydration
        }
      })();
    }

    try {
      const raw = window.sessionStorage.getItem(ORDER_DRAFT_STORAGE_KEY);
      if (raw) {
        const draft = JSON.parse(raw) as {
          name?: string;
          email?: string;
          phone?: string;
          stateOrCountry?: string;
          address?: string;
          notes?: string;
          boardWidth?: "standard" | "wide";
          finish?: string;
          selectedAddons?: OfficialAccessoryId[];
        };
        if (draft.name) setName((prev) => prev || draft.name!);
        if (draft.email) setEmail((prev) => prev || draft.email!);
        if (draft.phone) setPhone((prev) => prev || draft.phone!);
        if (!qsState && draft.stateOrCountry) {
          handleDestinationChange(draft.stateOrCountry);
        }
        if (draft.address) setAddress((prev) => prev || draft.address!);
        if (!angle && !goal && draft.notes) {
          setNotes((prev) => prev || draft.notes!);
          setShowNotes(true);
        }
        if (!qsWidth && (draft.boardWidth === "wide" || draft.boardWidth === "standard")) {
          setBoardWidth(draft.boardWidth);
        }
        if (!qsFinish && draft.finish) {
          const mappedDraftFinish =
            draft.finish === "Natural Warm Amber Alder" || draft.finish === "Royal Cognac Alder"
              ? "Light Natural Pine"
              : draft.finish === "Dark Walnut Stain"
                ? "Dark Walnut Pine"
                : draft.finish;
          setFinish(
            activeProd.finishes.includes(mappedDraftFinish)
              ? mappedDraftFinish
              : activeProd.finishes[0]
          );
        }
        if (qsAddons.length === 0 && Array.isArray(draft.selectedAddons) && draft.selectedAddons.length > 0) {
          setSelectedAddons(draft.selectedAddons);
          setShowAccessories(true);
        }
      }
    } catch {
      // ignore storage errors
    }

    if (!beginCheckoutTrackedRef.current) {
      beginCheckoutTrackedRef.current = true;
      const initProd = matchedProduct || defaultProduct;
      const initWidth: "standard" | "wide" =
        qsWidth === "wide" || qsProduct === "wide-heavy-duty-board"
          ? "wide"
          : "standard";
      const initDest = qsState || defaultDestination;
      const initZone = classifyDestinationZone(initDest);
      const initShipping: "express" | "direct" =
        initZone !== "north_america"
          ? "direct"
          : qsShipping === "direct"
          ? "direct"
          : "express";
      const initPrice = getProductPrice(initProd, initWidth, initShipping);
      const initFinish =
        normalizedQsFinish && initProd.finishes.includes(normalizedQsFinish)
          ? normalizedQsFinish
          : initProd.finishes[0];
      const prefilledFromQuery = Boolean(
        qsProduct || qsWidth || qsFinish || qsState || qsShipping || qsAddons.length > 0 || qsStep
      );

      sendEcommerceEvent("begin_checkout", {
        value: initPrice,
        items: [
          {
            item_id: initProd.sku,
            item_name: initProd.name,
            item_brand: "Evminov",
            item_category: "Spine Decompression Board",
            item_variant: `${initWidth}_${initShipping}`,
            price: initPrice,
            quantity: 1,
          },
        ],
        extraParams: {
          product_slug: initProd.slug,
          board_width: initWidth,
          finish: initFinish,
          shipping_mode: initShipping,
          prefilled_from_query: prefilledFromQuery,
          locale: lang,
        },
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!user) return;
    setName((prev) => prev || user.name || "");
    setEmail((prev) => prev || user.email || "");
    setPhone((prev) => prev || user.phone || "");
    if (user.shippingState) {
      setStateOrCountry((prev) => {
        if (prev === "California (CA)" || prev === "Ontario (ON)") {
          const next = user.shippingState || prev;
          if (classifyDestinationZone(next) !== "north_america") {
            setShipping("direct");
          }
          return next;
        }
        return prev;
      });
    }
    const savedFullAddress = [
      user.shippingAddress,
      user.shippingCity,
      user.shippingZip,
    ]
      .filter(Boolean)
      .join(", ");
    if (savedFullAddress) {
      setAddress((prev) => prev || savedFullAddress);
    }
  }, [user]);

  const selectedProduct =
    PRODUCTS.find((p) => p.slug === productSlug) || PRODUCTS[0];
  const localizedSelected = getLocalizedProduct(selectedProduct, lang);

  // Show only add-ons that match the selected board and width (26 cm vs 30 cm)
  const compatibleAccessories = OFFICIAL_ACCESSORIES.filter((acc) => {
    if (
      acc.compatibleWith !== "all" &&
      acc.compatibleWith !== selectedProduct.slug
    ) {
      return false;
    }
    if (
      (acc.id === "wall-panel-standard-2pc" || acc.id === "wall-panel-solid-standard") &&
      boardWidth !== "standard"
    ) {
      return false;
    }
    if (
      (acc.id === "wall-panel-wide-2pc" || acc.id === "wall-panel-solid-wide") &&
      boardWidth !== "wide"
    ) {
      return false;
    }
    return true;
  });

  // Auto-swap carry case / wall panel if the customer switches board model or width
  useEffect(() => {
    setSelectedAddons((prev) => {
      if (prev.length === 0) return prev;
      let changed = false;
      const next = prev.map((id) => {
        if (
          id === "carry-case-2bag-3pc" &&
          selectedProduct.slug === "2-piece-folding-board"
        ) {
          changed = true;
          return "carry-case-1bag-2pc";
        }
        if (
          id === "carry-case-1bag-2pc" &&
          selectedProduct.slug === "3-piece-travel-board"
        ) {
          changed = true;
          return "carry-case-2bag-3pc";
        }
        if (id === "wall-panel-standard-2pc" && boardWidth === "wide") {
          changed = true;
          return "wall-panel-wide-2pc";
        }
        if (id === "wall-panel-wide-2pc" && boardWidth === "standard") {
          changed = true;
          return "wall-panel-standard-2pc";
        }
        if (id === "wall-panel-solid-standard" && boardWidth === "wide") {
          changed = true;
          return "wall-panel-solid-wide";
        }
        if (id === "wall-panel-solid-wide" && boardWidth === "standard") {
          changed = true;
          return "wall-panel-solid-standard";
        }
        return id;
      });
      return changed ? Array.from(new Set(next)) : prev;
    });
  }, [selectedProduct.slug, boardWidth]);

  const destZone = classifyDestinationZone(stateOrCountry);
  const longHaulSurcharge = getLongHaulSurcharge(stateOrCountry);
  const effectiveShipping: "express" | "direct" =
    destZone === "north_america" ? shipping : "direct";

  const selectedAccessoryItems = compatibleAccessories.filter((a) =>
    selectedAddons.includes(a.id)
  );
  const standardCurrentPrice = getProductPrice(
    selectedProduct,
    "standard",
    effectiveShipping
  );
  const wideCurrentPrice = getProductPrice(
    selectedProduct,
    "wide",
    effectiveShipping
  );
  const activeWideDelta = Math.max(0, wideCurrentPrice - standardCurrentPrice);
  const boardPrice = getProductPrice(
    selectedProduct,
    boardWidth,
    effectiveShipping
  );
  const accessoriesTotal = selectedAccessoryItems.reduce(
    (sum, item) => sum + item.priceUsd,
    0
  );
  const promoDiscount = appliedPromo
    ? Math.round(boardPrice * (appliedPromo.discountPct / 100))
    : 0;
  const totalUsd = Math.max(0, boardPrice + accessoriesTotal + longHaulSurcharge - promoDiscount);
  const estimatedHsaNet = calculateHsaPrice(totalUsd);

  const promoCopy = PROMO_UI_COPY[lang];
  const handleValidatePromo = async (codeRaw?: string) => {
    const code = (codeRaw ?? promoInput).trim().toUpperCase();
    if (!code) return;
    setPromoChecking(true);
    setPromoError("");
    try {
      const res = await fetch(`/api/promo/validate?code=${encodeURIComponent(code)}`);
      const data = (await res.json()) as {
        valid?: boolean;
        code?: string;
        discountPct?: number;
        label?: string;
      };
      if (res.ok && data.valid && data.code && data.discountPct) {
        setAppliedPromo({
          code: data.code,
          discountPct: data.discountPct,
          label: data.label || data.code,
        });
        sendGTMEvent("promo_code_applied", {
          promo_code: data.code,
          discount_pct: data.discountPct,
          locale: lang,
        });
      } else {
        setAppliedPromo(null);
        setPromoError(promoCopy.invalid);
      }
    } catch {
      setPromoError(promoCopy.invalid);
    } finally {
      setPromoChecking(false);
    }
  };

  // Track 2-step order funnel progression & auth state
  useEffect(() => {
    setClarityTag("auth_state", user ? "authenticated" : "guest");
  }, [user]);

  useEffect(() => {
    if (lastTrackedStepRef.current === step) return;
    lastTrackedStepRef.current = step;
    if (step > maxStepReachedRef.current) {
      maxStepReachedRef.current = step;
    }
    if (!submittedOrderRef.current) {
      setClarityTag("order_step_max", `step_${maxStepReachedRef.current}`);
    }
    sendGTMEvent("order_step_view", {
      step,
      product_slug: selectedProduct.slug,
      board_width: boardWidth,
      shipping_mode: effectiveShipping,
      value: totalUsd,
      auth_state: user ? "authenticated" : "guest",
      locale: lang,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step]);

  const goToStep2 = () => {
    setErrorMsg("");
    setStep(2);
    document
      .getElementById("order-form")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const renderDestinationSelector = (id: string, labelText: string) => (
    <div>
      <label htmlFor={id} className="block text-xs font-bold text-slate-700">
        {labelText}
      </label>
      <select
        id={id}
        autoComplete="country-name"
        value={stateOrCountry}
        onChange={(e) => handleDestinationChange(e.target.value, true)}
        className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm"
      >
        {IS_UKRAINE && (
          <optgroup label={uaCopy.optgroupLabel}>
            <option value="Київ та Київська область (Нова Пошта)">
              {uaCopy.kyivOption}
            </option>
            {UA_CITIES.map((ua) => (
              <option key={ua.code} value={`${ua.name} (${ua.code})`}>
                {ua.name} ({ua.code}) — {localizeTransitDays(ua.expressDays, lang)}
              </option>
            ))}
          </optgroup>
        )}
        {IS_EUROPE && (
          <optgroup label={intl.euOptgroup}>
            {EUROPE_COUNTRY_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.value} — {localizeTransitDays(opt.transitDays, lang)}
              </option>
            ))}
          </optgroup>
        )}
        {IS_CANADA && (
          <optgroup label="Canadian Provinces & Territories">
            {CA_PROVINCES.map((pr) => (
              <option key={pr.code} value={`${pr.name} (${pr.code})`}>
                {pr.name} ({pr.code}) — {localizeTransitDays(pr.expressDays, lang)}
              </option>
            ))}
          </optgroup>
        )}
        {!IS_UKRAINE && !IS_EUROPE && (
          <optgroup label={ow.usStatesOptgroup}>
            {US_STATES.map((st) => (
              <option key={st.code} value={`${st.name} (${st.code})`}>
                {st.name} ({st.code}) — {localizeTransitDays(st.expressDays, lang)}
              </option>
            ))}
          </optgroup>
        )}
        {!IS_CANADA && (
          <optgroup label={ow.intlCanada}>
            <option value="Canada">{ow.intlCanada}</option>
            {CA_PROVINCES.map((pr) => (
              <option key={pr.code} value={`${pr.name} (${pr.code})`}>
                {pr.name} ({pr.code}) — {localizeTransitDays(pr.expressDays, lang)}
              </option>
            ))}
          </optgroup>
        )}
        {!IS_EUROPE && (
          <optgroup label={intl.euOptgroup}>
            {EUROPE_COUNTRY_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.value} — {localizeTransitDays(opt.transitDays, lang)}
              </option>
            ))}
          </optgroup>
        )}
        <optgroup label={intl.worldwideOptgroup}>
          {WORLDWIDE_LONG_HAUL_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.value} — {localizeTransitDays(opt.transitDays, lang)}
            </option>
          ))}
        </optgroup>
      </select>
    </div>
  );

  const renderZoneNote = () => {
    if (destZone === "ukraine") {
      return (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-3.5 text-xs leading-relaxed text-emerald-950">
          <p className="font-bold">{uaCopy.zoneTitle}</p>
          <p className="mt-1 text-emerald-900">{uaCopy.zoneBody}</p>
        </div>
      );
    }
    if (destZone === "europe") {
      return (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-3.5 text-xs leading-relaxed text-emerald-950">
          <p className="font-bold">{intl.euFreeDirectNote}</p>
          <p className="mt-1 text-emerald-900">{intl.euCustomsNote}</p>
        </div>
      );
    }
    if (destZone === "worldwide_long_haul") {
      return (
        <div className="rounded-2xl border border-amber-300/80 bg-amber-50/80 p-3.5 text-xs leading-relaxed text-amber-950">
          <p className="font-bold">{intl.worldwideSurchargeNote}</p>
          <p className="mt-1 text-amber-900">{intl.worldwideManagerNote}</p>
        </div>
      );
    }
    return null;
  };

  const toggleVoice = async () => {
    if (recording && mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
      setRecording(false);
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const chunks: BlobPart[] = [];
      const recorder = new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;
      recorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) chunks.push(ev.data);
      };
      recorder.onstop = async () => {
        stream.getTracks().forEach((tr) => tr.stop());
        const blob = new Blob(chunks, { type: "audio/webm" });
        const form = new FormData();
        form.append("audio", blob, "voice.webm");
        form.append("lang", lang);
        try {
          const res = await fetch("/api/transcribe", {
            method: "POST",
            body: form,
          });
          const data = (await res.json()) as { text?: string };
          if (data.text) {
            setNotes((prev) => (prev ? `${prev}\n${data.text}` : data.text!));
            sendGTMEvent("voice_input_complete", { locale: lang });
          }
        } catch {
          // ignore offline fallback
        }
      };
      recorder.start();
      setRecording(true);
    } catch {
      setErrorMsg(ow.micError);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    if (!name.trim() || !email.trim()) {
      setErrorMsg(ow.validationNameEmail);
      sendGTMEvent("order_validation_error", {
        step: 2,
        missing_name: !name.trim(),
        missing_email: !email.trim(),
        locale: lang,
      });
      return;
    }

    try {
      window.sessionStorage.setItem(
        ORDER_DRAFT_STORAGE_KEY,
        JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          stateOrCountry,
          address: address.trim(),
          notes: notes.trim(),
          boardWidth,
          finish,
          selectedAddons,
        })
      );
    } catch {
      // ignore storage errors
    }

    setSubmitting(true);
    const submitItems: Ga4Item[] = [
      {
        item_id: selectedProduct.sku,
        item_name: selectedProduct.name,
        item_brand: "Evminov",
        item_category: "Spine Decompression Board",
        item_variant: `${boardWidth}_${effectiveShipping}`,
        price: boardPrice,
        quantity: 1,
      },
      ...selectedAccessoryItems.map((accItem) => ({
        item_id: accItem.sku,
        item_name: accItem.name.en,
        item_brand: "Evminov",
        item_category: "Accessory",
        price: accItem.priceUsd,
        quantity: 1,
      })),
    ];

    sendEcommerceEvent("add_shipping_info", {
      value: totalUsd,
      shipping_tier: effectiveShipping,
      items: submitItems,
      extraParams: {
        product_slug: selectedProduct.slug,
        board_width: boardWidth,
        shipping_mode: effectiveShipping,
        destination_zone: destZone,
        has_phone: Boolean(phone.trim()),
        has_address: Boolean(address.trim()),
        include_hsa: includeHsaDoc,
        locale: lang,
      },
    });
    sendEcommerceEvent("add_payment_info", {
      value: totalUsd,
      shipping_tier: effectiveShipping,
      items: submitItems,
      extraParams: {
        product_slug: selectedProduct.slug,
        board_width: boardWidth,
        shipping_mode: effectiveShipping,
        destination_zone: destZone,
        locale: lang,
      },
    });

    const attr = getAttributionSummary();
    const addonsSummary =
      selectedAccessoryItems.length > 0
        ? `Add-ons: ${selectedAccessoryItems.map((a) => a.name.en).join(", ")}`
        : "";
    const uaPrefsSummary = IS_UKRAINE
      ? [
          `UA Delivery: ${uaCopy.deliveryOptions[uaDeliveryMethod]}${
            uaDeliveryMethod === "np_branch" && uaNpBranch.trim()
              ? ` (${uaNpBranch.trim()})`
              : ""
          }`,
          `UA Payment: ${uaCopy.paymentOptions[uaPaymentMethod]}`,
        ].join(" | ")
      : "";
    const combinedNotes = [
      uaPrefsSummary,
      addonsSummary,
      appliedPromo && promoDiscount > 0
        ? `Promo: ${appliedPromo.code} (-${appliedPromo.discountPct}% / -${formatUSD(promoDiscount, lang)})`
        : "",
      longHaulSurcharge > 0
        ? `Destination Zone: ${destZone} (+${formatUSD(longHaulSurcharge, lang)} air-freight surcharge)`
        : "",
      notes.trim(),
      attr ? `Attribution: ${attr}` : "",
    ]
      .filter(Boolean)
      .join(" | ");

    try {
      const res = await fetch("/api/submit-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "order_reservation",
          product: selectedProduct.slug,
          productName: `${selectedProduct.name} (${
            boardWidth === "wide"
              ? "Reinforced Wide 30 cm / >100 kg"
              : "Standard 26 cm / up to 100 kg"
          }${
            selectedAccessoryItems.length > 0
              ? ` + ${selectedAccessoryItems.map((a) => a.name.en).join(", ")}`
              : ""
          })`,
          finish,
          shipping: effectiveShipping,
          includeStand,
          includeHsaDoc,
          totalUsd,
          ...(appliedPromo ? { promoCode: appliedPromo.code, discountAmount: promoDiscount } : {}),
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          stateOrCountry,
          address: address.trim(),
          notes: combinedNotes,
          lang,
          website: honeypot,
          dwellMs: mountedAtRef.current > 0 ? Date.now() - mountedAtRef.current : 1500,
          ...(turnstileToken ? { turnstileToken } : {}),
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        orderRef?: string;
        checkoutUrl?: string;
        error?: string;
      };
      if (!res.ok || !data.ok) {
        throw new Error(data.error || ow.submitErrorFallback);
      }
      submittedOrderRef.current = true;
      setClarityTag("order_step_max", "submitted");
      trackLeadEvent({
        specificEvent: "order_reservation_submit",
        leadChannel: "order_wizard",
        leadTier: "high",
        value: totalUsd,
        productSlug: selectedProduct.slug,
        locale: lang,
        meta: {
          shipping_mode: effectiveShipping,
          board_width: boardWidth,
          addons_count: selectedAccessoryItems.length,
          include_hsa: includeHsaDoc,
          destination_zone: destZone,
          has_stripe_redirect: Boolean(data.checkoutUrl),
          order_ref: data.orderRef,
        },
      });
      if (data.checkoutUrl) {
        sendGTMEvent("stripe_checkout_redirect", {
          order_ref: data.orderRef,
          value: totalUsd,
          currency: REGION_CONFIG.currency,
          product_slug: selectedProduct.slug,
          locale: lang,
        });
        try {
          window.sessionStorage.setItem(
            "evminov_pending_order_v1",
            JSON.stringify({
              orderRef: data.orderRef,
              value: totalUsd,
              productSlug: selectedProduct.slug,
              productName: selectedProduct.name,
              boardWidth,
              shipping: effectiveShipping,
            })
          );
          window.sessionStorage.removeItem(ORDER_DRAFT_STORAGE_KEY);
        } catch {
          // ignore
        }
        window.location.assign(data.checkoutUrl);
        return;
      }
      try {
        window.sessionStorage.removeItem(ORDER_DRAFT_STORAGE_KEY);
      } catch {
        // ignore
      }
      setOrderRef(data.orderRef || "EV-CONFIRMED");
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : ow.submitErrorCatch;
      setErrorMsg(msg);
      sendGTMEvent("order_reservation_error", {
        error_message: msg,
        step: 2,
        locale: lang,
      });
    } finally {
      setSubmitting(false);
      setTurnstileResetKey((prev) => prev + 1);
    }
  };

  if (orderRef) {
    return (
      <div className="mx-auto max-w-2xl rounded-3xl border border-emerald-200 bg-emerald-50/70 p-8 text-center shadow-lg">
        <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-600" />
        <h2 className="mt-4 font-display text-2xl font-black text-slate-950">
          {t.successTitle}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-700">
          {ow.successBody}
        </p>
        <button
          type="button"
          onClick={() => {
            if (!orderRef) return;
            navigator.clipboard?.writeText(orderRef).catch(() => {});
            setCopiedOrderRef(true);
            window.setTimeout(() => setCopiedOrderRef(false), 2000);
          }}
          aria-label={`${ow.orderRef}: ${orderRef}`}
          className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-900 shadow-sm transition hover:border-teal-400 hover:bg-teal-50/40"
        >
          <span>{ow.orderRef}:</span>
          <span className="font-mono text-teal-700">{orderRef}</span>
          {copiedOrderRef ? (
            <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
          ) : (
            <Copy className="h-4 w-4 text-slate-400" aria-hidden="true" />
          )}
        </button>
        <p className="mt-4 text-xs text-slate-600">
          {ow.needFasterHelp}{" "}
          <a
            href={SITE_CONFIG.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            data-track-location="order_success"
            className="font-bold text-emerald-700 underline"
          >
            WhatsApp {SITE_CONFIG.phoneDisplay}
          </a>{" "}
          /{" "}
          <a
            href={SITE_CONFIG.telegramHref}
            target="_blank"
            rel="noopener noreferrer"
            data-track-location="order_success_telegram"
            className="font-bold text-sky-700 underline"
          >
            Telegram {SITE_CONFIG.telegramHandle}
          </a>{" "}
          {ow.orEmail}{" "}
          <a
            href={`mailto:${SITE_CONFIG.supportEmail}`}
            className="font-bold underline"
          >
            {SITE_CONFIG.supportEmail}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <>
      <div id="order-form" className="grid gap-6 lg:grid-cols-12 lg:gap-8">
        <div className="min-w-0 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 md:p-8 lg:col-span-8">
          {/* Mobile Compact Live Summary Bar */}
          <div className="mb-4 flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-950 px-4 py-3 text-white lg:hidden">
            <div className="min-w-0">
              <p className="truncate text-xs font-extrabold text-white">
                {localizedSelected.name}
              </p>
              <p className="truncate text-[11px] text-slate-300">
                {boardWidth === "wide" ? "30 cm" : "26 cm"} •{" "}
                {getLocalizedFinish(finish, lang)} •{" "}
                {effectiveShipping === "express" ? ow.caExpressShort : ow.directShort}
              </p>
            </div>
            <div className="shrink-0 text-right">
              <p className="text-[10px] font-bold uppercase tracking-wide text-slate-400">
                {f.mobileTotalLabel}
              </p>
              <p className="text-base font-black text-emerald-400">
                {formatUSD(totalUsd, lang)}
              </p>
            </div>
          </div>

          {/* 2-Step Stepper */}
          <div className="mb-6 grid grid-cols-2 gap-2.5">
            {([1, 2] as const).map((s) => {
              const label = s === 1 ? f.step1Label : f.step2Label;
              const active = step === s;
              const done = step > s;
              return (
                <button
                  key={s}
                  type="button"
                  onClick={() => (s === 2 ? goToStep2() : setStep(1))}
                  className={`min-h-[46px] cursor-pointer rounded-xl px-3 py-2.5 text-xs font-extrabold transition sm:text-sm ${
                    active
                      ? "bg-slate-950 text-white shadow-sm"
                      : done
                      ? "border border-emerald-300 bg-emerald-50 text-emerald-900"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200/70"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          {step === 1 && (
            <div className="space-y-5">
              {/* 1. Model */}
              <div>
                <p className="text-sm font-bold text-slate-900">{t.selectModel}</p>
                <div className="mt-2.5 grid gap-3 sm:grid-cols-2">
                  {PRODUCTS.map((p) => {
                    const active = p.slug === productSlug;
                    const lp = getLocalizedProduct(p, lang);
                    return (
                      <button
                        key={p.slug}
                        type="button"
                        onClick={() => {
                          setProductSlug(p.slug);
                          setFinish(p.finishes[0]);
                          setClarityTag("product_slug", p.slug);
                          sendGTMEvent("order_option_select", {
                            option_type: "model",
                            product_slug: p.slug,
                            locale: lang,
                          });
                        }}
                        className={`cursor-pointer rounded-2xl border p-4 text-left transition ${
                          active
                            ? "border-teal-700 bg-teal-50/70 ring-2 ring-teal-700/20"
                            : "border-slate-200 hover:border-slate-300"
                        }`}
                      >
                        <p className="text-sm font-bold text-slate-950">{lp.name}</p>
                        <p className="mt-1 text-xs text-slate-600">
                          {lp.heightLimitLabel} •{" "}
                          {formatWeightLimit(p.weightLimitLbs, lang)}
                        </p>
                        <p className="mt-2 text-xs font-extrabold text-teal-800 sm:text-sm">
                          {IS_EUROPE || IS_UKRAINE
                            ? `${formatUSD(p.directPriceUsd, lang)} ${ow.directShort}`
                            : `${formatUSD(p.directPriceUsd, lang)} ${ow.directShort} • ${formatUSD(p.expressPriceUsd, lang)} ${ow.caExpressShort}`}
                        </p>
                      </button>
                    );
                  })}
                </div>
                {IS_EUROPE && productSlug === "1-piece-solid-board" && (
                  <div className="mt-3 rounded-2xl border border-amber-300 bg-amber-50 p-3.5 text-xs text-amber-950">
                    <p className="font-extrabold">{EU_PRIVATE_CARRIER_CALLOUT[lang].title}</p>
                    <p className="mt-1 leading-relaxed text-amber-900">
                      {EU_PRIVATE_CARRIER_CALLOUT[lang].body}
                    </p>
                  </div>
                )}
              </div>

              {/* 2. Width & Finish */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-sm font-bold text-slate-900">
                    {cfg.widthHeading}
                  </p>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setBoardWidth("standard");
                        setClarityTag("board_width", "standard");
                        sendGTMEvent("order_option_select", {
                          option_type: "width",
                          board_width: "standard",
                          product_slug: selectedProduct.slug,
                          locale: lang,
                        });
                      }}
                      className={`min-h-[56px] cursor-pointer rounded-xl border p-2.5 text-left transition ${
                        boardWidth === "standard"
                          ? "border-teal-700 bg-teal-50/70 ring-2 ring-teal-700/20"
                          : "border-slate-200 hover:border-slate-300"
                      }`}
                    >
                      <p className="text-xs font-extrabold text-slate-950">
                        {cfg.standardWidth}
                      </p>
                      <p className="mt-0.5 text-[10px] leading-tight text-slate-600">
                        {cfg.standardWidthSub}
                      </p>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setBoardWidth("wide");
                        setClarityTag("board_width", "wide");
                        sendGTMEvent("order_option_select", {
                          option_type: "width",
                          board_width: "wide",
                          product_slug: selectedProduct.slug,
                          locale: lang,
                        });
                      }}
                      className={`min-h-[56px] cursor-pointer rounded-xl border p-2.5 text-left transition ${
                        boardWidth === "wide"
                          ? "border-teal-700 bg-teal-50/70 ring-2 ring-teal-700/20"
                          : "border-slate-200 hover:border-slate-300"
                      }`}
                    >
                      <p className="text-xs font-extrabold text-slate-950">
                        {cfg.wideWidth} (+{formatUSD(activeWideDelta, lang)})
                      </p>
                      <p className="mt-0.5 text-[10px] leading-tight text-slate-600">
                        {cfg.wideWidthSub}
                      </p>
                    </button>
                  </div>
                </div>

                <div>
                  <p className="text-sm font-bold text-slate-900">{t.selectFinish}</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {selectedProduct.finishes.map((fin) => (
                      <button
                        key={fin}
                        type="button"
                        onClick={() => {
                          setFinish(fin);
                          sendGTMEvent("order_option_select", {
                            option_type: "finish",
                            finish: fin,
                            product_slug: selectedProduct.slug,
                            locale: lang,
                          });
                        }}
                        className={`min-h-[44px] flex-1 cursor-pointer rounded-xl px-3 py-2 text-xs font-bold transition ${
                          finish === fin
                            ? "bg-slate-950 text-white"
                            : "border border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300"
                        }`}
                      >
                        {getLocalizedFinish(fin, lang)}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* 3. Shipping Speed right on Step 1 */}
              <div>
                <p className="text-sm font-bold text-slate-900">
                  {t.selectShipping}
                </p>
                <div className={`mt-2.5 grid gap-3 ${IS_UKRAINE || IS_EUROPE ? "grid-cols-1" : "sm:grid-cols-2"}`}>
                  {!IS_UKRAINE && !IS_EUROPE && (
                    <label
                      className={`flex items-start justify-between gap-3 rounded-2xl border p-3.5 transition ${
                        destZone !== "north_america"
                          ? "cursor-not-allowed border-slate-200 bg-slate-50 opacity-50"
                          : effectiveShipping === "express"
                          ? "cursor-pointer border-teal-700 bg-teal-50/70 ring-2 ring-teal-700/20"
                          : "cursor-pointer border-slate-200 hover:border-slate-300"
                      }`}
                    >
                      <div className="flex items-start gap-2.5">
                        <input
                          type="radio"
                          name="shipping"
                          disabled={destZone !== "north_america"}
                          checked={effectiveShipping === "express"}
                          onChange={() => {
                            setShipping("express");
                            setClarityTag("shipping_mode", "express");
                            sendGTMEvent("order_option_select", {
                              option_type: "shipping",
                              shipping_mode: "express",
                              product_slug: selectedProduct.slug,
                              locale: lang,
                            });
                          }}
                          className="mt-1 accent-teal-700"
                        />
                        <div>
                          <p className="text-xs font-extrabold text-slate-950 sm:text-sm">
                            {ow.shippingExpress}
                          </p>
                          <p className="mt-0.5 text-[11px] text-slate-600">
                            {ow.shippingExpressDesc}
                          </p>
                        </div>
                      </div>
                      <span className="shrink-0 text-sm font-black text-slate-950">
                        {formatUSD(
                          getProductPrice(selectedProduct, boardWidth, "express"),
                          lang
                        )}
                      </span>
                    </label>
                  )}

                  <label
                    className={`flex cursor-pointer items-start justify-between gap-3 rounded-2xl border p-3.5 transition ${
                      effectiveShipping === "direct"
                        ? "border-teal-700 bg-teal-50/70 ring-2 ring-teal-700/20"
                        : "border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <input
                        type="radio"
                        name="shipping"
                        checked={effectiveShipping === "direct"}
                        onChange={() => {
                          setShipping("direct");
                          setClarityTag("shipping_mode", "direct");
                          sendGTMEvent("order_option_select", {
                            option_type: "shipping",
                            shipping_mode: "direct",
                            product_slug: selectedProduct.slug,
                            locale: lang,
                          });
                        }}
                        className="mt-1 accent-teal-700"
                      />
                      <div>
                        <p className="text-xs font-extrabold text-slate-950 sm:text-sm">
                          {ow.shippingDirect}
                        </p>
                        <p className="mt-0.5 text-[11px] text-slate-600">
                          {ow.shippingDirectDesc}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 text-sm font-black text-slate-950">
                      {formatUSD(
                        getProductPrice(selectedProduct, boardWidth, "direct"),
                        lang
                      )}
                    </span>
                  </label>
                </div>
                {destZone !== "north_america" && (
                  <p className="mt-1.5 text-[11px] font-semibold text-teal-800">
                    {f.shippingRegionNote}
                  </p>
                )}
              </div>

              {/* 4. 1-Click Recommended Setup Kits & Collapsible Official Accessories Drawer */}
              {(() => {
                const bp = BUNDLE_PRESETS_COPY[lang];
                const wallPanelId: OfficialAccessoryId =
                  selectedProduct.slug === "1-piece-solid-board"
                    ? boardWidth === "wide"
                      ? "wall-panel-solid-wide"
                      : "wall-panel-solid-standard"
                    : boardWidth === "wide"
                    ? "wall-panel-wide-2pc"
                    : "wall-panel-standard-2pc";
                const carryCaseId: OfficialAccessoryId | null =
                  selectedProduct.slug === "3-piece-travel-board"
                    ? "carry-case-2bag-3pc"
                    : selectedProduct.slug === "2-piece-folding-board"
                    ? "carry-case-1bag-2pc"
                    : null;

                const kitDefs: Array<{
                  id: "zero_drill" | "wall_safe" | "travel";
                  title: string;
                  sub: string;
                  addonIds: OfficialAccessoryId[];
                }> = [
                  {
                    id: "zero_drill",
                    title: bp.zeroDrillTitle,
                    sub: bp.zeroDrillSub,
                    addonIds: ["ladder-stand-4pc"],
                  },
                  ...(compatibleAccessories.some((a) => a.id === wallPanelId)
                    ? [
                        {
                          id: "wall_safe" as const,
                          title: bp.wallSafeTitle,
                          sub: bp.wallSafeSub,
                          addonIds: [wallPanelId] as OfficialAccessoryId[],
                        },
                      ]
                    : []),
                  ...(carryCaseId && compatibleAccessories.some((a) => a.id === carryCaseId)
                    ? [
                        {
                          id: "travel" as const,
                          title: bp.travelTitle,
                          sub: bp.travelSub,
                          addonIds: [carryCaseId],
                        },
                      ]
                    : []),
                ];

                const applyKit = (
                  kitId: "zero_drill" | "wall_safe" | "travel",
                  addonIds: OfficialAccessoryId[]
                ) => {
                  const alreadyActive = addonIds.every((id) =>
                    selectedAddons.includes(id)
                  );
                  if (alreadyActive) {
                    setSelectedAddons((prev) =>
                      prev.filter((id) => !addonIds.includes(id))
                    );
                    return;
                  }
                  setSelectedAddons((prev) =>
                    Array.from(new Set([...prev, ...addonIds]))
                  );
                  setShowAccessories(true);
                  sendGTMEvent("bundle_preset_selected", {
                    bundle_id: kitId,
                    product_slug: selectedProduct.slug,
                    site_region: SITE_REGION,
                  });
                };

                return (
                  <div className="space-y-2 rounded-2xl border border-teal-200/80 bg-teal-50/40 p-3.5">
                    <p className="text-[11px] font-extrabold uppercase tracking-wider text-teal-900">
                      {bp.heading}
                    </p>
                    <div className="grid gap-2 sm:grid-cols-3">
                      {kitDefs.map((kit) => {
                        const kitPrice = kit.addonIds.reduce((sum, id) => {
                          const found = compatibleAccessories.find((a) => a.id === id);
                          return sum + (found?.priceUsd ?? 0);
                        }, 0);
                        const isActive = kit.addonIds.every((id) =>
                          selectedAddons.includes(id)
                        );
                        return (
                          <button
                            key={kit.id}
                            type="button"
                            onClick={() => applyKit(kit.id, kit.addonIds)}
                            className={`flex cursor-pointer flex-col justify-between rounded-xl border p-2.5 text-left transition ${
                              isActive
                                ? "border-teal-700 bg-white ring-2 ring-teal-700/20 shadow-sm"
                                : "border-slate-200 bg-white/90 hover:border-teal-400"
                            }`}
                          >
                            <div className="flex items-start justify-between gap-1.5">
                              <span className="text-xs font-extrabold text-slate-950">
                                {kit.title}
                              </span>
                              <span className="shrink-0 text-xs font-black text-teal-800">
                                +{formatUSD(kitPrice, lang)}
                              </span>
                            </div>
                            <span className="mt-1 text-[11px] text-slate-600">
                              {kit.sub}
                            </span>
                            {isActive && (
                              <span className="mt-1.5 inline-block w-fit rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-900">
                                ✓ {bp.activeLabel}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })()}

              <div className="rounded-2xl border border-slate-200 bg-slate-50/70">
                <button
                  type="button"
                  aria-expanded={showAccessories}
                  onClick={() => setShowAccessories((prev) => !prev)}
                  className="flex min-h-[48px] w-full cursor-pointer items-center justify-between gap-2 px-4 py-3 text-left text-xs font-extrabold text-slate-900 sm:text-sm"
                >
                  <span className="inline-flex items-center gap-2">
                    <Package className="h-4 w-4 shrink-0 text-teal-700" />
                    <span>{f.accessoriesToggle}</span>
                    {selectedAccessoryItems.length > 0 && (
                      <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-900">
                        {selectedAccessoryItems.length} {f.accessoriesAddedSuffix}
                      </span>
                    )}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-slate-500 transition-transform ${
                      showAccessories ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {showAccessories && (
                  <div className="border-t border-slate-200 p-4">
                    <p className="mb-2.5 text-xs text-slate-500">
                      {accCopy.wizardHint}
                    </p>
                    <div className="grid gap-2.5 sm:grid-cols-2">
                      {compatibleAccessories.map((accItem) => {
                        const checked = selectedAddons.includes(accItem.id);
                        return (
                          <label
                            key={accItem.id}
                            className={`flex cursor-pointer items-start gap-2.5 rounded-2xl border bg-white p-3 text-left transition ${
                              checked
                                ? "border-teal-700 bg-teal-50/70 ring-2 ring-teal-700/20"
                                : "border-slate-200 hover:border-slate-300"
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleAddon(accItem.id)}
                              className="mt-0.5 h-4 w-4 shrink-0 accent-teal-700"
                            />
                            <div className="min-w-0 flex-1">
                              <div className="flex items-start justify-between gap-2">
                                <span className="text-xs font-extrabold text-slate-950">
                                  {accItem.name[lang]}
                                </span>
                                <span className="shrink-0 text-xs font-black text-teal-800">
                                  +{formatUSD(accItem.priceUsd, lang)}
                                </span>
                              </div>
                              <p className="mt-0.5 text-[11px] text-slate-600">
                                {accItem.spec[lang]}
                              </p>
                            </div>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={goToStep2}
                className="min-h-[52px] w-full cursor-pointer rounded-2xl bg-emerald-600 px-5 py-3.5 text-sm font-black text-white shadow-lg transition hover:bg-emerald-700 sm:text-base"
              >
                {f.continueStep2} ({formatUSD(totalUsd, lang)}) →
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              {/* Compact Order Recap Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs">
                <div className="min-w-0">
                  <p className="font-extrabold text-slate-950">
                    {localizedSelected.name} •{" "}
                    {boardWidth === "wide" ? "30 cm" : "26 cm"} •{" "}
                    {getLocalizedFinish(finish, lang)}
                  </p>
                  <p className="mt-0.5 text-slate-600">
                    {effectiveShipping === "express"
                      ? ow.shippingExpress
                      : ow.shippingDirect}
                    {selectedAccessoryItems.length > 0
                      ? ` + ${selectedAccessoryItems.map((a) => a.name[lang]).join(", ")}`
                      : ""}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-base font-black text-teal-800">
                    {formatUSD(totalUsd, lang)}
                  </span>
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="cursor-pointer rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-bold text-slate-700 hover:bg-slate-100"
                  >
                    {f.editConfigBtn}
                  </button>
                </div>
              </div>

              {/* Optional Sign-In Autofill Strip (Non-Blocking!) */}
              {!authLoading && user && (
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-emerald-200 bg-emerald-50/70 px-4 py-2.5 text-xs text-emerald-950">
                  <span className="inline-flex items-center gap-1.5 font-semibold">
                    <UserCheck className="h-4 w-4 shrink-0 text-emerald-700" />
                    <span>
                      {authCopy.signedInAs}: <strong>{user.email}</strong> (
                      {f.autofilledBadge})
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={() => void logout()}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-emerald-300 bg-white px-2.5 py-1 text-[11px] font-bold text-emerald-900 hover:bg-emerald-100"
                  >
                    <LogOut className="h-3 w-3" />
                    <span>{authCopy.signOut}</span>
                  </button>
                </div>
              )}

              {!authLoading && !user && (
                <div className="rounded-2xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-semibold text-slate-700">
                      {f.guestBadge}
                    </span>
                    <button
                      type="button"
                      onClick={() => setShowSignIn((prev) => !prev)}
                      className="cursor-pointer font-extrabold text-teal-700 underline-offset-2 hover:underline"
                    >
                      {showSignIn ? f.hideSignInToggle : f.signInToggle}
                    </button>
                  </div>
                  {showSignIn && (
                    <div className="mt-3">
                      <AuthCard
                        lang={lang}
                        context="order"
                        returnTo={`${getLocalizedHref("/order/", lang)}?product=${encodeURIComponent(productSlug)}&width=${boardWidth}&shipping=${effectiveShipping}&stand=${includeStand ? "1" : "0"}&step=2`}
                        googleOAuthEnabled={googleOAuthEnabled}
                        onAuthenticated={(authedUser) => {
                          setUser(authedUser);
                          setShowSignIn(false);
                        }}
                      />
                    </div>
                  )}
                </div>
              )}

              {/* Direct Guest-Enabled Checkout Form */}
              <form
                id="evminov-order-submit-form"
                onSubmit={handleSubmit}
                className="relative space-y-4"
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
                <div className="grid gap-3.5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="order-name"
                      className="block text-xs font-bold text-slate-700"
                    >
                      {t.nameLabel} *
                    </label>
                    <input
                      id="order-name"
                      type="text"
                      required
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="order-email"
                      className="block text-xs font-bold text-slate-700"
                    >
                      {t.emailLabel} *
                    </label>
                    <input
                      id="order-email"
                      type="email"
                      required
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                    />
                  </div>
                </div>

                <div className="grid gap-3.5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="order-phone"
                      className="block text-xs font-bold text-slate-700"
                    >
                      {t.phoneLabel}
                    </label>
                    <input
                      id="order-phone"
                      type="tel"
                      autoComplete="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={ow.phonePlaceholder}
                      className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  {renderDestinationSelector("order-dest-step2", t.stateLabel)}
                </div>

                {renderZoneNote()}

                <div>
                  <label
                    htmlFor="order-address"
                    className="block text-xs font-bold text-slate-700"
                  >
                    {t.addressLabel}
                  </label>
                  <input
                    id="order-address"
                    type="text"
                    autoComplete="street-address"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                  />
                </div>

                {/* Native UA Delivery & Payment Method */}
                {IS_UKRAINE && (
                  <div className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
                    <div>
                      <p className="text-xs font-extrabold text-slate-900">
                        {uaCopy.deliveryHeading}
                      </p>
                      <div className="mt-2 grid gap-2 sm:grid-cols-2">
                        {(
                          [
                            "np_branch",
                            "np_courier",
                            "pickup_kyiv",
                            "pickup_odesa",
                          ] as const
                        ).map((key) => (
                          <label
                            key={key}
                            className={`flex cursor-pointer items-start gap-2 rounded-xl border p-2.5 text-xs transition ${
                              uaDeliveryMethod === key
                                ? "border-teal-700 bg-teal-50/70 font-bold text-slate-950"
                                : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                            }`}
                          >
                            <input
                              type="radio"
                              name="uaDeliveryMethod"
                              checked={uaDeliveryMethod === key}
                              onChange={() => setUaDeliveryMethod(key)}
                              className="mt-0.5 accent-teal-700"
                            />
                            <span>{uaCopy.deliveryOptions[key]}</span>
                          </label>
                        ))}
                      </div>
                      {uaDeliveryMethod === "np_branch" && (
                        <div className="mt-2.5">
                          <label
                            htmlFor="order-ua-np-branch"
                            className="block text-[11px] font-bold text-slate-700"
                          >
                            {uaCopy.branchLabel}
                          </label>
                          <input
                            id="order-ua-np-branch"
                            type="text"
                            value={uaNpBranch}
                            onChange={(e) => setUaNpBranch(e.target.value)}
                            placeholder={uaCopy.branchPlaceholder}
                            className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                          />
                        </div>
                      )}
                    </div>

                    <div>
                      <p className="text-xs font-extrabold text-slate-900">
                        {uaCopy.paymentHeading}
                      </p>
                      <div className="mt-2 grid gap-2">
                        {(["cod", "iban_fop", "manager"] as const).map((key) => (
                          <label
                            key={key}
                            className={`flex cursor-pointer items-center gap-2 rounded-xl border p-2.5 text-xs transition ${
                              uaPaymentMethod === key
                                ? "border-teal-700 bg-teal-50/70 font-bold text-slate-950"
                                : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                            }`}
                          >
                            <input
                              type="radio"
                              name="uaPaymentMethod"
                              checked={uaPaymentMethod === key}
                              onChange={() => setUaPaymentMethod(key)}
                              className="accent-teal-700"
                            />
                            <span>{uaCopy.paymentOptions[key]}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Pre-checked HSA/FSA Itemized Receipt */}
                {!IS_UKRAINE && (
                  <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50/70 px-3.5 py-2.5">
                    <input
                      type="checkbox"
                      checked={includeHsaDoc}
                      onChange={(e) => {
                        const checked = e.target.checked;
                        setIncludeHsaDoc(checked);
                        setClarityTag("has_hsa_interest", checked);
                        sendGTMEvent("order_option_select", {
                          option_type: "hsa_receipt",
                          enabled: checked,
                          product_slug: selectedProduct.slug,
                          locale: lang,
                        });
                      }}
                      className="h-4 w-4 shrink-0 accent-emerald-700"
                    />
                    <span className="text-xs font-semibold text-emerald-950">
                      {ow.hsaCheckbox}
                    </span>
                  </label>
                )}

                {/* Collapsible Delivery Notes & Voice Dictation */}
                <div>
                  <button
                    type="button"
                    aria-expanded={showNotes}
                    onClick={() => setShowNotes((prev) => !prev)}
                    className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold text-teal-800 hover:underline"
                  >
                    <span>{f.notesToggle}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform ${
                        showNotes ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {showNotes && (
                    <div className="mt-2">
                      <div className="flex items-center justify-between">
                        <label
                          htmlFor="order-notes"
                          className="block text-xs font-bold text-slate-700"
                        >
                          {t.notesLabel}
                        </label>
                        <button
                          type="button"
                          onClick={toggleVoice}
                          className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-bold ${
                            recording
                              ? "bg-red-600 text-white"
                              : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                          }`}
                        >
                          {recording ? (
                            <MicOff className="h-3.5 w-3.5" />
                          ) : (
                            <Mic className="h-3.5 w-3.5" />
                          )}
                          <span>
                            {recording ? t.voiceRecording : t.voiceDictate}
                          </span>
                        </button>
                      </div>
                      <textarea
                        id="order-notes"
                        rows={2}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                      />
                    </div>
                  )}
                </div>

                {/* Collapsible Promo / Referral Code */}
                <div>
                  <button
                    type="button"
                    aria-expanded={showPromo}
                    onClick={() => setShowPromo((prev) => !prev)}
                    className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold text-emerald-800 hover:underline"
                  >
                    <span>{promoCopy.toggle}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform ${
                        showPromo ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {showPromo && (
                    <div className="mt-2 space-y-2 rounded-xl border border-slate-200 bg-slate-50/70 p-3">
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={promoInput}
                          onChange={(e) => setPromoInput(e.target.value.toUpperCase())}
                          placeholder={promoCopy.placeholder}
                          className="min-w-0 flex-1 rounded-xl border border-slate-300 bg-white px-3 py-1.5 font-mono text-xs font-bold uppercase text-slate-900"
                        />
                        <button
                          type="button"
                          disabled={promoChecking}
                          onClick={() => void handleValidatePromo()}
                          className="cursor-pointer rounded-xl bg-[#0B1F3A] px-3.5 py-1.5 text-xs font-extrabold text-white hover:bg-teal-800 disabled:opacity-50"
                        >
                          {promoCopy.apply}
                        </button>
                      </div>
                      {appliedPromo && (
                        <div className="flex items-center justify-between text-xs font-bold text-emerald-800">
                          <span>
                            ✓ {appliedPromo.code} — {appliedPromo.label}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              setAppliedPromo(null);
                              setPromoInput("");
                            }}
                            className="cursor-pointer underline"
                          >
                            {promoCopy.remove}
                          </button>
                        </div>
                      )}
                      {promoError && (
                        <p className="text-xs font-semibold text-red-700">{promoError}</p>
                      )}
                    </div>
                  )}
                </div>

                {/* Stripe Trust Notice */}
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 px-4 py-3 text-xs text-slate-800">
                  <p className="flex items-center gap-1.5 font-extrabold text-emerald-950">
                    <Lock className="h-3.5 w-3.5 shrink-0 text-emerald-700" />
                    <span>{trustCopy.title}</span>
                  </p>
                  <p className="mt-1 text-[11px] leading-relaxed text-slate-700">
                    {trustCopy.subtitle}
                  </p>
                </div>

                {errorMsg && (
                  <p className="rounded-xl bg-red-50 px-3.5 py-2 text-xs font-semibold text-red-700">
                    {errorMsg}
                  </p>
                )}

                <TurnstileWidget
                  action="order_reservation"
                  onToken={setTurnstileToken}
                  resetKey={turnstileResetKey}
                />

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="min-h-[50px] cursor-pointer rounded-xl border border-slate-300 px-5 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50"
                  >
                    ← {t.prevStep}
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="min-h-[50px] flex-1 cursor-pointer rounded-2xl bg-emerald-600 px-5 py-3.5 text-sm font-black text-white shadow-lg transition hover:bg-emerald-700 disabled:opacity-50 sm:text-base"
                  >
                    {submitting
                      ? t.submitting
                      : `${IS_ONLINE_PAYMENT_LIVE || IS_UKRAINE ? f.payNowBtn : DIRECT_CONFIRM_CTA[lang]} • ${formatUSD(totalUsd, lang)}`}
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>

        {/* Sticky Desktop Live Summary Sidebar */}
        <aside className="rounded-3xl bg-slate-950 p-6 text-white lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
          <h2 className="font-display text-lg font-extrabold">{t.summaryTitle}</h2>
          <div className="mt-4 space-y-3 border-b border-white/10 pb-4 text-sm">
            <div className="flex justify-between gap-2">
              <span className="text-slate-300">{localizedSelected.name}</span>
              <span className="font-bold">{formatUSD(boardPrice, lang)}</span>
            </div>
            <p className="text-xs text-slate-400">
              {boardWidth === "wide" ? cfg.wideWidth : cfg.standardWidth} •{" "}
              {ow.finishLabel}: {getLocalizedFinish(finish, lang)}
            </p>
            {selectedAccessoryItems.map((accItem) => (
              <div key={accItem.id} className="flex justify-between gap-2 text-xs">
                <span className="text-slate-300">{accItem.name[lang]}</span>
                <span className="shrink-0 font-bold">
                  +{formatUSD(accItem.priceUsd, lang)}
                </span>
              </div>
            ))}
            {longHaulSurcharge > 0 && (
              <div className="flex justify-between gap-2 text-xs text-amber-300">
                <span>{intl.surchargeLine}</span>
                <span className="shrink-0 font-bold">
                  +{formatUSD(longHaulSurcharge, lang)}
                </span>
              </div>
            )}
            {promoDiscount > 0 && appliedPromo && (
              <div className="flex justify-between gap-2 text-xs text-emerald-400">
                <span>
                  {promoCopy.discountLine} ({appliedPromo.code})
                </span>
                <span className="shrink-0 font-bold">
                  -{formatUSD(promoDiscount, lang)}
                </span>
              </div>
            )}
          </div>

          <div className="mt-4 space-y-2">
            <div className="flex items-baseline justify-between">
              <span className="text-sm text-slate-300">{t.totalLabel}</span>
              <span className="text-2xl font-black text-white">
                {formatUSD(totalUsd, lang)}
              </span>
            </div>
            {!IS_UKRAINE && !IS_EUROPE && (
              <>
                <div className="flex items-baseline justify-between text-xs text-emerald-400">
                  <span>{ow.estimatedHsaLabel}</span>
                  <span className="font-bold">~{formatUSD(estimatedHsaNet, lang)}</span>
                </div>
                <p className="text-[11px] text-slate-400">
                  {IS_ONLINE_PAYMENT_LIVE
                    ? `${ow.klarnaInstallments.replace(/:+$/, "")}: ${formatKlarnaBiWeekly(totalUsd, lang)}`
                    : DIRECT_SIDEBAR_NOTE[lang]}
                </p>
              </>
            )}
          </div>

          <ul className="mt-6 space-y-2 border-t border-white/10 pt-5 text-xs text-slate-300">
            <li className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-emerald-400" />
              <span>{ow.trialWarrantyLine}</span>
            </li>
            <li className="flex items-center gap-2">
              <Truck className="h-4 w-4 text-emerald-400" />
              <span>{ow.trackingLine}</span>
            </li>
            <li className="flex items-start gap-2 text-[11px] text-emerald-300">
              <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              <span>{trustCopy.title}</span>
            </li>
          </ul>

          <div className="mt-5 space-y-2.5 border-t border-white/10 pt-4 text-xs text-slate-300">
            <button
              type="button"
              onClick={() => {
                if (step === 1) {
                  goToStep2();
                  return;
                }
                if (!name.trim() || !email.trim()) {
                  setErrorMsg(ow.validationNameEmail);
                  sendGTMEvent("order_validation_error", {
                    step: 2,
                    missing_name: !name.trim(),
                    missing_email: !email.trim(),
                    locale: lang,
                  });
                  document
                    .getElementById("order-form")
                    ?.scrollIntoView({ behavior: "smooth", block: "start" });
                  window.setTimeout(() => {
                    const targetId = !name.trim() ? "order-name" : "order-email";
                    document.getElementById(targetId)?.focus();
                  }, 150);
                  return;
                }
                if (!submitting) {
                  const formEl = document.getElementById(
                    "evminov-order-submit-form"
                  ) as HTMLFormElement | null;
                  formEl?.requestSubmit();
                }
              }}
              className="inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-500 px-3.5 py-2.5 text-xs font-black text-slate-950 shadow-sm transition hover:bg-emerald-400"
            >
              <span>
                {step === 2
                  ? submitting
                    ? t.submitting
                    : f.payNowBtn
                  : f.continueStep2}
              </span>
            </button>
            <div className={`grid gap-2 ${SITE_CONFIG.viberHref ? "grid-cols-3" : "grid-cols-2"}`}>
              <a
                href={SITE_CONFIG.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                data-track-location="order_summary"
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[#16A34A] px-2.5 py-2.5 text-xs font-extrabold text-white shadow-sm transition hover:bg-emerald-500"
              >
                <MessageCircle className="h-4 w-4 shrink-0" />
                <span>WhatsApp</span>
              </a>
              <a
                href={SITE_CONFIG.telegramHref}
                target="_blank"
                rel="noopener noreferrer"
                data-track-location="order_summary_telegram"
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[#229ED9] px-2.5 py-2.5 text-xs font-extrabold text-white shadow-sm transition hover:bg-[#1b8cc2]"
              >
                <TelegramIcon className="h-4 w-4 shrink-0" />
                <span>Telegram</span>
              </a>
              {SITE_CONFIG.viberHref && (
                <a
                  href={SITE_CONFIG.viberHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track-location="order_summary_viber"
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[#7360F2] px-2.5 py-2.5 text-xs font-extrabold text-white shadow-sm transition hover:bg-[#5f4be3]"
                >
                  <ViberIcon className="h-4 w-4 shrink-0" />
                  <span>Viber</span>
                </a>
              )}
            </div>
            <a
              href={`mailto:${SITE_CONFIG.ordersEmail}`}
              className="block font-semibold text-emerald-300 hover:text-emerald-200"
            >
              {SITE_CONFIG.ordersEmail}
            </a>
            <a
              href={`mailto:${SITE_CONFIG.supportEmail}`}
              className="block text-slate-300 hover:text-white"
            >
              {SITE_CONFIG.supportEmail}
            </a>
          </div>
        </aside>
      </div>

      <div className="mt-10">
        <FactoryPassportAuthenticityCard lang={lang} />
      </div>
    </>
  );
}
