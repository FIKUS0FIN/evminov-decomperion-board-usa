"use client";

import { useEffect, useState } from "react";
import {
  inferLocaleFromPathname,
  normalizeClientError,
  reportAndRecoverClientError,
} from "@/lib/error-recovery";
import { ERROR_COPY } from "@/components/ui/RouteErrorFallback";
import { SITE_CONFIG } from "@/lib/site-config";
import { getLocalizedHref } from "@/lib/url";
import { Locale } from "@/i18n/types";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const [activeLang, setActiveLang] = useState<Locale>("en");
  const [reloading, setReloading] = useState(false);

  useEffect(() => {
    const resolved = inferLocaleFromPathname(window.location.pathname || "/");
    setActiveLang(resolved);
    const triggered = reportAndRecoverClientError(
      error,
      "react_global_error",
      resolved
    );
    if (triggered) {
      setReloading(true);
    }
  }, [error]);

  const copy = ERROR_COPY[activeLang] || ERROR_COPY.en;
  const info = normalizeClientError(error);
  const diagCode = info.digest || info.name || "GLOBAL_ERR";

  const handleReload = () => {
    if (typeof window !== "undefined") {
      setReloading(true);
      window.location.reload();
      return;
    }
    reset();
  };

  return (
    <html lang={activeLang}>
      <body className="bg-slate-50 font-sans text-slate-900 antialiased">
        <main className="mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center px-4 py-12 text-center">
          <div className="w-full rounded-3xl border border-slate-200 bg-white p-8 shadow-xl">
            <h1 className="text-2xl font-black text-slate-950">
              {copy.title}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {copy.body}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleReload}
                disabled={reloading}
                className="min-h-[44px] cursor-pointer rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-bold text-white hover:bg-teal-800 disabled:opacity-70"
              >
                {reloading ? copy.reloadingBtn : copy.reloadBtn}
              </button>
              <a
                href={getLocalizedHref("/products/", activeLang)}
                className="inline-flex min-h-[44px] items-center rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-bold text-slate-900 hover:bg-slate-50"
              >
                {copy.boardsBtn}
              </a>
              <a
                href={getLocalizedHref("/order/", activeLang)}
                className="inline-flex min-h-[44px] items-center rounded-xl bg-slate-950 px-5 py-2.5 text-sm font-bold text-white hover:bg-slate-800"
              >
                {copy.orderBtn}
              </a>
            </div>
            <p className="mt-6 border-t border-slate-100 pt-4 text-xs text-slate-600">
              Support:{" "}
              <a
                href={SITE_CONFIG.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-emerald-700 underline"
              >
                WhatsApp {SITE_CONFIG.phoneDisplay}
              </a>{" "}
              •{" "}
              <a
                href={SITE_CONFIG.telegramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-sky-700 underline"
              >
                Telegram {SITE_CONFIG.telegramHandle}
              </a>{" "}
              •{" "}
              <a href={`mailto:${SITE_CONFIG.supportEmail}`} className="underline">
                {SITE_CONFIG.supportEmail}
              </a>
            </p>
            <p className="mt-3 font-mono text-[11px] text-slate-400">
              {copy.refLabel}: {diagCode}
            </p>
          </div>
        </main>
      </body>
    </html>
  );
}
