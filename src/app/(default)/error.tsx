"use client";

import { DEFAULT_SITE_LOCALE } from "@/lib/region-config";
import { RouteErrorFallback } from "@/components/ui/RouteErrorFallback";

export default function DefaultLocaleError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return <RouteErrorFallback error={error} reset={reset} lang={DEFAULT_SITE_LOCALE} />;
}
