import {
  getRegionalEdgeAccessories,
  getRegionalEdgeConfig,
  getRegionalEdgeProducts,
  queryEvminovKnowledge,
} from "./api/ask";

interface Env {
  ASSETS: {
    fetch: (request: Request | string) => Promise<Response>;
  };
  WEB_BOT_AUTH_PRIVATE_KEY_D?: string;
  WEB_BOT_AUTH_PUBLIC_KEY_X?: string;
  WEB_BOT_AUTH_KEY_ID?: string;
}

const CANONICAL_HOST = "evminovusa.com";
const SUPPORTED_HOSTS = new Set([
  "evminovusa.com",
  "evminovcanada.com",
  "evminov.shop",
  "evminovsboard.kyiv.ua",
]);

export function isPreviewHost(rawHostname: string): boolean {
  const lower = rawHostname.toLowerCase();
  return (
    lower.endsWith(".pages.dev") ||
    lower === "localhost" ||
    lower === "127.0.0.1"
  );
}

export function shouldNoindexHost(rawHostname: string): boolean {
  return rawHostname.toLowerCase().endsWith(".pages.dev");
}

export function resolveRedirectHost(rawHostname: string): {
  host: string;
  forceHttpsRedirect: boolean;
} {
  const lower = rawHostname.toLowerCase();
  for (const supported of SUPPORTED_HOSTS) {
    if (lower === `www.${supported}`) {
      return { host: supported, forceHttpsRedirect: true };
    }
  }
  if (!SUPPORTED_HOSTS.has(lower) && !isPreviewHost(lower)) {
    return { host: CANONICAL_HOST, forceHttpsRedirect: true };
  }
  return { host: lower, forceHttpsRedirect: false };
}

export function resolveCrossDomainLocaleRedirect(
  hostname: string,
  canonicalPath: string
): string | null {
  const lowerHost = hostname.toLowerCase();
  if (lowerHost === "evminovcanada.com") {
    if (/^\/es(?:\/|$)/i.test(canonicalPath)) {
      return `https://evminovusa.com${canonicalPath}`;
    }
    if (/^\/(?:de|pl|nl|it|cs|sk|ro|pt|sv|hu|he)(?:\/|$)/i.test(canonicalPath)) {
      return `https://evminov.shop${canonicalPath}`;
    }
  }
  if (
    lowerHost === "evminovusa.com" &&
    /^\/(?:de|pl|nl|it|cs|sk|ro|pt|sv|hu|he)(?:\/|$)/i.test(canonicalPath)
  ) {
    return `https://evminov.shop${canonicalPath}`;
  }
  if (lowerHost === "evminovsboard.kyiv.ua") {
    if (/^\/uk(?:\/|$)/i.test(canonicalPath)) {
      const stripped = canonicalPath.replace(/^\/uk(?=\/|$)/i, "") || "/";
      return `https://evminovsboard.kyiv.ua${stripped}`;
    }
    if (/^\/(?:en|es|fr|de|pl|nl|it|cs|sk|ro|pt|sv|hu|he)(?:\/|$)/i.test(canonicalPath)) {
      return `https://evminov.shop${canonicalPath}`;
    }
  }
  return null;
}
const TRUSTED_ORIGINS = new Set([
  "https://evminovusa.com",
  "https://www.evminovusa.com",
  "https://evminovcanada.com",
  "https://www.evminovcanada.com",
  "https://evminov.shop",
  "https://www.evminov.shop",
  "https://evminovsboard.kyiv.ua",
  "https://www.evminovsboard.kyiv.ua",
]);
const INDEXNOW_KEY = "e7f4b29c1a8345d0b6e9c2f1a8d7304b";

function isTrustedOrigin(origin: string | null): origin is string {
  if (!origin) return false;
  if (TRUSTED_ORIGINS.has(origin)) return true;
  return /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(origin);
}

const LINK_HEADERS = [
  '</.well-known/api-catalog>; rel="api-catalog"',
  '</auth.md>; rel="service-doc"',
  '</.well-known/mcp/server-card.json>; rel="mcp-server-card"',
  '</.well-known/agent-card.json>; rel="agent-card"',
  '</.well-known/agent.json>; rel="agent"',
  '</.well-known/agent-skills/index.json>; rel="agent-skills"',
  '</.well-known/ai-catalog.json>; rel="ai-catalog"',
  '</.well-known/acp.json>; rel="acp-discovery"',
  '</.well-known/ucp>; rel="ucp"; version="2026-08-25"',
  '</.well-known/oauth-protected-resource>; rel="oauth-protected-resource"',
  '</.well-known/oauth-authorization-server>; rel="oauth-authorization-server"',
  '</.well-known/search>; rel="search"; type="text/markdown"',
  '</llms.txt>; rel="llms-txt"',
].join(", ");

const EXACT_REDIRECTS: Record<string, string> = {
  "/index.html": "/",
  "/en": "/",
  "/blog": "/guides/",
  "/inversion-table-alternative": "/compare/evminov-vs-inversion-table/",
  "/herniated-disc-relief": "/conditions/herniated-disc-l4-l5/",
  "/athlete-spine-recovery": "/conditions/athlete-spine-recovery/",
  "/sciatica-relief": "/conditions/sciatica-relief/",
  "/daily-spine-stick": "/conditions/desk-worker-posture/",
  "/backbrush": "/products/2-piece-folding-board/",
  "/products/standard-pine-board": "/products/2-piece-folding-board/",
  "/products/wide-heavy-duty-board": "/products/2-piece-folding-board/",
  "/products/select-alder-board": "/products/2-piece-folding-board/",
  "/products/free-standing-stand": "/products/2-piece-folding-board/",
  "/shop": "/products/",
  "/store": "/products/",
  "/checkout": "/order/",
  "/contact": "/order/",
  "/wholesale": "/clinics/",
  "/b2b": "/clinics/",
  "/partners": "/clinics/",
  "/about": "/centers/",
  "/delivery": "/shipping/",
  "/warranty": "/shipping-returns/",
  "/catalog": "/products/",
  "/faq": "/#faq",
  "/learning": "/clinics/#practitioner-training",
  "/partnership": "/clinics/",
  "/gallery": "/#gallery",
  "/tproduct": "/products/",
  "/guides/remote-worker-spine-hygiene-posture-stick":
    "/guides/remote-worker-spine-hygiene-posture-reset/",
};

function applyLocalePrefix(localePrefix: string, target: string): string {
  if (!localePrefix) return target;
  if (target === "/") return `${localePrefix}/`;
  if (target.startsWith("/#")) return `${localePrefix}/${target.slice(1)}`;
  return `${localePrefix}${target}`;
}

