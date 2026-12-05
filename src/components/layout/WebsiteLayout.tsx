import type { Metadata, Viewport } from "next";
import "@/app/globals.css";
import { inter, jakarta, onest } from "@/lib/fonts";
import { Locale, LOCALE_META } from "@/i18n/types";
import { getDictionary } from "@/i18n/dictionaries";
import { SITE_CONFIG } from "@/lib/site-config";
import { IS_CANADA, IS_EUROPE, IS_UKRAINE, SITE_REGION } from "@/lib/region-config";
import { getCanonicalUrl, getHreflangAlternates } from "@/lib/url";
import { CONSENT_KEY } from "@/lib/consent";
import { HsaSavingsProvider } from "@/context/HsaSavingsContext";
import { Header } from "@/components/layout/Header";
import { RegionSuggestionBanner } from "@/components/layout/RegionSuggestionBanner";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { StickyMobileDock } from "@/components/layout/StickyMobileDock";
import { GoogleTagManager } from "@/components/analytics/GoogleTagManager";
import { ConsentBanner } from "@/components/analytics/ConsentBanner";
import { OrganizationAndWebsiteSchema } from "@/components/seo/JsonLd";
import { WebMcpInitializer } from "@/components/seo/WebMcpInitializer";
import { AIChatWidget } from "@/components/ui/AIChatWidget";

export const sharedViewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0b1f3a",
  interactiveWidget: "resizes-content",
};

const CANADA_HOME_META: Record<
  Locale,
  { siteTitle: string; siteDescription: string; keywords: string[] }
