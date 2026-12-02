"use client";

import { useEffect, useState } from "react";
import { AlertTriangle, MessageCircle, RefreshCw } from "lucide-react";
import { Locale } from "@/i18n/types";
import {
  inferLocaleFromPathname,
  normalizeClientError,
  reportAndRecoverClientError,
} from "@/lib/error-recovery";
import { SITE_CONFIG } from "@/lib/site-config";
import { TelegramIcon } from "@/components/ui/TelegramIcon";
import { getLocalizedHref } from "@/lib/url";

export interface ErrorFallbackCopy {
  title: string;
  body: string;
  reloadBtn: string;
  reloadingBtn: string;
  boardsBtn: string;
  orderBtn: string;
  refLabel: string;
}

export const ERROR_COPY: Record<Locale, ErrorFallbackCopy> = {
  en: {
    title: "Page display issue detected",
    body: "Browser translation or a temporary network glitch interrupted rendering. Reload below to restore this page cleanly, or jump directly to our catalog and order configurator.",
    reloadBtn: "Reload page",
    reloadingBtn: "Reloading page…",
    boardsBtn: "View Evminov Boards",
    orderBtn: "Configure Order",
    refLabel: "Diagnostic ref",
  },
  es: {
    title: "Problema temporal al mostrar la página",
    body: "La traducción del navegador o un fallo temporal de red interrumpió la carga. Recargue la página abajo o vaya directamente al catálogo y al configurador de pedido.",
    reloadBtn: "Recargar página",
    reloadingBtn: "Recargando página…",
    boardsBtn: "Ver Tablas Evminov",
    orderBtn: "Configurar Pedido",
    refLabel: "Ref. diagnóstico",
  },
  fr: {
    title: "Problème temporaire d’affichage",
    body: "La traduction automatique du navigateur ou une coupure réseau a interrompu l’affichage. Rechargez la page ci-dessous ou accédez directement au catalogue et au configurateur.",
    reloadBtn: "Recharger la page",
    reloadingBtn: "Rechargement…",
    boardsBtn: "Voir les Planches Evminov",
    orderBtn: "Configurer la Commande",
    refLabel: "Réf. diagnostic",
  },
  de: {
    title: "Vorübergehendes Darstellungsproblem",
    body: "Die Browser-Übersetzung oder eine kurze Netzwerkstörung hat die Anzeige unterbrochen. Laden Sie die Seite neu oder wechseln Sie direkt zum Katalog und Bestellkonfigurator.",
    reloadBtn: "Seite neu laden",
    reloadingBtn: "Seite wird neu geladen…",
    boardsBtn: "Evminov Boards ansehen",
    orderBtn: "Bestellung konfigurieren",
    refLabel: "Diagnose-Ref.",
  },
  pl: {
    title: "Wykryto tymczasowy problem z wyświetlaniem",
    body: "Tłumaczenie w przeglądarce lub chwilowy błąd sieci przerwały renderowanie. Odśwież stronę poniżej albo przejdź bezpośrednio do katalogu i konfiguratora zamówienia.",
    reloadBtn: "Odśwież stronę",
    reloadingBtn: "Odświeżanie strony…",
    boardsBtn: "Zobacz Ławki Jewminowa",
    orderBtn: "Skonfiguruj Zamówienie",
    refLabel: "Kod diagnostyczny",
  },
  nl: {
    title: "Tijdelijk weergaveprobleem gedetecteerd",
    body: "Browservertaling of een tijdelijke netwerkstoring heeft de weergave onderbroken. Laad de pagina hieronder opnieuw of ga direct naar onze catalogus en bestelconfigurator.",
    reloadBtn: "Pagina vernieuwen",
    reloadingBtn: "Pagina vernieuwen…",
    boardsBtn: "Bekijk Evminov Boards",
    orderBtn: "Bestelling Configureren",
    refLabel: "Diagnosecode",
  },
  uk: {
    title: "Виникла тимчасова помилка відображення",
    body: "Автопереклад у браузері або тимчасовий збій мережі перервали рендеринг. Натисніть нижче, щоб чисто перезавантажити сторінку, або перейдіть у каталог чи форму замовлення.",
    reloadBtn: "Оновити сторінку",
    reloadingBtn: "Оновлюємо сторінку…",
    boardsBtn: "Переглянути дошки Євмінова",
    orderBtn: "Оформити замовлення",
    refLabel: "Код діагностики",
  },
  ru: {
    title: "Обнаружена временная ошибка отображения",
    body: "Автоперевод браузера или временный сбой сети прервали загрузку страницы. Нажмите ниже для чистого обновления или перейдите сразу в каталог и конфигуратор заказа.",
    reloadBtn: "Обновить страницу",
    reloadingBtn: "Обновление страницы…",
    boardsBtn: "Смотреть доски Евминова",
    orderBtn: "Оформить заказ",
    refLabel: "Код диагностики",
  },
};

export function RouteErrorFallback({
  error,
  reset,
  lang,
}: {
  error: Error & { digest?: string };
  reset?: () => void;
  lang?: Locale;
}) {
  const [activeLang, setActiveLang] = useState<Locale>(lang ?? "en");
  const [reloading, setReloading] = useState(false);

  useEffect(() => {
    const resolved =
      lang ?? inferLocaleFromPathname(window.location.pathname || "/");
    if (!lang && resolved !== activeLang) {
      setActiveLang(resolved);
    }
    const triggered = reportAndRecoverClientError(
      error,
      "react_error_boundary",
      resolved
    );
    if (triggered) {
      setReloading(true);
    }
  }, [error, lang, activeLang]);

  const copy = ERROR_COPY[activeLang] || ERROR_COPY.en;
  const info = normalizeClientError(error);
  const diagCode = info.digest || info.name || "RENDER_ERR";

  const handleReload = () => {
    if (typeof window !== "undefined") {
      setReloading(true);
      window.location.reload();
      return;
    }
    reset?.();
  };

  return (
    <div className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-4 py-16 text-center">
      <div className="w-full rounded-3xl border border-slate-200 bg-white p-8 shadow-lg">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-amber-600">
          <AlertTriangle className="h-6 w-6" />
        </span>
        <h1 className="mt-4 font-display text-2xl font-black text-slate-950">
          {copy.title}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          {copy.body}
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleReload}
            disabled={reloading}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-teal-800 disabled:opacity-70"
          >
            <RefreshCw className={`h-4 w-4 ${reloading ? "animate-spin" : ""}`} />
            <span>{reloading ? copy.reloadingBtn : copy.reloadBtn}</span>
          </button>
          <a
            href={getLocalizedHref("/products/", activeLang)}
            className="inline-flex min-h-[44px] items-center rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-bold text-slate-900 transition hover:bg-slate-50"
          >
            {copy.boardsBtn}
          </a>
          <a
            href={getLocalizedHref("/order/", activeLang)}
            className="inline-flex min-h-[44px] items-center rounded-xl bg-slate-950 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-slate-800"
          >
            {copy.orderBtn}
          </a>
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
          <a
            href={SITE_CONFIG.telegramHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-bold text-sky-700 hover:underline"
          >
            <TelegramIcon className="h-4 w-4" />
            <span>Telegram {SITE_CONFIG.telegramHandle}</span>
          </a>
          <a
            href={`mailto:${SITE_CONFIG.supportEmail}`}
            className="font-semibold hover:underline"
          >
            {SITE_CONFIG.supportEmail}
          </a>
        </div>

        <p className="mt-4 font-mono text-[11px] text-slate-400">
          {copy.refLabel}: {diagCode}
        </p>
      </div>
    </div>
  );
}
