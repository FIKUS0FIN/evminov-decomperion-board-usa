"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Home, X } from "lucide-react";
import { Locale } from "@/i18n/types";
import { inferLocaleFromPathname } from "@/lib/error-recovery";
import { sendGTMEvent } from "@/lib/gtm";
import { getLocalizedHref } from "@/lib/url";

export const NOT_FOUND_REDIRECT_SECONDS = 5;

const BOT_UA_PATTERN =
  /bot|crawl|spider|slurp|mediapartners|lighthouse|pagespeed|headless|gtmetrix|ptst|google-inspectiontool|bingpreview|yandex|duckduckbot|baiduspider|facebookexternalhit|twitterbot|linkedinbot|applebot|oai-searchbot|gptbot|claudebot|perplexitybot/i;

/**
 * Detects automated search/AI crawlers and audit tools so genuine HTTP 404 pages
 * remain readable to indexers instead of performing a client-side redirect.
 */
export function isBotUserAgent(ua: string): boolean {
  if (!ua) return false;
  return BOT_UA_PATTERN.test(ua);
}

export interface NotFoundCopy {
  title: string;
  body: string;
  redirectingIn: string;
  cancelBtn: string;
  stayedNote: string;
  homeBtn: string;
  boardsBtn: string;
}

export const NOT_FOUND_COPY: Record<Locale, NotFoundCopy> = {
  en: {
    title: "Page Not Found",
    body: "The Evminov Spine Systems page you requested could not be found or has moved.",
    redirectingIn: "Redirecting to the home page in {seconds}s…",
    cancelBtn: "Cancel",
    stayedNote: "Auto-redirect cancelled. Choose a destination below.",
    homeBtn: "Back to Home",
    boardsBtn: "Browse Evminov Boards",
  },
  es: {
    title: "Página no encontrada",
    body: "La página de Evminov Spine Systems solicitada no existe o ha sido movida.",
    redirectingIn: "Redirigiendo a la página principal en {seconds} s…",
    cancelBtn: "Cancelar",
    stayedNote: "Redirección automática cancelada. Elija una opción abajo.",
    homeBtn: "Volver al inicio",
    boardsBtn: "Ver Tablas Evminov",
  },
  fr: {
    title: "Page introuvable",
    body: "La page Evminov Spine Systems demandée est introuvable ou a été déplacée.",
    redirectingIn: "Redirection vers l’accueil dans {seconds} s…",
    cancelBtn: "Annuler",
    stayedNote: "Redirection automatique annulée. Choisissez une destination ci-dessous.",
    homeBtn: "Retour à l’accueil",
    boardsBtn: "Voir les Planches Evminov",
  },
  de: {
    title: "Seite nicht gefunden",
    body: "Die angeforderte Seite von Evminov Spine Systems wurde nicht gefunden oder verschoben.",
    redirectingIn: "Weiterleitung zur Startseite in {seconds} Sek.…",
    cancelBtn: "Abbrechen",
    stayedNote: "Automatische Weiterleitung abgebrochen. Wählen Sie unten ein Ziel.",
    homeBtn: "Zur Startseite",
    boardsBtn: "Evminov Boards ansehen",
  },
  pl: {
    title: "Nie znaleziono strony",
    body: "Żądana strona Evminov Spine Systems nie istnieje lub została przeniesiona.",
    redirectingIn: "Przekierowanie na stronę główną za {seconds} s…",
    cancelBtn: "Anuluj",
    stayedNote: "Automatyczne przekierowanie anulowane. Wybierz stronę poniżej.",
    homeBtn: "Wróć na stronę główną",
    boardsBtn: "Zobacz Ławki Jewminowa",
  },
  nl: {
    title: "Pagina niet gevonden",
    body: "De gevraagde pagina van Evminov Spine Systems is niet gevonden of verplaatst.",
    redirectingIn: "Doorsturen naar de startpagina over {seconds} sec…",
    cancelBtn: "Annuleren",
    stayedNote: "Automatisch doorsturen geannuleerd. Kies hieronder een bestemming.",
    homeBtn: "Terug naar Home",
    boardsBtn: "Bekijk Evminov Boards",
  },
  uk: {
    title: "Сторінку не знайдено",
    body: "Запитана сторінка Evminov Spine Systems не знайдена або переміщена.",
    redirectingIn: "Перенаправлення на головну через {seconds} с…",
    cancelBtn: "Скасувати",
    stayedNote: "Автоперехід скасовано. Оберіть потрібний розділ нижче.",
    homeBtn: "На головну",
    boardsBtn: "Переглянути дошки Євмінова",
  },
  ru: {
    title: "Страница не найдена",
    body: "Запрошенная страница Evminov Spine Systems не найдена или перемещена.",
    redirectingIn: "Перенаправление на главную через {seconds} с…",
    cancelBtn: "Отмена",
    stayedNote: "Автопереход отменён. Выберите нужный раздел ниже.",
    homeBtn: "На главную",
    boardsBtn: "Смотреть доски Евминова",
  },
};