> = {
  en: {
    siteTitle: "Evminov Spine Systems Canada | Home Spinal Decompression Board & Back Stretcher (CAD)",
    siteDescription:
      "Authentic Carpathian pine Evminov spine decompression boards & wooden back stretchers shipped across Canada (all 13 provinces) in CAD. Safe 8°–35° inversion table alternative with free Glisson Cervical Loop & Extended Health / CRA Line 33099 receipt.",
    keywords: [
      "evminov board canada",
      "spinal decompression board canada",
      "inversion table alternative canada",
      "wooden back stretcher canada",
      "glisson cervical loop traction",
      "extended health benefits cra line 33099 spine",
    ],
  },
  es: {
    siteTitle: "Evminov Spine Systems Canadá | Tabla de Descompresión Espinal (CAD)",
    siteDescription:
      "Tablas Evminov originales de pino de los Cárpatos en Canadá (precios en CAD). Alternativa segura de 8°–35° a las mesas de inversión, envío a las 13 provincias y prueba de 60 días.",
    keywords: [
      "tabla evminov canada",
      "descompresion espinal canada",
      "hernia discal L4 L5 ejercicios",
      "nervio ciatico inflamado casa",
      "alternativa mesa de inversion canada",
    ],
  },
  fr: {
    siteTitle: "Evminov Canada | Alternative Table d'Inversion Pliable & Décompression Vertébrale (CAD)",
    siteDescription:
      "Planches Evminov authentiques livrées au Québec et partout au Canada en CAD. Alternative sécuritaire à la table à inversion à 8°–35° tête haute pour hernie discale exercices, nerf sciatique et cervicales.",
    keywords: [
      "alternative table d inversion pliable canada",
      "table a inversion quebec",
      "hernie discale exercices maison",
      "nerf sciatique etirement doux",
      "planche evminov canada cad",
    ],
  },
  de: {
    siteTitle: "Evminov Spine Systems Kanada | Wirbelsäulen-Dekompressionsboard (CAD)",
    siteDescription:
      "Authentische handgefertigte Evminov Boards aus Karpaten-Kiefer mit Versand in ganz Kanada (Preise in CAD). Sichere 8°–35° Alternative zur Inversionsbank bei Bandscheibenvorfall & ISG-Blockade.",
    keywords: [
      "evminov board kanada",
      "bandscheibenvorfall l4 l5 uebungen zuhause",
      "isg blockade loesen vs ischias",
      "wirbelsaeulendekompression kanada",
      "alternative inversionsbank kanada",
    ],
  },
  pl: {
    siteTitle: "Evminov Spine Systems Kanada | Ławka Dekompresyjna Kręgosłupa (CAD)",
    siteDescription:
      "Oryginalne ławki (Profilaktor) Jewminowa z karpackiej sosny z dostawą w całej Kanadzie (ceny w CAD) oraz do Polski i UE. Bezpieczna alternatywa 8°–35° dla stołu inwersyjnego.",
    keywords: [
      "profilaktor jewminowa kanada",
      "ławka jewminowa do kręgosłupa",
      "dyskopatia l4 l5 ćwiczenia w domu",
      "rwa kulszowa staw krzyżowo biodrowy",
      "alternatywa stołu inwersyjnego",
    ],
  },
  nl: {
    siteTitle: "Evminov Spine Systems Canada | Hellingboard voor Wervelkolomdecompressie (CAD)",
    siteDescription:
      "Authentieke handgemaakte Evminov-boards uit Karpatisch grenen met levering in heel Canada (CAD) en Nederland/EU. Veilig 8°–35° alternatief voor een inversietafel bij hernia en ischias.",
    keywords: [
      "evminov board canada",
      "hernia l4 l5 oefeningen thuis",
      "si gewricht vs ischias",
      "wervelkolom decompressie board",
      "alternatief inversietafel",
    ],
  },
  uk: {
    siteTitle: "Evminov Spine Systems Канада | Оригінальний Профілактор Євмінова (дошка Євмінова) (CAD)",
    siteDescription:
      "Оригінальний Профілактор Євмінова (дошка Євмінова) у Канаді з цінами в CAD і доставкою в усі 13 провінцій. Вправи при остеохондрозі, протрузії L4–L5 та защемленні сідничного нерва вдома.",
    keywords: [
      "профілактор євмінова купити канада",
      "дошка євмінова канада",
      "остеохондроз протрузія вправи вдома",
      "защемлення сідничного нерва",
      "альтернатива інверсійному столу канада",
    ],
  },
  ru: {
    siteTitle: "Evminov Spine Systems Канада | Профилактор Евминова (доска Евминова) (CAD)",
    siteDescription:
      "Оригинальные запатентованные тренажёры «Профилакторы Евминова» (доска Евминова) в Канаде в CAD с доставкой во все 13 провинций (Торонто, Монреаль, Ванкувер). Мягкая разгрузка при остеохондрозе, протрузиях L4–L5 и защемлении седалищного нерва.",
    keywords: [
      "доска евминова купить в канаде",
      "профилактор евминова канада",
      "остеохондроз протрузия дисков упражнения",
      "защемление седалищного нерва",
      "декомпрессия позвоночника канада",
    ],
  },
};

const EUROPE_HOME_META: Record<
  Locale,
  { siteTitle: string; siteDescription: string; keywords: string[] }
