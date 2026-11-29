import { Locale } from "@/i18n/types";
import { IS_CANADA } from "@/lib/region-config";
import type { GuideItem } from "@/data/guides";
import type { ComparisonPageData } from "@/data/comparisons";

export type RegionalSilo = "guide" | "comparison" | "condition" | "product";

export interface RegionalBriefFaq {
  q: string;
  a: string;
}

export interface RegionalMarketBriefData {
  badge: string;
  heading: string;
  intro: string;
  bullets: string[];
  provenanceLine: string;
  benefitsCtaLabel: string;
  shippingCtaLabel: string;
  regionalFaqs: RegionalBriefFaq[];
}

const BENEFITS_TOKEN: Record<Locale, string> = {
  en: "Extended Health / HSA",
  es: "Seguro Extendido / HSA",
  fr: "Assurances Collectives / ARC",
  de: "Zusatzversicherung / HSA",
  pl: "Extended Health / HSA",
  nl: "Extended Health / HSA",
  uk: "Extended Health / CRA",
  ru: "Extended Health / CRA",
};

/**
 * Rewrites residual US-specific strings when rendering inside the Canadian build (`IS_CANADA === true`)
 * while preserving authentic US terms on `evminovusa.com`.
 */
export function regionalizeBodyText(text: string, lang: Locale): string {
  if (!IS_CANADA || !text) return text;
  return text
    .replace(/support@evminovusa\.com/gi, "support@evminovcanada.com")
    .replace(/orders@evminovusa\.com/gi, "orders@evminovcanada.com")
    .replace(/\$455–\$510\s*USD\s*\(\$620–\$735\s*CAD\)/gi, "$620–$735 CAD")
    .replace(/\$455–\$510\s*USD/gi, "$620–$735 CAD")
    .replace(/\$455–\$630/gi, "$620–$835 CAD")
    .replace(/\+\$275\b/g, "+$395 CAD")
    .replace(/\(\$275(?:\s*USD)?\)/gi, "($395 CAD)")
    .replace(/\(275\s*\$\)/g, "(395 $ CAD)")
    .replace(/\bHSA\s*\/\s*FSA\b/gi, BENEFITS_TOKEN[lang]);
}

function getZoneFocusTag(slug: string, lang: Locale): string {
  const s = slug.toLowerCase();
  const isCervical =
    s.includes("neck") ||
    s.includes("glisson") ||
    s.includes("cervical") ||
    s.includes("dentist") ||
    s.includes("software") ||
    s.includes("thoracic") ||
    s.includes("y-strap");
  const isAthletic =
    s.includes("athlete") ||
    s.includes("lifter") ||
    s.includes("reverse-hyper") ||
    s.includes("dead-hang") ||
    s.includes("veteran") ||
    s.includes("pilates");

  if (isCervical) {
    const map: Record<Locale, string> = {
      en: "Every board includes the cotton-padded Glisson Cervical Loop FREE for calm 8°–12° neck & upper-back unwinding.",
      es: "Cada tabla incluye GRATIS el Lazo Cervical de Glisson acolchado para descarga suave de cuello y espalda alta a 8°–12°.",
      fr: "Chaque planche inclut GRATUITEMENT la Boucle Cervicale de Glisson matelassée pour la nuque et le haut du dos à 8°–12°.",
      de: "Jedes Board enthält GRATIS die gepolsterte Glisson-Schlaufe für sanfte HWS- & Schultergürtel-Entlastung bei 8°–12°.",
      pl: "Każda deska zawiera GRATIS wyściełaną pętlę Glissona do łagodnego odciążenia szyi i obręczy barkowej pod kątem 8°–12°.",
      nl: "Elk bord wordt GRATIS geleverd met de gevoerde Glisson-neklus voor zachte nek- en schouderontlasting onder 8°–12°.",
      uk: "Кожна дошка БЕЗКОШТОВНО комплектується бавовняною Петлею Гліссона для делікатного шийного витяжіння 8°–12°.",
      ru: "Каждая доска БЕСПЛАТНО комплектуется хлопковой Петлёй Глиссона для деликатной шейной разгрузки 8°–12°.",
    };
    return map[lang];
  }

  if (isAthletic) {
    const map: Record<Locale, string> = {
      en: "Users over 100 kg (220 lbs) or 6'4\" can select the Reinforced Wide 30 cm deck (rated up to 330 lbs / 150 kg & 6'9\").",
      es: "Quienes superen 100 kg (220 lbs) o 1,93 m pueden elegir el modelo Reforzado Ancho de 30 cm (hasta 150 kg / 330 lbs).",
      fr: "Les gabarits de plus de 100 kg (220 lbs) ou 1,93 m choisissent la largeur Renforcée 30 cm (homologuée 150 kg / 330 lbs).",
      de: "Personen über 100 kg (220 lbs) oder 1,93 m wählen das verstärkte 30-cm-Wide-Board (belastbar bis 150 kg / 330 lbs).",
      pl: "Osoby powyżej 100 kg (220 lbs) lub 193 cm mogą wybrać Wzmocnioną Szeroką wersję 30 cm (udźwig do 150 kg / 330 lbs).",
      nl: "Gebruikers boven 100 kg (220 lbs) of 1,93 m kiezen voor het Versterkte Brede model van 30 cm (belastbaar tot 150 kg / 330 lbs).",
      uk: "Користувачі вагою понад 100 кг або вище 193 см обирають Посилену Широку 30 см панель (витримує до 150 кг).",
      ru: "Пользователи тяжелее 100 кг или выше 193 см выбирают Усиленную Широкую 30 см панель (нагрузка до 150 кг).",
    };
    return map[lang];
  }

  const map: Record<Locale, string> = {
    en: "Standard 26 cm fits adults up to 100 kg (220 lbs) and 6'4\"; choose 3-Piece (230–245 cm) for full lumbar glide or 2-Piece for tight closets.",
    es: "El ancho Estándar 26 cm cubre hasta 100 kg (220 lbs); elige 3 Piezas (230–245 cm) para recorrido completo o 2 Piezas compacta.",
    fr: "La largeur Standard 26 cm convient jusqu'à 100 kg (220 lbs) ; optez pour la 3 Pièces (230–245 cm) ou la 2 Pièces compacte.",
    de: "Standard 26 cm passt bis 100 kg (220 lbs); wählen Sie 3-teilig (230–245 cm) für volle Länge oder 2-teilig für kompakte Räume.",
    pl: "Standardowe 26 cm pasuje do 100 kg (220 lbs) i 193 cm; wybierz 3-częściową (230–245 cm) dla pełnego zakresu lub kompaktową 2-częściową.",
    nl: "Standaard 26 cm is geschikt tot 100 kg (220 lbs) en 1,93 m; kies 3-delig (230–245 cm) voor volledige lengte of 2-delig voor compacte ruimtes.",
    uk: "Стандартна ширина 26 см підходить до 100 кг і 193 см; обирайте 3-секційну (230–245 см) для повного ходу або компактну 2-секційну.",
    ru: "Стандартная ширина 26 см подходит до 100 кг и 193 см; выбирайте 3-секционную (230–245 см) или компактную 2-секционную.",
  };
  return map[lang];
}

