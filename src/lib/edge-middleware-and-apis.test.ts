import { describe, it, expect, vi, afterEach } from "vitest";
import {
  applyEmbedFrameHeaders,
  canonicalizePathname,
  convertHtmlToMarkdown,
  getHtmlCacheControl,
  isNextRscPayloadPath,
  isPreviewHost,
  isRetiredBlurPlaceholderPath,
  isStaticMediaPath,
  localizeDiscoveryText,
  localizeLlmsTxt,
  prefersMarkdown,
  renderAgentSearchMarkdown,
  resolveCrossDomainLocaleRedirect,
  resolveRedirectHost,
  shouldNoindexHost,
} from "../../functions/_middleware";
import { buildMerchantFeedXml } from "../lib/merchant-feed";
import { evaluatePromoCode } from "../../functions/api/promo/validate";
import { onRequestPost as followupsPost } from "../../functions/api/admin/followups";
import {
  getRegionalEdgeAccessories,
  getRegionalEdgeProducts,
  queryEvminovKnowledge,
} from "../../functions/api/ask";
import {
  escapeHtml,
  isAllowedSubmitOrigin,
  onRequestPost as submitOrderPost,
  verifyTurnstileToken,
} from "../../functions/api/submit-order";
import {
  computeConciergeRecommendation,
  extractConversationProfile,
  onRequestPost as chatPost,
  sanitizeComplianceReply,
  type ChatResponsePayload,
} from "../../functions/api/chat";
import {
  buildAbandonedCheckoutHtml,
  buildReviewRequestHtml,
  getAbandonedCheckoutEmailCopy,
  getDeliveredOnboardingHtml,
  getLocalizedOrderSubject,
  getLocalizedStatusLabel,
  getOrderEmailCopy,
  getReviewRequestEmailCopy,
  inferLocaleFromPath,
  normalizeEmailLocale,
  type EmailLocale,
} from "../../functions/_lib/email-i18n";

