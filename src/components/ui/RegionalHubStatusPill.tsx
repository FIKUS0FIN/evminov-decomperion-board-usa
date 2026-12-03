"use client";

import { useEffect, useState } from "react";
import {
  getRegionalHubStatus,
  type RegionalHubStatus,
  type VisualRegion,
} from "@/lib/regional-experience";

export function RegionalHubStatusPill({
  region,
  variant = "dark",
  className = "",
}: {
  region: VisualRegion;
  variant?: "dark" | "light";
  className?: string;
}) {
  const [hubStatus, setHubStatus] = useState<RegionalHubStatus | null>(null);

  useEffect(() => {
    setHubStatus(getRegionalHubStatus(region));
  }, [region]);

  if (!hubStatus) return null;

  const surfaceClasses =
    variant === "light"
      ? "border-stone-200 bg-[var(--surface-tint)] text-slate-800"
      : "border-white/15 bg-white/5 text-slate-200";

  const dotClasses = hubStatus.isOnline
    ? variant === "light"
      ? "bg-emerald-500 animate-pulse"
      : "bg-emerald-400 animate-pulse"
    : "bg-amber-400";

  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${surfaceClasses} ${className}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${dotClasses}`} />
      <span>
        {hubStatus.hubCity} • {hubStatus.localTime24} {hubStatus.timezoneLabel}
      </span>
    </span>
  );
}
