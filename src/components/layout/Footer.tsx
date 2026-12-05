"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  Award,
  CheckCircle2,
  CreditCard,
  Instagram,
  Lock,
  Mail,
  MapPin,
  MessageCircle,
  Shield,
  ShieldCheck,
  Star,
  Truck,
  Youtube,
} from "lucide-react";
import { TelegramIcon } from "@/components/ui/TelegramIcon";
import { ViberIcon } from "@/components/ui/ViberIcon";
import { Locale } from "@/i18n/types";
import { getDictionary } from "@/i18n/dictionaries";
import {
  getCrossRegionStoreUrl,
  getLocalizedHref,
  getRegionalHreflang,
} from "@/lib/url";
import { IS_CANADA, IS_EUROPE, IS_ONLINE_PAYMENT_LIVE, IS_UKRAINE } from "@/lib/region-config";
import { SITE_CONFIG } from "@/lib/site-config";
import { PRODUCTS } from "@/data/products";
import { openCookieSettings } from "@/lib/consent";
import { EvminovBrandLockup } from "@/components/brand/EvminovLogo";
import { getFooterContent } from "@/i18n/locales/chrome";

const OPERATOR_LINE: Record<Locale, string> = {
  en: "Operated by Apex Root LLC • 4525 San Fernando Rd, Unit H, Glendale, CA 91204, USA",
  es: "Operado por Apex Root LLC • 4525 San Fernando Rd, Unit H, Glendale, CA 91204, USA",
  fr: "Exploité par Apex Root LLC • 4525 San Fernando Rd, Unit H, Glendale, CA 91204, USA",
  de: "Betrieben von Apex Root LLC • 4525 San Fernando Rd, Unit H, Glendale, CA 91204, USA",
  pl: "Operator: Apex Root LLC • 4525 San Fernando Rd, Unit H, Glendale, CA 91204, USA",
  nl: "Beheerd door Apex Root LLC • 4525 San Fernando Rd, Unit H, Glendale, CA 91204, USA",
  uk: "Оператор у США та Канаді: Apex Root LLC • 4525 San Fernando Rd, Unit H, Glendale, CA 91204, USA",
  ru: "Оператор в США и Канаде: Apex Root LLC • 4525 San Fernando Rd, Unit H, Glendale, CA 91204, USA",
};

const REGION_SWITCHER_COPY: Record<
  Locale,
  { label: string; usStore: string; caStore: string; euStore: string; uaStore: string }
> = {
  en: {
    label: "Official Regional Stores:",
    usStore: "🇺🇸 United States • evminovusa.com (USD)",
    caStore: "🇨🇦 Canada • evminovcanada.com (CAD)",
    euStore: "🇪🇺 Europe & UK • evminov.shop (EUR)",
    uaStore: "🇺🇦 Ukraine • evminovsboard.kyiv.ua (₴ UAH)",
  },
  es: {
    label: "Tiendas oficiales regionales:",
    usStore: "🇺🇸 EE. UU. • evminovusa.com (USD)",
    caStore: "🇨🇦 Canadá • evminovcanada.com (CAD)",
    euStore: "🇪🇺 Europa y España • evminov.shop (EUR)",
    uaStore: "🇺🇦 Ucrania • evminovsboard.kyiv.ua (₴ UAH)",
  },
  fr: {
    label: "Boutiques officielles régionales :",
    usStore: "🇺🇸 États-Unis • evminovusa.com (USD)",
    caStore: "🇨🇦 Canada • evminovcanada.com (CAD)",
    euStore: "🇪🇺 Europe & France • evminov.shop (EUR)",
    uaStore: "🇺🇦 Ukraine • evminovsboard.kyiv.ua (₴ UAH)",
  },
  de: {
    label: "Offizielle Regional-Shops:",
    usStore: "🇺🇸 USA • evminovusa.com (USD)",
    caStore: "🇨🇦 Kanada • evminovcanada.com (CAD)",
    euStore: "🇪🇺 Europa & DE/AT/CH • evminov.shop (EUR)",
    uaStore: "🇺🇦 Ukraine • evminovsboard.kyiv.ua (₴ UAH)",
  },
  pl: {
    label: "Oficjalne sklepy regionalne:",
    usStore: "🇺🇸 USA • evminovusa.com (USD)",
    caStore: "🇨🇦 Kanada • evminovcanada.com (CAD)",
    euStore: "🇪🇺 Polska i Europa • evminov.shop (EUR)",
    uaStore: "🇺🇦 Ukraina • evminovsboard.kyiv.ua (₴ UAH)",
  },
  nl: {
    label: "Officiële regionale winkels:",
    usStore: "🇺🇸 VS • evminovusa.com (USD)",
    caStore: "🇨🇦 Canada • evminovcanada.com (CAD)",
    euStore: "🇪🇺 Nederland & Europa • evminov.shop (EUR)",
    uaStore: "🇺🇦 Oekraïne • evminovsboard.kyiv.ua (₴ UAH)",
  },
  uk: {
    label: "Офіційні регіональні магазини:",
    usStore: "🇺🇸 США • evminovusa.com (USD)",
    caStore: "🇨🇦 Канада • evminovcanada.com (CAD)",
    euStore: "🇪🇺 Європа та ЄС • evminov.shop (EUR)",
    uaStore: "🇺🇦 Україна • evminovsboard.kyiv.ua (₴ UAH)",
  },
  ru: {
    label: "Официальные региональные магазины:",
    usStore: "🇺🇸 США • evminovusa.com (USD)",
    caStore: "🇨🇦 Канада • evminovcanada.com (CAD)",
    euStore: "🇪🇺 Европа и ЕС • evminov.shop (EUR)",
    uaStore: "🇺🇦 Украина • evminovsboard.kyiv.ua (₴ UAH)",
  },
};

