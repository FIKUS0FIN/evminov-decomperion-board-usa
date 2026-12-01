"use client";

import { useParams } from "next/navigation";
import { isValidLocale, Locale } from "@/i18n/types";
import { RouteErrorFallback } from "@/components/ui/RouteErrorFallback";

export default function LocalizedError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const params = useParams<{ lang?: string }>();
  const rawLang = typeof params?.lang === "string" ? params.lang : "";
  const resolvedLang: Locale = isValidLocale(rawLang) ? rawLang : "en";

  return <RouteErrorFallback error={error} reset={reset} lang={resolvedLang} />;
}