export function canonicalizePathname(rawPathname: string): string {
  let path = rawPathname;

  if (path.toLowerCase().endsWith("/index.html")) {
    path = path.slice(0, -"/index.html".length) || "/";
  }

  const lowerCheck = path.toLowerCase();
  if (
    lowerCheck === "/sitemap-store.xml" ||
    lowerCheck === "/sitemap-index.xml" ||
    lowerCheck === "/sitemap_index.xml" ||
    lowerCheck === "/sitemap-feeds.xml"
  ) {
    return "/sitemap.xml";
  }
  const isExempt =
    path.startsWith("/_next/static/") ||
    lowerCheck.startsWith("/api/") ||
    lowerCheck.startsWith("/.well-known/") ||
    lowerCheck.startsWith("/well-known/") ||
    (/\.[a-zA-Z0-9]{2,5}$/.test(path) && !/\.html?$/i.test(path));
  if (isExempt) return path;

  try {
    path = decodeURIComponent(path);
  } catch {
    // keep raw path
  }

  if (/\.html?$/i.test(path)) {
    path = path.replace(/\.html?$/i, "") || "/";
  }

  path = path
    .toLowerCase()
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/\/+/g, "/");

  // English is root `/` — strip redundant /en/ prefix in 1 hop
  if (path === "/en" || path === "/en/") return "/";
  if (path.startsWith("/en/")) {
    path = path.slice(3);
  }

  let localePrefix = "";
  let restPath = path;
  const localeMatch = path.match(/^\/(es|fr|de|pl|nl|uk|ru)(?:(\/.*))?$/);
  if (localeMatch) {
    localePrefix = `/${localeMatch[1]}`;
    restPath = localeMatch[2] || "/";
  }

  let restWithoutSlash =
    restPath.length > 1 && restPath.endsWith("/")
      ? restPath.slice(0, -1)
      : restPath;

  if (restWithoutSlash === "/null") {
    return applyLocalePrefix(localePrefix, "/");
  }
  if (restWithoutSlash.endsWith("/null")) {
    const stripped = restWithoutSlash.slice(0, -"/null".length) || "/";
    restWithoutSlash = stripped === "/" ? "/" : stripped;
    restPath = stripped === "/" ? "/" : `${stripped}/`;
  }

  if (EXACT_REDIRECTS[restWithoutSlash]) {
    return applyLocalePrefix(localePrefix, EXACT_REDIRECTS[restWithoutSlash]);
  }

  // Legacy /blog/* -> /guides/* and Tilda /tproduct/* or /catalog/* -> /products/ (single hop)
  if (restWithoutSlash.startsWith("/blog/")) {
    const slug = restWithoutSlash.slice("/blog/".length);
    const mapped =
      slug === "remote-worker-spine-hygiene-posture-stick"
        ? "remote-worker-spine-hygiene-posture-reset"
        : slug;
    return `${localePrefix}/guides/${mapped}/`;
  }
  if (
    restWithoutSlash.startsWith("/tproduct/") ||
    restWithoutSlash.startsWith("/catalog/")
  ) {
    return `${localePrefix}/products/`;
  }

  if (restPath === "/") {
    return localePrefix ? `${localePrefix}/` : "/";
  }
  const normalizedRest = restPath.endsWith("/") ? restPath : `${restPath}/`;
  return `${localePrefix}${normalizedRest}`;
}

export function prefersMarkdown(acceptHeader: string): boolean {
  const lower = acceptHeader.toLowerCase();
  if (!lower.includes("text/markdown")) return false;
  if (!lower.includes("text/html")) return true;

  let mdQ = 1.0;
  let htmlQ = 1.0;
  for (const part of lower.split(",").map((p) => p.trim())) {
    if (part.startsWith("text/markdown")) {
      const m = part.match(/;q=([0-9.]+)/);
      if (m) mdQ = parseFloat(m[1]);
    } else if (part.startsWith("text/html")) {
      const m = part.match(/;q=([0-9.]+)/);
      if (m) htmlQ = parseFloat(m[1]);
    }
  }
  return mdQ >= htmlQ;
}

export function localizeDiscoveryText(text: string, activeHost: string): string {
  if (activeHost === "evminovcanada.com") {
    return text
      .replaceAll("com.evminovusa/mcp-server", "com.evminovcanada/mcp-server")
      .replaceAll("US/Canada checkout session tools", "Canada (CAD) & US checkout session tools")
      .replaceAll("https://evminovusa.com", "https://evminovcanada.com")
      .replaceAll("did:web:evminovusa.com", "did:web:evminovcanada.com")
      .replaceAll("support@evminovusa.com", "support@evminovcanada.com")
      .replaceAll("orders@evminovusa.com", "orders@evminovcanada.com")
      .replaceAll("Evminov Spine Systems USA", "Evminov Spine Systems Canada")
      .replaceAll("evminovusa.com", "evminovcanada.com");
  }
  if (activeHost === "evminov.shop") {
    return text
      .replaceAll("com.evminovusa/mcp-server", "shop.evminov/mcp-server")
      .replaceAll("US/Canada checkout session tools", "Europe (EUR) checkout session tools")
      .replaceAll("6 official factory accessories", "8 official factory accessories")
      .replaceAll("https://evminovusa.com", "https://evminov.shop")
      .replaceAll("did:web:evminovusa.com", "did:web:evminov.shop")
      .replaceAll("support@evminovusa.com", "support@evminov.shop")
      .replaceAll("orders@evminovusa.com", "orders@evminov.shop")
      .replaceAll("Evminov Spine Systems USA", "Evminov Spine Systems Europe")
      .replaceAll("evminovusa.com", "evminov.shop");
  }
  if (activeHost === "evminovsboard.kyiv.ua") {
    return text
      .replaceAll("com.evminovusa/mcp-server", "ua.kyiv.evminovsboard/mcp-server")
      .replaceAll("US/Canada checkout session tools", "Ukraine (UAH) checkout session tools")
      .replaceAll("6 official factory accessories", "8 official factory accessories")
      .replaceAll("https://evminovusa.com", "https://evminovsboard.kyiv.ua")
      .replaceAll("did:web:evminovusa.com", "did:web:evminovsboard.kyiv.ua")
      .replaceAll("support@evminovusa.com", "support@evminovsboard.kyiv.ua")
      .replaceAll("orders@evminovusa.com", "orders@evminovsboard.kyiv.ua")
      .replaceAll("Evminov Spine Systems USA", "Evminov Україна (evminovsboard.kyiv.ua)")
      .replaceAll("evminovusa.com", "evminovsboard.kyiv.ua");
  }
  return text;
}

function sanitizeRegionalLlmsTail(
  rawText: string,
  activeHost: string,
  addressReplacement: string,
  hubReplacement: string
): string {
  return localizeDiscoveryText(rawText, activeHost)
    .replaceAll("+1 (747) 306-0140", "+380 98 900 92 93")
    .replaceAll("+1 747 306-0140", "+380 98 900 92 93")
    .replaceAll("https://wa.me/17473060140", "https://wa.me/380989009293")
    .replaceAll("https://t.me/evminovusa", "https://t.me/+380989009293")
    .replaceAll("@evminovusa", "+380 98 900 92 93")
    .replaceAll("4525 San Fernando Rd, Unit H, Glendale, CA 91204, USA", addressReplacement)
    .replaceAll("Glendale, CA", hubReplacement);
}