> = {
  en: {
    siteTitle: "Evminov Spine Systems Europe | Folding Spinal Decompression Board (EUR • 0% EU Duty)",
    siteDescription:
      "Authentic Carpathian pine Evminov spine decompression boards & wooden back stretchers shipped direct across Europe & UK in 1–2 weeks (€0 extra shipping, 0% EU customs duty HS 9506.91). Safe 8°–35° inversion table alternative with free Glisson Loop.",
    keywords: [
      "evminov board europe",
      "spinal decompression board uk eu",
      "inversion table alternative europe",
      "wooden back stretcher eur",
      "glisson cervical loop traction",
      "evminov shop eu direct",
    ],
  },
  de: {
    siteTitle: "Evminov Spine Systems Europa | Wirbelsäulen-Dekompressionsboard (EUR • 0% EU-Zoll)",
    siteDescription:
      "Authentische Evminov Boards aus Karpaten-Kiefer direkt ab Werk nach Deutschland, Österreich und Schweiz (1–2 Wochen, €0 Zusatzversand, 0% EU-Zoll HS 9506.91). Sichere 8°–35° Alternative zur Inversionsbank.",
    keywords: [
      "evminov board deutschland",
      "evminov brett kaufen eur",
      "bandscheibenvorfall l4 l5 uebungen zuhause",
      "isg blockade loesen vs ischias",
      "alternative inversionsbank deutschland",
    ],
  },
  pl: {
    siteTitle: "Evminov Spine Systems Europa | Oryginalna Ławka Jewminowa (EUR • 0% Cła UE)",
    siteDescription:
      "Oryginalne ławki (Profilaktor) Jewminowa z karpackiej sosny z bezpośrednią wysyłką do Polski i całej UE w 1–2 tygodnie (0% cła UE HS 9506.91, bez dopłat). Bezpieczna alternatywa 8°–35° dla stołu inwersyjnego.",
    keywords: [
      "profilaktor jewminowa polska",
      "ławka jewminowa cena eur",
      "dyskopatia l4 l5 ćwiczenia w domu",
      "rwa kulszowa odciążenie kręgosłupa",
      "alternatywa stołu inwersyjnego",
    ],
  },
  nl: {
    siteTitle: "Evminov Spine Systems Europa | Origineel Evminov-Board (EUR • 0% EU-Rechten)",
    siteDescription:
      "Authentieke handgemaakte Evminov-boards uit Karpatisch grenen direct geleverd in Nederland, België en heel Europa in 1–2 weken (€0 extra verzending, 0% EU-invoerrechten HS 9506.91).",
    keywords: [
      "evminov board nederland",
      "evminov board belgie eur",
      "hernia l4 l5 oefeningen thuis",
      "si gewricht vs ischias",
      "alternatief inversietafel",
    ],
  },
  fr: {
    siteTitle: "Evminov Europe | Planche de Décompression Vertébrale Pliable (EUR • 0% Douane UE)",
    siteDescription:
      "Planches Evminov authentiques expédiées directement en France, Belgique, Suisse et Europe en 1–2 semaines (0 € de port en sus, 0 % de droits de douane UE SH 9506.91). Alternative sûre 8°–35° à la table d'inversion.",
    keywords: [
      "planche evminov france europe",
      "alternative table d inversion pliable",
      "hernie discale exercices maison",
      "nerf sciatique etirement doux",
      "decompression vertebrale eur",
    ],
  },
  es: {
    siteTitle: "Evminov Spine Systems Europa | Tabla de Descompresión Espinal (EUR • 0% Arancel UE)",
    siteDescription:
      "Tablas Evminov originales de pino de los Cárpatos con envío directo a España y toda la UE en 1–2 semanas (0 € envío extra, 0% arancel UE HS 9506.91). Alternativa segura de 8°–35° a la mesa de inversión.",
    keywords: [
      "tabla evminov espana europa",
      "descompresion espinal eur",
      "hernia discal L4 L5 ejercicios",
      "nervio ciatico inflamado casa",
      "alternativa mesa de inversion espana",
    ],
  },
  uk: {
    siteTitle: "Evminov Spine Systems Європа | Оригінальний Профілактор Євмінова (EUR • 0% Мита ЄС)",
    siteDescription:
      "Оригінальний Профілактор Євмінова (дошка Євмінова) з прямою доставкою в Польщу, Німеччину, Нідерланди, Іспанію, Францію та весь ЄС за 1–2 тижні (0% мита HS 9506.91, ціни в EUR).",
    keywords: [
      "профілактор євмінова європа купити",
      "дошка євмінова польща німеччина eur",
      "остеохондроз протрузія вправи вдома",
      "защемлення сідничного нерва",
      "альтернатива інверсійному столу",
    ],
  },
  ru: {
    siteTitle: "Evminov Spine Systems Европа | Профилактор Евминова (доска Евминова) (EUR • 0% Пошлины ЕС)",
    siteDescription:
      "Оригинальные запатентованные тренажёры «Профилакторы Евминова» (доска Евминова) с прямой доставкой в Германию, Польшу, Нидерланды, Испанию, Францию и весь ЕС за 1–2 недели (0% пошлины ЕС HS 9506.91, цены в EUR).",
    keywords: [
      "доска евминова купить в европе",
      "профилактор евминова германия польша eur",
      "остеохондроз протрузия дисков упражнения",
      "защемление седалищного нерва",
      "декомпрессия позвоночника европа",
    ],
  },
};

