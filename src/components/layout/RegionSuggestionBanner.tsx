"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowRight, Globe2, X } from "lucide-react";
import { Locale } from "@/i18n/types";
import { EU_ORIGIN, IS_CANADA, IS_EUROPE, IS_UKRAINE, type SiteRegion } from "@/lib/region-config";
import { getCrossRegionStoreUrl, getRegionalHreflang } from "@/lib/url";
import { sendGTMEvent } from "@/lib/gtm";

type SuggestedDestination = SiteRegion | "IL";

const GEO_BANNER_DISMISSED_KEY = "evminov_geo_banner_dismissed";
const BOT_UA_RE = /bot|crawl|spider|googlebot|bingbot|slurp|duckduckbot/i;

const EUROPEAN_COUNTRY_CODES = new Set([
  "DE", "PL", "NL", "FR", "ES", "IT", "GB", "UK", "BE", "AT",
  "CZ", "SK", "CH", "IE", "PT", "SE", "DK", "FI", "NO",
  "RO", "HU", "BG", "HR", "SI", "LT", "LV", "EE", "GR", "LU",
  "MT", "CY",
]);

interface BannerCopy {
  toCanadaText: string;
  toCanadaCta: string;
  toUsaText: string;
  toUsaCta: string;
  toEuropeText: string;
  toEuropeCta: string;
  toUkraineText: string;
  toUkraineCta: string;
  toIsraelText: string;
  toIsraelCta: string;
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
    toEuropeText:
      "Shopping from Europe or the UK? Switch to our European store for EUR pricing, 1–2 week EU Direct delivery & 0% EU customs duty (HS 9506.91).",
    toEuropeCta: "🇪🇺 Switch to evminov.shop (EUR)",
    toUkraineText:
      "Shopping from Ukraine? Switch to our Ukrainian store for UAH pricing, 3–5 business day delivery & Kyiv/Odesa support.",
    toUkraineCta: "🇺🇦 Switch to evminovsboard.kyiv.ua (₴ UAH)",
    toIsraelText:
      "מזמינים מישראל? עברו לעמוד הישראלי בעברית (EUR) למשלוח אווירי של 9–14 ימי עסקים והוראות התקנה לקיר בטון/ממ״ד.",
    toIsraelCta: "🇮🇱 מעבר לאתר ישראל בעברית (evminov.shop/he/)",
    dismissAria: "Dismiss store region suggestion",
  },
  es: {
    toCanadaText:
      "¿Compras desde Canadá? Cambia a nuestra tienda canadiense para ver precios en CAD, envío provincial y recibos para Extended Health / CRA Línea 33099.",
    toCanadaCta: "🇨🇦 Ir a evminovcanada.com (CAD)",
    toUsaText:
      "¿Compras desde Estados Unidos? Cambia a nuestra tienda de EE. UU. para ver precios en USD, soporte en Glendale CA y herramientas HSA/FSA LMN.",
    toUsaCta: "🇺🇸 Ir a evminovusa.com (USD)",
    toEuropeText:
      "¿Compras desde España o Europa? Cambia a nuestra tienda europea para ver precios en EUR, envío directo en 1–2 semanas y 0% arancel UE.",
    toEuropeCta: "🇪🇺 Ir a evminov.shop (EUR)",
    toUkraineText:
      "¿Compras desde Ucrania? Cambia a nuestra tienda ucraniana con precios en UAH (₴) y entrega en 3–5 días hábiles.",
    toUkraineCta: "🇺🇦 Ir a evminovsboard.kyiv.ua (₴ UAH)",
    toIsraelText:
      "¿Compras desde Israel? Visita nuestra página en hebreo (EUR) con envío aéreo de 9–14 días hábiles e información para paredes de hormigón.",
    toIsraelCta: "🇮🇱 Ir a evminov.shop/he/ (Hebreo / EUR)",
    dismissAria: "Cerrar sugerencia de tienda regional",
  },
  fr: {
    toCanadaText:
      "Vous magasinez depuis le Canada ? Passez à notre boutique canadienne : prix en CAD, livraison par province et reçus Assurances Collectives / ARC Ligne 33099.",
    toCanadaCta: "🇨🇦 Aller sur evminovcanada.com (CAD)",
    toUsaText:
      "Vous commandez depuis les États-Unis ? Passez à notre boutique US : prix en USD, support à Glendale CA et outils de remboursement HSA/FSA LMN.",
    toUsaCta: "🇺🇸 Aller sur evminovusa.com (USD)",
    toEuropeText:
      "Vous commandez depuis l'Europe ? Passez à notre boutique européenne : prix en EUR, livraison directe 1–2 semaines et 0 % de droits de douane UE.",
    toEuropeCta: "🇪🇺 Aller sur evminov.shop (EUR)",
    toUkraineText:
      "Vous commandez depuis l'Ukraine ? Passez à notre boutique ukrainienne en UAH (₴) avec livraison sous 3–5 jours ouvrés.",
    toUkraineCta: "🇺🇦 Aller sur evminovsboard.kyiv.ua (₴ UAH)",
    toIsraelText:
      "Vous commandez depuis Israël ? Accédez à notre page en hébreu (EUR) avec livraison aérienne 9–14 jours ouvrés.",
    toIsraelCta: "🇮🇱 Aller sur evminov.shop/he/ (Hébreu / EUR)",
    dismissAria: "Fermer la suggestion de boutique régionale",
  },
  de: {
    toCanadaText:
      "Sie bestellen aus Kanada? Wechseln Sie in unseren Kanada-Shop für CAD-Preise, Provinzversand & Extended-Health-/CRA-Belege (Line 33099).",
    toCanadaCta: "🇨🇦 Zu evminovcanada.com (CAD)",
    toUsaText:
      "Sie bestellen aus den USA? Wechseln Sie in unseren US-Shop für USD-Preise, Support aus Glendale CA & HSA/FSA-LMN-Belege.",
    toUsaCta: "🇺🇸 Zu evminovusa.com (USD)",
    toEuropeText:
      "Sie bestellen aus Deutschland, Österreich, der Schweiz oder der EU? Wechseln Sie zu unserem Europa-Shop mit EUR-Preisen, 1–2 Wochen Direktversand & 0 % EU-Zoll.",
    toEuropeCta: "🇪🇺 Zu evminov.shop (EUR)",
    toUkraineText:
      "Sie bestellen aus der Ukraine? Wechseln Sie in unseren Ukraine-Shop mit UAH-Preisen (₴) & 3–5 Werktagen Versand.",
    toUkraineCta: "🇺🇦 Zu evminovsboard.kyiv.ua (₴ UAH)",
    toIsraelText:
      "Sie bestellen aus Israel? Wechseln Sie zu unserer hebräischen Seite (EUR) mit 9–14 Werktagen Luftkurier.",
    toIsraelCta: "🇮🇱 Zu evminov.shop/he/ (Hebräisch / EUR)",
    dismissAria: "Regionale Shop-Empfehlung schließen",
  },
  pl: {
    toCanadaText:
      "Zamawiasz z Kanady? Przejdź do kanadyjskiego sklepu po ceny w CAD, dostawę do prowincji oraz faktury Extended Health / CRA Line 33099.",
    toCanadaCta: "🇨🇦 Przejdź na evminovcanada.com (CAD)",
    toUsaText:
      "Zamawiasz z USA? Przejdź do sklepu w USA po ceny w USD, wsparcie z Glendale CA oraz dokumenty HSA/FSA LMN.",
    toUsaCta: "🇺🇸 Przejdź na evminovusa.com (USD)",
    toEuropeText:
      "Zamawiasz z Polski lub UE? Przejdź do sklepu europejskiego: ceny w EUR, bezpośrednia wysyłka w 1–2 tygodnie i 0% cła UE (HS 9506.91).",
    toEuropeCta: "🇪🇺 Przejdź na evminov.shop (EUR)",
    toUkraineText:
      "Zamawiasz z Ukrainy? Przejdź do sklepu ukraińskiego z cenami w UAH (₴) i dostawą w 3–5 dni roboczych.",
    toUkraineCta: "🇺🇦 Przejdź na evminovsboard.kyiv.ua (₴ UAH)",
    toIsraelText:
      "Zamawiasz z Izraela? Przejdź do strony po hebrajsku (EUR) z wysyłką lotniczą w 9–14 dni roboczych.",
    toIsraelCta: "🇮🇱 Przejdź na evminov.shop/he/ (Hebrajski / EUR)",
    dismissAria: "Zamknij sugestię sklepu regionalnego",
  },
  nl: {
    toCanadaText:
      "Bestelt u vanuit Canada? Schakel over naar onze Canadese winkel voor CAD-prijzen, provinciale levering & Extended Health / CRA Line 33099-facturen.",
    toCanadaCta: "🇨🇦 Ga naar evminovcanada.com (CAD)",
    toUsaText:
      "Bestelt u vanuit de VS? Schakel over naar onze Amerikaanse winkel voor USD-prijzen, Glendale CA-support & HSA/FSA LMN-formulieren.",
    toUsaCta: "🇺🇸 Ga naar evminovusa.com (USD)",
    toEuropeText:
      "Bestelt u vanuit Nederland, België of Europa? Schakel naar onze Europese winkel: EUR-prijzen, 1–2 weken EU Direct & 0% EU-invoerrechten.",
    toEuropeCta: "🇪🇺 Ga naar evminov.shop (EUR)",
    toUkraineText:
      "Bestelt u vanuit Oekraïne? Schakel naar onze Oekraïense winkel voor UAH-prijzen (₴) en levering binnen 3–5 werkdagen.",
    toUkraineCta: "🇺🇦 Ga naar evminovsboard.kyiv.ua (₴ UAH)",
    toIsraelText:
      "Bestelt u vanuit Israël? Ga naar onze Hebreeuwse pagina (EUR) voor luchtkoerier binnen 9–14 werkdagen.",
    toIsraelCta: "🇮🇱 Ga naar evminov.shop/he/ (Hebreeuws / EUR)",
    dismissAria: "Suggestie voor regionale winkel sluiten",
  },
  uk: {
    toCanadaText:
      "Замовляєте з Канади? Перейдіть до канадського магазину: ціни в CAD, доставка по провінціях та чеки для Extended Health / CRA Line 33099.",
    toCanadaCta: "🇨🇦 Перейти на evminovcanada.com (CAD)",
    toUsaText:
      "Замовляєте зі США? Перейдіть до американського магазину: ціни в USD, підтримка в Glendale CA та інструменти для HSA/FSA LMN.",
    toUsaCta: "🇺🇸 Перейти на evminovusa.com (USD)",
    toEuropeText:
      "Замовляєте з Європи? Перейдіть до європейського магазину: ціни в EUR, пряма доставка за 1–2 тижні та 0% мита ЄС.",
    toEuropeCta: "🇪🇺 Перейти на evminov.shop (EUR)",
    toUkraineText:
      "Замовляєте з України? Перейдіть на український сайт: прямі ціни в гривнях (від 9 550 ₴), доставка 3–5 робочих днів та самовивіз у Києві й Одесі.",
    toUkraineCta: "🇺🇦 Перейти на evminovsboard.kyiv.ua (₴ UAH)",
    toIsraelText:
      "Замовляєте з Ізраїлю? Перейдіть на ізраїльську версію івритом (EUR) з авіадоставкою 9–14 робочих днів і кріпленням під бетон/мамад.",
    toIsraelCta: "🇮🇱 Перейти на evminov.shop/he/ (Ізраїль • EUR)",
    dismissAria: "Закрити підказку регіонального магазину",
  },
  ru: {
    toCanadaText:
      "Заказываете из Канады? Переключитесь на канадский магазин: цены в CAD, доставка по провинциям и чеки для Extended Health / CRA Line 33099.",
    toCanadaCta: "🇨🇦 Перейти на evminovcanada.com (CAD)",
    toUsaText:
      "Заказываете из США? Переключитесь на американский магазин: цены в USD, поддержка в Glendale CA и документы для HSA/FSA LMN.",
    toUsaCta: "🇺🇸 Перейти на evminovusa.com (USD)",
    toEuropeText:
      "Заказываете из Европы? Переключитесь на европейский магазин: цены в EUR, прямая доставка за 1–2 недели и 0% пошлины ЕС.",
    toEuropeCta: "🇪🇺 Перейти на evminov.shop (EUR)",
    toUkraineText:
      "Заказываете из Украины? Переключитесь на украинский сайт: прямые цены в гривнах (от 9 550 ₴), доставка 3–5 рабочих дней и самовывоз в Киеве и Одессе.",
    toUkraineCta: "🇺🇦 Перейти на evminovsboard.kyiv.ua (₴ UAH)",
    toIsraelText:
      "Заказываете из Израиля? Переключитесь на израильскую версию на иврите (EUR) с авиадоставкой 9–14 рабочих дней (TLV).",
    toIsraelCta: "🇮🇱 Перейти на evminov.shop/he/ (Израиль • EUR)",
    dismissAria: "Закрыть подсказку регионального магазина",
  },
};

