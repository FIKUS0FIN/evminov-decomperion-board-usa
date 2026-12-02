"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowRight, Globe2, X } from "lucide-react";
import { Locale } from "@/i18n/types";
import { IS_CANADA } from "@/lib/region-config";
import { getCrossRegionStoreUrl, getRegionalHreflang } from "@/lib/url";
import { sendGTMEvent } from "@/lib/gtm";

const GEO_BANNER_DISMISSED_KEY = "evminov_geo_banner_dismissed";
const BOT_UA_RE = /bot|crawl|spider|googlebot|bingbot|slurp|duckduckbot/i;

interface BannerCopy {
  toCanadaText: string;
  toCanadaCta: string;
  toUsaText: string;
  toUsaCta: string;
  dismissAria: string;
}

const BANNER_COPY: Record<Locale, BannerCopy> = {
  en: {
    toCanadaText:
      "Shopping from Canada? Switch to our Canadian store for CAD pricing, provincial courier delivery & Extended Health / CRA Line 33099 receipts.",
    toCanadaCta: "🇨🇦 Switch to evminovcanada.com (CAD)",
    toUsaText:
      "Shopping from the United States? Switch to our US store for USD pricing, Glendale CA support & HSA/FSA LMN reimbursement tools.",
    toUsaCta: "🇺🇸 Switch to evminovusa.com (USD)",
    dismissAria: "Dismiss store region suggestion",
  },
  es: {
    toCanadaText:
      "¿Compras desde Canadá? Cambia a nuestra tienda canadiense para ver precios en CAD, envío provincial y recibos para Extended Health / CRA Línea 33099.",
    toCanadaCta: "🇨🇦 Ir a evminovcanada.com (CAD)",
    toUsaText:
      "¿Compras desde Estados Unidos? Cambia a nuestra tienda de EE. UU. para ver precios en USD, soporte en Glendale CA y herramientas HSA/FSA LMN.",
    toUsaCta: "🇺🇸 Ir a evminovusa.com (USD)",
    dismissAria: "Cerrar sugerencia de tienda regional",
  },
  fr: {
    toCanadaText:
      "Vous magasinez depuis le Canada ? Passez à notre boutique canadienne : prix en CAD, livraison par province et reçus Assurances Collectives / ARC Ligne 33099.",
    toCanadaCta: "🇨🇦 Aller sur evminovcanada.com (CAD)",
    toUsaText:
      "Vous commandez depuis les États-Unis ? Passez à notre boutique US : prix en USD, support à Glendale CA et outils de remboursement HSA/FSA LMN.",
    toUsaCta: "🇺🇸 Aller sur evminovusa.com (USD)",
    dismissAria: "Fermer la suggestion de boutique régionale",
  },
  de: {
    toCanadaText:
      "Sie bestellen aus Kanada? Wechseln Sie in unseren Kanada-Shop für CAD-Preise, Provinzversand & Extended-Health-/CRA-Belege (Line 33099).",
    toCanadaCta: "🇨🇦 Zu evminovcanada.com (CAD)",
    toUsaText:
      "Sie bestellen aus den USA? Wechseln Sie in unseren US-Shop für USD-Preise, Support aus Glendale CA & HSA/FSA-LMN-Belege.",
    toUsaCta: "🇺🇸 Zu evminovusa.com (USD)",
    dismissAria: "Regionale Shop-Empfehlung schließen",
  },
  pl: {
    toCanadaText:
      "Zamawiasz z Kanady? Przejdź do kanadyjskiego sklepu po ceny w CAD, dostawę do prowincji oraz faktury Extended Health / CRA Line 33099.",
    toCanadaCta: "🇨🇦 Przejdź na evminovcanada.com (CAD)",
    toUsaText:
      "Zamawiasz z USA? Przejdź do sklepu w USA po ceny w USD, wsparcie z Glendale CA oraz dokumenty HSA/FSA LMN.",
    toUsaCta: "🇺🇸 Przejdź na evminovusa.com (USD)",
    dismissAria: "Zamknij sugestię sklepu regionalnego",
  },
  nl: {
    toCanadaText:
      "Bestelt u vanuit Canada? Schakel over naar onze Canadese winkel voor CAD-prijzen, provinciale levering & Extended Health / CRA Line 33099-facturen.",
    toCanadaCta: "🇨🇦 Ga naar evminovcanada.com (CAD)",
    toUsaText:
      "Bestelt u vanuit de VS? Schakel over naar onze Amerikaanse winkel voor USD-prijzen, Glendale CA-support & HSA/FSA LMN-formulieren.",
    toUsaCta: "🇺🇸 Ga naar evminovusa.com (USD)",
    dismissAria: "Suggestie voor regionale winkel sluiten",
  },
  uk: {
    toCanadaText:
      "Замовляєте з Канади? Перейдіть до канадського магазину: ціни в CAD, доставка по провінціях та чеки для Extended Health / CRA Line 33099.",
    toCanadaCta: "🇨🇦 Перейти на evminovcanada.com (CAD)",
    toUsaText:
      "Замовляєте зі США? Перейдіть до американського магазину: ціни в USD, підтримка в Glendale CA та інструменти для HSA/FSA LMN.",
    toUsaCta: "🇺🇸 Перейти на evminovusa.com (USD)",
    dismissAria: "Закрити підказку регіонального магазину",
  },
  ru: {
    toCanadaText:
      "Заказываете из Канады? Переключитесь на канадский магазин: цены в CAD, доставка по провинциям и чеки для Extended Health / CRA Line 33099.",
    toCanadaCta: "🇨🇦 Перейти на evminovcanada.com (CAD)",
    toUsaText:
      "Заказываете из США? Переключитесь на американский магазин: цены в USD, поддержка в Glendale CA и документы для HSA/FSA LMN.",
    toUsaCta: "🇺🇸 Перейти на evminovusa.com (USD)",
    dismissAria: "Закрыть подсказку регионального магазина",
  },
};