export function NotFoundAutoRedirect() {
  const [activeLang, setActiveLang] = useState<Locale>("en");
  const [secondsLeft, setSecondsLeft] = useState(NOT_FOUND_REDIRECT_SECONDS);
  const [cancelled, setCancelled] = useState(false);
  const [isBot, setIsBot] = useState(false);
  const trackedRef = useRef(false);

  useEffect(() => {
    const pathname = window.location.pathname || "/";
    const resolvedLang = inferLocaleFromPathname(pathname);
    setActiveLang(resolvedLang);

    const botDetected =
      Boolean(navigator.webdriver) || isBotUserAgent(navigator.userAgent || "");
    setIsBot(botDetected);

    if (!trackedRef.current) {
      trackedRef.current = true;
      const targetHref = getLocalizedHref("/", resolvedLang);
      try {
        sendGTMEvent("page_not_found", {
          page_path: pathname,
          page_referrer: document.referrer || "",
          locale: resolvedLang,
          redirect_target: targetHref,
        });
      } catch {
        // Ignore analytics dispatch errors on 404 screen
      }
    }
  }, []);

  useEffect(() => {
    if (
      cancelled ||
      isBot ||
      Boolean(navigator.webdriver) ||
      isBotUserAgent(navigator.userAgent || "")
    ) {
      return;
    }

    const targetHref = getLocalizedHref("/", activeLang);
    const intervalId = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(intervalId);
          window.location.replace(targetHref);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, [activeLang, cancelled, isBot]);

  const copy = NOT_FOUND_COPY[activeLang] || NOT_FOUND_COPY.en;
  const homeHref = getLocalizedHref("/", activeLang);
  const productsHref = getLocalizedHref("/products/", activeLang);
  const progressPct = Math.max(
    0,
    Math.min(100, (secondsLeft / NOT_FOUND_REDIRECT_SECONDS) * 100)
  );

  return (
    <div className="mx-auto flex min-h-[65vh] max-w-2xl flex-col items-center justify-center px-4 py-16 text-center">
      <span className="font-display text-8xl font-black text-teal-700">404</span>
      <h1 className="mt-4 font-display text-3xl font-black text-slate-950">
        {copy.title}
      </h1>
      <p className="mt-3 text-base text-slate-600">{copy.body}</p>

      {!isBot && !cancelled && (
        <div className="mt-6 w-full max-w-md rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <div className="flex items-center justify-between gap-3 text-xs font-semibold text-slate-700">
            <span>
              {copy.redirectingIn.replace("{seconds}", String(secondsLeft))}
            </span>
            <button
              type="button"
              onClick={() => setCancelled(true)}
              className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-bold text-slate-700 transition hover:bg-slate-100"
            >
              <X className="h-3.5 w-3.5" />
              <span>{copy.cancelBtn}</span>
            </button>
          </div>
          <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-full rounded-full bg-teal-700 transition-[width] duration-1000 ease-linear"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      )}

      {!isBot && cancelled && (
        <p className="mt-5 text-xs font-medium text-slate-500">
          {copy.stayedNote}
        </p>
      )}

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <a
          href={homeHref}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-2xl bg-slate-950 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-slate-800"
        >
          <Home className="h-4 w-4" />
          <span>{copy.homeBtn}</span>
        </a>
        <a
          href={productsHref}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-2xl border border-slate-300 px-6 py-3.5 text-sm font-bold text-slate-900 transition hover:bg-slate-50"
        >
          <span>{copy.boardsBtn}</span>
          <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}
