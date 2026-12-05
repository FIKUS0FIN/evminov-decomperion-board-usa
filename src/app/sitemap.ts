import { MetadataRoute } from "next";
import { type Locale } from "@/i18n/types";
import { SITE_CONFIG } from "@/lib/site-config";
import {
  ACTIVE_LOCALES,
  DEFAULT_SITE_LOCALE,
  EU_ORIGIN,
  EU_WAVE1_LOCALES,
  IS_CANADA,
  IS_EUROPE,
  IS_UKRAINE,
  REGION_CONFIG,
} from "@/lib/region-config";
import { getCanonicalUrl, getHreflangAlternates } from "@/lib/url";
import { getLocalizedVideo, OFFICIAL_VIDEOS, type VideoSlug } from "@/data/videos";
import { OFFICIAL_ACCESSORIES, PRODUCTS } from "@/data/products";
import { COMPARISONS } from "@/data/comparisons";
import { CONDITIONS } from "@/data/conditions";
import { GUIDES } from "@/data/guides";
import { PATENTS } from "@/data/heritage";
import { US_STATES } from "@/data/us-states";
import { GLOBAL_TIER1_DESTINATIONS } from "@/data/global-shipping";
import { CA_PROVINCES } from "@/data/ca-provinces";
import { EU_COUNTRIES } from "@/data/eu-countries";
import { UA_CITIES } from "@/data/ua-cities";

export const dynamic = "force-static";

function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function buildSitemapVideos(origin: string, lang: Locale, videoSlug: VideoSlug) {
  const v = getLocalizedVideo(videoSlug, lang);
  return [
    {
      title: escapeXml(v.title),
      thumbnail_loc: `${origin}${v.thumbnail}`,
      description: escapeXml(v.description),
      player_loc: `https://www.youtube.com/embed/${v.id}`,
      duration: v.durationSeconds,
      publication_date: v.uploadDate,
      family_friendly: "yes" as const,
    },
  ];
}

interface RouteSpec {
  path: string;
  priority: number;
  changeFrequency: "weekly" | "monthly" | "yearly";
  images?: string[];
  videoSlug?: VideoSlug;
  lastModified?: Date;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = SITE_CONFIG.canonicalOrigin;
  const now = new Date();

  const homeImages = [
    "/images/authentic/home-3piece-ladder-stand.jpg",
    "/images/accessories/standard-pine-board-assembly.png",
    "/images/products/board-studio-incline.jpg",
    "/images/products/board-perspective-view.jpg",
    "/images/authentic/hero-full-device-traction.jpg",
    "/images/authentic/evminov-board-profile.jpg",
    "/images/authentic/vyacheslav-evminov-founder.jpg",
    "/images/products/glisson-loop-studio.jpg",
    "/images/authentic/protective-2bag-travel-set.jpg",
    "/images/authentic/evminov-carriage-accessory.jpg",
    "/images/gallery/youth-paired-traction.jpg",
    "/images/gallery/family-home-lifestyle.jpg",
    "/images/centers/kyiv-center-room.png",
  ].map((p) => `${origin}${p}`);

  const centerImages = [
    "/images/authentic/vyacheslav-evminov-founder.jpg",
    "/images/authentic/clinic-rehab-center-1.jpg",
    "/images/authentic/clinic-rehab-center-2.jpg",
    ...PATENTS.map((d) => d.image),
  ].map((p) => `${origin}${p}`);

  const productCatalogImages = Array.from(
    new Set([
      ...PRODUCTS.flatMap((p) => [p.image, ...p.galleryImages.map((g) => g.url)]),
      ...OFFICIAL_ACCESSORIES.map((acc) => acc.image),
    ])
  ).map((p) => `${origin}${p}`);

