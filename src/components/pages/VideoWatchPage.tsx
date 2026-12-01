import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, PlayCircle } from "lucide-react";
import { Locale } from "@/i18n/types";
import {
  getLocalizedVideo,
  getVideoWatchUi,
  OFFICIAL_VIDEOS,
  type VideoSlug,
} from "@/data/videos";
import { getCanonicalUrl, getLocalizedHref } from "@/lib/url";
import { OptimizedImage } from "@/components/ui/OptimizedImage";
import { WatchPagePlayer } from "@/components/ui/WatchPagePlayer";
import { BreadcrumbJsonLd, VideoObjectJsonLd } from "@/components/seo/JsonLd";

export function VideoWatchPage({
  lang,
  videoSlug,
}: {
  lang: Locale;
  videoSlug: VideoSlug;
}) {
  const video = getLocalizedVideo(videoSlug, lang);
  const ui = getVideoWatchUi(lang);
  const otherRaw = OFFICIAL_VIDEOS.find((v) => v.slug !== videoSlug);
  const otherVideo = otherRaw ? getLocalizedVideo(otherRaw.slug, lang) : null;

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: ui.breadcrumbHome, url: getCanonicalUrl("/", lang) },
          { name: ui.breadcrumbVideos, url: getCanonicalUrl("/watch/", lang) },
          {
            name: video.title,
            url: getCanonicalUrl(`/watch/${video.slug}/`, lang),
          },
        ]}
      />
      <VideoObjectJsonLd lang={lang} videoSlug={video.slug} />

      <div className="mx-auto max-w-5xl px-4 py-6 sm:py-10">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-extrabold text-emerald-900">
            <PlayCircle className="h-3.5 w-3.5" />
            <span>{video.badge}</span>
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs font-bold text-slate-700">
            <Clock className="h-3 w-3" />
            <span>{video.durationLabel}</span>
          </span>
          <span className="text-xs font-semibold text-slate-500">
            {ui.channelLabel}
          </span>
        </div>

        <h1 className="mt-3 break-words font-display text-2xl font-black leading-tight tracking-tight text-slate-950 sm:text-3xl md:text-4xl">
          {video.title}
        </h1>

        {/* Primary Above-the-Fold Video Player & Interactive Chapters */}
        <div className="mt-5">
          <WatchPagePlayer
            videoId={video.id}
            title={video.title}
            chapters={video.chapters}
            chaptersHeading={ui.chaptersHeading}
            watchOnYoutubeLabel={ui.watchOnYoutube}
          />
        </div>

        {/* Summary & Key Takeaways */}
        <div className="mt-8 grid gap-6 md:grid-cols-12">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs md:col-span-7">
            <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
              {video.summary}
            </p>
            <h2 className="mt-5 font-display text-base font-black text-slate-950">
              {ui.takeawaysHeading}
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-700">
              {video.keyTakeaways.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Related Official Video Card */}
          {otherVideo && (
            <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50 p-5 md:col-span-5">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-teal-700">
                  {ui.relatedHeading}
                </p>
                <Link
                  href={getLocalizedHref(`/watch/${otherVideo.slug}/`, lang)}
                  className="group mt-3 block overflow-hidden rounded-xl border border-slate-200 bg-slate-950"
                >
                  <div className="relative aspect-video w-full">
                    <OptimizedImage
                      src={otherVideo.thumbnail}
                      alt={otherVideo.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 40vw"
                      className="object-cover opacity-90 transition-transform duration-300 group-hover:scale-105"
                    />
                    <span className="absolute right-2.5 top-2.5 rounded-full bg-slate-950/85 px-2.5 py-0.5 font-mono text-[11px] font-bold text-white">
                      {otherVideo.durationLabel}
                    </span>
                  </div>
                </Link>
                <h2 className="mt-3 font-display text-base font-extrabold text-slate-950">
                  <Link
                    href={getLocalizedHref(`/watch/${otherVideo.slug}/`, lang)}
                    className="hover:text-teal-700"
                  >
                    {otherVideo.title}
                  </Link>
                </h2>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600">
                  {otherVideo.summary}
                </p>
              </div>
              <Link
                href={getLocalizedHref(`/watch/${otherVideo.slug}/`, lang)}
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-extrabold text-teal-700 hover:underline"
              >
                <span>{ui.watchFullPageLabel}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          )}
        </div>

        {/* Bottom Conversion Banner */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl bg-[#0B1F3A] p-6 text-white sm:flex-row sm:items-center">
          <div className="max-w-xl">
            <h2 className="font-display text-lg font-black sm:text-xl">
              {ui.ctaHeading}
            </h2>
            <p className="mt-1 text-xs text-slate-300 sm:text-sm">{ui.ctaSub}</p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Link
              href={getLocalizedHref("/products/", lang)}
              className="inline-flex items-center justify-center rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-white/20"
            >
              {ui.ctaCompare}
            </Link>
            <Link
              href={getLocalizedHref("/order/", lang)}
              data-track-location="video_watch_order"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2.5 text-xs font-black text-slate-950 transition hover:bg-emerald-400"
            >
              <span>{ui.ctaOrder}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
