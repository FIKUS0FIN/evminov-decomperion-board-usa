// @vitest-environment jsdom
import fs from "fs";
import path from "path";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { LOCALES } from "@/i18n/types";
import {
  inferLocaleFromPathname,
  isRecoverableClientError,
  RELOAD_COOLDOWN_MS,
  RELOAD_STORAGE_KEY,
  shouldAttemptAutoReload,
} from "@/lib/error-recovery";
import { ERROR_COPY } from "@/components/ui/RouteErrorFallback";
import {
  isBotUserAgent,
  NOT_FOUND_COPY,
  NOT_FOUND_REDIRECT_SECONDS,
} from "@/components/ui/NotFoundAutoRedirect";
import {
  CONSENT_SHOW_DELAY_MS,
  MOBILE_AUTO_DISMISS_MS,
} from "@/components/analytics/ConsentBanner";
import { SIMPLE_CALC_COPY } from "@/components/sections/BiomechanicalCalculator";
import { FAST_ORDER_COPY } from "@/components/sections/OrderWizard";

describe("Error recovery & auto-translate guards", () => {
  beforeEach(() => {
    window.sessionStorage.clear();
  });

  it("identifies recoverable chunk and DOM mutation errors while ignoring ordinary errors", () => {
    const chunkErr = new Error("Loading chunk 4821 failed");
    chunkErr.name = "ChunkLoadError";
    expect(isRecoverableClientError(chunkErr)).toBe(true);

    expect(
      isRecoverableClientError(new Error("Loading CSS chunk 123 failed."))
    ).toBe(true);
    expect(
      isRecoverableClientError(
        new Error("Failed to fetch dynamically imported module")
      )
    ).toBe(true);
    expect(
      isRecoverableClientError(new Error("Importing a module script failed."))
    ).toBe(true);
    expect(
      isRecoverableClientError(
        new Error("Failed to execute 'removeChild' on 'Node': The node to be removed is not a child of this node.")
      )
    ).toBe(true);
    expect(
      isRecoverableClientError(
        new Error("Failed to execute 'insertBefore' on 'Node'")
      )
    ).toBe(true);

    const notFound = new DOMException("Missing node", "NotFoundError");
    expect(isRecoverableClientError(notFound)).toBe(true);

    const hierarchy = new DOMException("Bad hierarchy", "HierarchyRequestError");
    expect(isRecoverableClientError(hierarchy)).toBe(true);

    expect(
      isRecoverableClientError(new Error("Validation failed: invalid email"))
    ).toBe(false);
    expect(isRecoverableClientError(new TypeError("Cannot read foo"))).toBe(
      false
    );
  });

  it("enforces per-path auto-reload cooldown and fails closed when sessionStorage throws", () => {
    const t0 = 1_700_000_000_000;
    expect(shouldAttemptAutoReload("/uk/order/", t0)).toBe(true);
    expect(shouldAttemptAutoReload("/uk/order/", t0 + 5_000)).toBe(false);
    expect(shouldAttemptAutoReload("/products/", t0 + 5_000)).toBe(true);
    expect(
      shouldAttemptAutoReload("/uk/order/", t0 + RELOAD_COOLDOWN_MS)
    ).toBe(true);

    expect(window.sessionStorage.getItem(RELOAD_STORAGE_KEY)).toBeTruthy();

    const spy = vi
      .spyOn(Storage.prototype, "getItem")
      .mockImplementation(() => {
        throw new DOMException("Blocked", "SecurityError");
      });
    try {
      expect(shouldAttemptAutoReload("/any/", t0 + 100_000)).toBe(false);
    } finally {
      spy.mockRestore();
    }
  });

  it("infers localized route prefixes accurately", () => {
    expect(inferLocaleFromPathname("/")).toBe("en");
    expect(inferLocaleFromPathname("/products/")).toBe("en");
    expect(inferLocaleFromPathname("/uk/order/")).toBe("uk");
    expect(inferLocaleFromPathname("/ru/")).toBe("ru");
    expect(inferLocaleFromPathname("/es/guides/")).toBe("es");
    expect(inferLocaleFromPathname("/fr/calculator/")).toBe("fr");
    expect(inferLocaleFromPathname("/de/centers/")).toBe("de");
    expect(inferLocaleFromPathname("/pl/clinics/")).toBe("pl");
    expect(inferLocaleFromPathname("/nl/watch/")).toBe("nl");
  });

  it("prevents NotFoundError and HierarchyRequestError in empty-polyfill.js under Google Translate mutations", async () => {
    await import("@/lib/empty-polyfill.js");

    const parent = document.createElement("div");
    const span = document.createElement("span");
    const text = document.createTextNode("Hello Evminov");
    span.appendChild(text);
    parent.appendChild(span);

    // Simulate Google Translate wrapping the text node inside <font><font>text</font></font>
    const f1 = document.createElement("font");
    const f2 = document.createElement("font");
    span.insertBefore(f1, text);
    f1.appendChild(f2);
    f2.appendChild(text);

    // Must not throw NotFoundError when React calls removeChild or insertBefore against original parent
    expect(() => span.removeChild(text)).not.toThrow();
    const newNode = document.createTextNode("Updated");
    expect(() => span.insertBefore(newNode, text)).not.toThrow();

    // Must not throw HierarchyRequestError if insertBefore is called on document with detached reference
    const detachedRef = document.createElement("div");
    const extraEl = document.createElement("p");
    expect(() => document.insertBefore(extraEl, detachedRef)).not.toThrow();
  });

  it("renders Header language switcher using native anchors rather than Next Link", () => {
    const headerPath = path.resolve(
      process.cwd(),
      "src/components/layout/Header.tsx"
    );
    const headerSource = fs.readFileSync(headerPath, "utf-8");
    expect(headerSource).toContain("<LanguageSwitcherDropdown");

    const dropdownPath = path.resolve(
      process.cwd(),
      "src/components/ui/LanguageSwitcherDropdown.tsx"
    );
    const dropdownSource = fs.readFileSync(dropdownPath, "utf-8");
    expect(dropdownSource).toContain('data-track-event="language_switch"');
    expect(dropdownSource).toContain("<a");
    expect(dropdownSource).not.toContain("<Link");
  });

  it("provides complete localized error copy across all 8 locales without forbidden claims", () => {
    const forbidden =
      /backbrush|555-\d{4}|@gmail\.com|FDA\s+Listed|HIPAA-Compliant|\$349|\$435|180€/i;

    for (const loc of LOCALES) {
      const copy = ERROR_COPY[loc];
      expect(copy).toBeDefined();
      expect(copy.title.trim().length).toBeGreaterThan(5);
      expect(copy.body.trim().length).toBeGreaterThan(20);
      expect(copy.reloadBtn.trim().length).toBeGreaterThan(3);
      expect(copy.reloadingBtn.trim().length).toBeGreaterThan(3);
      expect(copy.boardsBtn.trim().length).toBeGreaterThan(3);
      expect(copy.orderBtn.trim().length).toBeGreaterThan(3);
      expect(copy.refLabel.trim().length).toBeGreaterThan(2);

      const combined = Object.values(copy).join(" ");
      expect(combined).not.toMatch(forbidden);
    }
  });

  it("keeps mobile Cookie Consent banner delayed and short-lived", () => {
    expect(CONSENT_SHOW_DELAY_MS).toBeGreaterThanOrEqual(3000);
    expect(MOBILE_AUTO_DISMISS_MS).toBeGreaterThanOrEqual(4000);
    expect(MOBILE_AUTO_DISMISS_MS).toBeLessThanOrEqual(8000);
  });
});

