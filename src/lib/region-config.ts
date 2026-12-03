import type { Locale } from "@/i18n/types";

export type SiteRegion = "US" | "CA" | "EU" | "UA";

const rawRegion = process.env.NEXT_PUBLIC_SITE_REGION?.trim().toUpperCase();
export const SITE_REGION: SiteRegion =
  rawRegion === "CA"
    ? "CA"
    : rawRegion === "EU"
    ? "EU"
    : rawRegion === "UA"
    ? "UA"
    : "US";

export const IS_CANADA = SITE_REGION === "CA";
export const IS_EUROPE = SITE_REGION === "EU";
export const IS_UKRAINE = SITE_REGION === "UA";
export const IS_ONLINE_PAYMENT_LIVE = process.env.NEXT_PUBLIC_STRIPE_LIVE === "true";

export const DEFAULT_SITE_LOCALE: Locale = IS_UKRAINE ? "uk" : "en";

export const US_LOCALES: readonly Locale[] = [
  "en",
  "es",
  "fr",
  "uk",
  "ru",
] as const;

export const CA_LOCALES: readonly Locale[] = ["en", "fr", "uk", "ru"] as const;

export const EU_LOCALES: readonly Locale[] = [
  "en",
  "de",
  "pl",
  "nl",
  "fr",
  "es",
  "uk",
  "ru",
] as const;

export const UA_LOCALES: readonly Locale[] = ["uk", "ru"] as const;

export const EU_WAVE1_LOCALES = ["it", "cs", "sk", "ro", "pt", "sv", "hu", "he"] as const;
export type EuWave1Locale = (typeof EU_WAVE1_LOCALES)[number];
export function isEuWave1Locale(raw: string): raw is EuWave1Locale {
  return (EU_WAVE1_LOCALES as readonly string[]).includes(raw);
}

export const ACTIVE_LOCALES: readonly Locale[] = IS_EUROPE
  ? EU_LOCALES
  : IS_CANADA
  ? CA_LOCALES
  : IS_UKRAINE
  ? UA_LOCALES
  : US_LOCALES;

export const ACTIVE_NON_DEFAULT_LOCALES: readonly Locale[] = ACTIVE_LOCALES.filter(
  (l) => l !== DEFAULT_SITE_LOCALE
);

export function isUsLocale(lang: string): lang is "en" | "es" | "fr" | "uk" | "ru" {
  return (
    lang === "en" ||
    lang === "es" ||
    lang === "fr" ||
    lang === "uk" ||
    lang === "ru"
  );
}

export function isCanadaLocale(lang: string): lang is "en" | "fr" | "uk" | "ru" {
  return lang === "en" || lang === "fr" || lang === "uk" || lang === "ru";
}

export function isEuropeLocale(lang: string): lang is Locale {
  return (EU_LOCALES as readonly string[]).includes(lang);
}

export function isUkraineLocale(lang: string): lang is "uk" | "ru" {
  return lang === "uk" || lang === "ru";
}

export const US_ORIGIN = "https://evminovusa.com";
export const CA_ORIGIN = "https://evminovcanada.com";
export const EU_ORIGIN = "https://evminov.shop";
export const UA_ORIGIN = "https://evminovsboard.kyiv.ua";

export interface RegionConfig {
  region: SiteRegion;
  origin: string;
  hostname: string;
  shortName: string;
  legalName: string;
  currency: "USD" | "CAD" | "EUR" | "UAH";
  currencyLocale: string;
  countryCode: "US" | "CA" | "EU" | "UA";
  countryName: string;
  defaultHreflang: "en-US" | "en-CA" | "en-GB" | "uk-UA";
  supportEmail: string;
  ordersEmail: string;
  hsaFsaNote: string;
}

