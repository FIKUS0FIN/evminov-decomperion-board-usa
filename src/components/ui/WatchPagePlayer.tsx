"use client";

import { useEffect, useState } from "react";
import { ExternalLink, Play, Sparkles } from "lucide-react";
import type { VideoChapterSpec } from "@/data/videos";
import { sendGTMEvent } from "@/lib/gtm";

interface WatchPagePlayerProps {
  videoId: string;
  title: string;
  chapters: readonly VideoChapterSpec[];
  chaptersHeading: string;
  watchOnYoutubeLabel: string;
}

export function WatchPagePlayer({
  videoId,
  title,
  chapters,
  chaptersHeading,
  watchOnYoutubeLabel,
}: WatchPagePlayerProps) {
  const [startOffset, setStartOffset] = useState<number | null>(null);
  const [autoplay, setAutoplay] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const rawT = params.get("t");
    if (!rawT) return;
    const parsed = Number.parseInt(rawT, 10);
    if (Number.isFinite(parsed) && parsed > 0) {
      setStartOffset(parsed);
      setAutoplay(false);
    }
  }, []);

  const handleSelectChapter = (chapter: VideoChapterSpec) => {
    setStartOffset(chapter.startOffset);
    setAutoplay(true);
    const url = new URL(window.location.href);
    url.searchParams.set("t", String(chapter.startOffset));
    window.history.replaceState({}, "", url.toString());
    sendGTMEvent("video_play", {
      video_id: videoId,
      video_title: `${title} (${chapter.timeLabel})`,
      video_chapter: chapter.timeLabel,
      video_offset_sec: chapter.startOffset,
    });
  };

  const embedParams = new URLSearchParams({
    rel: "0",
    modestbranding: "1",
  });
  if (startOffset !== null && startOffset > 0) {
    embedParams.set("start", String(startOffset));
  }
  if (autoplay) {
    embedParams.set("autoplay", "1");
  }

  const embedSrc = `https://www.youtube.com/embed/${videoId}?${embedParams.toString()}`;

  return (
    <div className="space-y-5">
      {/* Primary Above-the-Fold Video Embed */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 shadow-2xl ring-1 ring-emerald-500/20 sm:rounded-3xl">
        <div className="relative aspect-video w-full bg-slate-950">
          <iframe
            key={`${videoId}-${startOffset ?? "init"}-${autoplay ? "auto" : "static"}`}
            className="h-full w-full"
            src={embedSrc}
            title={title}
            referrerPolicy="strict-origin-when-cross-origin"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      </div>

      {/* Interactive Chapters / Key Moments Bar */}
      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 font-display text-sm font-black uppercase tracking-wider text-slate-900">
            <Sparkles className="h-4 w-4 text-emerald-600" />
            <span>{chaptersHeading}</span>
          </h2>
          <a
            href={`https://www.youtube.com/watch?v=${videoId}`}
            target="_blank"
            rel="noopener noreferrer"
            data-track-location="video_watch_youtube"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-700 hover:underline"
          >
            <span>{watchOnYoutubeLabel}</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="mt-3.5 grid gap-3 sm:grid-cols-3">
          {chapters.map((chapter) => {
            const isActive =
              startOffset !== null &&
              startOffset >= chapter.startOffset &&
              startOffset < chapter.endOffset;
            return (
              <button
                key={chapter.startOffset}
                type="button"
                onClick={() => handleSelectChapter(chapter)}
                className={`group flex flex-col items-start rounded-xl border p-3.5 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                  isActive
                    ? "border-emerald-500 bg-emerald-50/70 shadow-sm"
                    : "border-slate-200 bg-white hover:border-teal-500 hover:shadow-sm"
                }`}
              >
                <span className="inline-flex items-center gap-1.5 rounded-md bg-slate-900 px-2 py-0.5 font-mono text-[11px] font-bold text-emerald-300">
                  <Play className="h-2.5 w-2.5 fill-current" />
                  <span>{chapter.timeLabel}</span>
                </span>
                <span className="mt-2 font-display text-xs font-extrabold text-slate-950 group-hover:text-teal-800 sm:text-sm">
                  {chapter.name}
                </span>
                <span className="mt-1 text-xs leading-relaxed text-slate-600">
                  {chapter.detail}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

