"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { LOCALE_META, Locale } from "@/i18n/types";
import {
  ACTIVE_LOCALES,
  EU_WAVE1_LOCALES,
  type EuWave1Locale,
  IS_CANADA,
  IS_EUROPE,
} from "@/lib/region-config";
import { getLocalizedHref, getRegionalHreflang } from "@/lib/url";

export interface LanguageOption {
  code: string;
  flag: string;
  shortLabel: string;
  nativeName: string;
  regionNote: string;
  href: string;
  hreflang: string;
}

function getLocaleFlag(code: string): string {
  switch (code) {
    case "en":
      return IS_CANADA ? "🇨🇦" : IS_EUROPE ? "🇬🇧" : "🇺🇸";
    case "es":
      return "🇪🇸";
    case "fr":
      return IS_CANADA ? "🇨🇦" : "🇫🇷";
    case "de":
      return "🇩🇪";
    case "pl":
      return "🇵🇱";
    case "nl":
      return "🇳🇱";
    case "uk":
      return "🇺🇦";
    case "ru":
      return "🌐";
    case "it":
      return "🇮🇹";
    case "cs":
      return "🇨🇿";
    case "sk":
      return "🇸🇰";
    case "ro":
      return "🇷🇴";
    case "pt":
      return "🇵🇹";
    case "sv":
      return "🇸🇪";
    case "hu":
      return "🇭🇺";
    case "he":
      return "🇮🇱";
    default:
      return "🌐";
  }
}

export const EU_WAVE1_LANGUAGE_META: Record<
  EuWave1Locale,
  { shortLabel: string; nativeName: string; hreflang: string; regionNote: string }
> = {
  it: {
    shortLabel: "IT",
    nativeName: "Italiano",
    hreflang: "it-IT",
    regionNote: "Italia & UE",
  },
  cs: {
    shortLabel: "CS",
    nativeName: "Čeština",
    hreflang: "cs-CZ",
    regionNote: "Česko & EU",
  },
  sk: {
    shortLabel: "SK",
    nativeName: "Slovenčina",
    hreflang: "sk-SK",
    regionNote: "Slovensko & EÚ",
  },
  ro: {
    shortLabel: "RO",
    nativeName: "Română",
    hreflang: "ro-RO",
    regionNote: "România & UE",
  },
  pt: {
    shortLabel: "PT",
    nativeName: "Português",
    hreflang: "pt-PT",
    regionNote: "Portugal & UE",
  },
  sv: {
    shortLabel: "SV",
    nativeName: "Svenska",
    hreflang: "sv-SE",
    regionNote: "Sverige & EU",
  },
  hu: {
    shortLabel: "HU",
    nativeName: "Magyar",
    hreflang: "hu-HU",
    regionNote: "Magyarország & EU",
  },
  he: {
    shortLabel: "HE",
    nativeName: "עברית",
    hreflang: "he-IL",
    regionNote: "ישראל (משלוח אווירי)",
  },
};

