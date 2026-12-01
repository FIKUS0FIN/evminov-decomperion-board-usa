"use client";

import { useCallback, useEffect, useState } from "react";
import { X } from "lucide-react";
import { Locale } from "@/i18n/types";
import { getDictionary } from "@/i18n/dictionaries";
import {
  ConsentChoice,
  getStoredConsent,
  OPEN_COOKIE_SETTINGS_EVENT,
  updateConsent,
} from "@/lib/consent";

export const CONSENT_SHOW_DELAY_MS = 4500;
export const MOBILE_AUTO_DISMISS_MS = 6000;
export const SESSION_DISMISS_KEY = "evminov-cookie-banner-dismissed-v1";

function isDismissedThisSession(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.sessionStorage.getItem(SESSION_DISMISS_KEY) === "1";
  } catch {
    return false;
  }
}

function markDismissedThisSession(): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(SESSION_DISMISS_KEY, "1");
  } catch {
    // Ignore storage restrictions
  }
}

export function ConsentBanner({ lang }: { lang: Locale }) {
  const t = getDictionary(lang).consentUi;
  const [visible, setVisible] = useState(false);
  const [showCustom, setShowCustom] = useState(false);
  const [manualOpen, setManualOpen] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(true);
  const [marketingEnabled, setMarketingEnabled] = useState(false);

  const dismissForSession = useCallback(() => {
    markDismissedThisSession();
    setVisible(false);
    setShowCustom(false);
    setManualOpen(false);
  }, []);

  useEffect(() => {
    const stored = getStoredConsent();
    if (!stored && !isDismissedThisSession()) {
      const timer = window.setTimeout(() => setVisible(true), CONSENT_SHOW_DELAY_MS);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, []);

  useEffect(() => {
    const onOpen = () => {
      setManualOpen(true);
      setShowCustom(true);
      setVisible(true);
    };
    window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_COOKIE_SETTINGS_EVENT, onOpen);
  }, []);

  // Auto-hide compact banner on mobile after 6s unless user opened Customize/Settings
  useEffect(() => {
    if (!visible || manualOpen || showCustom) return undefined;
    if (window.innerWidth >= 768) return undefined;

    const timer = window.setTimeout(() => {
      dismissForSession();
    }, MOBILE_AUTO_DISMISS_MS);

    return () => window.clearTimeout(timer);
  }, [visible, manualOpen, showCustom, dismissForSession]);

  const choose = (choice: ConsentChoice) => {
    updateConsent(choice);
    markDismissedThisSession();
    setVisible(false);
    setShowCustom(false);
    setManualOpen(false);
  };

  const saveCustom = () => {
    if (analyticsEnabled && marketingEnabled) choose("all");
    else if (analyticsEnabled) choose("analytics");
    else if (marketingEnabled) choose("marketing");
    else choose("necessary");
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label={t.title}
      className="fixed bottom-[94px] left-2.5 right-2.5 z-[45] max-h-[68dvh] overflow-y-auto rounded-xl border border-slate-200/90 bg-white/95 px-3 py-2.5 shadow-xl backdrop-blur-md [contain:layout_style] sm:rounded-2xl sm:p-4 md:bottom-5 md:left-6 md:right-auto md:max-w-md"
    >
      <div className="flex items-start justify-between gap-2">
        <p className="text-xs font-bold leading-snug text-slate-900 sm:text-sm">
          {t.title}
        </p>
        <button
          type="button"
          onClick={dismissForSession}
          aria-label="Close"
          className="inline-flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-md text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>

      <p
        className={`mt-1 text-[11px] leading-snug text-slate-600 sm:mt-1.5 sm:text-xs ${
          showCustom ? "" : "line-clamp-1 sm:line-clamp-none"
        }`}
      >
        {t.body}
      </p>

      {showCustom && (
        <div className="mt-2.5 space-y-2 rounded-xl bg-slate-50 p-2.5 text-xs sm:mt-3 sm:p-3">
          <label className="flex min-h-[34px] items-center justify-between gap-2 text-slate-800">
            <span>{t.analyticsLabel}</span>
            <input
              type="checkbox"
              checked={analyticsEnabled}
              onChange={(e) => setAnalyticsEnabled(e.target.checked)}
              className="h-4 w-4 accent-teal-700"
            />
          </label>
          <label className="flex min-h-[34px] items-center justify-between gap-2 text-slate-800">
            <span>{t.marketingLabel}</span>
            <input
              type="checkbox"
              checked={marketingEnabled}
              onChange={(e) => setMarketingEnabled(e.target.checked)}
              className="h-4 w-4 accent-teal-700"
            />
          </label>
        </div>
      )}

      <div className="mt-2 flex flex-wrap items-center gap-1.5 sm:mt-3.5 sm:gap-2">
        <button
          type="button"
          onClick={() => choose("all")}
          className="min-h-[32px] cursor-pointer rounded-lg bg-teal-700 px-2.5 py-1 text-[11px] font-bold text-white transition-colors hover:bg-teal-800 sm:min-h-[40px] sm:px-3.5 sm:py-2 sm:text-xs"
        >
          {t.acceptAll}
        </button>
        <button
          type="button"
          onClick={() => choose("necessary")}
          className="min-h-[32px] cursor-pointer rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-800 transition-colors hover:bg-slate-50 sm:min-h-[40px] sm:px-3.5 sm:py-2 sm:text-xs"
        >
          {t.necessaryOnly}
        </button>
        {showCustom ? (
          <button
            type="button"
            onClick={saveCustom}
            className="min-h-[32px] cursor-pointer rounded-lg bg-slate-900 px-2.5 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-slate-800 sm:min-h-[40px] sm:px-3.5 sm:py-2 sm:text-xs"
          >
            {t.save}
          </button>
        ) : (
          <button
            type="button"
            onClick={() => {
              setManualOpen(true);
              setShowCustom(true);
            }}
            className="min-h-[32px] cursor-pointer px-2 py-1 text-[11px] font-medium text-slate-600 underline hover:text-slate-900 sm:min-h-[40px] sm:px-2.5 sm:text-xs"
          >
            {t.customize}
          </button>
        )}
      </div>
    </div>
  );
}
