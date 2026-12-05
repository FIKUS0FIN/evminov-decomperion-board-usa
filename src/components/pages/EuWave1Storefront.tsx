import Link from "next/link";
import {
  CheckCircle2,
  Globe2,
  ShieldCheck,
  Sparkles,
  Truck,
} from "lucide-react";
import { OptimizedImage } from "@/components/ui/OptimizedImage";
import { WebMcpInitializer } from "@/components/seo/WebMcpInitializer";
import { InteractiveRoomVisualizerSection } from "@/components/sections/InteractiveRoomVisualizerSection";
import { LocalTrustMirrorSection } from "@/components/sections/LocalTrustMirrorSection";
import { WoodCraftsmanshipInspector } from "@/components/sections/WoodCraftsmanshipInspector";
import { DailySpineRitualBuilder } from "@/components/sections/DailySpineRitualBuilder";
import { RegionalHubStatusPill } from "@/components/ui/RegionalHubStatusPill";
import { LanguageSwitcherDropdown } from "@/components/ui/LanguageSwitcherDropdown";
import { HeaderScrollProgressBar } from "@/components/ui/HeaderScrollProgressBar";
import { EvminovLogo } from "@/components/brand/EvminovLogo";
import { PRODUCTS } from "@/data/products";
import { PRODUCT_RATING_SUMMARY, getReviewsForProduct } from "@/data/reviews";
import { EU_WAVE1_STOREFRONTS } from "@/data/eu-wave1-storefronts";
import {
  CA_ORIGIN,
  EU_ORIGIN,
  type EuWave1Locale,
  UA_ORIGIN,
  US_ORIGIN,
} from "@/lib/region-config";
import { SITE_CONFIG } from "@/lib/site-config";

const LANG_SWITCH_LINKS: Array<{ code: string; label: string; href: string }> = [
  { code: "en", label: "EN", href: "/" },
  { code: "de", label: "DE", href: "/de/" },
  { code: "pl", label: "PL", href: "/pl/" },
  { code: "nl", label: "NL", href: "/nl/" },
  { code: "fr", label: "FR", href: "/fr/" },
  { code: "es", label: "ES", href: "/es/" },
  { code: "it", label: "IT", href: "/it/" },
  { code: "cs", label: "CS", href: "/cs/" },
  { code: "sk", label: "SK", href: "/sk/" },
  { code: "ro", label: "RO", href: "/ro/" },
  { code: "pt", label: "PT", href: "/pt/" },
  { code: "sv", label: "SV", href: "/sv/" },
  { code: "hu", label: "HU", href: "/hu/" },
  { code: "he", label: "HE 🇮🇱", href: "/he/" },
  { code: "uk", label: "UK", href: "/uk/" },
  { code: "ru", label: "RU", href: "/ru/" },
];

const WAVE1_DESTINATION_COUNTRY: Record<EuWave1Locale, string> = {
  it: "IT",
  cs: "CZ",
  sk: "SK",
  ro: "RO",
  pt: "PT",
  sv: "SE",
  hu: "HU",
  he: "IL",
};

