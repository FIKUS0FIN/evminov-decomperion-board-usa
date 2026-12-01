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
    s.includes("saunders") ||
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
      provenanceLine: CA_PROVENANCE_LINE[lang],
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
      badge: "🇺🇸 Guía EE. UU. y global: precios USD, ahorro HSA/FSA y envíos",
      heading: "Compra en Estados Unidos, reembolso HSA/FSA (~25 %–35 %) y montaje versátil",
      intro:
        "En evminovusa.com pides en USD ($455 2 piezas / $480 3 piezas Estándar; $495–$510 Reforzada 30 cm) bajo código HTS 9506.91.0030, con envío en ~2 semanas a los 50 estados de EE. UU., envío directo UE (5–12 días hábiles, $0 extra) y mensajería aérea mundial (+$65 USD).",
      bullets: [
        "Ahorro fiscal HSA/FSA y factura detallada: En EE. UU. puedes ahorrar ~25 %–35 % antes de impuestos con una Carta de Necesidad Médica (LMN) y nuestra factura detallada; en Europa y otros países sirve para seguros privados o reembolso laboral.",
        "Montaje en pared o sin taladrar: Incluye anclajes para ladrillo, hormigón o vigas de madera de 16\" (EE. UU.), o añade el soporte-escalera independiente de 4 piezas ($275 USD) — más económico que 3–5 citas clínicas.",
        zoneFocus,
      ],
      benefitsCtaLabel: "Crear plantilla LMN e informe gratis",
      shippingCtaLabel: "Ver envío en EE. UU., UE y mundo",
      regionalFaqs: [
        {
          q: "¿Cómo usar fondos HSA o FSA antes de fin de año en EE. UU.?",
          a: "Solicita a tu médico o fisioterapeuta una Carta de Necesidad Médica (LMN) para equipo de descarga espinal en casa (HTS 9506.91.0030) y presenta nuestra factura detallada de evminovusa.com ante tu administrador.",
        },
        {
          q: "¿Se monta con seguridad en paredes de ladrillo, hormigón o drywall de 16\"?",
          a: "Sí: incluye soporte de acero (>400 lbs / 180 kg) con tacos para ladrillo/hormigón y tornillería para vigas 16\", o puedes elegir nuestro soporte-escalera de 4 piezas ($275 USD) sin perforar paredes.",
        },
      ],
    },
    fr: {
      badge: "🇺🇸 Guide USA & Europe : prix USD, HSA/FSA ou mutuelle & livraison",
      heading: "Commande USD, justificatif santé (HSA/FSA / mutuelle) et fixation polyvalente",
      intro:
        "Sur evminovusa.com, commandez en USD (455 $ US 2 sections / 480 $ US 3 sections Standard ; 495–510 $ US Large) avec livraison suivie dans les 50 États US (~2 sem.), envoi direct UE sans droits de douane (5–12 jours ouvrés, 0 $ extra, SH 9506.91) et courrier aérien mondial.",
      bullets: [
        "Facture détaillée santé & HSA/FSA : Aux États-Unis, économisez ~25 %–35 % avant impôts avec une LMN ; en Europe, notre facture nominative s'utilise pour votre mutuelle ou forfait bien-être employeur.",
        "Murs béton, brique ou montants 16\" : Kit acier inclus pour maçonnerie européenne ou cloisons US 16\", ou ajoutez le support-échelle 4 pièces sans perçage (275 $ US).",
        zoneFocus,
      ],
      benefitsCtaLabel: "Créer mon modèle d'attestation",
      shippingCtaLabel: "Vérifier les délais USA, UE & monde",
      regionalFaqs: [
        {
          q: "Comment fonctionne la facture santé (HSA/FSA aux USA ou mutuelle en Europe) ?",
          a: "Avec la recommandation écrite de votre médecin et notre facture détaillée evminovusa.com (HTS 9506.91.0030), soumettez la demande à votre gestionnaire HSA/FSA (USA) ou votre mutuelle/prévoyance.",
        },
        {
          q: "La fixation convient-elle aux murs en béton/brique comme aux cloisons US 16\" ?",
          a: "Oui, la ferrure acier (>180 kg) inclut chevilles pour béton/brique et vis pour montants bois, ou optez pour le support autoportant sans perçage à 275 $ US.",
        },
      ],
    },
    de: {
      badge: "🇺🇸 EU-Direkt & USA-Info: USD-Preise, Privatkasse / HSA & Versand",
      heading: "Bestellung in USD, Erstattungsbeleg & flexible Wandmontage",
      intro:
        "Auf evminovusa.com bestellen Sie in USD ($455 2-teilig / $480 3-teilig Standard; $495–$510 Wide) als allgemeines Wellnessgerät (HTS 9506.91.0030) — mit EU-Direktversand (5–12 Werktage, $0 Aufpreis, zollfrei dank EU–Ukraine-Ursprung HS 9506.91), US-Versand in alle 50 Staaten und weltweitem Luftkurier (+$65 USD).",
      bullets: [
        "Aufgeschlüsselte Rechnung für Gesundheitsbudget & HSA/FSA: In Europa nutzbar für private Zusatzversicherung oder betriebliches Gesundheitsbudget; in den USA für HSA/FSA (~25 %–35 % vor Steuern mit ärztlichem LMN).",
        "Beton, Ziegel oder US-Holzständer (16\"): Stahlhalterung für Massivwände & Trockenbau enthalten — alternativ bohrungsfreier 4-teiliger Leiterständer ($275 USD).",
        zoneFocus,
      ],
      benefitsCtaLabel: "Erstattungsvorlage & LMN öffnen",
      shippingCtaLabel: "Lieferzeiten EU, USA & weltweit prüfen",
      regionalFaqs: [
        {
          q: "Wie lassen sich Erstattungen (Privatkasse, Gesundheitsbudget oder US-HSA/FSA) beantragen?",
          a: "Unsere aufgeschlüsselte Wellness-Rechnung (HS 9506.91.0030) kombiniert mit einer ärztlichen Empfehlung (bzw. LMN in den USA) unterstützt die Einreichung bei Zusatzkassen, Gesundheitsbudgets oder HSA/FSA-Konten.",
        },
        {
          q: "Funktioniert die Wandmontage an Beton-/Ziegelwänden und US-Holzständern?",
          a: "Ja — die massive Stahlhalterung (>180 kg Traglast) passt für Mauerwerk/Beton ebenso wie für 16\"-Holzständer, oder Sie nutzen den freistehenden 4-teiligen Leiterständer ($275 USD) ohne Bohren.",
        },
      ],
    },
    pl: {
      badge: "🇵🇱🇺🇸 Informacje dla UE i USA: ceny USD, faktura imienna / HSA i wysyłka",
      heading: "Wysyłka EU Direct (5–12 dni, bez cła), rynek USA i montaż ścienny",
      intro:
        "Na evminovusa.com zamawiasz w USD ($455 2-częściowa / $480 3-częściowa Standard; $495–$510 Szeroka 30 cm) jako sprzęt ogólnego wellness (HTS 9506.91.0030) z bezpośrednią wysyłką do Polski i UE (5–12 dni roboczych, $0 dopłaty, bezcłowe pochodzenie UE–Ukraina HS 9506.91), dostawą do wszystkich 50 stanów USA oraz kurierem lotniczym na cały świat (+$65 USD).",
      bullets: [
        "Faktura imienna (UE) oraz ulga HSA/FSA (USA): W Polsce i UE wystawiamy szczegółowy rachunek do rozliczeń prywatnego ubezpieczenia lub świadczeń firmowych; w USA umożliwia odpis HSA/FSA (~25%–35% z LMN).",
        "Montaż w betonie, cegle lub konstrukcjach 16\": W zestawie stalowy uchwyt ścienny pod mur (beton/cegła) i belki drewniane (w USA 16\"), a dla mieszkań wynajmowanych — wolnostojący stojak bez wiercenia ($275 USD).",
        zoneFocus,
      ],
      benefitsCtaLabel: "Utwórz bezpłatny wzór zaświadczenia",
      shippingCtaLabel: "Sprawdź czasy dostawy UE i USA",
      regionalFaqs: [
        {
          q: "Jak działa bezcłowa wysyłka do Polski / UE i jak rozliczyć fakturę?",
          a: "Zamówienia do Polski i UE jadą w trybie EU Direct w 5–12 dni roboczych ($0 dopłaty) w ramach bezcłowego pochodzenia UE–Ukraina (HS 9506.91). Na życzenie wystawiamy szczegółową fakturę imienną (oraz wzór LMN dla klientów w USA).",
        },
        {
          q: "Na jakich ścianach można zamontować deskę Jewminowa?",
          a: "Dołączony uchwyt stalowy (>180 kg) mocuje się kołkami do betonu, cegły lub pełnego drewna (w USA belki 16\"). Bez wiercenia świetnie sprawdza się też 4-częściowy stojak wolnostojący ($275 USD).",
        },
      ],
    },
    nl: {
      badge: "🇳🇱🇺🇸 Info voor EU & VS: USD-prijzen, vitaliteitsbudget / HSA & verzending",
      heading: "EU Direct (5–12 werkdagen, invoerrechtvrij), VS-levering & wandmontage",
      intro:
        "Op evminovusa.com bestelt u in USD ($455 2-delig / $480 3-delig Standaard; $495–$510 Versterkt Breed) als algemeen wellnessapparaat (HTS 9506.91.0030) met directe levering naar Nederland, België en de rest van de EU (5–12 werkdagen, $0 toeslag, invoerrechtvrij onder EU–Oekraïne HS 9506.91), alle 50 Amerikaanse staten en wereldwijde luchtkoerier (+$65 USD).",
      bullets: [
        "Factuur op naam (EU) & HSA/FSA (VS): Voor Nederland en België leveren wij een gespecificeerde factuur op naam (geschikt voor vitaliteits-/Arbo-budget of aanvullende polis); voor de VS ondersteunt dit HSA/FSA (~25%–35% belastingvoordeel met LMN).",
        "Steen, beton of houten spanten (16\"): Inclusief stalen muurbeugel voor baksteen/beton en houten balken (VS 16\"), of kies de boorvrije 4-delige standaard ($275 USD).",
        zoneFocus,
      ],
      benefitsCtaLabel: "Maak gratis specificatie & LMN-sjabloon",
      shippingCtaLabel: "Bekijk levertijden EU & VS",
      regionalFaqs: [
        {
          q: "Hoe werkt EU Direct naar Nederland en België, en ontvang ik een factuur op naam?",
          a: "EU Direct verzendt in 5–12 werkdagen zonder toeslag ($0 extra) onder de invoerrechtvrije EU–Oekraïne-regeling (HS 9506.91). U ontvangt altijd een gespecificeerde factuur op naam (ook bruikbaar voor Amerikaanse HSA/FSA met LMN).",
        },
        {
          q: "Kan het Evminov-bord op baksteen, beton of houten stijlen worden gemonteerd?",
          a: "Ja — de meegeleverde stalen beugel (>180 kg) is geschikt voor steen, beton en houten balken (VS 16\"). Huurders kiezen vaak voor de boorvrije 4-delige standaard ($275 USD).",
        },
      ],
    },
    uk: {
      badge: "🇺🇸🇪🇺 Для покупців у США та ЄС: ціни в USD, HSA/FSA та доставка",
      heading: "Доставка по 50 штатах США, EU Direct (5–12 днів) та кріплення",
      intro:
        "На evminovusa.com замовлення оформлюються в доларах США ($455 2-секційна / $480 3-секційна Стандарт; $495–$510 Широка 30 см) за кодом HTS 9506.91.0030 — з відстежуваною доставкою по США, безкоштовною прямою доставкою в ЄС (5–12 робочих днів, без мита HS 9506.91) та авіакур’єром по світу (+$65 USD).",
      bullets: [
        "HSA/FSA у США та офіційний інвойс для ЄС: З листом LMN від лікаря в США компенсація через HSA/FSA становить ~25%–35%, а для покупців у ЄС ми формуємо деталізований іменний інвойс.",
        "Цегла, бетон або дерев’яний брус США 16\": У комплекті сталевий кронштейн (>180 кг) під цеглу/бетон або брус 16\", а для орендованих квартир доступна підлогова стійка без свердління ($275 USD).",
        zoneFocus,
      ],
      benefitsCtaLabel: "Створити шаблон LMN і кошторис",
      shippingCtaLabel: "Перевірити доставку в США, ЄС і світі",
      regionalFaqs: [
        {
          q: "Як покупцям у США заощадити ~25%–35% через HSA або FSA, а в ЄС отримати безмитну доставку?",
          a: "У США подайте деталізований інвойс з evminovusa.com разом із листом LMN у ваш фонд HSA/FSA. До країн ЄС дошка їде напряму з України за 5–12 робочих днів ($0 доплати) без мита за преференцією ЄС–Україна (HS 9506.91).",
        },
        {
          q: "На які стіни кріпиться Профілактор Євмінова?",
          a: "Сталевий кронштейн підходить як під європейські бетонні й цегляні стіни, так і під американські стійки 16 дюймів; без свердління підійде розбірна стійка-драбинка ($275 USD).",
        },
      ],
    },
    ru: {
      badge: "🇺🇸🇪🇺 Для покупателей в США и ЕС: цены в USD, HSA/FSA и доставка",
      heading: "Доставка по 50 штатам США, EU Direct (5–12 дней) и крепление",
      intro:
        "На evminovusa.com заказы оформляются в долларах США ($455 2-секционная / $480 3-секционная Стандарт; $495–$510 Широкая 30 см) по коду HTS 9506.91.0030 — с отслеживаемой доставкой по США, прямой доставкой в ЕС (5–12 рабочих дней, $0 доплаты, беспошлинно по HS 9506.91) и авиакурьером по миру (+$65 USD).",
      bullets: [
        "HSA/FSA в США и именной инвойс для ЕС: В США с письмом LMN расходы компенсируются через HSA/FSA (~25%–35%), а покупатели в Европе получают детализированный именной счёт.",
        "Бетон, кирпич или стойки 16\" в США: В комплекте стальной кронштейн (>180 кг) под бетон/кирпич и деревянные стойки 16\", а без сверления доступна разборная стойка-лесенка ($275 USD).",
        zoneFocus,
      ],
      benefitsCtaLabel: "Создать шаблон LMN и расчёт",
      shippingCtaLabel: "Проверить доставку в США, ЕС и мире",
      regionalFaqs: [
        {
          q: "Как сэкономить ~25%–35% через HSA/FSA в США и получить беспошлинную доставку в ЕС?",
          a: "В США подайте детализированный инвойс evminovusa.com с письмом LMN в ваш фонд HSA/FSA. В страны ЕС доска доставляется напрямую за 5–12 рабочих дней ($0 доплаты) без пошлин по режиму ЕС–Украина (HS 9506.91).",
        },
        {
          q: "На какие стены устанавливается Доска Евминова?",
          a: "Стальной кронштейн подходит как для кирпичных и бетонных стен, так и для американского гипсокартона со стойками 16 дюймов; без сверления можно добавить напольную стойку ($275 USD).",
        },
      ],
    },
  };

  const localized = usCopy[lang];
  return {
    ...localized,
    provenanceLine: US_PROVENANCE_LINE[lang],
  };
}

