import Link from "next/link";
import { CheckCircle2, ExternalLink, PackageCheck, ShieldCheck } from "lucide-react";
import { Locale } from "@/i18n/types";
import { IS_CANADA, IS_EUROPE, IS_UKRAINE } from "@/lib/region-config";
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
      "Individual serial number on the bottom of every genuine board (matching the numbered Factory Passport inside the box) — the primary way to verify authenticity vs. knockoffs and activate the 1-year warranty",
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
      "Número de serie individual en la parte inferior de cada tabla original (coincide con el Pasaporte de Fábrica numerado en la caja) para distinguirla de imitaciones y activar la garantía de 1 año",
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
      "Numéro de série individuel sous le bas de chaque planche d'origine (correspondant au Passeport constructeur numéroté) — preuve directe d'authenticité contre les copies et activation de la garantie 1 an",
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
      "Individuelle Seriennummer an der Unterseite jedes originalen Boards (passend zum nummerierten Werkspass im Karton) — das wichtigste Echtheitsmerkmal gegen Fälschungen und für die 1-Jahres-Garantie",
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
      "Indywidualny numer seryjny na spodzie w dolnej części każdej oryginalnej deski (zgodny z numerowanym Paszportem Fabrycznym w pudełku) — główna cecha odróżniająca oryginał od podróbek i podstawa 1-rocznej gwarancji",
      "Tłoczone okrągłe godło Jewminowa na klejonej belce z karpackiej sosny i stalowe łączniki",
      "Opatentowana bawełniana Pętla Glissona oraz aluminiowy wózek przesuwny w zestawie",
      "Bezpośrednia dostawa z warsztatu na Ukrainie (1–2 tygodnie do Polski i UE, 0% cła UE dla HS 9506.91) oraz przez hub w Glendale, CA",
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
      "Individueel serienummer aan de onderkant onderaan elk origineel board (komt overeen met het genummerde Fabriekspaspoort in de doos) — het belangrijkste echtheidskenmerk tegen imitaties en voor 1 jaar garantie",
      "Gegraveerd Evminov-embleem op gelamineerd Karpatisch grenen met stalen koppelingen",
      "Gepatenteerde gewatteerde Glisson-neklus & aluminium schuifslede standaard inbegrepen",
      "Rechtstreekse levering vanuit Oekraïne naar NL/BE/EU (1–2 weken, 0% EU-invoerrecht HS 9506.91) en via onze Amerikaanse hub in Glendale, CA",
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
      "Індивідуальний серійний номер у нижній частині кожної дошки (збігається з номерним заводським Паспортом у коробці) — головна ознака оригіналу, що відрізняє Профілактор від підробок, для гарантії 1 рік",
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
      "Индивидуальный серийный номер в нижней части каждой доски (совпадает с номерным заводским Паспортом в коробке) — главный признак оригинала для защиты от подделок и регистрации гарантии 1 год",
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

const EU_PASSPORT_OVERRIDES: Partial<Record<Locale, { check4: string; deMinimisLine: string; footerLoc: string }>> = {
  en: {
    check4: "Direct workshop dispatch from Ukraine across 27 EU countries, UK & Switzerland (1–2 weeks)",
    deMinimisLine: "0% EU customs duty on wooden spine conditioning equipment (HS 9506.91) under the EU–Ukraine Free Trade Agreement + itemized EUR invoice.",
    footerLoc: "Europe Direct • +380 98 900 92 93",
  },
  de: {
    check4: "Direktversand ab Werk aus der Ukraine nach Deutschland, Österreich, Schweiz & EU (1–2 Wochen)",
    deMinimisLine: "0 % EU-Zoll auf Holz-Konditionierungsgeräte (HS 9506.91) gemäß EU–Ukraine-Abkommen + aufgeschlüsselte EUR-Rechnung.",
    footerLoc: "Europa Direkt • +380 98 900 92 93",
  },
  pl: {
    check4: "Bezpośrednia wysyłka z warsztatu na Ukrainie do Polski i 27 krajów UE w 1–2 tygodnie",
    deMinimisLine: "0% cła UE dla sprzętu sportowo-kondycyjnego (HS 9506.91) w ramach umowy UE–Ukraina + imienna faktura EUR.",
    footerLoc: "Europa Direct • +380 98 900 92 93",
  },
  nl: {
    check4: "Rechtstreekse levering vanuit de fabriek in Oekraïne naar Nederland, België en EU (1–2 weken)",
    deMinimisLine: "0% EU-invoerrecht op houten conditie-apparatuur (HS 9506.91) onder EU–Oekraïne-akkoord + EUR-factuur.",
    footerLoc: "Europa Direct • +380 98 900 92 93",
  },
  fr: {
    check4: "Expédition directe depuis l'atelier en Ukraine vers la France, Belgique, Suisse et UE (1–2 semaines)",
    deMinimisLine: "0 % de droits de douane UE (SH 9506.91, accord UE–Ukraine) + facture commerciale EUR détaillée.",
    footerLoc: "Europe Direct • +380 98 900 92 93",
  },
  es: {
    check4: "Envío directo desde fábrica en Ucrania hacia España y toda la UE (1–2 semanas)",
    deMinimisLine: "0% de arancel aduanero UE (HS 9506.91, acuerdo UE–Ucrania) + factura comercial detallada en EUR.",
    footerLoc: "Europa Direct • +380 98 900 92 93",
  },
  uk: {
    check4: "Пряма доставка з виробництва в Україні по всій Європі та Британії за 1–2 тижні",
    deMinimisLine: "0% ввізного мита в ЄС (HS 9506.91 за угодою Україна–ЄС) + іменний інвойс у EUR.",
    footerLoc: "Європа Direct • +380 98 900 92 93",
  },
  ru: {
    check4: "Прямая доставка с производства из Украины по всей Европе и Британии за 1–2 недели",
    deMinimisLine: "0% ввозной пошлины в ЕС (HS 9506.91 по соглашению ЕС–Украина) + именной инвойс в EUR.",
    footerLoc: "Европа Direct • +380 98 900 92 93",
  },
};

