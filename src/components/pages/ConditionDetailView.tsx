import Link from "next/link";
import { ArrowRight, AlertTriangle, MessageCircle } from "lucide-react";
import { Locale } from "@/i18n/types";
import { ConditionPageData, CONDITIONS } from "@/data/conditions";
import { COMPARISONS } from "@/data/comparisons";
import { GUIDES } from "@/data/guides";
import { getProductBySlug } from "@/data/products";
import { getLocalizedCondition } from "@/i18n/locales/conditions-i18n";
import { getLocalizedComparison } from "@/i18n/locales/comparisons-i18n";
import { getLocalizedGuide } from "@/i18n/locales/guides-i18n";
import { getSiloUi } from "@/i18n/locales/silo-ui";
import { BREADCRUMB_COPY } from "@/i18n/locales/chrome";
import { getLocalizedProduct } from "@/i18n/locales/catalog";
import { buildPrefilledOrderUrl, getCanonicalUrl, getLocalizedHref } from "@/lib/url";
import { formatUSD } from "@/lib/physics";
import { SITE_CONFIG } from "@/lib/site-config";
import {
  getRegionalMarketBrief,
  rankRelatedComparisons,
  rankRelatedGuides,
  regionalizeBodyText,
} from "@/lib/regional-content";
import { OptimizedImage } from "@/components/ui/OptimizedImage";
import { TelegramIcon } from "@/components/ui/TelegramIcon";
import { BreadcrumbJsonLd, ConditionArticleJsonLd, FaqJsonLd } from "@/components/seo/JsonLd";
import { RegionalMarketBrief } from "@/components/sections/RegionalMarketBrief";
import { ClinicalMethodologyReviewBar } from "@/components/sections/ClinicalMethodologyReviewBar";

const CONDITION_GEO_BADGE: Record<Locale, string> = {
  en: "Quick Biomechanical Protocol",
  es: "Protocolo Biomecánico Rápido",
  fr: "Protocole Biomécanique Rapide",
  de: "Biomechanisches Kurzprotokoll",
  pl: "Szybki Protokół Biomechaniczny",
  nl: "Snel Biomechanisch Protocol",
  uk: "Швидкий біомеханічний протокол",
  ru: "Быстрый биомеханический протокол",
};

