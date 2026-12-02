import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Locale } from "@/i18n/types";
import { ACTIVE_NON_DEFAULT_LOCALES } from "@/lib/region-config";
import {
  getAllVideoSlugs,
  getLocalizedVideo,
  getVideoBySlug,
} from "@/data/videos";
import { buildPageMetadata } from "@/lib/page-metadata";
import { VideoWatchPage } from "@/components/pages/VideoWatchPage";

export const dynamicParams = false;

export function generateStaticParams() {
  return ACTIVE_NON_DEFAULT_LOCALES.flatMap((lang) =>
    getAllVideoSlugs().map((slug) => ({ lang, slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: Locale; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  const video = getVideoBySlug(slug);
  if (!video) return {};
  const lv = getLocalizedVideo(video.slug, lang);
  return buildPageMetadata({
    path: `/watch/${video.slug}/`,
    lang,
    title: lv.metaTitle,
    description: lv.metaDescription,
    image: video.thumbnail,
  });
}

export default async function LocalizedWatchDetailPage({
  params,
}: {
  params: Promise<{ lang: Locale; slug: string }>;
}) {
  const { lang, slug } = await params;
  const video = getVideoBySlug(slug);
  if (!video) notFound();
  return <VideoWatchPage lang={lang} videoSlug={video.slug} />;
}

