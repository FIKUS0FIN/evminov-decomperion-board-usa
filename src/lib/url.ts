import { DEFAULT_LOCALE, LOCALES, LOCALE_META, Locale } from "@/i18n/types";
import { SITE_CONFIG } from "@/lib/site-config";
import { CA_ORIGIN, REGION_CONFIG, US_ORIGIN } from "@/lib/region-config";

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
export function getLocalizedHref(path: string, lang: Locale): string {
  if (!path) return lang === DEFAULT_LOCALE ? "/" : `/${lang}/`;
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

  // Strip any existing locale prefix
  for (const loc of LOCALES) {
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
    lang === DEFAULT_LOCALE
      ? normalized
      : normalized === "/"
      ? `/${lang}/`
      : `/${lang}${normalized}`;

  return suffix ? `${localized}${suffix}` : localized;
}

/**
 * Full canonical URL with trailing slash.
 */
export function getCanonicalUrl(path: string, lang: Locale = DEFAULT_LOCALE): string {
  const href = getLocalizedHref(path, lang).split(/[?#]/)[0];
  return `${SITE_CONFIG.canonicalOrigin}${href}`;
}

export function getRegionalHreflang(
  lang: Locale,
  region: "US" | "CA" = REGION_CONFIG.region
): string {
  if (region === "CA") {
    return `${lang}-CA`;
  }
  if (lang === "de") return "de-DE";
  if (lang === "pl") return "pl-PL";
  if (lang === "nl") return "nl-NL";
  return `${lang}-US`;
}

export function getCrossRegionStoreUrl(
  pathname: string,
  lang: Locale,
  targetRegion: "US" | "CA"
): string {
  const localHref = getLocalizedHref(pathname || "/", lang).split(/[?#]/)[0];
  const isRegionalShippingDetail = /^\/(?:[a-z]{2}\/)?shipping\/[^/]+\/$/.test(localHref);
  const mappedHref = isRegionalShippingDetail
    ? getLocalizedHref("/shipping/", lang)
    : localHref;
  const targetOrigin = targetRegion === "CA" ? CA_ORIGIN : US_ORIGIN;
  return `${targetOrigin}${mappedHref}`;
}

/**
 * Generates Next.js `alternates.languages` map with full reciprocal cross-domain
 * US (evminovusa.com) + Canada (evminovcanada.com) hreflang parity across all locales.
 */
export function getHreflangAlternates(
  path: string,
  availableLocales: readonly Locale[] = LOCALES
): Record<string, string> {
  if (availableLocales.length === 1 && availableLocales[0] === DEFAULT_LOCALE) {
    const regionalUrl = getCanonicalUrl(path, DEFAULT_LOCALE);
    return {
      [REGION_CONFIG.defaultHreflang]: regionalUrl,
      "x-default": regionalUrl,
    };
  }

  const languages: Record<string, string> = {};
  const enHref = getLocalizedHref(path, "en").split(/[?#]/)[0];

  for (const loc of availableLocales) {
    const locHref = getLocalizedHref(path, loc).split(/[?#]/)[0];
    if (loc === "en") {
      languages["en-US"] = `${US_ORIGIN}${locHref}`;
      languages["en-CA"] = `${CA_ORIGIN}${locHref}`;
    } else if (loc === "es") {
      languages["es-US"] = `${US_ORIGIN}${locHref}`;
      languages["es-CA"] = `${CA_ORIGIN}${locHref}`;
    } else if (loc === "fr") {
      languages["fr-CA"] = `${CA_ORIGIN}${locHref}`;
      languages["fr-US"] = `${US_ORIGIN}${locHref}`;
    } else if (loc === "de") {
      languages["de-DE"] = `${US_ORIGIN}${locHref}`;
      languages["de-US"] = `${US_ORIGIN}${locHref}`;
      languages["de-CA"] = `${CA_ORIGIN}${locHref}`;
    } else if (loc === "pl") {
      languages["pl-PL"] = `${US_ORIGIN}${locHref}`;
      languages["pl-US"] = `${US_ORIGIN}${locHref}`;
      languages["pl-CA"] = `${CA_ORIGIN}${locHref}`;
    } else if (loc === "nl") {
      languages["nl-NL"] = `${US_ORIGIN}${locHref}`;
      languages["nl-BE"] = `${US_ORIGIN}${locHref}`;
      languages["nl-US"] = `${US_ORIGIN}${locHref}`;
      languages["nl-CA"] = `${CA_ORIGIN}${locHref}`;
    } else if (loc === "uk") {
      languages["uk-UA"] = `${US_ORIGIN}${locHref}`;
      languages["uk-US"] = `${US_ORIGIN}${locHref}`;
      languages["uk-CA"] = `${CA_ORIGIN}${locHref}`;
    } else if (loc === "ru") {
      languages["ru"] = `${US_ORIGIN}${locHref}`;
      languages["ru-US"] = `${US_ORIGIN}${locHref}`;
      languages["ru-CA"] = `${CA_ORIGIN}${locHref}`;
    }
  }
  languages["x-default"] = `${US_ORIGIN}${enHref}`;
  return languages;
}

/**
 * Builds a pre-filled 1-click Order / Reservation deep link (inspired by Smista's Step-3 wizard links).
 */
export function buildPrefilledOrderUrl(params: {
  lang?: Locale;
  product?: string;
  finish?: string;
  shipping?: "direct" | "express";
  stand?: boolean;
  angle?: number;
  state?: string;
  goal?: string;
  step?: number;
}): string {
  const lang = params.lang || DEFAULT_LOCALE;
  const search = new URLSearchParams();
  if (params.product) search.set("product", params.product);
  if (params.finish) search.set("finish", params.finish);
  if (params.shipping) search.set("shipping", params.shipping);
  if (params.stand) search.set("stand", "1");
  if (params.angle) search.set("angle", String(params.angle));
  if (params.state) search.set("state", params.state);
  if (params.goal) search.set("goal", params.goal);
  if (params.step) search.set("step", String(params.step));
  const qs = search.toString();
  const base = getLocalizedHref("/order/", lang);
  return qs ? `${base}?${qs}#order-form` : `${base}#order-form`;
}
