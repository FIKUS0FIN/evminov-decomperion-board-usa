import type { Metadata } from "next";
import { BiomechanicalCalculator } from "@/components/sections/BiomechanicalCalculator";
import { DEFAULT_SITE_LOCALE } from "@/lib/region-config";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `Spine Angle Calculator Widget | ${SITE_CONFIG.brandName}`,
  robots: { index: false, follow: true },
  alternates: {
    canonical: `${SITE_CONFIG.canonicalOrigin}/calculator/`,
  },
};

export default function EmbedCalculatorPage() {
  return (
    <main className="mx-auto max-w-5xl px-3 py-4 sm:px-5 sm:py-6">
      <BiomechanicalCalculator lang={DEFAULT_SITE_LOCALE} embedded />
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-slate-600">
        <span>
          General Wellness &amp; Spine Conditioning Tool •{" "}
          {SITE_CONFIG.brandName}
        </span>
        <a
          href={`${SITE_CONFIG.canonicalOrigin}/calculator/`}
          target="_blank"
          rel="noopener"
          className="font-bold text-teal-700 underline decoration-teal-700/40 underline-offset-2 hover:text-teal-900"
        >
          Powered by Evminov Spine Biomechanics →
        </a>
      </div>
    </main>
  );
}
