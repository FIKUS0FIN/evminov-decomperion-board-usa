"use client";

import { useEffect, useState } from "react";
import {
  getRegionalHubStatus,
  type RegionalHubStatus,
  type VisualRegion,
} from "@/lib/regional-experience";

export function RegionalHubStatusPill({
  region,
  className = "",
}: {
  region: VisualRegion;
  className?: string;
}) {
  const [hubStatus, setHubStatus] = useState<RegionalHubStatus | null>(null);

  useEffect(() => {
    setHubStatus(getRegionalHubStatus(region));
  }, [region]);

  if (!hubStatus) return null;

  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-[10px] font-semibold text-slate-200 ${className}`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          hubStatus.isOnline ? "bg-emerald-400 animate-pulse" : "bg-amber-400"
        }`}
      />
      <span>
        {hubStatus.hubCity} • {hubStatus.localTime24} {hubStatus.timezoneLabel}
      </span>
    </span>
  );
}