export function LanguageSwitcherDropdown({
  lang,
  activeWave1Locale,
  switchBasePath,
  variant,
  ariaLabel,
  languageLabel,
  moreLanguagesLabel,
  onSelect,
}: {
  lang: Locale;
  activeWave1Locale?: EuWave1Locale;
  switchBasePath: string;
  variant: "topbar" | "drawer";
  ariaLabel: string;
  languageLabel: string;
  moreLanguagesLabel: string;
  onSelect?: () => void;
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;

    const handleKey = (ev: KeyboardEvent) => {
      if (ev.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKey);

    if (variant !== "topbar") {
      return () => {
        document.removeEventListener("keydown", handleKey);
      };
    }

    const handleOutside = (ev: MouseEvent | TouchEvent) => {
      if (containerRef.current && !containerRef.current.contains(ev.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("touchstart", handleOutside, { passive: true });
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("touchstart", handleOutside);
    };
  }, [open, variant]);

  const primaryOptions: LanguageOption[] = ACTIVE_LOCALES.map((loc) => {
    const meta = LOCALE_META[loc];
    return {
      code: loc,
      flag: getLocaleFlag(loc),
      shortLabel: meta.shortLabel,
      nativeName: meta.nativeName,
      regionNote: meta.regionNote,
      href: getLocalizedHref(switchBasePath, loc),
      hreflang: getRegionalHreflang(loc),
    };
  });

  const secondaryOptions: LanguageOption[] =
    IS_EUROPE || activeWave1Locale
      ? EU_WAVE1_LOCALES.map((wLoc) => {
          const meta = EU_WAVE1_LANGUAGE_META[wLoc];
          return {
            code: wLoc,
            flag: getLocaleFlag(wLoc),
            shortLabel: meta.shortLabel,
            nativeName: meta.nativeName,
            regionNote: meta.regionNote,
            href: `/${wLoc}/`,
            hreflang: meta.hreflang,
          };
        })
      : [];

  const totalCount = primaryOptions.length + secondaryOptions.length;
  const isWideGrid = secondaryOptions.length > 0 || primaryOptions.length > 5;
  const activeCode = activeWave1Locale ?? lang;
  const activeOption =
    [...primaryOptions, ...secondaryOptions].find((opt) => opt.code === activeCode) ??
    primaryOptions[0];

  const trackLocation =
    variant === "drawer" ? "mobile_drawer_lang" : "header_lang";

  const renderOption = (opt: LanguageOption) => {
    const isActive = opt.code === activeCode;
    return (
      <a
        key={opt.code}
        href={opt.href}
        hrefLang={opt.hreflang}
        aria-current={isActive ? "true" : undefined}
        data-track-event="language_switch"
        data-track-locale={opt.code}
        data-track-location={trackLocation}
        onClick={() => {
          setOpen(false);
          onSelect?.();
        }}
        className={`group flex min-h-[44px] items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-start transition ${
          isActive
            ? "bg-emerald-50/90 text-emerald-950 ring-1 ring-emerald-500/50 shadow-2xs"
            : "text-slate-800 hover:bg-slate-50 active:bg-slate-100"
        }`}
      >
        <div className="flex min-w-0 flex-1 items-center gap-2.5">
          <span
            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-sm leading-none ${
              isActive
                ? "bg-white ring-1 ring-emerald-200"
                : "bg-slate-100 group-hover:bg-white"
            }`}
            aria-hidden="true"
          >
            {opt.flag}
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <span className="truncate text-xs font-extrabold">{opt.nativeName}</span>
              <span
                className={`inline-flex shrink-0 items-center justify-center rounded px-1 py-0.5 font-mono text-[9px] font-black uppercase tracking-tight ${
                  isActive
                    ? "bg-emerald-600 text-white"
                    : "bg-slate-200/80 text-slate-700"
                }`}
              >
                {opt.shortLabel}
              </span>
            </div>
            <p className="mt-0.5 truncate text-[10px] font-medium text-slate-500">
              {opt.regionNote}
            </p>
          </div>
        </div>
        {isActive && (
          <Check
            className="h-4 w-4 shrink-0 text-emerald-600"
            aria-hidden="true"
          />
        )}
      </a>
    );
  };

  if (variant === "drawer") {
    return (
      <div
        ref={containerRef}
        className="rounded-2xl border border-slate-200 bg-slate-50/75 p-1.5"
      >
        <button
          ref={triggerRef}
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-controls={panelId}
          aria-label={ariaLabel}
          className="flex min-h-[48px] w-full items-center justify-between gap-3 rounded-xl bg-white px-3 py-2 text-start shadow-2xs transition hover:bg-slate-50 active:scale-[0.99]"
        >
          <span className="flex min-w-0 items-center gap-2.5">
            <span
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-base leading-none"
              aria-hidden="true"
            >
              {activeOption.flag}
            </span>
            <span className="min-w-0">
              <span className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
                <span>{languageLabel}</span>
                <span className="rounded bg-slate-100 px-1 py-0.5 font-mono text-[9px] font-bold text-slate-600">
                  {totalCount}
                </span>
              </span>
              <span className="mt-0.5 flex items-center gap-1.5 text-xs font-black text-slate-950">
                <span className="truncate">{activeOption.nativeName}</span>
                <span className="rounded bg-slate-900 px-1.5 py-0.5 font-mono text-[10px] font-bold text-emerald-300">
                  {activeOption.shortLabel}
                </span>
              </span>
            </span>
          </span>
          <ChevronDown
            className={`h-4 w-4 shrink-0 text-slate-500 transition-transform duration-200 ${
              open ? "rotate-180 text-teal-700" : ""
            }`}
            aria-hidden="true"
          />
        </button>

        <div
          id={panelId}
          aria-label={ariaLabel}
          hidden={!open}
          className={`mt-1.5 space-y-1 rounded-xl border border-slate-200/80 bg-white p-1.5${
            open ? "" : " hidden"
          }`}
        >
          <div className="space-y-1">{primaryOptions.map(renderOption)}</div>
          {secondaryOptions.length > 0 && (
            <div className="mt-1.5 border-t border-slate-100 pt-1.5">
              <p className="px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                {moreLanguagesLabel}
              </p>
              <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
                {secondaryOptions.map(renderOption)}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative shrink-0">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="true"
        aria-controls={panelId}
        aria-label={`${ariaLabel}: ${activeOption.nativeName}`}
        className="inline-flex min-h-[30px] sm:min-h-[28px] items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 text-[11px] font-bold text-white shadow-2xs transition hover:border-emerald-400/60 hover:bg-white/15 active:scale-[0.98]"
      >
        <span className="text-[13px] leading-none" aria-hidden="true">
          {activeOption.flag}
        </span>
        <span className="hidden sm:inline max-w-[104px] truncate font-bold tracking-tight text-white">
          {activeOption.nativeName}
        </span>
        <span className="rounded bg-white/15 px-1 py-0.5 font-mono text-[10px] font-black tracking-tight text-emerald-300">
          {activeOption.shortLabel}
        </span>
        <ChevronDown
          className={`h-3 w-3 shrink-0 text-slate-300 transition-transform duration-200 ${
            open ? "rotate-180 text-emerald-300" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      <div
        id={panelId}
        aria-label={ariaLabel}
        hidden={!open}
        className={`absolute end-0 top-full z-[70] mt-2 max-h-[min(76dvh,520px)] ${
          isWideGrid ? "w-[min(460px,calc(100vw-1.5rem))]" : "w-72"
        } max-w-[calc(100vw-1.5rem)] overflow-y-auto overscroll-contain rounded-2xl border border-slate-200/90 bg-white p-2 text-slate-900 shadow-2xl ring-1 ring-slate-950/10${
          open ? "" : " hidden"
        }`}
      >
        <div className="mb-2 flex items-center justify-between gap-2 border-b border-slate-100 px-2 pb-2 pt-0.5">
          <div className="flex min-w-0 items-center gap-1.5">
            <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
              {languageLabel}
            </span>
            <span className="rounded-full bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] font-bold text-slate-600">
              {totalCount}
            </span>
          </div>
          <span className="inline-flex max-w-[160px] items-center gap-1 truncate rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-800">
            <span aria-hidden="true">{activeOption.flag}</span>
            <span className="truncate">{activeOption.nativeName}</span>
          </span>
        </div>

        <div
          className={
            isWideGrid
              ? "grid grid-cols-1 gap-1 sm:grid-cols-2"
              : "space-y-1"
          }
        >
          {primaryOptions.map(renderOption)}
        </div>

        {secondaryOptions.length > 0 && (
          <div className="mt-2 border-t border-slate-100 pt-2">
            <p className="px-2 pb-1 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
              {moreLanguagesLabel}
            </p>
            <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
              {secondaryOptions.map(renderOption)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
