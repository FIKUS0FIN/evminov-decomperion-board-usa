import type { Metadata } from "next";
import { DEFAULT_SITE_LOCALE } from "@/lib/region-config";
import {
  getSharedMetadata,
  sharedViewport,
  WebsiteLayout,
} from "@/components/layout/WebsiteLayout";

export const viewport = sharedViewport;

export function generateMetadata(): Metadata {
  return getSharedMetadata(DEFAULT_SITE_LOCALE);
}

export default function DefaultLocaleLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <WebsiteLayout lang={DEFAULT_SITE_LOCALE}>{children}</WebsiteLayout>;
}
