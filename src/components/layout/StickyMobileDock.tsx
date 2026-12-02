"use client";

import Link from "next/link";
import { MessageCircle, MessageSquare, Calculator, ShoppingBag } from "lucide-react";
import { TelegramIcon } from "@/components/ui/TelegramIcon";
import { Locale } from "@/i18n/types";
import { getDictionary } from "@/i18n/dictionaries";
import { getLocalizedHref } from "@/lib/url";
import { SITE_CONFIG } from "@/lib/site-config";
import { PRODUCTS } from "@/data/products";
import { formatKlarnaBiWeekly, formatUSD } from "@/lib/physics";
import { sendGTMEvent } from "@/lib/gtm";
import { MOBILE_DOCK_EXTRA } from "@/i18n/locales/chrome";

export function StickyMobileDock({ lang }: { lang: Locale }) {
  const m = getDictionary(lang).mobileDock;
  const mx = MOBILE_DOCK_EXTRA[lang];
  const minDirect = Math.min(...PRODUCTS.map((p) => p.directPriceUsd));

  return (
    <nav
      aria-label={mx.navAria}
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200 bg-white/96 pb-[max(0.375rem,env(safe-area-inset-bottom))] shadow-[0_-6px_24px_rgba(11,31,58,0.10)] backdrop-blur-xl md:hidden"
    >
      <div className="flex items-center justify-between gap-2 border-b border-slate-100 bg-slate-50/95 px-3 py-1 text-[10.5px] sm:text-[11px]">
        <span className="truncate font-extrabold text-[#0B1F3A]">
          {mx.fromPrefix} {formatUSD(minDirect, lang)}{" "}
          <span className="hidden min-[375px]:inline font-semibold text-emerald-700">
            ({mx.orPrefix} 4× {formatKlarnaBiWeekly(minDirect, lang)})
          </span>
        </span>
        <span className="shrink-0 font-semibold text-slate-500">{mx.trialExpress}</span>
      </div>
      <div className="grid grid-cols-5 gap-1 px-1.5 pt-1.5">
        <button
          type="button"
          onClick={() => {
            window.dispatchEvent(new CustomEvent("evminov:toggle-ai-chat"));
            sendGTMEvent("ai_chat_open", { source: "mobile_dock" });
          }}
          className="flex min-h-[48px] min-w-0 flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1.5 text-[10px] font-semibold text-slate-700 transition hover:bg-slate-100 active:scale-[0.98] sm:text-[11px]"
        >
          <MessageSquare className="h-4 w-4 shrink-0 text-teal-700" />
          <span className="max-w-full truncate">{m.chat}</span>
        </button>

        <Link
          href={getLocalizedHref("/calculator/", lang)}
          data-track-location="mobile_dock"
          className="flex min-h-[48px] min-w-0 flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1.5 text-[10px] font-semibold text-slate-700 transition hover:bg-slate-100 active:scale-[0.98] sm:text-[11px]"
        >
          <Calculator className="h-4 w-4 shrink-0 text-teal-700" />
          <span className="max-w-full truncate">{m.calc}</span>
        </Link>

        <Link
          href={getLocalizedHref("/order/", lang)}
          data-track-location="mobile_dock"
          className="flex min-h-[48px] min-w-0 flex-col items-center justify-center gap-0.5 rounded-xl bg-teal-700 px-1 py-1.5 text-[10px] font-bold text-white shadow transition active:scale-[0.98] sm:text-[11px]"
        >
          <ShoppingBag className="h-4 w-4 shrink-0" />
          <span className="max-w-full truncate">{m.order}</span>
        </Link>

        <a
          href={SITE_CONFIG.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          data-track-location="mobile_dock"
          className="flex min-h-[48px] min-w-0 flex-col items-center justify-center gap-0.5 rounded-xl bg-[#16A34A] px-1 py-1.5 text-[10px] font-bold text-white shadow transition active:scale-[0.98] sm:text-[11px]"
        >
          <MessageCircle className="h-4 w-4 shrink-0 text-white" />
          <span className="max-w-full truncate">WhatsApp</span>
        </a>

        <a
          href={SITE_CONFIG.telegramHref}
          target="_blank"
          rel="noopener noreferrer"
          data-track-location="mobile_dock_telegram"
          className="flex min-h-[48px] min-w-0 flex-col items-center justify-center gap-0.5 rounded-xl bg-[#229ED9] px-1 py-1.5 text-[10px] font-bold text-white shadow transition hover:bg-[#1b8cc2] active:scale-[0.98] sm:text-[11px]"
        >
          <TelegramIcon className="h-4 w-4 shrink-0 text-white" />
          <span className="max-w-full truncate">Telegram</span>
        </a>
      </div>
    </nav>
  );
}