export const REGION_CONFIG: RegionConfig = IS_EUROPE
  ? {
      region: "EU",
      origin: EU_ORIGIN,
      hostname: "evminov.shop",
      shortName: "Evminov Europe",
      legalName: "Evminov Spine Systems Europe",
      currency: "EUR",
      currencyLocale: "en-IE",
      countryCode: "EU",
      countryName: "Europe",
      defaultHreflang: "en-GB",
      supportEmail: "support@evminov.shop",
      ordersEmail: "orders@evminov.shop",
      hsaFsaNote:
        "European Union orders ship directly from our Ukrainian workshop (1–2 weeks, €0 extra shipping) with 0% EU customs duty on HS 9506.91 under the EU–Ukraine Free Trade Agreement. Every order includes an itemized EUR invoice for private supplemental insurance or employer wellness budgets, backed by a 60-day home trial and 1-year warranty.",
    }
  : IS_UKRAINE
  ? {
      region: "UA",
      origin: UA_ORIGIN,
      hostname: "evminovsboard.kyiv.ua",
      shortName: "Evminov Україна",
      legalName: "Evminov Spine Systems Україна",
      currency: "UAH",
      currencyLocale: "uk-UA",
      countryCode: "UA",
      countryName: "Україна",
      defaultHreflang: "uk-UA",
      supportEmail: "support@evminovsboard.kyiv.ua",
      ordersEmail: "orders@evminovsboard.kyiv.ua",
      hsaFsaNote:
        "Офіційний цільний (від 9 550 ₴) та розбірний Профілактор Євмінова напряму з виробництва в Україні: доставка по всій Україні (3–5 робочих днів), самовивіз у Києві та Одесі, 60 днів домашнього тесту, офіційний техпаспорт із голограмою та гарантія 1 рік від виробника.",
    }
  : IS_CANADA
  ? {
      region: "CA",
      origin: CA_ORIGIN,
      hostname: "evminovcanada.com",
      shortName: "Evminov Canada",
      legalName: "Evminov Spine Systems Canada",
      currency: "CAD",
      currencyLocale: "en-CA",
      countryCode: "CA",
      countryName: "Canada",
      defaultHreflang: "en-CA",
      supportEmail: "support@evminovcanada.com",
      ordersEmail: "orders@evminovcanada.com",
      hsaFsaNote:
        "Many Canadian customers claim Evminov boards through Extended Health Benefits, a Health Spending Account (HSA), or the CRA Medical Expense Tax Credit with a doctor's prescription or note. We provide an itemized wellness equipment receipt immediately after purchase.",
    }
  : {
      region: "US",
      origin: US_ORIGIN,
      hostname: "evminovusa.com",
      shortName: "Evminov USA",
      legalName: "Evminov Spine Systems USA",
      currency: "USD",
      currencyLocale: "en-US",
      countryCode: "US",
      countryName: "United States",
      defaultHreflang: "en-US",
      supportEmail: "support@evminovusa.com",
      ordersEmail: "orders@evminovusa.com",
      hsaFsaNote:
        "Many US customers use pre-tax HSA/FSA funds with a Letter of Medical Necessity (LMN) from their healthcare provider. We provide an itemized wellness equipment receipt immediately after purchase.",
    };

/**
 * Exact approved retail CAD & EUR price mappings for Canadian & European stores.
 * Falls back to ~1.40x (CAD) or ~0.92x (EUR) rounded to nearest 5 for any custom amounts.
 */
const USD_TO_CAD_EXACT: Record<number, number> = {
  65: 90,
  455: 620,
  565: 770,
  480: 635,
  595: 777,
  495: 705,
  510: 735,
  630: 835,
  275: 395,
  35: 50,
  105: 150,
  155: 220,
  175: 250,
};

const USD_TO_EUR_EXACT: Record<number, number> = {
  65: 0,
  455: 240,
  565: 240,
  480: 240,
  595: 240,
  495: 250,
  510: 250,
  630: 250,
  275: 100,
  35: 17,
  105: 50,
  155: 80,
  175: 87,
};

const USD_TO_UAH_EXACT: Record<number, number> = {
  65: 0,
  455: 11750,
  480: 11750,
  495: 12200,
  510: 12200,
  275: 5000,
  35: 755,
  105: 2450,
  155: 3900,
  175: 4250,
};

export function toRegionalPrice(usdAmount: number): number {
  if (IS_UKRAINE) {
    if (USD_TO_UAH_EXACT[usdAmount] !== undefined) {
      return USD_TO_UAH_EXACT[usdAmount];
    }
    return Math.round((usdAmount * 22) / 50) * 50;
  }
  if (IS_EUROPE) {
    if (USD_TO_EUR_EXACT[usdAmount] !== undefined) {
      return USD_TO_EUR_EXACT[usdAmount];
    }
    return Math.round((usdAmount * 0.92) / 5) * 5;
  }
  if (!IS_CANADA) return usdAmount;
  if (USD_TO_CAD_EXACT[usdAmount] !== undefined) {
    return USD_TO_CAD_EXACT[usdAmount];
  }
  return Math.round((usdAmount * 1.4) / 5) * 5;
}
