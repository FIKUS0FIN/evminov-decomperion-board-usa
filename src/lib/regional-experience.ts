import type { Locale } from "@/i18n/types";
import type { EuWave1Locale, SiteRegion } from "@/lib/region-config";

export type VisualRegion = "US" | "CA" | "EU" | "IL" | "UA";
export type FullExperienceLocale = Locale | EuWave1Locale;

export const ALL_EXPERIENCE_LOCALES: readonly FullExperienceLocale[] = [
  "en",
  "es",
  "fr",
  "de",
  "pl",
  "nl",
  "uk",
  "ru",
  "it",
  "cs",
  "sk",
  "ro",
  "pt",
  "sv",
  "hu",
  "he",
] as const;

export interface BoardFootprintMetrics {
  angleDeg: number;
  floorCm: number;
  wallHeightCm: number;
  floorFeetInches: string;
  wallFeetInches: string;
  storedFootprintSqM: number;
  storedFootprintSqFt: number;
}

export interface RegionalHubStatus {
  region: VisualRegion;
  isOnline: boolean;
  localTime24: string;
  timezoneLabel: string;
  hubCity: string;
}

/**
 * Resolves the active visual motif region. In Europe, Hebrew (`he`) renders
 * the Tel Aviv Mediterranean RTL variant (`IL`).
 */
export function resolveVisualRegion(
  siteRegion: SiteRegion,
  lang?: string
): VisualRegion {
  if (siteRegion === "EU" && lang === "he") {
    return "IL";
  }
  return siteRegion;
}

function formatCmToFeetInches(cm: number): string {
  const totalInches = Math.round(cm / 2.54);
  const feet = Math.floor(totalInches / 12);
  const inches = totalInches % 12;
  return `${feet}'${inches}"`;
}

/**
 * Calculates floor span and wall hook height for a board inclined at `angleDeg`
 * relative to the floor. Clamps angle to safe home-traction limits [12°, 35°].
 */
export function calculateBoardFootprint(
  angleDeg: number,
  boardLengthCm = 240
): BoardFootprintMetrics {
  const clampedAngle = Math.min(35, Math.max(12, Math.round(angleDeg)));
  const safeLength = Math.min(260, Math.max(200, boardLengthCm));
  const radians = (clampedAngle * Math.PI) / 180;

  const floorCm = Math.round(safeLength * Math.cos(radians));
  const wallHeightCm = Math.round(safeLength * Math.sin(radians));

  return {
    angleDeg: clampedAngle,
    floorCm,
    wallHeightCm,
    floorFeetInches: formatCmToFeetInches(floorCm),
    wallFeetInches: formatCmToFeetInches(wallHeightCm),
    storedFootprintSqM: 0.45,
    storedFootprintSqFt: 4.8,
  };
}

const HUB_META: Record<
  VisualRegion,
  { timeZone: string; timezoneLabel: string; hubCity: string }
> = {
  US: {
    timeZone: "America/Los_Angeles",
    timezoneLabel: "PT",
    hubCity: "Glendale, CA",
  },
  CA: {
    timeZone: "America/Toronto",
    timezoneLabel: "ET",
    hubCity: "Toronto / Montreal",
  },
  EU: {
    timeZone: "Europe/Berlin",
    timezoneLabel: "CET",
    hubCity: "EU Direct Hub",
  },
  IL: {
    timeZone: "Asia/Jerusalem",
    timezoneLabel: "IST",
    hubCity: "Tel Aviv / Israel",
  },
  UA: {
    timeZone: "Europe/Kyiv",
    timezoneLabel: "EET",
    hubCity: "Київ • Центр Євмінова",
  },
};

/**
 * Computes regional team online status (Mon–Sat, 09:00–19:00 local hub time).
 * Safe against environments lacking full ICU timezone data.
 */
export function getRegionalHubStatus(
  region: VisualRegion,
  now: Date = new Date()
): RegionalHubStatus {
  const meta = HUB_META[region];
  try {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: meta.timeZone,
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).formatToParts(now);

    const weekday = parts.find((p) => p.type === "weekday")?.value ?? "Mon";
    const rawHour = Number(parts.find((p) => p.type === "hour")?.value ?? "12");
    const hour = rawHour === 24 ? 0 : rawHour;
    const minute = parts.find((p) => p.type === "minute")?.value ?? "00";
    const isOnline = weekday !== "Sun" && hour >= 9 && hour < 19;

    return {
      region,
      isOnline,
      localTime24: `${String(hour).padStart(2, "0")}:${minute}`,
      timezoneLabel: meta.timezoneLabel,
      hubCity: meta.hubCity,
    };
  } catch {
    return {
      region,
      isOnline: true,
      localTime24: "12:00",
      timezoneLabel: meta.timezoneLabel,
      hubCity: meta.hubCity,
    };
  }
}