export function ConditionDetailView({
  condition: rawCondition,
  lang,
}: {
  condition: ConditionPageData;
  lang: Locale;
}) {
  const localizedRaw = getLocalizedCondition(rawCondition, lang);
  const condition: ConditionPageData = {
    ...localizedRaw,
    summary: regionalizeBodyText(localizedRaw.summary, lang),
    mechanisms: localizedRaw.mechanisms.map((m) => ({
      ...m,
      detail: regionalizeBodyText(m.detail, lang),
    })),
    routineSteps: localizedRaw.routineSteps.map((s) => ({
      ...s,
      action: regionalizeBodyText(s.action, lang),
    })),
    safetyNote: regionalizeBodyText(localizedRaw.safetyNote, lang),
    faqs: localizedRaw.faqs.map((f) => ({
      q: regionalizeBodyText(f.q, lang),
      a: regionalizeBodyText(f.a, lang),
    })),
  };
  const brief = getRegionalMarketBrief({
    silo: "condition",
    slug: condition.slug,
    lang,
  });
  const mergedFaqs = [...condition.faqs, ...brief.regionalFaqs];
  const seedText = `${rawCondition.slug} ${rawCondition.title} ${rawCondition.summary}`;
  const relatedGuides = rankRelatedGuides(rawCondition.slug, seedText, GUIDES, 6);
  const relatedComparisons = rankRelatedComparisons(
    rawCondition.slug,
    seedText,
    COMPARISONS,
    5
  );
  const ui = getSiloUi(lang);
  const bc = BREADCRUMB_COPY[lang];
  const recProduct = getProductBySlug(condition.recommendedProductSlug);
  const recLocalized = recProduct
    ? getLocalizedProduct(recProduct, lang)
    : undefined;

  return (
    <>
      <ConditionArticleJsonLd condition={condition} lang={lang} />
      <FaqJsonLd faqs={mergedFaqs} />
      <BreadcrumbJsonLd
        items={[
          { name: bc.home, url: getCanonicalUrl("/", lang) },
          { name: ui.common.backToConditionsHub, url: getCanonicalUrl("/conditions/", lang) },
          { name: condition.shortTitle, url: getCanonicalUrl(`/conditions/${condition.slug}/`, lang) },
        ]}
      />
      <article className="mx-auto max-w-5xl px-4 py-12">
        <nav
          aria-label={bc.navAria}
          className="mb-3 flex flex-wrap items-center gap-1.5 text-xs font-semibold text-slate-500"
        >
          <Link href={getLocalizedHref("/", lang)} className="hover:text-teal-700">
            {bc.home}
          </Link>
          <span aria-hidden="true">/</span>
          <Link href={getLocalizedHref("/conditions/", lang)} className="hover:text-teal-700">
            {ui.common.backToConditionsHub}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="line-clamp-1 text-slate-800">{condition.shortTitle}</span>
        </nav>
        <span className="inline-block rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-bold text-emerald-800">
          {condition.eyebrow}
        </span>
        <h1 className="mt-3 font-display text-3xl font-black tracking-tight text-slate-950 md:text-5xl">
          {condition.title}
        </h1>

        <div
          id="condition-geo-summary"
          className="mt-5 rounded-3xl border border-emerald-200 bg-emerald-50/40 p-5 sm:p-6"
        >
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-800">
            {CONDITION_GEO_BADGE[lang]}
          </p>
          <p className="mt-2 text-lg leading-relaxed text-slate-700">
            {condition.summary}
          </p>

          {/* Key Parameters Strip */}
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-4">
              <p className="text-xs font-bold uppercase text-slate-500">
                {ui.condition.suggestedAngle}
              </p>
              <p className="mt-1 text-lg font-black text-teal-800">
                {condition.recommendedAngle}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-4">
              <p className="text-xs font-bold uppercase text-slate-500">
                {ui.condition.dailySession}
              </p>
              <p className="mt-1 text-lg font-black text-slate-950">
                {condition.dailyDuration}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-4">
              <p className="text-xs font-bold uppercase text-slate-500">
                {ui.condition.focusArea}
              </p>
              <p className="mt-1 text-lg font-black text-slate-950">
                {condition.targetZone}
              </p>
            </div>
          </div>
        </div>

        <ClinicalMethodologyReviewBar lang={lang} />

        <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-3xl border border-slate-200 bg-[#F4F7F9]">
          <OptimizedImage
            src={condition.heroImage}
            alt={condition.title}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 960px"
            className="object-contain p-3"
          />
        </div>

        {/* Biomechanical Mechanisms */}
        <section className="mt-10">
          <h2 className="font-display text-2xl font-black text-slate-950">
            {ui.condition.howItWorksHeading}
          </h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {condition.mechanisms.map((m) => (
              <div
                key={m.title}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <h3 className="font-display text-base font-bold text-slate-950">
                  {m.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {m.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Routine Progression */}
        <section className="mt-10">
          <h2 className="font-display text-2xl font-black text-slate-950">
            {ui.condition.starterRoutineHeading}
          </h2>
          <div className="mt-4 space-y-3">
            {condition.routineSteps.map((step) => (
              <div
                key={step.phase}
                className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:flex-row sm:items-center"
              >
                <div>
                  <p className="text-sm font-black text-slate-950">
                    {step.phase}
                  </p>
                  <p className="mt-1 text-sm text-slate-700">{step.action}</p>
                </div>
                <span className="shrink-0 self-start rounded-xl bg-slate-950 px-3.5 py-1.5 text-xs font-bold text-emerald-400 sm:self-center">
                  {step.angle}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Safety Note */}
        <div className="mt-8 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-950">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
          <p>{condition.safetyNote}</p>
        </div>

        {/* CTA */}
        {recProduct && recLocalized && (
          <div className="mt-10 flex flex-col justify-between gap-5 rounded-3xl bg-slate-950 p-7 text-white md:flex-row md:items-center">
            <div>
              <p className="text-xs font-bold uppercase text-emerald-400">
                {ui.condition.recommendedBoardLabel}
              </p>
              <h2 className="mt-1 font-display text-2xl font-black">
                {recLocalized.name}
              </h2>
              <p className="mt-1 text-sm text-slate-300">
                {ui.common.fromLabel} {formatUSD(recProduct.directPriceUsd, lang)} •{" "}
                {ui.common.hsaFsaReceiptBadge} • {ui.common.homeTrialBadge}
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <Link
                href={getLocalizedHref("/calculator/", lang)}
                data-track-location="condition_calc"
                className="rounded-xl border border-white/25 px-4 py-3 text-xs font-bold text-white hover:bg-white/10"
              >
                {ui.common.calculateExactAngle}
              </Link>
              <Link
                href={buildPrefilledOrderUrl({
                  lang,
                  product: recProduct.slug,
                  goal: condition.goalKey,
                  step: 2,
                })}
                data-track-location="condition_order"
                data-track-product={recProduct.slug}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-emerald-400 px-5 py-3 text-xs font-black text-slate-950 hover:bg-emerald-300"
              >
                <span>{ui.common.orderBoard}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={SITE_CONFIG.whatsappHref}
                target="_blank"
                data-track-location="condition_whatsapp"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#16A34A] px-4 py-3 text-xs font-extrabold text-white hover:bg-emerald-500"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp</span>
              </a>
              <a
                href={SITE_CONFIG.telegramHref}
                target="_blank"
                data-track-location="condition_telegram"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#229ED9] px-4 py-3 text-xs font-extrabold text-white hover:bg-[#1b8cc2]"
              >
                <TelegramIcon className="h-4 w-4" />
                <span>Telegram</span>
              </a>
            </div>
          </div>
        )}

        {/* Regional Ownership, Benefits & Provenance Brief */}
        <RegionalMarketBrief silo="condition" slug={condition.slug} lang={lang} />

        {/* FAQs */}
        {mergedFaqs.length > 0 && (
          <section className="mt-12">
            <h2 className="font-display text-2xl font-black text-slate-950">
              {ui.condition.qaHeading}
            </h2>
            <div className="mt-4 space-y-3">
              {mergedFaqs.map((f) => (
                <details
                  key={f.q}
                  open
                  className="rounded-2xl border border-slate-200 bg-white p-5"
                >
                  <summary className="cursor-pointer font-bold text-slate-950">
                    {f.q}
                  </summary>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {f.a}
                  </p>
                </details>
              ))}
            </div>
          </section>
        )}

        <div className="mt-12 space-y-7 border-t border-slate-200 pt-8">
          <div>
            <p className="text-xs font-bold uppercase text-slate-500">
              {ui.condition.otherSpineGoals}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {CONDITIONS.filter((c) => c.slug !== condition.slug).map((raw) => {
                const c = getLocalizedCondition(raw, lang);
                return (
                  <Link
                    key={c.slug}
                    href={getLocalizedHref(`/conditions/${c.slug}/`, lang)}
                    className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-bold text-slate-800 hover:border-teal-600"
                  >
                    {c.shortTitle}
                  </Link>
                );
              })}
            </div>
          </div>

          <div>
            <p className="text-xs font-bold uppercase text-slate-500">
              {ui.comparison.moreComparisons}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {relatedComparisons.map((raw) => {
                const comp = getLocalizedComparison(raw, lang);
                return (
                  <Link
                    key={comp.slug}
                    href={getLocalizedHref(`/compare/${comp.slug}/`, lang)}
                    className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:border-teal-600 hover:text-teal-800"
                  >
                    {comp.shortTitle} →
                  </Link>
                );
              })}
            </div>
          </div>

          <div>
            <p className="text-xs font-bold uppercase text-slate-500">
              {ui.guide.relatedGuides}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {relatedGuides.map((raw) => {
                const g = getLocalizedGuide(raw, lang);
                return (
                  <Link
                    key={g.slug}
                    href={getLocalizedHref(`/guides/${g.slug}/`, lang)}
                    className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:border-teal-600 hover:text-teal-800"
                  >
                    {g.title} →
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
