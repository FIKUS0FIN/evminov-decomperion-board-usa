"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronLeft,
  ChevronRight,
  Globe,
  Menu,
  MessageCircle,
  ShieldCheck,
  ShoppingCart,
  Truck,
  User,
  X,
} from "lucide-react";
import { TelegramIcon } from "@/components/ui/TelegramIcon";
import { ViberIcon } from "@/components/ui/ViberIcon";
import { MessengerContactMenu } from "@/components/ui/MessengerContactMenu";
import { LanguageSwitcherDropdown } from "@/components/ui/LanguageSwitcherDropdown";
import { HeaderScrollProgressBar } from "@/components/ui/HeaderScrollProgressBar";
import { LOCALE_META, Locale } from "@/i18n/types";
import { getDictionary } from "@/i18n/dictionaries";
import {
  getCrossRegionStoreUrl,
  getLocalizedHref,
  getRegionalHreflang,
} from "@/lib/url";
import {
  ACTIVE_LOCALES,
  EU_WAVE1_LOCALES,
  IS_CANADA,
  IS_EUROPE,
  IS_UKRAINE,
  SITE_REGION,
  type SiteRegion,
} from "@/lib/region-config";
import {
  getRegionalHubStatus,
  resolveVisualRegion,
  type RegionalHubStatus,
} from "@/lib/regional-experience";
import { SITE_CONFIG } from "@/lib/site-config";
import { useHsaSavings } from "@/context/HsaSavingsContext";
import { EvminovBrandLockup } from "@/components/brand/EvminovLogo";
import { HEADER_EXTRA } from "@/i18n/locales/chrome";

interface HeaderLabels {
  estBadge: string;
  barTagline: string;
  whyNotInversion: string;
  boardsPricing: string;
  protocols: string;
  since1996: string;
  clinicsPartners: string;
  spineGoals: string;
  guides: string;
  shipping50: string;
  shippingNoticeBanner: string;
  patientPortal: string;
  findMyAngle: string;
  cartOrder: string;
}