describe("404 auto-redirect & bot preservation", () => {
  it("skips client auto-redirect for search/AI crawlers and allows human browsers", () => {
    expect(
      isBotUserAgent("Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)")
    ).toBe(true);
    expect(
      isBotUserAgent("Mozilla/5.0 (compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm)")
    ).toBe(true);
    expect(isBotUserAgent("Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko) GPTBot/1.2")).toBe(
      true
    );
    expect(isBotUserAgent("Chrome-Lighthouse")).toBe(true);
    expect(isBotUserAgent("HeadlessChrome/125.0.0.0")).toBe(true);

    expect(
      isBotUserAgent(
        "Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1"
      )
    ).toBe(false);
    expect(
      isBotUserAgent(
        "Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) GSA/320.0.640343723 Mobile/15E148 Safari/604.1"
      )
    ).toBe(false);
    expect(
      isBotUserAgent(
        "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36"
      )
    ).toBe(false);
  });

  it("uses a sensible countdown window and complete localized copy across all 8 locales", () => {
    expect(NOT_FOUND_REDIRECT_SECONDS).toBeGreaterThanOrEqual(3);
    expect(NOT_FOUND_REDIRECT_SECONDS).toBeLessThanOrEqual(8);

    const forbidden =
      /backbrush|555-\d{4}|@gmail\.com|FDA\s+Listed|HIPAA-Compliant|\$349|\$435|180€/i;

    for (const loc of LOCALES) {
      const copy = NOT_FOUND_COPY[loc];
      expect(copy).toBeDefined();
      expect(copy.title.trim().length).toBeGreaterThan(5);
      expect(copy.body.trim().length).toBeGreaterThan(20);
      expect(copy.redirectingIn).toContain("{seconds}");
      expect(copy.cancelBtn.trim().length).toBeGreaterThan(2);
      expect(copy.stayedNote.trim().length).toBeGreaterThan(10);
      expect(copy.homeBtn.trim().length).toBeGreaterThan(3);
      expect(copy.boardsBtn.trim().length).toBeGreaterThan(3);

      const combined = Object.values(copy).join(" ");
      expect(combined).not.toMatch(forbidden);
    }
  });

  it("uses /calculator/ route in ProductCatalogSection and sanitizes /_not-found in Header and Footer", () => {
    const catalogSrc = fs.readFileSync(
      path.resolve(process.cwd(), "src/components/sections/ProductCatalogSection.tsx"),
      "utf-8"
    );
    expect(catalogSrc).not.toContain('href="#calculator"');
    expect(catalogSrc).toContain('getLocalizedHref("/calculator/", lang)');

    for (const rel of [
      "src/components/layout/Header.tsx",
      "src/components/layout/Footer.tsx",
    ]) {
      const src = fs.readFileSync(path.resolve(process.cwd(), rel), "utf-8");
      expect(src).toContain('pathname.startsWith("/_not-found")');
      expect(src).toContain("safePathname");
    }
  });

  it("keeps mobile ConsentBanner delayed and short-lived", () => {
    expect(CONSENT_SHOW_DELAY_MS).toBeGreaterThanOrEqual(3000);
    expect(MOBILE_AUTO_DISMISS_MS).toBeGreaterThanOrEqual(4000);
    expect(MOBILE_AUTO_DISMISS_MS).toBeLessThanOrEqual(8000);
  });
});