export function getRegionalMarketBrief(opts: {
  silo: RegionalSilo;
  slug: string;
  lang: Locale;
}): RegionalMarketBriefData {
  const { lang, slug } = opts;
  const zoneFocus = getZoneFocusTag(slug, lang);

  if (IS_CANADA) {
    const copy: Record<Locale, Omit<RegionalMarketBriefData, "provenanceLine">> = {
      en: {
        badge: "🇨🇦 Canada Buyer, Extended Health & CRA Line 33099 Brief",
        heading: "Canadian Ownership, CAD Pricing & Benefits Guide",
        intro:
          "Ordered on evminovcanada.com in Canadian dollars ($620 CAD 2-Piece / $635 CAD 3-Piece Standard; $705–$735 CAD Reinforced Wide), every board ships in compact <=120 cm demountable panels across all 10 provinces and 3 territories (~2 weeks tracked courier) under General Wellness tariff HS 9506.91.",
        bullets: [
          "Canadian Benefits & CRA Tax Credit: Includes an itemized wellness receipt + printable note template for Sun Life, Manulife, Canada Life, Desjardins, Blue Cross, or CRA Line 33099 Medical Expense Tax Credit claims (requires a practitioner's written prescription/order; only unreimbursed portions qualify on Line 33099).",
          "Canadian Condo & Clinic Math: Ideal for concrete or steel-stud Toronto, Montréal, and Vancouver condos when paired with the no-drill 4-Piece Ladder Stand ($395 CAD), while beating $110–$165 CAD per-visit neurovertebral clinic fees not covered by OHIP, RAMQ, MSP, or AHCIP.",
          zoneFocus,
        ],
        benefitsCtaLabel: "Open Canada Benefits & LMN Builder",
        shippingCtaLabel: "Check Provincial Delivery Times",
        regionalFaqs: [
          {
            q: "Can I claim an Evminov Board through Sun Life, Manulife, or CRA Line 33099 in Canada?",
            a: "Eligibility depends on your private Extended Health plan booklet and CRA rules. Many Canadians submit our itemized wellness receipt alongside a physician's written prescription/letter to Extended Health or Health Spending Accounts (HSA), and only claim any remaining unreimbursed out-of-pocket expense on CRA Line 33099.",
          },
          {
            q: "How do Canadian condo renters install the Evminov Board without drilling concrete walls?",
            a: "Every demountable board pairs seamlessly with our freestanding 4-Piece Demountable Ladder Stand (max 123 cm, no wall drilling required) for concrete or steel-stud condos across Ontario, Quebec, BC, and Alberta.",
          },
        ],
      },
      es: {
        badge: "🇨🇦 Guía para Canadá: Precios CAD, Seguros y CRA Línea 33099",
        heading: "Compra en Canadá, Seguro Extendido y Crédito Fiscal CRA",
        intro:
          "En evminovcanada.com pagas en dólares canadienses ($620 CAD 2 Piezas / $635 CAD 3 Piezas Estándar; $705–$735 CAD Ancha) con envío rastreado (~2 semanas) a las 10 provincias y 3 territorios bajo código HS 9506.91.",
        bullets: [
          "Beneficios y CRA Línea 33099: Recibes factura detallada + plantilla médica para Sun Life, Manulife, Canada Life, Desjardins, Blue Cross o el crédito CRA Line 33099 (requiere orden médica escrita; solo aplica la parte no reembolsada).",
          "Apartamentos en Canadá y Ahorro: El Soporte-Escalera de 4 Piezas sin taladro ($395 CAD) funciona en condominios de concreto en Toronto, Montreal o Vancouver y evita sesiones clínicas de $110–$165 CAD no cubiertas por OHIP/RAMQ.",
          zoneFocus,
        ],
        benefitsCtaLabel: "Abrir Generador de Recibo Canadá",
        shippingCtaLabel: "Ver Tiempos por Provincia",
        regionalFaqs: [
          {
            q: "¿Puedo reembolsar la tabla Evminov con Sun Life, Manulife o CRA Línea 33099 en Canadá?",
            a: "Depende de tu póliza privada y requisitos de la CRA. Muchos compradores presentan nuestra factura detallada junto con prescripción médica escrita para Extended Health o HSA y reclaman el saldo no cubierto en la Línea 33099.",
          },
          {
            q: "¿Cómo se instala en condominios de concreto o acero en Canadá?",
            a: "Puedes añadir el Soporte-Escalera desmontable de 4 piezas sin perforar paredes ni pedir permiso al edificio.",
          },
        ],
      },
      fr: {
        badge: "🇨🇦 Guide Canada & Québec : Prix CAD, Assurances & Crédit ARC (Ligne 33099)",
        heading: "Achat au Canada, Assurances Collectives & Décompression au Québec",
        intro:
          "Commandée sur evminovcanada.com en dollars canadiens (620 $ CAD 2 Pièces / 635 $ CAD 3 Pièces Standard ; 705–735 $ CAD Large), chaque planche arrive en sections compactes (≤120 cm) dans les 10 provinces et 3 territoires en ~2 semaines (tarif bien-être SH 9506.91).",
        bullets: [
          "Assurances Collectives & Crédits d'Impôt (ARC Ligne 33099 / Revenu Québec) : Facture détaillée et modèle d'ordonnance inclus pour Sun Life, Manuvie, Desjardins, Canada-Vie ou Croix Bleue (sujet aux clauses du contrat et à une prescription écrite ; seule la part non remboursée s'applique aux crédits fiscaux).",
          "Alternative Économique aux Cliniques du Québec : Évitez des forfaits SpineMED à 110–165 $ CAD/séance (non couverts par la RAMQ ou l'OHIP). Pour les condos en béton à Montréal ou Toronto, ajoutez le Support-Échelle 4 Pièces sans perçage (395 $ CAD).",
          zoneFocus,
        ],
        benefitsCtaLabel: "Générer Mon Modèle d'Attestation Canada",
        shippingCtaLabel: "Délais de Livraison au Canada",
        regionalFaqs: [
          {
            q: "La planche Evminov est-elle admissible chez Desjardins, Sun Life, Manuvie ou à l'ARC (Ligne 33099) ?",
            a: "L'admissibilité dépend de votre contrat d'assurance collective et des règles fiscales. Avec une ordonnance écrite de votre médecin, notre facture détaillée sert aux demandes d'assurance ou HSA, et la portion non remboursée peut être examinée pour la Ligne 33099.",
          },
          {
            q: "Comment installer la planche dans un condo ou logement locatif au Québec sans percer le béton ?",
            a: "Notre Support-Échelle autoportant en 4 pièces (max 123 cm) repose au sol sans aucun perçage mural tout en offrant exactement la même biomécanique.",
          },
        ],
      },
      de: {
        badge: "🇨🇦 Kanada-Info: CAD-Preise, Zusatzversicherung & CRA Line 33099",
        heading: "Bestellung in Kanada, Extended Health & Lieferzeiten",
        intro:
          "Auf evminovcanada.com bestellen Sie direkt in CAD ($620 CAD 2-teilig / $635 CAD 3-teilig Standard; $705–$735 CAD Wide) mit kompaktem Versand (≤120 cm) in alle 10 kanadischen Provinzen und 3 Territorien in ca. 2 Wochen (HS 9506.91).",
        bullets: [
          "Kanadische Leistungen & CRA Line 33099: Aufgeschlüsselte Quittung & Arztvorlage für Sun Life, Manulife, Canada Life, Desjardins, Blue Cross oder den CRA Medical Expense Tax Credit (schriftliches Rezept erforderlich; nur nicht erstattete Eigenanteile).",
          "Kanadische Eigentumswohnungen & Klinikkosten: Ideal mit bohrungsfreiem 4-teiligem Leiterständer ($395 CAD) für Betonwände in Toronto/Montréal/Vancouver — spart $110–$165 CAD pro Kliniktermin außerhalb von OHIP/RAMQ.",
          zoneFocus,
        ],
        benefitsCtaLabel: "Kanada-Nachweis & Formular öffnen",
        shippingCtaLabel: "Lieferzeiten pro Provinz prüfen",
        regionalFaqs: [
          {
            q: "Wird das Evminov Board in Kanada von Sun Life, Manulife oder CRA Line 33099 anerkannt?",
            a: "Die Erstattung richtet sich nach Ihrem persönlichen Tarif und den CRA-Vorgaben. Mit einem schriftlichen ärztlichen Rezept lassen sich unsere Belege für Extended Health / HSA sowie nicht erstattete Restbeträge für Line 33099 nutzen.",
          },
          {
            q: "Wie montiert man das Board in kanadischen Beton-Condos ohne Bohren?",
            a: "Unser freistehender 4-teiliger Leiterständer (max. 123 cm) funktioniert komplett ohne Wandbohrungen in Miet- und Eigentumswohnungen.",
          },
        ],
      },
      pl: {
        badge: "🇨🇦 Poradnik dla Kanady: Ceny CAD, Extended Health i CRA Line 33099",
        heading: "Zakup w Kanadzie, Ubezpieczenie i Dostawa we Wszystkich Prowincjach",
        intro:
          "Na evminovcanada.com zamawiasz bezpośrednio w CAD ($620 CAD 2-częściowa / $635 CAD 3-częściowa Standard; $705–$735 CAD Szeroka 30 cm) z kompaktową wysyłką (≤120 cm) do wszystkich 10 prowincji i 3 terytoriów (~2 tygodnie, kod HS 9506.91).",
        bullets: [
          "Kanadyjskie Świadczenia i CRA Line 33099: Szczegółowy rachunek oraz wzór zlecenia dla Sun Life, Manulife, Canada Life, Desjardins, Blue Cross lub ulgi CRA Line 33099 (wymagane pisemne zalecenie lekarskie; odliczeniu podlega wyłącznie nierefundowana część).",
          "Mieszkania Condo w Kanadzie i Koszty Klinik: Z 4-częściowym wolnostojącym stojakiem bez wiercenia ($395 CAD) zamontujesz deskę w betonowych condo w Toronto, Montrealu czy Vancouver, oszczędzając na wizytach ($110–$165 CAD/sesja poza OHIP/RAMQ).",
          zoneFocus,
        ],
        benefitsCtaLabel: "Otwórz Generator Pokwitowania Kanada",
        shippingCtaLabel: "Sprawdź Czas Dostawy wg Prowincji",
        regionalFaqs: [
          {
            q: "Czy Deskę Jewminowa można rozliczyć w Sun Life, Manulife lub CRA Line 33099?",
            a: "Kwalifikowalność zależy od zasad konkretnej polisy Extended Health oraz przepisów CRA. Wielu klientów w Kanadzie składa naszą szczegółową fakturę wraz z pisemnym skierowaniem od lekarza do ubezpieczyciela/HSA, a nierefundowaną kwotę wykazuje w pozycji CRA Line 33099.",
          },
          {
            q: "Jak zamontować deskę w kanadyjskim condo bez wiercenia w betonie?",
            a: "Wybierz nasz rozkładany 4-częściowy stojak wolnostojący (maks. 123 cm), który nie wymaga żadnego wiercenia w ścianie.",
          },
        ],
      },
      nl: {
        badge: "🇨🇦 Canada Gids: CAD-Prijzen, Extended Health & CRA Line 33099",
        heading: "Bestellen in Canada, Aanvullende Verzekering & Provinciale Levering",
        intro:
          "Op evminovcanada.com bestelt u direct in CAD ($620 CAD 2-delig / $635 CAD 3-delig Standaard; $705–$735 CAD Versterkt Breed) met compacte verzending (≤120 cm) naar alle 10 provincies en 3 territoria (~2 weken, HS 9506.91).",
        bullets: [
          "Canadese Vergoedingen & CRA Line 33099: Inclusief gespecificeerde wellness-factuur en voorbeeldbrief voor Sun Life, Manulife, Canada Life, Desjardins, Blue Cross of CRA Line 33099 (schriftelijk voorschrift vereist; alleen niet-vergoede kosten komen in aanmerking).",
          "Canadese Condos & Kliniekbesparing: Perfect met de boorvrije 4-delige ladderstandaard ($395 CAD) voor betonnen appartementen in Toronto, Montréal en Vancouver — bespaar op sessies van $110–$165 CAD buiten OHIP/RAMQ.",
          zoneFocus,
        ],
        benefitsCtaLabel: "Open Canada Vergoedings- & LMN-Hulp",
        shippingCtaLabel: "Bekijk Levertijden per Provincie",
        regionalFaqs: [
          {
            q: "Komt het Evminov-bord in aanmerking voor Sun Life, Manulife of CRA Line 33099?",
            a: "Vergoeding hangt af van uw polisvoorwaarden en CRA-regels. Veel Canadese kopers dienen onze gespecificeerde factuur met een schriftelijk medisch voorschrift in bij hun Extended Health / HSA en geven het niet-vergoede deel op bij CRA Line 33099.",
          },
          {
            q: "Hoe plaats ik het bord in een Canadees appartement zonder in beton te boren?",
            a: "Combineer elk demonteerbaar bord met onze vrijstaande 4-delige ladderstandaard (max. 123 cm) zonder enig boorwerk.",
          },
        ],
      },
      uk: {
        badge: "🇨🇦 Для Покупців у Канаді: Ціни в CAD, Extended Health і CRA Line 33099",
        heading: "Доставка по Канаді, Страхування та Податковий Кредит CRA",
        intro:
          "На evminovcanada.com ціни вказано в канадських доларах ($620 CAD 2-секційна / $635 CAD 3-секційна Стандарт; $705–$735 CAD Широка 30 см). Компактна доставка (≤120 см) у всі 10 провінцій і 3 території займає ~2 тижні за кодом HS 9506.91.",
        bullets: [
          "Extended Health та CRA Line 33099: Надаємо деталізований чек і шаблон направлення для Sun Life, Manulife, Canada Life, Desjardins, Blue Cross чи податкового кредиту CRA Line 33099 (потрібне письмове призначення лікаря; для CRA — лише некомпенсована частина витрат).",
          "Для Кондо й Економії на Клініках Канади: У бетонних кондо Торонто, Монреаля, Ванкувера й Калгарі дошку легко ставити на підлогову стійку без свердління ($395 CAD), заощаджуючи на сеансах у клініках ($110–$165 CAD/візит, не покритих OHIP/RAMQ).",
          zoneFocus,
        ],
        benefitsCtaLabel: "Створити Шаблон для Страховки Канади",
        shippingCtaLabel: "Терміни Доставки по Провінціях",
        regionalFaqs: [
          {
            q: "Чи можна подати Профілактор Євмінова через Sun Life, Manulife або CRA Line 33099 у Канаді?",
            a: "Умови залежать від вашого конкретного полісу Extended Health та правил CRA. Багато клієнтів у Канаді подають наш деталізований інвойс разом із письмовим рецептом лікаря до страховки/HSA, а невідшкодований залишок включають у CRA Line 33099.",
          },
          {
            q: "Як встановити дошку в канадському кондо чи орендованій квартирі без свердління бетону?",
            a: "Додайте розбірну підлогову стійку-драбинку з 4 частин (висота 123 см) — вона не потребує жодного отвору в стінах.",
          },
        ],
      },
      ru: {
        badge: "🇨🇦 Для Покупателей в Канаде: Цены в CAD, Extended Health и CRA Line 33099",
        heading: "Доставка по Канаде, Страховка и Налоговый Вычет CRA",
        intro:
          "На evminovcanada.com все цены указаны в канадских долларах ($620 CAD 2-секционная / $635 CAD 3-секционная Стандарт; $705–$735 CAD Широкая 30 см). Компактная доставка (≤120 см) во все 10 провинций и 3 территории занимает ~2 недели по коду HS 9506.91.",
        bullets: [
          "Extended Health и CRA Line 33099: Вы получаете детальный инвойс и шаблон направления для Sun Life, Manulife, Canada Life, Desjardins, Blue Cross или вычета CRA Line 33099 (нужно письменное назначение врача; для CRA учитывается только невозмещённый остаток).",
          "Для Кондо и Экономии на Клиниках Канады: В бетонных кондо Торонто, Монреаля, Ванкувера и Калгари доску легко ставить на напольную стойку без сверления ($395 CAD), экономя на сеансах ($110–$165 CAD/визит, не покрываемых OHIP/RAMQ).",
          zoneFocus,
        ],
        benefitsCtaLabel: "Создать Шаблон для Страховки Канады",
        shippingCtaLabel: "Сроки Доставки по Провинциям",
        regionalFaqs: [
          {
            q: "Можно ли компенсировать Доску Евминова через Sun Life, Manulife или CRA Line 33099 в Канаде?",
            a: "Условия зависят от вашего полиса Extended Health и правил CRA. С письменным назначением от врача наш детализированный счёт подаётся в страховку/HSA, а невозмещённая часть — на строку CRA Line 33099.",
          },
          {
            q: "Как установить доску в канадском кондо без сверления бетонных стен?",
            a: "Добавьте разборную напольную стойку-лесенку из 4 частей (до 123 см) — она не требует сверления стен.",
          },
        ],
      },
    };

    const localized = copy[lang];
    return {
      ...localized,
      provenanceLine:
        "Evminov Methodology (Since 1996 • 30 Years) • US Patent 6,869,387 B2 • EU Patent EP 1 038 512 B1 • General Wellness Equipment (HS 9506.91) • 1-Year Warranty & 60-Day Home Trial",
    };
  }

  // US Store (evminovusa.com)
  const usCopy: Record<Locale, Omit<RegionalMarketBriefData, "provenanceLine">> = {
    en: {
      badge: "🇺🇸 USA Buyer, HSA/FSA Tax Savings & Glendale Hub Brief",
      heading: "US Ownership, Pre-Tax HSA/FSA (~25%–35%) & 50-State Delivery",
      intro:
        "Ordered on evminovusa.com in USD ($455 2-Piece / $480 3-Piece Standard; $495–$510 Reinforced Wide), every board ships across all 50 US states in compact <=120 cm courier packages (~2 weeks) as General Wellness Equipment (HTS 9506.91.0030) supported by our Glendale, CA hub.",
      bullets: [
        "IRS Pub 502 HSA/FSA Eligibility & Dec 31 FSA Deadline: Save an estimated ~25%–35% pre-tax when backed by a Letter of Medical Necessity (LMN) from your US physician, chiropractor, or PT (subject to plan administrator approval).",
        "US Wall Mounting & Clinic ROI: Installs in ~15 minutes onto a single standard 16\" US drywall wood stud—or pairs with our drill-free 4-Piece Ladder Stand ($275)—and pays for itself vs. 3–5 US clinic traction sessions ($100–$225/visit).",
        zoneFocus,
      ],
      benefitsCtaLabel: "Build Free US HSA/FSA LMN Template",
      shippingCtaLabel: "Check Your US State Transit",
      regionalFaqs: [
        {
          q: "How do US buyers save ~25%–35% pre-tax with HSA or FSA funds?",
          a: "Request a Letter of Medical Necessity (LMN) from your US physician, physical therapist, or chiropractor recommending home spine unloading equipment (HTS 9506.91.0030), then submit your itemized evminovusa.com invoice for plan reimbursement (subject to plan approval).",
        },
        {
          q: "Does the Evminov Board mount safely on standard 16-inch US drywall studs?",
          a: "Yes — every board includes a heavy-duty steel wall bracket rated over 400 lbs and lag screws for one solid 2x4 stud, or renters can add our freestanding 4-Piece Ladder Stand ($275 USD) with zero wall drilling.",
        },
      ],
    },
    es: {
      badge: "🇺🇸 Guía para EE. UU.: Precios USD, Ahorro HSA/FSA y Envío 50 Estados",
      heading: "Compra en Estados Unidos, Reembolso HSA/FSA (~25%–35%) y Montaje 16\"",
      intro:
        "En evminovusa.com ordenas en dólares estadounidenses ($455 2 Piezas / $480 3 Piezas Estándar; $495–$510 Ancha) con envío rastreado (~2 semanas) a los 50 estados bajo clasificación HTS 9506.91.0030 y soporte desde Glendale, CA.",
      bullets: [
        "Ahorro Fiscal HSA/FSA y Cierre del 31 de Diciembre: Muchos clientes en EE. UU. ahorran ~25%–35% antes de impuestos presentando la Carta de Necesidad Médica (LMN) de su médico y nuestra factura detallada (sujeto a aprobación del plan).",
        "Paredes de EE. UU. y Clínicas: Incluye herraje para vigas de madera de 16\" tras tablaroca—o añade el Soporte Sin Taladro ($275 USD)—y se amortiza frente a 3–5 citas clínicas en EE. UU. ($100–$225 USD/sesión).",
        zoneFocus,
      ],
      benefitsCtaLabel: "Crear Plantilla LMN HSA/FSA Gratis",
      shippingCtaLabel: "Ver Envío en Los 50 Estados",
      regionalFaqs: [
        {
          q: "¿Cómo usar fondos HSA o FSA antes de fin de año en EE. UU.?",
          a: "Solicita a tu médico o fisioterapeuta una Carta de Necesidad Médica (LMN) para equipo de descarga espinal en casa (HTS 9506.91.0030) y presenta nuestra factura detallada de evminovusa.com ante tu administrador.",
        },
        {
          q: "¿Se monta con seguridad en paredes estándar de EE. UU. (drywall con vigas a 16\")?",
          a: "Sí: incluye soporte de acero para más de 400 lbs o puedes elegir nuestro Soporte-Escalera independiente de 4 piezas ($275 USD) sin perforar paredes.",
        },
      ],
    },
    fr: {
      badge: "🇺🇸 Guide USA : Prix USD, Économie HSA/FSA (~30%) & Livraison 50 États",
      heading: "Commande aux États-Unis, Reçu HSA/FSA & Fixation Montants 16\"",
      intro:
        "Sur evminovusa.com, commandez en USD (455 $ 2 Pièces / 480 $ 3 Pièces Standard ; 495–510 $ Large) avec livraison suivie (~2 semaines) dans les 50 États américains (tarif HTS 9506.91.0030) et support basé à Glendale, Californie.",
      bullets: [
        "HSA / FSA avant impôts (Échéance 31 déc.) : Économisez ~25 %–35 % avec une Lettre de Nécessité Médicale (LMN) de votre professionnel de santé américain et notre facture détaillée.",
        "Cloisons US & Coût Clinique : Kit inclus pour montants bois US 16\" (ou Support-Échelle sans perçage à 275 $ USD) ; amorti face à 3–5 séances en clinique US (100–225 $/visite).",
        zoneFocus,
      ],
      benefitsCtaLabel: "Créer Mon Modèle LMN HSA/FSA",
      shippingCtaLabel: "Vérifier le Délai par État US",
      regionalFaqs: [
        {
          q: "Comment fonctionne le remboursement HSA/FSA aux États-Unis ?",
          a: "Avec une Lettre de Nécessité Médicale (LMN) de votre médecin et la facture détaillée d'evminovusa.com (HTS 9506.91.0030), votre gestionnaire HSA/FSA examine le remboursement avant impôts.",
        },
        {
          q: "La fixation convient-elle aux murs américains en placo sur montants 16\" ?",
          a: "Oui, la ferrure acier (>400 lbs) se fixe sur un seul montant bois, ou optez pour le support autoportant sans perçage à 275 $ USD.",
        },
      ],
    },
    de: {
      badge: "🇺🇸 USA-Info: USD-Preise, HSA/FSA-Steuerersparnis & 50 US-Staaten",
      heading: "Bestellung in den USA, HSA/FSA (~25%–35%) & 16\"-Montage",
      intro:
        "Auf evminovusa.com bestellen Sie in USD ($455 2-teilig / $480 3-teilig Standard; $495–$510 Wide) mit Versand in alle 50 US-Bundesstaaten in ca. 2 Wochen unter HTS 9506.91.0030 sowie US-Support aus Glendale, CA.",
      bullets: [
        "IRS Pub 502 HSA/FSA & 31.-Dez.-Frist: Sparen Sie ca. 25 %–35 % vor Steuern mit ärztlichem Letter of Medical Necessity (LMN) und unserer Einzelrechnung (vorbehaltlich Plan-Genehmigung).",
        "US-Wandbau & Klinik-ROI: Montageset für 16\"-US-Holzständer enthalten (alternativ bohrungsfreier Leiterständer $275 USD) — günstiger als 3–5 US-Kliniktermine ($100–$225/Besuch).",
        zoneFocus,
      ],
      benefitsCtaLabel: "US HSA/FSA LMN-Vorlage erstellen",
      shippingCtaLabel: "US-Bundesstaaten-Laufzeiten prüfen",
      regionalFaqs: [
        {
          q: "Wie spart man in den USA ~25–35 % über HSA oder FSA?",
          a: "Mit einem ärztlichen Letter of Medical Necessity (LMN) für Heim-Wirbelsäulen-Equipment (HTS 9506.91.0030) und unserer aufgeschlüsselten Rechnung (nach Genehmigung durch Ihren Plan).",
        },
        {
          q: "Passt die Halterung an US-Trockenbauwände mit 16-Zoll-Holzständern?",
          a: "Ja — inklusive Stahlhalterung über 400 lbs für einen 2×4-Ständer, oder wählen Sie den freistehenden 4-teiligen Leiterständer ($275 USD) ohne Bohren.",
        },
      ],
    },
    pl: {
      badge: "🇺🇸 Informacje dla USA & UE: Ceny USD, Oszczędność HSA/FSA i Wysyłka",
      heading: "Zakup w USA (HSA/FSA ~25%–35%), Wysyłka Bezpośrednia UE i Montaż 16\"",
      intro:
        "Na evminovusa.com zamawiasz w USD ($455 2-częściowa / $480 3-częściowa Standard; $495–$510 Szeroka 30 cm) jako sprzęt ogólnego wellness (HTS 9506.91.0030) z dostawą we wszystkich 50 stanach USA (~2 tyg. lub Ekspres CA), bezpośrednią wysyłką UE (5–12 dni roboczych, $0 dopłaty, bezcłowe pochodzenie UE–Ukraina HS 9506.91) oraz kurierem lotniczym na cały świat (+$65 USD / +$90 CAD).",
      bullets: [
        "Ulga HSA/FSA w USA (IRS Pub 502): Zaoszczędź ok. 25%–35% przed opodatkowaniem dzięki zaświadczeniu LMN od amerykańskiego lekarza, chiropraktyka lub fizjoterapeuty oraz naszej szczegółowej fakturze (zależnie od akceptacji planu).",
        "Ściany w USA (16\") i Zwrot Kosztów: Zestaw do standardowych belek 16\" w cenie (lub wolnostojący stojak bez wiercenia za $275 USD) — tańszy niż 3–5 wizyt w klinice ($100–$225/sesja).",
        zoneFocus,
      ],
      benefitsCtaLabel: "Utwórz Darmowy Wzór LMN (HSA/FSA)",
      shippingCtaLabel: "Sprawdź Czasy Dostawy USA i UE",
      regionalFaqs: [
        {
          q: "Jak zaoszczędzić ~25%–35% dzięki HSA lub FSA w USA?",
          a: "Poproś lekarza, fizjoterapeutę lub chiropraktyka o Letter of Medical Necessity (LMN) na domowy sprzęt do odciążenia kręgosłupa (HTS 9506.91.0030) i przedłóż naszą szczegółową fakturę z evminovusa.com swojemu administratorowi planu.",
        },
        {
          q: "Jak wygląda wysyłka do Polski / UE oraz montaż na ścianach w USA?",
          a: "Do Polski i UE wysyłamy bezpośrednio z bezcłowym pochodzeniem UE–Ukraina (HS 9506.91, 5–12 dni roboczych, $0 dopłaty). W USA uchwyt pasuje na standardowy słupek 16\", a wynajmujący mogą dodać stojak wolnostojący ($275 USD) bez wiercenia.",
        },
      ],
    },
    nl: {
      badge: "🇺🇸 VS & EU Info: USD-Prijzen, HSA/FSA-Voordeel & Snelle Verzending",
      heading: "Bestellen in de VS (HSA/FSA ~25%–35%), EU Direct & 16\" Montage",
      intro:
        "Op evminovusa.com bestelt u in USD ($455 2-delig / $480 3-delig Standaard; $495–$510 Versterkt Breed) als General Wellness-uitrusting (HTS 9506.91.0030) met verzending naar alle 50 Amerikaanse staten, directe EU-verzending (5–12 werkdagen, $0 toeslag, invoerrechtvrije EU-Oekraïne-oorsprong HS 9506.91) en wereldwijde luchtkoerier (+$65 USD / +$90 CAD).",
      bullets: [
        "HSA/FSA-belastingvoordeel in de VS (IRS Pub 502): Bespaar circa 25%–35% vóór belasting met een Letter of Medical Necessity (LMN) van uw zorgverlener en onze gespecificeerde factuur (onder voorbehoud van goedkeuring).",
        "Amerikaanse Wandmontage & Kliniekkosten: Inclusief beslag voor 16\" houten stijlen (of kies de boorvrije 4-delige standaard à $275 USD) — goedkoper dan 3–5 klinieksessies ($100–$225 per bezoek).",
        zoneFocus,
      ],
      benefitsCtaLabel: "Maak Gratis VS HSA/FSA LMN-Sjabloon",
      shippingCtaLabel: "Bekijk Levertijden VS & EU",
      regionalFaqs: [
        {
          q: "Hoe besparen Amerikaanse kopers ~25%–35% via HSA of FSA?",
          a: "Vraag uw arts, fysiotherapeut of chiropractor om een Letter of Medical Necessity (LMN) voor thuisapparatuur voor rugontlasting (HTS 9506.91.0030) en dien uw gespecificeerde factuur van evminovusa.com in bij uw HSA/FSA-beheerder.",
        },
        {
          q: "Hoe werkt EU-verzending naar Nederland/België en wandmontage?",
          a: "EU Direct verzendt in 5–12 werkdagen zonder extra kosten ($0 toeslag) onder de invoerrechtvrije EU-Oekraïne-oorsprongsregeling (HS 9506.91). Voor Amerikaanse gipswanden is 16\" bevestiging inbegrepen; huurders kunnen de boorvrije standaard ($275 USD) toevoegen.",
        },
      ],
    },
    uk: {
      badge: "🇺🇸 Для Покупців у США: Ціни в USD, Економія HSA/FSA та Хаб у Каліфорнії",
      heading: "Доставка по 50 Штатах США, Повернення HSA/FSA та Монтаж 16\"",
      intro:
        "На evminovusa.com замовлення оформлюються у доларах США ($455 2-секційна / $480 3-секційна Стандарт; $495–$510 Широка 30 см) із відстежуваною доставкою (~2 тижні) в усі 50 штатів США за кодом HTS 9506.91.0030 і підтримкою хабу в Глендейлі, CA.",
      bullets: [
        "HSA/FSA у США (~25%–35% економії до 31 грудня): З листом медичної необхідності (LMN) від американського лікаря, хіропрактика чи фізіотерапевта та нашим деталізованим інвойсом витрати часто компенсуються з рахунків HSA/FSA (за ухваленням вашого плану).",
        "Американські Стіни 16\" та Окупність: У комплекті сталеве кріплення під стандартну балку США 16\" (або розбірна підлогова стійка без свердління $275 USD). Ціна нижча за 3–5 сеансів у клініках США ($100–$225/візит).",
        zoneFocus,
      ],
      benefitsCtaLabel: "Створити Безкоштовний Шаблон LMN (США)",
      shippingCtaLabel: "Перевірити Доставку по 50 Штатах",
      regionalFaqs: [
        {
          q: "Як покупцям у США заощадити ~25%–35% через HSA або FSA?",
          a: "Отримайте лист LMN від лікаря або фізіотерапевта у США на домашній тренажер декомпресії хребта (HTS 9506.91.0030) і подайте наш деталізований інвойс з evminovusa.com у ваш фонд.",
        },
        {
          q: "Чи надійно дошка кріпиться на американські гіпсокартонні стіни зі стійками 16 дюймів?",
          a: "Так — у наборі посилений кронштейн (понад 400 lbs) під один дерев'яний брус, або ж для орендованих квартир є підлогова стійка-драбинка ($275 USD) без жодного свердління.",
        },
      ],
    },
    ru: {
      badge: "🇺🇸 Для Покупателей в США: Цены в USD, Экономия HSA/FSA и Хаб в Калифорнии",
      heading: "Доставка в 50 Штатов США, Возврат HSA/FSA и Монтаж на Стойки 16\"",
      intro:
        "На evminovusa.com заказы оформляются в долларах США ($455 2-секционная / $480 3-секционная Стандарт; $495–$510 Широкая 30 см) с отслеживаемой доставкой (~2 недели) во все 50 штатов США по коду HTS 9506.91.0030 и поддержкой хаба в Глендейле, CA.",
      bullets: [
        "HSA/FSA в США (~25%–35% экономии до 31 декабря): При наличии письма LMN от американского врача, хиропрактика или физиотерапевта и нашего детализированного счёта расходы часто компенсируются через HSA/FSA (при одобрении плана).",
        "Американские Стены 16\" и Выгода: В комплекте крепёж на стандартную деревянную стойку 16\" (либо напольная стойка без сверления $275 USD). Цена ниже 3–5 визитов в клинику США ($100–$225/сеанс).",
        zoneFocus,
      ],
      benefitsCtaLabel: "Создать Бесплатный Шаблон LMN (США)",
      shippingCtaLabel: "Проверить Доставку по 50 Штатам",
      regionalFaqs: [
        {
          q: "Как покупателям в США сэкономить ~25%–35% через счета HSA или FSA?",
          a: "Получите письмо LMN у американского врача или физиотерапевта на тренажёр для разгрузки позвоночника (HTS 9506.91.0030) и подайте детализированный инвойс evminovusa.com администратору плана.",
        },
        {
          q: "Подходит ли крепление к американским стенам из гипсокартона (стойки 16 дюймов)?",
          a: "Да — стальной кронштейн рассчитан более чем на 400 lbs и крепится в один брус, а для арендаторов есть напольная стойка ($275 USD) без сверления.",
        },
      ],
    },
  };

  const localized = usCopy[lang];
  return {
    ...localized,
    provenanceLine:
      "Evminov Methodology (Since 1996 • 30 Years) • US Patent 6,869,387 B2 • EU Patent EP 1 038 512 B1 • General Wellness Equipment (HTS 9506.91.0030) • Glendale, CA Support Hub",
  };
}

