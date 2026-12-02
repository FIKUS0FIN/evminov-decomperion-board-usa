import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Locale } from "@/i18n/types";
import { getDictionary } from "@/i18n/dictionaries";
import {
  GUIDE_CATEGORY_LABELS,
  HUB_VIEWS_COPY,
  LEGAL_META_LABELS,
  LEGAL_PAGES_CONTENT,
  LegalDocType,
  localizeCarrier,
  localizeReadTime,
  localizeTransitDays,
  WELCOME_HUB_COPY,
} from "@/i18n/locales/chrome";
import { ORDER_WIZARD_COPY } from "@/i18n/locales/catalog";
import { getLocalizedComparison } from "@/i18n/locales/comparisons-i18n";
import { getLocalizedCondition } from "@/i18n/locales/conditions-i18n";
import { getLocalizedGuide } from "@/i18n/locales/guides-i18n";
import { SITE_CONFIG } from "@/lib/site-config";
import { getLocalizedHref } from "@/lib/url";
import { COMPARISONS } from "@/data/comparisons";
import { CONDITIONS } from "@/data/conditions";
import { GUIDES } from "@/data/guides";
import { US_STATES } from "@/data/us-states";
import { GLOBAL_TIER1_DESTINATIONS } from "@/data/global-shipping";
import { CA_PROVINCES } from "@/data/ca-provinces";
import { EU_COUNTRIES } from "@/data/eu-countries";
import { OFFICIAL_ACCESSORIES, PRODUCTS } from "@/data/products";
import {
  DEFAULT_SITE_LOCALE,
  IS_CANADA,
  IS_EUROPE,
  IS_UKRAINE,
} from "@/lib/region-config";
import { UA_CITIES } from "@/data/ua-cities";
import { INTL_SHIPPING_COPY } from "@/lib/international-shipping";
import { OptimizedImage } from "@/components/ui/OptimizedImage";
import { ProductCatalogSection } from "@/components/sections/ProductCatalogSection";
import { BiomechanicalCalculator } from "@/components/sections/BiomechanicalCalculator";
import { InteractiveSpineQuizSection } from "@/components/sections/InteractiveSpineQuizSection";
import {
  GuideCardViewModel,
  GuidesExplorerClient,
} from "@/components/sections/GuidesExplorerClient";
import { OrderWizard } from "@/components/sections/OrderWizard";
import { WelcomeReviewHub } from "@/components/sections/WelcomeReviewHub";
import {
  CalculatorWebAppJsonLd,
  ImageLicenseJsonLd,
  ProductsCatalogJsonLd,
} from "@/components/seo/JsonLd";
import { CentersHeritagePage } from "@/components/pages/CentersHeritagePage";
import { AuthenticWorkshopGallery } from "@/components/sections/AuthenticWorkshopGallery";
import { FactoryPassportAuthenticityCard } from "@/components/sections/FactoryPassportAuthenticityCard";

export function ProductsHubView({ lang }: { lang: Locale }) {
  return (
    <>
      <ProductsCatalogJsonLd lang={lang} />
      <ImageLicenseJsonLd
        lang={lang}
        images={[
          ...PRODUCTS.map((p) => ({
            url: p.image,
            caption: p.localizedNames[lang] || p.name,
          })),
          ...OFFICIAL_ACCESSORIES.map((acc) => ({
            url: acc.image,
            caption: `Evminov ${acc.name[lang] || acc.name.en}`,
          })),
        ]}
      />
      <ProductCatalogSection lang={lang} headingLevel="h1" />
    </>
  );
}