describe("Simplified calculator & 2-step guest checkout", () => {
  const forbidden =
    /backbrush|555-\d{4}|@gmail\.com|FDA\s+Listed|HIPAA-Compliant|\$349|\$435|180€/i;

  it("renders BiomechanicalCalculator with zero range sliders and complete 8-locale copy", () => {
    const calcSrc = fs.readFileSync(
      path.resolve(process.cwd(), "src/components/sections/BiomechanicalCalculator.tsx"),
      "utf-8"
    );
    expect(calcSrc).not.toContain('type="range"');
    expect(calcSrc).toContain("handleEmailPlan");
    expect(calcSrc).toContain("handleShareProtocol");

    for (const loc of LOCALES) {
      const copy = SIMPLE_CALC_COPY[loc];
      expect(copy).toBeDefined();
      for (const val of Object.values(copy)) {
        expect(String(val).trim().length).toBeGreaterThan(2);
      }
      expect(Object.values(copy).join(" ")).not.toMatch(forbidden);
    }
  });

  it("uses 2-step guest checkout without a login gate in OrderWizard and submit-order API", () => {
    const wizardSrc = fs.readFileSync(
      path.resolve(process.cwd(), "src/components/sections/OrderWizard.tsx"),
      "utf-8"
    );
    expect(wizardSrc).toContain("([1, 2] as const)");
    expect(wizardSrc).toContain("if (qsStep === 2 || qsStep === 3 || qsStep === 4)");
    expect(wizardSrc).toContain("setStep(2);");
    expect(wizardSrc).toContain('autoComplete="name"');
    expect(wizardSrc).toContain('autoComplete="email"');
    expect(wizardSrc).toContain('autoComplete="tel"');
    expect(wizardSrc).toContain('autoComplete="street-address"');
    expect(wizardSrc).not.toContain("step === 4");

    for (const loc of LOCALES) {
      const copy = FAST_ORDER_COPY[loc];
      expect(copy).toBeDefined();
      for (const val of Object.values(copy)) {
        expect(String(val).trim().length).toBeGreaterThan(2);
      }
      expect(Object.values(copy).join(" ")).not.toMatch(forbidden);
    }

    const apiSrc = fs.readFileSync(
      path.resolve(process.cwd(), "functions/api/submit-order.ts"),
      "utf-8"
    );
    expect(apiSrc).not.toContain("AUTH_REQUIRED");
    expect(apiSrc).toContain("Customer name is required.");
    expect(apiSrc).toContain("&step=2");
  });

  it("prevents caching 404 chunks in _middleware.ts, installs global ChunkLoadError reload guard, and focuses missing fields from Order Summary CTA", () => {
    const mwSrc = fs.readFileSync(
      path.resolve(process.cwd(), "functions/_middleware.ts"),
      "utf-8"
    );
    expect(mwSrc).toContain('newHeaders.set("Cache-Control", getHtmlCacheControl(url.pathname, response.status))');
    expect(mwSrc).toContain('newHeaders.set("Cloudflare-CDN-Cache-Control", "private, no-store")');
    expect(mwSrc).toContain('headers.set("Cloudflare-CDN-Cache-Control", "private, no-store")');
    expect(mwSrc).toContain('"public, max-age=0, must-revalidate"');
    expect(mwSrc).toContain("if (response.ok)");
    expect(mwSrc).toContain('newHeaders.set("Cache-Control", "no-store")');

    const headersFile = fs.readFileSync(
      path.resolve(process.cwd(), "public/_headers"),
      "utf-8"
    );
    expect(headersFile).not.toContain("Cloudflare-CDN-Cache-Control: public, max-age=300");
    expect(headersFile).toContain("Cloudflare-CDN-Cache-Control: private, no-store");

    const layoutSrc = fs.readFileSync(
      path.resolve(process.cwd(), "src/components/layout/WebsiteLayout.tsx"),
      "utf-8"
    );
    expect(layoutSrc).toContain("__evminovChunkGuardInstalled");
    expect(layoutSrc).toContain("unhandledrejection");
    expect(layoutSrc).toContain("evminov_auto_reload_v1");
    expect(layoutSrc).toContain("/_next/static/");

    const wizardSrc = fs.readFileSync(
      path.resolve(process.cwd(), "src/components/sections/OrderWizard.tsx"),
      "utf-8"
    );
    expect(wizardSrc).toContain('const targetId = !name.trim() ? "order-name" : "order-email"');
    expect(wizardSrc).toContain("document.getElementById(targetId)?.focus()");
  });
});