const CA_PROVENANCE_LINE: Record<Locale, string> = {
  en: "Evminov Methodology (Since 1996 • 30 Years) • US Patent 6,869,387 B2 • EU Patent EP 1 038 512 B1 • General Wellness Equipment (HS 9506.91.0030) • 1-Year Warranty & 60-Day Home Trial",
  es: "Metodología Evminov (Desde 1996 • 30 años) • Patente US 6,869,387 B2 • Patente UE EP 1 038 512 B1 • Equipo de bienestar general (HS 9506.91.0030) • 1 año de garantía y 60 días de prueba",
  fr: "Méthode Evminov (Depuis 1996 • 30 ans) • Brevet US 6,869,387 B2 • Brevet UE EP 1 038 512 B1 • Équipement de bien-être général (SH 9506.91.0030) • Garantie 1 an & essai 60 jours",
  de: "Evminov-Methodik (Seit 1996 • 30 Jahre) • US-Patent 6,869,387 B2 • EU-Patent EP 1 038 512 B1 • Allgemeines Wellnessgerät (HS 9506.91.0030) • 1 Jahr Garantie & 60 Tage Heimtest",
  pl: "Metoda Jewminowa (Od 1996 r. • 30 lat) • Patent USA 6,869,387 B2 • Patent UE EP 1 038 512 B1 • Sprzęt ogólnego wellness (HS 9506.91.0030) • 1 rok gwarancji i 60 dni testu",
  nl: "Evminov-methode (Sinds 1996 • 30 jaar) • VS-patent 6,869,387 B2 • EU-patent EP 1 038 512 B1 • Algemeen wellnessapparaat (HS 9506.91.0030) • 1 jaar garantie & 60 dagen thuisproef",
  uk: "Методика Євмінова (З 1996 року • 30 років) • Патент США 6,869,387 B2 • Патент ЄС EP 1 038 512 B1 • Оздоровче обладнання (HS 9506.91.0030) • 1 рік гарантії та 60 днів тесту",
  ru: "Методика Евминова (С 1996 года • 30 лет) • Патент США 6,869,387 B2 • Патент ЕС EP 1 038 512 B1 • Оздоровительное оборудование (HS 9506.91.0030) • 1 год гарантии и 60 дней теста",
};

