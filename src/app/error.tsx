"use client";

import Link from "next/link";
import { AlertTriangle, MessageCircle, RefreshCw } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

export default function AppError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-4 py-16 text-center">
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-lg">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-amber-600">
          <AlertTriangle className="h-6 w-6" />
        </span>
        <h1 className="mt-4 font-display text-2xl font-black text-slate-950">
          Page display issue detected
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          Browser translation or a temporary network glitch interrupted rendering. Click below to
          reload the section cleanly, or jump directly to our catalog and order configurator.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-teal-800"
          >
            <RefreshCw className="h-4 w-4" />
            <span>Reload section</span>
          </button>
          <Link
            href="/products/"
            className="inline-flex min-h-[44px] items-center rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-bold text-slate-900 transition hover:bg-slate-50"
          >
            View Evminov Boards
          </Link>
          <Link
            href="/order/"
            className="inline-flex min-h-[44px] items-center rounded-xl bg-slate-950 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-slate-800"
          >
            Configure Order
          </Link>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-4 border-t border-slate-100 pt-5 text-xs text-slate-600">
          <a
            href={SITE_CONFIG.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-bold text-emerald-700 hover:underline"
          >
            <MessageCircle className="h-4 w-4" />
            <span>WhatsApp {SITE_CONFIG.phoneDisplay}</span>
          </a>
          <a href={`mailto:${SITE_CONFIG.supportEmail}`} className="font-semibold hover:underline">
            {SITE_CONFIG.supportEmail}
          </a>
        </div>
      </div>
    </div>
  );
}