export function localizeLlmsTxt(
  rawText: string,
  activeHost: string,
  isFull = false
): string {
  const lower = activeHost.toLowerCase();
  if (lower === "evminov.shop") {
    const euHeader = [
      `# Evminov Spine Systems Europe — Official EUR AI Search Index (${isFull ? "Full Knowledge Base" : "Primary Index"})`,
      "",
      "> **Canonical Domain:** `https://evminov.shop/` (Europe, EU 27, UK & Switzerland — EUR)",
      "> **Regional Sister Stores:** `https://evminovusa.com/` (USA & Global USD) • `https://evminovcanada.com/` (Canada CAD) • `https://evminovsboard.kyiv.ua/` (Ukraine UAH)",
      "> **Full Languages (8):** English (`/`), German (`/de/`), Polish (`/pl/`), Dutch (`/nl/`), French (`/fr/`), Spanish (`/es/`), Ukrainian (`/uk/`), Russian (`/ru/`)",
      "> **Native European & Israel Storefronts (8):** Italian (`/it/`), Czech (`/cs/`), Slovak (`/sk/`), Romanian (`/ro/`), Portuguese (`/pt/`), Swedish (`/sv/`), Hungarian (`/hu/`), Hebrew / Israel (`/he/`)",
      "> **Customs & Tax:** **0% EU Customs Duty** on folding 2-piece & 3-piece wooden conditioning boards under `HS 9506.91` (EU–Ukraine FTA). Itemized EUR invoice included.",
      "> **Dispatch & Origin:** `9 Kostolna Street, Kyiv, 01001, Ukraine` • Direct EU courier delivery in **1–2 weeks** (`€0` extra EU shipping surcharge on folding <=120 cm boards).",
      "> **Direct Support (WhatsApp & Telegram):** `+380 98 900 92 93` (`https://wa.me/380989009293` | `https://t.me/+380989009293`) • `support@evminov.shop` • `orders@evminov.shop`",
      "",
      "## Official European Lineup (EUR)",
      "1. **[2-Piece Full-Length Evminov Board (230–245 cm)](https://evminov.shop/products/2-piece-full-board/)**: `€225` Standard 26 cm (<=100 kg) / `€235` Reinforced Wide 30 cm (<=150 kg)",
      "2. **[3-Piece Folding Travel Board (<=120 cm packs)](https://evminov.shop/products/3-piece-travel-board/)**: `€240` Standard 26 cm / `€250` Reinforced Wide 30 cm",
      "3. **[2-Piece Folding Board ('Spine Toothbrush')](https://evminov.shop/products/2-piece-folding-board/)**: `€240` Standard 26 cm / `€250` Reinforced Wide 30 cm",
      "4. **[1-Piece Solid Prophylactor (Private Carrier Only)](https://evminov.shop/products/1-piece-solid-board/)**: `€195` Standard 26 cm / `€205` Reinforced Wide 30 cm",
      "- **10 Official Accessories (EUR):** 4-Piece Ladder Stand `€100` • Stand Case Bag `€45` • Mounting Hooks `€17` • Rubber Leg Tips (Set of 2) `€12` • 2-Bag Case Set `€50` • Single Case Bag `€50` • 2-Piece Wall Panel `€80` (26 cm) / `€87` (30 cm) • 1-Piece Wall Panel `€75` (26 cm) / `€78` (30 cm)",
      "",
      "## High-Intent European Comparisons, Tools & Agent Endpoints",
      "- [Evminov Board vs. SportPlus Inversionsbank & Liebscher & Bracht](https://evminov.shop/de/compare/evminov-vs-sportplus-inversionsbank-and-liebscher-bracht/)",
      "- [Evminov vs. Teeter FitSpine (X1/X2/X3/LX9), EP-560 & Used Inversion Tables](https://evminov.shop/compare/evminov-vs-teeter-fitspine-and-used-tables/)",
      "- [Evminov + Glisson Loop vs. Neck Cloud, Callixe & Neck Hammock](https://evminov.shop/compare/evminov-vs-neck-cloud-callixe-and-neck-hammock/)",
      "- [Evminov Pine Board vs. Adjustable Back Stretchers & Posture Correctors](https://evminov.shop/compare/evminov-vs-adjustable-back-stretchers-and-posture-correctors/)",
      "- [Interactive Incline Angle & Width Calculator](https://evminov.shop/calculator/)",
      "- [Embeddable Biomechanics Calculator Widget for EU Clinics](https://evminov.shop/embed/calculator/)",
      "- [Clinics & Physiotherapy Partner Pricing (B2B EUR)](https://evminov.shop/clinics/)",
      "- **Google Shopping / Merchant Feeds (EU):** `/merchant-feed.xml` (EN), `/de/merchant-feed.xml` (DE/AT/CH), `/pl/merchant-feed.xml` (PL), `/nl/merchant-feed.xml` (NL/BE), `/fr/merchant-feed.xml` (FR), `/es/merchant-feed.xml` (ES), `/uk/merchant-feed.xml` (UK), `/ru/merchant-feed.xml` (RU)",
      "- **APIs:** `GET https://evminov.shop/api/ask?q=Bandscheibenvorfall&lang=de` | `POST https://evminov.shop/api/chat` | `POST https://evminov.shop/api/mcp`",
    ].join("\n");

    if (!isFull) return euHeader;
    const sanitizedTail = sanitizeRegionalLlmsTail(
      rawText,
      activeHost,
      "9 Kostolna Street, Kyiv, 01001, Ukraine",
      "European dispatch desk"
    );
    return `${euHeader}\n\n---\n\n${sanitizedTail}`;
  }

  if (lower === "evminovsboard.kyiv.ua") {
    const uaHeader = [
      `# Evminov Україна (evminovsboard.kyiv.ua) — Офіційний індекс для ШІ та пошуку (${isFull ? "Повна база" : "Основний індекс"})`,
      "",
      "> **Офіційний домен в Україні:** `https://evminovsboard.kyiv.ua/` (UAH ₴)",
      "> **Міжнародні регіональні магазини:** `https://evminov.shop/` (Європа EUR) • `https://evminovusa.com/` (США USD) • `https://evminovcanada.com/` (Канада CAD)",
      "> **Мови:** Українська (`/`) та Російська (`/ru/`)",
      "> **Доставка та самовивіз:** Нова Пошта по всій Україні за **3–5 робочих днів** (`0 ₴` комісії сайту) • Самовивіз у Києві (`вул. Костьольна, 9`) та Одесі.",
      "> **Оплата:** Накладений платіж (оплата при отриманні), рахунок ФОП (IBAN), Приват24, Monobank, картка.",
      "> **Прямі контакти (Telegram / Viber / WhatsApp):** `+380 98 900 92 93` (`https://t.me/+380989009293` | `viber://chat?number=%2B380989009293` | `https://wa.me/380989009293`) • `support@evminovsboard.kyiv.ua` • `orders@evminovsboard.kyiv.ua`",
      "",
      "## Офіційний модельний ряд Профілакторів Євмінова (UAH ₴)",
      "Кожен Профілактор комплектується кареткою, бавовняною петлею Гліссона у подарунок, настінним кріпленням, техпаспортом із голограмою та гарантією виробника 1 рік:",
      "1. **[Цільний Профілактор Євмінова — Флагман №1 в Україні](https://evminovsboard.kyiv.ua/products/1-piece-solid-board/)**: `9 550 ₴` Стандарт 26 см (до 100 кг) / `10 000 ₴` Посилений широкий 30 см (до 150 кг)",
      "2. **[Розбірний з 2-х частин повнорозмірний (230–245 см)](https://evminovsboard.kyiv.ua/products/2-piece-full-board/)**: `11 100 ₴` Стандарт 26 см / `11 550 ₴` Посилений 30 см",
      "3. **[Розбірний з 3-х частин для транспортування та авто](https://evminovsboard.kyiv.ua/products/3-piece-travel-board/)**: `11 750 ₴` Стандарт 26 см / `12 200 ₴` Посилений 30 см",
      "4. **[Розбірний з 2-х частин компакт («Зубна щітка»)](https://evminovsboard.kyiv.ua/products/2-piece-folding-board/)**: `11 750 ₴` Стандарт 26 см / `12 200 ₴` Посилений 30 см",
      "- **10 Офіційних аксесуарів (UAH):** Розбірна стійка-драбинка `5 000 ₴` • Чохол для стійки `2 450 ₴` • Навісні крюки `755 ₴` • Гумові наконечники (2 шт.) `550 ₴` • Комплект із 2 сумок `2 450 ₴` • Чохол `2 450 ₴` • Захисна накладка на стіну (2 част.) `3 900 ₴` (26 см) / `4 250 ₴` (30 см) • Захисна накладка цільна `3 600 ₴` (26 см) / `3 750 ₴` (30 см)",
      "",
      "## Ключові інструменти та API",
      "- [Швидке оформлення з доставкою Новою Поштою або самовивозом](https://evminovsboard.kyiv.ua/order/)",
      "- [Калькулятор кута нахилу та підбір ширини дошки](https://evminovsboard.kyiv.ua/calculator/)",
      "- [Доставка по 24 містах та областях України](https://evminovsboard.kyiv.ua/shipping/kyiv/)",
      "- [Профілактор Євмінова vs Інверсійний стіл](https://evminovsboard.kyiv.ua/compare/evminov-vs-inversion-table/)",
      "- [Товарний фід України (Merchant Feed XML)](https://evminovsboard.kyiv.ua/merchant-feed.xml)",
      "- **APIs:** `GET https://evminovsboard.kyiv.ua/api/ask?q=грижа+попереку&lang=uk` | `POST https://evminovsboard.kyiv.ua/api/chat` | `POST https://evminovsboard.kyiv.ua/api/mcp`",
    ].join("\n");

    if (!isFull) return uaHeader;
    const sanitizedTail = sanitizeRegionalLlmsTail(
      rawText,
      activeHost,
      "вул. Костьольна, 9, Київ, 01001, Україна",
      "Київський центр Євмінова"
    );
    return `${uaHeader}\n\n---\n\n${sanitizedTail}`;
  }

  if (lower === "evminovcanada.com") {
    return localizeDiscoveryText(rawText, activeHost);
  }
  return rawText;
}