const UA_PASSPORT_OVERRIDES: Record<"uk" | "ru", { check4: string; shippingHeading: string; shippingBody: string; deMinimisLine: string; footerLoc: string }> = {
  uk: {
    check4: "Пряме відвантаження з виробництва в Києві безпосередньо по всій Україні (без посередників)",
    shippingHeading: "Нова Пошта (3–5 роб. днів) або Самовивіз у Києві й Одесі",
    shippingBody: "Цільний Профілактор з 1 частини (9 550 ₴) та розбірні моделі (2 або 3 секції) надійно пакуються та страхуються на повну вартість.",
    deMinimisLine: "Офіційний Патент України 27976 • Гарантія виробника 1 рік • Накладений платіж або ФОП",
    footerLoc: "Київ / Одеса, Україна",
  },
  ru: {
    check4: "Прямая отгрузка с производства в Киеве напрямую по всей Украине (без посредников)",
    shippingHeading: "Новая Почта (3–5 раб. дней) или Самовывоз в Киеве и Одессе",
    shippingBody: "Цельный Профилактор из 1 части (9 550 ₴) и разборные модели (2 или 3 секции) надёжно упаковываются и страхуются на полную стоимость.",
    deMinimisLine: "Официальный Патент Украины 27976 • Гарантия производителя 1 год • Наложенный платёж или ФОП",
    footerLoc: "Киев / Одесса, Украина",
  },
};

export function FactoryPassportAuthenticityCard({ lang }: { lang: Locale }) {
  const base = PASSPORT_COPY[lang];
  const euOv = IS_EUROPE ? EU_PASSPORT_OVERRIDES[lang] ?? EU_PASSPORT_OVERRIDES.en : undefined;
  const uaOv = IS_UKRAINE ? UA_PASSPORT_OVERRIDES[lang === "ru" ? "ru" : "uk"] : undefined;
  const c: PassportCopy = uaOv
    ? {
        ...base,
        checks: [...base.checks.slice(0, 3), uaOv.check4],
        shippingHeading: uaOv.shippingHeading,
        shippingBody: uaOv.shippingBody,
        deMinimisLine: uaOv.deMinimisLine,
      }
    : euOv
    ? {
        ...base,
        checks: [...base.checks.slice(0, 3), euOv.check4],
        deMinimisLine: euOv.deMinimisLine,
      }
    : base;
  const footerLocation = uaOv
    ? uaOv.footerLoc
    : euOv
    ? euOv.footerLoc
    : `${SITE_CONFIG.address.city}, ${SITE_CONFIG.address.state}`;

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:py-10">
      <div className="grid grid-cols-1 gap-6 rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-50 via-white to-teal-50/40 p-6 shadow-sm lg:grid-cols-12 lg:p-8">
        <div className="min-w-0 lg:col-span-7">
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
              href={`${getLocalizedHref("/portal/", lang)}?tab=warranty`}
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

        <div className="flex min-w-0 flex-col justify-between gap-4 lg:col-span-5">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-slate-200 bg-[#F4F7F9]">
            <OptimizedImage
              src="/images/authentic/factory-passport-glisson-kit.jpg"
              alt={c.heading}
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-contain p-2"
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
              {c.deMinimisLine} • {footerLocation}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