const TOPIC_CLUSTERS = [
  ["neck", "glisson", "cervical", "loupe", "dentist", "hump", "thoracic", "y-strap", "ring-dinger", "over-the-door"],
  ["sciatica", "piriformis", "si-joint", "sacroiliac", "flossing", "sleeping"],
  ["l4-l5", "l5-s1", "herniated", "bulging", "disc", "stenosis", "spondylolisthesis", "facet", "mri", "drx9000", "clinic", "surgery"],
  ["athlete", "lifter", "reverse-hyper", "dead-hang", "mckenzie", "veteran", "pilates", "reformer"],
  ["desk", "software", "remote", "pelvic-tilt", "psoas", "cdl", "truck", "toothbrush"],
  ["hsa", "fsa", "lmn", "buy", "shipping", "inversion", "teeter", "nubax", "chirp", "pediatric", "scoliosis"],
];

function scoreSemanticAffinity(seedText: string, candidateText: string): number {
  const sLower = seedText.toLowerCase();
  const cLower = candidateText.toLowerCase();
  let score = 0;

  for (const cluster of TOPIC_CLUSTERS) {
    const seedMatches = cluster.filter((kw) => sLower.includes(kw));
    if (!seedMatches.length) continue;
    const candMatches = cluster.filter((kw) => cLower.includes(kw));
    if (candMatches.length > 0) {
      score += 3 + seedMatches.filter((kw) => candMatches.includes(kw)).length * 2;
    }
  }
  return score;
}