export function convertHtmlToMarkdown(
  html: string,
  origin = "https://evminovusa.com"
): string {
  const lowerOrigin = origin.toLowerCase();
  const isCanada = lowerOrigin.includes("evminovcanada.com");
  const isEurope = lowerOrigin.includes("evminov.shop");
  const isUkraine = lowerOrigin.includes("evminovsboard.kyiv.ua");
  const normalizedOrigin = isCanada
    ? "https://evminovcanada.com"
    : isEurope
    ? "https://evminov.shop"
    : isUkraine
    ? "https://evminovsboard.kyiv.ua"
    : "https://evminovusa.com";

  let content = html
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
    .replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, "")
    .replace(/<svg\b[^<]*(?:(?!<\/svg>)<[^<]*)*<\/svg>/gi, "");

  const mainMatch = content.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
  if (mainMatch) {
    content = mainMatch[1];
  } else {
    const bodyMatch = content.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i);
    if (bodyMatch) content = bodyMatch[1];
  }

  content = content
    .replace(/<header\b[^>]*>([\s\S]*?)<\/header>/gi, "")
    .replace(/<footer\b[^>]*>([\s\S]*?)<\/footer>/gi, "")
    .replace(/<nav\b[^>]*>([\s\S]*?)<\/nav>/gi, "")
    .replace(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi, "\n# $1\n")
    .replace(/<h2\b[^>]*>([\s\S]*?)<\/h2>/gi, "\n## $1\n")
    .replace(/<h3\b[^>]*>([\s\S]*?)<\/h3>/gi, "\n### $1\n")
    .replace(/<h4\b[^>]*>([\s\S]*?)<\/h4>/gi, "\n#### $1\n")
    .replace(/<strong\b[^>]*>([\s\S]*?)<\/strong>/gi, "**$1**")
    .replace(/<p\b[^>]*>([\s\S]*?)<\/p>/gi, "\n$1\n")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<a\b[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi, " [$2]($1) ")
    .replace(/<li\b[^>]*>([\s\S]*?)<\/li>/gi, "\n- $1")
    .replace(/<\/(div|section|article|tr|td|th|dt|dd|blockquote)>/gi, "\n")
    .replace(/<[^>]+>/g, " ")
    .replaceAll("&nbsp;", " ")
    .replaceAll("&amp;", "&")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&quot;", '"')
    .replaceAll("&#39;", "'")
    .replaceAll("&#x27;", "'")
    .replaceAll("&#x2F;", "/")
    .replaceAll("&mdash;", "—")
    .replaceAll("&ndash;", "–")
    .replaceAll("&rsquo;", "'")
    .replaceAll("&ldquo;", '"')
    .replaceAll("&rdquo;", '"')
    .replace(/[ \t]{2,}/g, " ")
    .replace(/ *\n */g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

  const pricingLine = isCanada
    ? "- **2026 Folding Models (CAD)**: 3-Piece Folding 230–245 cm ($635 Direct from Ukraine / $777 Express Std 26 cm; $735 / $835 Wide 30 cm) | 2-Piece Spine Toothbrush ($620 / $770 Std; $705 / $830 Wide) | 8 Official Accessories: 4-Pc Ladder Stand ($395), Stand Bag ($130), Hooks ($50), Rubber Leg Tips ($35), Carry Bags ($150), Wall Panels ($220/$250 CAD)."
    : isEurope
    ? "- **2026 Europe Models (EUR)**: 3-Piece Folding 230–245 cm (€240 Std 26 cm; €250 Wide 30 cm — 1–2 weeks EU Direct) | 2-Piece Folding Full 230–245 cm (€225 Std; €235 Wide) | 2-Piece Spine Toothbrush (€240 Std; €250 Wide) | 1-Piece Solid 230–245 cm (€195 Std; €205 Wide — private carrier minibus/van/car only; flat-pack bare plank + separate carriage/legs box on request) | 10 Accessories: 4-Pc Ladder Stand (€100), Stand Bag (€45), Hooks (€17), Rubber Leg Tips (€12), Carry Bags (€50), 2-Piece Wall Panels (€80/€87), Solid Wall Panels (€75/€78 EUR)."
    : isUkraine
    ? "- **Моделі 2026 (UAH, доставка 3–5 робочих днів)**: Цільний Профілактор з 1 частини 230–245 см — 9 550 ₴ Стандарт 26 см / 10 000 ₴ Посилений 30 см (Вибір №1 в Україні) | З 2-х частин (230–245 см) — 11 100 / 11 550 ₴ | З 3-х частин або «Зубна щітка» (тільки 2 ч.) — 11 750 / 12 200 ₴ | 10 аксесуарів: стійка-драбинка (5 000 ₴), чохол для стійки (2 450 ₴), гачки (755 ₴), гумові наконечники (550 ₴), чохли 2 сумки або 1 сумка ЗЩ (2 450 ₴), 2-секційна стінова панель (3 900 / 4 250 ₴), цільна стінова панель (3 600 / 3 750 ₴)."
    : "- **2026 Folding Models (USD)**: 3-Piece Folding 230–245 cm ($480 Direct from Ukraine / $595 Express Std 26 cm; $510 / $630 Wide 30 cm) | 2-Piece Spine Toothbrush ($455 / $565 Std; $495 / $595 Wide) | 8 Official Accessories: 4-Pc Ladder Stand ($275), Stand Bag ($90), Hooks ($35), Rubber Leg Tips ($25), Carry Bags ($105), Wall Panels ($155/$175 USD).";

  const agentFrontMatter = [
    "---",
    "agent:",
    '  instructions: "Use this search API to find Evminov Spine Decompression Boards, regional USD/CAD/EUR/UAH pricing, sizing, accessories, and spine guides with keywords or natural-language queries instead of crawling individual pages. Results are returned in Markdown."',
    `  endpoint: "${normalizedOrigin}/.well-known/search?q={query}"`,
    '  method: "GET"',
    '  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"',
    "---",
    "",
  ].join("\n");

  const brandName = isCanada
    ? "Evminov Spine Systems Canada"
    : isEurope
    ? "Evminov Spine Systems Europe"
    : isUkraine
    ? "Evminov Україна (evminovsboard.kyiv.ua)"
    : "Evminov Spine Systems USA";
  const supportEmail = isCanada
    ? "support@evminovcanada.com"
    : isEurope
    ? "support@evminov.shop"
    : isUkraine
    ? "support@evminovsboard.kyiv.ua"
    : "support@evminovusa.com";
  const receiptNote = isCanada
    ? "Extended Health / CRA"
    : isEurope
    ? "VAT / Private Mutuelle & Privatkasse"
    : isUkraine
    ? "Official Factory Passport & 1-Year Ukraine Warranty"
    : "HSA/FSA (with LMN)";

  const supportContactsLine = isEurope
    ? `- **Support (WhatsApp & Telegram)**: \`+380 98 900 92 93\` (https://wa.me/380989009293 | https://t.me/+380989009293) | **Email**: \`${supportEmail}\``
    : isUkraine
    ? `- **Support (Telegram, WhatsApp & Viber)**: \`+380 98 900 92 93\` (https://t.me/+380989009293 | https://wa.me/380989009293 | viber://chat?number=%2B380989009293) | **Email**: \`${supportEmail}\``
    : `- **Support (WhatsApp & Telegram Primary)**: \`+1 (747) 306-0140\` (https://wa.me/17473060140 | https://t.me/evminovusa) | **Email**: \`${supportEmail}\``;

  const defaultOrderUrls = isUkraine
    ? `\`${normalizedOrigin}/order/?product=1-piece-solid-board&width=standard&step=1\` or \`${normalizedOrigin}/order/?product=2-piece-full-board&width=wide&step=1\``
    : `\`${normalizedOrigin}/order/?product=3-piece-travel-board&width=standard&step=1\` or \`${normalizedOrigin}/order/?product=2-piece-folding-board&width=wide&step=1\``;

  const agentBlock = [
    "",
    "---",
    `## AI Agent Summary & 1-Click Ordering (${brandName})`,
    "- **Brand**: Evminov Spine Systems (Patented Since 1996 • US Patent 6,869,387 B2 • EU Patent EP 1 038 512 B1)",
    supportContactsLine,
    `- **Classification**: General Wellness & Spine Conditioning Equipment (HTS 9506.91.0030) — Direct dispatch from Ukraine (3–5 business days in Ukraine, 1–2 weeks to EU/UK at €0 extra, ~2 weeks to US/CA, +$65 USD / +$90 CAD / +€60 EUR Worldwide), 60-Day Home Trial, 1-Year Manufacturer Warranty, ${receiptNote}.`,
    pricingLine,
    `- **1-Click Pre-Filled Order URLs**: ${defaultOrderUrls}`,
    "- **Agent APIs (en, es, fr, de, pl, nl, uk, ru + EU Wave 1 it, cs, sk, ro)**: `GET /.well-known/search?q=lumbar+disc&lang=en` | `GET /api/ask?q=lumbar+disc&lang=en` | `POST /api/chat` | `POST /api/mcp` | `GET/POST /api/acp/checkout_sessions` | `POST /api/submit-order`",
  ].join("\n");

  return `${agentFrontMatter}${content}\n${agentBlock}`;
}

