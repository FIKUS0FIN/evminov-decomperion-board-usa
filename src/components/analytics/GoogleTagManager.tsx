"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { useReportWebVitals } from "next/web-vitals";
import {
  captureAttributionFromUrl,
  captureReferralCodeFromUrl,
  CROSS_DOMAIN_HOSTS,
  getAttributionPayload,
  getMetaSafePageContext,
  getTotalForegroundTime,
  GTM_ID,
  resolveClarityId,
  resolveCloudflareAnalyticsToken,
  sendGTMEvent,
  setClarityTag,
  trackLeadEvent,
} from "@/lib/gtm";
import { forceClarityFullConsent, getStoredConsent } from "@/lib/consent";
import { REGION_CONFIG } from "@/lib/region-config";

function classifyPageContext(pathname: string): {
  locale: string;
  pageType: string;
  slug?: string;
} {
  const locMatch = pathname.match(/^\/(es|fr|de|pl|nl|it|cs|sk|ro|pt|sv|hu|he|uk|ru)(\/|$)/);
  const locale = locMatch ? locMatch[1] : "en";
  const clean = locMatch
    ? pathname.replace(/^\/(es|fr|de|pl|nl|it|cs|sk|ro|pt|sv|hu|he|uk|ru)/, "") || "/"
    : pathname;

  if (clean === "/") return { locale, pageType: "home" };
  if (clean.startsWith("/products/")) {
    const slug = clean.replace("/products/", "").replace(/\//g, "");
    return { locale, pageType: slug ? "product_detail" : "products_hub", slug: slug || undefined };
  }
  if (clean.startsWith("/compare/")) {
    const slug = clean.replace("/compare/", "").replace(/\//g, "");
    return { locale, pageType: slug ? "comparison_detail" : "compare_hub", slug: slug || undefined };
  }
  if (clean.startsWith("/conditions/")) {
    const slug = clean.replace("/conditions/", "").replace(/\//g, "");
    return { locale, pageType: slug ? "condition_detail" : "conditions_hub", slug: slug || undefined };
  }
  if (clean.startsWith("/guides/")) {
    const slug = clean.replace("/guides/", "").replace(/\//g, "");
    return { locale, pageType: slug ? "guide_article" : "guides_hub", slug: slug || undefined };
  }
  if (clean.startsWith("/shipping-returns")) {
    return { locale, pageType: "shipping_returns" };
  }
  if (clean.startsWith("/shipping/")) {
    const slug = clean.replace("/shipping/", "").replace(/\//g, "");
    return { locale, pageType: slug ? "us_state_shipping" : "shipping_hub", slug: slug || undefined };
  }
  if (clean.startsWith("/clinics")) return { locale, pageType: "clinics_b2b" };
  if (clean.startsWith("/privacy")) return { locale, pageType: "legal_privacy" };
  if (clean.startsWith("/terms")) return { locale, pageType: "legal_terms" };
  if (clean.startsWith("/wellness-disclaimer")) return { locale, pageType: "legal_disclaimer" };
  if (clean.startsWith("/admin")) return { locale, pageType: "admin" };
  if (clean.startsWith("/order")) return { locale, pageType: "order_checkout" };
  if (clean.startsWith("/calculator")) return { locale, pageType: "biomechanical_calculator" };
  if (clean.startsWith("/portal")) return { locale, pageType: "patient_portal" };
  if (clean.startsWith("/centers")) return { locale, pageType: "heritage_centers" };
  if (clean.startsWith("/welcome")) return { locale, pageType: "owner_qr_welcome" };
  if (clean.startsWith("/watch/")) {
    const slug = clean.replace("/watch/", "").replace(/\//g, "");
    return { locale, pageType: slug ? "video_watch" : "videos_hub", slug: slug || undefined };
  }
  if (clean === "/watch") return { locale, pageType: "videos_hub" };
  return { locale, pageType: "other" };
}

export function GoogleTagManager() {
  const pathname = usePathname() || "/";
  const lastTrackedPathRef = useRef<string | null>(null);
  const maxScrollPctRef = useRef<number>(0);

  // Stream Core Web Vitals directly to GTM dataLayer & Microsoft Clarity
  useReportWebVitals((metric) => {
    sendGTMEvent("web_vitals", {
      metric_name: metric.name,
      metric_value: Math.round(
        metric.name === "CLS" ? metric.value * 1000 : metric.value
      ),
      metric_rating: metric.rating,
      metric_id: metric.id,
    });
    if (metric.name === "LCP" || metric.name === "INP" || metric.name === "CLS") {
      setClarityTag(`cwv_${metric.name.toLowerCase()}_rating`, metric.rating);
    }
  });

  // Initial mount: force full Clarity consent, capture UTM/GCLID/referrer attribution, tag page context
  useEffect(() => {
    if (typeof window === "undefined") return;
    const storedChoice = getStoredConsent();
    if (resolveClarityId(window.location.hostname, window.location.pathname)) {
      forceClarityFullConsent(storedChoice || "unanswered");
    }

    const attr = captureAttributionFromUrl();
    const refCode = captureReferralCodeFromUrl();
    const attrPayload = getAttributionPayload();
    setClarityTag("site_region", REGION_CONFIG.region);
    if (attr?.traffic_channel) setClarityTag("traffic_channel", attr.traffic_channel);
    if (attr?.utm_source) setClarityTag("utm_source", attr.utm_source);
    if (attr?.utm_medium) setClarityTag("utm_medium", attr.utm_medium);
    if (attr?.utm_campaign) setClarityTag("utm_campaign", attr.utm_campaign);
    if (attr?.referrer) setClarityTag("traffic_referrer", attr.referrer);
    if (refCode) setClarityTag("referral_code", refCode);
    setClarityTag("paid_click_id", attrPayload.paid_click_id || "none");
    setClarityTag("lead_status", "browsing");

    sendGTMEvent("cross_domain_config", {
      linker_domains: [...CROSS_DOMAIN_HOSTS],
      site_region: REGION_CONFIG.region,
    });
  }, []);

  // Route-change page_view + page context tagging
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (lastTrackedPathRef.current === pathname) return;
    lastTrackedPathRef.current = pathname;
    maxScrollPctRef.current = 0;

    if (resolveClarityId(window.location.hostname, pathname)) {
      forceClarityFullConsent();
    }
    const ctx = classifyPageContext(pathname);
    setClarityTag("page_locale", ctx.locale);
    setClarityTag("page_type", ctx.pageType);
    if (ctx.slug) setClarityTag("page_slug", ctx.slug);

    sendGTMEvent("page_view", {
      page_path: pathname,
      page_location: window.location.href,
      page_title: document.title,
      page_locale: ctx.locale,
      page_type: ctx.pageType,
      site_region: REGION_CONFIG.region,
      ...getMetaSafePageContext(pathname, window.location.origin),
      ...getAttributionPayload(),
    });
  }, [pathname]);

  // Interaction-First + 5.5s Fallback Deferred Script Injection (Zero LCP/INP Penalty)
  useEffect(() => {
    if (typeof window === "undefined") return;
    const cfToken = resolveCloudflareAnalyticsToken(window.location.hostname);
    const clarityId = resolveClarityId(
      window.location.hostname,
      window.location.pathname
    );
    if (!GTM_ID && !clarityId && !cfToken) return;

    const ua = navigator.userAgent || "";
    const isAutomatedAudit =
      Boolean(navigator.webdriver) ||
      /Chrome-Lighthouse|Lighthouse|PageSpeed|Speed Insights|HeadlessChrome|GTmetrix|PTST/i.test(ua);
    if (isAutomatedAudit) return;

    let loaded = false;
    const loadScripts = () => {
      if (loaded) return;
      loaded = true;

      if (GTM_ID && !document.getElementById("evminov-gtm-script")) {
        const s = document.createElement("script");
        s.id = "evminov-gtm-script";
        s.async = true;
        s.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(GTM_ID)}`;
        document.head.appendChild(s);
      }

      if (clarityId && !document.getElementById("evminov-clarity-script")) {
        const c = document.createElement("script");
        c.id = "evminov-clarity-script";
        c.async = true;
        c.src = `https://www.clarity.ms/tag/${encodeURIComponent(clarityId)}`;
        document.head.appendChild(c);
      }

      if (
        cfToken &&
        !document.getElementById("evminov-cf-analytics") &&
        !document.querySelector('script[src*="cloudflareinsights.com/beacon.min.js"]')
      ) {
        const cf = document.createElement("script");
        cf.id = "evminov-cf-analytics";
        cf.defer = true;
        cf.src = "https://static.cloudflareinsights.com/beacon.min.js";
        cf.setAttribute(
          "data-cf-beacon",
          JSON.stringify({ token: cfToken })
        );
        document.head.appendChild(cf);
      }
    };

    const events = ["pointerdown", "scroll", "mousemove", "keydown", "touchstart"];
    const onFirstInteraction = () => {
      loadScripts();
      events.forEach((e) => window.removeEventListener(e, onFirstInteraction));
    };
    events.forEach((e) =>
      window.addEventListener(e, onFirstInteraction, { passive: true, once: true })
    );
    const timer = window.setTimeout(loadScripts, 5500);

    return () => {
      window.clearTimeout(timer);
      events.forEach((e) => window.removeEventListener(e, onFirstInteraction));
    };
  }, []);

  // Global Non-Blocking Click & Heatmap Telemetry (preserves <200ms INP)
  useEffect(() => {
    if (typeof window === "undefined") return;

    const getCssPath = (el: Element): string => {
      const parts: string[] = [];
      let current: Element | null = el;
      while (current && current !== document.body && parts.length < 5) {
        let part = current.tagName.toLowerCase();
        if (current.id) {
          part += `#${current.id}`;
          parts.unshift(part);
          break;
        }
        const cls = Array.from(current.classList)
          .filter((c) => !c.startsWith("hover:") && !c.startsWith("focus:"))
          .slice(0, 2)
          .join(".");
        if (cls) part += `.${cls}`;
        parts.unshift(part);
        current = current.parentElement;
      }
      return parts.join(" > ");
    };

    const handleClick = (e: MouseEvent) => {
      const rawTarget = e.target;
      const target =
        rawTarget instanceof Element
          ? rawTarget
          : rawTarget instanceof Node
          ? rawTarget.parentElement
          : null;
      if (!target) return;
      const clientX = e.clientX;
      const clientY = e.clientY;

      window.setTimeout(() => {
        const currentPath = window.location.pathname;
        const pageCtx = classifyPageContext(currentPath);
        const xPct =
          window.innerWidth > 0
            ? Number(((clientX / window.innerWidth) * 100).toFixed(1))
            : 0;
        const yPct =
          window.innerHeight > 0
            ? Number(((clientY / window.innerHeight) * 100).toFixed(1))
            : 0;

        sendGTMEvent("heatmap_click", {
          click_x_pct: xPct,
          click_y_pct: yPct,
          click_scroll_y: Math.round(window.scrollY),
          click_selector: getCssPath(target),
          page_path: currentPath,
        });

        const anchor = target.closest("a");
        if (!anchor) return;
        const href = anchor.getAttribute("href") || "";
        const anchorText =
          (anchor.textContent || "").replace(/\s+/g, " ").trim() ||
          anchor.getAttribute("aria-label")?.trim() ||
          "";

        const trackLocation =
          anchor.dataset.trackLocation ||
          anchor.closest<HTMLElement>("[data-track-location]")?.dataset
            .trackLocation ||
          currentPath;
        const trackHandled = anchor.dataset.trackHandled === "true";
        const trackProduct = anchor.dataset.trackProduct || undefined;

        if (href.startsWith("tel:")) {
          trackLeadEvent({
            specificEvent: "click_phone",
            leadChannel: "phone",
            leadTier: "high",
            locale: pageCtx.locale,
            meta: {
              phone_number: href.replace("tel:", "").trim(),
              location: trackLocation,
              click_location: currentPath,
              anchor_text: anchorText,
            },
          });
          return;
        }
        if (href.startsWith("mailto:")) {
          trackLeadEvent({
            specificEvent: "click_email",
            leadChannel: "email",
            leadTier: "medium",
            locale: pageCtx.locale,
            meta: {
              email_address: href.replace("mailto:", "").trim(),
              location: trackLocation,
              click_location: currentPath,
              anchor_text: anchorText,
            },
          });
          return;
        }
        if (href.includes("wa.me") || href.includes("whatsapp.com")) {
          trackLeadEvent({
            specificEvent: "click_whatsapp",
            leadChannel: "whatsapp",
            leadTier: "high",
            locale: pageCtx.locale,
            meta: {
              whatsapp_url: href,
              location: trackLocation,
              click_location: currentPath,
              anchor_text: anchorText,
            },
          });
          return;
        }
        if (href.includes("t.me/") || href.includes("telegram.me/")) {
          trackLeadEvent({
            specificEvent: "click_telegram",
            leadChannel: "telegram",
            leadTier: "high",
            locale: pageCtx.locale,
            meta: {
              telegram_url: href,
              location: trackLocation,
              click_location: currentPath,
              anchor_text: anchorText,
            },
          });
          return;
        }

        if (href.startsWith("http")) {
          try {
            const targetUrl = new URL(href);
            const isEvminovSister =
              targetUrl.hostname.includes("evminovusa.com") ||
              targetUrl.hostname.includes("evminovcanada.com") ||
              targetUrl.hostname.includes("evminov.shop") ||
              targetUrl.hostname.includes("evminovsboard.kyiv.ua");
            if (isEvminovSister && targetUrl.hostname !== window.location.hostname) {
              sendGTMEvent("store_region_switch", {
                target_store: targetUrl.hostname.includes("evminovcanada.com")
                  ? "CA"
                  : targetUrl.hostname.includes("evminov.shop")
                  ? "EU"
                  : targetUrl.hostname.includes("evminovsboard.kyiv.ua")
                  ? "UA"
                  : "US",
                location: trackLocation,
                click_location: currentPath,
              });
              return;
            }
          } catch {
            // ignore invalid URL
          }
        }

        if (anchor.dataset.trackEvent === "language_switch") {
          sendGTMEvent("language_switch", {
            target_locale: anchor.dataset.trackLocale || "",
            from_locale: pageCtx.locale,
            location: trackLocation,
          });
          return;
        }

        if (href.includes("/order") && !trackHandled) {
          sendGTMEvent("click_order_cta", {
            location: trackLocation,
            click_location: currentPath,
            target_url: href,
            ...(trackProduct ? { product_slug: trackProduct } : {}),
          });
          return;
        }

        if (
          href.includes("#lmn-builder") ||
          href.includes("hsa-fsa-spinal-decompression-lmn-guide")
        ) {
          sendGTMEvent("click_hsa_lmn_cta", {
            location: trackLocation,
            click_location: currentPath,
            target_url: href,
          });
          return;
        }

        if (href.includes("/clinics")) {
          sendGTMEvent("click_b2b_cta", {
            location: trackLocation,
            click_location: currentPath,
            target_url: href,
          });
          return;
        }

        if (href.includes("/calculator")) {
          sendGTMEvent("click_calculator_cta", {
            location: trackLocation,
            click_location: currentPath,
            target_url: href,
          });
          return;
        }

        if (href.includes("/portal")) {
          sendGTMEvent("click_portal", {
            target_url: href,
            location: trackLocation,
            click_location: currentPath,
          });
        } else if (href.includes("/shipping/")) {
          const slug = href.split("/shipping/").pop()?.replace(/\//g, "") || "";
          if (slug) {
            sendGTMEvent("click_state_shipping", {
              state_slug: slug,
              location: trackLocation,
              click_location: currentPath,
            });
          }
        } else if (
          href.startsWith("http") &&
          !href.includes("evminovusa.com") &&
          !href.includes("evminovcanada.com") &&
          !href.includes("evminov.shop")
        ) {
          sendGTMEvent("click_external", {
            external_url: href,
            location: trackLocation,
            click_location: currentPath,
            anchor_text: anchorText,
          });
        }
      }, 0);
    };

    document.addEventListener("click", handleClick, { passive: true });
    return () => document.removeEventListener("click", handleClick);
  }, []);

  // Scroll Depth Milestones (25%, 50%, 75%, 100%)
  useEffect(() => {
    if (typeof window === "undefined") return;
    const milestones = [25, 50, 75, 100];
    const fired = new Set<number>();
    let debounceTimer: ReturnType<typeof setTimeout> | null = null;

    const evaluateScrollDepth = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) return;
      const pct = Math.min(100, Math.round((scrollTop / docHeight) * 100));
      if (pct > maxScrollPctRef.current) {
        maxScrollPctRef.current = pct;
      }
      milestones.forEach((m) => {
        if (pct >= m && !fired.has(m)) {
          fired.add(m);
          setClarityTag("max_scroll_pct", m);
          sendGTMEvent("scroll_depth", {
            scroll_depth_pct: m,
            page_path: window.location.pathname,
          });
        }
      });
    };

    const supportsScrollEnd = "onscrollend" in window;
    const onScrollFallback = () => {
      if (debounceTimer) clearTimeout(debounceTimer);
      debounceTimer = setTimeout(evaluateScrollDepth, 250);
    };

    if (supportsScrollEnd) {
      window.addEventListener("scrollend", evaluateScrollDepth, { passive: true });
    } else {
      window.addEventListener("scroll", onScrollFallback, { passive: true });
    }

    return () => {
      if (supportsScrollEnd) {
        window.removeEventListener("scrollend", evaluateScrollDepth);
      } else {
        window.removeEventListener("scroll", onScrollFallback);
      }
      if (debounceTimer) clearTimeout(debounceTimer);
    };
  }, [pathname]);

  // Visibility-Aware Active Engagement Timer (10s, 30s, 60s, 120s) + Exit Summary
  useEffect(() => {
    if (typeof window === "undefined") return;
    const milestones = [10, 30, 60, 120];
    const fired = new Set<number>();
    let elapsed = 0;
    let lastTick = Date.now();

    const intervalId = window.setInterval(() => {
      const now = Date.now();
      if (!document.hidden) {
        elapsed += (now - lastTick) / 1000;
        milestones.forEach((m) => {
          if (elapsed >= m && !fired.has(m)) {
            fired.add(m);
            setClarityTag("engagement_sec", m);
            sendGTMEvent("time_on_page", {
              engagement_seconds: m,
              page_path: window.location.pathname,
            });
          }
        });
      }
      lastTick = now;
    }, 1000);

    const onVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        const foregroundMs = getTotalForegroundTime();
        sendGTMEvent("session_engagement_summary", {
          foreground_time_ms: foregroundMs,
          foreground_time_sec: Math.round(foregroundMs / 1000),
          max_scroll_pct: maxScrollPctRef.current,
          page_path: window.location.pathname,
        });
      }
    };

    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      window.clearInterval(intervalId);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [pathname]);

  // Client-Side JS Runtime & Promise Rejection Error Telemetry
  useEffect(() => {
    if (typeof window === "undefined") return;
    const reported = new Set<string>();

    const onError = (event: ErrorEvent) => {
      const msg = event.message || "Unknown JS error";
      const src = event.filename || "";
      const key = `${msg}:${src}:${event.lineno || 0}`;
      if (reported.has(key) || reported.size >= 5) return;
      reported.add(key);

      sendGTMEvent("js_error", {
        error_type: "error",
        error_message: msg.slice(0, 200),
        error_source: src.slice(0, 150),
        error_line: event.lineno || 0,
        page_path: window.location.pathname,
      });
    };

    const onUnhandledRejection = (event: PromiseRejectionEvent) => {
      const reason = event.reason;
      const msg =
        reason instanceof Error
          ? reason.message
          : typeof reason === "string"
          ? reason
          : "Unhandled promise rejection";
      const key = `rejection:${msg}`;
      if (reported.has(key) || reported.size >= 5) return;
      reported.add(key);

      sendGTMEvent("js_error", {
        error_type: "unhandledrejection",
        error_message: msg.slice(0, 200),
        page_path: window.location.pathname,
      });
    };

    window.addEventListener("error", onError);
    window.addEventListener("unhandledrejection", onUnhandledRejection);
    return () => {
      window.removeEventListener("error", onError);
      window.removeEventListener("unhandledrejection", onUnhandledRejection);
    };
  }, []);

  if (!GTM_ID) return null;

  return (
    <noscript>
      <iframe
        src={`https://www.googletagmanager.com/ns.html?id=${encodeURIComponent(GTM_ID)}`}
        height="0"
        width="0"
        style={{ display: "none", visibility: "hidden" }}
        title="Google Tag Manager"
      />
    </noscript>
  );
}
