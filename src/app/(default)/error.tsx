"use client";

import { RouteErrorFallback } from "@/components/ui/RouteErrorFallback";

export default function DefaultLocaleError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return <RouteErrorFallback error={error} reset={reset} lang="en" />;
}