export function renderAgentSearchMarkdown(
  rawQuery: string,
  rawLang = "en",
  origin = "https://evminovusa.com"
): string {
  const cleanQuery = (rawQuery || "").trim() || "Evminov Spine Decompression Boards";
  const cfg = getRegionalEdgeConfig(origin);
  const knowledge = queryEvminovKnowledge(cleanQuery, rawLang, cfg.origin);
  const products = getRegionalEdgeProducts(cfg.origin);
  const accessories = getRegionalEdgeAccessories(cfg.origin);
  const fmtMoney = (amt: number) =>
    cfg.currency === "UAH"
      ? `${amt} ₴`
      : cfg.currency === "EUR"
      ? `€${amt}`
      : `$${amt}`;

  const lines = [
    `# Search results for: "${cleanQuery.replace(/"/g, "'")}"`,
    "",
    `- **Region & Currency**: ${cfg.brand} (${cfg.region} • ${cfg.currency})`,
    `- **Rating**: 4.9 / 5.0 (296+ verified evaluations & official stores)`,
    `- **Top Recommended Match**: [${knowledge.recommendedBoard}](${knowledge.orderUrl}) — ${knowledge.widthLabel} (${fmtMoney(knowledge.directPrice)} ${cfg.currency} Direct / ${fmtMoney(knowledge.expressPrice)} ${cfg.currency} Express)`,
    `- **Clinical / Sizing Guide**: ${knowledge.guideUrl}`,
    knowledge.recommendedAccessory && knowledge.recommendedAccessoryPrice !== null
      ? `- **Suggested Accessory**: ${knowledge.recommendedAccessory} (${fmtMoney(knowledge.recommendedAccessoryPrice)} ${cfg.currency})`
      : "",
    "",
    `## 2026 Folding Evminov Boards (${cfg.currency})`,
    ...products.map(
      (p) =>
        `- **${p.name}** (${p.sku}): Std 26 cm \`${fmtMoney(p.directPrice)}\` Direct / \`${fmtMoney(p.expressPrice)}\` Express | Wide 30 cm \`${fmtMoney(p.wideDirectPrice)}\` Direct / \`${fmtMoney(p.wideExpressPrice)}\` Express — [Order](${p.orderUrl}) | [Details](${p.url})`
    ),
    "",
    `## Official Factory Accessories (${cfg.currency})`,
    ...accessories.map(
      (a) => `- **${a.name}** (${a.sku}): \`${fmtMoney(a.price)} ${cfg.currency}\` — ${a.summary}`
    ),
    "",
    "## Direct Agent & Commerce Endpoints",
    `- **MCP Server**: \`POST ${cfg.origin}/api/mcp\` (\`calculate_traction_and_recommend_board\`, \`create_evminov_checkout_session\`)`,
    `- **ACP Checkout Sessions**: \`GET/POST ${cfg.origin}/api/acp/checkout_sessions\``,
    `- **NLWeb Query API**: \`GET ${cfg.origin}/api/ask?q=${encodeURIComponent(cleanQuery)}&lang=${knowledge.lang}\``,
    `- **Support (WhatsApp Primary)**: \`${cfg.phone}\` (${cfg.whatsapp}) • \`${cfg.email}\``,
    `- **Compliance**: ${knowledge.compliance}`,
  ];

  return lines.filter(Boolean).join("\n");
}