const US_PROVENANCE_LINE: Record<Locale, string> = {
  en: "Evminov Methodology (Since 1996 • 30 Years) • US Patent 6,869,387 B2 • EU Patent EP 1 038 512 B1 • General Wellness Equipment (HTS 9506.91.0030) • Glendale, CA Support Hub",
  es: "Metodología Evminov (Desde 1996 • 30 años) • Patente US 6,869,387 B2 • Patente UE EP 1 038 512 B1 • Equipo de bienestar general (HTS 9506.91.0030) • Centro Glendale, CA",
  fr: "Méthode Evminov (Depuis 1996 • 30 ans) • Brevet US 6,869,387 B2 • Brevet UE EP 1 038 512 B1 • Équipement de bien-être général (HTS 9506.91.0030) • Hub logistique Glendale, CA",
  de: "Evminov-Methodik (Seit 1996 • 30 Jahre) • US-Patent 6,869,387 B2 • EU-Patent EP 1 038 512 B1 • Allgemeines Wellnessgerät (HTS 9506.91.0030) • Support-Hub Glendale, CA & EU Direkt",
  pl: "Metoda Jewminowa (Od 1996 r. • 30 lat) • Patent USA 6,869,387 B2 • Patent UE EP 1 038 512 B1 • Sprzęt ogólnego wellness (HTS 9506.91.0030) • EU Direct & Hub Glendale, CA",
  nl: "Evminov-methode (Sinds 1996 • 30 jaar) • VS-patent 6,869,387 B2 • EU-patent EP 1 038 512 B1 • Algemeen wellnessapparaat (HTS 9506.91.0030) • EU Direct & Hub Glendale, CA",
  uk: "Методика Євмінова (З 1996 року • 30 років) • Патент США 6,869,387 B2 • Патент ЄС EP 1 038 512 B1 • Оздоровче обладнання (HTS 9506.91.0030) • Хаб у Glendale, CA та EU Direct",
  ru: "Методика Евминова (С 1996 года • 30 лет) • Патент США 6,869,387 B2 • Патент ЕС EP 1 038 512 B1 • Оздоровительное оборудование (HTS 9506.91.0030) • Хаб в Glendale, CA и EU Direct",
};
const TOPIC_CLUSTERS = [
  ["neck", "glisson", "cervical", "loupe", "dentist", "hump", "thoracic", "y-strap", "ring-dinger", "over-the-door", "saunders", "comfortrac", "wooden", "stretcher", "plastic"],
  ["sciatica", "piriformis", "si-joint", "sacroiliac", "flossing", "sleeping", "tens"],
  ["l4-l5", "l5-s1", "herniated", "bulging", "disc", "stenosis", "spondylolisthesis", "facet", "mri", "drx9000", "clinic", "surgery", "forbidden"],
  ["athlete", "lifter", "reverse-hyper", "dead-hang", "mckenzie", "veteran", "pilates", "reformer"],
  ["desk", "software", "remote", "pelvic-tilt", "psoas", "cdl", "truck", "toothbrush"],
  ["hsa", "fsa", "lmn", "buy", "shipping", "inversion", "teeter", "nubax", "chirp", "pediatric", "scoliosis", "dimensions", "stud", "mounting", "diy", "original", "copies", "cra", "manulife", "quebec", "canada", "foldable"],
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
