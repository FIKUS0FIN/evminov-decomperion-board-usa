"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, ChevronUp, MessageCircle, Phone } from "lucide-react";
import { Locale } from "@/i18n/types";
import { SITE_CONFIG } from "@/lib/site-config";
import { TelegramIcon } from "@/components/ui/TelegramIcon";
import { ViberIcon } from "@/components/ui/ViberIcon";

const MENU_COPY: Record<
  Locale,
  {
    trigger: string;
    heading: string;
    callLabel: string;
  }
> = {
  en: { trigger: "Messengers", heading: "Direct Specialist Support", callLabel: "Call directly" },
  es: { trigger: "Mensajería", heading: "Atención Directa", callLabel: "Llamar" },
  fr: { trigger: "Messageries", heading: "Support Direct", callLabel: "Appeler" },
  de: { trigger: "Messenger", heading: "Direkter Fachsupport", callLabel: "Anrufen" },
  pl: { trigger: "Komunikatory", heading: "Szybki kontakt", callLabel: "Zadzwoń" },
  nl: { trigger: "Berichten", heading: "Direct contact", callLabel: "Bel direct" },
  uk: { trigger: "Месенджери", heading: "Прямий зв’язок зі спеціалістом", callLabel: "Зателефонувати" },
  ru: { trigger: "Мессенджеры", heading: "Прямая связь со специалистом", callLabel: "Позвонить" },
};

export function MessengerContactMenu({
  lang,
  variant,
}: {
  lang: Locale;
  variant: "header" | "mobile-dock";
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const copy = MENU_COPY[lang];
  const hasViber = Boolean(SITE_CONFIG.viberHref);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (ev: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(ev.target as Node)) {
        setOpen(false);
      }
    };
    const handleKey = (ev: KeyboardEvent) => {
      if (ev.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  const menuPanel = (
    <div
      role="menu"
      className={`w-64 rounded-2xl border border-slate-200 bg-white p-2 shadow-2xl ring-1 ring-slate-950/5 ${
        variant === "mobile-dock"
          ? "fixed bottom-[76px] right-2 z-50"
          : "absolute right-0 top-full z-50 mt-2"
      }`}
    >
      <p className="px-2.5 py-1.5 text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
        {copy.heading}
      </p>
      <div className="space-y-1">
        <a
          role="menuitem"
          href={SITE_CONFIG.telegramHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setOpen(false)}
          data-track-location={`${variant}_telegram`}
          className="flex min-h-[44px] items-center justify-between gap-2.5 rounded-xl bg-sky-50/90 px-3 py-2 text-xs font-extrabold text-sky-950 transition hover:bg-[#229ED9] hover:text-white"
        >
          <span className="inline-flex items-center gap-2">
            <TelegramIcon className="h-4 w-4 shrink-0" />
            <span>Telegram</span>
          </span>
          <span className="truncate text-[11px] font-semibold opacity-80">
            {SITE_CONFIG.telegramHandle}
          </span>
        </a>

        <a
          role="menuitem"
          href={SITE_CONFIG.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setOpen(false)}
          data-track-location={`${variant}_whatsapp`}
          className="flex min-h-[44px] items-center justify-between gap-2.5 rounded-xl bg-emerald-50/90 px-3 py-2 text-xs font-extrabold text-emerald-950 transition hover:bg-[#16A34A] hover:text-white"
        >
          <span className="inline-flex items-center gap-2">
            <MessageCircle className="h-4 w-4 shrink-0" />
            <span>WhatsApp</span>
          </span>
          <span className="truncate text-[11px] font-semibold opacity-80">
            {SITE_CONFIG.phoneDisplay}
          </span>
        </a>

        {SITE_CONFIG.viberHref && (
          <a
            role="menuitem"
            href={SITE_CONFIG.viberHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            data-track-location={`${variant}_viber`}
            className="flex min-h-[44px] items-center justify-between gap-2.5 rounded-xl bg-violet-50/90 px-3 py-2 text-xs font-extrabold text-violet-950 transition hover:bg-[#7360F2] hover:text-white"
          >
            <span className="inline-flex items-center gap-2">
              <ViberIcon className="h-4 w-4 shrink-0" />
              <span>Viber</span>
            </span>
            <span className="truncate text-[11px] font-semibold opacity-80">
              {SITE_CONFIG.phoneDisplay}
            </span>
          </a>
        )}

        <a
          role="menuitem"
          href={SITE_CONFIG.phoneHref}
          onClick={() => setOpen(false)}
          data-track-location={`${variant}_phone`}
          className="flex min-h-[44px] items-center justify-between gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-800 transition hover:bg-slate-900 hover:text-white"
        >
          <span className="inline-flex items-center gap-2">
            <Phone className="h-3.5 w-3.5 shrink-0" />
            <span>{copy.callLabel}</span>
          </span>
          <span className="truncate text-[11px] font-semibold">
            {SITE_CONFIG.phoneDisplay}
          </span>
        </a>
      </div>
    </div>
  );

  if (variant === "mobile-dock") {
    return (
      <div ref={containerRef} className="relative">
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-haspopup="menu"
          className="flex min-h-[48px] w-full min-w-0 flex-col items-center justify-center gap-0.5 rounded-xl bg-emerald-600 px-1 py-1.5 text-[10px] font-bold text-white shadow transition hover:bg-emerald-700 active:scale-[0.98] sm:text-[11px]"
        >
          <span className="inline-flex items-center gap-1">
            <TelegramIcon className="h-3.5 w-3.5 shrink-0" />
            <MessageCircle className="h-3.5 w-3.5 shrink-0" />
            {hasViber && <ViberIcon className="h-3.5 w-3.5 shrink-0" />}
            <ChevronUp className={`h-3 w-3 shrink-0 transition-transform ${open ? "rotate-180" : ""}`} />
          </span>
          <span className="max-w-full truncate">{copy.trigger}</span>
        </button>
        {open && menuPanel}
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative hidden md:block">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="menu"
        className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-50/90 px-3 py-2 text-xs font-extrabold text-emerald-950 shadow-xs transition hover:border-emerald-600 hover:bg-emerald-100"
      >
        <span className="inline-flex items-center -space-x-1" aria-hidden="true">
          <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#229ED9] text-white ring-1 ring-white">
            <TelegramIcon className="h-2.5 w-2.5" />
          </span>
          <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#16A34A] text-white ring-1 ring-white">
            <MessageCircle className="h-2.5 w-2.5" />
          </span>
          {hasViber && (
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#7360F2] text-white ring-1 ring-white">
              <ViberIcon className="h-2.5 w-2.5" />
            </span>
          )}
        </span>
        <span>{copy.trigger}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && menuPanel}
    </div>
  );
}
