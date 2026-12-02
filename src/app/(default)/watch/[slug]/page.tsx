import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getAllVideoSlugs,
  getLocalizedVideo,
  getVideoBySlug,
} from "@/data/videos";
import { DEFAULT_SITE_LOCALE } from "@/lib/region-config";
import { buildPageMetadata } from "@/lib/page-metadata";
import { VideoWatchPage } from "@/components/pages/VideoWatchPage";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllVideoSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const video = getVideoBySlug(slug);
  if (!video) return {};
  const lv = getLocalizedVideo(video.slug, DEFAULT_SITE_LOCALE);
  return buildPageMetadata({
    path: `/watch/${video.slug}/`,
    lang: DEFAULT_SITE_LOCALE,
    title: lv.metaTitle,
    description: lv.metaDescription,
    image: video.thumbnail,
  });
}

export default async function WatchDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const video = getVideoBySlug(slug);
  if (!video) notFound();
  return <VideoWatchPage lang={DEFAULT_SITE_LOCALE} videoSlug={video.slug} />;
}

