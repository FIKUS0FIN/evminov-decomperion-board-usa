import Link from "next/link";
import { CheckCircle2, ExternalLink, PackageCheck, ShieldCheck } from "lucide-react";
import { Locale } from "@/i18n/types";
import { IS_CANADA } from "@/lib/region-config";
import { SITE_CONFIG } from "@/lib/site-config";
import { getLocalizedHref } from "@/lib/url";
import { OptimizedImage } from "@/components/ui/OptimizedImage";

interface PassportCopy {
  badge: string;
  heading: string;
  subtitle: string;
  checks: string[];
  portalCta: string;
  factoryCta: string;
  shippingBadge: string;
  shippingHeading: string;
  shippingBody: string;
  deMinimisLine: string;
}

const PASSPORT_COPY: Record<Locale, PassportCopy> = {
  en: {
    badge: "Authenticity & Manufacturer Traceability",
    heading: "How to Identify an Original Evminov Board vs. Generic Knockoffs",
    subtitle:
      "Patented elastic multi-layer Carpathian pine flex cannot be replicated by rigid hardware-store plywood. Every genuine shipment is documented end-to-end.",
    checks: [
      "Numbered Factory Passport inside the box matching Kyiv manufacturer archive + Warranty registration",
      "Engraved/stamped Evminov emblem on laminated resonant Carpathian pine beam",
      "Patented cotton-padded Glisson Cervical Loop & heavy-duty sliding aluminum carriage included",
      "Direct supply chain between Kyiv workshop (evminov.com) and Glendale, CA hub (4525 San Fernando Rd, Unit H)",
    ],
    portalCta: "Verify Serial & Owner Portal",
    factoryCta: "Kyiv Factory Origin (evminov.com)",
    shippingBadge: "100% Insured International Delivery",
    shippingHeading: "Compact <=120 cm Courier Packaging & Zero Hidden Surprises",
    shippingBody:
      "2-piece and 3-piece folding panels travel inside reinforced <=120 cm export packaging (100% insured for free transit replacement if ever damaged).",
    deMinimisLine: IS_CANADA
      ? "Clear Canadian courier invoicing under HTS 9506.91.0030 (Fitness & Wellness Conditioning Equipment) — zero freight surcharges."
      : "Direct US single-unit personal orders qualify under US Section 321 ($800 de minimis) with HTS 9506.91.0030 wellness classification & clear commercial invoice.",
  },
  es: {
    badge: "Autenticidad y Trazabilidad de Fábrica",
    heading: "Cómo Distinguir un Evminov Original de Imitaciones Rígidas",
    subtitle:
      "La elasticidad calibrada de la madera multicapa de los Cárpatos es imposible en tableros genéricos de ferretería.",
    checks: [
      "Pasaporte de Fábrica numerado incluido para registrar tu garantía de 1 año",
      "Emblema oficial Evminov y veta calibrada de pino de los Cárpatos",
      "Incluye el bucle cervical de Glisson acolchado y carro deslizante metálico",
      "Cadena directa desde el taller de Kiev (evminov.com) hasta nuestro centro en Glendale, CA",
    ],
    portalCta: "Portal de Propietario y Garantía",
    factoryCta: "Origen de Fábrica (evminov.com)",
    shippingBadge: "Envío Internacional 100% Asegurado",
    shippingHeading: "Paquete <=120 cm Reforzado y Sin Sorpresas de Aduana",
    shippingBody:
      "Los paneles plegables de 2 y 3 piezas viajan en embalaje <=120 cm totalmente asegurado contra daños en tránsito.",
    deMinimisLine: IS_CANADA
      ? "Facturación clara para Canadá bajo código HTS 9506.91.0030 (Equipo de Bienestar y Acondicionamiento)."
      : "Los pedidos personales en EE. UU. cumplen con la clasificación HTS 9506.91.0030 y el umbral Sección 321 ($800 USD).",
  },
  fr: {
    badge: "Authenticité & Traçabilité Constructeur",
    heading: "Comment Reconnaître une Véritable Planche Evminov d'Origine",
    subtitle:
      "La souplesse contrôlée du pin multicouche des Carpates est protégée par brevet et vérifiable grâce au passeport usine.",
    checks: [
      "Passeport constructeur numéroté inclus pour activer la garantie 1 an",
      "Emblème officiel Evminov et structure souple en pin des Carpates",
      "Boucle cervicale Glisson rembourrée et chariot aluminium fournis d'origine",
      "Chaîne officielle reliant l'atelier de Kiev (evminov.com) et notre hub de Glendale, CA",
    ],
    portalCta: "Vérifier Garantie & Portail",
    factoryCta: "Site d'Origine Kiev (evminov.com)",
    shippingBadge: "Livraison Internationale 100% Assurée",
    shippingHeading: "Colis <=120 cm Sécurisé & Transparence Douanière",
    shippingBody:
      "Les panneaux démontables 2 et 3 sections voyagent en colis renforcés de moins de 120 cm, assurés à 100 % en cas de dommage.",
    deMinimisLine: IS_CANADA
      ? "Facture claire HTS 9506.91.0030 (Équipement de conditionnement physique et bien-être) pour dédouanement transparent au Canada."
      : "Classification claire HTS 9506.91.0030 et expédition personnelle éligible au seuil Section 321 (800 $ US).",
  },
  de: {
    badge: "Originalität & Hersteller-Nachweis",
    heading: "So erkennen Sie ein originales Evminov Board im Vergleich zu Nachbauten",
    subtitle:
      "Die definierte Elastizität der mehrschichtigen Karpaten-Kiefer lässt sich durch gewöhnliches Sperrholz nicht ersetzen.",
    checks: [
      "Nummerierter Werkspass im Karton zur Online-Registrierung der 1-Jahres-Garantie",
      "Originales Ewminow-Emblem und mehrschichtige Karpaten-Kiefer mit Stahlverbindern",
      "Patentierte gepolsterte Glisson-Schlaufe & Metall-Schlitten serienmäßig enthalten",
      "Direkte Lieferkette zwischen Kiewer Manufaktur (evminov.com) und Glendale, CA (USA)",
    ],
    portalCta: "Seriennummer & Besitzer-Portal",
    factoryCta: "Stammwerk Kiew (evminov.com)",
    shippingBadge: "100 % Versicherter Versand",
    shippingHeading: "Kompakte <=120-cm-Paketmaße ohne versteckte Überraschungen",
    shippingBody:
      "Zerlegte 2- und 3-teilige Paneele reisen in verstärkter Exportverpackung unter 120 cm — bei Transportschäden 100 % kostenloser Ersatz.",
    deMinimisLine: IS_CANADA
      ? "Klare kanadische Zolldokumentation gemäß HS-Code 9506.91.0030 (Wellness- & Trainingsgerät)."
      : "US-Einzelbestellungen unter 800 USD profitieren von US Section 321 (De-minimis-Grenze) und HS-Code 9506.91.0030.",
  },
  pl: {
    badge: "Autentyczność i Identyfikowalność Producenta",
    heading: "Jak Odróżnić Oryginalną Ławkę Jewminowa od Sztywnych Podróbek",
    subtitle:
      "Opatentowana sprężystość wielowarstwowej sosny karpackiej jest niemożliwa do podrobienia zwykłą sklejką. Każda przesyłka jest dokumentowana od zakładu po dostawę.",
    checks: [
      "Numerowany Paszport Fabryczny w pudełku zgodny z archiwum producenta + rejestracja 1-rocznej gwarancji",
      "Tłoczone okrągłe godło Jewminowa na klejonej belce z karpackiej sosny i stalowe łączniki",
      "Opatentowana bawełniana Pętla Glissona oraz aluminiowy wózek przesuwny w zestawie",
      "Bezpośrednia dostawa z warsztatu na Ukrainie (5–12 dni do Polski i UE, 0% cła UE dla HS 9506.91) oraz przez hub w Glendale, CA",
    ],
    portalCta: "Zweryfikuj Numer i Portal Właściciela",
    factoryCta: "Zakład Producenta (evminov.com)",
    shippingBadge: "100% Ubezpieczona Dostawa Międzynarodowa",
    shippingHeading: "Kompaktowe Opakowanie <=120 cm i Przejrzysta Odprawa",
    shippingBody:
      "Składane panele 2- i 3-częściowe podróżują we wzmocnionych paczkach poniżej 120 cm (100% ubezpieczenia na wypadek uszkodzenia w transporcie).",
    deMinimisLine: IS_CANADA
      ? "Przejrzysta faktura dla Kanady pod kodem HTS 9506.91.0030 (sprzęt kondycyjny wellness) — bez ukrytych dopłat."
      : "0% cła w UE dla kodu HS 9506.91.0030 na mocy umowy UE–Ukraina; w USA obowiązuje próg Section 321 ($800 de minimis).",
  },
  nl: {
    badge: "Authenticiteit & Fabrieksherkomst",
    heading: "Zo Herkent u een Origineel Evminov Board vs. Stugge Imitaties",
    subtitle:
      "De gepatenteerde elasticiteit van meerlaags Karpatisch grenenhout is niet na te bootsen met gewoon multiplex. Elke zending is volledig traceerbaar.",
    checks: [
      "Genummerd Fabriekspaspoort in de doos voor online registratie van de 1-jaar garantie",
      "Gegraveerd Evminov-embleem op gelamineerd Karpatisch grenen met stalen koppelingen",
      "Gepatenteerde gewatteerde Glisson-neklus & aluminium schuifslede standaard inbegrepen",
      "Rechtstreekse levering vanuit Oekraïne naar NL/BE/EU (5–12 werkdagen, 0% EU-invoerrecht HS 9506.91) en via onze Amerikaanse hub in Glendale, CA",
    ],
    portalCta: "Serienummer & Portaal Controleren",
    factoryCta: "Fabrieksoorsprong (evminov.com)",
    shippingBadge: "100% Verzekerde Internationale Verzending",
    shippingHeading: "Compacte <=120 cm Verpakking & Duidelijke Douanedocumentatie",
    shippingBody:
      "Opvouwbare 2- en 3-delige panelen reizen in verstevigde exportverpakking onder 120 cm (100% verzekerd voor gratis vervanging bij transportschade).",
    deMinimisLine: IS_CANADA
      ? "Duidelijke Canadese facturatie onder HTS 9506.91.0030 (wellness- en trainingsapparatuur)."
      : "0% EU-invoerrecht onder HS 9506.91.0030 (EU–Oekraïne-akkoord); voor VS-bestellingen geldt US Section 321 ($800 de minimis).",
  },
  uk: {
    badge: "Справжність і Заводський Паспорт",
    heading: "Як відрізнити оригінальний Профілактор Євмінова від підробок",
    subtitle:
      "Запатентована пружність багатошарової карпатської сосни не відтворюється у жорсткій будівельній фанері чи кустарних копіях.",
    checks: [
      "Номерний заводський Паспорт виробу в коробці з реєстрацією гарантії на 1 рік",
      "Фірмова кругла емблема Профілактора Євмінова та сталеві зʼєднувальні пластини без люфту",
      "Оригінальна мʼяка бавовняна петля Гліссона й алюмінієва каретка в комплекті",
      "Пряме постачання від київського виробництва (evminov.com) і хабу в Глендейлі, Каліфорнія",
    ],
    portalCta: "Портал і Реєстрація Паспорта",
    factoryCta: "Офіційний сайт у Києві (evminov.com)",
    shippingBadge: "100% Застрахована Доставка",
    shippingHeading: "Посилка до 120 см без переплат за негабарит і сюрпризів на митниці",
    shippingBody:
      "Розбірні моделі з 2 і 3 частин надійно пакуються у формат <=120 см із повним страхуванням на випадок пошкоджень у дорозі.",
    deMinimisLine: IS_CANADA
      ? "Прозорий інвойс для Канади за кодом HTS 9506.91.0030 (обладнання для фітнесу та підтримки спини) без прихованих зборів за фрахт."
      : "Індивідуальні замовлення в США до $800 проходять за правилом Section 321 (de minimis) з кодом HTS 9506.91.0030.",
  },
  ru: {
    badge: "Подлинность и Заводской Паспорт",
    heading: "Как отличить оригинальный Профилактор Евминова от подделок",
    subtitle:
      "Запатентованная упругость многослойной карпатской сосны не воспроизводится в жёстких фанерных копиях без расчёта прогиба.",
    checks: [
      "Номерной заводской Паспорт изделия внутри коробки для регистрации годовой гарантии",
      "Фирменная эмблема Профилактора Евминова и прецизионные стальные соединители",
      "Патентованная хлопковая петля Глиссона и алюминиевая каретка в базовом комплекте",
      "Прямая поставка от киевского производителя (evminov.com) и хаба в Глендейле, США",
    ],
    portalCta: "Портал и Проверка Гарантии",
    factoryCta: "Официальный сайт Киев (evminov.com)",
    shippingBadge: "100% Застрахованная Доставка",
    shippingHeading: "Компактная упаковка <=120 см без скрытых доплат за негабарит",
    shippingBody:
      "Разборные модели из 2 и 3 секций упакованы в усиленные короба до 120 см и полностью застрахованы на время пути.",
    deMinimisLine: IS_CANADA
      ? "Прозрачное оформление в Канаду по коду HTS 9506.91.0030 (оборудование для здоровья спины и фитнеса)."
      : "Персональные заказы в США до $800 проходят по US Section 321 (de minimis) с декларацией HTS 9506.91.0030.",
  },
};