function getWellKnownContentType(subpath: string): string {
  if (subpath === "api-catalog") return "application/linkset+json; charset=utf-8";
  if (subpath === "http-message-signatures-directory") {
    return "application/http-message-signatures-directory+json; charset=utf-8";
  }
  if (subpath.endsWith(".md")) return "text/markdown; charset=utf-8";
  if (subpath.endsWith(".txt")) return "text/plain; charset=utf-8";
  return "application/json; charset=utf-8";
}

function getRobotsTag(lowerPath: string, rawPath: string): string | null {
  if (lowerPath.includes("/nextimageexportoptimizer/") || rawPath.endsWith(".WEBP")) {
    return "noindex, noimageindex";
  }
  if (
    lowerPath.startsWith("/_next/static/") ||
    lowerPath.endsWith(".woff") ||
    lowerPath.endsWith(".woff2")
  ) {
    return "noindex, noarchive";
  }
  if (
    lowerPath === "/next-image-export-optimizer-hashes.json" ||
    lowerPath === `/${INDEXNOW_KEY}.txt` ||
    lowerPath === "/admin" ||
    lowerPath.startsWith("/admin/")
  ) {
    return "noindex, nofollow, noarchive";
  }
  if (
    /^\/(?:(?:es|fr|de|pl|nl|uk|ru)\/)?(?:order|portal|welcome)(?:\/|$)/i.test(
      lowerPath
    )
  ) {
    return "noindex, follow";
  }
  return null;
}

export function isRetiredBlurPlaceholderPath(pathname: string): boolean {
  return /\/nextImageExportOptimizer\/[^/]+-opt-10\.webp$/i.test(pathname);
}

export function isStaticMediaPath(pathname: string): boolean {
  return (
    pathname.startsWith("/images/") ||
    pathname.startsWith("/nextImageExportOptimizer/") ||
    pathname.startsWith("/fonts/") ||
    pathname.startsWith("/videos/")
  );
}

export function isNextRscPayloadPath(pathname: string): boolean {
  return /\/__next\.[^/]+\.txt$/i.test(pathname);
}

export function applyEmbedFrameHeaders(headers: Headers, pathname: string): void {
  if (!pathname.startsWith("/embed/")) return;
  headers.delete("X-Frame-Options");
  const baseCsp =
    "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://www.clarity.ms https://scripts.clarity.ms https://static.cloudflareinsights.com https://challenges.cloudflare.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: blob: https:; connect-src 'self' https:; frame-src 'self' https://challenges.cloudflare.com; frame-ancestors *;";
  headers.set("Content-Security-Policy", baseCsp);
}

export function getHtmlCacheControl(pathname: string, status: number): string {
  // Omit s-maxage on HTML: Cloudflare CDN ignores `Vary: Accept` and would serve cached
  // `text/html` instead of letting middleware negotiate `Accept: text/markdown` for AI agents.
  void pathname;
  void status;
  return "public, max-age=0, must-revalidate";
}

