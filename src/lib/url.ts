import { DEFAULT_LOCALE, LOCALES, Locale } from "@/i18n/types";
import { SITE_CONFIG } from "@/lib/site-config";
import {
  CA_ORIGIN,
  DEFAULT_SITE_LOCALE,
  EU_ORIGIN,
  isCanadaLocale,
  isUkraineLocale,
  isUsLocale,
  REGION_CONFIG,
  type SiteRegion,
  UA_ORIGIN,
  US_ORIGIN,
} from "@/lib/region-config";

const ALL_ROUTE_PREFIXES = [...LOCALES, "it", "cs", "sk", "ro", "pt", "sv", "hu", "he"] as const;

/**
 * Normalizes a route path so it always starts and ends with a trailing slash
 * (matching Next.js `trailingSlash: true` and zero-hop canonicalization).
 */
export function normalizePath(rawPath: string): string {
  if (!rawPath || rawPath === "/") return "/";
  const [pathPart, rest] = rawPath.split(/(?=[?#])/);
  const cleaned = `/${pathPart.replace(/^\/+|\/+$/g, "")}/`;
  return rest ? `${cleaned}${rest}` : cleaned;
}

/**
 * Builds a locale-aware internal href.
 * English (`en`) is served at root `/` (no `/en/` prefix).
 * Non-default locales are served at `/es/`, `/fr/`, `/uk/`, `/ru/`.
 */
export function getRegionLocalizedPath(
  path: string,
  lang: Locale,
  region: SiteRegion = REGION_CONFIG.region
): string {
  const regionDefault: Locale = region === "UA" ? "uk" : "en";
  if (!path) return lang === regionDefault ? "/" : `/${lang}/`;
  if (
    path.startsWith("http://") ||
    path.startsWith("https://") ||
    path.startsWith("tel:") ||
    path.startsWith("mailto:")
  ) {
    return path;
  }

  const [rawPathname, suffix = ""] = path.split(/(?=[?#])/);
  let basePathname = rawPathname || "/";

  for (const loc of ALL_ROUTE_PREFIXES) {
    if (basePathname === `/${loc}` || basePathname === `/${loc}/`) {
      basePathname = "/";
      break;
    }
    if (basePathname.startsWith(`/${loc}/`)) {
      basePathname = basePathname.slice(loc.length + 1);
      break;
    }
  }

  const normalized = normalizePath(basePathname);
  const localized =
    lang === regionDefault
      ? normalized
      : normalized === "/"
      ? `/${lang}/`
      : `/${lang}${normalized}`;

  return suffix ? `${localized}${suffix}` : localized;
}

export function getLocalizedHref(path: string, lang: Locale): string {
  return getRegionLocalizedPath(path, lang, REGION_CONFIG.region);
}

/**
 * Full canonical URL with trailing slash.
 */
export function getCanonicalUrl(
  path: string,
  lang: Locale = DEFAULT_SITE_LOCALE
): string {
  const href = getLocalizedHref(path, lang).split(/[?#]/)[0];
  return `${SITE_CONFIG.canonicalOrigin}${href}`;
}

export function getRegionalHreflang(
  lang: Locale,
  region: SiteRegion = REGION_CONFIG.region
): string {
  if (region === "UA") {
    return lang === "ru" ? "ru-UA" : "uk-UA";
  }
  if (region === "CA") {
    return isCanadaLocale(lang) ? `${lang}-CA` : "en-CA";
  }
  if (region === "EU") {
    if (lang === "en") return "en-GB";
    if (lang === "es") return "es-ES";
    if (lang === "fr") return "fr-FR";
    if (lang === "de") return "de-DE";
    if (lang === "pl") return "pl-PL";
    if (lang === "nl") return "nl-NL";
    if (lang === "uk") return "uk-PL";
    if (lang === "ru") return "ru";
    return "en-GB";
  }
  return isUsLocale(lang) ? `${lang}-US` : "en-US";
}

export function getCrossRegionStoreUrl(
  pathname: string,
  lang: Locale,
  targetRegion: SiteRegion
): string {
  let effectiveLang: Locale = lang;
  if (targetRegion === "CA" && !isCanadaLocale(lang)) {
    effectiveLang = "en";
  } else if (targetRegion === "US" && !isUsLocale(lang)) {
    effectiveLang = "en";
  } else if (targetRegion === "UA" && !isUkraineLocale(lang)) {
    effectiveLang = "uk";
  }
  const localHref = getRegionLocalizedPath(
    pathname || "/",
    effectiveLang,
    targetRegion
  ).split(/[?#]/)[0];
  const isRegionalShippingDetail = /^\/(?:[a-z]{2}\/)?shipping\/[^/]+\/$/.test(
    localHref
  );
  const isEuUaOnlyProduct =
    (targetRegion === "US" || targetRegion === "CA") &&
    /^\/(?:[a-z]{2}\/)?products\/(?:1-piece-solid-board|2-piece-full-board)\/$/.test(
      localHref
    );
  const mappedHref = isRegionalShippingDetail
    ? getRegionLocalizedPath("/shipping/", effectiveLang, targetRegion)
    : isEuUaOnlyProduct
    ? getRegionLocalizedPath("/products/", effectiveLang, targetRegion)
    : localHref;
  const targetOrigin =
    targetRegion === "UA"
      ? UA_ORIGIN
      : targetRegion === "EU"
      ? EU_ORIGIN
      : targetRegion === "CA"
      ? CA_ORIGIN
      : US_ORIGIN;
  return `${targetOrigin}${mappedHref}`;
}

/**
 * Generates Next.js `alternates.languages` map with full reciprocal 4-domain
 * US + Canada + Europe + Ukraine hreflang parity (25 tags on shared routes, 30 on homepages).
 */
export function getHreflangAlternates(
  path: string,
  availableLocales: readonly Locale[] = LOCALES
): Record<string, string> {
  if (availableLocales.length === 1) {
    const regionalUrl = getCanonicalUrl(path, availableLocales[0]);
    return {
      [REGION_CONFIG.defaultHreflang]: regionalUrl,
      "x-default": regionalUrl,
    };
  }

  const languages: Record<string, string> = {};
  const enHref = getRegionLocalizedPath(path, "en", "US").split(/[?#]/)[0];

  if (/^\/products\/(?:1-piece-solid-board|2-piece-full-board)\/$/.test(enHref)) {
    const slugMatch = enHref.match(/^\/products\/([^/]+)\/$/);
    const slug = slugMatch?.[1] || "1-piece-solid-board";
    const uaUkHref = getRegionLocalizedPath(path, "uk", "UA").split(/[?#]/)[0];
    const uaRuHref = getRegionLocalizedPath(path, "ru", "UA").split(/[?#]/)[0];
    return {
      "en-GB": `${EU_ORIGIN}/products/${slug}/`,
      "en-IE": `${EU_ORIGIN}/products/${slug}/`,
      "es-ES": `${EU_ORIGIN}/es/products/${slug}/`,
      "fr-FR": `${EU_ORIGIN}/fr/products/${slug}/`,
      "fr-BE": `${EU_ORIGIN}/fr/products/${slug}/`,
      "de-DE": `${EU_ORIGIN}/de/products/${slug}/`,
      "de-AT": `${EU_ORIGIN}/de/products/${slug}/`,
      "de-CH": `${EU_ORIGIN}/de/products/${slug}/`,
      "pl-PL": `${EU_ORIGIN}/pl/products/${slug}/`,
      "nl-NL": `${EU_ORIGIN}/nl/products/${slug}/`,
      "nl-BE": `${EU_ORIGIN}/nl/products/${slug}/`,
      "uk-UA": `${UA_ORIGIN}${uaUkHref}`,
      "uk-PL": `${EU_ORIGIN}/uk/products/${slug}/`,
      "ru-UA": `${UA_ORIGIN}${uaRuHref}`,
      ru: `${EU_ORIGIN}/ru/products/${slug}/`,
      "x-default": `${EU_ORIGIN}/products/${slug}/`,
    };
  }

  for (const loc of availableLocales) {
    const locHref = getRegionLocalizedPath(path, loc, "US").split(/[?#]/)[0];
    if (loc === "en") {
      languages["en-US"] = `${US_ORIGIN}${locHref}`;
      languages["en-CA"] = `${CA_ORIGIN}${locHref}`;
      languages["en-GB"] = `${EU_ORIGIN}${locHref}`;
      languages["en-IE"] = `${EU_ORIGIN}${locHref}`;
    } else if (loc === "es") {
      languages["es-US"] = `${US_ORIGIN}${locHref}`;
      languages["es-ES"] = `${EU_ORIGIN}${locHref}`;
    } else if (loc === "fr") {
      languages["fr-CA"] = `${CA_ORIGIN}${locHref}`;
      languages["fr-US"] = `${US_ORIGIN}${locHref}`;
      languages["fr-FR"] = `${EU_ORIGIN}${locHref}`;
      languages["fr-BE"] = `${EU_ORIGIN}${locHref}`;
    } else if (loc === "de") {
      languages["de-DE"] = `${EU_ORIGIN}${locHref}`;
      languages["de-AT"] = `${EU_ORIGIN}${locHref}`;
      languages["de-CH"] = `${EU_ORIGIN}${locHref}`;
    } else if (loc === "pl") {
      languages["pl-PL"] = `${EU_ORIGIN}${locHref}`;
    } else if (loc === "nl") {
      languages["nl-NL"] = `${EU_ORIGIN}${locHref}`;
      languages["nl-BE"] = `${EU_ORIGIN}${locHref}`;
    } else if (loc === "uk") {
      const uaUkHref = getRegionLocalizedPath(path, "uk", "UA").split(/[?#]/)[0];
      languages["uk-UA"] = `${UA_ORIGIN}${uaUkHref}`;
      languages["uk-PL"] = `${EU_ORIGIN}${locHref}`;
      languages["uk-US"] = `${US_ORIGIN}${locHref}`;
      languages["uk-CA"] = `${CA_ORIGIN}${locHref}`;
    } else if (loc === "ru") {
      const uaRuHref = getRegionLocalizedPath(path, "ru", "UA").split(/[?#]/)[0];
      languages["ru-UA"] = `${UA_ORIGIN}${uaRuHref}`;
      languages["ru"] = `${EU_ORIGIN}${locHref}`;
      languages["ru-US"] = `${US_ORIGIN}${locHref}`;
      languages["ru-CA"] = `${CA_ORIGIN}${locHref}`;
    }
  }

  if (enHref === "/") {
    languages["it-IT"] = `${EU_ORIGIN}/it/`;
    languages["it-CH"] = `${EU_ORIGIN}/it/`;
    languages["cs-CZ"] = `${EU_ORIGIN}/cs/`;
    languages["sk-SK"] = `${EU_ORIGIN}/sk/`;
    languages["ro-RO"] = `${EU_ORIGIN}/ro/`;
    languages["pt-PT"] = `${EU_ORIGIN}/pt/`;
    languages["sv-SE"] = `${EU_ORIGIN}/sv/`;
    languages["hu-HU"] = `${EU_ORIGIN}/hu/`;
    languages["he-IL"] = `${EU_ORIGIN}/he/`;
  }

  languages["x-default"] = `${US_ORIGIN}${enHref}`;
  return languages;
}

export function buildPrefilledOrderUrl(params: {
  lang?: Locale;
  product?: string;
  finish?: string;
  width?: "standard" | "wide";
  shipping?: "direct" | "express";
  stand?: boolean;
  addon?: string;
  angle?: number;
  state?: string;
  goal?: string;
  step?: number;
}): string {
  const lang = params.lang || DEFAULT_SITE_LOCALE;
  const search = new URLSearchParams();
  if (params.product) search.set("product", params.product);
  if (params.finish) search.set("finish", params.finish);
  if (params.width) search.set("width", params.width);
  if (params.shipping) search.set("shipping", params.shipping);
  if (params.stand) search.set("stand", "1");
  if (params.addon) search.set("addon", params.addon);
  if (params.angle) search.set("angle", String(params.angle));
  if (params.state) search.set("state", params.state);
  if (params.goal) search.set("goal", params.goal);
  if (params.step) search.set("step", String(params.step));
  const qs = search.toString();
  const base = getLocalizedHref("/order/", lang);
  return qs ? `${base}?${qs}#order-form` : `${base}#order-form`;
}