const HEADER_LABELS: Record<Locale, HeaderLabels> = {
  en: {
    estBadge: "ESTABLISHED 1996",
    barTagline: "30 Years of Spine Biomechanics • US, Canada, Europe Direct (1–2w) & Worldwide Shipping • 60-Day Trial",
    whyNotInversion: "Why Not Inversion?",
    boardsPricing: "Boards & Pricing",
    protocols: "Protocols",
    since1996: "Since 1996 Heritage",
    clinicsPartners: "Clinics & Studios",
    spineGoals: "Spine Goals",
    guides: "Guides",
    shipping50: "US, EU & Global Shipping",
    shippingNoticeBanner: "Shipping Update: US & Canada direct orders deliver in ~2 weeks; Europe & UK Direct dispatches in 1–2 weeks ($0 extra); Worldwide air courier in 10–18 days.",
    patientPortal: "Patient Portal",
    findMyAngle: "Find My Angle",
    cartOrder: "Cart",
  },
  es: {
    estBadge: "DESDE 1996",
    barTagline: "30 Años de Biomecánica • Envío EE. UU., Canadá, Europa Directo (1–2 sem.) y Mundial • Prueba 60 Días",
    whyNotInversion: "¿Por qué no inversión?",
    boardsPricing: "Tablas y precios",
    protocols: "Protocolos",
    since1996: "Historia desde 1996",
    clinicsPartners: "Clínicas y estudios",
    spineGoals: "Objetivos",
    guides: "Guías",
    shipping50: "Envíos EE. UU., UE y mundo",
    shippingNoticeBanner: "Aviso de envío: pedidos directos a EE. UU. y Canadá en ~2 semanas; Europa y Reino Unido Directo en 1–2 semanas ($0 extra); envío aéreo mundial en 10–18 días.",
    patientPortal: "Portal del paciente",
    findMyAngle: "Mi ángulo",
    cartOrder: "Pedido",
  },
  fr: {
    estBadge: "FONDÉ EN 1996",
    barTagline: "30 ans de biomécanique • Livraison USA, Canada, Europe Direct (1–2 sem.) & Monde • Essai 60 jours",
    whyNotInversion: "Pourquoi pas l'inversion ?",
    boardsPricing: "Planches & tarifs",
    protocols: "Protocoles",
    since1996: "Héritage 1996",
    clinicsPartners: "Cliniques & studios",
    spineGoals: "Objectifs",
    guides: "Guides",
    shipping50: "Livraison US, UE & monde",
    shippingNoticeBanner: "Info livraison : envoi direct USA & Canada en ~2 semaines ; Europe & Royaume-Uni Direct en 1–2 semaines (0 $ extra) ; courrier aérien mondial en 10–18 jours.",
    patientPortal: "Portail patient",
    findMyAngle: "Mon angle",
    cartOrder: "Panier",
  },
  de: {
    estBadge: "SEIT 1996",
    barTagline: "30 Jahre Wirbelsäulen-Biomechanik • USA, Kanada, Europa Direkt (1–2 Wo.) & Weltweit • 60 Tage Test",
    whyNotInversion: "Warum keine Inversion?",
    boardsPricing: "Boards & Preise",
    protocols: "Protokolle",
    since1996: "Tradition seit 1996",
    clinicsPartners: "Praxen & Studios",
    spineGoals: "Rückenziele",
    guides: "Ratgeber",
    shipping50: "EU-, US- & Weltversand",
    shippingNoticeBanner: "Versandhinweis: Europa & UK Direktversand in 1–2 Wochen ($0 Aufpreis); USA & Kanada ca. 2 Wochen; weltweiter Luftkurier in 10–18 Werktagen.",
    patientPortal: "Patientenportal",
    findMyAngle: "Mein Winkel",
    cartOrder: "Warenkorb",
  },
  pl: {
    estBadge: "OD 1996 ROKU",
    barTagline: "30 lat biomechaniki kręgosłupa • Polska i UE Direct (1–2 tyg., 0 $ dopłaty), USA, Kanada i świat • 60 dni testu",
    whyNotInversion: "Dlaczego nie inwersja?",
    boardsPricing: "Deski i cennik",
    protocols: "Protokoły",
    since1996: "Dziedzictwo 1996",
    clinicsPartners: "Kliniki i studia",
    spineGoals: "Programy",
    guides: "Poradniki",
    shipping50: "Wysyłka Polska, UE i świat",
    shippingNoticeBanner: "Dostawa: do Polski, UE i UK bezpośrednio z zakładu w 1–2 tygodnie (0 $ dopłaty); USA i Kanada w ~2 tygodnie; kurier lotniczy na cały świat w 10–18 dni.",
    patientPortal: "Portal pacjenta",
    findMyAngle: "Mój kąt",
    cartOrder: "Koszyk",
  },
  nl: {
    estBadge: "SINDS 1996",
    barTagline: "30 jaar wervelkolom-biomechanica • NL, België & EU Direct (1–2 wk, $0 toeslag), VS, Canada & wereldwijd • 60 dagen test",
    whyNotInversion: "Waarom geen inversie?",
    boardsPricing: "Borden & prijzen",
    protocols: "Protocollen",
    since1996: "Erfgoed 1996",
    clinicsPartners: "Klinieken & studio's",
    spineGoals: "Rugdoelen",
    guides: "Gidsen",
    shipping50: "Verzending NL, EU & wereld",
    shippingNoticeBanner: "Verzendupdate: Nederland, België & EU Direct in 1–2 weken ($0 extra); VS & Canada in ~2 weken; wereldwijde luchtkoerier in 10–18 werkdagen.",
    patientPortal: "Patiëntenportaal",
    findMyAngle: "Mijn hoek",
    cartOrder: "Winkelwagen",
  },
  uk: {
    estBadge: "З 1996 РОКУ",
    barTagline: "30 років методики Євмінова • США, Канада, Європа Direct (1–2 тиж.) та весь світ • 60 днів тесту",
    whyNotInversion: "Чому не інверсія?",
    boardsPricing: "Дошки та ціни",
    protocols: "Протоколи",
    since1996: "Спадщина з 1996",
    clinicsPartners: "Клінікам і студіям",
    spineGoals: "Програми",
    guides: "Гайди",
    shipping50: "Доставка США, ЄС і світ",
    shippingNoticeBanner: "Доставка: пряма відправка в Польщу, ЄС та Британію за 1–2 тижні ($0 доплати); США і Канада ~2 тижні; світова авіадоставка за 10–18 днів.",
    patientPortal: "Кабінет пацієнта",
    findMyAngle: "Мій кут",
    cartOrder: "Кошик",
  },
  ru: {
    estBadge: "С 1996 ГОДА",
    barTagline: "30 лет методики Евминова • США, Канада, Европа Direct (1–2 нед.) и весь мир • 60 дней теста",
    whyNotInversion: "Почему не инверсия?",
    boardsPricing: "Доски и цены",
    protocols: "Протоколы",
    since1996: "Наследие с 1996",
    clinicsPartners: "Клиникам и студиям",
    spineGoals: "Программы",
    guides: "Статьи",
    shipping50: "Доставка США, ЕС и мир",
    shippingNoticeBanner: "Доставка: прямая отправка в Польшу, ЕС и Великобританию за 1–2 недели ($0 доплаты); США и Канада ~2 недели; мировая авиадоставка за 10–18 дней.",
    patientPortal: "Кабинет пациента",
    findMyAngle: "Мой угол",
    cartOrder: "Корзина",
  },
};

const CANADA_BAR_OVERRIDES: Record<
  Locale,
  { barTagline: string; shippingNav: string }
