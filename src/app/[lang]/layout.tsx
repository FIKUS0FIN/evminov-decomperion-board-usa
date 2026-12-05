import type { Metadata } from "next";
import { notFound } from "next/navigation";
import "@/app/globals.css";
import { inter, jakarta, onest } from "@/lib/fonts";
import { Locale } from "@/i18n/types";
import {
  ACTIVE_NON_DEFAULT_LOCALES,
  EU_ORIGIN,
  EU_WAVE1_LOCALES,
  IS_EUROPE,
  isEuWave1Locale,
} from "@/lib/region-config";
import { EU_WAVE1_STOREFRONTS } from "@/data/eu-wave1-storefronts";
import { getHreflangAlternates } from "@/lib/url";
import { GoogleTagManager } from "@/components/analytics/GoogleTagManager";
import {
  getSharedMetadata,
  sharedViewport,
  WebsiteLayout,
} from "@/components/layout/WebsiteLayout";

export const dynamicParams = false;
export const viewport = sharedViewport;

export function generateStaticParams() {
  const langs: string[] = [
    ...ACTIVE_NON_DEFAULT_LOCALES,
    ...(IS_EUROPE ? EU_WAVE1_LOCALES : []),
  ];
  return langs.map((lang) => ({ lang }));
}

function asNonDefaultLocale(raw: string): Locale | null {
  return (ACTIVE_NON_DEFAULT_LOCALES as readonly string[]).includes(raw)
    ? (raw as Locale)
    : null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang: raw } = await params;
  if (IS_EUROPE && isEuWave1Locale(raw)) {
    const copy = EU_WAVE1_STOREFRONTS[raw];
    const canonical = `${EU_ORIGIN}/${raw}/`;
    return {
      metadataBase: new URL(EU_ORIGIN),
      title: copy.metaTitle,
      description: copy.metaDescription,
      keywords: copy.keywords,
      alternates: {
        canonical,
        languages: getHreflangAlternates("/"),
      },
      openGraph: {
        type: "website",
        locale: copy.ogLocale,
        url: canonical,
        siteName: "Evminov Spine Systems Europe",
        title: copy.metaTitle,
        description: copy.metaDescription,
        images: [
          {
            url: `${EU_ORIGIN}/images/social/evminov-decompression-studio-preview.jpg`,
            width: 1200,
            height: 630,
            alt: copy.metaTitle,
          },
        ],
      },
      robots: { index: true, follow: true },
    };
  }
  const lang = asNonDefaultLocale(raw);
  if (!lang) return {};
  return getSharedMetadata(lang);
}

export default async function LocalizedLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang: raw } = await params;
  if (IS_EUROPE && isEuWave1Locale(raw)) {
    return (
      <html
        lang={raw}
        dir={raw === "he" ? "rtl" : "ltr"}
        data-region={raw === "he" ? "IL" : "EU"}
        className="scroll-smooth"
        suppressHydrationWarning
      >
        <body
          suppressHydrationWarning
          className={`${inter.variable} ${jakarta.variable} ${onest.variable} font-sans antialiased bg-[var(--surface-page)] text-slate-900`}
        >
          <GoogleTagManager />
          {children}
        </body>
      </html>
    );
  }
  const lang = asNonDefaultLocale(raw);
  if (!lang) notFound();
  return <WebsiteLayout lang={lang}>{children}</WebsiteLayout>;
}