export function FactoryPassportAuthenticityCard({ lang }: { lang: Locale }) {
  const c = PASSPORT_COPY[lang];

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:py-10">
      <div className="grid gap-6 rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-50 via-white to-teal-50/40 p-6 shadow-sm lg:grid-cols-12 lg:p-8">
        <div className="lg:col-span-7">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-emerald-900">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>{c.badge}</span>
          </span>
          <h2 className="mt-3 font-display text-2xl font-black text-slate-950 sm:text-3xl">
            {c.heading}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">{c.subtitle}</p>

          <ul className="mt-4 space-y-2 text-xs text-slate-700 sm:text-sm">
            {c.checks.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href={getLocalizedHref("/portal/", lang)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-950 px-4 py-2.5 text-xs font-extrabold text-white transition hover:bg-teal-800"
            >
              <span>{c.portalCta}</span>
            </Link>
            <a
              href="https://evminov.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-800 transition hover:border-teal-600 hover:text-teal-800"
            >
              <span>{c.factoryCta}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 lg:col-span-5">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <OptimizedImage
              src="/images/authentic/factory-passport-glisson-kit.jpg"
              alt={c.heading}
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
          </div>

          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/80 p-4 text-xs text-slate-800">
            <p className="inline-flex items-center gap-1.5 font-extrabold text-emerald-950">
              <PackageCheck className="h-4 w-4 text-emerald-700" />
              <span>{c.shippingBadge}</span>
            </p>
            <p className="mt-1 font-bold text-slate-950">{c.shippingHeading}</p>
            <p className="mt-1 leading-relaxed text-slate-700">{c.shippingBody}</p>
            <p className="mt-2 border-t border-emerald-200/80 pt-2 text-[11px] font-semibold text-teal-900">
              {c.deMinimisLine} • {SITE_CONFIG.address.city}, {SITE_CONFIG.address.state}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