> = {
  en: {
    barTagline: "30 Years of Spine Biomechanics • Canada-Wide (CAD), EU Direct (1–2w) & Global • 60-Day Trial",
    shippingNav: "Canada & Global Shipping",
  },
  es: {
    barTagline: "30 Años de Biomecánica • Envío a Todo Canadá (CAD), UE (1–2 sem.) y Mundo • Prueba 60 Días",
    shippingNav: "Envíos Canadá y Mundo",
  },
  fr: {
    barTagline: "30 Ans de Biomécanique • Livraison Canada (CAD), UE Direct (1–2 sem.) & Monde • Essai 60 Jours",
    shippingNav: "Livraison Canada & Monde",
  },
  de: {
    barTagline: "30 Jahre Wirbelsäulen-Biomechanik • Kanadaweit (CAD), EU Direkt (1–2 Wo.) & Weltweit • 60 Tage Test",
    shippingNav: "Kanada- & Weltversand",
  },
  pl: {
    barTagline: "30 lat biomechaniki kręgosłupa • Cała Kanada (CAD), Polska/UE Direct (1–2 tyg.) i Świat • 60 dni testu",
    shippingNav: "Wysyłka Kanada i Świat",
  },
  nl: {
    barTagline: "30 jaar wervelkolom-biomechanica • Heel Canada (CAD), NL/EU Direct (1–2 wk) & Wereldwijd • 60 dagen test",
    shippingNav: "Verzending Canada & Wereld",
  },
  uk: {
    barTagline: "30 років методики Євмінова • Вся Канада (CAD), ЄС Direct (1–2 тиж.) та Весь світ • 60 днів тесту",
    shippingNav: "Доставка Канада і Світ",
  },
  ru: {
    barTagline: "30 лет методики Евминова • Вся Канада (CAD), ЕС Direct (1–2 нед.) и Весь мир • 60 дней теста",
    shippingNav: "Доставка Канада и Мир",
  },
};

const EUROPE_BAR_OVERRIDES: Record<
  Locale,
  { barTagline: string; shippingNav: string; dutyPill: string; shippingBanner: string }
> = {
  en: {
    barTagline: "30 Years of Spine Biomechanics • EU Direct (1–2 Weeks, 0% EU Duty) • EUR Pricing • 60-Day Trial",
    shippingNav: "Europe & UK Shipping",
    dutyPill: "0% EU Duty • 1–2 Wks Direct",
    shippingBanner: "Europe Direct Shipping: 1–2 weeks across EU (27) & UK (€0 extra shipping, 0% EU customs duty HS 9506.91) • 60-day home trial.",
  },
  es: {
    barTagline: "30 Años de Biomecánica • Envío Directo UE (1–2 sem., 0% Arancel) • Precios EUR • 60 Días",
    shippingNav: "Envíos España y UE",
    dutyPill: "0% Arancel UE • 1–2 Sem.",
    shippingBanner: "Envío Directo Europa: 1–2 semanas en España, UE (27) y Reino Unido (0 € envío extra, 0 % arancel UE HS 9506.91) • 60 días de prueba.",
  },
  fr: {
    barTagline: "30 Ans de Biomécanique • Livraison Directe UE (1–2 sem., 0% Douane) • Prix EUR • Essai 60j",
    shippingNav: "Livraison France & UE",
    dutyPill: "0% Douane UE • 1–2 Sem.",
    shippingBanner: "Expédition Directe Europe : 1–2 semaines en France, Belgique, UE & UK (0 € de frais en sus, 0 % douane UE SH 9506.91) • Essai 60 jours.",
  },
  de: {
    barTagline: "30 Jahre Wirbelsäulen-Biomechanik • EU Direkt (1–2 Wo., 0% EU-Zoll) • EUR-Preise • 60 Tage Test",
    shippingNav: "DE, AT, CH & EU-Versand",
    dutyPill: "0% EU-Zoll • 1–2 Wo.",
    shippingBanner: "EU-Direktversand ab Werk: 1–2 Wochen nach Deutschland, Österreich, Schweiz & EU (€0 Aufpreis, 0 % EU-Zoll HS 9506.91) • 60 Tage Heimtest.",
  },
  pl: {
    barTagline: "30 lat biomechaniki kręgosłupa • Polska & UE Direct (1–2 tyg., 0% cła) • Ceny EUR • 60 dni testu",
    shippingNav: "Wysyłka Polska i UE",
    dutyPill: "0% Cła UE • 1–2 Tyg.",
    shippingBanner: "Wysyłka Direct do Polski i UE: 1–2 tygodnie przez Nova Post, DHL i DPD (€0 dopłaty, 0% cła UE HS 9506.91) • 60 dni testu w domu.",
  },
  nl: {
    barTagline: "30 jaar wervelkolom-biomechanica • NL, BE & EU Direct (1–2 wk, 0% rechten) • EUR • 60 dagen test",
    shippingNav: "Verzending NL, BE & EU",
    dutyPill: "0% EU-Rechten • 1–2 Wk",
    shippingBanner: "EU Direct-levering: 1–2 weken naar Nederland, België & heel Europa (€0 extra, 0% EU-invoerrechten HS 9506.91) • 60 dagen proef.",
  },
  uk: {
    barTagline: "30 років методики Євмінова • Доставка по ЄС (1–2 тижні, 0% мита) • Ціни в EUR • 60 днів",
    shippingNav: "Доставка ЄС і Британія",
    dutyPill: "0% Мита ЄС • 1–2 тижні",
    shippingBanner: "Пряма доставка по Європі: 1–2 тижні у Польщу, Німеччину, Нідерланди, Францію, Іспанію та весь ЄС (0 € доплати, 0% мита HS 9506.91).",
  },
  ru: {
    barTagline: "30 лет методики Евминова • Доставка по ЕС (1–2 недели, 0% пошлины) • Цены в EUR • 60 дней",
    shippingNav: "Доставка ЕС и Европа",
    dutyPill: "0% Пошлины ЕС • 1–2 нед.",
    shippingBanner: "Прямая доставка по Европе: 1–2 недели в Германию, Польшу, Нидерланды, Францию, Испанию и весь ЕС (0 € доплаты, 0% пошлины HS 9506.91).",
  },
};