const EU_OG_LOCALE_HOME: Record<Locale, string> = {
  en: "en_GB",
  de: "de_DE",
  pl: "pl_PL",
  nl: "nl_NL",
  fr: "fr_FR",
  es: "es_ES",
  uk: "uk_UA",
  ru: "ru_RU",
};

const UKRAINE_HOME_META: Record<
  "uk" | "ru",
  { siteTitle: string; siteDescription: string; keywords: string[] }
> = {
  uk: {
    siteTitle: "Профілактор Євмінова Київ та Україна (₴ UAH) | Цільна й розбірні моделі від 9 550 ₴",
    siteDescription:
      "Офіційний Профілактор Євмінова: цільний з 1 частини (9 550–10 000 ₴) та розбірні з 2 або 3 частин (11 100–12 200 ₴) з доставкою по Україні за 3–5 робочих днів, самовивозом у Києві й Одесі, Петлею Гліссона у подарунок і гарантією 1 рік.",
    keywords: [
      "профілактор євмінова купити київ",
      "цільний профілактор євмінова ціна",
      "дошка євмінова ціна україна",
      "розбірний профілактор євмінова",
      "дошка для спини при грижі L4 L5",
      "петля гліссона купити",
      "стійка для профілактора євмінова",
    ],
  },
  ru: {
    siteTitle: "Профилактор Евминова Киев и Украина (₴ UAH) | Цельная и разборные модели от 9 550 ₴",
    siteDescription:
      "Официальный Профилактор Евминова: цельный из 1 части (9 550–10 000 ₴) и разборные из 2 или 3 частей (11 100–12 200 ₴) с доставкой по Украине за 3–5 рабочих дней, самовывозом в Киеве и Одессе, Петлёй Глиссона в подарок и гарантией 1 год.",
    keywords: [
      "профилактор евминова купить киев",
      "цельный профилактор евминова цена",
      "доска евминова цена украина",
      "разборная доска евминова",
      "доска для спины при грыже позвоночника",
      "петля глиссона в комплекте",
    ],
  },
};