export function RegionSuggestionBanner({ lang }: { lang: Locale }) {
  const pathname = usePathname() || "/";
  const [suggestedRegion, setSuggestedRegion] = useState<SuggestedDestination | null>(null);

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
        } else if (!IS_UKRAINE && country === "UA") {
          setSuggestedRegion("UA");
        } else if (country === "IL" && (!IS_EUROPE || pathname === "/")) {
          setSuggestedRegion("IL");
        } else if (!IS_EUROPE && EUROPEAN_COUNTRY_CODES.has(country)) {
          setSuggestedRegion("EU");
        } else if ((IS_CANADA || IS_EUROPE || IS_UKRAINE) && country === "US") {
          setSuggestedRegion("US");
        }
      })
      .catch(() => {
        // silent fallback — never block page interaction
      });

    return () => {
      cancelled = true;
    };
  }, [pathname]);

  if (!suggestedRegion) return null;

  const copy = BANNER_COPY[lang];
  const targetHref =
    suggestedRegion === "IL"
      ? `${EU_ORIGIN}/he/`
      : getCrossRegionStoreUrl(pathname, lang, suggestedRegion);
  const targetHreflang =
    suggestedRegion === "IL"
      ? "he-IL"
      : getRegionalHreflang(lang, suggestedRegion);
  const message =
    suggestedRegion === "CA"
      ? copy.toCanadaText
      : suggestedRegion === "EU"
      ? copy.toEuropeText
      : suggestedRegion === "UA"
      ? copy.toUkraineText
      : suggestedRegion === "IL"
      ? copy.toIsraelText
      : copy.toUsaText;
  const ctaLabel =
    suggestedRegion === "CA"
      ? copy.toCanadaCta
      : suggestedRegion === "EU"
      ? copy.toEuropeCta
      : suggestedRegion === "UA"
      ? copy.toUkraineCta
      : suggestedRegion === "IL"
      ? copy.toIsraelCta
      : copy.toUsaCta;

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
      className="fixed bottom-20 left-3 right-3 z-50 rounded-2xl border border-emerald-500/35 bg-[#061224]/95 px-4 py-3 text-xs text-slate-100 shadow-2xl backdrop-blur-md sm:bottom-5 sm:left-auto sm:right-5 sm:max-w-md"
    >
      <div className="flex flex-col gap-2.5">
        <div className="flex items-start justify-between gap-2">
          <div className="flex min-w-0 flex-1 items-start gap-2">
            <Globe2
              className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
              aria-hidden="true"
            />
            <p className="text-[11.5px] leading-snug text-slate-200 sm:text-xs">
              {message}
            </p>
          </div>
          <button
            type="button"
            onClick={handleDismiss}
            aria-label={copy.dismissAria}
            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/15 text-slate-300 transition hover:bg-white/10 hover:text-white"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <a
          href={targetHref}
          hrefLang={targetHreflang}
          data-track-location="geo_suggestion_banner"
          onClick={() =>
            sendGTMEvent("geo_banner_switch", {
              target_region: suggestedRegion,
              locale: lang,
            })
          }
          className="inline-flex min-h-[34px] w-full items-center justify-center gap-1.5 rounded-full bg-emerald-500 px-3 py-1.5 text-[11.5px] font-extrabold text-slate-950 transition hover:bg-emerald-400"
        >
          <span>{ctaLabel}</span>
          <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        </a>
      </div>
    </aside>
  );
}
