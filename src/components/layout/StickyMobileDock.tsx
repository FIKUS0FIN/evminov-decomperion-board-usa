"use client";

import Link from "next/link";
import { MessageSquare, ShoppingBag } from "lucide-react";
import { Locale } from "@/i18n/types";
import { getDictionary } from "@/i18n/dictionaries";
import { getLocalizedHref } from "@/lib/url";
import { PRODUCTS } from "@/data/products";
import { formatUSD } from "@/lib/physics";
import { sendGTMEvent } from "@/lib/gtm";
import { MOBILE_DOCK_EXTRA } from "@/i18n/locales/chrome";
import { MessengerContactMenu } from "@/components/ui/MessengerContactMenu";

export function StickyMobileDock({ lang }: { lang: Locale }) {
  const m = getDictionary(lang).mobileDock;
  const mx = MOBILE_DOCK_EXTRA[lang];
  const minDirect = Math.min(...PRODUCTS.map((p) => p.directPriceUsd));

  return (
    <nav
      aria-label={mx.navAria}
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-stone-200 bg-[var(--surface-page)]/96 pb-[max(0.375rem,env(safe-area-inset-bottom))] shadow-[0_-6px_24px_rgba(11,31,58,0.10)] backdrop-blur-xl md:hidden"
    >
      <div aria-hidden="true" className="regional-craft-divider w-full" />
      <div className="flex items-center justify-between gap-1.5 px-2.5 pt-1.5">
        <Link
          href={getLocalizedHref("/products/", lang)}
          data-track-location="mobile_dock_price"
          className="flex min-h-[44px] min-w-0 flex-1 flex-col justify-center rounded-xl px-1.5 py-1 transition hover:bg-slate-100"
        >
          <span className="truncate text-xs font-black text-[#0B1F3A]">
            {mx.fromPrefix} {formatUSD(minDirect, lang)}
          </span>
          <span className="truncate text-[10px] font-semibold text-slate-500">
            {mx.trialExpress}
          </span>
        </Link>

        <button
          type="button"
          onClick={() => {
            window.dispatchEvent(new CustomEvent("evminov:toggle-ai-chat"));
            sendGTMEvent("ai_chat_open", { source: "mobile_dock" });
          }}
          className="flex min-h-[44px] w-[52px] shrink-0 flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1 text-[10px] font-semibold text-slate-700 transition hover:bg-slate-100 active:scale-[0.98]"
        >
          <MessageSquare className="h-4 w-4 shrink-0 text-teal-700" />
          <span className="max-w-full truncate">{m.chat}</span>
        </button>

        <div className="w-[74px] shrink-0">
          <MessengerContactMenu lang={lang} variant="mobile-dock" />
        </div>

        <Link
          href={getLocalizedHref("/order/", lang)}
          rel="nofollow"
          data-track-location="mobile_dock"
          className="flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-xl bg-teal-700 px-3.5 py-2 text-xs font-extrabold text-white shadow transition hover:bg-teal-800 active:scale-[0.98]"
        >
          <ShoppingBag className="h-3.5 w-3.5 shrink-0" />
          <span>{m.order}</span>
        </Link>
      </div>
    </nav>
  );
}