export function rankRelatedGuides(
  seedSlug: string,
  seedText: string,
  allGuides: GuideItem[],
  limit = 6
): GuideItem[] {
  return [...allGuides]
    .filter((g) => g.slug !== seedSlug)
    .sort((a, b) => {
      const sA = scoreSemanticAffinity(
        seedText,
        `${a.slug} ${a.title} ${a.category} ${a.excerpt}`
      );
      const sB = scoreSemanticAffinity(
        seedText,
        `${b.slug} ${b.title} ${b.category} ${b.excerpt}`
      );
      if (sB !== sA) return sB - sA;
      return b.dateModified.localeCompare(a.dateModified);
    })
    .slice(0, limit);
}

export function rankRelatedComparisons(
  seedSlug: string,
  seedText: string,
  allComparisons: ComparisonPageData[],
  limit = 5
): ComparisonPageData[] {
  return [...allComparisons]
    .filter((c) => c.slug !== seedSlug)
    .sort((a, b) => {
      const sA = scoreSemanticAffinity(
        seedText,
        `${a.slug} ${a.title} ${a.summary} ${a.competitorName}`
      );
      const sB = scoreSemanticAffinity(
        seedText,
        `${b.slug} ${b.title} ${b.summary} ${b.competitorName}`
      );
      return sB - sA;
    })
    .slice(0, limit);
}