export function CompareHubView({ lang }: { lang: Locale }) {
  const s = getDictionary(lang).sections;
  const hub = HUB_VIEWS_COPY[lang];
  return (
    <div className="mx-auto max-w-6xl px-4 py-7 sm:py-10 md:py-12">
      <h1 className="break-words font-display text-[1.75rem] font-black leading-[1.15] tracking-tight text-slate-950 sm:text-3xl md:text-4xl">
        {s.compareTitle}
      </h1>
      <p className="mt-2.5 max-w-3xl text-sm text-slate-600 sm:mt-3 sm:text-base">{s.compareSubtitle}</p>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {COMPARISONS.map((raw) => {
          const c = getLocalizedComparison(raw, lang);
          return (
            <Link
              key={c.slug}
              href={getLocalizedHref(`/compare/${c.slug}/`, lang)}
              className="flex flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-teal-600 hover:shadow-lg"
            >
              <span className="text-xs font-bold uppercase text-teal-700">
                {c.eyebrow}
              </span>
              <h2 className="mt-2 font-display text-xl font-black text-slate-950">
                {c.title}
              </h2>
              <p className="mt-2 flex-1 text-sm text-slate-600">{c.summary}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-teal-700">
                {hub.compareCta} <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

const OCCUPATION_SLUGS = new Set([
  "cdl-truck-drivers-spine-decompression",
  "software-engineers-it-neck-back-protocol",
  "dentists-surgeons-loupe-neck-posture",
  "veterans-first-responders-tactical-spine",
]);

const CONDITIONS_HUB_GROUPS: Record<
  Locale,
  { coreTitle: string; profTitle: string; profSub: string }
> = {
  en: {
    coreTitle: "Clinical Spine & Posture Programs",
    profTitle: "High-Load Professions & Occupational Protocols",
    profSub:
      "Tailored protocols for CDL drivers, software engineers, dentists/surgeons under optical loupes, and veterans/first responders.",
  },
  es: {
    coreTitle: "Programas Clínicos y Posturales",
    profTitle: "Protocolos por Profesión de Alta Carga Espinal",
    profSub:
      "Rutinas específicas para conductores CDL, programadores IT, dentistas/cirujanos y veteranos o bomberos.",
  },
  fr: {
    coreTitle: "Programmes Cliniques & Posturaux",
    profTitle: "Protocoles par Métier à Forte Charge Vertébrale",
    profSub:
      "Routines ciblées pour chauffeurs longue distance, développeurs IT, dentistes/chirurgiens et vétérans ou pompiers.",
  },
  de: {
    coreTitle: "Klinische Rücken- & Haltungsprogramme",
    profTitle: "Berufsspezifische Dekompressions-Protokolle",
    profSub:
      "Maßgeschneiderte Routinen für Lkw-Fahrer (CDL), Software-Ingenieure, Zahnärzte/Chirurgen sowie Veteranen & Einsatzkräfte.",
  },
  pl: {
    coreTitle: "Kliniczne Programy Kręgosłupa i Postawy",
    profTitle: "Protokoły dla Zawodów o Wysokim Obciążeniu Kręgosłupa",
    profSub:
      "Specjalistyczne rutyny dla kierowców zawodowych, programistów IT, stomatologów i chirurgów pracujących w lupach oraz weteranów i służb ratunkowych.",
  },
  nl: {
    coreTitle: "Klinische Wervelkolom- & Houdingsprogramma's",
    profTitle: "Beroepsspecifieke Decompressie-Protocollen",
    profSub:
      "Gerichte routines voor vrachtwagenchauffeurs, software-engineers, tandartsen/chirurgen onder loepbrillen en veteranen/hulpverleners.",
  },
  uk: {
    coreTitle: "Основні програми для спини та постави",
    profTitle: "Професійні протоколи для високих навантажень",
    profSub:
      "Спеціалізовані програми для далекобійників, ІТ-спеціалістів, стоматологів і хірургів, а також ветеранів і рятувальників.",
  },
  ru: {
    coreTitle: "Основные программы для спины и осанки",
    profTitle: "Профессиональные протоколы для высоких нагрузок",
    profSub:
      "Специальные программы для дальнобойщиков, ИТ-инженеров, стоматологов и хирургов, а также ветеранов и спасателей.",
  },
};

export function ConditionsHubView({ lang }: { lang: Locale }) {
  const s = getDictionary(lang).sections;
  const hub = HUB_VIEWS_COPY[lang];
  const groups = CONDITIONS_HUB_GROUPS[lang];
  const coreConditions = CONDITIONS.filter((c) => !OCCUPATION_SLUGS.has(c.slug));
  const profConditions = CONDITIONS.filter((c) => OCCUPATION_SLUGS.has(c.slug));

  return (
    <div className="mx-auto max-w-6xl px-4 py-7 sm:py-10 md:py-12">
      <h1 className="break-words font-display text-[1.75rem] font-black leading-[1.15] tracking-tight text-slate-950 sm:text-3xl md:text-4xl">
        {s.conditionsTitle}
      </h1>
      <p className="mt-2.5 max-w-3xl text-sm text-slate-600 sm:mt-3 sm:text-base">{s.conditionsSubtitle}</p>

      <h2 className="mt-8 font-display text-lg font-extrabold text-slate-900 sm:text-xl">
        {groups.coreTitle}
      </h2>
      <div className="mt-4 grid gap-6 md:grid-cols-2">
        {coreConditions.map((raw) => {
          const c = getLocalizedCondition(raw, lang);
          return (
            <Link
              key={c.slug}
              href={getLocalizedHref(`/conditions/${c.slug}/`, lang)}
              className="flex flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-teal-600 hover:shadow-lg"
            >
              <span className="text-xs font-bold uppercase text-teal-700">
                {c.recommendedAngle} • {c.dailyDuration}
              </span>
              <h3 className="mt-2 font-display text-xl font-black text-slate-950">
                {c.title}
              </h3>
              <p className="mt-2 flex-1 text-sm text-slate-600">{c.summary}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-teal-700">
                {hub.conditionsCta} <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          );
        })}
      </div>

      <h2 className="mt-12 font-display text-lg font-extrabold text-slate-900 sm:text-xl">
        {groups.profTitle}
      </h2>
      <p className="mt-1 max-w-3xl text-sm text-slate-600">{groups.profSub}</p>
      <div className="mt-4 grid gap-6 md:grid-cols-2">
        {profConditions.map((raw) => {
          const c = getLocalizedCondition(raw, lang);
          return (
            <Link
              key={c.slug}
              href={getLocalizedHref(`/conditions/${c.slug}/`, lang)}
              className="flex flex-col rounded-3xl border border-emerald-200 bg-emerald-50/40 p-6 shadow-sm transition hover:border-teal-700 hover:shadow-lg"
            >
              <span className="text-xs font-bold uppercase text-emerald-800">
                {c.recommendedAngle} • {c.dailyDuration}
              </span>
              <h3 className="mt-2 font-display text-xl font-black text-slate-950">
                {c.title}
              </h3>
              <p className="mt-2 flex-1 text-sm text-slate-600">{c.summary}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-teal-800">
                {hub.conditionsCta} <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

function classifyGuideTopic(slug: string, category: string): GuideCardViewModel["topicBucket"] {
  const s = slug.toLowerCase();
  const c = category.toLowerCase();
  if (s.includes("sciatica") || s.includes("piriformis") || s.includes("nerve-flossing") || s.includes("si-joint")) return "sciatica";
  if (s.includes("neck") || s.includes("glisson") || s.includes("desk") || s.includes("pelvic-tilt") || s.includes("thoracic") || c.includes("cervical")) return "neck";
  if (s.includes("inversion") || s.includes("high-blood-pressure") || s.includes("best-home-spinal")) return "compare";
  if (s.includes("hsa-fsa") || s.includes("buy-evminov") || s.includes("drx9000")) return "buying";
  if (s.includes("lifter") || s.includes("pediatric") || s.includes("toothbrush")) return "family";
  return "lumbar";
}

export function GuidesHubView({ lang }: { lang: Locale }) {
  const s = getDictionary(lang).sections;
  const hub = HUB_VIEWS_COPY[lang];
  const items: GuideCardViewModel[] = GUIDES.map((raw) => {
    const g = getLocalizedGuide(raw, lang);
    return {
      slug: g.slug,
      title: g.title,
      excerpt: g.excerpt,
      heroImage: g.heroImage,
      categoryLabel: GUIDE_CATEGORY_LABELS[raw.category]?.[lang] || g.category,
      readTimeLabel: localizeReadTime(raw.readTime, lang),
      topicBucket: classifyGuideTopic(raw.slug, raw.category),
    };
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-7 sm:py-10 md:py-12">
      <h1 className="break-words font-display text-[1.75rem] font-black leading-[1.15] tracking-tight text-slate-950 sm:text-3xl md:text-4xl">
        {s.guidesTitle}
      </h1>
      <p className="mt-2.5 max-w-3xl text-sm text-slate-600 sm:mt-3 sm:text-base">{s.guidesSubtitle}</p>
      <GuidesExplorerClient items={items} lang={lang} readMoreLabel={hub.guidesCta} />
      <InteractiveSpineQuizSection lang={lang} compact />
    </div>
  );
}

export function ShippingHubView({ lang }: { lang: Locale }) {
  const s = getDictionary(lang).sections;
  const hub = HUB_VIEWS_COPY[lang];
  const sc = hub.shippingCards;
  const intl = INTL_SHIPPING_COPY[lang];
  return (
    <div className="mx-auto max-w-7xl px-4 py-7 sm:py-10 md:py-12">
      <h1 className="break-words font-display text-[1.75rem] font-black leading-[1.15] tracking-tight text-slate-950 sm:text-3xl md:text-4xl">
        {s.shippingTitle}
      </h1>
      <p className="mt-2.5 max-w-3xl text-sm text-slate-600 sm:mt-3 sm:text-base">{s.shippingSubtitle}</p>

      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl bg-slate-950 p-6 text-white">
          <p className="text-xs font-bold uppercase text-emerald-400">
            {sc.usLabel}
          </p>
          <p className="mt-1 font-display text-xl font-black">{sc.usTime}</p>
          <p className="mt-2 text-xs text-slate-300">{sc.usDesc}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <p className="text-xs font-bold uppercase text-teal-700">
            {sc.caLabel}
          </p>
          <p className="mt-1 font-display text-xl font-black text-slate-950">
            {sc.caTime}
          </p>
          <p className="mt-2 text-xs text-slate-600">{sc.caDesc}</p>
        </div>
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/40 p-6">
          <p className="text-xs font-bold uppercase text-emerald-800">
            {intl.europeCardTitle}
          </p>
          <p className="mt-1 font-display text-xl font-black text-slate-950">
            {intl.europeCardTime}
          </p>
          <p className="mt-2 text-xs text-slate-700">{intl.europeCardDesc}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <p className="text-xs font-bold uppercase text-teal-700">
            {intl.worldwideCardTitle}
          </p>
          <p className="mt-1 font-display text-xl font-black text-slate-950">
            {intl.worldwideCardTime}
          </p>
          <p className="mt-2 text-xs text-slate-600">{intl.worldwideCardDesc}</p>
        </div>
      </div>

      <div className="mt-8">
        <FactoryPassportAuthenticityCard lang={lang} />
        <AuthenticWorkshopGallery lang={lang} compact />
      </div>

      <h2 className="mt-12 font-display text-2xl font-black text-slate-950">
        {IS_UKRAINE
          ? "Доставка Профілактора Євмінова по містах та областях України"
          : IS_EUROPE
          ? "European Union, UK & Europe Delivery Directory"
          : IS_CANADA
          ? "Canadian Provinces & Territories Delivery Directory"
          : hub.usDirectoryTitle}
      </h2>
      <div className="mt-5 grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
        {(IS_UKRAINE
          ? UA_CITIES
          : IS_EUROPE
          ? EU_COUNTRIES
          : IS_CANADA
          ? CA_PROVINCES
          : US_STATES
        ).map((st) => (
          <Link
            key={st.code}
            href={`/shipping/${st.slug}/`}
            className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm transition hover:border-teal-600"
          >
            <p className="text-sm font-bold text-slate-950">
              {st.name} ({st.code})
            </p>
            <p className="mt-0.5 text-xs font-semibold text-teal-700">
              {localizeTransitDays(st.expressDays, lang)}
            </p>
            <p className="mt-0.5 text-[11px] text-slate-500">
              {localizeCarrier(st.carrier, lang)}
            </p>
          </Link>
        ))}
      </div>

      {!IS_UKRAINE && !IS_EUROPE && !IS_CANADA && (
        <section className="mt-12">
          <h2 className="font-display text-2xl font-black text-slate-950">
            Tier-1 International Air Courier Destinations (+$65 USD Flat Air Freight)
          </h2>
          <p className="mt-1.5 text-sm text-slate-600">
            Direct ≤120 cm tracked air parcel delivery in 10–18 business days with free Glisson Cervical Loop & itemized HS 9506.91.0030 invoice.
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {GLOBAL_TIER1_DESTINATIONS.map((dest) => (
              <Link
                key={dest.code}
                href={`/shipping/${dest.slug}/`}
                className="rounded-2xl border border-emerald-200 bg-emerald-50/40 p-3.5 shadow-sm transition hover:border-teal-600"
              >
                <p className="text-sm font-bold text-slate-950">
                  {dest.name} ({dest.code})
                </p>
                <p className="mt-0.5 text-xs font-semibold text-teal-800">
                  {dest.expressDays}
                </p>
                <p className="mt-0.5 text-[11px] text-slate-600">
                  {dest.carrier}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export function CentersHeritageView({ lang }: { lang: Locale }) {
  return <CentersHeritagePage lang={lang} />;
}

const IMAGE_LICENSE_COPY: Record<
  Locale,
  { heading: string; copyright: string; body: string; ctaLabel: string }
> = {
  en: {
    heading: "Media, Photography & Attribution License",
    copyright: `© 2026 Evminov Spine Systems (${SITE_CONFIG.legalName}). All rights reserved.`,
    body: "All product photography, factory passport scans, Carpathian wood workshop imagery, and clinical diagrams are proprietary visual assets of Evminov Spine Systems. Mandatory attribution credit: 'Evminov Spine Systems'. Editorial clinics, physiotherapists, and press outlets may request commercial media licensing below.",
    ctaLabel: "Request Clinic or Press Media Licensing",
  },
  es: {
    heading: "Licencia de Imágenes, Fotografía y Atribución",
    copyright: `© 2026 Evminov Spine Systems (${SITE_CONFIG.legalName}). Todos los derechos reservados.`,
    body: "Todas las fotografías de productos, pasaportes de fábrica, imágenes del taller de madera de los Cárpatos y diagramas clínicos son activos visuales propios de Evminov Spine Systems. Crédito obligatorio: 'Evminov Spine Systems'. Clínicas y prensa pueden solicitar licencia comercial abajo.",
    ctaLabel: "Solicitar Licencia Comercial para Clínicas o Prensa",
  },
  fr: {
    heading: "Licence Médias, Photographies & Attribution",
    copyright: `© 2026 Evminov Spine Systems (${SITE_CONFIG.legalName}). Tous droits réservés.`,
    body: "Toutes les photographies de produits, passeports d'usine, images de l'atelier des Carpates et schémas cliniques appartiennent à Evminov Spine Systems. Mention obligatoire : « Evminov Spine Systems ». Les cliniques et médias peuvent demander une licence commerciale ci-dessous.",
    ctaLabel: "Demander une Licence Commerciale (Cliniques / Presse)",
  },
  de: {
    heading: "Medien-, Foto- & Urheberrechtslizenz",
    copyright: `© 2026 Evminov Spine Systems (${SITE_CONFIG.legalName}). Alle Rechte vorbehalten.`,
    body: "Alle Produktfotos, Werkspass-Scans, Aufnahmen aus der Karpaten-Holzwerkstatt und biomechanischen Grafiken sind Eigentum von Evminov Spine Systems. Pflichtangabe zur Quellenangabe: ‚Evminov Spine Systems‘. Praxen und Presse können unten eine Nutzungslizenz anfragen.",
    ctaLabel: "Kommerzielle Bildlizenz für Praxen & Presse anfragen",
  },
  pl: {
    heading: "Licencja na Zdjęcia, Media i Atrybucję",
    copyright: `© 2026 Evminov Spine Systems (${SITE_CONFIG.legalName}). Wszelkie prawa zastrzeżone.`,
    body: "Wszystkie zdjęcia produktów, skany paszportów fabrycznych, fotografie z warsztatu drewna karpackiego oraz schematy kliniczne są własnością Evminov Spine Systems. Wymagana atrybucja: 'Evminov Spine Systems'. Kliniki, fizjoterapeuci i redakcje mogą wystąpić o licencję komercyjną poniżej.",
    ctaLabel: "Poproś o Licencję Mediową dla Klinik i Prasy",
  },
  nl: {
    heading: "Media-, Foto- & Auteursrechtlicentie",
    copyright: `© 2026 Evminov Spine Systems (${SITE_CONFIG.legalName}). Alle rechten voorbehouden.`,
    body: "Alle productfoto's, fabriekspaspoortscans, werkplaatsbeelden uit de Karpaten en klinische diagrammen zijn eigendom van Evminov Spine Systems. Verplichte bronvermelding: 'Evminov Spine Systems'. Klinieken, fysiotherapeuten en pers kunnen hieronder een commerciële medialicentie aanvragen.",
    ctaLabel: "Commerciële Medialicentie Aanvragen voor Klinieken & Pers",
  },
  uk: {
    heading: "Ліцензія на використання фотографій та медіаматеріалів",
    copyright: `© 2026 Evminov Spine Systems (${SITE_CONFIG.legalName}). Усі права захищено.`,
    body: "Усі фотографії продукції, скани заводських паспортів, знімки виробництва з карпатської деревини та біомеханічні схеми є власністю Evminov Spine Systems. Обов'язкове зазначення авторства: «Evminov Spine Systems». Клініки та медіа можуть оформити дозвіл на комерційне використання за посиланням нижче.",
    ctaLabel: "Запитати комерційну ліцензію для клінік і медіа",
  },
  ru: {
    heading: "Лицензия на использование фотографий и медиаматериалов",
    copyright: `© 2026 Evminov Spine Systems (${SITE_CONFIG.legalName}). Все права защищены.`,
    body: "Все фотографии продукции, сканы заводских паспортов, снимки производства из карпатской древесины и биомеханические схемы принадлежат Evminov Spine Systems. Обязательное указание авторства: «Evminov Spine Systems». Клиники и СМИ могут запросить разрешение на коммерческое использование ниже.",
    ctaLabel: "Запросить коммерческую лицензию для клиник и СМИ",
  },
};

const TRACTION_DATASET_COPY: Record<
  Locale,
  {
    heading: string;
    subtitle: string;
    colAngle: string;
    w60: string;
    w80: string;
    w100: string;
    w120: string;
    unitLbs: string;
    csvLabel: string;
    jsonLabel: string;
  }
> = {
  en: {
    heading: "Open Biomechanical Axial Traction Reference Dataset (8°–35°)",
    subtitle:
      "Reference table generated with the inclined-plane decompression formula F = W × sin(θ) − 0.08 × W × cos(θ) across 50–150 kg body weight (CC-BY-4.0). Users above 100 kg (220 lbs) require the Reinforced Wide 30 cm panel.",
    colAngle: "Incline Angle",
    w60: "60 kg (132 lb) • 26 cm",
    w80: "80 kg (176 lb) • 26 cm",
    w100: "100 kg (220 lb) • 26 cm",
    w120: "120 kg (265 lb) • Wide 30 cm",
    unitLbs: "lbs axial traction",
    csvLabel: "Download Full 90-Row CSV Dataset",
    jsonLabel: "Download Structured JSON Dataset",
  },
  es: {
    heading: "Conjunto de Datos Biomecánicos de Tracción Axial (8°–35°)",
    subtitle:
      "Tabla de referencia calculada mediante la fórmula F = W × sen(θ) − 0,08 × W × cos(θ) para pesos de 50 a 150 kg (CC-BY-4.0). Usuarios de más de 100 kg (220 lb) requieren el panel Reforzado Ancho de 30 cm.",
    colAngle: "Ángulo",
    w60: "60 kg (132 lb) • 26 cm",
    w80: "80 kg (176 lb) • 26 cm",
    w100: "100 kg (220 lb) • 26 cm",
    w120: "120 kg (265 lb) • Ancho 30 cm",
    unitLbs: "lb tracción axial",
    csvLabel: "Descargar Dataset Completo CSV (90 filas)",
    jsonLabel: "Descargar Dataset JSON Estructurado",
  },
  fr: {
    heading: "Jeu de Données Biomécaniques de Traction Axiale (8°–35°)",
    subtitle:
      "Tableau de référence établi avec la formule F = W × sin(θ) − 0,08 × W × cos(θ) pour 50 à 150 kg (CC-BY-4.0). Au-dessus de 100 kg (220 lb), la planche Renforcée Large 30 cm est recommandée.",
    colAngle: "Inclinaison",
    w60: "60 kg (132 lb) • 26 cm",
    w80: "80 kg (176 lb) • 26 cm",
    w100: "100 kg (220 lb) • 26 cm",
    w120: "120 kg (265 lb) • Large 30 cm",
    unitLbs: "lb de traction",
    csvLabel: "Télécharger le Jeu de Données CSV (90 lignes)",
    jsonLabel: "Télécharger le Jeu de Données JSON",
  },
  de: {
    heading: "Offener Biomechanik-Datensatz zur Axialtraktion (8°–35°)",
    subtitle:
      "Referenztabelle nach der Formel F = W × sin(θ) − 0,08 × W × cos(θ) für 50–150 kg Körpergewicht (CC-BY-4.0). Über 100 kg (220 lbs) empfehlen wir das verstärkte 30-cm-Wide-Board.",
    colAngle: "Neigungswinkel",
    w60: "60 kg (132 lb) • 26 cm",
    w80: "80 kg (176 lb) • 26 cm",
    w100: "100 kg (220 lb) • 26 cm",
    w120: "120 kg (265 lb) • Breit 30 cm",
    unitLbs: "lb Axialzug",
    csvLabel: "Vollständigen CSV-Datensatz laden (90 Zeilen)",
    jsonLabel: "Strukturierten JSON-Datensatz laden",
  },
  pl: {
    heading: "Otwarty Zbiór Danych Biomechanicznych Trakcji Osiowej (8°–35°)",
    subtitle:
      "Tabela referencyjna obliczona wzorem F = W × sin(θ) − 0,08 × W × cos(θ) dla masy ciała 50–150 kg (CC-BY-4.0). Osoby powyżej 100 kg (220 lbs) wymagają wzmocnionego panelu 30 cm.",
    colAngle: "Kąt nachylenia",
    w60: "60 kg (132 lb) • 26 cm",
    w80: "80 kg (176 lb) • 26 cm",
    w100: "100 kg (220 lb) • 26 cm",
    w120: "120 kg (265 lb) • Szer. 30 cm",
    unitLbs: "lb trakcji osiowej",
    csvLabel: "Pobierz Pełną Tabelę CSV (90 wierszy)",
    jsonLabel: "Pobierz Zbiór Danych JSON",
  },
  nl: {
    heading: "Open Biomechanische Dataset voor Axiale Tractie (8°–35°)",
    subtitle:
      "Referentietabel berekend met F = W × sin(θ) − 0,08 × W × cos(θ) voor 50–150 kg lichaamsgewicht (CC-BY-4.0). Boven 100 kg (220 lbs) is het versterkte 30 cm Wide-board vereist.",
    colAngle: "Hellingshoek",
    w60: "60 kg (132 lb) • 26 cm",
    w80: "80 kg (176 lb) • 26 cm",
    w100: "100 kg (220 lb) • 26 cm",
    w120: "120 kg (265 lb) • Breed 30 cm",
    unitLbs: "lb axiale tractie",
    csvLabel: "Volledige CSV-Dataset Downloaden (90 rijen)",
    jsonLabel: "Gestructureerde JSON-Dataset Downloaden",
  },
  uk: {
    heading: "Відкритий біомеханічний набір даних осьової тракції (8°–35°)",
    subtitle:
      "Довідкова таблиця розрахунку розвантаження хребта за формулою F = W × sin(θ) − 0,08 × W × cos(θ) для ваги 50–150 кг (ліцензія CC-BY-4.0). Для ваги понад 100 кг потрібна посилена панель 30 см.",
    colAngle: "Кут нахилу",
    w60: "60 кг (132 фнт) • 26 см",
    w80: "80 кг (176 фнт) • 26 см",
    w100: "100 кг (220 фнт) • 26 см",
    w120: "120 кг (265 фнт) • Шир. 30 см",
    unitLbs: "фнт тяги",
    csvLabel: "Завантажити повну таблицю CSV (90 рядків)",
    jsonLabel: "Завантажити набір даних у JSON",
  },
  ru: {
    heading: "Открытый биомеханический датасет осевой тракции (8°–35°)",
    subtitle:
      "Справочная таблица расчёта разгрузки позвоночника по формуле F = W × sin(θ) − 0,08 × W × cos(θ) для веса 50–150 кг (лицензия CC-BY-4.0). При весе свыше 100 кг рекомендуется усиленная панель 30 см.",
    colAngle: "Угол наклона",
    w60: "60 кг (132 фнт) • 26 см",
    w80: "80 кг (176 фнт) • 26 см",
    w100: "100 кг (220 фнт) • 26 см",
    w120: "120 кг (265 фнт) • Шир. 30 см",
    unitLbs: "фнт тяги",
    csvLabel: "Скачать полную таблицу CSV (90 строк)",
    jsonLabel: "Скачать датасет в JSON",
  },
};

const DATASET_ANGLES = [10, 15, 20, 25, 30] as const;
const DATASET_WEIGHTS_KG = [60, 80, 100, 120] as const;

function calcNetLbs(weightKg: number, angleDeg: number): string {
  const rad = (angleDeg * Math.PI) / 180;
  const wLbs = weightKg * 2.20462;
  const factor = Math.max(0, Math.sin(rad) - 0.08 * Math.cos(rad));
  return `${(wLbs * factor).toFixed(1)} (${Math.round(factor * 100)}%)`;
}

export function CalculatorPageView({ lang }: { lang: Locale }) {
  const s = getDictionary(lang).sections;
  const ds = TRACTION_DATASET_COPY[lang];
  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:py-10 md:py-12">
      <CalculatorWebAppJsonLd lang={lang} />
      <h1 className="break-words font-display text-[1.65rem] font-black leading-[1.15] tracking-tight text-slate-950 sm:text-3xl md:text-4xl">
        {s.calculatorTitle}
      </h1>
      <p className="mt-2 max-w-3xl text-sm text-slate-600 sm:mt-3 sm:text-base">{s.calculatorSubtitle}</p>
      <div className="mt-5 sm:mt-8">
        <BiomechanicalCalculator lang={lang} />
      </div>

      <section
        id="traction-dataset"
        className="mt-10 rounded-3xl border border-slate-200 bg-slate-50/80 p-5 sm:p-8"
      >
        <h2 className="font-display text-xl font-extrabold text-slate-950 sm:text-2xl">
          {ds.heading}
        </h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600">
          {ds.subtitle}
        </p>
        <div className="mt-5 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
          <table className="min-w-full divide-y divide-slate-200 text-left text-xs sm:text-sm">
            <thead className="bg-slate-100 text-slate-900">
              <tr>
                <th className="px-4 py-3 font-bold">{ds.colAngle}</th>
                <th className="px-4 py-3 font-bold">{ds.w60}</th>
                <th className="px-4 py-3 font-bold">{ds.w80}</th>
                <th className="px-4 py-3 font-bold">{ds.w100}</th>
                <th className="px-4 py-3 font-bold">{ds.w120}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {DATASET_ANGLES.map((angle) => (
                <tr key={angle}>
                  <td className="px-4 py-2.5 font-extrabold text-slate-950">{angle}°</td>
                  {DATASET_WEIGHTS_KG.map((kg) => (
                    <td key={kg} className="whitespace-nowrap px-4 py-2.5">
                      {calcNetLbs(kg, angle)} {ds.unitLbs}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href="/datasets/evminov-axial-traction-biomechanics.csv"
            download
            className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-slate-800 sm:text-sm"
          >
            {ds.csvLabel}
            <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href="/datasets/evminov-axial-traction-biomechanics.json"
            download
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-900 transition hover:bg-slate-100 sm:text-sm"
          >
            {ds.jsonLabel}
          </a>
        </div>
      </section>
    </div>
  );
}

export function OrderPageView({ lang }: { lang: Locale }) {
  const o = getDictionary(lang).orderUi;
  const ow = ORDER_WIZARD_COPY[lang];
  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:py-10 md:py-12">
      <h1 className="break-words font-display text-[1.65rem] font-black leading-[1.15] tracking-tight text-slate-950 sm:text-3xl md:text-4xl">
        {o.pageTitle}
      </h1>
      <p className="mt-2 max-w-3xl text-sm text-slate-600 sm:mt-3 sm:text-base">{ow.pageSubtitle}</p>
      <div className="mt-5 sm:mt-8">
        <OrderWizard lang={lang} />
      </div>
    </div>
  );
}

export function WelcomePageView({ lang = DEFAULT_SITE_LOCALE }: { lang?: Locale }) {
  const w = WELCOME_HUB_COPY[lang];
  return (
    <div className="mx-auto max-w-5xl px-4 py-7 sm:py-10 md:py-12">
      <span className="inline-block rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-bold text-emerald-800">
        {w.badge}
      </span>
      <h1 className="mt-3 break-words font-display text-[1.65rem] font-black leading-[1.15] tracking-tight text-slate-950 sm:text-3xl md:text-4xl">
        {w.pageTitle}
      </h1>
      <p className="mt-2.5 text-sm text-slate-600 sm:mt-3 sm:text-base">{w.pageSubtitle}</p>
      <div className="mt-6 sm:mt-8">
        <WelcomeReviewHub lang={lang} />
      </div>
    </div>
  );
}

export function LegalPageView({
  type,
  lang = DEFAULT_SITE_LOCALE,
}: {
  type: LegalDocType;
  lang?: Locale;
}) {
  const doc = LEGAL_PAGES_CONTENT[lang][type];
  const meta = LEGAL_META_LABELS[lang];
  const imgLicense = IMAGE_LICENSE_COPY[lang];
  return (
    <article className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="font-display text-3xl font-black text-slate-950 md:text-4xl">
        {doc.title}
      </h1>
      <p className="mt-2 text-xs font-semibold text-slate-500">
        {meta.lastUpdated}: {doc.updated} • {SITE_CONFIG.brandName} (
        {SITE_CONFIG.address.full})
      </p>
      <div className="mt-8 space-y-6">
        {doc.sections.map((sec) => (
          <section key={sec.h}>
            <h2 className="font-display text-xl font-bold text-slate-950">
              {sec.h}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">{sec.p}</p>
          </section>
        ))}
        {type === "terms" && (
          <section
            id="image-license"
            className="rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6"
          >
            <h2 className="font-display text-xl font-bold text-slate-950">
              {imgLicense.heading}
            </h2>
            <p className="mt-1 text-xs font-semibold text-slate-600">
              {imgLicense.copyright}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              {imgLicense.body}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3 text-sm font-bold">
              <Link
                href={getLocalizedHref("/clinics/", lang)}
                data-track-location="hub_image_license_clinics"
                className="inline-flex items-center gap-1.5 text-teal-800 hover:text-teal-950"
              >
                {imgLicense.ctaLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={`mailto:${SITE_CONFIG.supportEmail}`}
                className="text-slate-700 underline hover:text-slate-950"
              >
                {SITE_CONFIG.supportEmail}
              </a>
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