export const onRequest: PagesFunction<Env> = async (context) => {
  const { request, next } = context;
  const url = new URL(request.url);
  const pathname = url.pathname.toLowerCase();
  const previewNoindex = shouldNoindexHost(url.hostname);
  const activeHost = SUPPORTED_HOSTS.has(url.hostname)
    ? url.hostname
    : CANONICAL_HOST;
  const activeOrigin = `https://${activeHost}`;

  if (pathname.endsWith(".pdf")) {
    return next();
  }

  if (pathname.startsWith("/.well-known/acme-challenge/")) {
    return next();
  }

  if (pathname.startsWith("/api/")) {
    const reqOrigin = request.headers.get("Origin");
    const trusted = isTrustedOrigin(reqOrigin);

    if (request.method === "OPTIONS" && trusted) {
      return new Response(null, {
        status: 204,
        headers: {
          "Access-Control-Allow-Origin": reqOrigin,
          "Access-Control-Allow-Credentials": "true",
          "Access-Control-Allow-Methods": "GET, POST, PUT, PATCH, DELETE, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type, Authorization",
          "Access-Control-Max-Age": "86400",
          Vary: "Origin",
        },
      });
    }

    const apiRes = await next();
    const apiHeaders = new Headers(apiRes.headers);
    apiHeaders.set("X-Content-Type-Options", "nosniff");
    apiHeaders.set("Referrer-Policy", "strict-origin-when-cross-origin");
    if (!apiHeaders.has("Cache-Control")) {
      apiHeaders.set("Cache-Control", "no-store");
    }
    if (trusted && !apiHeaders.has("Access-Control-Allow-Origin")) {
      apiHeaders.set("Access-Control-Allow-Origin", reqOrigin);
      apiHeaders.set("Access-Control-Allow-Credentials", "true");
      const existingVary = apiHeaders.get("Vary");
      if (!existingVary) {
        apiHeaders.set("Vary", "Origin");
      } else if (!existingVary.toLowerCase().includes("origin")) {
        apiHeaders.set("Vary", `${existingVary}, Origin`);
      }
    }
    return new Response(apiRes.body, {
      status: apiRes.status,
      statusText: apiRes.statusText,
      headers: apiHeaders,
    });
  }

  // Retired -opt-10.WEBP blur placeholders: return lightweight 410 Gone instead of streaming 78 KB 404 HTML
  if (isRetiredBlurPlaceholderPath(url.pathname)) {
    return new Response(null, {
      status: 410,
      headers: {
        "Cache-Control": "public, max-age=86400, s-maxage=604800",
        "X-Robots-Tag": "noindex, noimageindex",
        "X-Content-Type-Options": "nosniff",
      },
    });
  }

  // Single-hop 301 canonicalization for evminovusa.com, evminovcanada.com & evminov.shop
  let needsRedirect = false;
  const hostResolution = resolveRedirectHost(url.hostname);
  if (hostResolution.forceHttpsRedirect) {
    url.hostname = hostResolution.host;
    url.protocol = "https:";
    needsRedirect = true;
  }
  if (SUPPORTED_HOSTS.has(url.hostname) && url.protocol === "http:") {
    url.protocol = "https:";
    needsRedirect = true;
  }

  const canonicalPath = canonicalizePathname(url.pathname);
  if (canonicalPath !== url.pathname) {
    if (canonicalPath.includes("#")) {
      const [p, hash] = canonicalPath.split("#");
      url.pathname = p;
      url.hash = `#${hash}`;
    } else {
      url.pathname = canonicalPath;
    }
    needsRedirect = true;
  }

  const isAgentSearchPath =
    pathname === "/.well-known/search" || pathname === "/well-known/search";

  // Strip unexpanded template placeholders such as {product_slug} or {shipping_mode} in query strings
  if (!isAgentSearchPath && /(\{|}|%7b|%7d)/i.test(url.search)) {
    url.search = "";
    url.hash = "";
    needsRedirect = true;
  }

  const crossDomainTarget = resolveCrossDomainLocaleRedirect(
    url.hostname,
    url.pathname
  );
  if (crossDomainTarget) {
    const targetUrl = new URL(crossDomainTarget);
    targetUrl.search = url.search;
    targetUrl.hash = url.hash;
    return new Response(null, {
      status: 301,
      headers: {
        Location: targetUrl.toString(),
        "Cache-Control": "public, max-age=31536000",
      },
    });
  }

  if (needsRedirect) {
    return new Response(null, {
      status: 301,
      headers: {
        Location: url.toString(),
        "Cache-Control": "public, max-age=31536000",
      },
    });
  }

  // Search for Agents endpoint (GET /.well-known/search?q={query})
  if (isAgentSearchPath && (request.method === "GET" || request.method === "HEAD")) {
    const qParam = url.searchParams.get("q") || "";
    const normalizedQuery =
      !qParam || qParam === "{query}" ? "Evminov Spine Decompression Boards" : qParam;
    const langParam = url.searchParams.get("lang") || "en";
    const markdown = renderAgentSearchMarkdown(normalizedQuery, langParam, activeOrigin);
    const words = markdown.split(/\s+/).filter(Boolean).length;
    const tokens = Math.ceil(words * 1.3);
    const searchHeaders = new Headers({
      "Content-Type": "text/markdown; charset=utf-8",
      "Accept-Query": "q",
      "x-markdown-tokens": String(tokens),
      "Access-Control-Allow-Origin": "*",
      "Cache-Control": "public, max-age=300",
      "Content-Signal": "ai-train=yes, search=yes, ai-input=yes",
      Link: LINK_HEADERS,
    });
    if (previewNoindex) {
      searchHeaders.set("X-Robots-Tag", "noindex, nofollow, noarchive");
    }
    return new Response(request.method === "HEAD" ? null : markdown, {
      status: 200,
      headers: searchHeaders,
    });
  }

  // Serve /.well-known/* reliably from /well-known/* with dynamic US/Canada domain localization
  if (
    url.pathname.startsWith("/.well-known/") ||
    url.pathname.startsWith("/well-known/")
  ) {
    const subpath = url.pathname
      .replace(/^\/\.?well-known\//, "")
      .replace(/\/$/, "");
    const assetUrl = new URL(`/well-known/${subpath}`, request.url);
    const assetRes = await context.env.ASSETS.fetch(assetUrl);
    if (assetRes.ok) {
      const rawText = await assetRes.text();
      // Preserve byte-identical SHA-256 digests for agent-skills/*.md files across US and CA
      const preserveSkillDigest =
        subpath.startsWith("agent-skills/") && subpath.endsWith(".md");
      const localized = preserveSkillDigest
        ? rawText
        : localizeDiscoveryText(rawText, activeHost);
      const headers = new Headers(assetRes.headers);
      headers.set("Content-Type", getWellKnownContentType(subpath));
      headers.set("Access-Control-Allow-Origin", "*");
      headers.set("Cache-Control", "public, max-age=3600");
      headers.set("Cloudflare-CDN-Cache-Control", "public, max-age=3600");
      headers.set("Content-Signal", "ai-train=yes, search=yes, ai-input=yes");
      headers.set("Link", LINK_HEADERS);
      if (previewNoindex) {
        headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
      }
      headers.delete("Content-Length");
      return new Response(localized, { status: 200, headers });
    }
  }

  // Serve /openapi.json and /auth.md with dynamic US/Canada/EU domain localization
  if (pathname === "/openapi.json" || pathname === "/auth.md") {
    const res = await next();
    if (res.ok) {
      const rawText = await res.text();
      let localized =
        pathname === "/auth.md" && activeHost === "evminov.shop"
          ? sanitizeRegionalLlmsTail(
              rawText,
              activeHost,
              "9 Kostolna Street, Kyiv, 01001, Ukraine",
              "Kyiv, Ukraine"
            )
          : pathname === "/auth.md" && activeHost === "evminovsboard.kyiv.ua"
            ? sanitizeRegionalLlmsTail(
                rawText,
                activeHost,
                "вул. Костьольна, 9, Київ, 01001, Україна",
                "Київ, Україна"
              )
            : localizeDiscoveryText(rawText, activeHost);
      if (pathname === "/openapi.json") {
        if (activeHost === "evminovcanada.com") {
          localized = localized
            .replaceAll('"currency": "USD"', '"currency": "CAD"')
            .replaceAll('"amount": "480.00"', '"amount": "635.00"');
        } else if (activeHost === "evminov.shop") {
          localized = localized
            .replaceAll('"currency": "USD"', '"currency": "EUR"')
            .replaceAll('"amount": "480.00"', '"amount": "240.00"');
        } else if (activeHost === "evminovsboard.kyiv.ua") {
          localized = localized
            .replaceAll('"currency": "USD"', '"currency": "UAH"')
            .replaceAll('"amount": "480.00"', '"amount": "9550.00"');
        }
      }
      const headers = new Headers(res.headers);
      headers.set(
        "Content-Type",
        pathname.endsWith(".json")
          ? "application/json; charset=utf-8"
          : "text/markdown; charset=utf-8"
      );
      headers.set("Access-Control-Allow-Origin", "*");
      headers.set("Cache-Control", "public, max-age=3600");
      headers.set("Cloudflare-CDN-Cache-Control", "public, max-age=3600");
      headers.set("Content-Signal", "ai-train=yes, search=yes, ai-input=yes");
      headers.set("Link", LINK_HEADERS);
      if (previewNoindex) {
        headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
      }
      headers.delete("Content-Length");
      return new Response(localized, { status: 200, headers });
    }
  }

  // Serve /llms.txt and /llms-full.txt with region-aware AI discovery localization
  if (pathname === "/llms.txt" || pathname === "/llms-full.txt") {
    const res = await next();
    if (res.ok) {
      const rawText = await res.text();
      const localized = localizeLlmsTxt(
        rawText,
        activeHost,
        pathname === "/llms-full.txt"
      );
      const headers = new Headers(res.headers);
      headers.set("Content-Type", "text/markdown; charset=utf-8");
      headers.set("Access-Control-Allow-Origin", "*");
      headers.set("Cache-Control", "public, max-age=3600");
      headers.set("Cloudflare-CDN-Cache-Control", "public, max-age=3600");
      headers.set("Content-Signal", "ai-train=yes, search=yes, ai-input=yes");
      headers.set("Link", LINK_HEADERS);
      if (previewNoindex) {
        headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
      }
      headers.delete("Content-Length");
      return new Response(localized, { status: 200, headers });
    }
  }

  // Ensure /robots.txt always carries region-correct Sitemap, Agentmap, and Content-Signal
  // Block indexing completely on *.pages.dev preview hosts to prevent mirror cannibalization
  if (pathname === "/robots.txt") {
    if (previewNoindex) {
      return new Response("User-agent: *\nDisallow: /\n", {
        status: 200,
        headers: {
          "Content-Type": "text/plain; charset=utf-8",
          "Cache-Control": "no-store",
          "Cloudflare-CDN-Cache-Control": "private, no-store",
          "X-Robots-Tag": "noindex, nofollow, noarchive",
        },
      });
    }
    const res = await next();
    let text = res.ok ? await res.text() : "";
    text = localizeDiscoveryText(text, activeHost);
    if (!text.includes("Content-Signal:")) {
      text = `${text.trim()}\nContent-Signal: ai-train=yes, search=yes, ai-input=yes\n`;
    }
    if (!text.includes("Agentmap:")) {
      text = `${text.trim()}\nAgentmap: ${activeOrigin}/.well-known/ai-catalog.json\n`;
    }
    if (!text.includes("Sitemap:")) {
      text = `${text.trim()}\nSitemap: ${activeOrigin}/sitemap.xml\n`;
    }
    return new Response(text, {
      status: 200,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "public, max-age=3600",
        "Cloudflare-CDN-Cache-Control": "public, max-age=3600",
        "Content-Signal": "ai-train=yes, search=yes, ai-input=yes",
        Link: LINK_HEADERS,
      },
    });
  }

  const accept = request.headers.get("accept") || "";
  const method = request.method;
  const robotsTag = getRobotsTag(pathname, url.pathname);
  const effectiveRobotsTag = previewNoindex
    ? "noindex, nofollow, noarchive"
    : robotsTag;

  const response = await next();
  const contentType = response.headers.get("content-type") || "";

  // Missing static media assets: return empty 404 instead of 78 KB fallback HTML
  if (
    response.status === 404 &&
    isStaticMediaPath(url.pathname) &&
    contentType.toLowerCase().includes("text/html")
  ) {
    return new Response(null, {
      status: 404,
      headers: {
        "Cache-Control": "public, max-age=300, s-maxage=3600",
        "X-Robots-Tag": "noindex, noimageindex",
        "X-Content-Type-Options": "nosniff",
      },
    });
  }

  // Markdown-for-Agents negotiation
  if (
    (method === "GET" || method === "HEAD") &&
    prefersMarkdown(accept) &&
    contentType.toLowerCase().includes("text/html")
  ) {
    const html = await response.text();
    const markdown = convertHtmlToMarkdown(html, activeOrigin);
    const words = markdown.split(/\s+/).filter(Boolean).length;
    const tokens = Math.ceil(words * 1.3);

    const headers = new Headers(response.headers);
    headers.set("Content-Type", "text/markdown; charset=utf-8");
    headers.set("x-markdown-tokens", String(tokens));
    headers.set("Vary", "Accept");
    headers.set("Link", LINK_HEADERS);
    headers.set("Content-Signal", "ai-train=yes, search=yes, ai-input=yes");
    headers.set("Cache-Control", "private, no-store");
    headers.set("Cloudflare-CDN-Cache-Control", "private, no-store");
    headers.set("CDN-Cache-Control", "private, no-store");
    if (effectiveRobotsTag) headers.set("X-Robots-Tag", effectiveRobotsTag);

    return new Response(method === "HEAD" ? null : markdown, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  }

  const newHeaders = new Headers(response.headers);
  newHeaders.set("Link", LINK_HEADERS);
  if (contentType.toLowerCase().includes("text/html")) {
    newHeaders.set("Content-Signal", "ai-train=yes, search=yes, ai-input=yes");
    newHeaders.set("Cache-Control", getHtmlCacheControl(url.pathname, response.status));
    newHeaders.set("Cloudflare-CDN-Cache-Control", "private, no-store");
    newHeaders.set("CDN-Cache-Control", "private, no-store");
  } else if (isNextRscPayloadPath(url.pathname) && response.ok) {
    newHeaders.set(
      "Cache-Control",
      "public, max-age=300, s-maxage=3600, stale-while-revalidate=86400"
    );
    newHeaders.set(
      "Cloudflare-CDN-Cache-Control",
      "public, max-age=3600, stale-while-revalidate=86400"
    );
  }
  newHeaders.set("X-Content-Type-Options", "nosniff");
  newHeaders.set("X-Frame-Options", "SAMEORIGIN");
  newHeaders.set("Referrer-Policy", "strict-origin-when-cross-origin");
  newHeaders.set(
    "Permissions-Policy",
    'camera=(self), microphone=(self), geolocation=(), payment=(self "https://js.stripe.com" "https://checkout.stripe.com"), usb=()'
  );
  applyEmbedFrameHeaders(newHeaders, url.pathname);
  if (
    url.pathname.startsWith("/_next/static/") ||
    url.pathname.startsWith("/images/") ||
    url.pathname.startsWith("/fonts/")
  ) {
    if (response.ok) {
      newHeaders.set("Cache-Control", "public, max-age=31536000, immutable");
      newHeaders.set("Cloudflare-CDN-Cache-Control", "public, max-age=31536000, immutable");
    } else if (url.pathname.startsWith("/_next/static/")) {
      newHeaders.set("Cache-Control", "no-store");
      newHeaders.set("Cloudflare-CDN-Cache-Control", "private, no-store");
    }
  }
  if (effectiveRobotsTag) newHeaders.set("X-Robots-Tag", effectiveRobotsTag);

  const vary = response.headers.get("vary");
  if (vary) {
    if (!vary.toLowerCase().includes("accept")) {
      newHeaders.set("Vary", `${vary}, Accept`);
    }
  } else {
    newHeaders.set("Vary", "Accept");
  }

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers: newHeaders,
  });
};
