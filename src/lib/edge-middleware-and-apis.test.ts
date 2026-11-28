import { describe, it, expect } from "vitest";
import {
  canonicalizePathname,
  convertHtmlToMarkdown,
  isPreviewHost,
  localizeDiscoveryText,
  prefersMarkdown,
  resolveRedirectHost,
  shouldNoindexHost,
} from "../../functions/_middleware";
import { queryEvminovKnowledge } from "../../functions/api/ask";
import { escapeHtml } from "../../functions/api/submit-order";

describe("Cloudflare Edge Middleware, NLWeb & Security Helpers", () => {
  it("canonicalizes legacy /en/, /blog/, /backbrush and missing slashes in 1 hop", () => {
    expect(canonicalizePathname("/en/")).toBe("/");
    expect(canonicalizePathname("/en/products/standard-pine-board")).toBe(
      "/products/2-piece-folding-board/"
    );
    expect(canonicalizePathname("/blog/inversion-table-dangers-and-safe-alternatives")).toBe(
      "/guides/inversion-table-dangers-and-safe-alternatives/"
    );
    expect(canonicalizePathname("/backbrush")).toBe("/products/2-piece-folding-board/");
    expect(canonicalizePathname("/wholesale")).toBe("/clinics/");
    expect(canonicalizePathname("/b2b")).toBe("/clinics/");
    expect(canonicalizePathname("/portal")).toBe("/portal/");
    expect(canonicalizePathname("/shipping/california")).toBe("/shipping/california/");
    expect(resolveRedirectHost("evminov.shop")).toEqual({
      host: "evminovusa.com",
      forceHttpsRedirect: true,
    });
    expect(resolveRedirectHost("www.evminov.shop")).toEqual({
      host: "evminovusa.com",
      forceHttpsRedirect: true,
    });
    expect(resolveRedirectHost("www.evminovcanada.com")).toEqual({
      host: "evminovcanada.com",
      forceHttpsRedirect: true,
    });
    expect(resolveRedirectHost("legacy.example-mirror.org")).toEqual({
      host: "evminovusa.com",
      forceHttpsRedirect: true,
    });
    expect(isPreviewHost("evminov-decompression-board-usa.pages.dev")).toBe(true);
    expect(shouldNoindexHost("evminov-decompression-board-ca.pages.dev")).toBe(true);
    expect(shouldNoindexHost("evminovusa.com")).toBe(false);
  });

  it("detects Markdown-for-Agents Accept preference accurately", () => {
    expect(prefersMarkdown("text/markdown")).toBe(true);
    expect(prefersMarkdown("text/markdown, text/html;q=0.8")).toBe(true);
    expect(prefersMarkdown("text/html, text/markdown;q=0.5")).toBe(false);
    expect(prefersMarkdown("text/html, application/xhtml+xml")).toBe(false);
  });

  it("strips layout chrome, decodes HTML entities, and appends region-aware AI Agent summary", () => {
    const mdUs = convertHtmlToMarkdown(
      `<html><body><header>NAV</header><main><h1>Evminov Board</h1><p>Safe <strong>low-angle</strong> traction &mdash; it&#x27;s head-up.</p><a href="/order/">Order</a><a href="#calc">Calc</a></main><footer>FOOT</footer></body></html>`,
      "https://evminovusa.com"
    );
    expect(mdUs).toContain("# Evminov Board");
    expect(mdUs).toContain("**low-angle**");
    expect(mdUs).toContain("it's head-up");
    expect(mdUs).toContain("[Order](/order/) [Calc](#calc)");
    expect(mdUs).not.toContain("NAV");
    expect(mdUs).toContain("https://evminovusa.com/order/");
    expect(mdUs).toContain("2026 Folding Models (USD)");

    const mdCa = convertHtmlToMarkdown(
      `<main><h1>Evminov Canada</h1></main>`,
      "https://evminovcanada.com"
    );
    expect(mdCa).toContain("https://evminovcanada.com/order/");
    expect(mdCa).toContain("support@evminovcanada.com");
    expect(mdCa).toContain("2026 Folding Models (CAD)");
  });

  it("localizes static discovery files (robots.txt, .well-known/*) dynamically for evminovcanada.com", () => {
    const robotsUs =
      "Agentmap: https://evminovusa.com/.well-known/ai-catalog.json\nSitemap: https://evminovusa.com/sitemap.xml";
    const robotsCa = localizeDiscoveryText(robotsUs, "evminovcanada.com");
    expect(robotsCa).toContain("https://evminovcanada.com/.well-known/ai-catalog.json");
    expect(robotsCa).toContain("https://evminovcanada.com/sitemap.xml");
    expect(robotsCa).not.toContain("evminovusa.com");
  });

  it("routes NLWeb queries to 2026 folding models, widths, 6 languages, and regional currencies", () => {
    const lifter = queryEvminovKnowledge("245 lb powerlifter deadlift recovery", "en");
    expect(lifter.recommendedSlug).toBe("3-piece-travel-board");
    expect(lifter.recommendedWidth).toBe("wide");
    expect(lifter.currency).toBe("USD");
    expect(lifter.directPrice).toBe(520);

    const renter = queryEvminovKnowledge("small apartment renter no drill stand", "es");
    expect(renter.recommendedSlug).toBe("2-piece-folding-board");
    expect(renter.recommendedAccessory).toContain("Ladder Stand");
    expect(renter.orderUrl).toContain("/es/order/");

    const piriformisDe = queryEvminovKnowledge(
      "piriformis syndrome vs sciatica self test",
      "de",
      "https://evminovcanada.com"
    );
    expect(piriformisDe.currency).toBe("CAD");
    expect(piriformisDe.guideUrl).toBe(
      "https://evminovcanada.com/de/guides/piriformis-syndrome-vs-sciatica-self-test-and-relief-guide/"
    );
    expect(piriformisDe.orderUrl).toContain("https://evminovcanada.com/de/order/");

    const neckHumpUk = queryEvminovKnowledge(
      "neck hump forward head posture",
      "uk",
      "https://evminovusa.com"
    );
    expect(neckHumpUk.recommendedSlug).toBe("2-piece-folding-board");
    expect(neckHumpUk.guideUrl).toBe(
      "https://evminovusa.com/uk/guides/neck-hump-dowagers-hump-and-forward-head-posture-guide/"
    );

    const drxCostEn = queryEvminovKnowledge(
      "DRX9000 spinal decompression cost per session",
      "en",
      "https://evminovusa.com"
    );
    expect(drxCostEn.topic).toBe("drx9000_cost_vs_home_board");
    expect(drxCostEn.guideUrl).toContain(
      "drx9000-spinal-decompression-therapy-cost-vs-home-board-guide/"
    );

    const b2bStudioEn = queryEvminovKnowledge(
      "wholesale multi-station Pilates studio equipment",
      "en",
      "https://evminovusa.com"
    );
    expect(b2bStudioEn.topic).toBe("b2b_clinic_studio_wholesale");
    expect(b2bStudioEn.recommendedWidth).toBe("wide");
    expect(b2bStudioEn.guideUrl).toBe("https://evminovusa.com/clinics/");

    const lmnEn = queryEvminovKnowledge(
      "HSA FSA Letter of Medical Necessity template",
      "en",
      "https://evminovusa.com"
    );
    expect(lmnEn.topic).toBe("hsa_fsa_lmn_reimbursement");
    expect(lmnEn.guideUrl.endsWith("#lmn-builder")).toBe(true);

    const cdlEn = queryEvminovKnowledge(
      "long-haul CDL truck driver lower back compression",
      "en",
      "https://evminovusa.com"
    );
    expect(cdlEn.topic).toBe("cdl_truck_driver_spine");
    expect(cdlEn.guideUrl).toBe(
      "https://evminovusa.com/conditions/cdl-truck-drivers-spine-decompression/"
    );

    const dentistUk = queryEvminovKnowledge(
      "стоматолог біль у шиї після бінокулярів",
      "uk",
      "https://evminovcanada.com"
    );
    expect(dentistUk.topic).toBe("dentists_surgeons_loupe_neck");
    expect(dentistUk.guideUrl).toBe(
      "https://evminovcanada.com/uk/conditions/dentists-surgeons-loupe-neck-posture/"
    );

    const reverseHyperEn = queryEvminovKnowledge(
      "Evminov board vs reverse hyperextension machine",
      "en",
      "https://evminovusa.com"
    );
    expect(reverseHyperEn.topic).toBe("reverse_hyper_comparison");
    expect(reverseHyperEn.guideUrl).toBe(
      "https://evminovusa.com/compare/evminov-vs-reverse-hyper-machine/"
    );

    const yStrapEn = queryEvminovKnowledge(
      "Y-Strap neck traction vs inflatable decompression belt",
      "en",
      "https://evminovusa.com"
    );
    expect(yStrapEn.topic).toBe("y_strap_ring_dinger_belts_comparison");

    const siDe = queryEvminovKnowledge(
      "ISG-Blockade lösen oder Ischias Selbsttest",
      "de",
      "https://evminovusa.com"
    );
    expect(siDe.topic).toBe("si_joint_vs_sciatica");
    expect(siDe.guideUrl).toBe(
      "https://evminovusa.com/de/guides/si-joint-pain-vs-sciatica-self-check-and-unloading/"
    );

    const protrusionUk = queryEvminovKnowledge(
      "протрузія L4-L5 на МРТ чи грижа",
      "uk",
      "https://evminovcanada.com"
    );
    expect(protrusionUk.topic).toBe("bulging_vs_herniated_mri");

    const psoasFr = queryEvminovKnowledge(
      "tight psoas anterior pelvic tilt lower back",
      "fr",
      "https://evminovcanada.com"
    );
    expect(psoasFr.topic).toBe("anterior_pelvic_tilt_psoas");
  });

  it("escapes XSS payloads in order confirmation email HTML", () => {
    expect(escapeHtml(`<script>alert("xss")</script>`)).toBe(
      "&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;"
    );
  });
});