export function RegionSuggestionBanner({ lang }: { lang: Locale }) {
  const pathname = usePathname() || "/";
  const [suggestedRegion, setSuggestedRegion] = useState<"CA" | "US" | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      if (window.sessionStorage.getItem(GEO_BANNER_DISMISSED_KEY) === "1") {
        return;
      }
    } catch {
      // ignore storage errors
    }

    if (navigator.webdriver || BOT_UA_RE.test(navigator.userAgent)) {
      return;
    }

    let cancelled = false;
    fetch("/api/geo", { cache: "no-store" })
      .then((res) =>
        res.ok
          ? (res.json() as Promise<{ country?: string | null }>)
          : null
      )
      .then((data) => {
        if (cancelled || !data?.country) return;
        const country = data.country.toUpperCase();
        if (!IS_CANADA && country === "CA") {
          setSuggestedRegion("CA");
        } else if (IS_CANADA && country === "US") {
          setSuggestedRegion("US");
        }
      })
      .catch(() => {
        // silent fallback — never block page interaction
      });

    return () => {
      cancelled = true;
    };
  }, []);

  if (!suggestedRegion) return null;

  const copy = BANNER_COPY[lang];
  const targetHref = getCrossRegionStoreUrl(pathname, lang, suggestedRegion);
  const message =
    suggestedRegion === "CA" ? copy.toCanadaText : copy.toUsaText;
  const ctaLabel =
    suggestedRegion === "CA" ? copy.toCanadaCta : copy.toUsaCta;

  const handleDismiss = () => {
    setSuggestedRegion(null);
    try {
      window.sessionStorage.setItem(GEO_BANNER_DISMISSED_KEY, "1");
    } catch {
      // ignore storage errors
    }
    sendGTMEvent("geo_banner_dismiss", {
      suggested_region: suggestedRegion,
      locale: lang,
    });
  };

  return (
    <aside
      role="region"
      aria-label={copy.dismissAria}
      className="border-b border-emerald-500/25 bg-[#061224] px-3 py-2 text-xs text-slate-100"
    >
      <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-2.5">
        <div className="flex min-w-0 flex-1 items-center gap-2">
          <Globe2
            className="h-4 w-4 shrink-0 text-emerald-400"
            aria-hidden="true"
          />
          <p className="text-[11.5px] leading-snug text-slate-200 sm:text-xs">
            {message}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href={targetHref}
            hrefLang={getRegionalHreflang(lang, suggestedRegion)}
            data-track-location="geo_suggestion_banner"
            onClick={() =>
              sendGTMEvent("geo_banner_switch", {
                target_region: suggestedRegion,
                locale: lang,
              })
            }
            className="inline-flex min-h-[32px] items-center gap-1.5 rounded-full bg-emerald-500 px-3 py-1 text-[11.5px] font-extrabold text-slate-950 transition hover:bg-emerald-400"
          >
            <span>{ctaLabel}</span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={handleDismiss}
            aria-label={copy.dismissAria}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-slate-300 transition hover:bg-white/10 hover:text-white"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </aside>
  );
}