export function EuWave1Storefront({ lang }: { lang: EuWave1Locale }) {
  const copy = EU_WAVE1_STOREFRONTS[lang];
  const canonicalUrl = `${EU_ORIGIN}/${lang}/`;
  const isIsrael = lang === "he";
  const orderStateQuery = isIsrael ? "&state=Israel+%28Long-Haul+Air%29" : "";

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: copy.metaTitle,
        description: copy.metaDescription,
        inLanguage: copy.hreflangMain,
        isPartOf: { "@id": `${EU_ORIGIN}/#website` },
      },
      {
        "@type": "Organization",
        "@id": `${EU_ORIGIN}/#organization`,
        name: "Evminov Spine Systems Europe",
        url: `${EU_ORIGIN}/`,
        email: "support@evminov.shop",
        telephone: SITE_CONFIG.phoneDisplay,
      },
      {
        "@type": "WebSite",
        "@id": `${EU_ORIGIN}/#website`,
        url: `${EU_ORIGIN}/`,
        name: "Evminov Spine Systems Europe",
        publisher: { "@id": `${EU_ORIGIN}/#organization` },
      },
      ...copy.boards.map((board) => {
        const prod = PRODUCTS.find((p) => p.slug === board.slug) || PRODUCTS[0];
        const ratingStats = PRODUCT_RATING_SUMMARY[board.slug];
        const reviews = getReviewsForProduct(board.slug).map((rev) => ({
          "@type": "Review",
          author: { "@type": "Person", name: rev.copy.en.authorName },
          publisher: { "@type": "Organization", name: "Google Maps" },
          url: rev.sourceUrl,
          datePublished: rev.datePublished,
          name: rev.copy.en.headline,
          reviewBody: rev.copy.en.body,
          reviewRating: {
            "@type": "Rating",
            ratingValue: String(rev.rating),
            bestRating: "5",
            worstRating: "1",
          },
        }));
        return {
          "@type": "Product",
          name: board.name,
          description: board.subtitle,
          image: `${EU_ORIGIN}${board.image}`,
          brand: { "@type": "Brand", name: "Evminov Spine Systems" },
          sku: prod.sku,
          mpn: prod.sku,
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: ratingStats.ratingValue,
            reviewCount: String(ratingStats.reviewCount),
            bestRating: ratingStats.bestRating,
            worstRating: ratingStats.worstRating,
          },
          review: reviews,
          offers: {
            "@type": "Offer",
            url: `${EU_ORIGIN}/products/${board.slug}/`,
            priceCurrency: "EUR",
            price: String(board.stdPriceEur),
            availability: "https://schema.org/InStock",
            itemCondition: "https://schema.org/NewCondition",
            seller: {
              "@type": "Organization",
              name: "Evminov Spine Systems Europe",
            },
            hasMerchantReturnPolicy: {
              "@type": "MerchantReturnPolicy",
              applicableCountry: ["DE", "IT", "CZ", "SK", "RO", "PT", "SE", "HU", "PL", "NL", "FR", "ES", "IL"],
              returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
              merchantReturnDays: 60,
              returnMethod: "https://schema.org/ReturnByMail",
              returnFees: "https://schema.org/FreeReturn",
            },
            shippingDetails: {
              "@type": "OfferShippingDetails",
              shippingRate: {
                "@type": "MonetaryAmount",
                value: "0.00",
                currency: "EUR",
              },
              shippingDestination: {
                "@type": "DefinedRegion",
                addressCountry: WAVE1_DESTINATION_COUNTRY[lang],
              },
              deliveryTime: {
                "@type": "ShippingDeliveryTime",
                handlingTime: {
                  "@type": "QuantitativeValue",
                  minValue: 1,
                  maxValue: 2,
                  unitCode: "DAY",
                },
                transitTime: {
                  "@type": "QuantitativeValue",
                  minValue: 7,
                  maxValue: 14,
                  unitCode: "DAY",
                },
              },
            },
          },
        };
      }),
      {
        "@type": "FAQPage",
        mainEntity: copy.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.a,
          },
        })),
      },
    ],
  };

  return (
    <div dir={isIsrael ? "rtl" : "ltr"} className="min-h-screen bg-[var(--surface-page)] text-slate-900">
      <WebMcpInitializer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* Top Regional & Language Bar */}
      <div className="relative z-50 border-b border-slate-800 bg-slate-950 px-4 py-2 text-xs text-slate-200">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2 font-semibold text-emerald-300">
            <Truck className="h-3.5 w-3.5 shrink-0" />
            <span>{copy.topBadge}</span>
            <RegionalHubStatusPill region={isIsrael ? "IL" : "EU"} />
          </div>
          <div className="flex max-w-full flex-wrap items-center gap-2">
            <div className="md:hidden">
              <LanguageSwitcherDropdown
                lang="en"
                activeWave1Locale={lang}
                switchBasePath="/"
                variant="topbar"
                ariaLabel="Language"
                languageLabel="Language"
                moreLanguagesLabel="More EU"
              />
            </div>
            <div className="no-scrollbar hidden max-w-full flex-nowrap items-center gap-1 overflow-x-auto rounded-lg bg-slate-900 px-2 py-1 md:flex">
              <Globe2 className="h-3.5 w-3.5 shrink-0 text-teal-400" />
              {LANG_SWITCH_LINKS.map((item) => (
                <Link
                  key={item.code}
                  href={item.href}
                  className={`shrink-0 whitespace-nowrap rounded px-1.5 py-0.5 text-[11px] font-bold transition-colors ${
                    item.code === lang
                      ? "bg-teal-600 text-white"
                      : "text-slate-300 hover:bg-slate-800 hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <div className="flex items-center gap-1 text-[11px]">
              <a
                href={`${US_ORIGIN}/`}
                className="rounded border border-slate-700 px-2 py-0.5 font-semibold text-slate-300 hover:border-slate-500 hover:text-white"
              >
                🇺🇸 USD
              </a>
              <a
                href={`${CA_ORIGIN}/`}
                className="rounded border border-slate-700 px-2 py-0.5 font-semibold text-slate-300 hover:border-slate-500 hover:text-white"
              >
                🇨🇦 CAD
              </a>
              <span className="rounded border border-emerald-500/60 bg-emerald-500/20 px-2 py-0.5 font-bold text-emerald-200">
                🇪🇺 EUR
              </span>
              <a
                href={`${UA_ORIGIN}/`}
                className="rounded border border-slate-700 px-2 py-0.5 font-semibold text-slate-300 hover:border-slate-500 hover:text-white"
              >
                🇺🇦 ₴ UAH
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Native Sticky Navigation */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link href={`/${lang}/`} className="flex min-w-0 items-center gap-2 sm:gap-2.5">
            <EvminovLogo size={34} className="h-8 w-8 shrink-0 sm:h-9 sm:w-9" />
            <div className="min-w-0 leading-none">
              <span className="inline-flex items-center gap-1.5">
                <span className="font-display text-[0.98rem] font-extrabold tracking-tight text-[#0B1F3A] sm:text-[1.1rem]">
                  Evminov
                </span>
                <span className="inline-flex items-center gap-0.5 rounded-md bg-indigo-50 px-1.5 py-[2px] text-[9px] font-black uppercase tracking-wider leading-none text-indigo-900 ring-1 ring-indigo-200/90 sm:text-[10px]">
                  <span aria-hidden="true">🇪🇺</span>
                  <span>EU</span>
                </span>
              </span>
              <span className="mt-0.5 block truncate text-[10px] font-bold text-teal-700">
                {copy.flag} {copy.nativeName} • EUR
              </span>
            </div>
          </Link>

          <nav className="hidden items-center gap-6 text-sm font-semibold text-slate-700 md:flex">
            <a href="#models" className="hover:text-teal-700">
              {copy.nav.models}
            </a>
            <a href="#compare" className="hover:text-teal-700">
              {copy.nav.compare}
            </a>
            <a href="#benefits" className="hover:text-teal-700">
              {copy.nav.benefits}
            </a>
            <a href="#faq" className="hover:text-teal-700">
              {copy.nav.faq}
            </a>
            <Link href="/guides/" className="text-slate-500 hover:text-teal-700">
              {copy.nav.allGuides}
            </Link>
          </nav>

          <Link
            href={`/order/?product=3-piece-travel-board&width=standard&shipping=direct${orderStateQuery}&step=1#order-form`}
            className="shrink-0 rounded-xl bg-teal-700 px-4 py-2.5 text-xs font-extrabold text-white shadow-sm transition-colors hover:bg-teal-800 sm:text-sm"
          >
            {copy.nav.orderCta}
          </Link>
        </div>
        <HeaderScrollProgressBar />
      </header>

      {isIsrael && (
        <div className="border-b border-teal-200 bg-teal-50/90 px-4 py-2 text-xs text-teal-950">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
            <span className="font-bold">
              🇮🇱 ישראל • תמיכה מלאה גם בשפות נוספות (TLV Air Courier):
            </span>
            <div className="flex flex-wrap items-center gap-2 font-bold">
              <Link href="/ru/" className="rounded-md border border-teal-300 bg-white px-2.5 py-0.5 text-teal-900 hover:bg-teal-100">
                Русский (RU)
              </Link>
              <Link href="/uk/" className="rounded-md border border-teal-300 bg-white px-2.5 py-0.5 text-teal-900 hover:bg-teal-100">
                Українська (UK)
              </Link>
              <Link href="/" className="rounded-md border border-teal-300 bg-white px-2.5 py-0.5 text-teal-900 hover:bg-teal-100">
                English (EN)
              </Link>
              <Link href="/shipping/israel/" className="text-teal-800 underline hover:text-teal-950">
                מידע על משלוח לישראל →
              </Link>
            </div>
          </div>
        </div>
      )}

      <main>
        {/* Hero */}
        <section className="regional-hero-bg relative overflow-hidden px-4 py-8 text-white sm:px-6 sm:py-14 lg:py-20">
          <div
            aria-hidden="true"
            className="regional-hero-motif pointer-events-none absolute inset-0"
          />
          <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-7 sm:gap-10 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-7">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-bold text-emerald-300">
                <Sparkles className="h-3.5 w-3.5" />
                <span>
                  {isIsrael
                    ? "EP 1 038 512 B1 • HS 9506.91 • משלוח לישראל (TLV)"
                    : "EP 1 038 512 B1 • HS 9506.91 (0% EU Duty)"}
                </span>
              </div>
              <h1 className="text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
                {copy.heroTitle}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
                {copy.heroSubtitle}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href={`/order/?product=3-piece-travel-board&width=standard&shipping=direct${orderStateQuery}&step=1#order-form`}
                  className="inline-flex items-center justify-center rounded-xl bg-emerald-500 px-6 py-3.5 text-sm font-black text-slate-950 shadow-lg transition-colors hover:bg-emerald-400 sm:text-base"
                >
                  {copy.heroPrimaryCta}
                </Link>
                <Link
                  href="/calculator/"
                  className="inline-flex items-center justify-center rounded-xl border border-slate-600 bg-slate-900/70 px-6 py-3.5 text-sm font-bold text-white transition-colors hover:border-slate-400 sm:text-base"
                >
                  {copy.heroSecondaryCta}
                </Link>
              </div>

              <div className="mt-8 grid gap-2.5 sm:grid-cols-2">
                {copy.trustPills.map((pill) => (
                  <div
                    key={pill}
                    className="flex items-start gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-xs font-semibold text-slate-100"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{pill}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="min-w-0 lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-white/15 bg-slate-900 shadow-2xl">
                <OptimizedImage
                  src="/images/authentic/home-3piece-ladder-stand.jpg"
                  alt={copy.heroTitle}
                  width={900}
                  height={675}
                  className="h-auto w-full object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        {/* EUR Board Models & Pricing */}
        <section id="models" className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
          <div className="max-w-3xl">
            <h2 className="text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">
              {copy.boardsHeading}
            </h2>
            <p className="mt-3 text-base text-slate-600">{copy.boardsSubheading}</p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {copy.boards.map((board) => (
              <div
                key={board.slug}
                className="flex min-w-0 flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
              >
                <div className="relative aspect-[4/3] w-full border-b border-slate-100 bg-[#F4F7F9]">
                  <OptimizedImage
                    src={board.image}
                    alt={board.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-contain p-2"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="inline-block w-fit rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-teal-800">
                    {board.badge}
                  </span>
                  <h3 className="mt-3 text-xl font-black text-slate-950">{board.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{board.subtitle}</p>

                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    <Link
                      href={`/order/?product=${board.slug}&width=standard&shipping=direct${orderStateQuery}&step=1#order-form`}
                      className="rounded-2xl border border-slate-200 bg-slate-50 p-3.5 transition-colors hover:border-teal-600 hover:bg-teal-50/40"
                    >
                      <div className="text-xs font-bold text-slate-600">{board.stdLabel}</div>
                      <div className="mt-1 text-2xl font-black text-slate-950">
                        €{board.stdPriceEur} EUR
                      </div>
                    </Link>
                    <Link
                      href={`/order/?product=${board.slug}&width=wide&shipping=direct${orderStateQuery}&step=1#order-form`}
                      className="rounded-2xl border border-teal-200 bg-teal-50/50 p-3.5 transition-colors hover:border-teal-600 hover:bg-teal-50"
                    >
                      <div className="text-xs font-bold text-teal-800">{board.wideLabel}</div>
                      <div className="mt-1 text-2xl font-black text-teal-950">
                        €{board.widePriceEur} EUR
                      </div>
                    </Link>
                  </div>

                  <div className="mt-5 pt-2">
                    <Link
                      href={`/order/?product=${board.slug}&width=standard&shipping=direct${orderStateQuery}&step=1#order-form`}
                      className="block w-full rounded-xl bg-slate-950 py-3 text-center text-sm font-extrabold text-white transition-colors hover:bg-teal-800"
                    >
                      {board.ctaLabel}
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* 8 Official Accessories */}
          <h3 className="mt-12 text-xl font-black text-slate-950">
            {copy.accessoriesHeading}
          </h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {copy.accessories.map((acc) => (
              <div
                key={acc.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-4"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h4 className="text-sm font-extrabold text-slate-900">{acc.name}</h4>
                    <span className="shrink-0 text-base font-black text-teal-800">
                      €{acc.priceEur}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs text-slate-600">{acc.note}</p>
                </div>
                <Link
                  href={`/order/?product=3-piece-travel-board&accessories=${acc.id}${orderStateQuery}&step=1#order-form`}
                  className="mt-3 inline-block text-xs font-extrabold text-teal-700 hover:underline"
                >
                  {copy.orderAccessoryLabel}
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* Interactive Room & Wall Visualizer (tailored for IL / EU Wave 1) */}
        <InteractiveRoomVisualizerSection lang="en" wave1Locale={lang} />

        {/* Wood Craftsmanship Hotspot Studio */}
        <WoodCraftsmanshipInspector lang="en" wave1Locale={lang} />

        {/* Local Mirror of Trust */}
        <LocalTrustMirrorSection lang="en" wave1Locale={lang} />

        {/* 10-Minute Daily Spine Ritual Builder */}
        <DailySpineRitualBuilder lang="en" wave1Locale={lang} />

        {/* Inversion Table Comparison */}
        <section id="compare" className="regional-tint-band border-y border-slate-200 px-4 py-14 sm:px-6">
          <div className="mx-auto max-w-7xl">
            <h2 className="text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">
              {copy.compareHeading}
            </h2>
            <p className="mt-2 max-w-3xl text-base text-slate-600">{copy.compareSubheading}</p>

            <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <table className="w-full text-start text-sm">
                <thead className="bg-slate-900 text-xs font-extrabold uppercase tracking-wider text-white">
                  <tr>
                    <th className="px-4 py-3.5">—</th>
                    <th className="px-4 py-3.5 text-emerald-300">{copy.compareLeftTitle}</th>
                    <th className="px-4 py-3.5 text-slate-300">{copy.compareRightTitle}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {copy.compareRows.map((row) => (
                    <tr key={row.label}>
                      <td className="px-4 py-3.5 font-bold text-slate-900">{row.label}</td>
                      <td className="px-4 py-3.5 font-semibold text-teal-900">{row.evminov}</td>
                      <td className="px-4 py-3.5 text-slate-600">{row.inversion}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Conditions / Protocols */}
        <section id="benefits" className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
          <h2 className="text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">
            {copy.conditionsHeading}
          </h2>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {copy.conditions.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-800">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>{item.angle}</span>
                </div>
                <h3 className="mt-3 text-lg font-black text-slate-950">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="regional-tint-band border-t border-slate-200 px-4 py-14 sm:px-6">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">
              {copy.faqHeading}
            </h2>
            <div className="mt-6 space-y-4">
              {copy.faqs.map((faq) => (
                <div
                  key={faq.q}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <h3 className="text-base font-extrabold text-slate-950">{faq.q}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-slate-950 px-4 py-10 text-xs text-slate-300 sm:px-6">
        <div className="mx-auto max-w-7xl space-y-3">
          <div className="font-bold text-white">{copy.footerTagline}</div>
          <div className="text-slate-400">{copy.footerShippingNote}</div>
          <div className="text-slate-500">{copy.footerDisclaimer}</div>
          <div className="flex flex-wrap gap-4 pt-2 text-slate-300">
            <Link href="/products/" className="hover:text-white">
              /products/
            </Link>
            <Link href="/shipping/" className="hover:text-white">
              /shipping/
            </Link>
            <Link href="/calculator/" className="hover:text-white">
              /calculator/
            </Link>
            <Link href="/privacy/" className="hover:text-white">
              /privacy/
            </Link>
            <Link href="/terms/" className="hover:text-white">
              /terms/
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