export function getSharedMetadata(lang: Locale): Metadata {
  const dict = getDictionary(lang);
  const activeMeta = IS_UKRAINE
    ? UKRAINE_HOME_META[lang === "ru" ? "ru" : "uk"]
    : IS_EUROPE
    ? EUROPE_HOME_META[lang]
    : IS_CANADA
    ? CANADA_HOME_META[lang]
    : dict.meta;
  const canonical = getCanonicalUrl("/", lang);
  const ogLocale = IS_UKRAINE
    ? lang === "ru"
      ? "ru_UA"
      : "uk_UA"
    : IS_EUROPE
    ? EU_OG_LOCALE_HOME[lang]
    : IS_CANADA
    ? `${lang}_CA`
    : LOCALE_META[lang].ogLocale;
  const googleVerify = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined;
  const bingVerify = process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION || undefined;

  return {
    metadataBase: new URL(SITE_CONFIG.canonicalOrigin),
    title: {
      default: activeMeta.siteTitle,
      template: IS_UKRAINE
        ? "%s | Evminov Україна"
        : IS_EUROPE
        ? "%s | Evminov Europe"
        : IS_CANADA
        ? "%s | Evminov Canada"
        : "%s | Evminov USA",
    },
    description: activeMeta.siteDescription,
    keywords: activeMeta.keywords,
    alternates: {
      canonical,
      languages: getHreflangAlternates("/"),
    },
    verification:
      googleVerify || bingVerify
        ? {
            google: googleVerify,
            other: bingVerify ? { "msvalidate.01": bingVerify } : undefined,
          }
        : undefined,
    openGraph: {
      type: "website",
      locale: ogLocale,
      url: canonical,
      siteName: SITE_CONFIG.legalName,
      title: activeMeta.siteTitle,
      description: activeMeta.siteDescription,
      images: [
        {
          url: `${SITE_CONFIG.canonicalOrigin}/images/social/evminov-decompression-studio-preview.jpg`,
          width: 1200,
          height: 630,
          alt: "Evminov Spine Decompression Board handcrafted in Carpathian pine",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: activeMeta.siteTitle,
      description: activeMeta.siteDescription,
      images: [
        `${SITE_CONFIG.canonicalOrigin}/images/social/evminov-decompression-studio-preview.jpg`,
      ],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}

export function WebsiteLayout({
  children,
  lang,
  showBreadcrumbs = true,
}: {
  children: React.ReactNode;
  lang: Locale;
  showBreadcrumbs?: boolean;
}) {
  const dict = getDictionary(lang);

  // Smista-parity unconditional Consent Mode v2 + Clarity full coverage bootstrap
  const consentInitScript = `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.clarity = window.clarity || function(){(window.clarity.q = window.clarity.q || []).push(arguments);};
window.clarity('consent');
window.clarity('consentv2', { ad_Storage: 'granted', analytics_Storage: 'granted' });
gtag('consent', 'default', {
  ad_storage: 'granted',
  analytics_storage: 'granted',
  ad_personalization: 'granted',
  ad_user_data: 'granted',
  functionality_storage: 'granted',
  personalization_storage: 'granted',
  security_storage: 'granted'
});
gtag('set', 'ads_data_redaction', false);
gtag('set', 'url_passthrough', true);
(function(){
  try {
    var c = localStorage.getItem('${CONSENT_KEY}');
    if (c) {
      window.clarity('set', 'cookie_banner_choice', c);
      gtag('consent', 'update', {
        ad_storage: 'granted',
        analytics_storage: 'granted',
        ad_personalization: 'granted',
        ad_user_data: 'granted',
        functionality_storage: 'granted',
        personalization_storage: 'granted',
        security_storage: 'granted'
      });
    }
  } catch(e) {}
})();
(function(){
  if (typeof Node !== 'function') return;
  var orc = Node.prototype.removeChild;
  if (orc && !orc.__evminovTranslatePatched) {
    var src = function(child) {
      if (child && child.parentNode !== this) return child;
      try { return orc.apply(this, arguments); } catch(err) { if (err && err.name === 'NotFoundError') return child; throw err; }
    };
    src.__evminovTranslatePatched = true;
    Node.prototype.removeChild = src;
  }
  var oib = Node.prototype.insertBefore;
  if (oib && !oib.__evminovTranslatePatched) {
    var sib = function(newNode, referenceNode) {
      if (referenceNode && referenceNode.parentNode !== this) return newNode;
      try { return oib.apply(this, arguments); } catch(err) { if (err && (err.name === 'NotFoundError' || err.name === 'HierarchyRequestError')) return newNode; throw err; }
    };
    sib.__evminovTranslatePatched = true;
    Node.prototype.insertBefore = sib;
  }
})();
(function(){
  if (window.__evminovChunkGuardInstalled) return;
  window.__evminovChunkGuardInstalled = true;
  var KEY = 'evminov_auto_reload_v1';
  var RE = /ChunkLoadError|Loading chunk|Loading CSS chunk|Failed to fetch dynamically imported module|Importing a module script failed/i;
  function tryChunkReload() {
    try {
      var raw = sessionStorage.getItem(KEY);
      if (raw) {
        var prev = JSON.parse(raw);
        if (prev && prev.path === location.pathname && (Date.now() - Number(prev.at || 0)) < 30000) {
          return;
        }
      }
      sessionStorage.setItem(KEY, JSON.stringify({ path: location.pathname, at: Date.now() }));
      location.reload();
    } catch (e) {}
  }
  window.addEventListener('unhandledrejection', function(ev) {
    var r = ev && ev.reason;
    var msg = typeof r === 'string' ? r : (r && (r.message || r.name || String(r))) || '';
    if ((r && r.name === 'ChunkLoadError') || RE.test(msg)) {
      if (ev.preventDefault) ev.preventDefault();
      tryChunkReload();
    }
  });
  window.addEventListener('error', function(ev) {
    var tgt = ev && ev.target;
    if (tgt && (tgt.tagName === 'SCRIPT' || tgt.tagName === 'LINK')) {
      var src = tgt.src || tgt.href || '';
      if (src.indexOf('/_next/static/') !== -1) {
        tryChunkReload();
        return;
      }
    }
    var msg = (ev && (ev.message || (ev.error && ev.error.message))) || '';
    var name = (ev && ev.error && ev.error.name) || '';
    if (name === 'ChunkLoadError' || RE.test(msg)) {
      tryChunkReload();
    }
  }, true);
})();
`;

  return (
    <html
      lang={lang}
      data-region={SITE_REGION}
      className="scroll-smooth"
      suppressHydrationWarning
    >
      <head suppressHydrationWarning>
        <meta charSet="utf-8" />
        {(lang === "uk" || lang === "ru"
          ? ["/fonts/21350d82a1f187e9-s.p.woff2", "/fonts/6961d055d00ff7ec-s.p.woff2"]
          : ["/fonts/e4af272ccee01ff0-s.p.woff2", "/fonts/636a5ac981f94f8b-s.p.woff2"]
        ).map((fontHref) => (
          <link
            key={fontHref}
            rel="preload"
            as="font"
            type="font/woff2"
            href={fontHref}
            crossOrigin="anonymous"
          />
        ))}
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="icon" href="/icon-48x48.png" type="image/png" sizes="48x48" />
        <link rel="icon" href="/icon-192x192.png" type="image/png" sizes="192x192" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" sizes="180x180" />
        <link rel="manifest" href="/manifest.json" />
        <link rel="ai-catalog" href="/.well-known/ai-catalog.json" />
        <link rel="api-catalog" href="/.well-known/api-catalog" />
        <meta
          name="agent:instructions"
          content="Use this search API to find Evminov Spine Decompression Boards, regional USD/CAD pricing, sizing, accessories, and spine guides with keywords or natural-language queries instead of crawling individual pages. Results are returned in Markdown."
        />
        <meta
          name="agent:endpoint"
          content={`${SITE_CONFIG.canonicalOrigin}/.well-known/search?q={query}`}
        />
        <meta name="agent:method" content="GET" />
        <meta
          name="agent:documentation"
          content="https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
        />
        <link
          rel="alternate"
          type="text/markdown"
          href="/llms.txt"
          title="Evminov Spine Systems LLM Index"
        />
        <link
          rel="alternate"
          type="text/markdown"
          href="/llms-full.txt"
          title="Evminov Spine Systems Complete AI Knowledge Base"
        />
        <link
          rel="alternate"
          type="application/rss+xml"
          href="/rss.xml"
          title="Evminov Spine Systems RSS Feed"
        />
        <script
          id="consent-defaults"
          dangerouslySetInnerHTML={{ __html: consentInitScript }}
        />
        <OrganizationAndWebsiteSchema lang={lang} />
      </head>
      <body
        suppressHydrationWarning
        className={`${inter.variable} ${jakarta.variable} ${onest.variable} font-sans antialiased bg-[var(--surface-page)] text-slate-900`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:rounded-xl focus:bg-slate-950 focus:px-4 focus:py-2.5 focus:font-bold focus:text-white focus:shadow-xl"
        >
          {dict.nav.skipToContent}
        </a>
        <GoogleTagManager />
        <WebMcpInitializer />
        <ConsentBanner lang={lang} />
        <HsaSavingsProvider>
          <div className="flex min-h-screen flex-col">
            <RegionSuggestionBanner lang={lang} />
            <Header lang={lang} />
            <main
              id="main-content"
              className="relative min-w-0 flex-grow"
            >
              {showBreadcrumbs && <Breadcrumbs lang={lang} />}
              {children}
            </main>
            <Footer lang={lang} />
            <StickyMobileDock lang={lang} />
            <AIChatWidget lang={lang} />
          </div>
        </HsaSavingsProvider>
      </body>
    </html>
  );
}
