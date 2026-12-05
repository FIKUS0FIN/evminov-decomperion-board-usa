import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { EvminovBrandLockup } from "@/components/brand/EvminovLogo";
import { ProductCatalogSection } from "@/components/sections/ProductCatalogSection";
import { Footer } from "@/components/layout/Footer";
import { DailySpineRitualBuilder } from "@/components/sections/DailySpineRitualBuilder";
import { InteractiveRoomVisualizerSection } from "@/components/sections/InteractiveRoomVisualizerSection";
import { LocalTrustMirrorSection } from "@/components/sections/LocalTrustMirrorSection";
import { WoodCraftsmanshipInspector } from "@/components/sections/WoodCraftsmanshipInspector";
import { FactoryPassportAuthenticityCard } from "@/components/sections/FactoryPassportAuthenticityCard";
import { LanguageSwitcherDropdown } from "@/components/ui/LanguageSwitcherDropdown";
import { HeaderScrollProgressBar } from "@/components/ui/HeaderScrollProgressBar";
import {
  ALL_EXPERIENCE_LOCALES,
  calculateBoardFootprint,
  getRegionalHubStatus,
  resolveVisualRegion,
} from "./regional-experience";

describe("Regional Experience & Design DNA", () => {
  it("resolves visual regions including Israel RTL under EU", () => {
    expect(resolveVisualRegion("US", "en")).toBe("US");
    expect(resolveVisualRegion("CA", "fr")).toBe("CA");
    expect(resolveVisualRegion("EU", "de")).toBe("EU");
    expect(resolveVisualRegion("EU", "he")).toBe("IL");
    expect(resolveVisualRegion("UA", "uk")).toBe("UA");
    expect(ALL_EXPERIENCE_LOCALES).toHaveLength(16);
  });

  it("calculates and clamps board floor/wall footprint accurately", () => {
    const low = calculateBoardFootprint(5);
    expect(low.angleDeg).toBe(12);
    expect(low.floorCm).toBeGreaterThan(220);
    expect(low.wallHeightCm).toBeLessThan(65);
    expect(low.floorFeetInches).toMatch(/^\d+'\d{1,2}"$/);

    const std = calculateBoardFootprint(20);
    expect(std.angleDeg).toBe(20);
    expect(std.floorCm).toBe(226);
    expect(std.wallHeightCm).toBe(82);

    const high = calculateBoardFootprint(55);
    expect(high.angleDeg).toBe(35);
    expect(high.storedFootprintSqFt).toBe(4.8);
    expect(high.storedFootprintSqM).toBe(0.45);
  });

  it("computes local hub online/offline status across all 5 regions", () => {
    const wedEveningUtc = new Date("2026-12-02T19:00:00Z");
    const us = getRegionalHubStatus("US", wedEveningUtc);
    const ca = getRegionalHubStatus("CA", wedEveningUtc);
    const eu = getRegionalHubStatus("EU", wedEveningUtc);
    const il = getRegionalHubStatus("IL", wedEveningUtc);
    const ua = getRegionalHubStatus("UA", wedEveningUtc);

    expect(us.isOnline).toBe(true);
    expect(us.hubCity).toBe("Glendale, CA");
    expect(ca.isOnline).toBe(true);
    expect(eu.isOnline).toBe(false);
    expect(il.isOnline).toBe(false);
    expect(ua.isOnline).toBe(false);

    const wedMorningUtc = new Date("2026-12-02T11:00:00Z");
    expect(getRegionalHubStatus("EU", wedMorningUtc).isOnline).toBe(true);
    expect(getRegionalHubStatus("IL", wedMorningUtc).isOnline).toBe(true);
    expect(getRegionalHubStatus("UA", wedMorningUtc).isOnline).toBe(true);
  });

  it("defines CSS theme tokens for all 5 regions and Hebrew RTL typography", () => {
    const css = readFileSync(resolve(process.cwd(), "src/app/globals.css"), "utf-8");
    expect(css).toContain('html[data-region="US"]');
    expect(css).toContain('html[data-region="CA"]');
    expect(css).toContain('html[data-region="EU"]');
    expect(css).toContain('html[data-region="IL"]');
    expect(css).toContain('html[data-region="UA"]');
    expect(css).toContain('html[lang="he"]');
    expect(css).toContain(".regional-hero-bg");
    expect(css).toContain(".regional-hero-motif");
    expect(css).toContain(".regional-tint-band");
    expect(css).toContain(".regional-card");
  });

  it("enforces brand and FDA/FTC guardrails across all 4 new regional interactive components", () => {
    const files = [
      "src/components/sections/InteractiveRoomVisualizerSection.tsx",
      "src/components/sections/LocalTrustMirrorSection.tsx",
      "src/components/sections/WoodCraftsmanshipInspector.tsx",
      "src/components/sections/DailySpineRitualBuilder.tsx",
    ];
    for (const rel of files) {
      const src = readFileSync(resolve(process.cwd(), rel), "utf-8");
      expect(src).not.toMatch(/BackBrush|FDA\s*approved|FDA\s*Listed|555-/i);
    }
  });

  it("prevents mobile CSS Grid intrinsic overflow on interactive studios across en and ru locales", () => {
    const css = readFileSync(resolve(process.cwd(), "src/app/globals.css"), "utf-8");
    expect(css).toMatch(/\.regional-card\s*\{[^}]*min-width:\s*0;/);

    const studioChecks = [
      { name: "InteractiveRoomVisualizerSection", Component: InteractiveRoomVisualizerSection, requireGridCols1: true },
      { name: "WoodCraftsmanshipInspector", Component: WoodCraftsmanshipInspector, requireGridCols1: true },
      { name: "DailySpineRitualBuilder", Component: DailySpineRitualBuilder, requireGridCols1: true },
      { name: "LocalTrustMirrorSection", Component: LocalTrustMirrorSection, requireGridCols1: false },
    ] as const;

    for (const lang of ["en", "ru"] as const) {
      for (const { name, Component, requireGridCols1 } of studioChecks) {
        const html = renderToStaticMarkup(createElement(Component, { lang }));
        expect(html.length, `${name} (${lang}) should render`).toBeGreaterThan(200);
        expect(html, `${name} (${lang}) must constrain grid children with min-w-0`).toContain("min-w-0");
        if (requireGridCols1) {
          expect(html, `${name} (${lang}) must set grid-cols-1 on mobile 12-col grids`).toContain("grid-cols-1");
        }
      }
    }
  });

  it("renders accessible mobile LanguageSwitcherDropdown for topbar and drawer variants with native anchor tracking", () => {
    const src = readFileSync(
      resolve(process.cwd(), "src/components/ui/LanguageSwitcherDropdown.tsx"),
      "utf-8"
    );
    expect(src).toContain('data-track-event="language_switch"');
    expect(src).toContain("hrefLang={opt.hreflang}");
    expect(src).toContain("min-h-[44px]");
    expect(src).toContain("<a");
    expect(src).not.toContain("<Link");

    for (const [lang, expectedCode, expectedNative] of [
      ["en", "EN", "English"],
      ["uk", "UK", "Українська"],
      ["ru", "RU", "Русский"],
    ] as const) {
      const topbarHtml = renderToStaticMarkup(
        createElement(LanguageSwitcherDropdown, {
          lang,
          switchBasePath: "/products/",
          variant: "topbar",
          ariaLabel: "Language switcher",
          languageLabel: "Language",
          moreLanguagesLabel: "More EU",
        })
      );
      expect(topbarHtml).toContain('aria-expanded="false"');
      expect(topbarHtml).toContain('aria-haspopup="true"');
      expect(topbarHtml).toContain(expectedCode);

      const drawerHtml = renderToStaticMarkup(
        createElement(LanguageSwitcherDropdown, {
          lang,
          switchBasePath: "/products/",
          variant: "drawer",
          ariaLabel: "Language switcher",
          languageLabel: "Language",
          moreLanguagesLabel: "More EU",
        })
      );
      expect(drawerHtml).toContain('aria-expanded="false"');
      expect(drawerHtml).toContain("min-h-[48px]");
      expect(drawerHtml).toContain(expectedNative);
      expect(drawerHtml).toContain(expectedCode);
    }

    const heTopbarHtml = renderToStaticMarkup(
      createElement(LanguageSwitcherDropdown, {
        lang: "en",
        activeWave1Locale: "he",
        switchBasePath: "/",
        variant: "topbar",
        ariaLabel: "Language",
        languageLabel: "Language",
        moreLanguagesLabel: "More EU",
      })
    );
    expect(heTopbarHtml).toContain("HE");
    expect(heTopbarHtml).toContain("עברית");
    expect(heTopbarHtml).toContain("🇮🇱");
    expect(heTopbarHtml).toContain("🇺🇦");
    expect(heTopbarHtml).toContain("sm:grid-cols-2");
    expect(heTopbarHtml).not.toContain("🇷🇺");
    // Closed topbar & drawer panels must still render crawlable locale <a> links inside a hidden container
    expect(heTopbarHtml).toContain('aria-expanded="false"');
    expect(heTopbarHtml).toContain("hidden");
    expect(heTopbarHtml).toContain('href="/he/"');
    expect(heTopbarHtml).toContain('href="/uk/"');
    expect(heTopbarHtml).toContain('href="/it/"');
  });

  it("prevents topbar heritage overflow collision and suppresses edge script hydration mismatch", () => {
    const headerSrc = readFileSync(
      resolve(process.cwd(), "src/components/layout/Header.tsx"),
      "utf-8"
    );
    expect(headerSrc).toContain(
      "hidden min-w-0 flex-1 items-center gap-2 overflow-hidden lg:flex"
    );
    expect(headerSrc).toContain(
      "relative z-10 flex w-full shrink-0 items-center justify-between gap-2 lg:w-auto lg:justify-end"
    );
    expect(headerSrc).toContain("<LanguageSwitcherDropdown");
    expect(headerSrc).not.toContain("ACTIVE_LOCALES.map");
    expect(headerSrc).not.toContain("EU_WAVE1_LOCALES.map");

    const wave1Src = readFileSync(
      resolve(process.cwd(), "src/components/pages/EuWave1Storefront.tsx"),
      "utf-8"
    );
    expect(wave1Src).toContain("<LanguageSwitcherDropdown");
    expect(wave1Src).not.toContain("LANG_SWITCH_LINKS.map");

    const layoutSrc = readFileSync(
      resolve(process.cwd(), "src/components/layout/WebsiteLayout.tsx"),
      "utf-8"
    );
    expect(layoutSrc).toMatch(/<html[\s\S]*?suppressHydrationWarning/);
    expect(layoutSrc).toContain("<head suppressHydrationWarning>");
    expect(layoutSrc).toMatch(/<body[\s\S]*?suppressHydrationWarning/);

    const langLayoutSrc = readFileSync(
      resolve(process.cwd(), "src/app/[lang]/layout.tsx"),
      "utf-8"
    );
    expect(langLayoutSrc).toMatch(/<html[\s\S]*?suppressHydrationWarning/);
    expect(langLayoutSrc).toMatch(/<body[\s\S]*?suppressHydrationWarning/);
  });

  it("includes bottom-of-board serial number anti-counterfeit proof and capitalizes Prophylactor in visible copy", () => {
    for (const [lang, expectedPhrase] of [
      ["en", "bottom of every genuine board"],
      ["uk", "у нижній частині кожної дошки"],
      ["ru", "в нижней части каждой доски"],
    ] as const) {
      const html = renderToStaticMarkup(
        createElement(FactoryPassportAuthenticityCard, { lang })
      );
      expect(html).toContain(expectedPhrase);
      expect(html).toContain("?tab=warranty");
    }

    const visibleCopyFiles = [
      "src/components/sections/InteractiveSpineQuizSection.tsx",
      "src/data/videos.ts",
      "src/i18n/locales/conditions-i18n.ts",
      "src/i18n/locales/home-part1.ts",
      "src/i18n/locales/trends-v2-comparisons-i18n.ts",
      "src/components/sections/FactoryPassportAuthenticityCard.tsx",
    ];
    for (const rel of visibleCopyFiles) {
      const src = readFileSync(resolve(process.cwd(), rel), "utf-8");
      expect(src, `${rel} must capitalize Профілактор/Профилактор`).not.toMatch(
        /(?<![a-zа-яіїєґ])(профілактор|профилактор)/
      );
    }
  });

  it("renders high-visibility HeaderScrollProgressBar and frames card/passport images with object-contain", () => {
    const barHtml = renderToStaticMarkup(createElement(HeaderScrollProgressBar));
    expect(barHtml).toContain('role="progressbar"');
    expect(barHtml).toContain("bg-slate-200");
    expect(barHtml).toContain("h-[4px]");

    for (const rel of [
      "src/components/sections/GuidesExplorerClient.tsx",
      "src/components/sections/FactoryPassportAuthenticityCard.tsx",
    ]) {
      const src = readFileSync(resolve(process.cwd(), rel), "utf-8");
      expect(src, `${rel} must use object-contain`).toContain("object-contain");
      expect(src, `${rel} must not use object-cover`).not.toContain("object-cover");
    }
  });

  it("includes regional badges in EvminovLogo and blocks Next.js RSC fragments in robots.txt", () => {
    const logoSrc = readFileSync(
      resolve(process.cwd(), "src/components/brand/EvminovLogo.tsx"),
      "utf-8"
    );
    expect(logoSrc).toContain('short: "USA"');
    expect(logoSrc).toContain('short: "CA"');
    expect(logoSrc).toContain('short: "EU"');
    expect(logoSrc).toContain('short: "UA"');

    const robotsTxt = readFileSync(
      resolve(process.cwd(), "public/robots.txt"),
      "utf-8"
    );
    expect(robotsTxt).toContain("Disallow: /*__next.*.txt");
  });

  it("renders regional brand lockup, both new accessories in ProductCatalogSection, Instagram link in Footer, and practitioner training across all 8 locales", async () => {
    const brandHtml = renderToStaticMarkup(createElement(EvminovBrandLockup, { size: 38 }));
    expect(brandHtml).toContain("USA");
    expect(brandHtml).toContain("UNITED STATES");

    for (const lang of ["en", "uk", "ru"] as const) {
      const catHtml = renderToStaticMarkup(createElement(ProductCatalogSection, { lang }));
      expect(catHtml, `ProductCatalogSection (${lang}) must show carry-case-ladder-stand`).toContain("carry-case-ladder-stand");
      expect(catHtml, `ProductCatalogSection (${lang}) must show rubber-tips-legs`).toContain("rubber-tips-legs");
    }

    const { SITE_CONFIG } = await import("@/lib/site-config");
    expect(SITE_CONFIG.instagramUrl).toBe("https://www.instagram.com/evminovusa");
    expect(SITE_CONFIG.socialProfiles).toContain("https://www.instagram.com/evminovusa");

    const footerHtml = renderToStaticMarkup(createElement(Footer, { lang: "en" }));
    expect(footerHtml).toContain("https://www.instagram.com/evminovusa");

    const { PRACTITIONER_TRAINING_COPY } = await import("@/i18n/locales/clinics");
    const locales8 = ["en", "es", "fr", "de", "pl", "nl", "uk", "ru"] as const;
    for (const loc of locales8) {
      const t = PRACTITIONER_TRAINING_COPY[loc];
      expect(t.modules).toHaveLength(2);
      expect(t.deliverables).toHaveLength(3);
      const joined = JSON.stringify(t);
      expect(joined).not.toMatch(/\b(BackBrush|Alder)\b|FDA\s*(approved|listed)|HIPAA|ISO\s*13485|@gmail\.com/i);
    }

    const { EU_WAVE1_STOREFRONTS } = await import("@/data/eu-wave1-storefronts");
    for (const loc of ["it", "cs", "sk", "ro", "pt", "sv", "hu", "he"] as const) {
      const acc = EU_WAVE1_STOREFRONTS[loc].accessories;
      expect(acc, `EU Wave-1 ${loc} must have 10 accessories`).toHaveLength(10);
      expect(acc.find((a) => a.id === "carry-case-ladder-stand")?.priceEur).toBe(45);
      expect(acc.find((a) => a.id === "rubber-tips-legs")?.priceEur).toBe(12);
      expect(acc.some((a) => /wall-panel-(standard|wide)-1pc/.test(a.id))).toBe(false);
    }
  });

  it("keeps all static AI discovery files synced (Pine only, 8 accessories) with valid agent-skills SHA-256 checksums", () => {
    const discoveryPaths = [
      "public/llms.txt",
      "public/llms-full.txt",
      "public/auth.md",
      "public/well-known/agent-card.json",
      "public/well-known/agent.json",
      "public/well-known/mcp.json",
      "public/well-known/mcp/server-card.json",
      "public/well-known/agent-skills/index.json",
      "public/well-known/agent-skills/product-discovery.md",
      "public/well-known/agent-skills/acp-checkout.md",
    ];
    for (const rel of discoveryPaths) {
      const text = readFileSync(resolve(process.cwd(), rel), "utf-8");
      expect(text, `${rel} must not contain stale Alder, 6 accessories, BackBrush, or @gmail.com`).not.toMatch(
        /\b(alder|backbrush)\b|6 official|6 accessories|@gmail\.com/i
      );
    }

    const idx = JSON.parse(
      readFileSync(resolve(process.cwd(), "public/well-known/agent-skills/index.json"), "utf-8")
    ) as { skills: Array<{ url: string; digest: string }> };
    expect(idx.skills.length).toBeGreaterThanOrEqual(2);
    for (const s of idx.skills) {
      const fileRel = `public/${s.url.replace(/^\/\.well-known\//, "well-known/")}`;
      const actualDigest =
        "sha256:" + createHash("sha256").update(readFileSync(resolve(process.cwd(), fileRel))).digest("hex");
      expect(actualDigest).toBe(s.digest);
    }
  });
});
