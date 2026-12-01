import Link from "next/link";
import { ArrowRight, Clock, Play, PlayCircle } from "lucide-react";
import { Locale } from "@/i18n/types";
import {
  getLocalizedVideo,
  getVideoWatchUi,
  OFFICIAL_VIDEOS,
} from "@/data/videos";
import { getLocalizedHref } from "@/lib/url";
import { OptimizedImage } from "@/components/ui/OptimizedImage";
import { VideosHubJsonLd } from "@/components/seo/JsonLd";

export function VideosHubPage({ lang }: { lang: Locale }) {
  const ui = getVideoWatchUi(lang);

  return (
    <>
      <VideosHubJsonLd lang={lang} />

      <div className="mx-auto max-w-6xl px-4 py-7 sm:py-10 md:py-12">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3.5 py-1 text-xs font-extrabold text-emerald-900">
          <PlayCircle className="h-3.5 w-3.5" />
          <span>{ui.hubEyebrow}</span>
        </span>

        <h1 className="mt-3 break-words font-display text-[1.75rem] font-black leading-[1.15] tracking-tight text-slate-950 sm:text-3xl md:text-4xl">
          {ui.hubTitle}
        </h1>
        <p className="mt-2.5 max-w-3xl text-sm text-slate-600 sm:mt-3 sm:text-base">
          {ui.hubSubtitle}
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {OFFICIAL_VIDEOS.map((raw) => {
            const v = getLocalizedVideo(raw.slug, lang);
            const href = getLocalizedHref(`/watch/${v.slug}/`, lang);
            return (
              <article
                key={v.slug}
                className="flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:border-teal-600 hover:shadow-lg"
              >
                <Link
                  href={href}
                  className="group relative aspect-video w-full overflow-hidden bg-slate-950"
                >
                  <OptimizedImage
                    src={v.thumbnail}
                    alt={v.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover opacity-90 transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-slate-950/20" />
                  <div className="absolute left-3.5 right-3.5 top-3.5 flex items-center justify-between gap-2">
                    <span className="rounded-full border border-emerald-400/40 bg-slate-950/80 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-emerald-300 backdrop-blur-md">
                      {v.badge}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-slate-950/85 px-2.5 py-1 font-mono text-[11px] font-bold text-white backdrop-blur-md">
                      <Clock className="h-3 w-3" />
                      <span>{v.durationLabel}</span>
                    </span>
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-slate-950 ring-4 ring-white/30 shadow-xl transition-transform duration-300 group-hover:scale-110">
                      <Play className="ml-1 h-6 w-6 fill-current" />
                    </span>
                  </div>
                </Link>

                <div className="flex flex-1 flex-col p-6">
                  <h2 className="font-display text-xl font-black text-slate-950">
                    <Link href={href} className="hover:text-teal-700">
                      {v.title}
                    </Link>
                  </h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                    {v.summary}
                  </p>
                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
                    <span className="text-xs font-bold text-slate-500">
                      {ui.chaptersCountLabel} • {v.durationLabel}
                    </span>
                    <Link
                      href={href}
                      className="inline-flex items-center gap-1.5 text-xs font-extrabold text-teal-700 hover:underline"
                    >
                      <span>{ui.watchFullPageLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-3xl bg-[#0B1F3A] p-6 text-white sm:flex-row sm:items-center sm:p-8">
          <div className="max-w-xl">
            <h2 className="font-display text-xl font-black">{ui.ctaHeading}</h2>
            <p className="mt-1.5 text-sm text-slate-300">{ui.ctaSub}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href={getLocalizedHref("/products/", lang)}
              className="inline-flex items-center justify-center rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-xs font-bold text-white transition hover:bg-white/20"
            >
              {ui.ctaCompare}
            </Link>
            <Link
              href={getLocalizedHref("/order/", lang)}
              data-track-location="videos_hub_order"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-500 px-5 py-3 text-xs font-black text-slate-950 transition hover:bg-emerald-400"
            >
              <span>{ui.ctaOrder}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
