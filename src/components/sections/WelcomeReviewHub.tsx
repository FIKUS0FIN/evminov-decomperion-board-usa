"use client";

import { useEffect, useState } from "react";
import { Check, Copy, ExternalLink, Star } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";
import { LiteYouTube } from "@/components/ui/LiteYouTube";
import { sendEcommerceEvent, sendGTMEvent } from "@/lib/gtm";
import { Locale } from "@/i18n/types";
import { WELCOME_HUB_COPY } from "@/i18n/locales/chrome";


export function WelcomeReviewHub({ lang = "en" }: { lang?: Locale }) {
  const w = WELCOME_HUB_COPY[lang];
  const SAMPLE_PROMPTS = w.samplePrompts;
  const [draft, setDraft] = useState(w.samplePrompts[0]);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      const qs = new URLSearchParams(window.location.search);
      const orderRef = qs.get("order")?.trim();
      if (!orderRef || !/^EV-/i.test(orderRef)) return;
      const trackedKey = `evminov_purchase_tracked_${orderRef}`;
      if (window.sessionStorage.getItem(trackedKey)) return;

      let pendingOrder: {
        orderRef?: string;
        value?: number;
        productSlug?: string;
        productName?: string;
        boardWidth?: string;
        shipping?: string;
      } | null = null;
      try {
        const raw = window.sessionStorage.getItem("evminov_pending_order_v1");
        if (raw) pendingOrder = JSON.parse(raw);
      } catch {
        // ignore storage errors
      }

      const value =
        pendingOrder && typeof pendingOrder.value === "number"
          ? pendingOrder.value
          : 0;
      const itemId = pendingOrder?.productSlug || "evminov-board";
      const itemName = pendingOrder?.productName || "Evminov Spine Decompression Board";
      const variant =
        pendingOrder?.boardWidth && pendingOrder?.shipping
          ? `${pendingOrder.boardWidth}_${pendingOrder.shipping}`
          : undefined;

      sendEcommerceEvent("purchase", {
        transaction_id: orderRef,
        value,
        items: [
          {
            item_id: itemId,
            item_name: itemName,
            item_brand: "Evminov",
            item_category: "Spine Decompression Board",
            ...(variant ? { item_variant: variant } : {}),
            price: value,
            quantity: 1,
          },
        ],
        extraParams: {
          locale: lang,
          product_slug: pendingOrder?.productSlug,
          source: pendingOrder ? "stripe_return" : "welcome_order_link",
        },
      });
      window.sessionStorage.setItem(trackedKey, "1");
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(draft);
      setCopied(true);
      sendGTMEvent("review_copy_click", { channel: "google_review_hub" });
      setTimeout(() => setCopied(false), 3000);
    } catch {
      // ignore
    }
  };

  return (
    <div className="space-y-10">
      <div className="grid gap-6 md:grid-cols-2">
        <LiteYouTube
          videoId={SITE_CONFIG.videos.wallMounting.id}
          title={w.wallMountingVideoTitle}
          thumbnail={SITE_CONFIG.videos.wallMounting.thumbnail}
        />
        <LiteYouTube
          videoId={SITE_CONFIG.videos.methodDemo.id}
          title={w.methodDemoVideoTitle}
          thumbnail={SITE_CONFIG.videos.methodDemo.thumbnail}
        />
      </div>

      {/* Smista vCard-inspired 1-Tap Clipboard Review Flywheel */}
      <div className="rounded-3xl border border-amber-200 bg-amber-50/60 p-6 md:p-8">
        <div className="flex items-center gap-1 text-amber-500">
          {[1, 2, 3, 4, 5].map((n) => (
            <Star key={n} className="h-5 w-5 fill-current" />
          ))}
        </div>
        <h2 className="mt-3 font-display text-2xl font-black text-slate-950">
          {w.reviewHeading}
        </h2>
        <p className="mt-2 text-sm text-slate-700">
          {w.reviewSubtitle}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {SAMPLE_PROMPTS.map((sample, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setDraft(sample)}
              className="rounded-lg border border-amber-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-800 hover:bg-amber-100"
            >
              {w.templateWord} {idx + 1}
            </button>
          ))}
        </div>

        <textarea
          rows={3}
          aria-label={w.textareaAria}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          className="mt-3 w-full rounded-2xl border border-amber-200 bg-white p-4 text-sm text-slate-900"
        />

        <div className="mt-4 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2 rounded-xl bg-slate-950 px-5 py-3 text-sm font-bold text-white hover:bg-slate-800"
          >
            {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
            <span>{copied ? w.copiedBtn : w.copyBtn}</span>
          </button>
          <a
            href={SITE_CONFIG.youtubeChannelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-900 hover:bg-slate-50"
          >
            <span>{w.youtubeBtn}</span>
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
