"use client";

import { SITE_CONFIG } from "@/lib/site-config";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="bg-slate-50 font-sans text-slate-900 antialiased">
        <main className="mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center px-4 py-12 text-center">
          <div className="w-full rounded-3xl border border-slate-200 bg-white p-8 shadow-xl">
            <h1 className="text-2xl font-black text-slate-950">
              Evminov Spine Systems
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              A temporary browser rendering error occurred (often caused by auto-translation
              extensions). Reload below to restore the page cleanly.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => reset()}
                className="min-h-[44px] cursor-pointer rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-bold text-white hover:bg-teal-800"
              >
                Try again
              </button>
              <a
                href="/products/"
                className="inline-flex min-h-[44px] items-center rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-bold text-slate-900 hover:bg-slate-50"
              >
                Browse Boards
              </a>
              <a
                href="/order/"
                className="inline-flex min-h-[44px] items-center rounded-xl bg-slate-950 px-5 py-2.5 text-sm font-bold text-white hover:bg-slate-800"
              >
                Order Board
              </a>
            </div>
            <p className="mt-6 border-t border-slate-100 pt-4 text-xs text-slate-600">
              Support:{" "}
              <a href={SITE_CONFIG.whatsappHref} className="font-bold text-emerald-700 underline">
                {SITE_CONFIG.phoneDisplay}
              </a>{" "}
              •{" "}
              <a href={`mailto:${SITE_CONFIG.supportEmail}`} className="underline">
                {SITE_CONFIG.supportEmail}
              </a>
            </p>
          </div>
        </main>
      </body>
    </html>
  );
}