export function Footer({ lang }: { lang: Locale }) {
  const pathname = usePathname() || "/";
  const safePathname =
    pathname.startsWith("/_not-found") || pathname.startsWith("/404")
      ? "/"
      : pathname;
  const dict = getDictionary(lang);
  const f = dict.footer;
  const fc = getFooterContent(lang);
  const rs = REGION_SWITCHER_COPY[lang];
  const usHref = getCrossRegionStoreUrl(safePathname, lang, "US");
  const caHref = getCrossRegionStoreUrl(safePathname, lang, "CA");
  const euHref = getCrossRegionStoreUrl(safePathname, lang, "EU");
  const uaHref = getCrossRegionStoreUrl(safePathname, lang, "UA");

  const trustCardStyles = [
    { href: getLocalizedHref("/centers/", lang), icon: ShieldCheck, iconBg: "bg-emerald-500/15 text-emerald-400", tagColor: "text-emerald-400" },
    { href: getLocalizedHref("/wellness-disclaimer/", lang), icon: CreditCard, iconBg: "bg-sky-400/15 text-sky-400", tagColor: "text-sky-400" },
    { href: getLocalizedHref("/centers/", lang), icon: Award, iconBg: "bg-indigo-400/15 text-indigo-400", tagColor: "text-indigo-400" },
    { href: getLocalizedHref("/conditions/athlete-spine-recovery/", lang), icon: Activity, iconBg: "bg-amber-400/15 text-amber-400", tagColor: "text-amber-400" },
    { href: getLocalizedHref("/terms/", lang), icon: Shield, iconBg: "bg-teal-400/15 text-teal-400", tagColor: "text-teal-400" },
    { href: getLocalizedHref("/shipping-returns/", lang), icon: CheckCircle2, iconBg: "bg-pink-400/15 text-pink-400", tagColor: "text-pink-400" },
  ];
  const trustCards = trustCardStyles.map((style, idx) => ({
    ...style,
    ...fc.trustCards[idx],
  }));

  return (
    <footer className="border-t border-white/10 bg-gradient-to-b from-[#0B192C] to-[#060E1A] text-slate-300">
      <div className="mx-auto max-w-[1360px] px-4 pb-32 pt-10 sm:pt-14 md:pb-10">
        {/* 4-Column Classic Evminov Footer Directory */}
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand & Origin */}
          <div className="lg:col-span-4">
            <Link href={getLocalizedHref("/", lang)} aria-label={fc.homeAria}>
              <EvminovBrandLockup size={38} dark />
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              {f.tagline}
            </p>
            <div className="mt-4 space-y-1.5 text-xs leading-relaxed text-slate-400">
              {!IS_EUROPE && !IS_UKRAINE && (
                <p className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                  <span>
                    <strong className="text-slate-200">{fc.usHubLabel}</strong>{" "}
                    {SITE_CONFIG.address.full}
                  </span>
                </p>
              )}
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-400" />
                <span>
                  <strong className="text-slate-200">{fc.euroCraftLabel}</strong>{" "}
                  {fc.euroCraftLocation}
                </span>
              </p>
            </div>
          </div>

          {/* Column 2: Decompression Systems */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-xs font-extrabold uppercase tracking-wider text-white">
              {f.shopHeading}
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              {PRODUCTS.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={getLocalizedHref(`/products/${p.slug}/`, lang)}
                    className="text-slate-300 transition hover:text-white"
                  >
                    {p.localizedNames[lang] || p.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href={getLocalizedHref("/shipping/", lang)}
                  className="font-semibold text-sky-400 transition hover:text-sky-300"
                >
                  {fc.shipping50Link}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Protocols & Heritage */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-xs font-extrabold uppercase tracking-wider text-white">
              {f.resourcesHeading}
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link
                  href={getLocalizedHref("/conditions/scoliosis-posture/", lang)}
                  className="font-bold text-emerald-300 transition hover:text-emerald-200"
                >
                  {fc.kidsPostureLink}
                </Link>
              </li>
              <li>
                <Link
                  href={getLocalizedHref("/compare/evminov-vs-inversion-table/", lang)}
                  className="text-slate-300 transition hover:text-white"
                >
                  {fc.vsInversionLink}
                </Link>
              </li>
              <li>
                <Link
                  href={getLocalizedHref("/compare/evminov-vs-teeter/", lang)}
                  className="text-slate-300 transition hover:text-white"
                >
                  {fc.vsTeeterLink}
                </Link>
              </li>
              <li>
                <Link
                  href={getLocalizedHref("/calculator/", lang)}
                  className="text-slate-300 transition hover:text-white"
                >
                  {fc.calculatorLink}
                </Link>
              </li>
              <li>
                <Link
                  href={getLocalizedHref("/centers/", lang)}
                  className="font-bold text-emerald-400 transition hover:text-emerald-300"
                >
                  {fc.centersLink}
                </Link>
              </li>
              <li>
                <Link
                  href={getLocalizedHref("/clinics/", lang)}
                  className="font-bold text-sky-300 transition hover:text-sky-200"
                >
                  {fc.clinicsLink}
                </Link>
              </li>
              <li>
                <Link
                  href={getLocalizedHref("/conditions/athlete-spine-recovery/", lang)}
                  className="text-amber-300 transition hover:text-amber-200"
                >
                  {fc.athleteLink}
                </Link>
              </li>
              <li>
                <Link
                  href={getLocalizedHref("/guides/", lang)}
                  className="text-slate-300 transition hover:text-white"
                >
                  {fc.guidesLink}
                </Link>
              </li>
              <li>
                <Link
                  href={getLocalizedHref("/watch/", lang)}
                  className="font-semibold text-emerald-300 transition hover:text-emerald-200"
                >
                  {fc.videosLink}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Support & Patient Portal */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-xs font-extrabold uppercase tracking-wider text-white">
              {f.contactHeading}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.supportEmail}`}
                  className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white"
                >
                  <Mail className="h-3.5 w-3.5 text-teal-400 shrink-0" />
                  <span className="truncate">{SITE_CONFIG.supportEmail}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.ordersEmail}`}
                  className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white"
                >
                  <Mail className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                  <span className="truncate">{SITE_CONFIG.ordersEmail}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track-location="footer_whatsapp"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500/15 px-2.5 py-1.5 font-extrabold text-emerald-300 ring-1 ring-emerald-400/30 transition hover:bg-emerald-500 hover:text-slate-950"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" />
                  <span>WhatsApp {SITE_CONFIG.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.telegramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track-location="footer_telegram"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-sky-500/15 px-2.5 py-1.5 font-extrabold text-sky-300 ring-1 ring-sky-400/30 transition hover:bg-[#229ED9] hover:text-white"
                >
                  <TelegramIcon className="h-4 w-4 shrink-0" />
                  <span>Telegram {SITE_CONFIG.telegramHandle}</span>
                </a>
              </li>
              {SITE_CONFIG.viberHref && (
                <li>
                  <a
                    href={SITE_CONFIG.viberHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-track-location="footer_viber"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-violet-500/15 px-2.5 py-1.5 font-extrabold text-violet-300 ring-1 ring-violet-400/30 transition hover:bg-[#7360F2] hover:text-white"
                  >
                    <ViberIcon className="h-4 w-4 shrink-0" />
                    <span>Viber {SITE_CONFIG.phoneDisplay}</span>
                  </a>
                </li>
              )}
              <li>
                <a
                  href={SITE_CONFIG.youtubeChannelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-bold text-red-400 hover:text-red-300"
                >
                  <Youtube className="h-4 w-4 shrink-0" />
                  <span>YouTube {SITE_CONFIG.youtubeHandle}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-bold text-pink-400 hover:text-pink-300"
                >
                  <Instagram className="h-4 w-4 shrink-0" />
                  <span>Instagram {SITE_CONFIG.instagramHandle}</span>
                </a>
              </li>
              <li>
                <Link
                  href={getLocalizedHref("/portal/", lang)}
                  className="font-bold text-emerald-400 hover:text-emerald-300"
                >
                  {fc.patientPortalLink}
                </Link>
              </li>
              <li>
                <Link
                  href={getLocalizedHref("/welcome/", lang)}
                  className="text-slate-300 hover:text-white"
                >
                  {f.welcomeQr}
                </Link>
              </li>
              <li>
                <Link
                  href={getLocalizedHref("/shipping-returns/", lang)}
                  className="text-slate-300 hover:text-white"
                >
                  {fc.trial60Link}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Full-Width Authority & Trust Cards Grid (Signature Previous Footer Section) */}
        <div className="mt-12 rounded-3xl border border-white/10 bg-white/[0.03] p-5 md:p-6">
          <div className="mb-4 flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-slate-200">
            <Star className="h-4 w-4 fill-emerald-400 text-emerald-400" />
            <span>{fc.trustHeading}</span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
            {trustCards.map((card) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.title}
                  href={card.href}
                  className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-3.5 transition hover:border-white/25 hover:bg-white/[0.07]"
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${card.iconBg}`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="text-xs font-extrabold text-white">
                      {card.title}
                    </span>
                  </div>
                  <div className="mt-3">
                    <p className="text-[11px] text-slate-400">{card.sub}</p>
                    <p className={`mt-0.5 text-[11px] font-bold ${card.tagColor}`}>
                      {card.tag}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Heritage Validation Banner */}
          <Link
            href={getLocalizedHref("/centers/", lang)}
            className="mt-4 flex items-center gap-3 rounded-2xl border border-amber-400/20 bg-amber-400/[0.07] px-4 py-3 text-xs text-slate-200 transition hover:bg-amber-400/[0.12]"
          >
            <Star className="h-5 w-5 shrink-0 fill-amber-400 text-amber-400" />
            <div>
              <strong className="text-white">
                {fc.heritageBannerLead}
              </strong>{" "}
              {fc.heritageBannerBody}
            </div>
          </Link>
        </div>

        {/* Security, Privacy & Payment Trust Bar */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-black/25 px-5 py-3.5 text-xs">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <Lock className="h-3.5 w-3.5 text-emerald-400" />
              <span>{fc.securitySsl}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-sky-400" />
              <span>{fc.securityPrivacy}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Truck className="h-3.5 w-3.5 text-amber-400" />
              <span>{fc.securityShipping}</span>
            </span>
          </div>

          {/* 1-Click Crawl Strip for High-Opportunity 2026 Guides & Comparisons */}
          <div className="mb-6 rounded-2xl border border-slate-800/80 bg-slate-900/50 p-4">
            <p className="mb-2.5 text-[11px] font-bold uppercase tracking-wider text-emerald-400">
              {
                {
                  en: "Popular 2026 Guides & Comparisons",
                  es: "Guías y Comparativas Populares 2026",
                  fr: "Guides & Comparatifs Populaires 2026",
                  de: "Beliebte Ratgeber & Vergleiche 2026",
                  pl: "Popularne Poradniki i Porównania 2026",
                  nl: "Populaire Gidsen & Vergelijkingen 2026",
                  uk: "Популярні Гіди та Порівняння 2026",
                  ru: "Популярные Гиды и Сравнения 2026",
                }[lang]
              }
            </p>
            <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-[11px] text-slate-300">
              {(
                [
                  {
                    href: "/compare/evminov-vs-reverse-hyper-machine/",
                    labels: {
                      en: "Evminov vs Reverse Hyper",
                      es: "Evminov vs Reverse Hyper",
                      fr: "Evminov vs Reverse Hyper",
                      de: "Evminov vs Reverse Hyper",
                      pl: "Evminov vs Reverse Hyper",
                      nl: "Evminov vs Reverse Hyper",
                      uk: "Євмінов vs Гіперекстензія",
                      ru: "Евминов vs Гиперэкстензия",
                    },
                  },
                  {
                    href: "/compare/evminov-vs-y-strap-ring-dinger-and-lumbar-belts/",
                    labels: {
                      en: "Y-Strap & Lumbar Belts",
                      es: "Y-Strap y Cinturones",
                      fr: "Y-Strap & Ceintures",
                      de: "Y-Strap & Rückengurte",
                      pl: "Y-Strap i Pasy Lędźwiowe",
                      nl: "Y-Strap & Lendenriemen",
                      uk: "Y-Strap і Пояси",
                      ru: "Y-Strap и Пояса",
                    },
                  },
                  {
                    href: "/compare/evminov-vs-wall-pilates-reformer-and-back-wheels/",
                    labels: {
                      en: "Wall Pilates & Back Wheels",
                      es: "Pilates de Pared y Ruedas",
                      fr: "Pilates Mural & Roues",
                      de: "Wand-Pilates & Rollen",
                      pl: "Pilates przy Ścianie i Koła",
                      nl: "Wandpilates & Rugwielen",
                      uk: "Пілатес біля Стіни",
                      ru: "Пилатес у Стены",
                    },
                  },
                  {
                    href: "/guides/si-joint-pain-vs-sciatica-self-check-and-unloading/",
                    labels: {
                      en: "SI Joint vs Sciatica",
                      es: "Articulación SI vs Ciática",
                      fr: "Articulation SI vs Sciatique",
                      de: "ISG vs Ischias",
                      pl: "Staw SI vs Rwa Kulszowa",
                      nl: "SI-Gewricht vs Ischias",
                      uk: "КПС vs Ішіас",
                      ru: "КПС vs Ишиас",
                    },
                  },
                  {
                    href: "/guides/bulging-disc-vs-herniated-disc-mri-guide/",
                    labels: {
                      en: "Bulging vs Herniated Disc",
                      es: "Protrusión vs Hernia MRI",
                      fr: "Bombement vs Hernie IRM",
                      de: "Vorwölbung vs Vorfall",
                      pl: "Wypuklina vs Przepuklina MRI",
                      nl: "Uitpuilende vs Hernia Schijf",
                      uk: "Протрузія vs Грижа",
                      ru: "Протрузия vs Грыжа",
                    },
                  },
                  {
                    href: "/guides/anterior-pelvic-tilt-tight-hip-flexors-psoas-reset-guide/",
                    labels: {
                      en: "Anterior Pelvic Tilt & Psoas",
                      es: "Inclinación Pélvica y Psoas",
                      fr: "Bascule Pelvienne & Psoas",
                      de: "Beckenvorkippung & Psoas",
                      pl: "Przodopochylenie Miednicy i Psoas",
                      nl: "Bekkenkanteling & Psoas",
                      uk: "Нахил Таза та Псоас",
                      ru: "Наклон Таза и Поясничная",
                    },
                  },
                  {
                    href: "/guides/neck-hump-dowagers-hump-and-forward-head-posture-guide/",
                    labels: {
                      en: "Neck Hump Posture",
                      es: "Joroba Cervical",
                      fr: "Bosse de Bison",
                      de: "Witwenbuckel Haltung",
                      pl: "Wdowi Garb i Postawa Szyi",
                      nl: "Nekbult & Hoofdhouding",
                      uk: "Холка на Шиї",
                      ru: "Холка на Шее",
                    },
                  },
                  {
                    href: "/guides/drx9000-spinal-decompression-therapy-cost-vs-home-board-guide/",
                    labels: {
                      en: "DRX9000 Clinic Cost vs Home",
                      es: "Costo DRX9000 vs Casa",
                      fr: "Coût DRX9000 vs Maison",
                      de: "DRX9000 Kosten vs Zuhause",
                      pl: "Koszt DRX9000 vs Dom",
                      nl: "DRX9000 Kliniek vs Thuis",
                      uk: "Ціна DRX9000 vs Дім",
                      ru: "Цена DRX9000 vs Дом",
                    },
                  },
                  {
                    href: "/conditions/cdl-truck-drivers-spine-decompression/",
                    labels: {
                      en: "Truck Drivers Protocol",
                      es: "Protocolo Camioneros CDL",
                      fr: "Protocole Chauffeurs",
                      de: "LKW-Fahrer Protokoll",
                      pl: "Protokół dla Kierowców TIR",
                      nl: "Vrachtwagenchauffeurs Protocol",
                      uk: "Протокол для Далекобійників",
                      ru: "Протокол для Дальнобойщиков",
                    },
                  },
                  {
                    href: "/conditions/software-engineers-it-neck-back-protocol/",
                    labels: {
                      en: "IT & Desk Spine Protocol",
                      es: "Protocolo IT y Oficina",
                      fr: "Protocole IT & Bureau",
                      de: "IT- & Büro-Protokoll",
                      pl: "Protokół IT i Pracy Biurowej",
                      nl: "IT & Kantoor Rugprotocol",
                      uk: "Протокол для IT",
                      ru: "Протокол для IT",
                    },
                  },
                ] as const
              ).map((item) => (
                <Link
                  key={item.href}
                  href={getLocalizedHref(item.href, lang)}
                  className="underline decoration-slate-700 underline-offset-4 transition-colors hover:text-emerald-400"
                >
                  {item.labels[lang]}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-slate-400">
            <span>{fc.acceptedLabel}</span>
            {(IS_UKRAINE
              ? [
                  "Нова Пошта (3–5 роб. днів)",
                  "Накладений платіж",
                  "Приват24 / Monobank",
                  "Рахунок ФОП (IBAN)",
                  "Visa / Mastercard",
                ]
              : IS_EUROPE
              ? IS_ONLINE_PAYMENT_LIVE
                ? [
                    "0% EU Duty (HS 9506.91) • 1–2 Weeks",
                    "EUR Invoice",
                    "SEPA / Wire",
                    "Visa",
                    "Mastercard",
                    "Apple Pay",
                  ]
                : [
                    "0% EU Duty (HS 9506.91) • 1–2 Weeks",
                    "EUR Invoice",
                    "SEPA / Direct Bank Details",
                    "€0 Upfront Reservation",
                    "60-Day Trial",
                  ]
              : IS_ONLINE_PAYMENT_LIVE
              ? [
                  IS_CANADA ? "Extended Health / CRA" : "HSA / FSA",
                  "Visa",
                  "Mastercard",
                  "AMEX",
                  "Apple Pay",
                  "Klarna 4×",
                ]
              : [
                  IS_CANADA ? "Extended Health / CRA" : "HSA / FSA",
                  "Direct Bank / Wire",
                  "Official Invoice",
                  "$0 Upfront Reservation",
                  "60-Day Trial",
                ]
            ).map(
              (badge) => (
                <span
                  key={badge}
                  className="rounded-md border border-white/10 bg-white/10 px-2 py-0.5 font-bold text-white"
                >
                  {badge}
                </span>
              )
            )}
          </div>
        </div>

        {/* Official Regional Cross-Store Switcher (USA ↔ Canada ↔ Europe ↔ Ukraine) */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-xs">
          <span className="font-bold text-slate-300">{rs.label}</span>
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={usHref}
              hrefLang={getRegionalHreflang(lang, "US")}
              aria-current={!IS_CANADA && !IS_EUROPE && !IS_UKRAINE ? "true" : undefined}
              data-track-location="footer_store_switch"
              className={`inline-flex min-h-[36px] items-center rounded-xl px-3 py-1.5 font-bold transition ${
                !IS_CANADA && !IS_EUROPE && !IS_UKRAINE
                  ? "border border-emerald-400/50 bg-emerald-500/15 text-emerald-300"
                  : "border border-white/10 bg-white/[0.04] text-slate-300 hover:border-white/25 hover:text-white"
              }`}
            >
              {rs.usStore}
            </a>
            <a
              href={caHref}
              hrefLang={getRegionalHreflang(lang, "CA")}
              aria-current={IS_CANADA ? "true" : undefined}
              data-track-location="footer_store_switch"
              className={`inline-flex min-h-[36px] items-center rounded-xl px-3 py-1.5 font-bold transition ${
                IS_CANADA
                  ? "border border-emerald-400/50 bg-emerald-500/15 text-emerald-300"
                  : "border border-white/10 bg-white/[0.04] text-slate-300 hover:border-white/25 hover:text-white"
              }`}
            >
              {rs.caStore}
            </a>
            <a
              href={euHref}
              hrefLang={getRegionalHreflang(lang, "EU")}
              aria-current={IS_EUROPE ? "true" : undefined}
              data-track-location="footer_store_switch"
              className={`inline-flex min-h-[36px] items-center rounded-xl px-3 py-1.5 font-bold transition ${
                IS_EUROPE
                  ? "border border-emerald-400/50 bg-emerald-500/15 text-emerald-300"
                  : "border border-white/10 bg-white/[0.04] text-slate-300 hover:border-white/25 hover:text-white"
              }`}
            >
              {rs.euStore}
            </a>
            <a
              href={uaHref}
              hrefLang={getRegionalHreflang(lang, "UA")}
              aria-current={IS_UKRAINE ? "true" : undefined}
              data-track-location="footer_store_switch"
              className={`inline-flex min-h-[36px] items-center rounded-xl px-3 py-1.5 font-bold transition ${
                IS_UKRAINE
                  ? "border border-emerald-400/50 bg-emerald-500/15 text-emerald-300"
                  : "border border-white/10 bg-white/[0.04] text-slate-300 hover:border-white/25 hover:text-white"
              }`}
            >
              {rs.uaStore}
            </a>
          </div>
        </div>

        {/* General Wellness Equipment Notice */}
        <div className="mt-4 rounded-2xl bg-black/30 p-4 text-xs leading-relaxed text-slate-400">
          {fc.wellnessNotice}
        </div>

        {/* Bottom Copyright & Real Legal Routes */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400">
          <p>
            © {SITE_CONFIG.foundingYear}–2026 {SITE_CONFIG.brandName}. {f.rights}{" "}
            {!IS_EUROPE && !IS_UKRAINE && (
              <span className="block text-slate-500 sm:inline sm:ml-2">{OPERATOR_LINE[lang]}</span>
            )}{" "}
            <span className="text-slate-500">{fc.architectureCredit}</span>
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <Link href={getLocalizedHref("/privacy/", lang)} className="hover:text-white">
              {f.privacy}
            </Link>
            <Link href={getLocalizedHref("/terms/", lang)} className="hover:text-white">
              {f.terms}
            </Link>
            <Link
              href={getLocalizedHref("/shipping-returns/", lang)}
              className="hover:text-white"
            >
              {f.shippingReturns}
            </Link>
            <Link
              href={getLocalizedHref("/wellness-disclaimer/", lang)}
              className="hover:text-white"
            >
              {f.wellnessDisclaimer}
            </Link>
            <button
              type="button"
              onClick={openCookieSettings}
              className="underline hover:text-white"
            >
              {f.cookieSettings}
            </button>
            <a href="/llms.txt" className="text-slate-500 hover:text-slate-300">
              llms.txt
            </a>
            <a href="/rss.xml" className="text-slate-500 hover:text-slate-300">
              RSS
            </a>
            <a href="/sitemap.xml" className="text-slate-500 hover:text-slate-300">
              {fc.sitemapLabel}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