  const multilingualRoutes: RouteSpec[] = [
    {
      path: "/",
      priority: 1.0,
      changeFrequency: "weekly",
      images: homeImages,
    },
    {
      path: "/products/",
      priority: 0.95,
      changeFrequency: "weekly",
      images: productCatalogImages,
    },
    { path: "/calculator/", priority: 0.9, changeFrequency: "monthly" },
    { path: "/compare/", priority: 0.9, changeFrequency: "monthly" },
    { path: "/conditions/", priority: 0.9, changeFrequency: "monthly" },
    { path: "/guides/", priority: 0.9, changeFrequency: "weekly" },
    { path: "/watch/", priority: 0.8, changeFrequency: "monthly" },
    ...OFFICIAL_VIDEOS.map((vid) => ({
      path: `/watch/${vid.slug}/`,
      priority: 0.85,
      changeFrequency: "monthly" as const,
      images: [`${origin}${vid.thumbnail}`],
      videoSlug: vid.slug,
    })),
    { path: "/shipping/", priority: 0.85, changeFrequency: "monthly" },
    {
      path: "/centers/",
      priority: 0.85,
      changeFrequency: "monthly",
      images: centerImages,
    },
    {
      path: "/clinics/",
      priority: 0.88,
      changeFrequency: "monthly",
      images: centerImages,
    },
    { path: "/privacy/", priority: 0.3, changeFrequency: "yearly" },
    { path: "/terms/", priority: 0.3, changeFrequency: "yearly" },
    { path: "/shipping-returns/", priority: 0.4, changeFrequency: "yearly" },
    { path: "/wellness-disclaimer/", priority: 0.4, changeFrequency: "yearly" },
    ...PRODUCTS.map((p) => ({
      path: `/products/${p.slug}/`,
      priority: 0.9,
      changeFrequency: "weekly" as const,
      images: Array.from(
        new Set([`${origin}${p.image}`, ...p.galleryImages.map((g) => `${origin}${g.url}`)])
      ),
    })),
    ...COMPARISONS.map((c) => ({
      path: `/compare/${c.slug}/`,
      priority: 0.85,
      changeFrequency: "monthly" as const,
      images: [`${origin}${c.heroImage}`],
    })),
    ...CONDITIONS.map((c) => ({
      path: `/conditions/${c.slug}/`,
      priority: 0.85,
      changeFrequency: "monthly" as const,
      images: [`${origin}${c.heroImage}`],
    })),
    ...GUIDES.map((g) => ({
      path: `/guides/${g.slug}/`,
      priority: 0.8,
      changeFrequency: "monthly" as const,
      images: [`${origin}${g.heroImage}`],
      lastModified: new Date(g.dateModified),
    })),
  ];

  const entries: MetadataRoute.Sitemap = [];

  for (const route of multilingualRoutes) {
    const languages = getHreflangAlternates(route.path);

    for (const loc of ACTIVE_LOCALES) {
      entries.push({
        url: getCanonicalUrl(route.path, loc),
        lastModified: route.lastModified || now,
        changeFrequency: route.changeFrequency,
        priority: loc === DEFAULT_SITE_LOCALE ? route.priority : Number((route.priority * 0.95).toFixed(2)),
        images: route.images,
        ...(route.videoSlug ? { videos: buildSitemapVideos(origin, loc, route.videoSlug) } : {}),
        alternates: { languages },
      });
    }
  }

  // Wave 1 Native European Storefronts on evminov.shop (/it/, /cs/, /sk/, /ro/)
  if (IS_EUROPE) {
    const homeAlternates = getHreflangAlternates("/");
    for (const waveLoc of EU_WAVE1_LOCALES) {
      entries.push({
        url: `${EU_ORIGIN}/${waveLoc}/`,
        lastModified: now,
        changeFrequency: "weekly",
        priority: 0.95,
        images: homeImages,
        alternates: { languages: homeAlternates },
      });
    }
  }

  // Programmatic Regional Shipping Pages (50 US States + 5 Global Tier-1 Air Courier, 13 CA Provinces, 19 EU Countries, 24 UA Cities)
  const regionalLocations = IS_UKRAINE
    ? UA_CITIES
    : IS_EUROPE
    ? EU_COUNTRIES
    : IS_CANADA
    ? CA_PROVINCES
    : [...US_STATES, ...GLOBAL_TIER1_DESTINATIONS];
  for (const locItem of regionalLocations) {
    const url = getCanonicalUrl(`/shipping/${locItem.slug}/`, DEFAULT_SITE_LOCALE);
    entries.push({
      url,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.75,
      alternates: {
        languages: {
          [REGION_CONFIG.defaultHreflang]: url,
          "x-default": url,
        },
      },
    });
  }

  return entries;
}