const UKRAINE_BAR_OVERRIDES: Record<
  "uk" | "ru",
  { barTagline: string; shippingNav: string; dutyPill: string; shippingBanner: string }
> = {
  uk: {
    barTagline: "30 років методики Євмінова • Ціни в гривнях (₴ UAH) • Доставка 3–5 робочих днів • Гарантія 1 рік",
    shippingNav: "Доставка по Україні",
    dutyPill: "Доставка 3–5 роб. дн. • Київ",
    shippingBanner: "Офіційний Профілактор Євмінова від виробника (цільні й розбірні моделі): доставка по Україні за 3–5 робочих днів, самовивіз у Києві та Одесі, 60 днів тесту.",
  },
  ru: {
    barTagline: "30 лет методики Евминова • Цены в гривнах (₴ UAH) • Доставка 3–5 рабочих дней • Гарантия 1 год",
    shippingNav: "Доставка по Украине",
    dutyPill: "Доставка 3–5 раб. дн. • Киев",
    shippingBanner: "Официальный Профилактор Евминова от производителя (цельные и разборные модели): доставка по Украине за 3–5 рабочих дней, самовывоз в Киеве и Одессе, 60 дней теста.",
  },
};

export function Header({ lang }: { lang: Locale }) {
  const dict = getDictionary(lang);
  const hl = HEADER_LABELS[lang];
  const uaOverride = IS_UKRAINE ? UKRAINE_BAR_OVERRIDES[lang === "ru" ? "ru" : "uk"] : null;
  const euOverride = IS_EUROPE ? EUROPE_BAR_OVERRIDES[lang] : null;
  const caOverride = IS_CANADA ? CANADA_BAR_OVERRIDES[lang] : null;
  const barTagline = uaOverride
    ? uaOverride.barTagline
    : euOverride
    ? euOverride.barTagline
    : caOverride
    ? caOverride.barTagline
    : hl.barTagline;
  const shippingNavLabel = uaOverride
    ? uaOverride.shippingNav
    : euOverride
    ? euOverride.shippingNav
    : caOverride
    ? caOverride.shippingNav
    : hl.shipping50;
  const shippingBannerText = uaOverride
    ? uaOverride.shippingBanner
    : euOverride
    ? euOverride.shippingBanner
    : hl.shippingNoticeBanner;
  const hx = HEADER_EXTRA[lang];
  const pathname = usePathname() || "/";
  const safePathname =
    pathname.startsWith("/_not-found") || pathname.startsWith("/404")
      ? "/"
      : pathname;
  const usStoreHref = getCrossRegionStoreUrl(safePathname, lang, "US");
  const caStoreHref = getCrossRegionStoreUrl(safePathname, lang, "CA");
  const euStoreHref = getCrossRegionStoreUrl(safePathname, lang, "EU");
  const uaStoreHref = getCrossRegionStoreUrl(safePathname, lang, "UA");
  const sisterLinks: Array<{ region: SiteRegion; href: string; label: string }> = IS_UKRAINE
    ? [
        { region: "EU", href: euStoreHref, label: "🇪🇺 EU (EUR)" },
        { region: "US", href: usStoreHref, label: "🇺🇸 USA (USD)" },
        { region: "CA", href: caStoreHref, label: "🇨🇦 CA (CAD)" },
      ]
    : IS_EUROPE
    ? [
        { region: "UA", href: uaStoreHref, label: "🇺🇦 UA (₴)" },
        { region: "US", href: usStoreHref, label: "🇺🇸 USA (USD)" },
        { region: "CA", href: caStoreHref, label: "🇨🇦 CA (CAD)" },
      ]
    : IS_CANADA
    ? [
        { region: "US", href: usStoreHref, label: "🇺🇸 USA (USD)" },
        { region: "EU", href: euStoreHref, label: "🇪🇺 EU (EUR)" },
        { region: "UA", href: uaStoreHref, label: "🇺🇦 UA (₴)" },
      ]
    : [
        { region: "CA", href: caStoreHref, label: "🇨🇦 CA (CAD)" },
        { region: "EU", href: euStoreHref, label: "🇪🇺 EU (EUR)" },
        { region: "UA", href: uaStoreHref, label: "🇺🇦 UA (₴)" },
      ];
  const [mobileOpen, setMobileOpen] = useState(false);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [hubStatus, setHubStatus] = useState<RegionalHubStatus | null>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setHubStatus(getRegionalHubStatus(resolveVisualRegion(SITE_REGION, lang)));
  }, [lang]);
  const { applyHsaSavings, toggleHsaSavings } = useHsaSavings();

  const isStateDetailPage = /^\/shipping\/[^/]+\/?$/.test(safePathname);
  const switchBasePath = isStateDetailPage ? "/shipping/" : safePathname;

  const navLinks = [
    {
      label: hl.whyNotInversion,
      href: getLocalizedHref("/compare/evminov-vs-inversion-table/", lang),
      highlight: false,
    },
    {
      label: hl.boardsPricing,
      href: getLocalizedHref("/products/", lang),
      highlight: false,
    },
    {
      label: hl.since1996,
      href: getLocalizedHref("/centers/", lang),
      highlight: true,
    },
    {
      label: hl.clinicsPartners,
      href: getLocalizedHref("/clinics/", lang),
      highlight: false,
    },
    {
      label: hl.spineGoals,
      href: getLocalizedHref("/conditions/", lang),
      highlight: false,
    },
    {
      label: hl.guides,
      href: getLocalizedHref("/guides/", lang),
      highlight: false,
    },
    {
      label: shippingNavLabel,
      href: getLocalizedHref("/shipping/", lang),
      highlight: false,
    },
  ];

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  // Update chevron visibility for horizontal scrollable nav
  const syncScrollChevrons = () => {
    const el = navRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  };

  useEffect(() => {
    const rafId = window.requestAnimationFrame(syncScrollChevrons);
    window.addEventListener("resize", syncScrollChevrons, { passive: true });
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", syncScrollChevrons);
    };
  }, [lang]);

  // Subtle shadow elevation on sticky header when scrolled
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        raf = 0;
        setIsScrolled(window.scrollY > 24);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  const scrollNavBy = (delta: number) => {
    navRef.current?.scrollBy({ left: delta, behavior: "smooth" });
  };

  return (
    <>
      {/* Top Announcement & Heritage Trust Bar (single compact row on mobile, full bar on desktop) */}
      <aside
        aria-label={hx.heritageBarAria}
        className="relative z-[60] border-b border-white/10 bg-[#0B1628] text-white"
      >
        <div className="mx-auto flex min-h-[36px] max-w-[1400px] items-center justify-between gap-2 px-3 py-1.5 text-[11px] sm:px-4 sm:py-2 sm:text-xs md:h-10">
          <div className="hidden min-w-0 flex-1 items-center gap-2 md:flex">
            <span className="shrink-0 font-extrabold tracking-[0.05em] text-[#34D399]">
              {hl.estBadge}
            </span>
            <span className="text-white/30" aria-hidden="true">
              •
            </span>
            <span className="truncate font-medium text-slate-200">
              {barTagline}
            </span>
            {hubStatus && (
              <span className="hidden xl:inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-[10px] font-semibold text-slate-200">
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    hubStatus.isOnline ? "bg-emerald-400 animate-pulse" : "bg-amber-400"
                  }`}
                />
                <span>
                  {hubStatus.hubCity} • {hubStatus.localTime24} {hubStatus.timezoneLabel}
                </span>
              </span>
            )}
          </div>

          <div className="flex w-full items-center justify-between gap-2 md:w-auto md:justify-end md:gap-2.5">
            {/* Compact Sister Regional Store Pills */}
            <div className="hidden sm:flex shrink-0 items-center gap-1.5">
              {sisterLinks.map((s) => (
                <a
                  key={s.region}
                  href={s.href}
                  hrefLang={getRegionalHreflang(lang, s.region)}
                  data-track-location="header_store_switch"
                  className="inline-flex min-h-[28px] shrink-0 items-center gap-1 rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-[11px] font-bold text-slate-200 transition hover:border-emerald-400/50 hover:bg-white/10 hover:text-white"
                >
                  <span>{s.label}</span>
                </a>
              ))}
            </div>

            {(IS_EUROPE && euOverride) || (IS_UKRAINE && uaOverride) ? (
              <Link
                href={getLocalizedHref("/shipping/", lang)}
                className="inline-flex min-h-[30px] shrink-0 items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300 transition hover:bg-emerald-500/20"
              >
                <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                <span>{(uaOverride || euOverride)!.dutyPill}</span>
              </Link>
            ) : (
              /* Compact HSA/FSA ~30% Toggle Pill */
              <button
                type="button"
                onClick={toggleHsaSavings}
                aria-pressed={applyHsaSavings}
                className="inline-flex min-h-[30px] shrink-0 items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300 transition hover:bg-emerald-500/20"
              >
                <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                <span className="hidden sm:inline">
                  {applyHsaSavings ? hx.hsaOnShort : dict.nav.hsaToggleLabel}
                </span>
                <span className="sm:hidden">{hx.hsaMobileShort}</span>
                <span
                  className={`inline-block h-3.5 w-6 rounded-full p-0.5 transition-colors ${
                    applyHsaSavings ? "bg-emerald-400" : "bg-slate-600"
                  }`}
                >
                  <span
                    className={`block h-2.5 w-2.5 rounded-full bg-white transition-transform ${
                      applyHsaSavings ? "translate-x-2.5" : "translate-x-0"
                    }`}
                  />
                </span>
              </button>
            )}

            {/* Mobile Language Dropdown (< md) */}
            <div className="md:hidden">
              <LanguageSwitcherDropdown
                lang={lang}
                switchBasePath={switchBasePath}
                variant="topbar"
                ariaLabel={hx.langSwitcherAria}
                languageLabel={hx.languageLabel}
                moreLanguagesLabel={hx.moreLanguagesLabel}
              />
            </div>

            {/* Desktop Active Language Switcher (md+) */}
            <nav
              aria-label={hx.langSwitcherAria}
              className="no-scrollbar hidden min-w-0 items-center gap-0.5 overflow-x-auto md:flex"
            >
              <Globe
                className="mr-1 hidden h-3.5 w-3.5 shrink-0 text-slate-400 sm:block"
                aria-hidden="true"
              />
              {ACTIVE_LOCALES.map((loc) => {
                const active = loc === lang;
                return (
                  <a
                    key={loc}
                    href={getLocalizedHref(switchBasePath, loc)}
                    hrefLang={getRegionalHreflang(loc)}
                    data-track-event="language_switch"
                    data-track-locale={loc}
                    data-track-location="header_lang"
                    className={`shrink-0 rounded px-1.5 py-1 text-[11px] font-bold transition ${
                      active
                        ? "bg-emerald-500 text-slate-950"
                        : "text-slate-300 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {LOCALE_META[loc].shortLabel}
                  </a>
                );
              })}
              {IS_EUROPE &&
                EU_WAVE1_LOCALES.map((wLoc) => {
                  const waveLabel = { it: "IT", cs: "CS", sk: "SK", ro: "RO", pt: "PT", sv: "SV", hu: "HU", he: "HE" } as const;
                  const waveHreflang = {
                    it: "it-IT",
                    cs: "cs-CZ",
                    sk: "sk-SK",
                    ro: "ro-RO",
                    pt: "pt-PT",
                    sv: "sv-SE",
                    hu: "hu-HU",
                    he: "he-IL",
                  } as const;
                  return (
                    <a
                      key={wLoc}
                      href={`/${wLoc}/`}
                      hrefLang={waveHreflang[wLoc]}
                      data-track-event="language_switch"
                      data-track-locale={wLoc}
                      data-track-location="header_lang"
                      className="shrink-0 rounded px-1.5 py-1 text-[11px] font-bold text-slate-300 transition hover:bg-white/10 hover:text-white"
                    >
                      {waveLabel[wLoc]}
                    </a>
                  );
                })}
            </nav>
          </div>
        </div>
      </aside>

      {/* Main White Sticky Header (pinned top-0 with scrolled glass elevation & emerald glow) */}
      <header
        className={`sticky top-0 z-50 border-b backdrop-blur-xl transition-all duration-200 ${
          isScrolled
            ? "border-emerald-500/25 bg-white/95 shadow-[0_6px_24px_-4px_rgba(11,19,43,0.12),0_1px_4px_rgba(16,185,129,0.08)]"
            : "border-slate-200/90 bg-white/95 shadow-[0_1px_12px_rgba(11,31,58,0.05)]"
        }`}
      >
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-2 px-3 py-2 sm:gap-3 sm:px-4 sm:py-2.5">
          {/* Official Evminov Monogram + Wordmark */}
          <Link
            href={getLocalizedHref("/", lang)}
            aria-label={hx.homeAria}
            className="shrink-0 rounded-xl py-0.5 focus-visible:outline-teal-700"
          >
            <EvminovBrandLockup size={38} />
          </Link>

          {/* Center Horizontal Scrollable Navigation with Circular Chevron Arrows ("Птички") */}
          <div className="relative hidden min-w-0 flex-1 items-center lg:flex">
            <button
              type="button"
              onClick={() => scrollNavBy(-200)}
              aria-label={hx.scrollLeftAria}
              aria-hidden={!canScrollLeft}
              tabIndex={canScrollLeft ? 0 : -1}
              className={`absolute left-0 z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-slate-600 shadow-sm transition-opacity hover:border-slate-300 hover:text-slate-950 ${
                canScrollLeft ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <nav
              ref={navRef}
              onScroll={syncScrollChevrons}
              aria-label={hx.primaryNavAria}
              className="no-scrollbar flex items-center gap-1 overflow-x-auto scroll-smooth px-1"
            >
              {navLinks.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`whitespace-nowrap rounded-lg px-3 py-2 text-[13.5px] transition-colors ${
                      item.highlight
                        ? "font-bold text-emerald-700 hover:bg-emerald-50"
                        : isActive
                        ? "bg-slate-100 font-bold text-[#0B1F3A]"
                        : "font-medium text-slate-600 hover:bg-slate-50 hover:text-[#0B1F3A]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <button
              type="button"
              onClick={() => scrollNavBy(200)}
              aria-label={hx.scrollRightAria}
              aria-hidden={!canScrollRight}
              tabIndex={canScrollRight ? 0 : -1}
              className={`absolute right-0 z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-slate-600 shadow-sm transition-opacity hover:border-slate-300 hover:text-slate-950 ${
                canScrollRight ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          {/* Right Action Pills: Grouped Messengers + Patient Portal + Find My Angle + Cart/Order */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            {/* Grouped Telegram / WhatsApp / Viber / Phone Menu */}
            <MessengerContactMenu lang={lang} variant="header" />

            {/* Patient Portal Outlined Pill */}
            <Link
              href={getLocalizedHref("/portal/", lang)}
              aria-label={hl.patientPortal}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-slate-200 bg-white px-2.5 py-2 text-xs font-bold text-[#0B1F3A] shadow-xs transition hover:border-emerald-500/60 hover:bg-emerald-50/40 sm:px-3.5 sm:text-[13px]"
            >
              <User className="h-4 w-4 shrink-0 text-emerald-600" />
              <span className="hidden sm:inline">{hl.patientPortal}</span>
              <span className="hidden min-[380px]:inline sm:hidden">{hx.portalShort}</span>
            </Link>

            {/* Find My Angle Pill */}
            <Link
              href={getLocalizedHref("/calculator/", lang)}
              className="hidden xl:inline-flex items-center rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-[13px] font-bold text-[#0B1F3A] shadow-xs transition hover:border-slate-300 hover:bg-slate-50"
            >
              {hl.findMyAngle}
            </Link>

            {/* Cart / Order Soft Pill */}
            <Link
              href={getLocalizedHref("/order/", lang)}
              rel="nofollow"
              aria-label={hl.cartOrder}
              data-track-location="header_cart"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#EFF3F8] px-3 py-2 text-xs font-extrabold text-[#0B1F3A] transition hover:bg-[#0B1F3A] hover:text-white sm:px-4 sm:text-[13px]"
            >
              <ShoppingCart className="h-4 w-4 shrink-0" />
              <span className="hidden min-[410px]:inline">{hl.cartOrder}</span>
            </Link>

            {/* Mobile Hamburger Trigger (WCAG 44x44px touch target) */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={hx.toggleMenuAria}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* High-Visibility Clinical Scroll Progress Bar */}
        <HeaderScrollProgressBar />

        {/* Mobile Clinical Directory Drawer (scrollable within dvh, clears bottom mobile dock) */}
        {mobileOpen && (
          <div className="max-h-[calc(100dvh-104px)] overflow-y-auto overscroll-contain border-t border-slate-200 bg-white px-4 pb-28 pt-4 shadow-2xl lg:hidden">
            {/* Quick Action Cards */}
            <div className="mb-4 grid grid-cols-2 gap-2.5">
              <Link
                href={getLocalizedHref("/centers/", lang)}
                onClick={() => setMobileOpen(false)}
                className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-3"
              >
                <p className="text-xs font-extrabold text-emerald-900">{hl.since1996}</p>
                <p className="mt-0.5 text-[11px] text-emerald-700">{hx.mobileSince1996Sub}</p>
              </Link>
              <Link
                href={getLocalizedHref("/portal/", lang)}
                onClick={() => setMobileOpen(false)}
                className="rounded-2xl border border-sky-200 bg-sky-50/70 p-3"
              >
                <p className="text-xs font-extrabold text-[#0B1F3A]">{hl.patientPortal}</p>
                <p className="mt-0.5 text-[11px] text-slate-600">{hx.mobilePortalSub}</p>
              </Link>
            </div>

            <nav aria-label={hx.mobileNavAria} className="flex flex-col gap-1">
              {navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex min-h-[44px] items-center rounded-xl px-3.5 py-2.5 text-sm font-semibold ${
                    item.highlight
                      ? "bg-emerald-50 text-emerald-800"
                      : "text-slate-800 hover:bg-slate-50"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href={getLocalizedHref("/calculator/", lang)}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50"
              >
                {hl.findMyAngle}
              </Link>
            </nav>

            <div className="mt-4 flex flex-col gap-3 border-t border-slate-100 pt-4">
              <LanguageSwitcherDropdown
                lang={lang}
                switchBasePath={switchBasePath}
                variant="drawer"
                ariaLabel={hx.langSwitcherAria}
                languageLabel={hx.languageLabel}
                moreLanguagesLabel={hx.moreLanguagesLabel}
                onSelect={() => setMobileOpen(false)}
              />

              <div className="space-y-1.5">
                <p className="px-1 text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
                  {hx.storeRegionLabel}
                </p>
                <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                <a
                  href={usStoreHref}
                  hrefLang={getRegionalHreflang(lang, "US")}
                  aria-current={!IS_CANADA && !IS_EUROPE && !IS_UKRAINE ? "true" : undefined}
                  data-track-location="header_store_switch"
                  className={`flex min-h-[44px] items-center justify-center rounded-xl border px-2 text-[11px] font-extrabold transition ${
                    !IS_CANADA && !IS_EUROPE && !IS_UKRAINE
                      ? "border-emerald-500 bg-emerald-50 text-emerald-900"
                      : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  🇺🇸 USA
                </a>
                <a
                  href={caStoreHref}
                  hrefLang={getRegionalHreflang(lang, "CA")}
                  aria-current={IS_CANADA ? "true" : undefined}
                  data-track-location="header_store_switch"
                  className={`flex min-h-[44px] items-center justify-center rounded-xl border px-2 text-[11px] font-extrabold transition ${
                    IS_CANADA
                      ? "border-emerald-500 bg-emerald-50 text-emerald-900"
                      : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  🇨🇦 Canada
                </a>
                <a
                  href={euStoreHref}
                  hrefLang={getRegionalHreflang(lang, "EU")}
                  aria-current={IS_EUROPE ? "true" : undefined}
                  data-track-location="header_store_switch"
                  className={`flex min-h-[44px] items-center justify-center rounded-xl border px-2 text-[11px] font-extrabold transition ${
                    IS_EUROPE
                      ? "border-emerald-500 bg-emerald-50 text-emerald-900"
                      : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  🇪🇺 Europe
                </a>
                <a
                  href={uaStoreHref}
                  hrefLang={getRegionalHreflang(lang, "UA")}
                  aria-current={IS_UKRAINE ? "true" : undefined}
                  data-track-location="header_store_switch"
                  className={`flex min-h-[44px] items-center justify-center rounded-xl border px-2 text-[11px] font-extrabold transition ${
                    IS_UKRAINE
                      ? "border-emerald-500 bg-emerald-50 text-emerald-900"
                      : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  🇺🇦 Україна
                </a>
                </div>
              </div>
              <div
                className={`grid gap-2 ${
                  SITE_CONFIG.viberHref ? "grid-cols-3" : "grid-cols-2"
                }`}
              >
                <a
                  href={SITE_CONFIG.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track-location="mobile_drawer"
                  className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl bg-[#16A34A] px-2.5 py-2.5 text-xs font-extrabold text-white shadow-sm hover:bg-emerald-700 sm:text-sm"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={SITE_CONFIG.telegramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track-location="mobile_drawer_telegram"
                  className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl bg-[#229ED9] px-2.5 py-2.5 text-xs font-extrabold text-white shadow-sm hover:bg-[#1b8cc2] sm:text-sm"
                >
                  <TelegramIcon className="h-4 w-4 shrink-0" />
                  <span>Telegram</span>
                </a>
                {SITE_CONFIG.viberHref && (
                  <a
                    href={SITE_CONFIG.viberHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-track-location="mobile_drawer_viber"
                    className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl bg-[#7360F2] px-2.5 py-2.5 text-xs font-extrabold text-white shadow-sm hover:bg-[#5e4ad6] sm:text-sm"
                  >
                    <ViberIcon className="h-4 w-4 shrink-0" />
                    <span>Viber</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Current US & Canada 2-Week Shipping Schedule Notice Banner */}
      <Link
        href={getLocalizedHref("/shipping/", lang)}
        data-track-location="header_shipping_banner"
        className="block border-b border-amber-200/80 bg-gradient-to-r from-amber-50 via-emerald-50/60 to-amber-50 text-slate-900 transition hover:from-amber-100/80 hover:via-emerald-100/70 hover:to-amber-100/80"
      >
        <div className="mx-auto flex min-h-[38px] max-w-[1400px] items-start justify-center gap-2 px-3 py-1.5 text-left text-[11px] font-semibold leading-snug sm:min-h-[36px] sm:items-center sm:px-4 sm:py-2 sm:text-center sm:text-xs">
          <Truck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-700 sm:mt-0" aria-hidden="true" />
          <span>{shippingBannerText}</span>
          <ChevronRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-700 sm:mt-0" aria-hidden="true" />
        </div>
      </Link>
    </>
  );
}