describe("Cloudflare Edge Middleware, NLWeb & Security Helpers", () => {
  it("canonicalizes legacy /en/, localized retired slugs, /blog/, /backbrush and missing slashes in 1 hop", () => {
    expect(canonicalizePathname("/en/")).toBe("/");
    expect(canonicalizePathname("/en/products/standard-pine-board")).toBe(
      "/products/2-piece-folding-board/"
    );
    expect(canonicalizePathname("/en/fr/products/wide-heavy-duty-board/")).toBe(
      "/fr/products/2-piece-folding-board/"
    );

    const retiredSlugs = [
      "standard-pine-board",
      "wide-heavy-duty-board",
      "select-alder-board",
      "free-standing-stand",
    ];
    for (const slug of retiredSlugs) {
      expect(canonicalizePathname(`/products/${slug}`)).toBe(
        "/products/2-piece-folding-board/"
      );
      expect(canonicalizePathname(`/products/${slug}/`)).toBe(
        "/products/2-piece-folding-board/"
      );
      for (const locale of ["es", "fr", "de", "pl", "nl", "uk", "ru"]) {
        expect(canonicalizePathname(`/${locale}/products/${slug}`)).toBe(
          `/${locale}/products/2-piece-folding-board/`
        );
        expect(canonicalizePathname(`/${locale}/products/${slug}/`)).toBe(
          `/${locale}/products/2-piece-folding-board/`
        );
      }
    }

    // Active localized routes must canonicalize cleanly with no redirect loop
    expect(canonicalizePathname("/fr")).toBe("/fr/");
    expect(canonicalizePathname("/fr/")).toBe("/fr/");
    expect(canonicalizePathname("/fr/products/2-piece-folding-board/")).toBe(
      "/fr/products/2-piece-folding-board/"
    );
    expect(canonicalizePathname("/de/products/3-piece-travel-board/")).toBe(
      "/de/products/3-piece-travel-board/"
    );
    expect(canonicalizePathname("/pl/products/3-piece-travel-board/")).toBe(
      "/pl/products/3-piece-travel-board/"
    );
    expect(canonicalizePathname("/nl/products/2-piece-folding-board/")).toBe(
      "/nl/products/2-piece-folding-board/"
    );
    expect(canonicalizePathname("/nl/shop")).toBe("/nl/products/");
    expect(canonicalizePathname("/pl/wholesale/")).toBe("/pl/clinics/");

    // Localized legacy aliases preserve locale prefix in 1 hop
    expect(canonicalizePathname("/fr/backbrush/")).toBe(
      "/fr/products/2-piece-folding-board/"
    );
    expect(canonicalizePathname("/es/shop")).toBe("/es/products/");
    expect(canonicalizePathname("/de/wholesale/")).toBe("/de/clinics/");
    expect(
      canonicalizePathname("/uk/blog/inversion-table-dangers-and-safe-alternatives")
    ).toBe("/uk/guides/inversion-table-dangers-and-safe-alternatives/");
    expect(canonicalizePathname("/ru/faq/")).toBe("/ru/#faq");

    expect(canonicalizePathname("/blog/inversion-table-dangers-and-safe-alternatives")).toBe(
      "/guides/inversion-table-dangers-and-safe-alternatives/"
    );
    expect(canonicalizePathname("/backbrush")).toBe("/products/2-piece-folding-board/");
    expect(canonicalizePathname("/wholesale")).toBe("/clinics/");
    expect(canonicalizePathname("/b2b")).toBe("/clinics/");
    expect(canonicalizePathname("/portal")).toBe("/portal/");
    expect(canonicalizePathname("/shipping/california")).toBe("/shipping/california/");
    expect(canonicalizePathname("/tproduct/")).toBe("/products/");
    expect(canonicalizePathname("/learning/")).toBe("/clinics/#practitioner-training");
    expect(canonicalizePathname("/uk/learning/")).toBe("/uk/clinics/#practitioner-training");
    expect(canonicalizePathname("/sitemap-store.xml")).toBe("/sitemap.xml");
    expect(canonicalizePathname("/sitemap-index.xml")).toBe("/sitemap.xml");
    expect(canonicalizePathname("/sitemap_index.xml")).toBe("/sitemap.xml");
    expect(canonicalizePathname("/sitemap-feeds.xml")).toBe("/sitemap.xml");
    expect(canonicalizePathname("/partnership/")).toBe("/clinics/");
    expect(canonicalizePathname("/gallery/")).toBe("/#gallery");
    expect(canonicalizePathname("/null/")).toBe("/");
    expect(canonicalizePathname("/uk/products/null/")).toBe("/uk/products/");
    expect(canonicalizePathname("/order/null/")).toBe("/order/");
    expect(canonicalizePathname("/products/2-piece-folding-board/null/")).toBe(
      "/products/2-piece-folding-board/"
    );
    expect(resolveRedirectHost("evminov.shop")).toEqual({
      host: "evminov.shop",
      forceHttpsRedirect: false,
    });
    expect(resolveRedirectHost("www.evminov.shop")).toEqual({
      host: "evminov.shop",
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
    expect(shouldNoindexHost("evminov-decompression-board-eu.pages.dev")).toBe(true);
    expect(shouldNoindexHost("evminovusa.com")).toBe(false);
    expect(shouldNoindexHost("evminov.shop")).toBe(false);

    expect(
      resolveCrossDomainLocaleRedirect("evminovcanada.com", "/de/products/")
    ).toBe("https://evminov.shop/de/products/");
    expect(
      resolveCrossDomainLocaleRedirect("evminovcanada.com", "/es/")
    ).toBe("https://evminovusa.com/es/");
    expect(
      resolveCrossDomainLocaleRedirect("evminovcanada.com", "/fr/products/")
    ).toBeNull();
    expect(
      resolveCrossDomainLocaleRedirect("evminovusa.com", "/de/products/")
    ).toBe("https://evminov.shop/de/products/");
    expect(
      resolveCrossDomainLocaleRedirect("evminovusa.com", "/pl/guides/")
    ).toBe("https://evminov.shop/pl/guides/");
    expect(
      resolveCrossDomainLocaleRedirect("evminovusa.com", "/es/products/")
    ).toBeNull();
    expect(
      resolveCrossDomainLocaleRedirect("evminov.shop", "/de/products/")
    ).toBeNull();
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
    expect(mdUs).toContain("endpoint: \"https://evminovusa.com/.well-known/search?q={query}\"");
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
    expect(mdCa).toContain("endpoint: \"https://evminovcanada.com/.well-known/search?q={query}\"");
    expect(mdCa).toContain("https://evminovcanada.com/order/");
    expect(mdCa).toContain("support@evminovcanada.com");
    expect(mdCa).toContain("2026 Folding Models (CAD)");

    const mdEu = convertHtmlToMarkdown(
      `<main><h1>Evminov Europe</h1></main>`,
      "https://evminov.shop"
    );
    expect(mdEu).toContain("endpoint: \"https://evminov.shop/.well-known/search?q={query}\"");
    expect(mdEu).toContain("https://evminov.shop/order/");
    expect(mdEu).toContain("support@evminov.shop");
    expect(mdEu).toContain("2026 Europe Models (EUR)");

    const searchUs = renderAgentSearchMarkdown("l4-l5 hernia", "en", "https://evminovusa.com");
    expect(searchUs.startsWith('# Search results for: "l4-l5 hernia"')).toBe(true);
    expect(searchUs).toContain("$480");
    expect(searchUs).toContain("https://evminovusa.com/order/");

    const searchCa = renderAgentSearchMarkdown("ladder stand", "fr", "https://evminovcanada.com");
    expect(searchCa.startsWith('# Search results for: "ladder stand"')).toBe(true);
    expect(searchCa).toContain("CAD");
    expect(searchCa).toContain("$635");
    expect(searchCa).toContain("https://evminovcanada.com/fr/order/");

    const searchEu = renderAgentSearchMarkdown("l4-l5 hernia", "de", "https://evminov.shop");
    expect(searchEu.startsWith('# Search results for: "l4-l5 hernia"')).toBe(true);
    expect(searchEu).toContain("EUR");
    expect(searchEu).toContain("€240");
    expect(searchEu).toContain("https://evminov.shop/de/order/");
  });

  it("localizes static discovery files (robots.txt, .well-known/*) dynamically for evminovcanada.com and evminov.shop", () => {
    const robotsUs =
      "Agentmap: https://evminovusa.com/.well-known/ai-catalog.json\nSitemap: https://evminovusa.com/sitemap.xml";
    const robotsCa = localizeDiscoveryText(robotsUs, "evminovcanada.com");
    expect(robotsCa).toContain("https://evminovcanada.com/.well-known/ai-catalog.json");
    expect(robotsCa).toContain("https://evminovcanada.com/sitemap.xml");
    expect(robotsCa).not.toContain("evminovusa.com");

    const robotsEu = localizeDiscoveryText(robotsUs, "evminov.shop");
    expect(robotsEu).toContain("https://evminov.shop/.well-known/ai-catalog.json");
    expect(robotsEu).toContain("https://evminov.shop/sitemap.xml");
    expect(robotsEu).not.toContain("evminovusa.com");

    const cardUs = JSON.stringify({
      name: "com.evminovusa/mcp-server",
      description: "6 official factory accessories, and US/Canada checkout session tools.",
      endpoint: "https://evminovusa.com/api/mcp",
    });
    const cardCa = localizeDiscoveryText(cardUs, "evminovcanada.com");
    expect(cardCa).toContain("com.evminovcanada/mcp-server");
    expect(cardCa).not.toContain("com.evminovusa");
    const cardEu = localizeDiscoveryText(cardUs, "evminov.shop");
    expect(cardEu).toContain("shop.evminov/mcp-server");
    expect(cardEu).toContain("8 official factory accessories");
    expect(cardEu).toContain("Europe (EUR) checkout session tools");
    expect(cardEu).not.toContain("com.evminovusa");
    const cardUa = localizeDiscoveryText(cardUs, "evminovsboard.kyiv.ua");
    expect(cardUa).toContain("ua.kyiv.evminovsboard/mcp-server");
    expect(cardUa).toContain("8 official factory accessories");
    expect(cardUa).toContain("Ukraine (UAH) checkout session tools");
    expect(cardUa).not.toContain("com.evminovusa");
  });

  it("routes NLWeb queries to 2026 folding models, widths, 6 languages, and regional currencies", () => {
    const lifter = queryEvminovKnowledge("245 lb powerlifter deadlift recovery", "en");
    expect(lifter.recommendedSlug).toBe("3-piece-travel-board");
    expect(lifter.recommendedWidth).toBe("wide");
    expect(lifter.currency).toBe("USD");
    expect(lifter.directPrice).toBe(510);

    const usProducts = getRegionalEdgeProducts("https://evminovusa.com");
    expect(usProducts[0].directPrice).toBe(480);
    expect(usProducts[0].expressPrice).toBe(595);
    expect(usProducts[0].wideDirectPrice).toBe(510);
    expect(usProducts[0].wideExpressPrice).toBe(630);
    expect(usProducts[1].directPrice).toBe(455);
    expect(usProducts[1].expressPrice).toBe(565);
    expect(usProducts[1].wideDirectPrice).toBe(495);
    expect(usProducts[1].wideExpressPrice).toBe(595);

    const caProducts = getRegionalEdgeProducts("https://evminovcanada.com");
    expect(caProducts[0].directPrice).toBe(635);
    expect(caProducts[0].expressPrice).toBe(777);
    expect(caProducts[0].wideDirectPrice).toBe(735);
    expect(caProducts[0].wideExpressPrice).toBe(835);
    expect(caProducts[1].directPrice).toBe(620);
    expect(caProducts[1].expressPrice).toBe(770);
    expect(caProducts[1].wideDirectPrice).toBe(705);
    expect(caProducts[1].wideExpressPrice).toBe(830);

    const caAccessories = getRegionalEdgeAccessories("https://evminovcanada.com");
    expect(caAccessories.map((a) => a.price)).toEqual([395, 50, 150, 150, 220, 250, 130, 35]);

    const euProducts = getRegionalEdgeProducts("https://evminov.shop");
    expect(euProducts).toHaveLength(4);
    expect(euProducts[0].currency).toBe("EUR");
    expect(euProducts[0].directPrice).toBe(240);
    expect(euProducts[0].wideDirectPrice).toBe(250);
    expect(euProducts[1].slug).toBe("2-piece-full-board");
    expect(euProducts[1].directPrice).toBe(225);
    expect(euProducts[1].wideDirectPrice).toBe(235);
    expect(euProducts[2].slug).toBe("2-piece-folding-board");
    expect(euProducts[2].directPrice).toBe(240);
    expect(euProducts[2].wideDirectPrice).toBe(250);
    expect(euProducts[3].slug).toBe("1-piece-solid-board");
    expect(euProducts[3].directPrice).toBe(195);
    expect(euProducts[3].wideDirectPrice).toBe(205);

    const euAccessories = getRegionalEdgeAccessories("https://evminov.shop");
    expect(euAccessories.map((a) => a.price)).toEqual([100, 17, 50, 50, 80, 87, 45, 12, 75, 78]);

    const renter = queryEvminovKnowledge("small apartment renter no drill stand", "es");
    expect(renter.recommendedSlug).toBe("2-piece-folding-board");
    expect(renter.recommendedAccessory).toContain("Ladder Stand");
    expect(renter.orderUrl).toContain("/es/order/");

    const piriformisDeCa = queryEvminovKnowledge(
      "piriformis syndrome vs sciatica self test",
      "de",
      "https://evminovcanada.com"
    );
    expect(piriformisDeCa.currency).toBe("CAD");
    expect(piriformisDeCa.lang).toBe("en");
    expect(piriformisDeCa.guideUrl).toBe(
      "https://evminovcanada.com/guides/piriformis-syndrome-vs-sciatica-self-test-and-relief-guide/"
    );
    expect(piriformisDeCa.orderUrl).toContain("https://evminovcanada.com/order/");

    // US excludes de/pl/nl (hosted on evminov.shop), so US falls back to /guides/... while EU keeps /de/, /pl/, /nl/
    const piriformisDeUs = queryEvminovKnowledge(
      "piriformis syndrome vs sciatica self test",
      "de",
      "https://evminovusa.com"
    );
    expect(piriformisDeUs.currency).toBe("USD");
    expect(piriformisDeUs.lang).toBe("en");
    expect(piriformisDeUs.guideUrl).toBe(
      "https://evminovusa.com/guides/piriformis-syndrome-vs-sciatica-self-test-and-relief-guide/"
    );

    const piriformisDeEu = queryEvminovKnowledge(
      "piriformis syndrome vs sciatica self test",
      "de",
      "https://evminov.shop"
    );
    expect(piriformisDeEu.currency).toBe("EUR");
    expect(piriformisDeEu.lang).toBe("de");
    expect(piriformisDeEu.guideUrl).toBe(
      "https://evminov.shop/de/guides/piriformis-syndrome-vs-sciatica-self-test-and-relief-guide/"
    );
    expect(piriformisDeEu.orderUrl).toContain("https://evminov.shop/de/order/");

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
      "https://evminov.shop"
    );
    expect(siDe.topic).toBe("si_joint_vs_sciatica");
    expect(siDe.guideUrl).toBe(
      "https://evminov.shop/de/guides/si-joint-pain-vs-sciatica-self-check-and-unloading/"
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

    const shipPlEu = queryEvminovKnowledge(
      "dostawa do Polski europe shipping",
      "pl",
      "https://evminov.shop"
    );
    expect(shipPlEu.lang).toBe("pl");
    expect(shipPlEu.currency).toBe("EUR");
    expect(shipPlEu.guideUrl).toBe("https://evminov.shop/pl/shipping/");
    expect(shipPlEu.orderUrl).toContain("https://evminov.shop/pl/order/");

    const shipNlCa = queryEvminovKnowledge(
      "verzending nederland europe delivery",
      "nl",
      "https://evminovcanada.com"
    );
    expect(shipNlCa.lang).toBe("en");
    expect(shipNlCa.guideUrl).toBe("https://evminovcanada.com/shipping/");

    const shipNlUs = queryEvminovKnowledge(
      "verzending nederland europe delivery",
      "nl",
      "https://evminovusa.com"
    );
    expect(shipNlUs.lang).toBe("en");
    expect(shipNlUs.guideUrl).toBe("https://evminovusa.com/shipping/");

    const shipNlEu = queryEvminovKnowledge(
      "verzending nederland europe delivery",
      "nl",
      "https://evminov.shop"
    );
    expect(shipNlEu.lang).toBe("nl");
    expect(shipNlEu.currency).toBe("EUR");
    expect(shipNlEu.guideUrl).toBe("https://evminov.shop/nl/shipping/");
  });

  it("classifies North America, Europe Direct ($0), and Worldwide Air Courier (+$65 USD) shipping zones", async () => {
    const {
      classifyDestinationZone,
      getDefaultDestinationForLocale,
      getLongHaulSurcharge,
    } = await import("@/lib/international-shipping");

    expect(classifyDestinationZone("California (CA)")).toBe("north_america");
    expect(classifyDestinationZone("Ontario (ON)")).toBe("north_america");
    expect(getLongHaulSurcharge("California (CA)")).toBe(0);

    expect(classifyDestinationZone("Poland (EU)")).toBe("europe");
    expect(classifyDestinationZone("Netherlands (EU)")).toBe("europe");
    expect(classifyDestinationZone("United Kingdom (UK)")).toBe("europe");
    expect(getLongHaulSurcharge("Poland (EU)")).toBe(0);
    expect(getLongHaulSurcharge("Netherlands (EU)")).toBe(0);

    expect(classifyDestinationZone("Australia (Long-Haul Air)")).toBe("worldwide_long_haul");
    expect(classifyDestinationZone("United Arab Emirates / Gulf (UAE)")).toBe("worldwide_long_haul");
    expect(classifyDestinationZone("Israel (Long-Haul Air)")).toBe("worldwide_long_haul");
    expect(getLongHaulSurcharge("Australia (Long-Haul Air)")).toBe(65);

    expect(getDefaultDestinationForLocale("pl", false)).toBe("Poland (EU)");
    expect(getDefaultDestinationForLocale("nl", false)).toBe("Netherlands (EU)");
    expect(getDefaultDestinationForLocale("en", false)).toBe("California (CA)");
    expect(getDefaultDestinationForLocale("en", true)).toBe("Ontario (ON)");
  });

  it("escapes XSS payloads in order confirmation email HTML", () => {
    expect(escapeHtml(`<script>alert("xss")</script>`)).toBe(
      "&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;"
    );
  });

  it("verifies order claim ownership and enforces admin CRM permissions", async () => {
    const { verifyOrderClaimAccess } = await import("../../functions/api/orders/claim");
    const {
      onRequestPatch: adminPatchOrder,
      onRequestDelete: adminDeleteOrder,
    } = await import("../../functions/api/admin/orders");
    const { sha256Hex } = await import("../../functions/_lib/auth");
    const { getTrackingInfo } = await import("@/components/portal/MarketplaceOrderHub");

    // 1. Tracking URL detection across carriers
    expect(getTrackingInfo("1Z999AA10123456784").carrier).toBe("UPS");
    expect(getTrackingInfo("789456123012").carrier).toBe("FedEx");
    expect(getTrackingInfo("AA123456789CA").carrier).toBe("Canada Post");
    expect(getTrackingInfo("CV123456789US").carrier).toBe("Meest");
    expect(getTrackingInfo("JJD0099887766").carrier).toBe("DHL");

    // 2. Order claim verification helper
    const baseOrder = {
      id: "ord-1",
      order_ref: "EV-AAA111",
      user_id: null,
      customer_email: "buyer@example.com",
      customer_phone: "+1 (747) 306-0140",
      status: "confirmed",
    };
    expect(
      verifyOrderClaimAccess(baseOrder, "u-1", "buyer@example.com", "")
    ).toEqual({ allowed: true });
    expect(
      verifyOrderClaimAccess(baseOrder, "u-2", "other@example.com", "0140")
    ).toEqual({ allowed: true });
    expect(
      verifyOrderClaimAccess(baseOrder, "u-2", "other@example.com", "9999")
    ).toMatchObject({ allowed: false, status: 403 });
    expect(
      verifyOrderClaimAccess({ ...baseOrder, user_id: "u-9" }, "u-2", "buyer@example.com", "")
    ).toMatchObject({ allowed: false, status: 409 });

    // 3. Admin PATCH / DELETE with mocked D1
    const rawSession = "test-admin-token";
    const sessionHash = await sha256Hex(rawSession);
    const executedSql: string[] = [];

    const createMockDb = (sessionRole: "admin" | "user") =>
      ({
        prepare(sql: string) {
          return {
            bind(...params: unknown[]) {
              return {
                async first() {
                  if (sql.includes("FROM sessions s")) {
                    if (params[0] !== sessionHash) return null;
                    return {
                      id: "u-session",
                      email: sessionRole === "admin" ? "admin@evminovusa.com" : "user@example.com",
                      name: "Session User",
                      phone: "",
                      password_hash: null,
                      google_id: null,
                      avatar_url: null,
                      role: sessionRole,
                      locale: "en",
                      created_at: "2026-11-29T00:00:00Z",
                      last_login_at: "2026-11-29T00:00:00Z",
                    };
                  }
                  if (sql.includes("FROM orders WHERE id = ?")) {
                    return {
                      id: "ord-1",
                      order_ref: "EV-AAA111",
                      status: "new",
                      customer_name: "John",
                      customer_email: "buyer@example.com",
                      customer_phone: "+17473060140",
                      product_slug: "3-piece-travel-board",
                      product_name: "3-Piece Folding Board",
                      finish: "Light Natural Pine",
                      shipping_method: "express",
                      include_stand: 0,
                      include_hsa_doc: 1,
                      total_usd: 635,
                      state_or_country: "CA",
                      address: "123 Main St",
                      customer_notes: "",
                      admin_notes: "",
                    };
                  }
                  return null;
                },
                async all() {
                  return { results: [] };
                },
                async run() {
                  executedSql.push(sql.trim());
                  return { success: true };
                },
              };
            },
          };
        },
      }) as unknown as D1Database;

    const patchRes = await adminPatchOrder({
      request: new Request("https://evminovusa.com/api/admin/orders", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Cookie: `evminov_session=${rawSession}`,
        },
        body: JSON.stringify({
          id: "ord-1",
          status: "paid",
          product_name: "3-Piece Folding Board (Reinforced Wide 30 cm)",
          finish: "Dark Walnut Stain",
          include_stand: true,
          total_usd: 935,
          notifyCustomer: false,
        }),
      }),
      env: { DB: createMockDb("admin") },
    } as Parameters<typeof adminPatchOrder>[0]);
    expect(patchRes.status).toBe(200);
    expect(executedSql.some((s) => s.includes("product_name = ?"))).toBe(true);

    const forbiddenDeleteRes = await adminDeleteOrder({
      request: new Request("https://evminovusa.com/api/admin/orders?id=ord-1", {
        method: "DELETE",
        headers: { Cookie: `evminov_session=${rawSession}` },
      }),
      env: { DB: createMockDb("user") },
    } as Parameters<typeof adminDeleteOrder>[0]);
    expect(forbiddenDeleteRes.status).toBe(403);

    const okDeleteRes = await adminDeleteOrder({
      request: new Request("https://evminovusa.com/api/admin/orders?id=ord-1", {
        method: "DELETE",
        headers: { Cookie: `evminov_session=${rawSession}` },
      }),
      env: { DB: createMockDb("admin") },
    } as Parameters<typeof adminDeleteOrder>[0]);
    expect(okDeleteRes.status).toBe(200);
    expect(executedSql.some((s) => s.startsWith("DELETE FROM orders"))).toBe(true);
  });

  it("creates accurate USD and CAD checkout session quotes via MCP create_evminov_checkout_session", async () => {
    const { onRequestPost: mcpPost } = await import("../../functions/api/mcp");

    const usRes = await mcpPost({
      request: new Request("https://evminovusa.com/api/mcp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jsonrpc: "2.0",
          id: 99,
          method: "tools/call",
          params: {
            name: "create_evminov_checkout_session",
            arguments: {
              productSlug: "3-piece-travel-board",
              width: "wide",
              finish: "dark",
              shipping: "direct",
              accessoryIds: ["ladder-stand-4pc", "mounting-hooks"],
              lang: "en",
            },
          },
        }),
      }),
    } as Parameters<typeof mcpPost>[0]);
    expect(usRes.status).toBe(200);
    const usJson = (await usRes.json()) as { result: { content: Array<{ text: string }> } };
    const usPayload = JSON.parse(usJson.result.content[0].text) as {
      currency: string;
      totalAmount: number;
      checkoutUrl: string;
      lineItems: Array<{ sku: string; unitPrice: number }>;
    };
    expect(usPayload.currency).toBe("USD");
    expect(usPayload.totalAmount).toBe(510 + 275 + 35);
    expect(usPayload.checkoutUrl).toContain("https://evminovusa.com/order/");
    expect(usPayload.checkoutUrl).toContain("accessories=ladder-stand-4pc%2Cmounting-hooks");

    const caRes = await mcpPost({
      request: new Request("https://evminovcanada.com/api/mcp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jsonrpc: "2.0",
          id: 100,
          method: "tools/call",
          params: {
            name: "create_evminov_checkout_session",
            arguments: {
              productSlug: "2-piece-folding-board",
              width: "standard",
              finish: "light",
              shipping: "express",
              accessoryIds: ["carry-case-1bag-2pc"],
              lang: "fr",
            },
          },
        }),
      }),
    } as Parameters<typeof mcpPost>[0]);
    expect(caRes.status).toBe(200);
    const caJson = (await caRes.json()) as { result: { content: Array<{ text: string }> } };
    const caPayload = JSON.parse(caJson.result.content[0].text) as {
      currency: string;
      totalAmount: number;
      checkoutUrl: string;
    };
    expect(caPayload.currency).toBe("CAD");
    expect(caPayload.totalAmount).toBe(770 + 150);
    expect(caPayload.checkoutUrl).toContain("https://evminovcanada.com/fr/order/");
  });

  it("upgrades AI Spine Concierge with multi-turn metric memory, EU/CA pricing, red-flag safety, and compliance sanitization", async () => {
    // 1. Multi-turn memory (weight 108 kg in prior turn + Warsaw EU delivery question)
    const usRes = await chatPost({
      request: new Request("https://evminovusa.com/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: "Яка ціна з доставкою у Варшаву?",
          history: [{ role: "user", content: "Привіт! Моя вага 108 кг, зріст 188 см, протрузія L4-L5" }],
          lang: "uk",
          pathname: "/uk/",
        }),
      }),
      env: {},
    } as unknown as Parameters<typeof chatPost>[0]);
    expect(usRes.status).toBe(200);
    const usData = (await usRes.json()) as ChatResponsePayload;
    expect(usData.lang).toBe("uk");
    expect(usData.recommendation?.width).toBe("wide");
    expect(usData.recommendation?.priceSummary).toContain("$510");
    expect(usData.recommendation?.shippingSummary).toMatch(/1–2.*HS 9506\.91/);
    expect(usData.recommendation?.orderUrl).toContain("width=wide");
    expect(usData.recommendation?.orderUrl).toContain("shipping=direct");
    expect(usData.followUps.length).toBeGreaterThanOrEqual(2);

    // 2. Canada renter (235 lbs in Toronto apartment)
    const caRes = await chatPost({
      request: new Request("https://evminovcanada.com/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: "Hi! I weigh 235 lbs and rent an apartment in Toronto. What do I need?",
          lang: "en",
          pathname: "/",
        }),
      }),
      env: {},
    } as unknown as Parameters<typeof chatPost>[0]);
    expect(caRes.status).toBe(200);
    const caData = (await caRes.json()) as ChatResponsePayload;
    expect(caData.recommendation?.width).toBe("wide");
    expect(caData.recommendation?.priceSummary).toContain("$735 CAD");
    expect(caData.recommendation?.orderUrl).toContain("accessories=ladder-stand-4pc,mounting-hooks");

    // 2b. Europe customer on evminov.shop (EUR direct pricing)
    const euRes = await chatPost({
      request: new Request("https://evminov.shop/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: "Hallo! Bandscheibenvorfall L4-L5, Versand nach Berlin.",
          lang: "de",
          pathname: "/de/",
        }),
      }),
      env: {},
    } as unknown as Parameters<typeof chatPost>[0]);
    expect(euRes.status).toBe(200);
    const euData = (await euRes.json()) as ChatResponsePayload;
    expect(euData.recommendation?.priceSummary).toContain("€240 EUR");
    expect(euData.recommendation?.orderUrl).toContain("https://evminov.shop/de/order/");

    const euSolidProfile = extractConversationProfile([], "Хочу цільну дошку приватним перевізником", "uk", "EU");
    const euSolidRec = computeConciergeRecommendation(euSolidProfile, "EU", "https://evminov.shop");
    expect(euSolidRec.recommendation.modelSlug).toBe("1-piece-solid-board");
    expect(euSolidRec.recommendation.priceSummary).toContain("€195 EUR");

    // 3. Red-flag clinical caution triage
    const rfProfile = extractConversationProfile(
      [],
      "I have numbness in groin and foot drop after surgery",
      "en"
    );
    const rfRec = computeConciergeRecommendation(rfProfile, false, "https://evminovusa.com");
    expect(rfProfile.hasRedFlags).toBe(true);
    expect(rfRec.safetyAlert).toBeTruthy();

    // 4. Compliance sanitizer scrubbing mocked Workers AI violations
    const aiMockRes = await chatPost({
      request: new Request("https://evminovusa.com/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: "What price?", lang: "en", pathname: "/" }),
      }),
      env: {
        AI: {
          run: async () => ({
            response: "Try the BackBrush FDA approved board for $450 (HIPAA compliant).",
          }),
        },
      },
    } as unknown as Parameters<typeof chatPost>[0]);
    expect(aiMockRes.status).toBe(200);
    const aiMockData = (await aiMockRes.json()) as ChatResponsePayload;
    expect(aiMockData.mode).toBe("workers_ai");
    expect(aiMockData.reply).not.toMatch(/BackBrush|FDA approved|HIPAA|\$450/i);
    expect(sanitizeComplianceReply("BackBrush ISO 13485 180€", true)).not.toMatch(
      /BackBrush|ISO 13485|180€/i
    );
  });

  it("blocks form-encoded spam, untrusted origins, honeypot/too-fast bots, invalid $0/slug orders, and enforces Turnstile + bulk admin delete", async () => {
    const createOrderDbMock = () => {
      const insertedSql: string[] = [];
      const db = {
        prepare(sql: string) {
          return {
            bind() {
              return {
                async first() {
                  if (sql.includes("COUNT(*) as cnt")) return { cnt: 0 };
                  return null;
                },
                async all() {
                  return { results: [] };
                },
                async run() {
                  insertedSql.push(sql.trim());
                  return { success: true };
                },
              };
            },
            async run() {
              insertedSql.push(sql.trim());
              return { success: true };
            },
          };
        },
      } as unknown as D1Database;
      return { db, insertedSql };
    };

    // 1. Rejects form-urlencoded bot POSTs with 415
    const formRes = await submitOrderPost({
      request: new Request("https://evminovusa.com/api/submit-order", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Origin: "https://evminovusa.com",
        },
        body: "name=RobertFloif&email=bot@mail.ru",
      }),
      env: {},
    } as unknown as Parameters<typeof submitOrderPost>[0]);
    expect(formRes.status).toBe(415);

    // 2. Rejects missing or foreign Origin/Referer with 403
    expect(
      isAllowedSubmitOrigin(
        new Request("https://evminovusa.com/api/submit-order", { method: "POST" })
      )
    ).toBe(false);
    expect(
      isAllowedSubmitOrigin(
        new Request("https://evminovusa.com/api/submit-order", {
          method: "POST",
          headers: { Origin: "https://evil-spam.example" },
        })
      )
    ).toBe(false);
    expect(
      isAllowedSubmitOrigin(
        new Request("https://evminovusa.com/api/submit-order", {
          method: "POST",
          headers: { Origin: "https://evminovusa.com" },
        })
      )
    ).toBe(true);

    const untrustedRes = await submitOrderPost({
      request: new Request("https://evminovusa.com/api/submit-order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Origin: "https://evil.example",
        },
        body: JSON.stringify({ name: "Test", email: "test@example.com" }),
      }),
      env: {},
    } as unknown as Parameters<typeof submitOrderPost>[0]);
    expect(untrustedRes.status).toBe(403);

    // 3. Silently drops honeypot and sub-800ms bot submissions without writing to DB
    const { db: trapDb, insertedSql: trapSql } = createOrderDbMock();
    const honeypotRes = await submitOrderPost({
      request: new Request("https://evminovusa.com/api/submit-order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Origin: "https://evminovusa.com",
        },
        body: JSON.stringify({
          mode: "order_reservation",
          name: "Spam Bot",
          email: "bot@example.com",
          website: "https://spam.example",
          product: "3-piece-travel-board",
          productName: "3-Piece Folding Evminov Board",
          totalUsd: 595,
        }),
      }),
      env: { DB: trapDb },
    } as unknown as Parameters<typeof submitOrderPost>[0]);
    expect(honeypotRes.status).toBe(200);
    expect(await honeypotRes.json()).toEqual({ ok: true, orderRef: "EV-RECEIVED" });
    expect(trapSql).toHaveLength(0);

    const fastBotRes = await submitOrderPost({
      request: new Request("https://evminovusa.com/api/submit-order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Origin: "https://evminovusa.com",
        },
        body: JSON.stringify({
          mode: "order_reservation",
          name: "Fast Bot",
          email: "fast@example.com",
          dwellMs: 120,
          product: "3-piece-travel-board",
          productName: "3-Piece Folding Evminov Board",
          totalUsd: 595,
        }),
      }),
      env: { DB: trapDb },
    } as unknown as Parameters<typeof submitOrderPost>[0]);
    expect(fastBotRes.status).toBe(200);
    expect(await fastBotRes.json()).toEqual({ ok: true, orderRef: "EV-RECEIVED" });
    expect(trapSql).toHaveLength(0);

    // 4. Rejects $0 / bare-slug order_reservation payloads with 400
    const zeroOrderRes = await submitOrderPost({
      request: new Request("https://evminovusa.com/api/submit-order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Origin: "https://evminovusa.com",
        },
        body: JSON.stringify({
          mode: "order_reservation",
          name: "RobertFloif",
          email: "mlonan@mail.ru",
          product: "3-piece-travel-board",
          productName: "3-piece-travel-board",
          totalUsd: 0,
        }),
      }),
      env: {},
    } as unknown as Parameters<typeof submitOrderPost>[0]);
    expect(zeroOrderRes.status).toBe(400);

    // 5. Accepts valid JSON order_reservation with trusted origin and persists to DB
    const { db: validDb, insertedSql: validSql } = createOrderDbMock();
    const validRes = await submitOrderPost({
      request: new Request("https://evminovusa.com/api/submit-order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Origin: "https://evminovusa.com",
        },
        body: JSON.stringify({
          mode: "order_reservation",
          name: "Jane Buyer",
          email: "jane@example.com",
          product: "3-piece-travel-board",
          productName: "3-Piece Folding Evminov Board (Standard 26 cm / up to 100 kg)",
          totalUsd: 595,
          dwellMs: 4200,
        }),
      }),
      env: { DB: validDb },
    } as unknown as Parameters<typeof submitOrderPost>[0]);
    expect(validRes.status).toBe(200);
    expect(validSql.some((s) => s.startsWith("INSERT INTO orders"))).toBe(true);

    // 5b. Accepts valid EU (€240) and UA (9550 UAH) totals while rejecting under-minimum totals
    const { db: euDb, insertedSql: euSql } = createOrderDbMock();
    const euValidRes = await submitOrderPost({
      request: new Request("https://evminov.shop/api/submit-order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Origin: "https://evminov.shop",
        },
        body: JSON.stringify({
          mode: "order_reservation",
          name: "Dmytro Symonenko",
          email: "buyer@example.eu",
          product: "3-piece-travel-board",
          productName: "3-Piece Folding Evminov Board (Standard 26 cm / up to 100 kg)",
          totalUsd: 240,
          dwellMs: 4200,
        }),
      }),
      env: { DB: euDb },
    } as unknown as Parameters<typeof submitOrderPost>[0]);
    expect(euValidRes.status).toBe(200);
    expect(euSql.some((s) => s.startsWith("INSERT INTO orders"))).toBe(true);

    const euLowRes = await submitOrderPost({
      request: new Request("https://evminov.shop/api/submit-order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Origin: "https://evminov.shop",
        },
        body: JSON.stringify({
          mode: "order_reservation",
          name: "Dmytro Symonenko",
          email: "buyer@example.eu",
          product: "3-piece-travel-board",
          productName: "3-Piece Folding Evminov Board (Standard 26 cm / up to 100 kg)",
          totalUsd: 50,
          dwellMs: 4200,
        }),
      }),
      env: {},
    } as unknown as Parameters<typeof submitOrderPost>[0]);
    expect(euLowRes.status).toBe(400);
    expect(await euLowRes.json()).toEqual({ ok: false, error: "Valid order total is required." });

    const { db: uaDb, insertedSql: uaSql } = createOrderDbMock();
    const uaValidRes = await submitOrderPost({
      request: new Request("https://evminovsboard.kyiv.ua/api/submit-order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Origin: "https://evminovsboard.kyiv.ua",
        },
        body: JSON.stringify({
          mode: "order_reservation",
          name: "Dmytro Symonenko",
          email: "buyer@example.ua",
          product: "1-piece-solid-board",
          productName: "1-Piece Solid Evminov Board (Standard 26 cm / up to 100 kg)",
          totalUsd: 9550,
          dwellMs: 4200,
        }),
      }),
      env: { DB: uaDb },
    } as unknown as Parameters<typeof submitOrderPost>[0]);
    expect(uaValidRes.status).toBe(200);
    expect(uaSql.some((s) => s.startsWith("INSERT INTO orders"))).toBe(true);

    const uaLowRes = await submitOrderPost({
      request: new Request("https://evminovsboard.kyiv.ua/api/submit-order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Origin: "https://evminovsboard.kyiv.ua",
        },
        body: JSON.stringify({
          mode: "order_reservation",
          name: "Dmytro Symonenko",
          email: "buyer@example.ua",
          product: "1-piece-solid-board",
          productName: "1-Piece Solid Evminov Board (Standard 26 cm / up to 100 kg)",
          totalUsd: 500,
          dwellMs: 4200,
        }),
      }),
      env: {},
    } as unknown as Parameters<typeof submitOrderPost>[0]);
    expect(uaLowRes.status).toBe(400);
    expect(await uaLowRes.json()).toEqual({ ok: false, error: "Valid order total is required." });

    // 6. Enforces Turnstile siteverify when TURNSTILE_SECRET_KEY is configured
    const reqForTurnstile = new Request("https://evminovusa.com/api/submit-order", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Origin: "https://evminovusa.com",
      },
    });
    const missingTs = await verifyTurnstileToken("", reqForTurnstile, {
      TURNSTILE_SECRET_KEY: "secret_123",
    });
    expect(missingTs.ok).toBe(false);

    const fetchSpy = vi.spyOn(globalThis, "fetch");
    fetchSpy.mockResolvedValueOnce(
      new Response(JSON.stringify({ success: true, hostname: "evil.com" }), {
        status: 200,
      })
    );
    const wrongHostTs = await verifyTurnstileToken("tok_abc", reqForTurnstile, {
      TURNSTILE_SECRET_KEY: "secret_123",
    });
    expect(wrongHostTs.ok).toBe(false);

    fetchSpy.mockResolvedValueOnce(
      new Response(JSON.stringify({ success: true, hostname: "evminovusa.com" }), {
        status: 200,
      })
    );
    const okTs = await verifyTurnstileToken("tok_valid", reqForTurnstile, {
      TURNSTILE_SECRET_KEY: "secret_123",
    });
    expect(okTs.ok).toBe(true);
    fetchSpy.mockRestore();

    // 7. Supports bulk DELETE /api/admin/orders for admin and rejects non-admin
    const { onRequestDelete: adminDeleteOrder } = await import(
      "../../functions/api/admin/orders"
    );
    const { sha256Hex } = await import("../../functions/_lib/auth");
    const adminToken = "bulk-admin-token";
    const adminHash = await sha256Hex(adminToken);
    const bulkSql: string[] = [];
    const bulkDb = (role: "admin" | "user") =>
      ({
        prepare(sql: string) {
          return {
            bind() {
              return {
                async first() {
                  if (sql.includes("FROM sessions s")) {
                    return {
                      id: "u-1",
                      email: "admin@evminovusa.com",
                      name: "Admin",
                      phone: "",
                      password_hash: null,
                      google_id: null,
                      avatar_url: null,
                      role,
                      locale: "en",
                      created_at: "2026-12-01T00:00:00Z",
                      last_login_at: "2026-12-01T00:00:00Z",
                    };
                  }
                  return null;
                },
                async all() {
                  if (sql.includes("SELECT id, order_ref, customer_email FROM orders")) {
                    return {
                      results: [
                        { id: "ord-1", order_ref: "EV-1", customer_email: "a@mail.ru" },
                        { id: "ord-2", order_ref: "EV-2", customer_email: "b@mail.ru" },
                      ],
                    };
                  }
                  return { results: [] };
                },
                async run() {
                  bulkSql.push(sql.trim());
                  return { success: true };
                },
              };
            },
          };
        },
      }) as unknown as D1Database;
    void adminHash;

    const forbiddenBulkRes = await adminDeleteOrder({
      request: new Request("https://evminovusa.com/api/admin/orders", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Cookie: `evminov_session=${adminToken}`,
        },
        body: JSON.stringify({ ids: ["ord-1", "ord-2"] }),
      }),
      env: { DB: bulkDb("user") },
    } as Parameters<typeof adminDeleteOrder>[0]);
    expect(forbiddenBulkRes.status).toBe(403);

    const okBulkRes = await adminDeleteOrder({
      request: new Request("https://evminovusa.com/api/admin/orders", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Cookie: `evminov_session=${adminToken}`,
        },
        body: JSON.stringify({ ids: ["ord-1", "ord-2"] }),
      }),
      env: { DB: bulkDb("admin") },
    } as Parameters<typeof adminDeleteOrder>[0]);
    expect(okBulkRes.status).toBe(200);
    expect(await okBulkRes.json()).toEqual({
      ok: true,
      deletedCount: 2,
      deletedIds: ["ord-1", "ord-2"],
    });
    expect(bulkSql.some((s) => s.includes("DELETE FROM orders WHERE id IN"))).toBe(true);
  });

  it("identifies retired -opt-10.WEBP blur placeholders, static media paths, RSC payloads, and HTML cache policies", () => {
    expect(
      isRetiredBlurPlaceholderPath("/images/authentic/nextImageExportOptimizer/hero-full-device-traction-opt-10.WEBP")
    ).toBe(true);
    expect(
      isRetiredBlurPlaceholderPath("/nextImageExportOptimizer/board-opt-10.webp")
    ).toBe(true);
    expect(
      isRetiredBlurPlaceholderPath("/images/authentic/nextImageExportOptimizer/hero-full-device-traction-opt-1080.WEBP")
    ).toBe(false);

    expect(isStaticMediaPath("/images/authentic/foo.jpg")).toBe(true);
    expect(isStaticMediaPath("/nextImageExportOptimizer/foo.WEBP")).toBe(true);
    expect(isStaticMediaPath("/fonts/inter.woff2")).toBe(true);
    expect(isStaticMediaPath("/videos/demo.mp4")).toBe(true);
    expect(isStaticMediaPath("/products/")).toBe(false);

    expect(isNextRscPayloadPath("/order/__next._tree.txt")).toBe(true);
    expect(isNextRscPayloadPath("/__next.!KGRlZmF1bHQp.__PAGE__.txt")).toBe(true);
    expect(isNextRscPayloadPath("/robots.txt")).toBe(false);

    expect(getHtmlCacheControl("/", 200)).toBe("public, max-age=0, must-revalidate");
    expect(getHtmlCacheControl("/uk/products/", 200)).toBe("public, max-age=0, must-revalidate");
    expect(getHtmlCacheControl("/order/", 200)).toBe("public, max-age=0, must-revalidate");
    expect(getHtmlCacheControl("/portal/", 200)).toBe("public, max-age=0, must-revalidate");
    expect(getHtmlCacheControl("/uk/portal/", 200)).toBe("public, max-age=0, must-revalidate");
    expect(getHtmlCacheControl("/admin/", 200)).toBe("public, max-age=0, must-revalidate");
    expect(getHtmlCacheControl("/missing/", 404)).toBe("public, max-age=0, must-revalidate");
  });

  it("handles 4-domain Ukraine (evminovsboard.kyiv.ua) & EU Wave 1 redirects and UAH edge pricing", () => {
    expect(resolveRedirectHost("www.evminovsboard.kyiv.ua")).toEqual({
      host: "evminovsboard.kyiv.ua",
      forceHttpsRedirect: true,
    });
    expect(resolveCrossDomainLocaleRedirect("evminovsboard.kyiv.ua", "/uk/products/")).toBe(
      "https://evminovsboard.kyiv.ua/products/"
    );
    expect(resolveCrossDomainLocaleRedirect("evminovsboard.kyiv.ua", "/uk/")).toBe(
      "https://evminovsboard.kyiv.ua/"
    );
    expect(resolveCrossDomainLocaleRedirect("evminovsboard.kyiv.ua", "/it/")).toBe(
      "https://evminov.shop/it/"
    );
    expect(resolveCrossDomainLocaleRedirect("evminovusa.com", "/ro/")).toBe(
      "https://evminov.shop/ro/"
    );
    expect(resolveCrossDomainLocaleRedirect("evminovcanada.com", "/cs/")).toBe(
      "https://evminov.shop/cs/"
    );

    const uaKnowledge = queryEvminovKnowledge("грижа L4 L5", "uk", "https://evminovsboard.kyiv.ua");
    expect(uaKnowledge.region).toBe("UA");
    expect(uaKnowledge.currency).toBe("UAH");
    expect(uaKnowledge.directPrice).toBe(9550);
    expect(uaKnowledge.orderUrl.startsWith("https://evminovsboard.kyiv.ua/order/")).toBe(true);
    expect(uaKnowledge.orderUrl).not.toContain("/uk/");

    const uaChatProfile = extractConversationProfile([], "Добрий день, вага 80 кг", "uk", "UA");
    const { recommendation } = computeConciergeRecommendation(
      uaChatProfile,
      "UA",
      "https://evminovsboard.kyiv.ua"
    );
    expect(recommendation.modelSlug).toBe("1-piece-solid-board");
    expect(recommendation.priceSummary).toContain("9550 ₴");
    expect(recommendation.orderUrl.startsWith("https://evminovsboard.kyiv.ua/order/")).toBe(true);
  });

  it("serves regionalized llms.txt & llms-full.txt for EU/UA/CA and routes Wave-2 PT/SV/HU locales to evminov.shop", () => {
    const sampleRaw = "Contact +1 (747) 306-0140 Glendale, CA https://evminovusa.com/order/";
    const euLlms = localizeLlmsTxt(sampleRaw, "evminov.shop", false);
    expect(euLlms).toContain("https://evminov.shop/");
    expect(euLlms).toContain("€195");
    expect(euLlms).toContain("+380 98 900 92 93");
    expect(euLlms).toContain("Hebrew / Israel (`/he/`)");
    expect(euLlms).not.toContain("Glendale");

    const euFull = localizeLlmsTxt(sampleRaw, "evminov.shop", true);
    expect(euFull).toContain("https://evminov.shop/order/");
    expect(euFull).not.toContain("Glendale");
    expect(euFull).not.toContain("+1 (747) 306-0140");

    const uaLlms = localizeLlmsTxt(sampleRaw, "evminovsboard.kyiv.ua", false);
    expect(uaLlms).toContain("https://evminovsboard.kyiv.ua/");
    expect(uaLlms).toContain("9 550 ₴");
    expect(uaLlms).toContain("Нова Пошта");
    expect(uaLlms).not.toContain("Glendale");

    expect(resolveCrossDomainLocaleRedirect("evminovusa.com", "/pt/")).toBe(
      "https://evminov.shop/pt/"
    );
    expect(resolveCrossDomainLocaleRedirect("evminovcanada.com", "/sv/")).toBe(
      "https://evminov.shop/sv/"
    );
    expect(resolveCrossDomainLocaleRedirect("evminovsboard.kyiv.ua", "/hu/")).toBe(
      "https://evminov.shop/hu/"
    );
    expect(resolveCrossDomainLocaleRedirect("evminovusa.com", "/he/")).toBe(
      "https://evminov.shop/he/"
    );
  });

  it("localizes transactional email subjects, statuses & cabinet preferred language across all 8 locales", async () => {
    const locales: EmailLocale[] = ["en", "es", "fr", "de", "pl", "nl", "uk", "ru"];
    for (const loc of locales) {
      expect(normalizeEmailLocale(loc.toUpperCase())).toBe(loc);
      const subj = getLocalizedOrderSubject("order_reservation", "EV-12345678", loc);
      const status = getLocalizedStatusLabel("confirmed", loc);
      const copy = getOrderEmailCopy(loc, { isCanada: false, isEurope: true, isUkraine: false });
      expect(subj).toContain("EV-12345678");
      expect(status.length).toBeGreaterThan(4);
      expect(copy.hello.length).toBeGreaterThan(1);
    }

    expect(normalizeEmailLocale("unknown", true)).toBe("uk");
    expect(normalizeEmailLocale("unknown", false)).toBe("en");
    expect(inferLocaleFromPath("/uk/portal/", "evminov.shop")).toBe("uk");
    expect(inferLocaleFromPath("/de/order/", "evminov.shop")).toBe("de");
    expect(inferLocaleFromPath("/portal/", "evminovsboard.kyiv.ua")).toBe("uk");

    const resendBodies: Array<{ to: string[]; subject: string; html: string }> = [];
    const fetchSpy = vi.spyOn(globalThis, "fetch").mockImplementation(async (input, init) => {
      if (String(input) === "https://api.resend.com/emails" && init?.body) {
        resendBodies.push(JSON.parse(String(init.body)));
      }
      return new Response(JSON.stringify({ id: "re_mock" }), { status: 200 });
    });

    const ukUserDb = {
      prepare(sql: string) {
        return {
          bind() {
            return {
              async first() {
                if (sql.includes("COUNT(*) as cnt")) return { cnt: 0 };
                if (sql.includes("SELECT locale FROM users")) return { locale: "uk" };
                return null;
              },
              async all() {
                return { results: [] };
              },
              async run() {
                return { success: true };
              },
            };
          },
        };
      },
    } as unknown as D1Database;

    const ukOrderRes = await submitOrderPost({
      request: new Request("https://evminov.shop/api/submit-order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Origin: "https://evminov.shop",
        },
        body: JSON.stringify({
          mode: "order_reservation",
          name: "Олена Коваль",
          email: "olena@example.eu",
          product: "3-piece-travel-board",
          productName: "3-Piece Folding Evminov Board (Standard 26 cm / up to 100 kg)",
          totalUsd: 240,
          lang: "en",
          dwellMs: 3200,
        }),
      }),
      env: { DB: ukUserDb, RESEND_API_KEY_EU: "re_test_eu" },
    } as unknown as Parameters<typeof submitOrderPost>[0]);

    expect(ukOrderRes.status).toBe(200);
    const customerMail = resendBodies.find((m) => m.to.includes("olena@example.eu"));
    expect(customerMail).toBeDefined();
    expect(customerMail?.subject).toContain("Замовлення Evminov прийнято");
    expect(customerMail?.html).toContain("Вітаємо Олена Коваль");
    expect(customerMail?.html).toContain("https://evminov.shop/uk/portal/");
    expect(customerMail?.html).not.toContain("Hello Олена");

    fetchSpy.mockRestore();
  });

  it("builds localized merchant feeds for de/pl/uk with regional links and prices", () => {
    for (const loc of ["de", "pl", "uk"] as const) {
      const xml = buildMerchantFeedXml(loc);
      expect(xml).toContain('<?xml version="1.0" encoding="UTF-8"?>');
      expect(xml).toContain("<g:price>");
      expect(xml).toContain(`/${loc}/products/`);
      expect(xml).toContain("<g:title>");
      expect(xml).toContain("</g:title>");
    }
  });

  it("strips X-Frame-Options and adds frame-ancestors * on embed routes only", () => {
    const embedHeaders = new Headers({
      "X-Frame-Options": "DENY",
      "Content-Security-Policy": "default-src 'self'; frame-ancestors 'none';",
    });
    applyEmbedFrameHeaders(embedHeaders, "/embed/calculator/");
    expect(embedHeaders.get("X-Frame-Options")).toBeNull();
    expect(embedHeaders.get("Content-Security-Policy")).toContain("frame-ancestors *");

    const normalHeaders = new Headers({
      "X-Frame-Options": "DENY",
      "Content-Security-Policy": "default-src 'self'; frame-ancestors 'none';",
    });
    applyEmbedFrameHeaders(normalHeaders, "/calculator/");
    expect(normalHeaders.get("X-Frame-Options")).toBe("DENY");
  });

  it("validates partner promo codes and owner referral codes", async () => {
    const ev5 = await evaluatePromoCode("evminov5");
    expect(ev5.valid).toBe(true);
    expect(ev5.discountPct).toBe(5);

    const partner10 = await evaluatePromoCode("PARTNER10");
    expect(partner10.valid).toBe(true);
    expect(partner10.discountPct).toBe(10);

    const clinic10 = await evaluatePromoCode("CLINIC10");
    expect(clinic10.valid).toBe(true);
    expect(clinic10.discountPct).toBe(10);

    const ptCode = await evaluatePromoCode("ev-pt-la01");
    expect(ptCode.valid).toBe(true);
    expect(ptCode.discountPct).toBe(5);
    expect(ptCode.code).toBe("EV-PT-LA01");

    const crCode = await evaluatePromoCode("EV-CR-GYM1");
    expect(crCode.valid).toBe(true);
    expect(crCode.discountPct).toBe(5);

    const ref = await evaluatePromoCode("ev-ref-ab12cd");
    expect(ref.valid).toBe(true);
    expect(ref.discountPct).toBe(5);
    expect(ref.code).toBe("EV-REF-AB12CD");
    expect(ref.label.toLowerCase()).toContain("referral");

    const invalid = await evaluatePromoCode("INVALID99");
    expect(invalid.valid).toBe(false);
    expect(invalid.discountPct).toBe(0);
  });

  it("renders 8-language post-delivery onboarding and review-request emails", () => {
    const locales: EmailLocale[] = ["en", "es", "fr", "de", "pl", "nl", "uk", "ru"];
    const cfg = {
      isCanada: false,
      isEurope: true,
      isUkraine: false,
      brandHeader: "Evminov Spine Systems EU",
      supportEmail: "support@evminov.shop",
    };
    for (const loc of locales) {
      const onboarding = getDeliveredOnboardingHtml(loc, cfg, `https://evminov.shop/${loc}/portal/`);
      expect(onboarding).toContain("8°–12°");
      const copy = getReviewRequestEmailCopy(loc, cfg);
      expect(copy.subject("EV-12345678")).toContain("EV-12345678");
      const reviewHtml = buildReviewRequestHtml({
        lang: loc,
        cfg,
        customerName: "Olena",
        orderRef: "EV-12345678",
        productName: "3-Piece Folding Evminov Board",
        referralCode: "EV-REF-USER01",
        portalUrl: `https://evminov.shop/${loc}/portal/`,
        orderShareUrl: `https://evminov.shop/${loc}/order/?ref=EV-REF-USER01`,
      });
      expect(reviewHtml).toContain("EV-REF-USER01");
      expect(reviewHtml).toContain(`lang="${loc}"`);
      expect(reviewHtml).toContain("maps.google.com");
      const abCopy = getAbandonedCheckoutEmailCopy(loc, cfg);
      expect(abCopy.subject("EV-12345678")).toContain("EV-12345678");
      const abHtml = buildAbandonedCheckoutHtml({
        lang: loc,
        cfg,
        customerName: "Olena",
        orderRef: "EV-12345678",
        productName: "3-Piece Folding Evminov Board",
        resumeOrderUrl: `https://evminov.shop/${loc}/order/?product=3-piece-travel-board`,
      });
      expect(abHtml).toContain("EV-12345678");
      expect(abHtml).toContain(`lang="${loc}"`);
      expect(abHtml).not.toMatch(/Klarna|Affirm|Stripe/i);
    }
  });

  it("authorizes followups via CRON_SECRET, sends localized review email, and rejects unauthenticated callers", async () => {
    const dbEvents: Array<{ sql: string; args: unknown[] }> = [];
    const mockDb = {
      prepare(sql: string) {
        return {
          bind(...args: unknown[]) {
            return {
              async first() {
                if (sql.includes("FROM orders")) {
                  return {
                    id: "ord_1",
                    order_ref: "EV-88881111",
                    user_id: "usr_abc123",
                    customer_name: "Іван Петренко",
                    customer_email: "ivan@example.ua",
                    product_name: "Профілактор Євмінова 3-секційний",
                    status: "delivered",
                    locale: "uk",
                    updated_at: "2026-10-01T10:00:00.000Z",
                  };
                }
                if (sql.includes("SELECT locale FROM users")) return { locale: "uk" };
                return null;
              },
              async all() {
                return { results: [] };
              },
              async run() {
                dbEvents.push({ sql, args });
                return { success: true };
              },
            };
          },
        };
      },
    } as unknown as D1Database;

    const unauthRes = await followupsPost({
      request: new Request("https://evminovusa.com/api/admin/followups", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId: "ord_1" }),
      }),
      env: { DB: mockDb, CRON_SECRET: "secret-cron-token" },
    } as unknown as Parameters<typeof followupsPost>[0]);
    expect(unauthRes.status).toBe(403);

    const sentEmails: Array<{ to: string[]; subject: string; html: string }> = [];
    const fetchSpy = vi.spyOn(globalThis, "fetch").mockImplementation(async (input, init) => {
      if (String(input) === "https://api.resend.com/emails" && init?.body) {
        sentEmails.push(JSON.parse(String(init.body)));
      }
      return new Response(JSON.stringify({ id: "re_followup_1" }), { status: 200 });
    });

    const cronRes = await followupsPost({
      request: new Request("https://evminovsboard.kyiv.ua/api/admin/followups", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer secret-cron-token",
        },
        body: JSON.stringify({ orderId: "ord_1" }),
      }),
      env: {
        DB: mockDb,
        CRON_SECRET: "secret-cron-token",
        RESEND_API_KEY: "re_test_ua",
      },
    } as unknown as Parameters<typeof followupsPost>[0]);

    expect(cronRes.status).toBe(200);
    const json = (await cronRes.json()) as { ok: boolean; sentCount: number };
    expect(json.ok).toBe(true);
    expect(json.sentCount).toBe(1);
    expect(sentEmails[0]?.to).toEqual(["ivan@example.ua"]);
    expect(sentEmails[0]?.subject).toContain("EV-88881111");
    expect(sentEmails[0]?.html).toContain("EV-REF-USRABC");
    expect(
      dbEvents.some(
        (e) =>
          e.sql.includes("INSERT INTO order_events") &&
          e.args.includes("review_request_sent")
      )
    ).toBe(true);

    fetchSpy.mockRestore();
  });

  it("dispatches localized abandoned checkout recovery emails and deduplicates already_sent orders", async () => {
    const dbEvents: Array<{ sql: string; args: unknown[] }> = [];
    let alreadySent = false;
    const mockDb = {
      prepare(sql: string) {
        return {
          bind(...args: unknown[]) {
            return {
              async first() {
                if (sql.includes("FROM orders")) {
                  return {
                    id: "ord_pending_1",
                    order_ref: "EV-77771111",
                    user_id: null,
                    customer_name: "Sarah Cohen",
                    customer_email: "sarah@example.com",
                    product_slug: "3-piece-travel-board",
                    product_name: "3-Piece Folding Evminov Board",
                    status: "new",
                    locale: "en",
                    updated_at: "2026-12-01T10:00:00.000Z",
                  };
                }
                if (sql.includes("FROM order_events")) {
                  return alreadySent ? { id: "evt_existing" } : null;
                }
                return null;
              },
              async all() {
                return {
                  results: [
                    {
                      id: "ord_pending_1",
                      order_ref: "EV-77771111",
                      user_id: null,
                      customer_name: "Sarah Cohen",
                      customer_email: "sarah@example.com",
                      product_slug: "3-piece-travel-board",
                      product_name: "3-Piece Folding Evminov Board",
                      status: "new",
                      locale: "en",
                      updated_at: "2026-12-01T10:00:00.000Z",
                    },
                  ],
                };
              },
              async run() {
                dbEvents.push({ sql, args });
                return { success: true };
              },
            };
          },
        };
      },
    } as unknown as D1Database;

    const sentEmails: Array<{ to: string[]; subject: string; html: string }> = [];
    const fetchSpy = vi.spyOn(globalThis, "fetch").mockImplementation(async (input, init) => {
      if (String(input) === "https://api.resend.com/emails" && init?.body) {
        sentEmails.push(JSON.parse(String(init.body)));
      }
      return new Response(JSON.stringify({ id: "re_recovery_1" }), { status: 200 });
    });

    const batchRes = await followupsPost({
      request: new Request("https://evminovusa.com/api/admin/followups", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer secret-cron-token",
        },
        body: JSON.stringify({ batch: true, followupType: "abandoned_checkout" }),
      }),
      env: {
        DB: mockDb,
        CRON_SECRET: "secret-cron-token",
        RESEND_API_KEY: "re_test_us",
      },
    } as unknown as Parameters<typeof followupsPost>[0]);

    expect(batchRes.status).toBe(200);
    const batchJson = (await batchRes.json()) as { ok: boolean; sentCount: number };
    expect(batchJson.ok).toBe(true);
    expect(batchJson.sentCount).toBe(1);
    expect(sentEmails[0]?.to).toEqual(["sarah@example.com"]);
    expect(sentEmails[0]?.subject).toContain("EV-77771111");
    expect(sentEmails[0]?.html).toContain("4-Piece Ladder Stand");
    expect(dbEvents.some((e) => e.args.includes("abandoned_recovery_sent"))).toBe(true);

    // Second run on same orderId skips due to deduplication
    alreadySent = true;
    const dedupRes = await followupsPost({
      request: new Request("https://evminovusa.com/api/admin/followups", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer secret-cron-token",
        },
        body: JSON.stringify({ orderId: "ord_pending_1", followupType: "abandoned_checkout" }),
      }),
      env: {
        DB: mockDb,
        CRON_SECRET: "secret-cron-token",
        RESEND_API_KEY: "re_test_us",
      },
    } as unknown as Parameters<typeof followupsPost>[0]);
    const dedupJson = (await dedupRes.json()) as {
      ok: boolean;
      sentCount: number;
      skippedCount: number;
      results: Array<{ status: string }>;
    };
    expect(dedupJson.sentCount).toBe(0);
    expect(dedupJson.skippedCount).toBe(1);
    expect(dedupJson.results[0]?.status).toBe("already_sent");

    fetchSpy.mockRestore();
  });

  it("quotes exact regional prices for the 2 new accessories across all 4 origins via ACP POST /api/acp/checkout_sessions", async () => {
    const { onRequestPost: acpPost } = await import("../../functions/api/acp/checkout_sessions");

    const cases = [
      { origin: "https://evminovusa.com", currency: "usd", expectedTotalCents: 11500 },
      { origin: "https://evminovcanada.com", currency: "cad", expectedTotalCents: 16500 },
      { origin: "https://evminov.shop", currency: "eur", expectedTotalCents: 5700 },
      { origin: "https://evminovsboard.kyiv.ua", currency: "uah", expectedTotalCents: 300000 },
    ] as const;

    for (const c of cases) {
      const res = await acpPost({
        request: new Request(`${c.origin}/api/acp/checkout_sessions`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            items: [
              { id: "rubber-tips-legs", quantity: 1 },
              { id: "carry-case-ladder-stand", quantity: 1 },
            ],
          }),
        }),
      } as Parameters<typeof acpPost>[0]);
      expect(res.status).toBe(201);
      const data = (await res.json()) as {
        currency: string;
        totals: { subtotal_cents: number };
        line_items: Array<{ id: string; unit_amount_cents: number }>;
      };
      expect(data.currency).toBe(c.currency);
      expect(data.totals.subtotal_cents).toBe(c.expectedTotalCents);
      expect(data.line_items.map((l) => l.id)).toEqual([
        "rubber-tips-legs",
        "carry-case-ladder-stand",
      ]);
    }
  });
});
