import Link from "next/link";
import { Award, CheckCircle2, Globe2, ShieldCheck } from "lucide-react";
import { Locale } from "@/i18n/types";
import { getLocalizedHref } from "@/lib/url";
import { getRegionalMarketBrief, RegionalSilo } from "@/lib/regional-content";

export function RegionalMarketBrief({
  silo,
  slug,
  lang,
}: {
  silo: RegionalSilo;
  slug: string;
  lang: Locale;
}) {
  const brief = getRegionalMarketBrief({ silo, slug, lang });

  return (
    <section
      aria-label={brief.heading}
      className="mt-10 rounded-3xl border border-teal-200/80 bg-gradient-to-br from-slate-50 to-emerald-50/40 p-6 shadow-xs"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-900 px-3 py-1 text-[11px] font-extrabold text-emerald-300">
          <Globe2 className="h-3.5 w-3.5 shrink-0" />
          <span>{brief.badge}</span>
        </span>
        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-600">
          <Award className="h-3.5 w-3.5 text-teal-700" />
          <span>1996–2026 • US 6,869,387 B2</span>
        </span>
      </div>

      <h2 className="mt-3 font-display text-xl font-black text-slate-950">
        {brief.heading}
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-slate-700">
        {brief.intro}
      </p>

      <ul className="mt-4 space-y-2.5 text-sm text-slate-800">
        {brief.bullets.map((bullet) => (
          <li key={bullet} className="flex items-start gap-2.5">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />
            <span>{bullet}</span>
          </li>
        ))}
      </ul>

      <div className="mt-5 flex flex-wrap gap-2.5">
        <Link
          href={getLocalizedHref(
            "/guides/hsa-fsa-spinal-decompression-lmn-guide/#lmn-builder",
            lang
          )}
          className="inline-flex min-h-[40px] items-center rounded-xl bg-slate-950 px-4 py-2 text-xs font-extrabold text-emerald-300 transition hover:bg-slate-800"
        >
          {brief.benefitsCtaLabel} →
        </Link>
        <Link
          href={getLocalizedHref("/shipping/", lang)}
          className="inline-flex min-h-[40px] items-center rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-800 transition hover:border-teal-700 hover:text-teal-800"
        >
          {brief.shippingCtaLabel} →
        </Link>
      </div>

      <p className="mt-4 flex items-center gap-1.5 border-t border-slate-200/80 pt-3 text-[11px] font-semibold text-slate-500">
        <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-teal-700" />
        <span>{brief.provenanceLine}</span>
      </p>
    </section>
  );
}
