import { Locale } from "@/i18n/types";
import { ProductGalleryImage, ProductItem } from "@/data/products";
import { ConditionGoal, lbsToKg } from "@/lib/physics";
import { IS_CANADA, IS_EUROPE, IS_UKRAINE } from "@/lib/region-config";
import { SITE_CONFIG } from "@/lib/site-config";

export const FINISH_LABELS: Record<string, Record<Locale, string>> = {
  "Light Natural Pine": {
    en: "Light Natural Pine",
    es: "Pino Natural Claro",
    fr: "Pin Naturel Clair",
    uk: "Світла Натуральна Сосна",
    ru: "Светлая Натуральная Сосна",
    de: "Helle Naturkiefer",
    pl: "Jasna Naturalna Sosna",
    nl: "Licht Natuurlijk Grenen",
  },
  "Dark Walnut Pine": {
    en: "Dark Walnut Pine",
    es: "Pino Nogal Oscuro",
    fr: "Pin Noyer Foncé",
    uk: "Темний Горіх (Сосна)",
    ru: "Тёмный Орех (Сосна)",
    de: "Dunkler Walnuss-Ton (Kiefer)",
    pl: "Ciemny Orzech (Sosna)",
    nl: "Donker Walnoot (Grenen)",
  },
  "Gym Stealth Black": {
    en: "Gym Stealth Black",
    es: "Negro Mate Deportivo",
    fr: "Noir Mat Sport",
    uk: "Спортивний Матовий Чорний",
    ru: "Спортивный Матовый Чёрный",
    de: "Sport-Mattschwarz",
    pl: "Sportowy Matowy Czarny",
    nl: "Sport Matzwart",
  },
  "Natural Warm Amber Alder": {
    en: "Light Natural Pine",
    es: "Pino Claro Natural",
    fr: "Pin Clair Naturel",
    uk: "Світла Натуральна Сосна",
    ru: "Светлая Натуральная Сосна",
    de: "Helle Natur-Kiefer",
    pl: "Jasna Naturalna Sosna",
    nl: "Licht Natuurlijk Grenen",
  },
  "Royal Cognac Alder": {
    en: "Light Natural Pine",
    es: "Pino Claro Natural",
    fr: "Pin Clair Naturel",
    uk: "Світла Натуральна Сосна",
    ru: "Светлая Натуральная Сосна",
    de: "Helle Natur-Kiefer",
    pl: "Jasna Naturalna Sosna",
    nl: "Licht Natuurlijk Grenen",
  },
  "Natural Beech": {
    en: "Natural Beech",
    es: "Haya Natural",
    fr: "Hêtre Naturel",
    uk: "Натуральний Бук",
    ru: "Натуральный Бук",
    de: "Naturbuche",
    pl: "Naturalny Buk",
    nl: "Natuurlijk Beuken",
  },
  "Matching Pine Tone": {
    en: "Matching Pine Tone",
    es: "Tono Pino a Juego",
    fr: "Teinte Pin Assortie",
    uk: "У Тон Сосни",
    ru: "В Тон Сосны",
    de: "Passender Kiefernton",
    pl: "Dopasowany Odcień Sosny",
    nl: "Bijpassende Grenentint",
  },
};

export function getLocalizedFinish(finishKey: string, lang: Locale): string {
  return FINISH_LABELS[finishKey]?.[lang] || finishKey;
}

export interface LocalizedProductContent {
  name: string;
  badge: string;
  subtitle: string;
  keyFeature: string;
  weightLimitLabel: string;
  heightLimitLabel: string;
  boardWeightLabel: string;
  material: string;
  construction: string;
  mobility: string;
  inclineRange: string;
  foldedDepth: string;
  includes: string[];
  finishes: string[];
  finishOptions: Array<{ key: string; label: string }>;
  galleryImages: ProductGalleryImage[];
  faqs: Array<{ q: string; a: string }>;
}

interface ProductLocalePatch {
  badge: string;
  subtitle: string;
  keyFeature: string;
  heightLimitLabel: string;
  boardWeightLabel: string;
  material: string;
  construction: string;
  mobility: string;
  inclineRange: string;
  foldedDepth: string;
  includes: string[];
  galleryLabels: string[];
  faqs: Array<{ q: string; a: string }>;
}

const PRODUCT_PATCHES: Record<
  string,
  Record<Exclude<Locale, "en">, ProductLocalePatch>
> = {
  "standard-pine-board": {
    es: {
      badge: "Original Insignia • 1 Pieza Sólida",
      subtitle:
        "Clásica viga monolítica no plegable de pino resonante de los Cárpatos que brinda flexión elástica continua para la descompresión espinal diaria en casa o estudio.",
      keyFeature:
        "Núcleo monolítico multicapa de pino de los Cárpatos con carro deslizante de aleación, lazo cervical Glisson gratis y soporte de pared para vigas de 16\" en EE. UU.",
      heightLimitLabel: "Hasta 6'4\" (193 cm)",
      boardWeightLabel: "23–25 lbs (10.5–11.3 kg)",
      material: "Pino resonante multicapa de los Cárpatos (Claro u Oscuro)",
      construction: "Viga Monolítica Sólida de 1 Pieza",
      mobility: "Montaje Fijo en Pared (se pliega a 2.4\" / 6 cm)",
      inclineRange: "8° a 90° (más tracción inversa suave de -25°)",
      foldedDepth: "Perfil delgado de 2.4\" (6 cm) contra la pared",
      includes: [
        "Lazo de Glisson patentado para tracción cervical suave (Incluido Gratis)",
        "Carro ajustable de aleación aeronáutica con pasador de bloqueo rápido",
        "Soporte de pared para vigas de madera de 16\" y anclajes de 400+ lbs",
        "Programa Digital en Video de 30 Días para la Columna y manual ilustrado",
        "Prueba en Casa de 60 Días y Garantía Estructural de 1 Año",
      ],
      galleryLabels: [
        "Tabla Sólida Completa de Pino",
        "Sesión de Descompresión Inclinada",
        "Vista General de Componentes",
        "Detalle de Carro y Anclaje de Pared",
        "Soporte de Pared para Viga de 16\"",
        "Acabado Pino Natural Claro",
        "Acabado Nogal Oscuro",
      ],
      faqs: [
        {
          q: "¿Cuánto espacio de pared requiere la tabla Estándar Sólida?",
          a: "La tabla mide aproximadamente 8 pies de largo por 10.5 pulgadas de ancho. Al plegarse verticalmente contra la pared entre sesiones, sobresale solo 2.4 pulgadas (6 cm), cabiendo fácilmente detrás de una puerta.",
        },
        {
          q: "¿Se puede instalar en paredes drywall estándar de EE. UU.?",
          a: "Sí. Cada envío en EE. UU. incluye un soporte diseñado para vigas de madera estándar de 16 pulgadas detrás del drywall, además de anclajes para concreto o ladrillo. Quienes alquilan pueden añadir el Soporte Independiente sin taladrar.",
        },
      ],
    },
    fr: {
      badge: "Modèle Phare Original • Monobloc 1 Pièce",
      subtitle:
        "Poutre monobloc classique en pin résonant des Carpates offrant une flexion élastique continue pour la décompression vertébrale quotidienne à domicile ou en studio.",
      keyFeature:
        "Âme multicouche monobloc en pin des Carpates avec chariot réglable en alliage, boucle cervicale Glisson offerte et fixation murale pour montants bois 16\".",
      heightLimitLabel: "Jusqu'à 193 cm (6'4\")",
      boardWeightLabel: "10,5–11,3 kg (23–25 lb)",
      material: "Pin résonant multicouche des Carpates (Clair ou Noyer)",
      construction: "Poutre Monobloc Solide 1 Pièce",
      mobility: "Fixation Murale Permanente (se replie à 6 cm du mur)",
      inclineRange: "8° à 90° (plus traction inversée douce à -25°)",
      foldedDepth: "Profil fin de 6 cm (2,4\") contre le mur",
      includes: [
        "Boucle de Glisson brevetée pour traction cervicale douce (Incluse Gratuitement)",
        "Chariot réglable en alliage aéronautique avec goupille de sécurité",
        "Support mural robuste pour montants bois 16\" et chevilles 180+ kg",
        "Programme Vidéo Numérique 30 Jours et manuel illustré",
        "Essai à Domicile 60 Jours et Garantie Structurelle 1 An",
      ],
      galleryLabels: [
        "Planche Monobloc Complète en Pin",
        "Séance de Décompression Inclinée",
        "Vue d'Ensemble des Composants",
        "Détail du Chariot et Ancrage Mural",
        "Support Mural pour Montant 16\"",
        "Finition Pin Naturel Clair",
        "Finition Noyer Foncé",
      ],
      faqs: [
        {
          q: "Quel espace mural faut-il pour la planche Standard Monobloc ?",
          a: "La planche mesure environ 2,40 m de long pour 26,5 cm de large. Repliée à la verticale contre le mur entre deux séances, elle ne dépasse que de 6 cm (2,4 pouces) et se loge facilement derrière une porte.",
        },
        {
          q: "La planche se fixe-t-elle sur les cloisons sèches (drywall) nord-américaines ?",
          a: "Oui. Chaque expédition comprend un support conçu pour les montants en bois standard de 16 pouces, ainsi que des chevilles pour béton ou brique. Les locataires peuvent opter pour le Support Autoportant sans perçage.",
        },
      ],
    },
    uk: {
      badge: "Класичний Оригінал • Цільна 1 Секція",
      subtitle:
        "Класична цільна нерозбірна панель із резонансної карпатської сосни з рівномірною пружною амортизацією для щоденного розвантаження хребта вдома та у студії.",
      keyFeature:
        "Монолітна багатошарова основа з карпатської сосни, рухома каретка з авіаційного сплаву, петля Гліссона у подарунок та кріплення під американські стійки 16\".",
      heightLimitLabel: "До 193 см (6'4\")",
      boardWeightLabel: "10,5–11,3 кг (23–25 lbs)",
      material: "Багатошарова резонансна карпатська сосна (Світла або Темна)",
      construction: "Цільна монолітна панель (1 секція)",
      mobility: "Настінний монтаж для дому та студії (складається до 6 см)",
      inclineRange: "Від 8° до 90° (плюс м'яка зворотна тракція до -25°)",
      foldedDepth: "Тонкий профіль 6 см (2.4\") вздовж стіни",
      includes: [
        "Запатентована петля Гліссона для м'якого витяжіння шиї (У подарунок)",
        "Регульована каретка з авіаційного сплаву зі швидкознімним фіксатором",
        "Посилений кронштейн під стійки 16\" (США) та анкери на 180+ кг",
        "Цифрова 30-денна відеопрограма для хребта й ілюстрований посібник",
        "60 днів домашнього тест-драйву та 1 рік гарантії на конструкцію",
      ],
      galleryLabels: [
        "Цільна Дошка з Карпатської Сосни",
        "Сеанс Похилої Декомпресії",
        "Огляд Компонентів Комплекту",
        "Деталь Каретки та Настінного Кріплення",
        "Настінний Кронштейн під Стійки 16\"",
        "Покриття Світла Натуральна Сосна",
        "Покриття Темний Горіх",
      ],
      faqs: [
        {
          q: "Скільки місця на стіні потрібно для стандартної цільної дошки?",
          a: "Довжина дошки становить близько 2,4 м, ширина — 26,5 см. У складеному вертикальному положенні між заняттями вона виступає від стіни лише на 6 см (2.4 дюйма) і легко поміщається за дверима.",
        },
        {
          q: "Чи підходить кріплення для американського гіпсокартону (drywall)?",
          a: "Так. Кожне замовлення у США комплектується кронштейном під стандартні дерев'яні стійки 16 дюймів за гіпсокартоном, а також анкерами для бетону чи цегли. Для орендованого житла доступний варіант із підлоговою стійкою без свердління.",
        },
      ],
    },
    ru: {
      badge: "Классический Оригинал • Цельная 1 Секция",
      subtitle:
        "Классическая цельная неразборная панель из резонансной карпатской сосны с плавной упругой амортизацией для ежедневной разгрузки позвоночника дома и в студии.",
      keyFeature:
        "Монолитная многослойная основа из карпатской сосны, регулируемая каретка из авиационного сплава, петля Глиссона бесплатно и крепление под стойки 16\" в США.",
      heightLimitLabel: "До 193 см (6'4\")",
      boardWeightLabel: "10,5–11,3 кг (23–25 lbs)",
      material: "Многослойная резонансная карпатская сосна (Светлая или Тёмная)",
      construction: "Цельная монолитная панель (1 секция)",
      mobility: "Настенный монтаж для дома и студии (складывается до 6 см)",
      inclineRange: "От 8° до 90° (плюс мягкая обратная тракция до -25°)",
      foldedDepth: "Тонкий профиль 6 см (2.4\") вдоль стены",
      includes: [
        "Запатентованная петля Глиссона для мягкого вытяжения шеи (Бесплатно)",
        "Регулируемая каретка из авиационного сплава с быстросъёмным фиксатором",
        "Усиленный кронштейн под деревянные стойки 16\" и анкеры на 180+ кг",
        "Цифровая 30-дневная видеопрограмма для спины и иллюстрированное руководство",
        "60 дней домашнего теста и 1 год гарантии на конструкцию",
      ],
      galleryLabels: [
        "Цельная Доска из Карпатской Сосны",
        "Сеанс Наклонной Декомпрессии",
        "Обзор Компонентов Комплекта",
        "Деталь Каретки и Настенного Анкера",
        "Настенный Кронштейн под Стойки 16\"",
        "Покрытие Светлая Натуральная Сосна",
        "Покрытие Тёмный Орех",
      ],
      faqs: [
        {
          q: "Сколько места на стене занимает стандартная цельная доска?",
          a: "Длина панели составляет около 2,4 м, ширина — 26,5 см. В сложенном вертикальном положении между занятиями она выступает от стены всего на 6 см (2.4 дюйма) и легко помещается за дверью.",
        },
        {
          q: "Подходит ли крепление для американского гипсокартона (drywall)?",
          a: "Да. Каждый заказ в США включает кронштейн под стандартные деревянные стойки 16 дюймов за гипсокартоном, а также анкеры для бетона и кирпича. Для съёмного жилья можно добавить напольную стойку без сверления стен.",
        },
      ],
    },
    de: {
      badge: "Klassisches Original • 1-teilig Massiv",
      subtitle:
        "Klassische, einteilige, nicht faltbare Resonanz-Karpatenkiefer-Planke mit gleichmäßiger elastischer Federung für tägliche Wirbelsäulen-Dekompression zu Hause oder im Studio.",
      keyFeature:
        "Monolithischer Mehrschichtkern aus Karpatenkiefer mit verstellbarem Leichtmetall-Schlitten, kostenloser Glisson-Nackenschlaufe und 16\"-US-Holzständer-Wandhalterung.",
      heightLimitLabel: "Bis 193 cm (6'4\")",
      boardWeightLabel: "10,5–11,3 kg (23–25 lbs)",
      material: "Mehrschichtige resonante Karpatenkiefer (Hell oder Dunkel)",
      construction: "Einteilige massive monolithische Planke",
      mobility: "Feste Wandmontage (klappt auf 6 cm / 2,4\" flach)",
      inclineRange: "8° bis 90° (plus sanfte -25° Umkehrtraktion)",
      foldedDepth: "Schlankes 6-cm-Profil (2,4\") an der Wand",
      includes: [
        "Patentierte Glisson-Schlaufe für sanfte Halswirbel-Traktion (Kostenlos enthalten)",
        "Verstellbarer Schlitten aus Luftfahrt-Legierung mit Schnellverschluss-Sicherungsstift",
        "Schwerlast-Wandhalterung für 16\"-US-Holzständer & 400+-lb-Dübel",
        "Digitales 30-Tage-Wirbelsäulen-Videoprogramm & illustriertes Handbuch",
        "60-Tage-Heimtest & 1 Jahr strukturelle Rahmengarantie",
      ],
      galleryLabels: [
        "Vollständiges Massiv-Kiefernholzboard",
        "Geneigte Dekompressionssitzung",
        "Übersicht der Board-Komponenten",
        "Detail von Schlitten & Wandanker",
        "16\"-Ständer-Wandhalterung",
        "Ausführung Helle Naturkiefer",
        "Ausführung Dunkler Walnuss-Ton",
      ],
      faqs: [
        {
          q: "Wie viel Wandfläche benötigt das Standard Massiv-Board?",
          a: "Das Board ist ca. 2,40 m lang und 26,5 cm breit. Hochgeklappt an der Wand ragt es nur 6 cm (2,4 Zoll) vor und passt problemlos hinter eine Schlafzimmer- oder Homeoffice-Tür.",
        },
        {
          q: "Lässt sich das Standard-Board an US-Trockenbauwänden (Drywall) montieren?",
          a: "Ja. Jede US-Lieferung enthält eine Halterung für Standard-16-Zoll-Holzständer hinter Trockenbau sowie Dübel für Beton oder Ziegel. Mieter können es mit dem Freistehenden Ständer ohne Bohren kombinieren.",
        },
      ],
    },
    pl: {
      badge: "Klasyczny Oryginał • 1-częściowa lita",
      subtitle:
        "Klasyczna, jednoczęściowa, nieskładana deska z rezonującej sosny karpackiej zapewniająca równomierną sprężystość do codziennego odciążania kręgosłupa w domu lub studiu.",
      keyFeature:
        "Monolityczny wielowarstwowy rdzeń z sosny karpackiej z przesuwnym wózkiem ze stopu lotniczego, darmową pętlą szyjną Glissona i uchwytem pod słupki 16\".",
      heightLimitLabel: "Do 193 cm (6'4\")",
      boardWeightLabel: "10,5–11,3 kg (23–25 lbs)",
      material: "Wielowarstwowa rezonująca sosna karpacka (Jasna lub Ciemna)",
      construction: "Jednoczęściowa lita monolityczna deska",
      mobility: "Montaż ścienny (składa się płasko na 6 cm / 2,4\")",
      inclineRange: "Od 8° do 90° (plus łagodna trakcja odwrotna -25°)",
      foldedDepth: "Smukły profil 6 cm (2,4\") przy ścianie",
      includes: [
        "Opatentowana pętla Glissona do łagodnego odciążenia szyi (W zestawie gratis)",
        "Regulowany wózek ze stopu lotniczego z trzpieniem szybkiej blokady",
        "Wytrzymały wspornik ścienny pod słupki 16\" oraz kotwy 180+ kg",
        "Cyfrowy 30-dniowy program wideo dla kręgosłupa i ilustrowana instrukcja",
        "60-dniowy test domowy i 1 rok gwarancji na konstrukcję ramy",
      ],
      galleryLabels: [
        "Pełna lita deska sosnowa",
        "Sesja odciążenia pod kątem",
        "Przegląd elementów zestawu",
        "Detal wózka i kotwy ściennej",
        "Wspornik ścienny pod słupki 16\"",
        "Wykończenie Jasna Naturalna Sosna",
        "Wykończenie Ciemny Orzech",
      ],
      faqs: [
        {
          q: "Ile miejsca na ścianie wymaga standardowa lita deska?",
          a: "Deska ma ok. 2,40 m długości i 26,5 cm szerokości. Po złożeniu pionowo przy ścianie odstaje zaledwie na 6 cm (2,4 cala) i łatwo mieści się za drzwiami.",
        },
        {
          q: "Czy deskę można zamontować na standardowych ścianach gipsowo-kartonowych?",
          a: "Tak. Zestaw zawiera wspornik zaprojektowany pod drewniane słupki 16\" oraz kołki do betonu i cegły. W wynajmowanych mieszkaniach można też użyć wolnostojącego stojaka bez wiercenia.",
        },
      ],
    },
    nl: {
      badge: "Klassiek Origineel • 1-delig massief",
      subtitle:
        "Klassieke, eendelige, niet-opvouwbare plank van resonerend Karpatengrenen met gelijkmatige elastische vering voor dagelijkse wervelkolomontlasting thuis of in de studio.",
      keyFeature:
        "Monolithische meerlaagse kern van Karpatengrenen met verstelbare lichtmetalen slede, gratis Glisson-neklus en 16\" houten staander muurbevestiging.",
      heightLimitLabel: "Tot 193 cm (6'4\")",
      boardWeightLabel: "10,5–11,3 kg (23–25 lbs)",
      material: "Meerlaags resonerend Karpatengrenen (Licht of Donker)",
      construction: "Eendelige massieve monolithische plank",
      mobility: "Vaste wandmontage (klapt plat in tot 6 cm / 2,4\")",
      inclineRange: "8° tot 90° (plus milde omgekeerde tractie -25°)",
      foldedDepth: "Slank profiel van 6 cm (2,4\") tegen de muur",
      includes: [
        "Gepatenteerde Glisson-lus voor zachte nektractie (Gratis meegeleverd)",
        "Verstelbare slede van vliegtuiglegering met snelvergrendelingspen",
        "Zware wandbeugel voor 16\" houten staanders & 180+ kg ankers",
        "Digitaal 30-dagen rugvideoprogramma & geïllustreerde handleiding",
        "60 dagen thuisproef & 1 jaar constructiegarantie",
      ],
      galleryLabels: [
        "Volledig massief grenen board",
        "Schuine decompressiesessie",
        "Overzicht van board-onderdelen",
        "Detail van slede & wandanker",
        "16\" staander wandbeugel",
        "Afwerking Licht Natuurlijk Grenen",
        "Afwerking Donker Walnoot",
      ],
      faqs: [
        {
          q: "Hoeveel wandruimte heeft het Standaard Massieve Board nodig?",
          a: "Het board is ca. 2,40 m lang en 26,5 cm breed. Verticaal ingeklapt tegen de muur steekt het slechts 6 cm (2,4 inch) uit en past het eenvoudig achter een deur.",
        },
        {
          q: "Kan het Standaard Board worden gemonteerd op standaard gipsplaatwanden?",
          a: "Ja. Elke levering bevat een beugel voor 16-inch houten staanders plus ankers voor beton of baksteen. Huurders kunnen het combineren met de boorvrije vrijstaande standaard.",
        },
      ],
    },
  },
  "2-piece-folding-board": {
    es: {
      badge: "Compacta 2 Piezas • 26 cm Estándar / 30 cm Reforzada",
      subtitle:
        "Modelo compacto de 2 secciones (disponible únicamente en 2 partes desmontables) para higiene espinal diaria en casa. Elige ancho Estándar 26 cm (hasta 100 kg) o Reforzado 30 cm (>100 kg) en acabado Claro u Oscuro.",
      keyFeature:
        "Construida exclusivamente en 2 secciones desmontables: 26 cm estándar o 30 cm reforzada (>100 kg), tono Claro u Oscuro. Envío internacional ~2 semanas y garantía de 1 año.",
      heightLimitLabel: "Compacta 2 Piezas (Hasta 193 cm / Ancha 206 cm)",
      boardWeightLabel: "Ancho: 26 cm Estándar / 30 cm Reforzada",
      material: "Pino resonante de los Cárpatos: Claro u Oscuro con acople de acero",
      construction: "Panel Desmontable de 2 Piezas (26 cm o 30 cm)",
      mobility: "Guardado compacto en casa • Envío internacional ~2 semanas",
      inclineRange: "8° a 90°",
      foldedDepth: "2 secciones desmontables compactas (compatible con funda individual)",
      includes: [
        IS_CANADA
          ? "Ancho a elegir: Estándar 26 cm ($620 Directo / $770 Express CAD) o Reforzado 30 cm (+$85 CAD, >100 kg)"
          : "Ancho a elegir: Estándar 26 cm (hasta 100 kg) o Reforzado 30 cm (+$40, >100 kg)",
        "Acabado a elegir: Pino Claro Natural u Oscuro (Pino Nogal)",
        "Lazo de Glisson gratis, herrajes de pared, manual ilustrado y pasaporte oficial",
        "Compatible con Funda Individual (1 bolsa), Soporte-Escalera 4 piezas (máx. 123 cm) y Ganchos",
        "Envío internacional ~2 semanas • Prueba de 60 Días y Garantía de 1 Año",
      ],
      galleryLabels: [
        "Tabla Evminov Plegable de 2 Piezas",
        "Acabados Claro y Oscuro",
        "Acabado Pino Nogal Oscuro",
        "Empuñaduras Acolchadas Multipunto",
        "Ganchos opcionales para soporte / espaldera",
        "Fronda cervical de Glisson gratis",
      ],
      faqs: [
        {
          q: "¿Qué opciones de ancho y color tiene el modelo de 2 piezas?",
          a: "Está disponible únicamente en 2 piezas desmontables con ancho Estándar de 26 cm (hasta 100 kg) o Reforzado de 30 cm (para más de 100 kg), en acabado Claro u Oscuro.",
        },
      ],
    },
    fr: {
      badge: "Compacte 2 Pièces • 26 cm Standard / 30 cm Renforcée",
      subtitle:
        "Modèle compact en 2 sections (uniquement en 2 pièces démontables) pour l'hygiène vertébrale quotidienne. Choisissez Standard 26 cm (jusqu'à 100 kg) ou Large Renforcée 30 cm (>100 kg), finition Claire ou Foncée.",
      keyFeature:
        "Uniquement en 2 pièces démontables : 26 cm standard ou 30 cm renforcée (>100 kg), finition Claire ou Foncée. Livraison internationale ~2 semaines et garantie 1 an.",
      heightLimitLabel: "Compacte 2 Pièces (Jusqu'à 193 cm / Large 206 cm)",
      boardWeightLabel: "Largeur : 26 cm Standard / 30 cm Renforcée",
      material: "Pin résonant des Carpates : Clair ou Foncé avec raccord acier",
      construction: "Panneau Démontable 2 Pièces (26 cm ou 30 cm)",
      mobility: "Rangement compact • Transporteurs internationaux (~2 semaines)",
      inclineRange: "8° à 90°",
      foldedDepth: "2 moitiés compactes (compatible avec la housse individuelle 1 sac)",
      includes: [
        IS_CANADA
          ? "Largeur au choix : Standard 26 cm (620 $ / 770 $ CAD) ou Renforcée 30 cm (+85 $ CAD, >100 kg)"
          : "Largeur au choix : Standard 26 cm (≤100 kg) ou Renforcée 30 cm (+40 $, >100 kg)",
        "Finition au choix : Pin Clair Naturel ou Pin Noyer Foncé",
        "Boucle de Glisson offerte, kit mural, manuel illustré et passeport officiel",
        "Compatible Housse 1 sac, Support-Échelle 4 pièces (max 123 cm) et Crochets",
        "Livraison internationale ~2 semaines • Essai 60 Jours & Garantie 1 An",
      ],
      galleryLabels: [
        "Planche Evminov Pliable 2 Pièces",
        "Finitions Claire et Foncée",
        "Finition Pin Noyer Foncé",
        "Poignées Rembourrées Multi-Positions",
        "Crochets Optionnels Support / Espalier",
        "Boucle Cervicale de Glisson Offerte",
      ],
      faqs: [
        {
          q: "Quelles sont les options de largeur et de couleur du modèle 2 pièces ?",
          a: "Ce modèle existe uniquement en 2 pièces démontables : largeur Standard 26 cm (jusqu'à 100 kg) ou Renforcée 30 cm (plus de 100 kg), en finition Claire ou Foncée.",
        },
      ],
    },
    uk: {
      badge: "З 2-х частин • Стандарт 26 см / Посилена 30 см",
      subtitle:
        "Компактна модель «Зубна щітка для хребта» (виключно розбірна з 2-х частин) для щоденної гігієни хребта вдома. Обирайте Стандарт 26 см (до 100 кг) або Посилену 30 см (>100 кг) у світлому чи темному кольорі.",
      keyFeature:
        "Тільки з 2-х розбірних частин: стандарт 26 см або посилена 30 см (для ваги >100 кг), світла або темна. Доставка міжнародними перевізниками ~2 тижні, гарантія 1 рік.",
      heightLimitLabel: "Компактна 2 секції (до 193 см / Широка 206 см)",
      boardWeightLabel: "Ширина: 26 см Стандарт / 30 см Посилена",
      material: "Резонансна карпатська сосна: Світла або Темна (Горіх) зі сталевим замком",
      construction: "Розбірна панель з 2-х частин (26 см або 30 см)",
      mobility: "Компактне зберігання • Міжнародна доставка ~2 тижні (США / Канада)",
      inclineRange: "Від 8° до 90°",
      foldedDepth: "2 компактні секції (є фірмовий чохол — одна сумка)",
      includes: [
        IS_CANADA
          ? "Ширина на вибір: Стандарт 26 см ($620 / $770 CAD) або Посилена 30 см (+$85 CAD, понад 100 кг)"
          : "Ширина на вибір: Стандарт 26 см (до 100 кг) або Посилена 30 см (+$40, понад 100 кг)",
        "Колір на вибір: Світла Натуральна Сосна або Темний Горіх",
        "Петля Гліссона у комплекті, кріплення у стіну, методичка та паспорт виробу",
        "Опціонально: чохол (1 сумка), стійка-драбинка з 4 частин (макс. 123 см), гачки",
        "Доставка міжнародними перевізниками ~2 тижні • 60 днів тест та гарантія 1 рік",
      ],
      galleryLabels: [
        "Профілактор «Зубна щітка» з 2-х частин",
        "Світлий та Темний варіанти дерева",
        "Темний Горіх (Сосна)",
        "М'які рукоятки каретки",
        "Опціональні гачки на стійку / шведську стінку",
        "Петля Гліссона у подарунок",
      ],
      faqs: [
        {
          q: "Чим відрізняється модель «Зубна щітка» з 2-х частин?",
          a: "Вона виготовляється виключно у розбірному варіанті з 2-х частин для щоденної домашньої профілактики та зручного зберігання. Доступна у ширині 26 см (стандарт) або 30 см (посилена для ваги понад 100 кг), у світлому або темному кольорі.",
        },
      ],
    },
    ru: {
      badge: "Из 2-х частей • Стандарт 26 см / Усиленная 30 см",
      subtitle:
        "Компактная модель «Зубная щётка для позвоночника» (только из 2-х разборных частей) для ежедневной гигиены спины дома. Выбирайте Стандарт 26 см (до 100 кг) или Усиленную 30 см (>100 кг) в светлом или тёмном цвете.",
      keyFeature:
        "Только из 2-х разборных частей: стандарт 26 см или усиленная 30 см (для веса >100 кг), светлая или тёмная. Доставка международными перевозчиками ~2 недели, гарантия 1 год.",
      heightLimitLabel: "Компактная 2 секции (до 193 см / Усиленная 206 см)",
      boardWeightLabel: "Ширина: 26 см Стандарт / 30 см Усиленная",
      material: "Резонансная карпатская сосна: Светлая или Тёмная (Орех) со стальным стыком",
      construction: "Разборная панель из 2-х частей (26 см или 30 см)",
      mobility: "Компактное хранение • Международная доставка ~2 недели (США / Канада)",
      inclineRange: "От 8° до 90°",
      foldedDepth: "2 компактные секции (есть фирменный чехол — одна сумка)",
      includes: [
        IS_CANADA
          ? "Ширина на выбор: Стандарт 26 см ($620 / $770 CAD) или Усиленная 30 см (+$85 CAD, более 100 кг)"
          : "Ширина на выбор: Стандарт 26 см (до 100 кг) или Усиленная 30 см (+$40, более 100 кг)",
        "Цвет на выбор: Светлая Натуральная Сосна или Тёмный (Тёмный Орех)",
        "Петля Глиссона в комплекте, крепление в стену, методичка и паспорт изделия",
        "Дополнительно: чехол (1 сумка), стойка-лесенка из 4 частей (макс. 123 см), крючки",
        "Доставка международными перевозчиками ~2 недели • 60 дней тест и гарантия 1 год",
      ],
      galleryLabels: [
        "«Зубная щётка для позвоночника» из 2-х частей",
        "Светлый и Тёмный варианты дерева",
        "Тёмный Орех (Сосна)",
        "Мягкие рукоятки каретки",
        "Дополнительные крючки на стойку / шведскую стенку",
        "Петля Глиссона в подарок",
      ],
      faqs: [
        {
          q: "Какие варианты есть у модели «Зубная щётка» из 2-х частей?",
          a: "Модель выпускается только из двух разборных частей. Доступны ширина стандарт 26 см (до 100 кг) и усиленная 30 см (для веса свыше 100 кг), в светлом или тёмном исполнении, плюс отдельный чехол (одна сумка).",
        },
      ],
    },
    de: {
      badge: "2-teilig Kompakt • 26 cm Standard / 30 cm Verstärkt",
      subtitle:
        "Kompaktes 2-teiliges Evminov-Modell (ausschließlich in 2 zerlegbaren Segmenten) für tägliche Wirbelsäulenpflege zu Hause. Wählen Sie Standard 26 cm (bis 100 kg) oder Verstärkt 30 cm (>100 kg) in Hell oder Dunkel.",
      keyFeature:
        "Ausschließlich 2-teilig zerlegbar: 26 cm Standard oder 30 cm Verstärkt (>100 kg), Hell oder Dunkel. Internationaler Kurierversand ca. 2 Wochen, 1 Jahr Garantie.",
      heightLimitLabel: "Kompakt 2-teilig (Bis 193 cm / Breit 206 cm)",
      boardWeightLabel: "Breite: 26 cm Standard / 30 cm Verstärkt",
      material: "Resonante Karpatenkiefer Hell oder Dunkel (Walnuss-Kiefer) mit Stahlverbinder",
      construction: "2-teiliges zerlegbares Paneel (26 cm oder 30 cm)",
      mobility: "Kompakte Heimaufbewahrung • Internationaler Versand ~2 Wochen",
      inclineRange: "8° bis 90°",
      foldedDepth: "2 kompakte Hälften (passend für Einzel-Tragetasche)",
      includes: [
        IS_CANADA
          ? "Breite nach Wahl: Standard 26 cm ($620 / $770 CAD) oder Verstärkt 30 cm (+$85 CAD, >100 kg)"
          : "Breite nach Wahl: Standard 26 cm (bis 100 kg) oder Verstärkt 30 cm (+$40, >100 kg)",
        "Ausführung nach Wahl: Helle Natur-Kiefer oder Dunkle Walnuss-Kiefer",
        "Glisson-Schlaufe gratis, Wandhalterung, Handbuch & offizieller Produktpass",
        "Kompatibel mit Einzel-Tragetasche, 4-teiligem Leiterständer (max. 123 cm) & Haken",
        "Internationaler Kurierversand ~2 Wochen • 60-Tage-Test & 1 Jahr Garantie",
      ],
      galleryLabels: [
        "2-teiliges Evminov Board",
        "Helle & Dunkle Holz-Ausführung",
        "Ausführung Dunkler Walnuss-Ton",
        "Gepolsterte Griffe am Schlitten",
        "Optionale Haken für Ständer / Sprossenwand",
        "Kostenlose Glisson-Schlaufe",
      ],
      faqs: [
        {
          q: "Welche Breiten- und Farbvarianten gibt es beim 2-teiligen Board?",
          a: "Das Modell ist ausschließlich 2-teilig zerlegbar erhältlich – in Standardbreite 26 cm (bis 100 kg) oder verstärkt 30 cm (über 100 kg), jeweils in Hell oder Dunkel.",
        },
      ],
    },
    pl: {
      badge: "Kompaktowa 2-częściowa • 26 cm Standard / 30 cm Wzmocniona",
      subtitle:
        "Kompaktowy model 2-częściowy („Szczoteczka do kręgosłupa”, wyłącznie w 2 rozkładanych sekcjach) do codziennej profilaktyki w domu. Wybierz Standard 26 cm (do 100 kg) lub Wzmocnioną Szeroką 30 cm (>100 kg / do 150 kg) w wykończeniu Jasna Sosna lub Ciemny Orzech.",
      keyFeature:
        "Wyłącznie 2 rozkładane sekcje: Standard 26 cm lub Wzmocniona Szeroka 30 cm (>100 kg), Jasna Sosna lub Ciemny Orzech. Bezpośrednia wysyłka z Ukrainy (1–2 tygodnie w Europie za $0 dopłaty, ~2 tyg. USA/Kanada, 10–18 dni świat +$65 USD / +$90 CAD), 1 rok gwarancji.",
      heightLimitLabel: "Kompaktowa 2-częściowa (do 193 cm / Szeroka 206 cm)",
      boardWeightLabel: "Szerokość: 26 cm Standard / 30 cm Wzmocniona",
      material: "Rezonująca sosna karpacka (Jasna Naturalna lub Ciemny Orzech) ze stalowym łącznikiem",
      construction: "2-częściowy panel rozkładany (26 cm lub 30 cm)",
      mobility: "Kompaktowe przechowywanie • Wysyłka z Ukrainy (1–2 tyg. w Europie / ~2 tyg. USA i Kanada)",
      inclineRange: "Od 8° do 90°",
      foldedDepth: "2 kompaktowe połowy (pasuje do pojedynczego pokrowca)",
      includes: [
        IS_CANADA
          ? "Szerokość do wyboru: Standard 26 cm ($620 Bezpośrednio / $770 Express CAD) lub Wzmocniona 30 cm ($705 / $830 CAD, >100 kg)"
          : "Szerokość do wyboru: Standard 26 cm ($455 Bezpośrednio z Ukrainy / $565 Express USD) lub Wzmocniona 30 cm ($495 / $595 USD, >100 kg / do 150 kg)",
        "Wykończenie do wyboru: Jasna Naturalna Sosna lub Ciemny Orzech (Sosna)",
        "Pętla Glissona gratis, zestaw montażowy, instrukcja i oficjalny paszport produktu",
        "Kompatybilna z pojedynczym pokrowcem, 4-częściowym stojakiem (maks. 123 cm) i hakami",
        "Wysyłka z Ukrainy: 1–2 tygodnie w Europie ($0 dopłaty), ~2 tyg. USA/Kanada, 10–18 dni świat (+$65 USD / +$90 CAD) • 60 dni testu i 1 rok gwarancji",
      ],
      galleryLabels: [
        "2-częściowa składana deska Evminova",
        "Wykończenia Jasne i Ciemne",
        "Wykończenie Ciemny Orzech",
        "Miękkie wielopozycyjne uchwyty",
        "Opcjonalne haki na stojak / drabinkę",
        "Darmowa pętla szyjna Glissona",
      ],
      faqs: [
        {
          q: "Jakie szerokości, kolory i opcje wysyłki ma model 2-częściowy?",
          a: IS_CANADA
            ? "Dostępna wyłącznie jako deska 2-częściowa w szerokości Standard 26 cm ($620 / $770 CAD) lub Wzmocnionej Szerokiej 30 cm ($705 / $830 CAD, >100 kg / do 150 kg), w kolorze Jasna Sosna lub Ciemny Orzech. Bezpośrednia wysyłka z Ukrainy: 1–2 tygodnie w Europie ($0 dopłaty), ~2 tyg. Kanada/USA, 10–18 dni świat (+$90 CAD)."
            : "Dostępna wyłącznie jako deska 2-częściowa w szerokości Standard 26 cm ($455 z Ukrainy / $565 Express USD) lub Wzmocnionej Szerokiej 30 cm ($495 / $595 USD, >100 kg / do 150 kg), w kolorze Jasna Sosna lub Ciemny Orzech. Bezpośrednia wysyłka z Ukrainy: 1–2 tygodnie w Europie ($0 dopłaty), ~2 tyg. USA/Kanada, 10–18 dni świat (+$65 USD).",
        },
      ],
    },
    nl: {
      badge: "Compact 2-delig • 26 cm Standaard / 30 cm Versterkt",
      subtitle:
        "Compact 2-delig Evminov-model (uitsluitend in 2 demontabele delen) voor dagelijkse thuisverzorging van de rug. Kies Standaard 26 cm (tot 100 kg) of Versterkt Breed 30 cm (>100 kg / tot 150 kg) in Licht Natuurlijk Grenen of Donker Walnootgrenen.",
      keyFeature:
        "Uitsluitend 2 demontabele secties: Standaard 26 cm of Versterkt Breed 30 cm (>100 kg), Licht Natuurlijk of Donker Walnootgrenen. Directe verzending vanuit Oekraïne (1–2 weken in Europa voor $0 extra, ~2 wkn VS/Canada, 10–18 dagen wereldwijd +$65 USD / +$90 CAD), 1 jaar garantie.",
      heightLimitLabel: "Compact 2-delig (Tot 193 cm / Breed 206 cm)",
      boardWeightLabel: "Breedte: 26 cm Standaard / 30 cm Versterkt",
      material: "Resonerend Karpatengrenen (Licht Natuurlijk of Donker Walnoot) met stalen koppeling",
      construction: "2-delig demontabel paneel (26 cm of 30 cm)",
      mobility: "Compact opbergen • Directe verzending uit Oekraïne (1–2 weken EU / ~2 wkn VS & CA)",
      inclineRange: "8° tot 90°",
      foldedDepth: "2 compacte helften (past in enkele draagtas)",
      includes: [
        IS_CANADA
          ? "Breedtekeuze: Standaard 26 cm ($620 Direct / $770 Express CAD) of Versterkt Breed 30 cm ($705 / $830 CAD, >100 kg)"
          : "Breedtekeuze: Standaard 26 cm ($455 Direct uit Oekraïne / $565 Express USD) of Versterkt Breed 30 cm ($495 / $595 USD, >100 kg / tot 150 kg)",
        "Afwerkingskeuze: Licht Natuurlijk Grenen of Donker Walnootgrenen",
        "Gratis Glisson-lus, wandbevestiging, handleiding & officieel productpaspoort",
        "Geschikt voor enkele draagtas, 4-delige ladderstandaard (max. 123 cm) & montagehaken",
        "Verzending uit Oekraïne: 1–2 weken in Europa ($0 extra), ~2 wkn VS/Canada, 10–18 dagen wereldwijd (+$65 USD / +$90 CAD) • 60 dagen proef & 1 jaar garantie",
      ],
      galleryLabels: [
        "2-delig opvouwbaar Evminov Board",
        "Lichte & donkere houtafwerkingen",
        "Afwerking Donker Walnootgrenen",
        "Gevoerde meervoudige handgrepen",
        "Optionele haken voor standaard / wandrek",
        "Gratis Glisson-neklus",
      ],
      faqs: [
        {
          q: "Welke breedtes, houtkleuren en levertijden heeft het 2-delige model?",
          a: IS_CANADA
            ? "Uitsluitend verkrijgbaar als 2-delig demontabel board in Standaard 26 cm ($620 / $770 CAD) of Versterkt Breed 30 cm ($705 / $830 CAD, >100 kg / tot 150 kg), in Licht Natuurlijk of Donker Walnootgrenen. Directe verzending uit Oekraïne: 1–2 weken in Europa ($0 extra), ~2 wkn Canada/VS, 10–18 dagen wereldwijd (+$90 CAD)."
            : "Uitsluitend verkrijgbaar als 2-delig demontabel board in Standaard 26 cm ($455 uit Oekraïne / $565 Express USD) of Versterkt Breed 30 cm ($495 / $595 USD, >100 kg / tot 150 kg), in Licht Natuurlijk of Donker Walnootgrenen. Directe verzending uit Oekraïne: 1–2 weken in Europa ($0 extra), ~2 wkn VS/Canada, 10–18 dagen wereldwijd (+$65 USD).",
        },
      ],
    },
  },
  "3-piece-travel-board": {
    es: {
      badge: "Insignia EE. UU. y Canadá • 3 Piezas (230–245 cm) • 26 / 30 cm",
      subtitle:
        "Tabla Evminov de longitud completa (230–245 cm) fabricada exclusivamente en 3 partes desmontables para envío internacional a EE. UU. y Canadá (~2 semanas). Elige Estándar 26 cm (hasta 100 kg) o Reforzada 30 cm (>100 kg), Clara u Oscura.",
      keyFeature:
        "Panel desmontable de 3 secciones (230–245 cm) en 26 cm estándar o 30 cm reforzada (>100 kg), tono Claro u Oscuro. Envío internacional ~2 semanas y garantía de 1 año.",
      heightLimitLabel: "Panel 230–245 cm (Hasta 193 cm / Ancha 206 cm)",
      boardWeightLabel: "Ancho: 26 cm Estándar / 30 cm Reforzada",
      material: "Pino resonante de los Cárpatos (Claro u Oscuro) con dobles acoples de acero",
      construction: "Panel Desmontable de 3 Piezas (230–245 cm • 26 o 30 cm)",
      mobility: "Envío por mensajería internacional (~2 semanas EE. UU. / Canadá)",
      inclineRange: "8° a 90°",
      foldedDepth: "3 secciones desmontables (<120 cm para envío internacional)",
      includes: [
        IS_CANADA
          ? "Ancho a elegir: Estándar 26 cm ($635 Directo / $777 Express CAD) o Reforzado 30 cm (+$100 CAD, >100 kg)"
          : "Ancho a elegir: Estándar 26 cm (hasta 100 kg) o Reforzado 30 cm (+$30, >100 kg)",
        "Acabado a elegir: Pino Claro Natural u Oscuro (Pino Nogal)",
        "Lazo de Glisson gratis, herrajes de pared, manual ilustrado y pasaporte oficial",
        "Compatible con Soporte-Escalera 4 piezas (máx. 123 cm), Ganchos y Set de 2 Fundas",
        "Envío internacional ~2 semanas • Prueba de 60 Días y Garantía de 1 Año",
      ],
      galleryLabels: [
        "Tabla Evminov de 3 Piezas (230–245 cm)",
        "Acabados Claro y Oscuro",
        "Set Opcional de 2 Bolsas de Transporte",
        "Ganchos opcionales para soporte / espaldera",
        "Pasadores de acople de precisión",
        "Fronda cervical de Glisson gratis",
      ],
      faqs: [
        {
          q: "¿Por qué la tabla completa se envía a EE. UU. y Canadá en 3 piezas?",
          a: "Los transportistas internacionales limitan el paquete a 120 cm. El diseño desmontable de 3 piezas ofrece toda la longitud clínica de 230–245 cm con entrega internacional en ~2 semanas.",
        },
      ],
    },
    fr: {
      badge: "Modèle Phare USA & Canada • 3 Pièces (230–245 cm) • 26 / 30 cm",
      subtitle:
        "Planche Evminov pleine longueur (230–245 cm) exclusivement en 3 sections démontables pour l'expédition internationale vers les USA et le Canada (~2 semaines). Standard 26 cm (≤100 kg) ou Renforcée 30 cm (>100 kg), Claire ou Foncée.",
      keyFeature:
        "3 sections démontables (230–245 cm) en 26 cm standard ou 30 cm renforcée (>100 kg), Claire ou Foncée. Livraison internationale ~2 semaines et garantie 1 an.",
      heightLimitLabel: "Panneau 230–245 cm (Jusqu'à 193 cm / Large 206 cm)",
      boardWeightLabel: "Largeur : 26 cm Standard / 30 cm Renforcée",
      material: "Pin résonant des Carpates (Clair ou Foncé) avec doubles raccords acier",
      construction: "Panneau Démontable 3 Pièces (230–245 cm • 26 ou 30 cm)",
      mobility: "Transporteurs internationaux (~2 semaines USA & Canada)",
      inclineRange: "8° à 90°",
      foldedDepth: "3 sections démontables (<120 cm pour le fret international)",
      includes: [
        IS_CANADA
          ? "Largeur au choix : Standard 26 cm (635 $ / 777 $ CAD) ou Renforcée 30 cm (+100 $ CAD, >100 kg)"
          : "Largeur au choix : Standard 26 cm (≤100 kg) ou Renforcée 30 cm (+30 $, >100 kg)",
        "Finition au choix : Pin Clair Naturel ou Pin Noyer Foncé",
        "Boucle de Glisson offerte, kit mural, manuel illustré et passeport officiel",
        "Compatible Support-Échelle 4 pièces (max 123 cm), Crochets et Lot 2 Housses",
        "Livraison internationale ~2 semaines • Essai 60 Jours & Garantie 1 An",
      ],
      galleryLabels: [
        "Planche Evminov 3 Pièces (230–245 cm)",
        "Finitions Claire et Foncée",
        "Ensemble Optionnel 2 Housses de Transport",
        "Crochets Optionnels Support / Espalier",
        "Goupilles d'Assemblage Précises",
        "Boucle Cervicale de Glisson Offerte",
      ],
      faqs: [
        {
          q: "Pourquoi la planche complète est-elle expédiée en 3 pièces aux USA et au Canada ?",
          a: "Les transporteurs internationaux limitent les colis à 120 cm. La version 3 pièces démontables offre toute la longueur de 230–245 cm tout en arrivant en ~2 semaines par courrier international.",
        },
      ],
    },
    uk: {
      badge: "Флагман США та Канада • 3 частини (230–245 см) • 26 / 30 см",
      subtitle:
        "Повнорозмірний Профілактор Євмінова 230–245 см для США та Канади — виключно розбірна панель із 3-х частин (доставка міжнародними перевізниками ~2 тижні). Стандарт 26 см (до 100 кг) або Посилений 30 см (>100 кг), світлий або темний.",
      keyFeature:
        "Розбірна панель із 3-х частин (230–245 см): стандарт 26 см або посилений 30 см (>100 кг), світлий або темний. Доставка міжнародними перевізниками ~2 тижні, гарантія 1 рік.",
      heightLimitLabel: "Панель 230–245 см (до 193 см / Широка 206 см)",
      boardWeightLabel: "Ширина: 26 см Стандарт / 30 см Посилений",
      material: "Резонансна карпатська сосна: Світлий або Темний (Горіх) із подвійними муфтами",
      construction: "Розбірна панель з 3-х частин (230–245 см • 26 або 30 см)",
      mobility: "Доставка міжнародними перевізниками ~2 тижні (США та Канада)",
      inclineRange: "Від 8° до 90°",
      foldedDepth: "3 розбірні секції (до 120 см для міжнародної доставки)",
      includes: [
        IS_CANADA
          ? "Ширина на вибір: Стандарт 26 см ($635 / $777 CAD) або Посилений 30 см (+$100 CAD, для ваги >100 кг)"
          : "Ширина на вибір: Стандарт 26 см (до 100 кг) або Посилений 30 см (+$30, для ваги >100 кг)",
        "Колір на вибір: Світла Натуральна Сосна або Темний Горіх",
        "Петля Гліссона у комплекті, кріплення у стіну, методичка та паспорт виробу",
        "Опціонально: стійка-драбинка з 4 частин (макс. 123 см), гачки, комплект чохлів (2 сумки)",
        "Доставка міжнародними перевізниками ~2 тижні • 60 днів тест та гарантія 1 рік",
      ],
      galleryLabels: [
        "Профілактор Євмінова з 3-х частин (230–245 см)",
        "Світлий та Темний варіанти дерева",
        "Комплект чохлів із двох сумок (опція)",
        "Гачки на стійку-драбинку / шведську стінку (опція)",
        "Прецизійні фіксуючі штифти",
        "Петля Гліссона у подарунок",
      ],
      faqs: [
        {
          q: "Чому у США та Канаду відправляється саме розбірна модель із 3-х частин?",
          a: "Міжнародні перевізники приймають посилки довжиною до 120 см. Розбірний Профілактор із 3-х частин зберігає повну робочу довжину 230–245 см та доставляється до США й Канади приблизно за 2 тижні.",
        },
      ],
    },
    ru: {
      badge: "Флагман США и Канада • 3 части (230–245 см) • 26 / 30 см",
      subtitle:
        "Полноразмерный Профилактор Евминова 230–245 см для США и Канады — только разборная панель из 3-х частей (доставка международными перевозчиками ~2 недели). Стандарт 26 см (до 100 кг) или Усиленный 30 см (>100 кг), светлый или тёмный.",
      keyFeature:
        "Разборная панель из 3-х частей (230–245 см): стандарт 26 см или усиленный 30 см (для веса более 100 кг), светлый или тёмный. Доставка ~2 недели, гарантия 1 год.",
      heightLimitLabel: "Панель 230–245 см (до 193 см / Усиленный 206 см)",
      boardWeightLabel: "Ширина: 26 см Стандарт / 30 см Усиленный",
      material: "Резонансная карпатская сосна: Светлый или Тёмный (Орех) с двойными муфтами",
      construction: "Разборная панель из 3-х частей (230–245 см • 26 или 30 см)",
      mobility: "Доставка международными перевозчиками ~2 недели (США и Канада)",
      inclineRange: "От 8° до 90°",
      foldedDepth: "3 разборные секции (до 120 см для международной пересылки)",
      includes: [
        IS_CANADA
          ? "Ширина на выбор: Стандарт 26 см ($635 / $777 CAD) или Усиленный 30 см (+$100 CAD, для веса >100 кг)"
          : "Ширина на выбор: Стандарт 26 см (до 100 кг) или Усиленный 30 см (+$30, для веса >100 кг)",
        "Цвет на выбор: Светлая Натуральная Сосна или Тёмный Орех",
        "Петля Глиссона в комплекте, крепление в стену, методичка и паспорт изделия",
        "Дополнительно: стойка-лесенка из 4 частей (макс. 123 см), крючки, комплект чехлов (2 сумки)",
        "Доставка международными перевозчиками ~2 недели • 60 дней тест и гарантия 1 год",
      ],
      galleryLabels: [
        "Профилактор Евминова из 3-х частей (230–245 см)",
        "Светлый и Тёмный варианты дерева",
        "Комплект чехлов из двух сумок (опция)",
        "Крючки на стойку-лесенку / шведскую стенку (опция)",
        "Прецизионные фиксирующие штифты",
        "Петля Глиссона в подарок",
      ],
      faqs: [
        {
          q: "Почему в США и Канаду поставляется только разборный Профилактор из 3-х частей?",
          a: "Международные почтовые перевозчики принимают посылки длиной до 120 см. Разборная панель из 3-х частей сохраняет полную длину 230–245 см и доставляется в США и Канаду примерно за 2 недели.",
        },
      ],
    },
    de: {
      badge: "USA & Kanada Flaggschiff • 3-teilig (230–245 cm) • 26 / 30 cm",
      subtitle:
        "Vollständiges 230–245 cm Evminov Board für USA & Kanada ausschließlich in 3 zerlegbaren Segmenten (internationaler Kurierversand ca. 2 Wochen). Wählen Sie Standard 26 cm (bis 100 kg) oder Verstärkt 30 cm (>100 kg) in Hell oder Dunkel.",
      keyFeature:
        "3-teiliges zerlegbares Paneel (230–245 cm): 26 cm Standard oder 30 cm Verstärkt (>100 kg), Hell oder Dunkel. Internationaler Versand ~2 Wochen, 1 Jahr Garantie.",
      heightLimitLabel: "Paneel 230–245 cm (Bis 193 cm / Breit 206 cm)",
      boardWeightLabel: "Breite: 26 cm Standard / 30 cm Verstärkt",
      material: "Resonante Karpatenkiefer Hell oder Dunkel (Walnuss-Kiefer) mit doppelten Stahlverbindern",
      construction: "3-teiliges zerlegbares Paneel (230–245 cm • 26 oder 30 cm)",
      mobility: "Internationaler Kurierversand ~2 Wochen (USA & Kanada)",
      inclineRange: "8° bis 90°",
      foldedDepth: "3 zerlegbare Segmente (<120 cm Paketlänge für internationalen Versand)",
      includes: [
        IS_CANADA
          ? "Breite nach Wahl: Standard 26 cm ($635 / $777 CAD) oder Verstärkt 30 cm (+$100 CAD, >100 kg)"
          : "Breite nach Wahl: Standard 26 cm (bis 100 kg) oder Verstärkt 30 cm (+$30, >100 kg)",
        "Ausführung nach Wahl: Helle Natur-Kiefer oder Dunkle Walnuss-Kiefer",
        "Glisson-Schlaufe gratis, Wandhalterung, Handbuch & offizieller Produktpass",
        "Kompatibel mit 4-teiligem Leiterständer (max. 123 cm), Haken & 2-Taschen-Set",
        "Internationaler Kurierversand ~2 Wochen • 60-Tage-Test & 1 Jahr Garantie",
      ],
      galleryLabels: [
        "3-teiliges Evminov Board (230–245 cm)",
        "Helle & Dunkle Holz-Ausführung",
        "Optionales 2-Taschen-Trageset",
        "Optionale Haken für Ständer / Sprossenwand",
        "Präzisions-Verbindungsstifte",
        "Kostenlose Glisson-Schlaufe",
      ],
      faqs: [
        {
          q: "Warum wird das lange Board in die USA & nach Kanada 3-teilig geliefert?",
          a: "Internationale Paketdienste begrenzen die Länge auf 120 cm. Das 3-teilige Design bietet die volle Trainingslänge von 230–245 cm bei ~2 Wochen Kurierlieferzeit.",
        },
      ],
    },
    pl: {
      badge: "Flagowy model 3-częściowy (230–245 cm) • 26 / 30 cm",
      subtitle:
        "Pełnowymiarowa deska Evminova (230–245 cm) wykonana wyłącznie w 3 rozkładanych sekcjach (<120 cm w paczce). Wybierz Standard 26 cm (do 100 kg) lub Wzmocnioną Szeroką 30 cm (>100 kg / do 150 kg) w wykończeniu Jasna Sosna lub Ciemny Orzech.",
      keyFeature:
        "3-częściowy panel (230–245 cm): Standard 26 cm lub Wzmocniona Szeroka 30 cm (>100 kg / 150 kg), Jasna Sosna lub Ciemny Orzech. Bezpośrednia wysyłka z Ukrainy: 1–2 tygodnie w Europie ($0 dopłaty), ~2 tyg. USA/Kanada, 10–18 dni świat (+$65 USD / +$90 CAD).",
      heightLimitLabel: "Panel 230–245 cm (do 193 cm / Szeroka 206 cm)",
      boardWeightLabel: "Szerokość: 26 cm Standard / 30 cm Wzmocniona",
      material: "Rezonująca sosna karpacka (Jasna Naturalna lub Ciemny Orzech) z podwójnymi łącznikami",
      construction: "3-częściowy panel rozkładany (230–245 cm • 26 lub 30 cm)",
      mobility: "Wysyłka z Ukrainy: 1–2 tyg. Europa ($0) • ~2 tyg. USA/Kanada • 10–18 dni świat",
      inclineRange: "Od 8° do 90°",
      foldedDepth: "3 rozkładane sekcje (<120 cm w transporcie międzynarodowym)",
      includes: [
        IS_CANADA
          ? "Szerokość do wyboru: Standard 26 cm ($635 Bezpośrednio / $777 Express CAD) lub Wzmocniona 30 cm ($735 / $835 CAD, >100 kg)"
          : "Szerokość do wyboru: Standard 26 cm ($480 Bezpośrednio z Ukrainy / $595 Express USD) lub Wzmocniona 30 cm ($510 / $630 USD, >100 kg / do 150 kg)",
        "Wykończenie do wyboru: Jasna Naturalna Sosna lub Ciemny Orzech (Sosna)",
        "Pętla Glissona gratis, zestaw montażowy, instrukcja i oficjalny paszport produktu",
        "Kompatybilna z 4-częściowym stojakiem (maks. 123 cm), hakami, zestawem 2 toreb i panelami ściennymi",
        "1–2 tygodnie w Europie ($0 dopłaty) • ~2 tyg. USA/Kanada • 10–18 dni świat (+$65 USD / +$90 CAD) • 60 dni testu i 1 rok gwarancji",
      ],
      galleryLabels: [
        "3-częściowa deska Evminova (230–245 cm)",
        "Wykończenia Jasne i Ciemne",
        "Opcjonalny zestaw 2 toreb transportowych",
        "Opcjonalne haki na stojak / drabinkę",
        "Precyzyjne sworznie łączące",
        "Darmowa pętla szyjna Glissona",
      ],
      faqs: [
        {
          q: "Dlaczego pełnowymiarowa deska wysyłana jest w 3 częściach i ile trwa dostawa?",
          a: IS_CANADA
            ? "Międzynarodowi kurierzy ograniczają długość paczek do 120 cm. 3-częściowa konstrukcja zachowuje pełne 230–245 cm długości roboczej i dociera z Ukrainy w ~2 tygodnie do Kanady/USA, 1–2 tygodnie w Europie ($0 dopłaty) oraz 10–18 dni na świecie (+$90 CAD)."
            : "Międzynarodowi kurierzy ograniczają długość paczek do 120 cm. 3-częściowa konstrukcja zachowuje pełne 230–245 cm długości roboczej i dociera z Ukrainy w 1–2 tygodnie w Europie ($0 dopłaty), ~2 tygodnie do USA/Kanady oraz 10–18 dni na świecie (+$65 USD).",
        },
      ],
    },
    nl: {
      badge: "VS & Canada Vlaggenschip • 3-delig (230–245 cm) • 26 / 30 cm",
      subtitle:
        "Volledige 230–245 cm Evminov-plank uitsluitend uitgevoerd in 3 demontabele secties (<120 cm pakketlengte). Kies Standaard 26 cm (tot 100 kg) of Versterkt Breed 30 cm (>100 kg / tot 150 kg) in Licht Natuurlijk Grenen of Donker Walnootgrenen.",
      keyFeature:
        "3-delig demontabel paneel (230–245 cm): Standaard 26 cm of Versterkt Breed 30 cm (>100 kg / 150 kg), Licht Natuurlijk of Donker Walnootgrenen. Directe verzending uit Oekraïne: 1–2 weken in Europa ($0 extra), ~2 wkn VS/Canada, 10–18 dagen wereldwijd (+$65 USD / +$90 CAD).",
      heightLimitLabel: "Paneel 230–245 cm (Tot 193 cm / Breed 206 cm)",
      boardWeightLabel: "Breedte: 26 cm Standaard / 30 cm Versterkt",
      material: "Resonerend Karpatengrenen (Licht Natuurlijk of Donker Walnoot) met dubbele stalen koppelingen",
      construction: "3-delig demontabel paneel (230–245 cm • 26 of 30 cm)",
      mobility: "Verzending uit Oekraïne: 1–2 weken Europa ($0) • ~2 wkn VS/Canada • 10–18 dagen wereldwijd",
      inclineRange: "8° tot 90°",
      foldedDepth: "3 demontabele delen (<120 cm voor internationaal pakketvervoer)",
      includes: [
        IS_CANADA
          ? "Breedtekeuze: Standaard 26 cm ($635 Direct / $777 Express CAD) of Versterkt Breed 30 cm ($735 / $835 CAD, >100 kg)"
          : "Breedtekeuze: Standaard 26 cm ($480 Direct uit Oekraïne / $595 Express USD) of Versterkt Breed 30 cm ($510 / $630 USD, >100 kg / tot 150 kg)",
        "Afwerkingskeuze: Licht Natuurlijk Grenen of Donker Walnootgrenen",
        "Gratis Glisson-lus, wandbevestiging, handleiding & officieel productpaspoort",
        "Geschikt voor 4-delige ladderstandaard (max. 123 cm), montagehaken, 2-delige tassenset & wandpanelen",
        "1–2 weken in Europa ($0 extra) • ~2 wkn VS/Canada • 10–18 dagen wereldwijd (+$65 USD / +$90 CAD) • 60 dagen proef & 1 jaar garantie",
      ],
      galleryLabels: [
        "3-delig Evminov Board (230–245 cm)",
        "Lichte & donkere houtafwerkingen",
        "Optionele 2-delige draagtassenset",
        "Optionele haken voor standaard / wandrek",
        "Nauwkeurige koppelpennen",
        "Gratis Glisson-neklus",
      ],
      faqs: [
        {
          q: "Waarom wordt de volledige lengte in 3 delen geleverd en wat is de levertijd?",
          a: IS_CANADA
            ? "Internationale pakketvervoerders hanteren een maximumlengte van 120 cm. Het 3-delige ontwerp levert de volledige 230–245 cm trainingslengte en arriveert vanuit Oekraïne in ~2 weken in Canada/VS, 1–2 weken in Europa ($0 extra) en 10–18 dagen wereldwijd (+$90 CAD)."
            : "Internationale pakketvervoerders hanteren een maximumlengte van 120 cm. Het 3-delige ontwerp levert de volledige 230–245 cm trainingslengte en arriveert vanuit Oekraïne in 1–2 weken in Europa ($0 extra), ~2 weken in de VS/Canada en 10–18 dagen wereldwijd (+$65 USD).",
        },
      ],
    },
  },
  "wide-heavy-duty-board": {
    es: {
      badge: "Reforzada • Atletas y Complexión Amplia (Hasta 330 lbs)",
      subtitle:
        "Plataforma de pino multicapa un 30% más ancha y carro reforzado de doble pasador con capacidad de hasta 330 lbs (150 kg) y 6'9\" — creada para atletas de fuerza, hombros anchos y personas altas.",
      keyFeature:
        "Máxima comodidad de hombros y rigidez axial para powerlifters, atletas de CrossFit y usuarios de más de 210 lbs o 6'4\".",
      heightLimitLabel: "Hasta 6'9\" (206 cm)",
      boardWeightLabel: "30 lbs (13.6 kg)",
      material: "Núcleo reforzado multicapa de pino de los Cárpatos de alta resistencia",
      construction: "Panel Extra Ancho de Uso Pesado",
      mobility: "Montaje Reforzado en Viga 16\" o Soporte Independiente",
      inclineRange: "8° a 90°",
      foldedDepth: "Perfil reforzado de 2.8\" (7 cm) contra la pared",
      includes: [
        "Lazo de Glisson reforzado con acolchado ergonómico ancho (Incluido Gratis)",
        "Carro de aleación extra ancho con doble pasador de seguridad",
        "Kit de montaje de alta carga para vigas 16\" y anclajes de mampostería",
        "Guía Atlética de Recuperación Espinal Post-Peso Muerto y Sentadillas",
        "Prueba en Casa de 60 Días y Garantía Estructural de 1 Año",
      ],
      galleryLabels: [
        "Tabla Ancha Reforzada",
        "Especificación de Plataforma Ancha",
        "Doble Pasador de Seguridad",
        "Veta del Núcleo Reforzado",
        "Kit de Montaje de Alta Resistencia",
      ],
      faqs: [
        {
          q: "¿Cuándo conviene elegir el modelo Ancho Reforzado en lugar del Estándar?",
          a: "Elige el modelo Ancho si pesas más de 210 lbs (hasta 330 lbs / 150 kg), mides más de 6'4\" (hasta 6'9\" / 206 cm), tienes hombros anchos o entrenas pesado con barra.",
        },
      ],
    },
    fr: {
      badge: "Haute Résistance • Athlètes & Forte Carrure (Jusqu'à 150 kg)",
      subtitle:
        "Plateforme en pin multicouche 30 % plus large et chariot renforcé à double goupille supportant jusqu'à 150 kg (330 lb) et 206 cm — conçue pour les athlètes de force, épaules larges et grands gabarits.",
      keyFeature:
        "Confort maximal des épaules et rigidité axiale pour powerlifters, CrossFit et utilisateurs de plus de 95 kg ou 193 cm.",
      heightLimitLabel: "Jusqu'à 206 cm (6'9\")",
      boardWeightLabel: "13,6 kg (30 lb)",
      material: "Âme renforcée multicouche en pin des Carpates haute résistance",
      construction: "Panneau Extra-Large Haute Résistance",
      mobility: "Fixation Murale Renforcée 16\" ou Support Autoportant",
      inclineRange: "8° à 90°",
      foldedDepth: "Profil mural renforcé de 7 cm (2,8\")",
      includes: [
        "Boucle de Glisson renforcée à rembourrage large (Incluse Gratuitement)",
        "Chariot extra-large en alliage à double goupille de verrouillage",
        "Kit de fixation haute charge pour montants 16\" et maçonnerie",
        "Guide de Récupération Vertébrale Post-Soulevé de Terre & Squats",
        "Essai à Domicile 60 Jours et Garantie Structurelle 1 An",
      ],
      galleryLabels: [
        "Planche Large Haute Résistance",
        "Spécifications du Plateau Large",
        "Double Goupille de Sécurité",
        "Grain du Noyau Renforcé",
        "Kit de Fixation Haute Charge",
      ],
      faqs: [
        {
          q: "Quand choisir le modèle Large Renforcé plutôt que la version Standard ?",
          a: "Choisissez le modèle Large si vous pesez plus de 95 kg (jusqu'à 150 kg), mesurez plus de 193 cm (jusqu'à 206 cm), avez une carrure large ou pratiquez la musculation lourde.",
        },
      ],
    },
    uk: {
      badge: "Посилена • Для Атлетів і Широких Плечей (До 150 кг)",
      subtitle:
        "На 30% ширша багатошарова соснова панель і посилена каретка з подвійним фіксатором, розрахована до 150 кг (330 lbs) і зросту 206 см — для силових атлетів, широкої комплекції та високих користувачів.",
      keyFeature:
        "Максимальний комфорт для плечей і осьова жорсткість для пауерліфтерів, кросфітерів та користувачів понад 95 кг або 193 см.",
      heightLimitLabel: "До 206 см (6'9\")",
      boardWeightLabel: "13,6 кг (30 lbs)",
      material: "Посилена високоміцна багатошарова карпатська сосна",
      construction: "Екстраширока посилена панель",
      mobility: "Посилене кріплення на стійки 16\" або підлогова стійка",
      inclineRange: "Від 8° до 90°",
      foldedDepth: "Посилений настінний профіль 7 см (2.8\")",
      includes: [
        "Посилена петля Гліссона із широкою м'якою підкладкою (У подарунок)",
        "Екстраширока каретка зі сплаву з подвійними фіксаторами",
        "Високонавантажувальний монтажний комплект 16\" та анкери для цегли/бетону",
        "Спортивний гід відновлення хребта після станової тяги та присідань",
        "60 днів домашнього тест-драйву та 1 рік гарантії на конструкцію",
      ],
      galleryLabels: [
        "Широка Посилена Дошка",
        "Характеристики Широкої Панелі",
        "Подвійний Фіксатор Безпеки",
        "Текстура Посиленої Деревини",
        "Посилений Монтажний Комплект",
      ],
      faqs: [
        {
          q: "Коли варто обрати Широку Посилену модель замість Стандартної?",
          a: "Обирайте Широку модель, якщо ваша вага перевищує 95 кг (до 150 кг / 330 lbs), зріст вищий за 193 см (до 206 см / 6'9\"), у вас широкі атлетичні плечі або ви активно тренуєтеся зі штангою.",
        },
      ],
    },
    ru: {
      badge: "Усиленная • Для Атлетов и Широких Плеч (До 150 кг)",
      subtitle:
        "На 30% более широкая многослойная сосновая панель и усиленная каретка с двойным фиксатором, рассчитанная до 150 кг (330 lbs) и роста 206 см — для силовых атлетов и высоких пользователей.",
      keyFeature:
        "Максимальный комфорт для плеч и осевая жёсткость для пауэрлифтеров, кроссфитеров и пользователей тяжелее 95 кг или выше 193 см.",
      heightLimitLabel: "До 206 см (6'9\")",
      boardWeightLabel: "13,6 кг (30 lbs)",
      material: "Усиленная высокопрочная многослойная карпатская сосна",
      construction: "Экстраширокая усиленная панель",
      mobility: "Усиленное крепление на стойки 16\" или напольная стойка",
      inclineRange: "От 8° до 90°",
      foldedDepth: "Усиленный настенный профиль 7 см (2.8\")",
      includes: [
        "Усиленная петля Глиссона с широкой мягкой подкладкой (Бесплатно)",
        "Экстраширокая каретка из сплава с двойными фиксаторами",
        "Комплект крепления повышенной нагрузки 16\" и анкеры для бетона/кирпича",
        "Спортивный гид восстановления спины после становой тяги и приседаний",
        "60 дней домашнего теста и 1 год гарантии на конструкцию",
      ],
      galleryLabels: [
        "Широкая Усиленная Доска",
        "Характеристики Широкой Панели",
        "Двойной Фиксатор Безопасности",
        "Текстура Усиленной Древесины",
        "Усиленный Монтажный Комплект",
      ],
      faqs: [
        {
          q: "Когда стоит выбрать Широкую Усиленную модель вместо Стандартной?",
          a: "Выбирайте Широкую модель, если ваш вес превышает 95 кг (до 150 кг / 330 lbs), рост выше 193 см (до 206 см / 6'9\"), у вас широкие плечи или вы регулярно тренируетесь с тяжёлой штангой.",
        },
      ],
    },
    de: {
      badge: "Heavy-Duty • Athleten & Breite Statur (Bis 150 kg / 330 lbs)",
      subtitle:
        "30 % breitere Mehrschicht-Kiefernholzfläche und verstärkter Doppelstift-Schlitten bis 150 kg (330 lbs) und 206 cm (6'9\") – gebaut für Kraftsportler, breite Schultern und große Nutzer.",
      keyFeature:
        "Maximaler Schulterkomfort und axiale Steifigkeit für Powerlifter, CrossFit-Athleten sowie Nutzer über 95 kg oder 193 cm.",
      heightLimitLabel: "Bis 206 cm (6'9\")",
      boardWeightLabel: "13,6 kg (30 lbs)",
      material: "Verstärkter hochfester Mehrschichtkern aus Karpatenkiefer",
      construction: "Extrabreite Schwerlast-Planke",
      mobility: "Verstärkte 16\"-Ständer-Wandmontage oder Freistehender Ständer",
      inclineRange: "8° bis 90°",
      foldedDepth: "Verstärktes 7-cm-Wandprofil (2,8\")",
      includes: [
        "Verstärkte Glisson-Schlaufe mit breiter ergonomischer Polsterung (Kostenlos enthalten)",
        "Extrabreiter Schwerlast-Schlitten mit doppelten Sicherungsstiften",
        "Schwerlast-16\"-Ständer-Montageset & Mauerwerksdübel",
        "Athletik-Leitfaden für Wirbelsäulen-Erholung nach Kreuzheben & Kniebeugen",
        "60-Tage-Heimtest & 1 Jahr strukturelle Rahmengarantie",
      ],
      galleryLabels: [
        "Breites Heavy-Duty Board",
        "Spezifikation der breiten Liegefläche",
        "Doppelter Sicherheitsstift",
        "Maserung des verstärkten Kerns",
        "Schwerlast-Montageset",
      ],
      faqs: [
        {
          q: "Wann sollte ich das Breite Heavy-Duty Modell statt des Standard-Boards wählen?",
          a: "Wählen Sie das Breite Modell, wenn Sie über 95 kg wiegen (bis 150 kg / 330 lbs), größer als 193 cm sind (bis 206 cm / 6'9\"), breite sportliche Schultern haben oder schwer mit der Langhantel trainieren.",
        },
      ],
    },
    pl: {
      badge: "Wzmocniona • Dla sportowców i szerszej budowy (do 150 kg / 330 lbs)",
      subtitle:
        "O 30% szersza wielowarstwowa płyta (30 cm) i wzmocniony wózek z podwójnym trzpieniem o nośności do 150 kg (330 lbs) i 206 cm wzrostu — stworzona dla sportowców siłowych, szerokich barków i wysokich osób.",
      keyFeature:
        "Maksymalny komfort barków i sztywność osiowa dla trójboistów, crossfitterów oraz osób powyżej 100 kg lub 193 cm wzrostu.",
      heightLimitLabel: "Do 206 cm (6'9\")",
      boardWeightLabel: "13,6 kg (30 lbs)",
      material: "Wzmocniony wielowarstwowy rdzeń z wysokowytrzymałej sosny karpackiej",
      construction: "Poszerzony wzmocniony panel Heavy-Duty (30 cm)",
      mobility: "Wzmocniony montaż na słupkach 16\" lub wolnostojącym stojaku",
      inclineRange: "Od 8° do 90°",
      foldedDepth: "Wzmocniony profil przyścienny 7 cm (2,8\")",
      includes: [
        "Wzmocniona pętla Glissona z szeroką ergonomiczną podkładką (W zestawie gratis)",
        "Poszerzony wózek ze stopu lekkiego z podwójnymi trzpieniami blokującymi",
        "Zestaw montażowy Heavy-Duty na słupki 16\" oraz kołki do muru",
        "Poradnik regeneracji kręgosłupa po martwym ciągu i przysiadach",
        "60-dniowy test domowy i 1 rok gwarancji na konstrukcję ramy",
      ],
      galleryLabels: [
        "Szeroka wzmocniona deska Heavy-Duty",
        "Specyfikacja szerokiego pokładu 30 cm",
        "Podwójny trzpień zabezpieczający",
        "Usłojenie wzmocnionego rdzenia",
        "Wzmocniony zestaw montażowy",
      ],
      faqs: [
        {
          q: "Kiedy wybrać Wzmocnioną Szeroką wersję 30 cm zamiast Standardowej 26 cm?",
          a: "Wybierz wersję Szeroką 30 cm, jeśli ważysz powyżej 100 kg (do 150 kg / 330 lbs), masz powyżej 193 cm wzrostu (do 206 cm / 6'9\"), szerokie barki lub trenujesz siłowo ze sztangą.",
        },
      ],
    },
    nl: {
      badge: "Heavy-Duty • Sporters & Brede Bouw (Tot 150 kg / 330 lbs)",
      subtitle:
        "30% breder meerlaags deck (30 cm) en versterkte slede met dubbele borgpen tot 150 kg (330 lbs) en 206 cm — gebouwd voor krachtsporters, brede schouders en lange gebruikers.",
      keyFeature:
        "Maximaal schoudercomfort en axiale stijfheid voor powerlifters, CrossFit-atleten en gebruikers boven 100 kg of 193 cm.",
      heightLimitLabel: "Tot 206 cm (6'9\")",
      boardWeightLabel: "13,6 kg (30 lbs)",
      material: "Versterkte hoogwaardige meerlaagse kern van Karpatengrenen",
      construction: "Extra breed Heavy-Duty paneel (30 cm)",
      mobility: "Versterkte 16\" staandermontage of vrijstaande standaard",
      inclineRange: "8° tot 90°",
      foldedDepth: "Versterkt wandprofiel van 7 cm (2,8\")",
      includes: [
        "Versterkte Glisson-lus met brede ergonomische vulling (Gratis meegeleverd)",
        "Extra brede slede van vliegtuiglegering met dubbele borgpennen",
        "Zware 16\" staander-montageset & muurankers voor metselwerk",
        "Atletengids voor rugherstel na deadlifts en squats",
        "60 dagen thuisproef & 1 jaar constructiegarantie",
      ],
      galleryLabels: [
        "Breed Heavy-Duty Board",
        "Specificatie van breed 30 cm deck",
        "Dubbele veiligheidsborgpen",
        "Houtnerf van versterkte kern",
        "Zware montageset",
      ],
      faqs: [
        {
          q: "Wanneer kies ik de Versterkte Brede 30 cm uitvoering boven Standaard 26 cm?",
          a: "Kies de Brede 30 cm uitvoering als u meer dan 100 kg weegt (tot 150 kg / 330 lbs), langer bent dan 193 cm (tot 206 cm / 6'9\"), brede schouders heeft of zwaar met gewichten traint.",
        },
      ],
    },
  },
  "select-alder-board": {
    es: {
      badge: "Pino de los Cárpatos • Clásica 26 cm",
      subtitle:
        "Elaborada artesanalmente en pino resonante de los Cárpatos multicapa (Claro Natural o Nogal Oscuro), hasta 100 kg — las ediciones en aliso fueron una serie limitada anterior.",
      keyFeature:
        "Pino de los Cárpatos en acabado Claro Natural o Nogal Oscuro (26 cm estándar, hasta 100 kg) — equilibrio óptimo entre elasticidad anatómica y resistencia.",
      heightLimitLabel: "Hasta 6'4\" (193 cm)",
      boardWeightLabel: "21–24 lbs (9,5–11 kg)",
      material: "Pino Resonante de los Cárpatos Multicapa (Claro Natural / Nogal Oscuro)",
      construction: "Panel Laminado Artesanal de Pino de los Cárpatos",
      mobility: "Ajuste Ligero del Ángulo Sin Esfuerzo",
      inclineRange: "8° a 90° (más tracción inversa suave de -25°)",
      foldedDepth: "Perfil delgado de 2.4\" (6 cm) contra la pared",
      includes: [
        "Lazo de Glisson patentado en algodón (Incluido Gratis)",
        "Mecanismo de carro pulido de deslizamiento ultrasuave",
        "Kit de montaje en vigas 16\" con embellecedores decorativos",
        "Programa Digital en Video de 30 Días y guía de inicio rápido",
        "Prueba en Casa de 60 Días y Garantía Artesanal de 1 Año",
      ],
      galleryLabels: [
        "Veta Natural de Pino de los Cárpatos",
        "Acabado Claro Natural o Nogal Oscuro",
        "Perfil Artesanal",
        "Manejo Ligero y Suave",
        "Artesanía en Madera Natural",
      ],
      faqs: [
        {
          q: "¿Qué madera y acabados están disponibles actualmente?",
          a: "Todas las tablas Evminov actuales se fabrican exclusivamente en pino resonante de los Cárpatos multicapa en dos acabados: Pino Claro Natural y Pino Nogal Oscuro (los lotes anteriores fueron ediciones limitadas).",
        },
      ],
    },
    fr: {
      badge: "Pin des Carpates • Classique 26 cm",
      subtitle:
        "Façonnée à la main en pin résonant des Carpates multicouche (Clair Naturel ou Noyer Foncé), jusqu'à 100 kg.",
      keyFeature:
        "Pin des Carpates en finition Claire Naturelle ou Noyer Foncé (26 cm standard, jusqu'à 100 kg) — équilibre optimal entre souplesse et solidité.",
      heightLimitLabel: "Jusqu'à 193 cm (6'4\")",
      boardWeightLabel: "9,5–11 kg (21–24 lbs)",
      material: "Pin Résonant des Carpates Multicouche (Clair Naturel / Noyer Foncé)",
      construction: "Panneau Lamellé Artisanal en Pin des Carpates",
      mobility: "Réglage d'Angle Léger et Sans Effort",
      inclineRange: "8° à 90° (plus traction inversée douce à -25°)",
      foldedDepth: "Profil mural fin de 6 cm (2,4\")",
      includes: [
        "Boucle de Glisson brevetée en coton (Incluse Gratuitement)",
        "Chariot poli en alliage à glissement fluide",
        "Kit mural montants 16\" avec caches de finition décoratifs",
        "Programme Vidéo Numérique 30 Jours et fiche de démarrage",
        "Essai à Domicile 60 Jours et Garantie Artisanale 1 An",
      ],
      galleryLabels: [
        "Grain Naturel du Pin des Carpates",
        "Finition Clair Naturel ou Noyer Foncé",
        "Profil Artisanal",
        "Manipulation Légère et Fluide",
        "Savoir-Faire du Bois",
      ],
      faqs: [
        {
          q: "Quelle essence de bois et quelles finitions sont proposées ?",
          a: "Toutes les planches Evminov actuelles sont fabriquées exclusivement en pin résonant des Carpates multicouche en deux teintes : Pin Clair Naturel et Pin Noyer Foncé.",
        },
      ],
    },
    uk: {
      badge: "Карпатська Сосна • Класика 26 см",
      subtitle:
        "Ручна робота з багатошарової резонансної карпатської сосни у Світлому Натуральному або Темному Горіховому кольорі (Стандарт 26 см до 100 кг).",
      keyFeature:
        "Карпатська сосна у світлому або темному покритті (стандарт 26 см до 100 кг) — оптимальний баланс амортизаційної пружності та міцності.",
      heightLimitLabel: "До 193 см (6'4\")",
      boardWeightLabel: "9,5–11 кг (21–24 lbs)",
      material: "Резонансна Карпатська Сосна (Світла Натуральна / Темний Горіх)",
      construction: "Авторська багатошарова панель з карпатської сосни",
      mobility: "Легке регулювання кута без зайвих зусиль",
      inclineRange: "Від 8° до 90° (плюс м'яка зворотна тракція до -25°)",
      foldedDepth: "Тонкий настінний профіль 6 см (2.4\")",
      includes: [
        "Запатентована бавовняна петля Гліссона (У подарунок)",
        "Відполірована каретка зі сплаву з плавним ходом",
        "Монтажний комплект 16\" із декоративними накладками",
        "Цифрова 30-денна відеопрограма та стартовий чеклист",
        "60 днів домашнього тест-драйву та 1 рік гарантії майстерності",
      ],
      galleryLabels: [
        "Текстура Карпатської Сосни",
        "Світлий Натуральний або Темний Горіх",
        "Авторський Профіль",
        "Легке Зручне Регулювання",
        "Майстерність Обробки Деревини",
      ],
      faqs: [
        {
          q: "З якої деревини та в яких кольорах виготовляються дошки зараз?",
          a: "Усі актуальні моделі Профілактора Євмінова виготовляються виключно з багатошарової карпатської сосни у двох кольорах: Світла Натуральна Сосна та Темний Горіх.",
        },
      ],
    },
    ru: {
      badge: "Карпатская Сосна • Классика 26 см",
      subtitle:
        "Ручная работа из многослойной резонансной карпатской сосны в Светлом Натуральном или Тёмном Ореховом оттенке (Стандарт 26 см до 100 кг).",
      keyFeature:
        "Карпатская сосна в светлом или тёмном покрытии (стандарт 26 см до 100 кг) — оптимальный баланс амортизирующей упругости и прочности.",
      heightLimitLabel: "До 193 см (6'4\")",
      boardWeightLabel: "9,5–11 кг (21–24 lbs)",
      material: "Резонансная Карпатская Сосна (Светлая Натуральная / Тёмный Орех)",
      construction: "Авторская многослойная панель из карпатской сосны",
      mobility: "Лёгкая регулировка угла наклона без усилий",
      inclineRange: "От 8° до 90° (плюс мягкая обратная тракция до -25°)",
      foldedDepth: "Тонкий настенный профиль 6 см (2.4\")",
      includes: [
        "Запатентованная хлопковая петля Глиссона (Бесплатно)",
        "Отполированная каретка из сплава с плавным ходом",
        "Монтажный комплект 16\" с декоративными накладками",
        "Цифровая 30-дневная видеопрограмма и стартовый чеклист",
        "60 дней домашнего теста и 1 год гарантии качества",
      ],
      galleryLabels: [
        "Текстура Карпатской Сосны",
        "Светлая Натуральная или Тёмный Орех",
        "Авторский Профиль",
        "Лёгкая Удобная Регулировка",
        "Мастерство Обработки Древесины",
      ],
      faqs: [
        {
          q: "Из какой древесины и в каких цветах сейчас производятся доски?",
          a: "Все актуальные Профилакторы Евминова изготавливаются исключительно из многослойной карпатской сосны в двух цветах: Светлая Натуральная Сосна и Тёмный Орех.",
        },
      ],
    },
    de: {
      badge: "Karpatenkiefer • Klassik 26 cm",
      subtitle:
        "Handgefertigt aus mehrschichtiger resonanter Karpatenkiefer in Heller Natur-Ausführung oder Dunkelwalnuss (Standard 26 cm bis 100 kg).",
      keyFeature:
        "Karpatenkiefer in Hell oder Dunkelwalnuss (26 cm Standard bis 100 kg) – ausgewogene anatomische Federung und hohe Langlebigkeit.",
      heightLimitLabel: "Bis 193 cm (6'4\")",
      boardWeightLabel: "9,5–11 kg (21–24 lbs)",
      material: "Mehrschichtige Resonante Karpatenkiefer (Hell / Dunkelwalnuss)",
      construction: "Handgefertigte laminierte Karpatenkiefer-Planke",
      mobility: "Mühelose, leichte Winkelverstellung",
      inclineRange: "8° bis 90° (plus sanfte -25° Umkehrtraktion)",
      foldedDepth: "Schlankes 6-cm-Wandprofil (2,4\")",
      includes: [
        "Patentierte Glisson-Schlaufe aus Baumwolle (Kostenlos enthalten)",
        "Polierter Leichtmetall-Schlitten mit besonders ruhigem Lauf",
        "16\"-Ständer-Montageset mit dekorativen Abdeckkappen",
        "Digitales 30-Tage-Videoprogramm & Start-Checkliste",
        "60-Tage-Heimtest & 1 Jahr Handwerksgarantie",
      ],
      galleryLabels: [
        "Maserung der Karpatenkiefer",
        "Helle Natur- oder Dunkelwalnuss-Optik",
        "Handwerks-Profil",
        "Leichtes, geschmeidiges Handling",
        "Holzhandwerkskunst",
      ],
      faqs: [
        {
          q: "Welches Holz und welche Farbtöne sind aktuell erhältlich?",
          a: "Alle aktuellen Evminov Boards werden ausschließlich aus mehrschichtiger Karpatenkiefer in den zwei Tönen Helle Natur-Kiefer und Dunkle Walnuss-Kiefer gefertigt.",
        },
      ],
    },
    pl: {
      badge: "Sosna karpacka • Klasyk 26 cm",
      subtitle:
        "Ręcznie wykonana z wielowarstwowej rezonującej sosny karpackiej w wykończeniu Jasna Naturalna lub Ciemny Orzech (Standard 26 cm do 100 kg).",
      keyFeature:
        "Sosna karpacka w wariancie Jasnym lub Ciemnym Orzechu (26 cm do 100 kg) — optymalna sprężystość i trwałość.",
      heightLimitLabel: "Do 193 cm (6'4\")",
      boardWeightLabel: "9,5–11 kg (21–24 lbs)",
      material: "Wielowarstwowa rezonująca sosna karpacka (Jasna / Ciemny Orzech)",
      construction: "Rzemieślnicza warstwowa deska z sosny karpackiej",
      mobility: "Lekka regulacja kąta bez wysiłku",
      inclineRange: "Od 8° do 90° (plus łagodna trakcja odwrotna -25°)",
      foldedDepth: "Smukły profil przyścienny 6 cm (2,4\")",
      includes: [
        "Opatentowana bawełniana pętla Glissona (W zestawie gratis)",
        "Polerowany wózek ze stopu lekkiego o niezwykle płynnym przesuwie",
        "Zestaw montażowy na słupki 16\" z ozdobnymi zaślepkami",
        "Cyfrowy 30-dniowy program wideo i instrukcja startowa",
        "60-dniowy test domowy i 1 rok gwarancji rzemieślniczej",
      ],
      galleryLabels: [
        "Naturalne usłojenie sosny karpackiej",
        "Jasna Naturalna Sosna lub Ciemny Orzech",
        "Rzemieślniczy profil",
        "Lekka i płynna regulacja",
        "Kunszt obróbki drewna",
      ],
      faqs: [
        {
          q: "Z jakiego drewna i w jakich kolorach dostępne są obecne deski?",
          a: "Wszystkie aktualne modele Deski Evminova powstają wyłącznie z wielowarstwowej sosny karpackiej w dwóch kolorach: Jasna Naturalna Sosna i Ciemny Orzech.",
        },
      ],
    },
    nl: {
      badge: "Karpatengrenen • Klassiek 26 cm",
      subtitle:
        "Handgemaakt van meerlaags resonerend Karpatengrenen in Licht Natuurlijk of Donker Walnoot (Standaard 26 cm tot 100 kg).",
      keyFeature:
        "Karpatengrenen in Licht Natuurlijk of Donker Walnoot (26 cm tot 100 kg) — optimale vering en duurzaamheid.",
      heightLimitLabel: "Tot 193 cm (6'4\")",
      boardWeightLabel: "9,5–11 kg (21–24 lbs)",
      material: "Meerlaags resonerend Karpatengrenen (Licht / Donker Walnoot)",
      construction: "Handgemaakte gelamineerde Karpatengrenen plank",
      mobility: "Moeiteloze, lichte hoekverstelling",
      inclineRange: "8° tot 90° (plus milde omgekeerde tractie -25°)",
      foldedDepth: "Slank wandprofiel van 6 cm (2,4\")",
      includes: [
        "Gepatenteerde katoenen Glisson-lus (Gratis meegeleverd)",
        "Gepolijste lichtmetalen slede met uiterst soepele loop",
        "16\" staander-montageset met decoratieve afdekkapjes",
        "Digitaal 30-dagen videoprogramma & snelstartchecklist",
        "60 dagen thuisproef & 1 jaar ambachtelijke garantie",
      ],
      galleryLabels: [
        "Natuurlijke nerf van Karpatengrenen",
        "Licht Natuurlijk of Donker Walnoot",
        "Ambachtelijk profiel",
        "Lichte, soepele hantering",
        "Houtbewerking op topniveau",
      ],
      faqs: [
        {
          q: "Welk hout en welke kleuren worden momenteel geleverd?",
          a: "Alle actuele Evminov Boards worden uitsluitend gemaakt van meerlaags Karpatengrenen in twee tinten: Licht Natuurlijk Grenen en Donker Walnootgrenen.",
        },
      ],
    },
  },
  "free-standing-stand": {
    es: {
      badge: "Para Inquilinos y Apartamentos • Cero Perforaciones",
      subtitle:
        "Robusto soporte escalera independiente de madera de haya y acero con pintura electrostática que permite ajustes completos de 8°–90° sin perforar ni un solo agujero en la pared.",
      keyFeature:
        "Desmontaje sin herramientas en 3 minutos, bases de goma antirayaduras y resistencia de hasta 350 lbs — compatible con todas las tablas Evminov.",
      heightLimitLabel: "Compatible con todas las tablas Evminov",
      boardWeightLabel: "24 lbs (10.9 kg)",
      material: "Madera de haya secada al horno y marco de acero pintado al polvo",
      construction: "Soporte Escalera Independiente Desmontable",
      mobility: "Armado y Desarmado Sin Herramientas en 3 Minutos",
      inclineRange: "Peldaños completos de 8° a 90°",
      foldedDepth: "Ocupa menos de 3.5 pies² (0.33 m²) en el suelo",
      includes: [
        "Pasadores de bloqueo sin herramientas y herrajes de seguridad",
        "Almohadillas de goma antirayaduras para proteger el piso",
        "Guía ilustrada de armado y videos QR paso a paso",
      ],
      galleryLabels: [
        "Instalación Independiente en Apartamento",
        "Compatible con Todas las Tablas",
      ],
      faqs: [
        {
          q: "¿El Soporte Independiente raya pisos de madera?",
          a: "No. Incluye amplias almohadillas de goma que no marcan ni rayan madera, cerámica, vinilo ni alfombra, manteniendo una estabilidad total.",
        },
      ],
    },
    fr: {
      badge: "Locataires & Appartements • Zéro Perçage Mural",
      subtitle:
        "Support échelle autoportant robuste en bois de hêtre et acier thermolaqué permettant tous les réglages de 8° à 90° sans percer un seul trou dans le mur.",
      keyFeature:
        "Montage/démontage sans outil en 3 minutes, patins caoutchouc anti-rayures, capacité jusqu'à 159 kg (350 lb) — compatible avec toutes les planches Evminov.",
      heightLimitLabel: "Compatible avec toutes les planches Evminov",
      boardWeightLabel: "10,9 kg (24 lb)",
      material: "Bois de hêtre séché au four et cadre en acier thermolaqué",
      construction: "Support Échelle Autoportant Démontable",
      mobility: "Montage et Démontage Sans Outil en 3 Minutes",
      inclineRange: "Échelons complets de 8° à 90°",
      foldedDepth: "Emprise au sol inférieure à 0,33 m² (3,5 pi²)",
      includes: [
        "Goupilles de verrouillage sans outil et visserie de sécurité",
        "Patins caoutchouc protecteurs anti-rayures pour sols",
        "Notice de montage illustrée et vidéos QR étape par étape",
      ],
      galleryLabels: [
        "Installation Autoportante en Appartement",
        "Compatible avec Toutes les Planches",
      ],
      faqs: [
        {
          q: "Le Support Autoportant risque-t-il de rayer le parquet ?",
          a: "Non. Il est équipé de larges patins en caoutchouc non marquant qui protègent le parquet, le carrelage, le vinyle et la moquette tout en garantissant une stabilité parfaite.",
        },
      ],
    },
    uk: {
      badge: "Для Орендованого Житла та Квартир • Без Свердління",
      subtitle:
        "Міцна підлогова стійка-драбина з висушеного бука та сталі з порошковим покриттям дозволяє налаштовувати будь-який кут 8°–90° без жодного отвору у стіні.",
      keyFeature:
        "Збирання й розбирання без інструментів за 3 хвилини, прогумовані опори без подряпин, навантаження до 159 кг — сумісна з усіма дошками Evminov.",
      heightLimitLabel: "Сумісна з усіма моделями Evminov",
      boardWeightLabel: "10,9 кг (24 lbs)",
      material: "Камерно сушений бук і сталевий каркас із порошковим покриттям",
      construction: "Розбірна підлогова стійка-драбина",
      mobility: "Монтаж і розбирання за 3 хвилини без інструментів",
      inclineRange: "Повний діапазон перекладин 8°–90°",
      foldedDepth: "Займає менше 0,33 м² площі підлоги",
      includes: [
        "Фіксуючі штифти без інструментів та захисна фурнітура",
        "Прогумовані накладки для захисту паркету й ламінату",
        "Ілюстрована інструкція зі збирання та QR-відеоінструкції",
      ],
      galleryLabels: [
        "Підлогове Встановлення у Квартирі",
        "Сумісність з Усіма Моделями Дощок",
      ],
      faqs: [
        {
          q: "Чи дряпає підлогова стійка паркет або дерев'яну підлогу?",
          a: "Ні. Вона оснащена широкими прогумованими накладками, які не залишають слідів і захищають паркет, плитку, вініл та килимове покриття, зберігаючи повну стійкість.",
        },
      ],
    },
    ru: {
      badge: "Для Съёмных Квартир • Ноль Отверстий в Стене",
      subtitle:
        "Прочная напольная стойка-лестница из высушенного бука и стали с порошковым покрытием обеспечивает полную регулировку углов 8°–90° без единого отверстия в стене.",
      keyFeature:
        "Сборка и разборка без инструментов за 3 минуты, прорезиненные опоры против царапин, нагрузка до 159 кг — совместима со всеми досками Evminov.",
      heightLimitLabel: "Совместима со всеми моделями Evminov",
      boardWeightLabel: "10,9 кг (24 lbs)",
      material: "Камерно сушёный бук и стальной каркас с порошковым покрытием",
      construction: "Разборная напольная стойка-лестница",
      mobility: "Сборка и разборка за 3 минуты без инструментов",
      inclineRange: "Полный диапазон перекладин 8°–90°",
      foldedDepth: "Занимает менее 0,33 м² площади пола",
      includes: [
        "Фиксирующие штифты без инструментов и защитная фурнитура",
        "Прорезиненные накладки для защиты паркета и ламината",
        "Иллюстрированное руководство по сборке и QR-видеоинструкции",
      ],
      galleryLabels: [
        "Напольная Установка в Квартире",
        "Совместимость со Всеми Моделями Досок",
      ],
      faqs: [
        {
          q: "Царапает ли напольная стойка паркет или деревянный пол?",
          a: "Нет. Она оснащена широкими прорезиненными накладками, которые не оставляют следов и берегут паркет, плитку, винил и ковролин, обеспечивая надёжную устойчивость.",
        },
      ],
    },
    de: {
      badge: "Für Mieter & Wohnungen • Null Wandbohrungen",
      subtitle:
        "Stabiler freistehender Leiterständer aus Buchenholz und pulverbeschichtetem Stahl für volle 8°–90° Winkeleinstellung ohne ein einziges Loch in der Wand.",
      keyFeature:
        "Werkzeugloser Auf- und Abbau in 3 Minuten, kratzfeste Gummifüße, belastbar bis 159 kg (350 lbs) – kompatibel mit jedem Evminov Board.",
      heightLimitLabel: "Kompatibel mit allen Evminov Boards",
      boardWeightLabel: "10,9 kg (24 lbs)",
      material: "Kammergetrocknetes Buchenholz & pulverbeschichteter Stahlrahmen",
      construction: "Freistehender zerlegbarer Leiterständer",
      mobility: "Werkzeugloser Auf- & Abbau in 3 Minuten",
      inclineRange: "Voller Sprossenbereich von 8° bis 90°",
      foldedDepth: "Weniger als 0,33 m² (3,5 sq ft) Stellfläche",
      includes: [
        "Werkzeuglose Sicherungsstifte & Sicherheitsbeschläge",
        "Kratzfeste gummierte Bodenschutz-Auflagen",
        "Illustrierte Aufbauanleitung & QR-Videoanleitung",
      ],
      galleryLabels: [
        "Freistehende Aufstellung in der Wohnung",
        "Kompatibel mit allen Boards",
      ],
      faqs: [
        {
          q: "Zerkratzt der Freistehende Ständer Parkett- oder Holzböden?",
          a: "Nein. Er verfügt über breite, abriebfreie gummierte Schutzfüße, die Parkett, Fliesen, Vinyl und Teppich schonen und gleichzeitig felsenfesten Stand bieten.",
        },
      ],
    },
    pl: {
      badge: "Dla najemców i mieszkań • Zero wiercenia w ścianie",
      subtitle:
        "Solidny wolnostojący 4-częściowy stojak drabinkowy (maks. wysokość 123 cm) z drewna bukowego i stali malowanej proszkowo umożliwiający regulację kąta 8°–90° bez wiercenia w ścianach.",
      keyFeature:
        "Montaż i demontaż w 3 minuty bez narzędzi, gumowe stopki chroniące podłogę, nośność do 159 kg (350 lbs) — pasuje do każdej deski Evminova (26 cm i 30 cm).",
      heightLimitLabel: "Kompatybilny ze wszystkimi deskami Evminova",
      boardWeightLabel: "10,9 kg (24 lbs)",
      material: "Sezonowane drewno bukowe i stalowa rama malowana proszkowo",
      construction: "Wolnostojący rozkładany stojak drabinkowy",
      mobility: "Składanie i rozkładanie bez narzędzi w 3 minuty",
      inclineRange: "Pełny zakres szczebli od 8° do 90°",
      foldedDepth: "Zajmuje mniej niż 0,33 m² (3,5 sq ft) powierzchni podłogi",
      includes: [
        "Beznarzędziowe trzpienie blokujące i okucia zabezpieczające",
        "Nierysujące gumowane nakładki ochronne na podłogę",
        "Ilustrowana instrukcja montażu i wideo QR krok po kroku",
      ],
      galleryLabels: [
        "Wolnostojące ustawienie w mieszkaniu",
        "Kompatybilny z każdą deską Evminova",
      ],
      faqs: [
        {
          q: "Czy wolnostojący stojak rysuje parkiet lub drewnianą podłogę?",
          a: "Nie. Wyposażony jest w szerokie, niebrudzące gumowe nakładki ochronne, które zabezpieczają parkiet, panele, płytki i wykładzinę przy zachowaniu pełnej stabilności.",
        },
      ],
    },
    nl: {
      badge: "Voor huurders & appartementen • Zonder boren",
      subtitle:
        "Stevige vrijstaande 4-delige ladderstandaard (max. hoogte 123 cm) van beukenhout en gepoedercoat staal voor volledige hoekverstelling van 8°–90° zonder één gat in de muur te boren.",
      keyFeature:
        "Zonder gereedschap op te bouwen in 3 minuten, krasvrije rubberen voetjes, belastbaar tot 159 kg (350 lbs) — geschikt voor elk Standaard 26 cm en Versterkt 30 cm Evminov Board.",
      heightLimitLabel: "Geschikt voor alle Evminov Boards",
      boardWeightLabel: "10,9 kg (24 lbs)",
      material: "Ovengedroogd beukenhout & gepoedercoat stalen frame",
      construction: "Vrijstaande demontabele ladderstandaard",
      mobility: "Op- en afbouw zonder gereedschap in 3 minuten",
      inclineRange: "Volledig sportenbereik van 8° tot 90°",
      foldedDepth: "Minder dan 0,33 m² (3,5 sq ft) vloeroppervlak",
      includes: [
        "Gereedschapsloze borgpennen & veiligheidsbeslag",
        "Krasvrije rubberen vloerbeschermers",
        "Geïllustreerde montagehandleiding & QR-video's stap voor stap",
      ],
      galleryLabels: [
        "Vrijstaande opstelling in appartement",
        "Geschikt voor alle Evminov Boards",
      ],
      faqs: [
        {
          q: "Maakt de vrijstaande ladderstandaard krassen op parket- of houten vloeren?",
          a: "Nee. De standaard heeft brede, niet-afgevende rubberen beschermdoppen die parket, laminaat, tegels en tapijt beschermen en tegelijk volledige stabiliteit bieden.",
        },
      ],
    },
  },
};

export function formatWeightLimit(weightLbs: number, lang: Locale): string {
  const kg = lbsToKg(weightLbs);
  switch (lang) {
    case "es":
      return `Hasta ${weightLbs} lbs (${kg} kg)`;
    case "fr":
      return `Jusqu'à ${kg} kg (${weightLbs} lb)`;
    case "uk":
      return `До ${kg} кг (${weightLbs} lbs)`;
    case "ru":
      return `До ${kg} кг (${weightLbs} lbs)`;
    case "de":
      return `Bis ${kg} kg (${weightLbs} lbs)`;
    case "pl":
      return `Do ${kg} kg (${weightLbs} lbs)`;
    case "nl":
      return `Tot ${kg} kg (${weightLbs} lbs)`;
    case "en":
    default:
      return `Up to ${weightLbs} lbs`;
  }
}

const UA_RU_PRODUCT_PATCHES: Record<string, ProductLocalePatch> = {
  "1-piece-solid-board": {
    badge: "Выбор №1 в Украине • Цельный из 1 части • 26 см / 30 см",
    subtitle:
      "Монолитный классический Профилактор Евминова (230–245 см) без стыков — самая выгодная цена и самая дешёвая доставка по Украине (3–5 рабочих дней). Стандарт 26 см (9 550 ₴, до 100 кг) или Усиленный 30 см (10 000 ₴, >100 кг) в светлом или тёмном дереве.",
    keyFeature:
      "Цельная неразборная панель 230–245 см напрямую с производства в Украине: Стандарт 26 см (9 550 ₴) или Усиленный 30 см (10 000 ₴). Лучшее соотношение цены и жёсткости для дома.",
    heightLimitLabel: "Длина 230–245 см (Рост до 193 см / Широкий до 205 см)",
    boardWeightLabel: "Ширина: 26 см Стандарт / 30 см Усиленный",
    material: "Цельная карпатская сосна: Светлый (Натуральная Сосна) или Тёмный (Тёмный Орех)",
    construction: "Цельная монолитная панель из 1 части (230–245 см) • 26 см или 30 см",
    mobility: "Доставка по Украине 3–5 рабочих дней • Минимальная стоимость пересылки • 10 аксессуаров",
    inclineRange: "От 8° до 90°",
    foldedDepth: "Цельная панель 230–245 см (крепление на стену, шведскую стенку или стойку-лесенку)",
    includes: [
      "Ширина на выбор: Стандарт 26 см (9 550 ₴, до 100 кг) или Усиленный широкий 30 см (10 000 ₴, более 100 кг)",
      "Цвет на выбор: Светлый (Натуральная Сосна) или Тёмный (Тёмный Орех)",
      "Петля Глиссона в подарок, крепление на стену, методичка упражнений и техпаспорт с голограммой",
      "Совместим со стойкой-лесенкой (5 000 ₴), крючками (755 ₴) и цельной защитной панелью на стену (3 600 / 3 750 ₴)",
      "Доставка по Украине 3–5 рабочих дней • 60 дней теста и гарантия 1 год от производителя",
    ],
    galleryLabels: [
      "Цельный Профилактор Евминова (230–245 см)",
      "Светлый и Тёмный цвета",
      "Цельная защитная панель на стену (опция)",
      "Крючки на стойку / шведскую стенку (опция)",
      "Мягкие рукоятки подвижной каретки",
      "Петля Глиссона в подарок",
    ],
    faqs: [
      {
        q: "Почему цельный Профилактор из 1 части — лучший выбор для Украины?",
        a: "В Украине не действуют международные почтовые ограничения 120 см, поэтому цельная доска дешевле в производстве (9 550 ₴ вместо 11 100–11 750 ₴ за разборную), не требует сборки и обладает максимальной монолитной упругостью.",
      },
      {
        q: "Какую ширину выбрать: Стандарт 26 см или Усиленный 30 см?",
        a: "Выбирайте Стандарт 26 см (9 550 ₴) при весе до 100 кг. Для веса более 100 кг (до 150 кг) или большей опоры плеч выбирайте Усиленный широкий 30 см (10 000 ₴).",
      },
    ],
  },
  "2-piece-full-board": {
    badge: "Разборный из 2-х частей (230–245 см) • 26 см / 30 см",
    subtitle:
      "Полноразмерный Профилактор 230–245 см из 2-х частей — удобно заносить в лифт, перевозить в авто или убирать на хранение. Доставка по Украине 3–5 рабочих дней.",
    keyFeature:
      "Полная длина 230–245 см из 2 секций со стальным замком: Стандарт 26 см (11 100 ₴) или Усиленный 30 см (11 550 ₴). Светлый или тёмный цвет.",
    heightLimitLabel: "Длина 230–245 см (Рост до 193 см / Широкий до 205 см)",
    boardWeightLabel: "Ширина: 26 см Стандарт / 30 см Усиленный",
    material: "Карпатская сосна: Светлый (Сосна) или Тёмный (Орех) со стальной муфтой",
    construction: "Разборная панель из 2-х частей (230–245 см) • 26 см или 30 см",
    mobility: "Доставка по Украине 3–5 рабочих дней • Удобная перевозка в авто",
    inclineRange: "От 8° до 90°",
    foldedDepth: "2 секции со стальным стыковочным замком",
    includes: [
      "Ширина на выбор: Стандарт 26 см (11 100 ₴, до 100 кг) или Усиленный широкий 30 см (11 550 ₴, более 100 кг)",
      "Цвет на выбор: Светлый (Натуральная Сосна) или Тёмный (Тёмный Орех)",
      "Петля Глиссона в подарок, крепление на стену, методичка и техпаспорт с голограммой",
      "Совместим со стойкой-лесенкой (5 000 ₴), крючками (755 ₴) и защитными панелями на стену",
      "Доставка по Украине 3–5 рабочих дней • 60 дней теста и гарантия 1 год",
    ],
    galleryLabels: [
      "Профилактор из 2-х частей (230–245 см)",
      "Светлый и Тёмный цвета",
      "Крючки на стойку / шведскую стенку (опция)",
      "Петля Глиссона в подарок",
    ],
    faqs: [
      {
        q: "Кому подойдёт Профилактор 230–245 см из 2-х частей?",
        a: "Тем, кому нужно регулярно перевозить полноразмерный тренажёр в багажнике автомобиля или заносить в узкий лифт.",
      },
    ],
  },
  "3-piece-travel-board": {
    badge: "3 разборные части (230–245 см) • 26 см / 30 см",
    subtitle:
      "Максимально компактный при перевозке полноразмерный Профилактор (230–245 см) из 3-х частей. Доставка по Украине 3–5 рабочих дней.",
    keyFeature:
      "Разборная панель из 3-х частей 230–245 см: Стандарт 26 см (11 750 ₴) или Усиленный 30 см (12 200 ₴). Опционально: комплект чехлов из 2 сумок (2 450 ₴).",
    heightLimitLabel: "Длина 230–245 см (Рост до 193 см / Широкий до 205 см)",
    boardWeightLabel: "Ширина: 26 см Стандарт / 30 см Усиленный",
    material: "Карпатская сосна: Светлый (Сосна) или Тёмный (Орех) с двойными муфтами",
    construction: "Разборная панель из 3-х частей (230–245 см) • 26 см или 30 см",
    mobility: "Доставка по Украине 3–5 рабочих дней • Удобно брать в поездки",
    inclineRange: "От 8° до 90°",
    foldedDepth: "3 разборные секции (помещаются в комплект чехлов из 2 сумок за 2 450 ₴)",
    includes: [
      "Ширина на выбор: Стандарт 26 см (11 750 ₴, до 100 кг) или Усиленный широкий 30 см (12 200 ₴, более 100 кг)",
      "Цвет на выбор: Светлый (Натуральная Сосна) или Тёмный (Тёмный Орех)",
      "Петля Глиссона в подарок, крепление на стену, методичка и техпаспорт с голограммой",
      "Совместим с комплектом чехлов из 2 сумок (2 450 ₴), стойкой-лесенкой (5 000 ₴) и крючками (755 ₴)",
      "Доставка по Украине 3–5 рабочих дней • 60 дней теста и гарантия 1 год",
    ],
    galleryLabels: [
      "Профилактор из 3-х частей (230–245 см)",
      "Светлый и Тёмный цвета",
      "Комплект чехлов из 2 сумок (опция)",
      "Крючки на стойку / шведскую стенку (опция)",
      "Петля Глиссона в подарок",
    ],
    faqs: [
      {
        q: "Кому подойдёт модель из 3-х частей в Украине?",
        a: "Она удобна, если важен минимальный размер секций для поездок вместе с комплектом чехлов из двух сумок (2 450 ₴).",
      },
    ],
  },
  "2-piece-folding-board": {
    badge: "Только из 2-х частей • 26 см Стандарт / 30 см Усиленная",
    subtitle:
      "Фирменная компактная модель «Зубная щётка для позвоночника» — выпускается исключительно из 2-х разборных частей для хранения дома или в шкафу. Доставка по Украине 3–5 рабочих дней.",
    keyFeature:
      "Только из 2-х частей: Стандарт 26 см (11 750 ₴) или Усиленная 30 см (12 200 ₴), светлая или тёмная. Отдельный чехол — 1 сумка (2 450 ₴).",
    heightLimitLabel: "Компактная 2-секционная (Рост до 193 см / Широкая до 205 см)",
    boardWeightLabel: "Ширина: 26 см Стандарт / 30 см Усиленная",
    material: "Карпатская сосна: Светлый (Сосна) или Тёмный (Орех) со стальным замком",
    construction: "Только из 2-х разборных частей • 26 см или 30 см",
    mobility: "Доставка по Украине 3–5 рабочих дней • Компактное хранение дома",
    inclineRange: "От 8° до 90°",
    foldedDepth: "2 компактные секции (чехол для ЗЩ — 1 сумка за 2 450 ₴)",
    includes: [
      "Ширина на выбор: Стандарт 26 см (11 750 ₴, до 100 кг) или Усиленная 30 см (12 200 ₴, более 100 кг)",
      "Цвет на выбор: Светлый (Натуральная Сосна) или Тёмный (Тёмный Орех)",
      "Петля Глиссона в подарок, крепление на стену, методичка и техпаспорт с голограммой",
      "Совместима с чехлом для ЗЩ (1 сумка — 2 450 ₴), стойкой-лесенкой (5 000 ₴) и крючками (755 ₴)",
      "Доставка по Украине 3–5 рабочих дней • 60 дней теста и гарантия 1 год",
    ],
    galleryLabels: [
      "«Зубная щётка» из 2-х частей",
      "Светлый и Тёмный цвета",
      "Тёмный Орех",
      "Мягкие рукоятки каретки",
      "Крючки на стойку / шведскую стенку (опция)",
      "Петля Глиссона в подарок",
    ],
    faqs: [
      {
        q: "Бывает ли «Зубная щётка» цельной из 1 части?",
        a: "Нет, эта модель выпускается исключительно из 2-х разборных частей (Стандарт 26 см — 11 750 ₴, Усиленная 30 см — 12 200 ₴).",
      },
    ],
  },
};

function makeEuBoardPatch(opts: {
  badge: string;
  subtitle: string;
  keyFeature: string;
  heightLimitLabel: string;
  boardWeightLabel: string;
  material: string;
  construction: string;
  mobility: string;
  inclineRange: string;
  foldedDepth: string;
  includes: string[];
  galleryLabels: string[];
  faqs: Array<{ q: string; a: string }>;
}): ProductLocalePatch {
  return opts;
}

const EU_PRODUCT_PATCHES: Record<string, Partial<Record<Locale, ProductLocalePatch>>> = {
  "1-piece-solid-board": {
    es: makeEuBoardPatch({
      badge: "Maciza 1 Pieza (230–245 cm) • Solo Transportista Privado • €195 / €205",
      subtitle:
        "Tabla maciza de 1 pieza (230–245 cm) en €195 Estándar 26 cm o €205 Reforzada 30 cm (>100 kg), acabado Claro u Oscuro. Envío a Europa solo por transportista privado (furgoneta/microbús/coche). Bajo pedido, la desmontamos para ocupar el mínimo espacio: solo el tablero plano envuelto aparte y el carro con patas en una caja pequeña.",
      keyFeature:
        "Panel macizo de 1 pieza (€195 / €205) • Entrega en Europa solo mediante transportista privado (furgoneta/coche). Desmontaje compacto bajo pedido.",
      heightLimitLabel: "Tabla 230–245 cm (Hasta 193 cm / Ancha hasta 205 cm)",
      boardWeightLabel: "Ancho: 26 cm Estándar / 30 cm Reforzada",
      material: "Pino macizo resonante: Claro u Oscuro (Pino Nogal)",
      construction: "Panel sólido de 1 pieza (230–245 cm) • 26 cm o 30 cm • Transportista privado",
      mobility: "Transportista privado (microbús/furgoneta/coche) • Tablero plano + caja aparte para carro y patas",
      inclineRange: "8° a 90°",
      foldedDepth: "Panel plano 230–245 cm (carro y patas embalados en caja pequeña aparte)",
      includes: [
        "Ancho a elegir: Estándar 26 cm (€195 EUR, ≤100 kg) o Reforzada 30 cm (€205 EUR, >100 kg)",
        "Acabado a elegir: Claro (Pino Natural) u Oscuro (Nogal Oscuro)",
        "Opción transportista privado: desmontamos carro y patas en una caja aparte para colocar solo el tablero plano en el suelo o baca del vehículo",
        "Fronda cervical de Glisson gratis, kit mural, manual y pasaporte oficial",
        "Compatible con soporte 4 piezas (€100), ganchos (€17) y panel mural sólido (€75 / €78)",
      ],
      galleryLabels: [
        "Tabla Evminov maciza de 1 pieza (230–245 cm)",
        "Acabados Claro y Oscuro",
        "Panel protector mural sólido (€75 / €78)",
        "Ganchos para soporte o espaldera (€17)",
        "Carro móvil desmontable",
        "Fronda de Glisson gratis",
      ],
      faqs: [
        {
          q: "¿Cómo pedir la tabla maciza de 1 pieza en Europa?",
          a: "Por superar el límite de 120 cm de paquetería, en Europa se entrega exclusivamente mediante tu transportista privado (microbús, furgoneta o coche). Para mensajería estándar UE elige las tablas plegables de 2 o 3 piezas (€225–€250).",
        },
        {
          q: "¿Cómo se embala para ocupar el mínimo espacio en microbús o coche?",
          a: "Bajo pedido separamos el carro móvil y las patas en una caja pequeña y envolvemos aparte solo el tablero plano, fácil de colocar en el suelo o estante superior.",
        },
      ],
    }),
    fr: makeEuBoardPatch({
      badge: "Monobloc 1 Pièce (230–245 cm) • Transporteur Privé UE • €195 / €205",
      subtitle:
        "Planche monobloc de 230–245 cm (195 € Standard 26 cm / 205 € Large 30 cm >100 kg, Clair ou Foncé). Livraison en Europe uniquement via votre transporteur privé (minibus, utilitaire, voiture). Sur demande, nous la démontons pour un encombrement minimal : panneau plat emballé seul + chariot et pieds dans une petite boîte séparée.",
      keyFeature:
        "Planche monobloc 1 pièce (€195 / €205) • Transporteur privé uniquement en Europe. Démontage plat ultra-compact sur demande.",
      heightLimitLabel: "Longueur 230–245 cm (Jusqu'à 193 cm / Large 205 cm)",
      boardWeightLabel: "Largeur : 26 cm Standard / 30 cm Renforcée",
      material: "Pin massif résonant : Clair ou Foncé (Noyer Foncé)",
      construction: "Panneau monobloc 1 pièce (230–245 cm) • Transporteur privé UE",
      mobility: "Transporteur privé (minibus/utilitaire/voiture) • Panneau plat + petite boîte chariot/pieds",
      inclineRange: "8° à 90°",
      foldedDepth: "Panneau plat 230–245 cm (chariot & pieds emballés séparément)",
      includes: [
        "Largeur : Standard 26 cm (€195 EUR, ≤100 kg) ou Renforcée 30 cm (€205 EUR, >100 kg)",
        "Finition : Clair (Pin Naturel) ou Foncé (Noyer)",
        "Option transporteur privé : démontage du chariot et des pieds en boîte séparée pour glisser le panneau plat au sol ou en galerie",
        "Sangle de Glisson offerte, kit mural, manuel & passeport officiel",
        "Compatible support 4 pièces (€100), crochets (€17) & panneau mural monobloc (€75 / €78)",
      ],
      galleryLabels: [
        "Planche Evminov monobloc 1 pièce",
        "Finitions Clair et Foncé",
        "Panneau mural monobloc (€75 / €78)",
        "Crochets de fixation (€17)",
        "Chariot amovible",
        "Sangle de Glisson offerte",
      ],
      faqs: [
        {
          q: "Comment commander le modèle monobloc 1 pièce en Europe ?",
          a: "Comme il mesure 230–245 cm d'un seul tenant, il est livré en Europe uniquement par transporteur privé (minibus, utilitaire ou voiture). Pour la livraison colis classique UE, choisissez les modèles démontables 2 ou 3 pièces (€225–€250).",
        },
        {
          q: "Prend-il peu de place dans un minibus ou une voiture ?",
          a: "Oui : sur demande, nous retirons le chariot et les pieds dans une petite boîte et n'emballons que la planche plate, facile à poser au sol ou en hauteur.",
        },
      ],
    }),
    de: makeEuBoardPatch({
      badge: "Massiv 1-teilig (230–245 cm) • Nur Privattransport EU • €195 / €205",
      subtitle:
        "Einteiliges Massiv-Board (230–245 cm) für €195 Standard 26 cm oder €205 Breit 30 cm (>100 kg) in Hell oder Dunkel. Lieferung nach Europa ausschließlich per Privattransport/Kurierbus/PKW. Auf Wunsch zerlegen wir es platzsparend: nur das flache Holzbrett verpackt + Schlitten und Füße in einem kleinen separaten Karton.",
      keyFeature:
        "Einteiliges Massiv-Board (€195 / €205) • Europaweit nur per Privattransport (Kleinbus/PKW). Platzsparende Zerlegung auf Wunsch.",
      heightLimitLabel: "Länge 230–245 cm (Bis 193 cm / Breit 205 cm)",
      boardWeightLabel: "Breite: 26 cm Standard / 30 cm Verstärkt",
      material: "Massive Karpatenkiefer: Hell oder Dunkel (Walnuss-Kiefer)",
      construction: "Einteiliges Massiv-Board (230–245 cm) • Nur Privattransport",
      mobility: "Privattransport (Kleinbus/Transporter/PKW) • Flaches Brett + Box für Schlitten & Füße",
      inclineRange: "8° bis 90°",
      foldedDepth: "Flaches Brett 230–245 cm (Schlitten & Füße separat verpackt)",
      includes: [
        "Breite: Standard 26 cm (€195 EUR, ≤100 kg) oder Verstärkt 30 cm (€205 EUR, >100 kg)",
        "Oberfläche: Hell (Natur-Kiefer) oder Dunkel (Dunkelwalnuss)",
        "Platzspar-Pack für Privattransport: Schlitten & Füße im kleinen Karton separat, sodass das flache Brett auf Boden oder Ablage passt",
        "Glisson-Schlinge gratis, Wandhalterung, Handbuch & Produktpass",
        "Kompatibel mit Leiterständer (€100), Haken (€17) & einteiligem Wandschutz (€75 / €78)",
      ],
      galleryLabels: [
        "1-teiliges Massiv-Evminov Board",
        "Helle & dunkle Ausführung",
        "Einteiliger Wandschutz (€75 / €78)",
        "Befestigungshaken (€17)",
        "Abnehmbarer Griffschlitten",
        "Glisson-Schlinge gratis",
      ],
      faqs: [
        {
          q: "Wie kann das einteilige Board nach Europa bestellt werden?",
          a: "Da Standardpaketdienste maximal 120 cm befördern, liefern wir das einteilige 230–245 cm Board (€195 / €205) nach Europa nur über Ihren privaten Transportdienst / Kleinbus / PKW. Für normalen Paketversand wählen Sie die 2- oder 3-teiligen Modelle (€225–€250).",
        },
        {
          q: "Wie wird es für Kleinbus oder PKW platzsparend verpackt?",
          a: "Auf Wunsch legen wir Schlitten und Füße in einen kleinen Karton und verpacken separat nur das flache Brett.",
        },
      ],
    }),
    pl: makeEuBoardPatch({
      badge: "Jednoczęściowa (230–245 cm) • Tylko Przewoźnik Prywatny UE • €195 / €205",
      subtitle:
        "Jednoczęściowa deska lita (230–245 cm): €195 Standard 26 cm lub €205 Szeroka 30 cm (>100 kg), Jasna lub Ciemna. Dostawa do Europy wyłącznie prywatnym przewoźnikiem (bus/autokar/auto). Na życzenie rozkręcamy ją do minimum miejsca: osobno owinięta płaska deska + wózek i nóżki w małym pudełku.",
      keyFeature:
        "Jednoczęściowa deska lita (€195 / €205) • Dostawa do UE wyłącznie prywatnym przewoźnikiem (bus/auto). Opcja płaskiego spakowania.",
      heightLimitLabel: "Długość 230–245 cm (Do 193 cm / Szeroka 205 cm)",
      boardWeightLabel: "Szerokość: 26 cm Standard / 30 cm Wzmocniona",
      material: "Lita sosna karpacka: Jasna Naturalna lub Ciemny Orzech",
      construction: "Jednoczęściowy panel (230–245 cm) • Przewoźnik prywatny UE",
      mobility: "Prywatny bus/autokar/auto • Płaska deska + osobny kartonik z wózkiem i nóżkami",
      inclineRange: "8° do 90°",
      foldedDepth: "Płaska deska 230–245 cm (wózek i nóżki spakowane osobno)",
      includes: [
        "Szerokość: Standard 26 cm (€195 EUR, ≤100 kg) lub Szeroka 30 cm (€205 EUR, >100 kg)",
        "Wykończenie: Jasne lub Ciemne",
        "Pakowanie pod busa/auto: na życzenie odkręcamy wózek i nóżki do osobnego pudełka, zostawiając płaską owiniętą deskę",
        "Pętla Glissona gratis, uchwyt ścienny, instrukcja i paszport techniczny",
        "Pasuje do stojaka (€100), haków (€17) i panelu ochronnego jednoczęściowego (€75 / €78)",
      ],
      galleryLabels: [
        "Jednoczęściowa deska Evminova",
        "Kolory Jasny i Ciemny",
        "Jednoczęściowy panel ochronny (€75 / €78)",
        "Haki montażowe (€17)",
        "Zdejmowany wózek z uchwytami",
        "Pętla Glissona gratis",
      ],
      faqs: [
        {
          q: "Jak zamówić jednoczęściową deskę do Polski lub UE?",
          a: "Standardowi kurierzy przewożą paczki do 120 cm, dlatego model jednoczęściowy (€195 / €205) wysyłamy do UE wyłącznie przez prywatnego przewoźnika (bus/autokar/samochód). Kurierem UE wysyłamy modele 2- i 3-częściowe (€225–€250).",
        },
        {
          q: "Jak pakujecie deskę do busa, aby zajmowała minimum miejsca?",
          a: "Na prośbę zdejmujemy przesuwny wózek i nóżki do małego kartonika, a samą płaską deskę owijamy folią — łatwo zmieści się na podłodze busa lub górnej półce.",
        },
      ],
    }),
    nl: makeEuBoardPatch({
      badge: "Massief 1-Delig (230–245 cm) • Alleen Privévervoer EU • €195 / €205",
      subtitle:
        "Massief 1-delig Evminov Board (230–245 cm): €195 Standaard 26 cm of €205 Versterkt 30 cm (>100 kg) in Licht of Donker. Verzending naar Europa uitsluitend via privévervoerder (busje/auto). Op verzoek demonteren wij alles compact: alleen de platte plank apart verpakt + slede en pootjes in een kleine doos.",
      keyFeature:
        "Massief 1-delig board (€195 / €205) • EU-levering uitsluitend per privévervoerder (minibus/auto). Compacte demontage op aanvraag.",
      heightLimitLabel: "Lengte 230–245 cm (Tot 193 cm / Breed 205 cm)",
      boardWeightLabel: "Breedte: 26 cm Standaard / 30 cm Versterkt",
      material: "Massief resonantiehout: Licht (Els) of Donker (Walnoot)",
      construction: "1-delig massief paneel (230–245 cm) • Alleen privévervoer",
      mobility: "Privévervoerder (busje/auto) • Platte plank + aparte doos voor slede & pootjes",
      inclineRange: "8° tot 90°",
      foldedDepth: "Platte plank 230–245 cm (slede & pootjes apart verpakt)",
      includes: [
        "Breedte: Standaard 26 cm (€195 EUR, ≤100 kg) of Breed 30 cm (€205 EUR, >100 kg)",
        "Kleur: Licht of Donker",
        "Compact voor bus/auto: op verzoek verpakken we slede en pootjes in een kleine doos apart van de platte plank",
        "Gratis Glisson-neklus, muurbeugel, handleiding & officieel paspoort",
        "Geschikt voor ladderstandaard (€100), haken (€17) & massief wandpaneel (€75 / €78)",
      ],
      galleryLabels: [
        "1-delig massief Evminov Board",
        "Licht & Donker hout",
        "Massief wandpaneel (€75 / €78)",
        "Montagehaken (€17)",
        "Afneembare slede",
        "Gratis Glisson-neklus",
      ],
      faqs: [
        {
          q: "Hoe bestel ik het 1-delige massieve model naar Nederland of de EU?",
          a: "Pakketdiensten hebben een limiet van 120 cm; daarom is het 1-delige board (€195 / €205) alleen leverbaar via uw privévervoerder (minibus/bestelwagen/auto). Voor pakketverzending kiest u het 2- of 3-delige model (€225–€250).",
        },
        {
          q: "Neemt het bord weinig ruimte in bij een privébusje?",
          a: "Op aanvraag pakken wij uitsluitend de vlakke houten plank in (past op de vloer of bovenrek) en stoppen de slede en pootjes in een apart klein doosje.",
        },
      ],
    }),
    uk: makeEuBoardPatch({
      badge: "Цільний з 1 частини (230–245 см) • Лише приватним перевізником ЄС • €195 / €205",
      subtitle:
        "Цільний Профілактор 230–245 см (€195 Стандарт 26 см / €205 Посилений 30 см >100 кг, Світлий або Темний). Доставка в Європу лише вашим приватним перевізником (бус/мікроавтобус/авто). На прохання розбираємо для мінімального об’єму: окремо плоска обмотана дошка (на підлогу чи верхню полицю буса) + каретка та ніжки в окремій маленькій коробці.",
      keyFeature:
        "Цільна дошка з 1 частини (€195 / €205) • Доставка в ЄС лише приватним перевізником. Розбираємо максимально компактно на запит.",
      heightLimitLabel: "Довжина 230–245 см (До 193 см / Широкий до 205 см)",
      boardWeightLabel: "Ширина: 26 см Стандарт / 30 см Посилений",
      material: "Цільна карпатська сосна: Світлий (Сосна) або Темний (Горіх)",
      construction: "Цільна монолітна панель (230–245 см) • Приватний перевізник ЄС",
      mobility: "Приватний бус/авто • Плоска дошка окремо + каретка та ніжки в малій коробці",
      inclineRange: "8° до 90°",
      foldedDepth: "Плоска дошка 230–245 см (каретка й ніжки в окремій коробці)",
      includes: [
        "Ширина: Стандарт 26 см (€195 EUR, ≤100 кг) або Посилений 30 см (€205 EUR, >100 кг)",
        "Колір: Світлий або Темний",
        "Компактне пакування для буса/авто: на запит знімаємо каретку й ніжки в маленьку коробку, щоб залишилася тільки плоска дошка",
        "Петля Гліссона в подарунок, кріплення на стіну, методичка й техпаспорт",
        "Сумісний зі стійкою (€100), гачками (€17) та цільною стіновою панеллю (€75 / €78)",
      ],
      galleryLabels: [
        "Цільний Профілактор Євмінова (230–245 см)",
        "Світлий та Темний кольори",
        "Цільна захисна панель (€75 / €78)",
        "Гачки на стійку / шведську стінку (€17)",
        "Знімна рухома каретка",
        "Петля Гліссона в подарунок",
      ],
      faqs: [
        {
          q: "Як замовити цільний Профілактор (1 частина) в Європу?",
          a: "Стандартна пошта приймає посилки до 120 см, тому розбірні моделі з 2 та 3 частин (€225–€250) ми надсилаємо звичайними перевізниками по всій Європі. А цільну дошку (€195 / €205) можна замовити виключно приватним перевізником (бусом, маршруткою або авто).",
        },
        {
          q: "Як ви пакуєте цільну дошку для буса чи машини?",
          a: "Якщо хочете мінімум місця, ми повністю розбираємо її для транспортування: окремо запаковуємо лише плоску дерев’яну дошку (легко кладеться на підлогу чи нагору в бусі), а рухому каретку з ручками та ніжки складаємо в окрему маленьку коробку.",
        },
      ],
    }),
    ru: makeEuBoardPatch({
      badge: "Цельный из 1 части (230–245 см) • Только частным перевозчиком ЕС • €195 / €205",
      subtitle:
        "Цельный Профилактор 230–245 см (€195 Стандарт 26 см / €205 Усиленный 30 см >100 кг, Светлый или Тёмный). Доставка в Европу только вашим частным перевозчиком (бус/маршрутка/машина). По желанию разбираем для минимума места: отдельно плоская упакованная доска (на пол или наверх в бусе) + каретка и ножки в отдельной маленькой коробочке.",
      keyFeature:
        "Цельная доска из 1 части (€195 / €205) • Доставка в ЕС только частным перевозчиком. Разбираем максимально компактно под бус/авто.",
      heightLimitLabel: "Длина 230–245 см (До 193 см / Широкий до 205 см)",
      boardWeightLabel: "Ширина: 26 см Стандарт / 30 см Усиленный",
      material: "Цельная карпатская сосна: Светлый (Сосна) или Тёмный (Орех)",
      construction: "Цельная монолитная панель (230–245 см) • Частный перевозчик ЕС",
      mobility: "Частный бус/авто • Плоская доска отдельно + каретка и ножки в маленькой коробке",
      inclineRange: "8° до 90°",
      foldedDepth: "Плоская доска 230–245 см (каретка и ножки в отдельной коробке)",
      includes: [
        "Ширина: Стандарт 26 см (€195 EUR, ≤100 кг) или Усиленный 30 см (€205 EUR, >100 кг)",
        "Цвет: Светлый или Тёмный",
        "Компактная упаковка в бус/машину: по запросу снимаем каретку и ножки в отдельную коробочку, чтобы осталась только плоская доска",
        "Петля Глиссона в подарок, крепление на стену, методичка и техпаспорт",
        "Совместим со стойкой (€100), крючками (€17) и цельной защитной панелью (€75 / €78)",
      ],
      galleryLabels: [
        "Цельный Профилактор Евминова (230–245 см)",
        "Светлый и Тёмный цвета",
        "Цельная защитная панель (€75 / €78)",
        "Крючки на стойку / шведскую стенку (€17)",
        "Съёмная подвижная каретка",
        "Петля Глиссона в подарок",
      ],
      faqs: [
        {
          q: "Как заказать цельный Профилактор в Европу?",
          a: "Почтовые службы принимают посылки до 120 см, поэтому разборные доски из 2 и 3 частей (€225–€250) мы отправляем обычной доставкой по ЕС. А цельный Профилактор (€195 / €205) можно заказать в Европу только частным перевозчиком (бусом/машиной).",
        },
        {
          q: "Как вы разбираете его для перевозки в бусе или машине?",
          a: "Чтобы он занимал минимум места, по вашему желанию мы упаковываем отдельно только плоскую доску (её удобно положить на пол или верхнюю полку в бусе), а подвижную каретку и ножки кладём в отдельную маленькую коробку.",
        },
      ],
    }),
  },
  "2-piece-full-board": {
    es: makeEuBoardPatch({
      badge: "Plegable 2 Piezas (230–245 cm) • €225 / €235",
      subtitle:
        "Tabla Evminov completa de 230–245 cm en 2 secciones desmontables (€225 Estándar 26 cm / €235 Reforzada 30 cm >100 kg), acabado Claro u Oscuro. Se envía desmontada por Europa en 1–2 semanas.",
      keyFeature:
        "Longitud completa 230–245 cm en 2 secciones: Estándar 26 cm (€225) o Reforzada 30 cm (€235, >100 kg).",
      heightLimitLabel: "Tabla 230–245 cm (Hasta 193 cm / Ancha 205 cm)",
      boardWeightLabel: "Ancho: 26 cm Estándar / 30 cm Reforzada",
      material: "Pino de los Cárpatos Claro u Oscuro con acople de acero",
      construction: "Panel desmontable en 2 piezas (230–245 cm) • 26 cm o 30 cm",
      mobility: "Envío desmontado a Europa en 1–2 semanas",
      inclineRange: "8° a 90°",
      foldedDepth: "2 secciones desmontables con unión de acero",
      includes: [
        "Ancho: Estándar 26 cm (€225 EUR) o Reforzada 30 cm (€235 EUR, >100 kg)",
        "Acabado Claro u Oscuro",
        "Fronda cervical de Glisson gratis, kit mural, manual y pasaporte oficial",
        "Compatible con soporte 4 piezas (€100), ganchos (€17) y paneles murales (€75–€87)",
        "Envío UE 1–2 semanas • Prueba 60 días y 1 año de garantía",
      ],
      galleryLabels: [
        "Tabla completa 2 piezas (230–245 cm)",
        "Acabados Claro y Oscuro",
        "Ganchos de montaje (€17)",
        "Fronda de Glisson gratis",
      ],
      faqs: [
        {
          q: "¿Qué diferencia hay con la tabla de 3 piezas en Europa?",
          a: "Ambas miden 230–245 cm montadas: la de 2 piezas (€225 / €235) tiene un solo acople central, y la de 3 piezas (€240 / €250) cabe por debajo de 120 cm para paquetería estándar.",
        },
      ],
    }),
    fr: makeEuBoardPatch({
      badge: "Pliable 2 Pièces (230–245 cm) • €225 / €235",
      subtitle:
        "Planche Evminov complète 230–245 cm en 2 sections démontables (225 € Standard 26 cm / 235 € Large 30 cm >100 kg), finition Clair ou Foncé. Expédition démontée en Europe sous 1–2 semaines.",
      keyFeature:
        "Longueur complète 230–245 cm en 2 sections : Standard 26 cm (€225) ou Renforcée 30 cm (€235, >100 kg).",
      heightLimitLabel: "Planche 230–245 cm (Jusqu'à 193 cm / Large 205 cm)",
      boardWeightLabel: "Largeur : 26 cm Standard / 30 cm Renforcée",
      material: "Bois résonant Clair ou Foncé avec jonction acier",
      construction: "Panneau démontable 2 pièces (230–245 cm) • 26 cm ou 30 cm",
      mobility: "Expédition démontée en Europe sous 1–2 semaines",
      inclineRange: "8° à 90°",
      foldedDepth: "2 sections démontables",
      includes: [
        "Largeur : Standard 26 cm (€225 EUR) ou Renforcée 30 cm (€235 EUR, >100 kg)",
        "Finition Clair ou Foncé",
        "Sangle de Glisson offerte, kit mural, manuel & passeport officiel",
        "Compatible support 4 pièces (€100), crochets (€17) & panneaux muraux (€75–€87)",
        "Livraison UE 1–2 semaines • Essai 60 jours & garantie 1 an",
      ],
      galleryLabels: [
        "Planche complète 2 pièces (230–245 cm)",
        "Finitions Clair et Foncé",
        "Crochets de fixation (€17)",
        "Sangle de Glisson offerte",
      ],
      faqs: [
        {
          q: "Quelle différence entre le modèle complet 2 pièces et 3 pièces ?",
          a: "Les deux mesurent 230–245 cm montées : la 2 pièces (€225 / €235) ne comporte qu'une jonction, tandis que la 3 pièces (€240 / €250) reste sous 120 cm pour les colis postaux standard.",
        },
      ],
    }),
    de: makeEuBoardPatch({
      badge: "2-teilig Voll-Länge (230–245 cm) • €225 / €235",
      subtitle:
        "Volllängen-Evminov Board (230–245 cm) aus 2 zerlegbaren Teilen (€225 Standard 26 cm / €235 Breit 30 cm >100 kg), Hell oder Dunkel. Zerlegter Versand europaweit in 1–2 Wochen.",
      keyFeature:
        "Volle 230–245 cm aus 2 Teilen: Standard 26 cm (€225) oder Verstärkt 30 cm (€235, >100 kg).",
      heightLimitLabel: "Länge 230–245 cm (Bis 193 cm / Breit 205 cm)",
      boardWeightLabel: "Breite: 26 cm Standard / 30 cm Verstärkt",
      material: "Karpatenkiefer Hell oder Dunkel (Walnuss) mit Stahlkupplung",
      construction: "2-teilig zerlegbar (230–245 cm) • 26 cm oder 30 cm",
      mobility: "Zerlegter EU-Versand in 1–2 Wochen",
      inclineRange: "8° bis 90°",
      foldedDepth: "2 zerlegbare Hälften mit Stahlverbindung",
      includes: [
        "Breite: Standard 26 cm (€225 EUR) oder Verstärkt 30 cm (€235 EUR, >100 kg)",
        "Oberfläche Hell oder Dunkel",
        "Glisson-Schlinge gratis, Wandhalterung, Handbuch & Produktpass",
        "Kompatibel mit Leiterständer (€100), Haken (€17) & Wandschutzplatten (€75–€87)",
        "EU-Versand 1–2 Wochen • 60 Tage Heimtest & 1 Jahr Garantie",
      ],
      galleryLabels: [
        "2-teiliges Voll-Board (230–245 cm)",
        "Helle & dunkle Ausführung",
        "Befestigungshaken (€17)",
        "Glisson-Schlinge gratis",
      ],
      faqs: [
        {
          q: "Worin liegt der Unterschied zum 3-teiligen Modell in Europa?",
          a: "Beide bieten 230–245 cm Trainingslänge: Das 2-teilige Board (€225 / €235) hat nur eine Mittelverbindung, das 3-teilige (€240 / €250) bleibt unter 120 cm Paketlänge.",
        },
      ],
    }),
    pl: makeEuBoardPatch({
      badge: "Składana z 2 części (230–245 cm) • €225 / €235",
      subtitle:
        "Pełnowymiarowa deska Evminova (230–245 cm) z 2 rozkładanych części (€225 Standard 26 cm / €235 Szeroka 30 cm >100 kg), Jasna lub Ciemna. Wysyłka w UE w 1–2 tygodnie.",
      keyFeature:
        "Pełna długość 230–245 cm z 2 części: Standard 26 cm (€225) lub Wzmocniona 30 cm (€235, >100 kg).",
      heightLimitLabel: "Długość 230–245 cm (Do 193 cm / Szeroka 205 cm)",
      boardWeightLabel: "Szerokość: 26 cm Standard / 30 cm Wzmocniona",
      material: "Drewno rezonansowe Jasne lub Ciemne ze stalowym złączem",
      construction: "Panel 2-częściowy (230–245 cm) • 26 cm lub 30 cm",
      mobility: "Wysyłka w elementach po Europie w 1–2 tygodnie",
      inclineRange: "8° do 90°",
      foldedDepth: "2 rozkładane sekcje ze stalowym zamkiem",
      includes: [
        "Szerokość: Standard 26 cm (€225 EUR) lub Szeroka 30 cm (€235 EUR, >100 kg)",
        "Kolor Jasny lub Ciemny",
        "Pętla Glissona gratis, uchwyt ścienny, instrukcja i paszport techniczny",
        "Pasuje do stojaka (€100), haków (€17) i paneli ściennych (€75–€87)",
        "Dostawa UE 1–2 tygodnie • 60 dni testu i 1 rok gwarancji",
      ],
      galleryLabels: [
        "Pełna deska 2-częściowa (230–245 cm)",
        "Kolory Jasny i Ciemny",
        "Haki montażowe (€17)",
        "Pętla Glissona gratis",
      ],
      faqs: [
        {
          q: "Czym różni się pełna deska 2-częściowa od 3-częściowej?",
          a: "Obie mają 230–245 cm po złożeniu: model 2-częściowy (€225 / €235) ma jedno łączenie, a 3-częściowy (€240 / €250) mieści się poniżej 120 cm dla standardowych firm kurierskich.",
        },
      ],
    }),
    nl: makeEuBoardPatch({
      badge: "2-Delig Volledig (230–245 cm) • €225 / €235",
      subtitle:
        "Volledig Evminov Board (230–245 cm) in 2 demontabele delen (€225 Standaard 26 cm / €235 Breed 30 cm >100 kg), Licht of Donker. Gedemonteerde EU-levering in 1–2 weken.",
      keyFeature:
        "Volledige 230–245 cm uit 2 delen: Standaard 26 cm (€225) of Versterkt 30 cm (€235, >100 kg).",
      heightLimitLabel: "Lengte 230–245 cm (Tot 193 cm / Breed 205 cm)",
      boardWeightLabel: "Breedte: 26 cm Standaard / 30 cm Versterkt",
      material: "Resonantiehout Licht of Donker met stalen koppeling",
      construction: "2-delig demontabel paneel (230–245 cm) • 26 cm of 30 cm",
      mobility: "Gedemonteerde EU-verzending in 1–2 weken",
      inclineRange: "8° tot 90°",
      foldedDepth: "2 demontabele helften",
      includes: [
        "Breedte: Standaard 26 cm (€225 EUR) of Breed 30 cm (€235 EUR, >100 kg)",
        "Kleur Licht of Donker",
        "Gratis Glisson-neklus, muurbeugel, handleiding & paspoort",
        "Geschikt voor ladderstandaard (€100), haken (€17) & wandpanelen (€75–€87)",
        "EU-levering 1–2 weken • 60 dagen proef & 1 jaar garantie",
      ],
      galleryLabels: [
        "2-delig volledig Board (230–245 cm)",
        "Licht & Donker hout",
        "Montagehaken (€17)",
        "Gratis Glisson-neklus",
      ],
      faqs: [
        {
          q: "Wat is het verschil met het 3-delige model in Europa?",
          a: "Beide zijn 230–245 cm lang: het 2-delige board (€225 / €235) heeft één koppeling, terwijl het 3-delige (€240 / €250) onder 120 cm blijft voor standaard pakketvervoer.",
        },
      ],
    }),
    uk: makeEuBoardPatch({
      badge: "Розбірний з 2-х частин (230–245 см) • €225 / €235",
      subtitle:
        "Повнорозмірний Профілактор 230–245 см із 2-х частин (€225 Стандарт 26 см / €235 Посилений 30 см >100 кг) у світлому чи темному дереві. Доставляється в Європу розібраним за 1–2 тижні.",
      keyFeature:
        "Повна довжина 230–245 см із 2-х частин: Стандарт 26 см (€225 EUR) або Посилений 30 см (€235 EUR, >100 кг).",
      heightLimitLabel: "Довжина 230–245 см (До 193 см / Широкий 205 см)",
      boardWeightLabel: "Ширина: 26 см Стандарт / 30 см Посилений",
      material: "Резонансне дерево: Світлий або Темний зі сталевою муфтою",
      construction: "Розбірна панель із 2-х частин (230–245 см) • 26 см або 30 см",
      mobility: "Доставка по Європі 1–2 тижні у розібраному компактному вигляді",
      inclineRange: "8° до 90°",
      foldedDepth: "2 секції зі сталевим замком",
      includes: [
        "Ширина: Стандарт 26 см (€225 EUR) або Посилений 30 см (€235 EUR, >100 кг)",
        "Колір: Світлий або Темний",
        "Петля Гліссона в подарунок, кріплення на стіну, методичка та техпаспорт",
        "Сумісний зі стійкою (€100), гачками (€17) і захисними панелями (€75–€87)",
        "Доставка по ЄС 1–2 тижні • 60 днів тесту та гарантія 1 рік",
      ],
      galleryLabels: [
        "Профілактор з 2-х частин (230–245 см)",
        "Світлий та Темний кольори",
        "Гачки на стійку / шведську стінку (€17)",
        "Петля Гліссона в подарунок",
      ],
      faqs: [
        {
          q: "Чим 2-секційний Профілактор 230–245 см відрізняється від 3-секційного в Європі?",
          a: "Обидва мають повну довжину 230–245 см: модель із 2-х частин (€225 / €235) має одне стикувальне з’єднання, а модель із 3-х частин (€240 / €250) складається у пакунок до 120 см для стандартних європейських кур’єрів.",
        },
      ],
    }),
    ru: makeEuBoardPatch({
      badge: "Разборный из 2-х частей (230–245 см) • €225 / €235",
      subtitle:
        "Полноразмерный Профилактор 230–245 см из 2-х частей (€225 Стандарт 26 см / €235 Усиленный 30 см >100 кг) в светлом или тёмном цвете. Отправляется в Европу разобранным за 1–2 недели.",
      keyFeature:
        "Полная длина 230–245 см из 2-х частей: Стандарт 26 cm (€225 EUR) или Усиленный 30 см (€235 EUR, >100 кг).",
      heightLimitLabel: "Длина 230–245 см (До 193 см / Широкий 205 см)",
      boardWeightLabel: "Ширина: 26 см Стандарт / 30 см Усиленный",
      material: "Резонансное дерево: Светлый или Тёмный со стальной муфтой",
      construction: "Разборная панель из 2-х частей (230–245 см) • 26 см или 30 см",
      mobility: "Доставка по Европе 1–2 недели в разобранном виде",
      inclineRange: "8° до 90°",
      foldedDepth: "2 секции со стальным стыковочным замком",
      includes: [
        "Ширина: Стандарт 26 см (€225 EUR) или Усиленный 30 см (€235 EUR, >100 кг)",
        "Цвет: Светлый или Тёмный",
        "Петля Глиссона в подарок, крепление на стену, методичка и техпаспорт",
        "Совместим со стойкой (€100), крючками (€17) и защитными панелями (€75–€87)",
        "Доставка по ЕС 1–2 недели • 60 дней теста и гарантия 1 год",
      ],
      galleryLabels: [
        "Профилактор из 2-х частей (230–245 см)",
        "Светлый и Тёмный цвета",
        "Крючки на стойку / шведскую стенку (€17)",
        "Петля Глиссона в подарок",
      ],
      faqs: [
        {
          q: "Чем отличается 2-секционный Профилактор от 3-секционного в Европе?",
          a: "Обе модели имеют полную длину 230–245 см: 2-секционный вариант (€225 / €235) имеет один стык, а 3-секционный (€240 / €250) укладывается в посылку до 120 см для обычной курьерской доставки.",
        },
      ],
    }),
  },
  "3-piece-travel-board": {
    es: makeEuBoardPatch({
      badge: "UE Direct • 3 Piezas (230–245 cm) • €240 / €250",
      subtitle:
        "Tabla Evminov completa (230–245 cm) en 3 secciones ≤120 cm para envío directo por Europa en 1–2 semanas (Estándar 26 cm €240 / Reforzada 30 cm €250 >100 kg) en acabado Claro u Oscuro.",
      keyFeature:
        "Modelo europeo más popular en 3 piezas (230–245 cm): €240 (26 cm) / €250 (30 cm >100 kg).",
      heightLimitLabel: "Tabla 230–245 cm (Hasta 193 cm / Ancha 205 cm)",
      boardWeightLabel: "Ancho: 26 cm Estándar / 30 cm Reforzada",
      material: "Pino de los Cárpatos Claro u Oscuro con doble acople de acero",
      construction: "Panel desmontable en 3 piezas (230–245 cm) • 26 cm o 30 cm",
      mobility: "Envío UE Direct 1–2 semanas (≤120 cm) • 8 accesorios oficiales",
      inclineRange: "8° a 90°",
      foldedDepth: "3 secciones compactas (<120 cm para paquetería europea)",
      includes: [
        "Ancho: Estándar 26 cm (€240 EUR) o Reforzada 30 cm (€250 EUR, >100 kg)",
        "Acabado Claro u Oscuro",
        "Fronda cervical de Glisson gratis, kit mural, manual y pasaporte oficial",
        "Compatible con soporte 4 piezas (€100), ganchos (€17), set 2 bolsas (€50) y paneles (€75–€87)",
        "Entrega UE 1–2 semanas • Prueba 60 días y 1 año de garantía",
      ],
      galleryLabels: [
        "Tabla Evminov 3 piezas (230–245 cm)",
        "Acabados Claro y Oscuro",
        "Set de 2 bolsas (€50)",
        "Ganchos de montaje (€17)",
        "Panel protector mural 2 piezas (€80 / €87)",
        "Fronda de Glisson gratis",
      ],
      faqs: [
        {
          q: "¿Por qué la tabla de 3 piezas es el estándar para envíos por Europa?",
          a: "Los transportistas europeos limitan los paquetes a 120 cm. La versión de 3 piezas (€240 / €250) cabe por debajo de 120 cm manteniendo los 230–245 cm completos de ejercicio y llega en 1–2 semanas.",
        },
      ],
    }),
    fr: makeEuBoardPatch({
      badge: "UE Direct • 3 Pièces (230–245 cm) • €240 / €250",
      subtitle:
        "Planche Evminov complète (230–245 cm) en 3 sections ≤120 cm expédiée démontée en Europe sous 1–2 semaines (Standard 26 cm €240 / Large 30 cm €250 >100 kg), finition Clair ou Foncé.",
      keyFeature:
        "Best-seller Europe 3 pièces (230–245 cm) : €240 (26 cm) / €250 (30 cm >100 kg).",
      heightLimitLabel: "Planche 230–245 cm (Jusqu'à 193 cm / Large 205 cm)",
      boardWeightLabel: "Largeur : 26 cm Standard / 30 cm Renforcée",
      material: "Bois Clair ou Foncé avec double jonction acier",
      construction: "Panneau démontable 3 pièces (230–245 cm) • 26 cm ou 30 cm",
      mobility: "Livraison directe UE 1–2 semaines (colis <120 cm) • 8 accessoires",
      inclineRange: "8° à 90°",
      foldedDepth: "3 sections compactes (<120 cm pour colis Europe)",
      includes: [
        "Largeur : Standard 26 cm (€240 EUR) ou Renforcée 30 cm (€250 EUR, >100 kg)",
        "Finition Clair ou Foncé",
        "Sangle de Glisson offerte, kit mural, manuel & passeport officiel",
        "Compatible support 4 pièces (€100), crochets (€17), lot 2 sacs (€50) & panneaux (€75–€87)",
        "Livraison UE 1–2 semaines • Essai 60 jours & garantie 1 an",
      ],
      galleryLabels: [
        "Planche Evminov 3 pièces (230–245 cm)",
        "Finitions Clair et Foncé",
        "Lot 2 housses (€50)",
        "Crochets de fixation (€17)",
        "Panneau mural 2 pièces (€80 / €87)",
        "Sangle de Glisson offerte",
      ],
      faqs: [
        {
          q: "Pourquoi le modèle 3 pièces est-il privilégié pour l'expédition UE ?",
          a: "Les transporteurs européens limitent les colis à 120 cm. En 3 sections (€240 / €250), la planche reste compacte pendant le trajet (1–2 semaines) tout en conservant sa longueur complète de 230–245 cm.",
        },
      ],
    }),
    de: makeEuBoardPatch({
      badge: "EU Direkt • 3-teilig (230–245 cm) • €240 / €250",
      subtitle:
        "Vollständiges Evminov Board (230–245 cm) in 3 Sektionen ≤120 cm, zerlegter EU-Versand in 1–2 Wochen (€240 Standard 26 cm / €250 Breit 30 cm >100 kg) in Hell oder Dunkel.",
      keyFeature:
        "EU-Bestseller 3-teilig (230–245 cm): €240 (26 cm) / €250 (30 cm >100 kg).",
      heightLimitLabel: "Länge 230–245 cm (Bis 193 cm / Breit 205 cm)",
      boardWeightLabel: "Breite: 26 cm Standard / 30 cm Verstärkt",
      material: "Klangholz Hell oder Dunkel mit doppelter Stahlkupplung",
      construction: "3-teilig zerlegbar (230–245 cm) • 26 cm oder 30 cm",
      mobility: "EU-Direktversand 1–2 Wochen (<120 cm) • 8 offizielle Zubehörteile",
      inclineRange: "8° bis 90°",
      foldedDepth: "3 kompakte Teile (<120 cm Paketlänge)",
      includes: [
        "Breite: Standard 26 cm (€240 EUR) oder Verstärkt 30 cm (€250 EUR, >100 kg)",
        "Oberfläche Hell oder Dunkel",
        "Glisson-Schlinge gratis, Wandhalterung, Handbuch & Produktpass",
        "Kompatibel mit Leiterständer (€100), Haken (€17), 2-Taschen-Set (€50) & Wandschutz (€75–€87)",
        "EU-Direktversand 1–2 Wochen • 60 Tage Heimtest & 1 Jahr Garantie",
      ],
      galleryLabels: [
        "3-teiliges Evminov Board (230–245 cm)",
        "Helle & dunkle Ausführung",
        "2-teiliges Taschen-Set (€50)",
        "Befestigungshaken (€17)",
        "2-teiliger Wandschutz (€80 / €87)",
        "Glisson-Schlinge gratis",
      ],
      faqs: [
        {
          q: "Warum ist das 3-teilige Board der EU-Standard für den Paketversand?",
          a: "Europäische Paketdienste begrenzen Pakete auf 120 cm. Das 3-teilige Board (€240 / €250) bleibt unter 120 cm und liefert in 1–2 Wochen volle 230–245 cm Trainingslänge.",
        },
      ],
    }),
    pl: makeEuBoardPatch({
      badge: "UE Direct • 3 Części (230–245 cm) • €240 / €250",
      subtitle:
        "Pełnowymiarowa deska Evminova (230–245 cm) w 3 sekcjach ≤120 cm — wysyłka po Europie w 1–2 tygodnie (€240 Standard 26 cm / €250 Szeroka 30 cm >100 kg), Jasna lub Ciemna.",
      keyFeature:
        "Najpopularniejsza w UE deska 3-częściowa (230–245 cm): €240 (26 cm) / €250 (30 cm >100 kg).",
      heightLimitLabel: "Długość 230–245 cm (Do 193 cm / Szeroka 205 cm)",
      boardWeightLabel: "Szerokość: 26 cm Standard / 30 cm Wzmocniona",
      material: "Drewno Jasne lub Ciemne z podwójnymi złączami stalowymi",
      construction: "Panel 3-częściowy (230–245 cm) • 26 cm lub 30 cm",
      mobility: "Kurier UE 1–2 tygodnie (paczka <120 cm) • 8 akcesoriów",
      inclineRange: "8° do 90°",
      foldedDepth: "3 kompaktowe sekcje (<120 cm dla kurierów UE)",
      includes: [
        "Szerokość: Standard 26 cm (€240 EUR) lub Szeroka 30 cm (€250 EUR, >100 kg)",
        "Kolor Jasny lub Ciemny",
        "Pętla Glissona gratis, uchwyt ścienny, instrukcja i paszport techniczny",
        "Pasuje do stojaka (€100), haków (€17), kompletu 2 toreb (€50) i paneli (€75–€87)",
        "Dostawa UE 1–2 tygodnie • 60 dni testu i 1 rok gwarancji",
      ],
      galleryLabels: [
        "3-częściowa deska Evminova (230–245 cm)",
        "Kolory Jasny i Ciemny",
        "Zestaw 2 pokrowców (€50)",
        "Haki montażowe (€17)",
        "2-częściowy panel ścienny (€80 / €87)",
        "Pętla Glissona gratis",
      ],
      faqs: [
        {
          q: "Dlaczego wersja 3-częściowa to standard wysyłki do Polski i UE?",
          a: "Kurierzy UE ograniczają długość paczek do 120 cm. Deska 3-częściowa (€240 / €250) mieści się poniżej 120 cm i dociera w 1–2 tygodnie przy pełnej długości 230–245 cm.",
        },
      ],
    }),
    nl: makeEuBoardPatch({
      badge: "EU Direct • 3-Delig (230–245 cm) • €240 / €250",
      subtitle:
        "Volledig Evminov Board (230–245 cm) in 3 secties ≤120 cm — gedemonteerde levering in Europa in 1–2 weken (€240 Standaard 26 cm / €250 Breed 30 cm >100 kg), Licht of Donker.",
      keyFeature:
        "EU-bestseller 3-delig (230–245 cm): €240 (26 cm) / €250 (30 cm >100 kg).",
      heightLimitLabel: "Lengte 230–245 cm (Tot 193 cm / Breed 205 cm)",
      boardWeightLabel: "Breedte: 26 cm Standaard / 30 cm Versterkt",
      material: "Resonantiehout Licht of Donker met dubbele stalen koppeling",
      construction: "3-delig demontabel paneel (230–245 cm) • 26 cm of 30 cm",
      mobility: "EU Direct 1–2 weken (<120 cm pakket) • 8 accessoires",
      inclineRange: "8° tot 90°",
      foldedDepth: "3 compacte delen (<120 cm)",
      includes: [
        "Breedte: Standaard 26 cm (€240 EUR) of Breed 30 cm (€250 EUR, >100 kg)",
        "Kleur Licht of Donker",
        "Gratis Glisson-neklus, muurbeugel, handleiding & paspoort",
        "Geschikt voor ladderstandaard (€100), haken (€17), 2-delige tassenset (€50) & panelen (€75–€87)",
        "EU-levering 1–2 weken • 60 dagen proef & 1 jaar garantie",
      ],
      galleryLabels: [
        "3-delig Evminov Board (230–245 cm)",
        "Licht & Donker hout",
        "2-delige draagtassenset (€50)",
        "Montagehaken (€17)",
        "2-delig wandpaneel (€80 / €87)",
        "Gratis Glisson-neklus",
      ],
      faqs: [
        {
          q: "Waarom is het 3-delige board het populairst voor EU-verzending?",
          a: "Europese pakketvervoerders hanteren een limiet van 120 cm. In 3 delen (€240 / €250) past het bord probleemloos en wordt binnen 1–2 weken bezorgd.",
        },
      ],
    }),
    uk: makeEuBoardPatch({
      badge: "ЄС Direct • 3 частини (230–245 см) • €240 / €250",
      subtitle:
        "Повнорозмірний Профілактор Євмінова (230–245 см) з 3-х розбірних частин ≤120 см для прямої доставки в Європу за 1–2 тижні (€240 Стандарт 26 см / €250 Посилений 30 см >100 кг), Світлий або Темний.",
      keyFeature:
        "Хіт доставки в ЄС з 3-х частин (230–245 см): €240 (26 см) / €250 (30 см >100 кг).",
      heightLimitLabel: "Довжина 230–245 см (До 193 см / Широкий 205 см)",
      boardWeightLabel: "Ширина: 26 см Стандарт / 30 см Посилений",
      material: "Резонансне дерево: Світлий або Темний з подвійними муфтами",
      construction: "Розбірна панель із 3-х частин (230–245 см) • 26 см або 30 см",
      mobility: "Пряма доставка по Європі 1–2 тижні • 10 офіційних аксесуарів",
      inclineRange: "8° до 90°",
      foldedDepth: "3 секції (<120 см для стандартних європейських посилок)",
      includes: [
        "Ширина: Стандарт 26 см (€240 EUR) або Посилений 30 см (€250 EUR, >100 кг)",
        "Колір: Світлий або Темний",
        "Петля Гліссона в подарунок, кріплення на стіну, методичка й техпаспорт",
        "Сумісний зі стійкою (€100), гачками (€17), комплектом 2 сумок (€50) та панелями (€75–€87)",
        "Доставка по ЄС 1–2 тижні • 60 днів тесту та гарантія 1 рік",
      ],
      galleryLabels: [
        "Профілактор з 3-х частин (230–245 см)",
        "Світлий та Темний кольори",
        "Комплект чохлів із 2 сумок (€50)",
        "Гачки на стійку / шведську стінку (€17)",
        "Захисна панель з 2-х частин (€80 / €87)",
        "Петля Гліссона в подарунок",
      ],
      faqs: [
        {
          q: "Чому для поштової доставки по Європі найчастіше обирають 3 частини?",
          a: "Європейські кур’єри мають ліміт довжини посилки 120 см. Розбірний Профілактор з 3-х частин (€240 / €250) без проблем доставляється за 1–2 тижні та розкладається у повноцінні 230–245 см.",
        },
      ],
    }),
    ru: makeEuBoardPatch({
      badge: "ЕС Direct • 3 части (230–245 см) • €240 / €250",
      subtitle:
        "Полноразмерный Профилактор Евминова (230–245 см) из 3-х разборных частей ≤120 см для прямой доставки в Европу за 1–2 недели (€240 Стандарт 26 см / €250 Усиленный 30 см >100 кг), Светлый или Тёмный.",
      keyFeature:
        "Хит доставки в ЕС из 3-х частей (230–245 см): €240 (26 см) / €250 (30 см >100 кг).",
      heightLimitLabel: "Длина 230–245 см (До 193 см / Широкий 205 см)",
      boardWeightLabel: "Ширина: 26 см Стандарт / 30 см Усиленный",
      material: "Резонансное дерево: Светлый или Тёмный с двойными муфтами",
      construction: "Разборная панель из 3-х частей (230–245 см) • 26 см или 30 см",
      mobility: "Прямая доставка по Европе 1–2 недели • 10 аксессуаров",
      inclineRange: "8° до 90°",
      foldedDepth: "3 секции (<120 см для стандартных европейских посылок)",
      includes: [
        "Ширина: Стандарт 26 см (€240 EUR) или Усиленный 30 см (€250 EUR, >100 кг)",
        "Цвет: Светлый или Тёмный",
        "Петля Глиссона в подарок, крепление на стену, методичка и техпаспорт",
        "Совместим со стойкой (€100), крючками (€17), комплектом 2 сумок (€50) и панелями (€75–€87)",
        "Доставка по ЕС 1–2 недели • 60 дней теста и гарантия 1 год",
      ],
      galleryLabels: [
        "Профилактор из 3-х частей (230–245 см)",
        "Светлый и Тёмный цвета",
        "Комплект чехлов из 2 сумок (€50)",
        "Крючки на стойку / шведскую стенку (€17)",
        "Защитная панель из 2-х частей (€80 / €87)",
        "Петля Глиссона в подарок",
      ],
      faqs: [
        {
          q: "Почему 3-секционная модель — стандарт доставки по Европе?",
          a: "Почтовые службы ЕС ограничивают длину посылки до 120 см. Профилактор из 3-х частей (€240 / €250) компактно доставляется за 1–2 недели и собирается в полноценные 230–245 см.",
        },
      ],
    }),
  },
  "2-piece-folding-board": {
    es: makeEuBoardPatch({
      badge: "Solo 2 Piezas • \"Cepillo Espinal\" • €240 / €250",
      subtitle:
        "Modelo compacto \"Cepillo Espinal\" fabricado exclusivamente en 2 secciones (€240 Estándar 26 cm / €250 Reforzada 30 cm >100 kg), en acabado Claro u Oscuro. Envío a Europa en 1–2 semanas.",
      keyFeature:
        "Solo en 2 piezas: Estándar 26 cm (€240) o Reforzada 30 cm (€250, >100 kg), Claro u Oscuro.",
      heightLimitLabel: "Compacta 2 piezas (Hasta 193 cm / Ancha 205 cm)",
      boardWeightLabel: "Ancho: 26 cm Estándar / 30 cm Reforzada",
      material: "Madera Claro u Oscuro con acople de acero",
      construction: "Solo en 2 secciones desmontables • 26 cm o 30 cm",
      mobility: "Guardado compacto en armario • Envío UE Direct 1–2 semanas",
      inclineRange: "8° a 90°",
      foldedDepth: "2 mitades compactas (funda individual 1 bolsa €50)",
      includes: [
        "Ancho: Estándar 26 cm (€240 EUR) o Reforzada 30 cm (€250 EUR, >100 kg)",
        "Acabado Claro u Oscuro",
        "Fronda cervical de Glisson gratis, kit mural, manual y pasaporte oficial",
        "Compatible con funda individual (€50), soporte 4 piezas (€100) y ganchos (€17)",
        "Envío UE 1–2 semanas • Prueba 60 días y 1 año de garantía",
      ],
      galleryLabels: [
        "Tabla 2 piezas \"Cepillo Espinal\"",
        "Acabados Claro y Oscuro",
        "Acabado Nogal Oscuro",
        "Empuñaduras acolchadas",
        "Ganchos de montaje (€17)",
        "Fronda de Glisson gratis",
      ],
      faqs: [
        {
          q: "¿El modelo \"Cepillo Espinal\" existe de 1 sola pieza?",
          a: "No: esta versión compacta se fabrica exclusivamente en 2 secciones (€240 Estándar / €250 Reforzada) con funda individual de 1 bolsa (€50).",
        },
      ],
    }),
    fr: makeEuBoardPatch({
      badge: "2 Pièces Uniquement • \"Brosse Vertébrale\" • €240 / €250",
      subtitle:
        "Modèle compact \"Brosse Vertébrale\" fabriqué uniquement en 2 sections (240 € Standard 26 cm / 250 € Large 30 cm >100 kg), finition Clair ou Foncé. Expédition UE en 1–2 semaines.",
      keyFeature:
        "2 pièces uniquement : Standard 26 cm (€240) ou Renforcée 30 cm (€250, >100 kg).",
      heightLimitLabel: "Compacte 2 pièces (Jusqu'à 193 cm / Large 205 cm)",
      boardWeightLabel: "Largeur : 26 cm Standard / 30 cm Renforcée",
      material: "Bois Clair ou Foncé avec jonction acier",
      construction: "Panneau 2 sections uniquement • 26 cm ou 30 cm",
      mobility: "Rangement compact • Livraison UE Direct 1–2 semaines",
      inclineRange: "8° à 90°",
      foldedDepth: "2 sections compactes (housse 1 sac €50)",
      includes: [
        "Largeur : Standard 26 cm (€240 EUR) ou Renforcée 30 cm (€250 EUR, >100 kg)",
        "Finition Clair ou Foncé",
        "Sangle de Glisson offerte, kit mural, manuel & passeport officiel",
        "Compatible housse 1 sac (€50), support 4 pièces (€100) & crochets (€17)",
        "Livraison UE 1–2 semaines • Essai 60 jours & garantie 1 an",
      ],
      galleryLabels: [
        "Planche 2 pièces \"Brosse Vertébrale\"",
        "Finitions Clair et Foncé",
        "Finition Noyer Foncé",
        "Poignées ergonomiques",
        "Crochets de fixation (€17)",
        "Sangle de Glisson offerte",
      ],
      faqs: [
        {
          q: "Ce modèle existe-t-il en 1 pièce monobloc ?",
          a: "Non : le modèle \"Brosse Vertébrale\" est fabriqué exclusivement en 2 pièces (€240 / €250) avec sa housse individuelle (€50).",
        },
      ],
    }),
    de: makeEuBoardPatch({
      badge: "Nur 2-teilig • \"Wirbelsäulen-Zahnbürste\" • €240 / €250",
      subtitle:
        "Kompaktmodell \"Wirbelsäulen-Zahnbürste\" — ausschließlich 2-teilig gefertigt (€240 Standard 26 cm / €250 Breit 30 cm >100 kg) in Hell oder Dunkel. EU-Versand in 1–2 Wochen.",
      keyFeature:
        "Ausschließlich 2-teilig: Standard 26 cm (€240) oder Verstärkt 30 cm (€250, >100 kg).",
      heightLimitLabel: "Kompakt 2-teilig (Bis 193 cm / Breit 205 cm)",
      boardWeightLabel: "Breite: 26 cm Standard / 30 cm Verstärkt",
      material: "Holz Hell oder Dunkel mit Stahlkupplung",
      construction: "Nur 2 zerlegbare Teile • 26 cm oder 30 cm",
      mobility: "Platzsparend im Schrank • EU-Direktversand 1–2 Wochen",
      inclineRange: "8° bis 90°",
      foldedDepth: "2 kompakte Hälften (Einzel-Tragetasche €50)",
      includes: [
        "Breite: Standard 26 cm (€240 EUR) oder Verstärkt 30 cm (€250 EUR, >100 kg)",
        "Oberfläche Hell oder Dunkel",
        "Glisson-Schlinge gratis, Wandhalterung, Handbuch & Produktpass",
        "Kompatibel mit Einzel-Tasche (€50), Leiterständer (€100) & Haken (€17)",
        "EU-Versand 1–2 Wochen • 60 Tage Heimtest & 1 Jahr Garantie",
      ],
      galleryLabels: [
        "2-teiliges Evminov Board",
        "Helle & dunkle Ausführung",
        "Dunkler Walnuss-Ton",
        "Gepolsterte Griffe",
        "Befestigungshaken (€17)",
        "Glisson-Schlinge gratis",
      ],
      faqs: [
        {
          q: "Gibt es die \"Wirbelsäulen-Zahnbürste\" auch einteilig?",
          a: "Nein, dieses Kompaktmodell wird ausschließlich 2-teilig gefertigt (€240 / €250), passend zur Einzel-Tragetasche (€50).",
        },
      ],
    }),
    pl: makeEuBoardPatch({
      badge: "Tylko 2 Części • „Szczoteczka do kręgosłupa” • €240 / €250",
      subtitle:
        "Kompaktowy model „Szczoteczka do kręgosłupa” — produkowany wyłącznie z 2 części (€240 Standard 26 cm / €250 Szeroka 30 cm >100 kg), Jasna lub Ciemna. Dostawa UE w 1–2 tygodnie.",
      keyFeature:
        "Wyłącznie 2-częściowa: Standard 26 cm (€240) lub Szeroka 30 cm (€250, >100 kg).",
      heightLimitLabel: "Kompakt 2 części (Do 193 cm / Szeroka 205 cm)",
      boardWeightLabel: "Szerokość: 26 cm Standard / 30 cm Wzmocniona",
      material: "Drewno Jasne lub Ciemne ze złączem stalowym",
      construction: "Wyłącznie 2 składane części • 26 cm lub 30 cm",
      mobility: "Łatwe przechowywanie w szafie • Dostawa UE 1–2 tygodnie",
      inclineRange: "8° do 90°",
      foldedDepth: "2 kompaktowe połowy (pojedynczy pokrowiec €50)",
      includes: [
        "Szerokość: Standard 26 cm (€240 EUR) lub Szeroka 30 cm (€250 EUR, >100 kg)",
        "Kolor Jasny lub Ciemny",
        "Pętla Glissona gratis, uchwyt ścienny, instrukcja i paszport techniczny",
        "Pasuje do pokrowca (€50), stojaka (€100) i haków (€17)",
        "Dostawa UE 1–2 tygodnie • 60 dni testu i 1 rok gwarancji",
      ],
      galleryLabels: [
        "2-częściowa deska Evminova",
        "Kolory Jasny i Ciemny",
        "Ciemny Orzech",
        "Miękkie uchwyty wózka",
        "Haki montażowe (€17)",
        "Pętla Glissona gratis",
      ],
      faqs: [
        {
          q: "Czy model „Szczoteczka” występuje jako 1-częściowy?",
          a: "Nie — jest produkowany wyłącznie z 2 rozkładanych części (€240 / €250) i pasuje do pojedynczej torby transportowej (€50).",
        },
      ],
    }),
    nl: makeEuBoardPatch({
      badge: "Alleen 2-Delig • \"Ruggengraat-tandenborstel\" • €240 / €250",
      subtitle:
        "Compact model \"Ruggengraat-tandenborstel\" — uitsluitend gebouwd in 2 delen (€240 Standaard 26 cm / €250 Breed 30 cm >100 kg), Licht of Donker. EU-levering in 1–2 weken.",
      keyFeature:
        "Alleen 2-delig: Standaard 26 cm (€240) of Versterkt 30 cm (€250, >100 kg).",
      heightLimitLabel: "Compact 2-delig (Tot 193 cm / Breed 205 cm)",
      boardWeightLabel: "Breedte: 26 cm Standaard / 30 cm Versterkt",
      material: "Hout Licht of Donker met stalen koppeling",
      construction: "Alleen 2 demontabele delen • 26 cm of 30 cm",
      mobility: "Compact opbergen in kast • EU-levering 1–2 weken",
      inclineRange: "8° tot 90°",
      foldedDepth: "2 compacte helften (enkele draagtas €50)",
      includes: [
        "Breedte: Standaard 26 cm (€240 EUR) of Breed 30 cm (€250 EUR, >100 kg)",
        "Kleur Licht of Donker",
        "Gratis Glisson-neklus, muurbeugel, handleiding & paspoort",
        "Geschikt voor enkele draagtas (€50), ladderstandaard (€100) & haken (€17)",
        "EU-levering 1–2 weken • 60 dagen proef & 1 jaar garantie",
      ],
      galleryLabels: [
        "2-delig Evminov Board",
        "Licht & Donker hout",
        "Donker Walnoot",
        "Comfortabele grepen",
        "Montagehaken (€17)",
        "Gratis Glisson-neklus",
      ],
      faqs: [
        {
          q: "Bestaat dit model ook uit 1 stuk?",
          a: "Nee — dit compacte model wordt uitsluitend 2-delig geproduceerd (€240 / €250) met een bijpassende enkele draagtas (€50).",
        },
      ],
    }),
    uk: makeEuBoardPatch({
      badge: "Тільки з 2-х частин • «Зубна щітка» • €240 / €250",
      subtitle:
        "Фірмова компактна модель «Зубна щітка для хребта» випускається виключно з 2-х частин (€240 Стандарт 26 см / €250 Посилена 30 см >100 кг), Світла або Темна. Доставка по ЄС за 1–2 тижні.",
      keyFeature:
        "Тільки з 2-х частин: Стандарт 26 см (€240 EUR) або Посилена 30 см (€250 EUR, >100 кг).",
      heightLimitLabel: "Компактна 2-секційна (До 193 см / Широка 205 см)",
      boardWeightLabel: "Ширина: 26 см Стандарт / 30 см Посилена",
      material: "Резонансне дерево: Світлий або Темний зі сталевим замком",
      construction: "Тільки з 2-х розбірних частин • 26 см або 30 см",
      mobility: "Зручне зберігання вдома • Доставка по ЄС 1–2 тижні",
      inclineRange: "8° до 90°",
      foldedDepth: "2 компактні секції (чохол 1 сумка €50)",
      includes: [
        "Ширина: Стандарт 26 см (€240 EUR) або Посилена 30 см (€250 EUR, >100 кг)",
        "Колір: Світлий або Темний",
        "Петля Гліссона в подарунок, кріплення на стіну, методичка та техпаспорт",
        "Сумісна з чохлом для ЗЩ (1 сумка €50), стійкою (€100) та гачками (€17)",
        "Доставка по ЄС 1–2 тижні • 60 днів тесту та гарантія 1 рік",
      ],
      galleryLabels: [
        "«Зубна щітка» з 2-х частин",
        "Світлий та Темний кольори",
        "Темний Горіх",
        "М'які рукоятки каретки",
        "Гачки на стійку / шведську стінку (€17)",
        "Петля Гліссона в подарунок",
      ],
      faqs: [
        {
          q: "Чи буває «Зубна щітка» цільною з 1 частини?",
          a: "Ні — ця модель випускається виключно з 2-х розбірних частин (€240 / €250) і має окремий чохол (1 сумка за €50).",
        },
      ],
    }),
    ru: makeEuBoardPatch({
      badge: "Только из 2-х частей • «Зубная щётка» • €240 / €250",
      subtitle:
        "Фирменная компактная модель «Зубная щётка для позвоночника» выпускается исключительно из 2-х частей (€240 Стандарт 26 см / €250 Усиленная 30 см >100 кг), Светлая или Тёмная. Доставка по ЕС 1–2 недели.",
      keyFeature:
        "Только из 2-х частей: Стандарт 26 см (€240 EUR) или Усиленная 30 см (€250 EUR, >100 кг).",
      heightLimitLabel: "Компактная 2-секционная (До 193 см / Широкая 205 см)",
      boardWeightLabel: "Ширина: 26 см Стандарт / 30 см Усиленная",
      material: "Резонансное дерево: Светлый или Тёмный со стальным замком",
      construction: "Только из 2-х разборных частей • 26 см или 30 см",
      mobility: "Компактное хранение дома • Доставка по ЕС 1–2 недели",
      inclineRange: "8° до 90°",
      foldedDepth: "2 компактные секции (чехол 1 сумка €50)",
      includes: [
        "Ширина: Стандарт 26 см (€240 EUR) или Усиленная 30 см (€250 EUR, >100 кг)",
        "Цвет: Светлый или Тёмный",
        "Петля Глиссона в подарок, крепление на стену, методичка и техпаспорт",
        "Совместима с чехлом для ЗЩ (1 сумка €50), стойкой (€100) и крючками (€17)",
        "Доставка по ЕС 1–2 недели • 60 дней теста и гарантия 1 год",
      ],
      galleryLabels: [
        "«Зубная щётка» из 2-х частей",
        "Светлый и Тёмный цвета",
        "Тёмный Орех",
        "Мягкие рукоятки каретки",
        "Крючки на стойку / шведскую стенку (€17)",
        "Петля Глиссона в подарок",
      ],
      faqs: [
        {
          q: "Бывает ли «Зубная щётка» цельной из 1 части?",
          a: "Нет — эта модель выпускается исключительно из 2-х разборных частей (€240 / €250) и комплектуется отдельным чехлом (1 сумка за €50).",
        },
      ],
    }),
  },
};

export function getLocalizedProduct(
  product: ProductItem,
  lang: Locale
): LocalizedProductContent {
  const finishOptions = product.finishes.map((key) => ({
    key,
    label: getLocalizedFinish(key, lang),
  }));
  const finishes = finishOptions.map((o) => o.label);
  const weightLimitLabel = formatWeightLimit(product.weightLimitLbs, lang);

  const patch = IS_UKRAINE
    ? lang === "ru"
      ? UA_RU_PRODUCT_PATCHES[product.slug]
      : undefined
    : IS_EUROPE && lang !== "en"
    ? EU_PRODUCT_PATCHES[product.slug]?.[lang] || PRODUCT_PATCHES[product.slug]?.[lang]
    : lang === "en"
    ? undefined
    : PRODUCT_PATCHES[product.slug]?.[lang];
  if (!patch) {
    return {
      name: product.localizedNames[lang] || product.name,
      badge: product.badge,
      subtitle: product.subtitle,
      keyFeature: product.keyFeature,
      weightLimitLabel,
      heightLimitLabel: product.heightLimitLabel,
      boardWeightLabel: product.boardWeightLabel,
      material: product.material,
      construction: product.construction,
      mobility: product.mobility,
      inclineRange: product.inclineRange,
      foldedDepth: product.foldedDepth,
      includes: product.includes,
      finishes,
      finishOptions,
      galleryImages: product.galleryImages,
      faqs: product.faqs,
    };
  }

  return {
    name: product.localizedNames[lang] || product.name,
    badge: patch.badge,
    subtitle: patch.subtitle,
    keyFeature: patch.keyFeature,
    weightLimitLabel,
    heightLimitLabel: patch.heightLimitLabel,
    boardWeightLabel: patch.boardWeightLabel,
    material: patch.material,
    construction: patch.construction,
    mobility: patch.mobility,
    inclineRange: patch.inclineRange,
    foldedDepth: patch.foldedDepth,
    includes: patch.includes,
    finishes,
    finishOptions,
    galleryImages: product.galleryImages.map((img, i) => ({
      url: img.url,
      label: img.localizedLabels?.[lang] || patch.galleryLabels[i] || img.label,
    })),
    faqs: patch.faqs,
  };
}

export interface IncludedBoxItemCopy {
  src: string;
  alt: string;
  tag: string;
  title: string;
  desc: string;
}

export interface CatalogSectionCopy {
  eyebrow: string;
  mostPopular: string;
  klarnaAprSuffix: string;
  matrixEyebrow: string;
  matrixTitle: string;
  matrixCalcCta: string;
  tableHeaders: {
    model: string;
    construction: string;
    maxWeightHeight: string;
    boardWeight: string;
    bestFor: string;
    directExpress: string;
  };
  boxTitle: string;
  boxSubtitle: string;
  boxItems: IncludedBoxItemCopy[];
}

const BOX_ITEM_SRCS = [
  "/images/products/glisson-loop-studio.jpg",
  "/images/products/board-studio-carriage.jpg",
  "/images/products/carriage-foot-sleeves-studio.jpg",
  "/images/accessories/glisson-neck-loop-detailed.jpg",
] as const;

export const CATALOG_SECTION_COPY: Record<Locale, CatalogSectionCopy> = {
  en: {
    eyebrow: "Handcrafted in Multi-Layer Resonant Carpathian Pine",
    mostPopular: "Most Popular",
    klarnaAprSuffix: "(0% APR est.)",
    matrixEyebrow: "Side-by-Side Spec Comparison",
    matrixTitle: "How to Choose Your Evminov Board: Key Differences at a Glance",
    matrixCalcCta: "Not sure? Run the 30-second sizing calculator",
    tableHeaders: {
      model: "Model",
      construction: "Construction",
      maxWeightHeight: "Max Weight / Height",
      boardWeight: "Board Weight",
      bestFor: "Best For",
      directExpress: "Direct / CA Express",
    },
    boxTitle: "Complete Box Contents & Hardware Details",
    boxSubtitle:
      "Every Evminov board arrives ready to mount with the Glisson cervical loop, alloy carriage, and 16\" US stud hardware.",
    boxItems: [
      {
        src: BOX_ITEM_SRCS[0],
        alt: "Cotton-padded Glisson Loop neck traction harness included free with Evminov board",
        tag: "Included Free",
        title: "Glisson Cervical Loop",
        desc: "Soft padded neck unloading sling for gentle 8°–12° cervical relief and tech-neck reset.",
      },
      {
        src: BOX_ITEM_SRCS[1],
        alt: "Aircraft-grade alloy gliding carriage mechanism with safety pin lock",
        tag: "Precision Hardware",
        title: "Smooth-Glide Alloy Carriage",
        desc: "Moves cleanly along the timber rail and locks solidly in 5 seconds for users from 4'0\" to 6'9\".",
      },
      {
        src: BOX_ITEM_SRCS[2],
        alt: "Soft padded foot sleeves attachment for reverse lumbar decompression on Evminov carriage",
        tag: "Padded Comfort",
        title: "Soft Foot & Grip Sleeves",
        desc: "Cushioned contact sleeves support comfortable athletic core and gentle reverse traction routines.",
      },
      {
        src: BOX_ITEM_SRCS[3],
        alt: "Detailed stitching and adjustment straps of the Evminov cervical traction loop",
        tag: "Universal Fit",
        title: "Adjustable Straps & Anchor Kit",
        desc: "Heavy-duty 16\" US wood stud bracket, braided anchor cable, and illustrated setup guide included.",
      },
    ],
  },
  es: {
    eyebrow: "Hechas a Mano en Pino Resonante de los Cárpatos",
    mostPopular: "Más Popular",
    klarnaAprSuffix: "(0% TAE est.)",
    matrixEyebrow: "Comparativa de Especificaciones",
    matrixTitle:
      "Cómo Elegir Tu Tabla Evminov: Diferencias Clave de un Vistazo",
    matrixCalcCta: "¿No estás seguro? Usa la calculadora de talla en 30 segundos",
    tableHeaders: {
      model: "Modelo",
      construction: "Construcción",
      maxWeightHeight: "Peso / Estatura Máx.",
      boardWeight: "Peso de la Tabla",
      bestFor: "Ideal Para",
      directExpress: "Directo / Express CA",
    },
    boxTitle: "Contenido Completo de la Caja y Herrajes",
    boxSubtitle:
      "Cada tabla Evminov llega lista para instalar con la fronda cervical de Glisson, carro de aleación y herrajes para pared de mampostería o vigas de 16\".",
    boxItems: [
      {
        src: BOX_ITEM_SRCS[0],
        alt: "Arnés cervical acolchado Fronda de Glisson incluido gratis con la tabla Evminov",
        tag: "Incluido gratis",
        title: "Fronda cervical de Glisson",
        desc: "Arnés acolchado para descarga cervical suave a 8°–12° y alivio de la tensión por pantallas.",
      },
      {
        src: BOX_ITEM_SRCS[1],
        alt: "Carro deslizante de aleación aeronáutica con pasador de bloqueo seguro",
        tag: "Herraje de Precisión",
        title: "Carro Deslizante de Aleación",
        desc: "Se desliza suavemente por el riel de madera y se bloquea en 5 segundos para estaturas de 4'0\" a 6'9\".",
      },
      {
        src: BOX_ITEM_SRCS[2],
        alt: "Fundas acolchadas para pies y agarre para tracción lumbar inversa en la tabla Evminov",
        tag: "Confort Acolchado",
        title: "Fundas Suaves para Pies y Agarres",
        desc: "Manguitos acolchados que brindan comodidad en rutinas de core atlético y tracción inversa suave.",
      },
      {
        src: BOX_ITEM_SRCS[3],
        alt: "Costuras reforzadas y correas ajustables del arnés cervical Evminov",
        tag: "Ajuste Universal",
        title: "Correas Ajustables y Kit de Anclaje",
        desc: "Incluye soporte de alta carga para vigas de 16\", cable trenzado de anclaje y manual ilustrado.",
      },
    ],
  },
  fr: {
    eyebrow: "Façonné en Pin Résonant des Carpates Multicouche",
    mostPopular: "Le Plus Choisi",
    klarnaAprSuffix: "(0 % TAEG est.)",
    matrixEyebrow: "Comparatif Technique Côte à Côte",
    matrixTitle:
      "Comment Choisir Votre Planche Evminov : Les Différences Clés en un Coup d'Œil",
    matrixCalcCta: "Hésitant ? Lancez le calculateur de taille en 30 secondes",
    tableHeaders: {
      model: "Modèle",
      construction: "Construction",
      maxWeightHeight: "Poids / Taille Max.",
      boardWeight: "Poids de la Planche",
      bestFor: "Idéal Pour",
      directExpress: "Direct / Express CA",
    },
    boxTitle: "Contenu Complet du Coffret & Quincaillerie",
    boxSubtitle:
      "Chaque planche Evminov est livrée prête à poser avec la boucle cervicale Glisson, le chariot en alliage et le kit mural pour montants 16\".",
    boxItems: [
      {
        src: BOX_ITEM_SRCS[0],
        alt: "Boucle cervicale rembourrée de Glisson offerte avec la planche Evminov",
        tag: "Inclus Gratuitement",
        title: "Boucle Cervicale de Glisson",
        desc: "Harnais rembourré pour une décompression cervicale douce à 8°–12° et le soulagement des tensions d'écran.",
      },
      {
        src: BOX_ITEM_SRCS[1],
        alt: "Chariot coulissant en alliage aéronautique avec goupille de verrouillage",
        tag: "Précision Mécanique",
        title: "Chariot Coulissant en Alliage",
        desc: "Glisse proprement sur le rail en bois et se verrouille en 5 secondes pour les tailles de 122 à 206 cm.",
      },
      {
        src: BOX_ITEM_SRCS[2],
        alt: "Manchons rembourrés pour pieds et poignées sur le chariot Evminov",
        tag: "Confort Rembourré",
        title: "Manchons Doux Pieds & Poignées",
        desc: "Protection matelassée assurant un appui confortable pour le gainage sportif et la traction inversée douce.",
      },
      {
        src: BOX_ITEM_SRCS[3],
        alt: "Coutures renforcées et sangles réglables de la boucle cervicale Evminov",
        tag: "Ajustement Universel",
        title: "Sangles Réglables & Kit d'Ancrage",
        desc: "Support mural robuste pour montants bois 16\", câble tressé d'ancrage et notice illustrée inclus.",
      },
    ],
  },
  uk: {
    eyebrow: "Ручна Робота з Багатошарової Карпатської Сосни",
    mostPopular: "Найпопулярніший",
    klarnaAprSuffix: "(орієнт. 0%)",
    matrixEyebrow: "Порівняння Характеристик",
    matrixTitle:
      "Як Обрати Свій Профілактор Євмінова: Ключові Відмінності в Одній Таблиці",
    matrixCalcCta: "Не впевнені? Пройдіть 30-секундний калькулятор підбору",
    tableHeaders: {
      model: "Модель",
      construction: "Конструкція",
      maxWeightHeight: "Макс. Вага / Зріст",
      boardWeight: "Вага Дошки",
      bestFor: "Найкраще Підходить",
      directExpress: "Пряма / Експрес CA",
    },
    boxTitle: "Повна Комплектація та Деталі Фурнітури",
    boxSubtitle:
      "Кожна дошка Evminov прибуває готовою до монтажу — з петлею Гліссона для шиї, кареткою зі сплаву та кріпленням під американські стійки 16\".",
    boxItems: [
      {
        src: BOX_ITEM_SRCS[0],
        alt: "М'яка бавовняна петля Гліссона для шийного витяжіння у подарунок до Профілактора Євмінова",
        tag: "У Подарунок",
        title: "Петля Гліссона для Шиї",
        desc: "М'яка підвіска для делікатного розвантаження шийного відділу під кутом 8°–12° та зняття напруги після екранів.",
      },
      {
        src: BOX_ITEM_SRCS[1],
        alt: "Рухома каретка з авіаційного сплаву зі страхувальним фіксатором",
        tag: "Точна Механіка",
        title: "Каретка Плавного Ходу зі Сплаву",
        desc: "Плавно пересувається вздовж дерев'яної панелі та надійно фіксується за 5 секунд під зріст від 122 до 206 см.",
      },
      {
        src: BOX_ITEM_SRCS[2],
        alt: "М'які накладки для стоп і хвату на каретці Профілактора Євмінова",
        tag: "М'який Комфорт",
        title: "М'які Накладки для Стоп і Рук",
        desc: "Амортизуючі накладки для комфортного тренування м'язів кору та м'якої зворотної тракції.",
      },
      {
        src: BOX_ITEM_SRCS[3],
        alt: "Прошивка та регулювальні ремені шийної петлі Evminov",
        tag: "Універсальна Посадка",
        title: "Регульовані Ремені та Набір Кріплення",
        desc: "Посилений кронштейн під стійки 16\", плетений страхувальний трос та ілюстрована інструкція в комплекті.",
      },
    ],
  },
  ru: {
    eyebrow: "Ручная Работа из Многослойной Карпатской Сосны",
    mostPopular: "Выбор Покупателей",
    klarnaAprSuffix: "(ориент. 0%)",
    matrixEyebrow: "Сравнение Характеристик",
    matrixTitle:
      "Как Выбрать Свою Доску Евминова: Ключевые Отличия в Одной Таблице",
    matrixCalcCta: "Сомневаетесь? Пройдите 30-секундный калькулятор подбора",
    tableHeaders: {
      model: "Модель",
      construction: "Конструкция",
      maxWeightHeight: "Макс. Вес / Рост",
      boardWeight: "Вес Доски",
      bestFor: "Лучше Всего Подходит",
      directExpress: "Прямая / Экспресс CA",
    },
    boxTitle: "Полная Комплектация и Детали Фурнитуры",
    boxSubtitle:
      "Каждая Доска Евминова поставляется готовой к установке — с петлёй Глиссона, кареткой из сплава и креплением под американские стойки 16\".",
    boxItems: [
      {
        src: BOX_ITEM_SRCS[0],
        alt: "Мягкая хлопковая петля Глиссона для вытяжения шеи бесплатно в комплекте с Доской Евминова",
        tag: "В Подарок",
        title: "Петля Глиссона для Шеи",
        desc: "Мягкий хомут для деликатной разгрузки шейного отдела под углом 8°–12° и снятия напряжения от работы за экраном.",
      },
      {
        src: BOX_ITEM_SRCS[1],
        alt: "Скользящая каретка из авиационного сплава со страховочным штифтом",
        tag: "Точная Механика",
        title: "Каретка Плавного Хода из Сплава",
        desc: "Плавно перемещается по деревянной панели и надёжно фиксируется за 5 секунд под рост от 122 до 206 см.",
      },
      {
        src: BOX_ITEM_SRCS[2],
        alt: "Мягкие накладки для стоп и хвата на каретке Доски Евминова",
        tag: "Мягкий Комфорт",
        title: "Мягкие Накладки для Стоп и Рук",
        desc: "Амортизирующие валики для комфортных тренировок мышц кора и мягкой обратной тракции.",
      },
      {
        src: BOX_ITEM_SRCS[3],
        alt: "Усиленная прошивка и регулировочные ремни шейной петли Evminov",
        tag: "Универсальная Посадка",
        title: "Регулируемые Ремни и Комплект Крепления",
        desc: "Усиленный кронштейн под стойки 16\", плетёный страховочный трос и иллюстрированное руководство в комплекте.",
      },
    ],
  },
  de: {
    eyebrow: "Handgefertigt aus Resonanter Karpatenkiefer",
    mostPopular: "Am beliebtesten",
    klarnaAprSuffix: "(0 % eff. Jahreszins gesch.)",
    matrixEyebrow: "Direkter Spezifikationsvergleich",
    matrixTitle:
      "So wählen Sie Ihr Evminov Board: Die wichtigsten Unterschiede auf einen Blick",
    matrixCalcCta: "Unsicher? Nutzen Sie den 30-Sekunden-Größenrechner",
    tableHeaders: {
      model: "Modell",
      construction: "Bauweise",
      maxWeightHeight: "Max. Gewicht / Größe",
      boardWeight: "Board-Gewicht",
      bestFor: "Ideal für",
      directExpress: "Direkt / CA Express",
    },
    boxTitle: "Vollständiger Lieferumfang & Hardware-Details",
    boxSubtitle:
      "Jedes Evminov Board kommt montagefertig mit Glisson-Nackenschlaufe, Leichtmetall-Schlitten und 16\"-US-Holzständer-Montageset.",
    boxItems: [
      {
        src: BOX_ITEM_SRCS[0],
        alt: "Weich gepolsterte Baumwoll-Glisson-Schlaufe zur Nackentraktion kostenlos beim Evminov Board enthalten",
        tag: "Kostenlos enthalten",
        title: "Glisson-Nackenschlaufe",
        desc: "Weich gepolsterte Nacken-Entlastungsschlaufe für sanfte 8°–12° HWS-Entlastung und Handy-Nacken-Reset.",
      },
      {
        src: BOX_ITEM_SRCS[1],
        alt: "Gleitschlitten aus Luftfahrt-Legierung mit Sicherungsstift",
        tag: "Präzisions-Hardware",
        title: "Leichtlauf-Schlitten aus Legierung",
        desc: "Gleitet sauber entlang der Holzschiene und arretiert in 5 Sekunden für Körpergrößen von 122 bis 206 cm (4'0\"–6'9\").",
      },
      {
        src: BOX_ITEM_SRCS[2],
        alt: "Weich gepolsterte Fuß- und Griffmanschetten für sanfte Umkehr-Dekompression am Evminov Schlitten",
        tag: "Gepolsterter Komfort",
        title: "Weiche Fuß- & Griffmanschetten",
        desc: "Gepolsterte Auflagen für komfortables Athletik-Rumpftraining und sanfte Umkehrtraktion.",
      },
      {
        src: BOX_ITEM_SRCS[3],
        alt: "Verstärkte Nähte und verstellbare Gurte der Evminov Nackentraktions-Schlaufe",
        tag: "Universelle Passform",
        title: "Verstellbare Gurte & Anker-Set",
        desc: "Schwerlast-16\"-US-Holzständerhalterung, geflochtenes Stahl-Ankerseil und illustrierte Montageanleitung inklusive.",
      },
    ],
  },
  pl: {
    eyebrow: "Ręcznie wykonane z rezonującej sosny karpackiej",
    mostPopular: "Najpopularniejsza",
    klarnaAprSuffix: "(szac. 0% RRSO)",
    matrixEyebrow: "Porównanie specyfikacji obok siebie",
    matrixTitle:
      "Jak wybrać swoją deskę Evminova: kluczowe różnice w jednym miejscu",
    matrixCalcCta: "Nie masz pewności? Użyj 30-sekundowego kalkulatora rozmiaru",
    tableHeaders: {
      model: "Model",
      construction: "Konstrukcja",
      maxWeightHeight: "Maks. waga / wzrost",
      boardWeight: "Waga deski",
      bestFor: "Najlepsza dla",
      directExpress: "Bezpośrednio / Express CA",
    },
    boxTitle: "Pełna zawartość pudełka i detale osprzętu",
    boxSubtitle:
      "Każda deska Evminova dociera gotowa do montażu z pętlą szyjną Glissona, wózkiem ze stopu lekkiego i zestawem pod słupki 16\".",
    boxItems: [
      {
        src: BOX_ITEM_SRCS[0],
        alt: "Miękka bawełniana pętla szyjna Glissona dołączona gratis do deski Evminova",
        tag: "W zestawie gratis",
        title: "Pętla szyjna Glissona",
        desc: "Miękka uprząż do łagodnego odciążenia szyi pod kątem 8°–12° i redukcji napięcia od ekranów.",
      },
      {
        src: BOX_ITEM_SRCS[1],
        alt: "Przesuwny wózek ze stopu lotniczego z trzpieniem zabezpieczającym",
        tag: "Precyzyjny osprzęt",
        title: "Wózek płynnego przesuwu ze stopu",
        desc: "Płynnie porusza się po drewnianej prowadnicy i blokuje w 5 sekund dla wzrostu od 122 do 206 cm (4'0\"–6'9\").",
      },
      {
        src: BOX_ITEM_SRCS[2],
        alt: "Miękkie nakładki na stopy i uchwyty do ćwiczeń na wózku Evminova",
        tag: "Miękki komfort",
        title: "Miękkie nakładki na stopy i dłonie",
        desc: "Amortyzujące tuleje zapewniające wygodę podczas ćwiczeń core i łagodnej trakcji odwrotnej.",
      },
      {
        src: BOX_ITEM_SRCS[3],
        alt: "Wzmocnione przeszycia i regulowane paski pętli szyjnej Evminova",
        tag: "Uniwersalne dopasowanie",
        title: "Regulowane paski i zestaw kotwiczący",
        desc: "Wytrzymały wspornik ścienny pod słupki 16\", pleciona linka stalowa i ilustrowana instrukcja w komplecie.",
      },
    ],
  },
  nl: {
    eyebrow: "Handgemaakt van Meerlaags Resonerend Karpatengrenen",
    mostPopular: "Meest gekozen",
    klarnaAprSuffix: "(geschat 0% JKP)",
    matrixEyebrow: "Specificaties naast elkaar vergeleken",
    matrixTitle:
      "Zo kiest u uw Evminov Board: de belangrijkste verschillen in één oogopslag",
    matrixCalcCta: "Twijfelt u? Gebruik de maatcalculator van 30 seconden",
    tableHeaders: {
      model: "Model",
      construction: "Constructie",
      maxWeightHeight: "Max. gewicht / lengte",
      boardWeight: "Boardgewicht",
      bestFor: "Ideaal voor",
      directExpress: "Direct / CA Express",
    },
    boxTitle: "Volledige doosinhoud & hardware-details",
    boxSubtitle:
      "Elk Evminov Board wordt montageklaar geleverd met Glisson-neklus, lichtmetalen slede en 16\" houten staander-bevestigingsset.",
    boxItems: [
      {
        src: BOX_ITEM_SRCS[0],
        alt: "Zacht gevoerde katoenen Glisson-lus voor nektractie gratis meegeleverd bij Evminov Board",
        tag: "Gratis meegeleverd",
        title: "Glisson-neklus",
        desc: "Zacht gevoerde neksteun voor milde 8°–12° nekwervelontlasting en verlichting van schermspanning.",
      },
      {
        src: BOX_ITEM_SRCS[1],
        alt: "Soepel glijdende slede van vliegtuiglegering met veiligheidsborgpen",
        tag: "Precisiehardware",
        title: "Soepel glijdende lichtmetalen slede",
        desc: "Glijdt moeiteloos over de houten rail en vergrendelt in 5 seconden voor lengtes van 122 tot 206 cm (4'0\"–6'9\").",
      },
      {
        src: BOX_ITEM_SRCS[2],
        alt: "Zacht gevoerde voet- en handgreephoezen op de Evminov-slede",
        tag: "Gevoerd comfort",
        title: "Zachte voet- & handgreephoezen",
        desc: "Dempende steunhoezen voor comfortabele core-training en milde omgekeerde tractieoefeningen.",
      },
      {
        src: BOX_ITEM_SRCS[3],
        alt: "Versterkte stiksels en verstelbare banden van de Evminov-neklus",
        tag: "Universele pasvorm",
        title: "Verstelbare banden & ankerset",
        desc: "Zware 16\" houten staander-muurbeugel, gevlochten ankerkabel en geïllustreerde montagehandleiding inbegrepen.",
      },
    ],
  },
};

export interface ProductDetailCopy {
  hsaAppliedBtn: string;
  hsaApplyBtn: string;
  klarnaAprSuffix: string;
  shipsEverywhere: string;
  skuLabel: string;
  constructionLabel: string;
  boardWeightLabel: string;
  mountingLabel: string;
  faqsHeading: string;
  relatedHeading: string;
  fromPrefix: string;
}

export const PRODUCT_DETAIL_COPY: Record<Locale, ProductDetailCopy> = {
  en: {
    hsaAppliedBtn: "HSA/FSA -30% Applied",
    hsaApplyBtn: "Apply ~30% HSA/FSA",
    klarnaAprSuffix: "(0% APR est.)",
    shipsEverywhere: "Ships to all 50 US states, Canada & EU",
    skuLabel: "SKU",
    constructionLabel: "Construction",
    boardWeightLabel: "Board Weight",
    mountingLabel: "Mounting",
    faqsHeading: "Model Questions & Answers",
    relatedHeading: "Compare Other Evminov Models",
    fromPrefix: "From",
  },
  es: {
    hsaAppliedBtn: "HSA/FSA -30% Aplicado",
    hsaApplyBtn: "Aplicar ~30% HSA/FSA",
    klarnaAprSuffix: "(0% TAE est.)",
    shipsEverywhere: "Envío a los 50 estados de EE. UU., Canadá y UE",
    skuLabel: "SKU",
    constructionLabel: "Construcción",
    boardWeightLabel: "Peso de la Tabla",
    mountingLabel: "Instalación",
    faqsHeading: "Preguntas y Respuestas del Modelo",
    relatedHeading: "Compara Otros Modelos Evminov",
    fromPrefix: "Desde",
  },
  fr: {
    hsaAppliedBtn: "HSA/FSA -30 % Appliqué",
    hsaApplyBtn: "Appliquer ~30 % HSA/FSA",
    klarnaAprSuffix: "(0 % TAEG est.)",
    shipsEverywhere: "Expédition dans les 50 États US, au Canada et en UE",
    skuLabel: "Référence (SKU)",
    constructionLabel: "Construction",
    boardWeightLabel: "Poids de la Planche",
    mountingLabel: "Installation",
    faqsHeading: "Questions & Réponses sur ce Modèle",
    relatedHeading: "Comparer les Autres Modèles Evminov",
    fromPrefix: "Dès",
  },
  uk: {
    hsaAppliedBtn: "HSA/FSA -30% Застосовано",
    hsaApplyBtn: "Застосувати ~30% HSA/FSA",
    klarnaAprSuffix: "(орієнт. 0%)",
    shipsEverywhere: "Доставка в усі 50 штатів США, Канаду та ЄС",
    skuLabel: "Артикул (SKU)",
    constructionLabel: "Конструкція",
    boardWeightLabel: "Вага Дошки",
    mountingLabel: "Кріплення",
    faqsHeading: "Запитання та Відповіді щодо Моделі",
    relatedHeading: "Порівняйте Інші Моделі Evminov",
    fromPrefix: "Від",
  },
  ru: {
    hsaAppliedBtn: "HSA/FSA -30% Применено",
    hsaApplyBtn: "Применить ~30% HSA/FSA",
    klarnaAprSuffix: "(ориент. 0%)",
    shipsEverywhere: "Доставка во все 50 штатов США, Канаду и ЕС",
    skuLabel: "Артикул (SKU)",
    constructionLabel: "Конструкция",
    boardWeightLabel: "Вес Доски",
    mountingLabel: "Крепление",
    faqsHeading: "Вопросы и Ответы по Модели",
    relatedHeading: "Сравните Другие Модели Evminov",
    fromPrefix: "От",
  },
  de: {
    hsaAppliedBtn: "HSA/FSA -30 % angewendet",
    hsaApplyBtn: "~30 % HSA/FSA anwenden",
    klarnaAprSuffix: "(0 % eff. Jahreszins gesch.)",
    shipsEverywhere: "Versand in alle 50 US-Staaten, nach Kanada & in die EU",
    skuLabel: "Artikelnummer (SKU)",
    constructionLabel: "Bauweise",
    boardWeightLabel: "Board-Gewicht",
    mountingLabel: "Montage",
    faqsHeading: "Fragen & Antworten zum Modell",
    relatedHeading: "Weitere Evminov Modelle vergleichen",
    fromPrefix: "Ab",
  },
  pl: {
    hsaAppliedBtn: "HSA/FSA -30% zastosowano",
    hsaApplyBtn: "Zastosuj ~30% HSA/FSA",
    klarnaAprSuffix: "(szac. 0% RRSO)",
    shipsEverywhere: "Wysyłka do 50 stanów USA, Kanady i całej UE",
    skuLabel: "Kod SKU",
    constructionLabel: "Konstrukcja",
    boardWeightLabel: "Waga deski",
    mountingLabel: "Montaż",
    faqsHeading: "Pytania i odpowiedzi dotyczące modelu",
    relatedHeading: "Porównaj inne modele Evminova",
    fromPrefix: "Od",
  },
  nl: {
    hsaAppliedBtn: "HSA/FSA -30% toegepast",
    hsaApplyBtn: "~30% HSA/FSA toepassen",
    klarnaAprSuffix: "(geschat 0% JKP)",
    shipsEverywhere: "Verzending naar alle 50 VS-staten, Canada & EU",
    skuLabel: "Artikelnummer (SKU)",
    constructionLabel: "Constructie",
    boardWeightLabel: "Boardgewicht",
    mountingLabel: "Montage",
    faqsHeading: "Vragen & antwoorden over dit model",
    relatedHeading: "Vergelijk andere Evminov-modellen",
    fromPrefix: "Vanaf",
  },
};

export interface CalculatorLocalizedCopy {
  goals: Record<ConditionGoal, string>;
  safeWindowLabel: string;
  lbsUnit: string;
  kgUnit: string;
  cmUnit: string;
  minUnit: string;
  pullUnit: string;
  headUpRangeLabel: string;
  threePiecePill: string;
  twoPiecePill: string;
  discLoadShort: string;
  trialShort: string;
  wideSuffix: string;
  weightMinTick: string;
  weightMidTick: string;
  weightMaxTick: string;
  heightMinTick: string;
  heightMidTick: string;
  heightMaxTick: string;
  svgTitle: string;
  svgHeadUpright: string;
  svgSmoothPull: string;
  emailPlaceholder: string;
  shareBtn: string;
  shareCopiedBtn: string;
  shareTitle: string;
  inclineRecs: Record<ConditionGoal, { label: string; description: string }>;
  boardReasons: {
    "wide-heavy-duty-board": string;
    "3-piece-travel-board": string;
    "standard-pine-board": string;
  };
}

export const CALCULATOR_COPY: Record<Locale, CalculatorLocalizedCopy> = {
  en: {
    goals: {
      hernia: "L4–S1 Disc Comfort",
      sciatica: "Sciatica & Leg Relief",
      posture: "Desk & Tech-Neck",
      athlete: "Athlete / Lifter Recovery",
      pediatric: "Youth & Family Posture",
    },
    safeWindowLabel: "Safe Window",
    lbsUnit: "lbs",
    kgUnit: "kg",
    cmUnit: "cm",
    minUnit: "min",
    pullUnit: "lb",
    headUpRangeLabel: "8°–35° Head-Up Range",
    threePiecePill: "3-Piece",
    twoPiecePill: "2-Piece",
    discLoadShort: "Disc Load",
    trialShort: "60-Day Trial",
    wideSuffix: " — Wide Heavy-Duty (330 lbs)",
    weightMinTick: "65 lbs",
    weightMidTick: "220 lbs (Std)",
    weightMaxTick: "330 lbs (Wide)",
    heightMinTick: "4'0\"",
    heightMidTick: "6'4\" (Std)",
    heightMaxTick: "6'9\" (Wide)",
    svgTitle: "Live Incline Geometry",
    svgHeadUpright: "Head Upright (Zero Blood Rush)",
    svgSmoothPull: "Smooth Pull",
    emailPlaceholder: "you@example.com",
    shareBtn: "Share / Copy My Custom Angle Plan",
    shareCopiedBtn: "Protocol Link Copied — Share With Your PT or Family!",
    shareTitle: "My Evminov Spine Angle & Board Plan",
    inclineRecs: {
      hernia: {
        label: "Lumbar Disc Comfort & L4–S1 Unloading",
        description:
          "Gentle low-angle traction to ease axial disc pressure smoothly without triggering protective muscle guarding.",
      },
      sciatica: {
        label: "Sciatic Nerve & Lower Back Mobility",
        description:
          "Gradual lower-back elongation paired with slow breathing and light pelvic mobility exercises.",
      },
      athlete: {
        label: "Athletic Post-Workout Spine Recovery",
        description:
          "Unloads axial spine fatigue after heavy deadlifts, squats, running, or combat sports training.",
      },
      pediatric: {
        label: "Youth Posture & Symmetrical Alignment (Ages 6+)",
        description:
          "Ultra-gentle symmetrical routines under adult supervision to counter backpack slump and screen posture.",
      },
      posture: {
        label: "Desk Worker Posture & Tech-Neck Relief",
        description:
          "Reverses hours of seated compression, opens rounded shoulders, and supports cervical traction with the Glisson Loop.",
      },
    },
    boardReasons: {
      "wide-heavy-duty-board":
        "Reinforced Wide 30 cm deck rated for >100 kg (up to 330 lbs / 6'9\") in Light or Dark finish — 1-Year Warranty & ~2 weeks international courier delivery.",
      "3-piece-travel-board":
        "Full-length 230–245 cm Evminov Board in 3 demountable sections (26 cm Standard or 30 cm Reinforced Wide, Light or Dark) — ~2 weeks delivery & 1-Year Warranty.",
      "standard-pine-board":
        "Compact 2-Piece Folding Evminov Board (\"Spine Toothbrush\") in 26 cm Standard or 30 cm Reinforced Wide, Light or Dark — ~2 weeks delivery & 1-Year Warranty.",
    },
  },
  es: {
    goals: {
      hernia: "Confort discal L4–S1",
      sciatica: "Alivio de ciática y pierna",
      posture: "Oficina y cuello de pantalla",
      athlete: "Recuperación deportiva",
      pediatric: "Postura juvenil y familiar",
    },
    safeWindowLabel: "Rango seguro",
    lbsUnit: "lbs",
    kgUnit: "kg",
    cmUnit: "cm",
    minUnit: "min",
    pullUnit: "kg",
    headUpRangeLabel: "Rango 8°–35° cabeza arriba",
    threePiecePill: "3 piezas",
    twoPiecePill: "2 piezas",
    discLoadShort: "carga discal",
    trialShort: "Prueba 60 días",
    wideSuffix: " — Reforzada 30 cm (≤150 kg)",
    weightMinTick: "30 kg",
    weightMidTick: "100 kg (26 cm)",
    weightMaxTick: "150 kg (30 cm)",
    heightMinTick: "122 cm",
    heightMidTick: "193 cm (26 cm)",
    heightMaxTick: "206 cm (30 cm)",
    svgTitle: "Geometría de inclinación en vivo",
    svgHeadUpright: "Cabeza arriba (sin presión craneal)",
    svgSmoothPull: "Tracción suave",
    emailPlaceholder: "tu@ejemplo.com",
    shareBtn: "Compartir / copiar mi plan de ángulo",
    shareCopiedBtn: "¡Enlace copiado — compártelo con tu fisioterapeuta!",
    shareTitle: "Mi plan de ángulo y tabla Evminov",
    inclineRecs: {
      hernia: {
        label: "Confort discal lumbar y descarga L4–S1",
        description:
          "Tracción suave a ángulo bajo para reducir la presión axial sin provocar espasmos musculares defensivos.",
      },
      sciatica: {
        label: "Movilidad lumbar y alivio ciático",
        description:
          "Elongación lumbar progresiva combinada con respiración lenta y ejercicios suaves de movilidad pélvica.",
      },
      athlete: {
        label: "Recuperación espinal deportiva post-entreno",
        description:
          "Descarga la fatiga axial de la columna tras peso muerto, sentadillas, carrera o deportes de contacto.",
      },
      pediatric: {
        label: "Postura juvenil y alineación simétrica (6+ años)",
        description:
          "Rutinas simétricas ultrasuaves bajo supervisión adulta para contrarrestar mochilas pesadas y pantallas.",
      },
      posture: {
        label: "Postura de oficina y alivio cervical",
        description:
          "Revierte horas de compresión sentado, abre los hombros y facilita la tracción cervical con la fronda de Glisson.",
      },
    },
    boardReasons: {
      "wide-heavy-duty-board":
        "Ancho reforzado de 30 cm para peso >100 kg (hasta 150 kg), acabado claro u oscuro — envío ~2 semanas (UE 1–2 semanas) y garantía de 1 año.",
      "3-piece-travel-board":
        "Tabla completa 230–245 cm en 3 piezas desmontables (26 cm estándar o 30 cm reforzada, clara u oscura) — envío internacional ~2 semanas.",
      "standard-pine-board":
        "Tabla compacta de 2 piezas (26 cm estándar o 30 cm reforzada, clara u oscura) con fronda cervical Glisson gratis — garantía de 1 año.",
    },
  },
  fr: {
    goals: {
      hernia: "Confort discal L4–S1",
      sciatica: "Soulagement sciatique",
      posture: "Bureau & nuque d'écran",
      athlete: "Récupération sportive",
      pediatric: "Posture jeunes & famille",
    },
    safeWindowLabel: "Plage sûre",
    lbsUnit: "lb",
    kgUnit: "kg",
    cmUnit: "cm",
    minUnit: "min",
    pullUnit: "kg",
    headUpRangeLabel: "Plage 8°–35° tête haute",
    threePiecePill: "3 pièces",
    twoPiecePill: "2 pièces",
    discLoadShort: "charge discale",
    trialShort: "Essai 60 jours",
    wideSuffix: " — Large renforcée 30 cm (150 kg)",
    weightMinTick: "30 kg",
    weightMidTick: "100 kg (26 cm)",
    weightMaxTick: "150 kg (30 cm)",
    heightMinTick: "122 cm",
    heightMidTick: "193 cm (26 cm)",
    heightMaxTick: "206 cm (30 cm)",
    svgTitle: "Géométrie d'inclinaison en direct",
    svgHeadUpright: "Tête haute (zéro afflux sanguin)",
    svgSmoothPull: "Traction douce",
    emailPlaceholder: "vous@exemple.com",
    shareBtn: "Partager / copier mon plan d'angle",
    shareCopiedBtn: "Lien copié — partagez-le avec votre kiné ou famille !",
    shareTitle: "Mon plan d'angle et de planche Evminov",
    inclineRecs: {
      hernia: {
        label: "Confort discal lombaire & décharge L4–S1",
        description:
          "Traction douce à faible angle pour alléger la pression axiale en souplesse sans déclencher de contraction défensive.",
      },
      sciatica: {
        label: "Mobilité lombaire & confort sciatique",
        description:
          "Élongation lombaire progressive associée à une respiration lente et de légers mouvements pelviens.",
      },
      athlete: {
        label: "Récupération vertébrale post-entraînement",
        description:
          "Décompresse la fatigue axiale après le soulevé de terre, les squats, la course ou les sports de combat.",
      },
      pediatric: {
        label: "Posture jeunes & alignement symétrique (6+ ans)",
        description:
          "Routines symétriques ultra-douces sous surveillance adulte pour compenser cartables lourds et écrans.",
      },
      posture: {
        label: "Posture télétravail & soulagement cervical",
        description:
          "Compense des heures en position assise, ouvre les épaules et permet une traction cervicale douce avec la sangle de Glisson.",
      },
    },
    boardReasons: {
      "wide-heavy-duty-board":
        "Largeur renforcée 30 cm pour plus de 100 kg (jusqu'à 150 kg), finition claire ou foncée — livraison UE 1–2 sem. / Amérique ~2 sem. & garantie 1 an.",
      "3-piece-travel-board":
        "Planche pleine longueur 230–245 cm en 3 sections démontables (26 cm standard ou 30 cm renforcée) — livraison internationale ~2 semaines.",
      "standard-pine-board":
        "Planche compacte 2 pièces (26 cm standard ou 30 cm renforcée, claire ou foncée) avec sangle Glisson offerte — garantie 1 an.",
    },
  },
  uk: {
    goals: {
      hernia: "Комфорт дисків L4–S1",
      sciatica: "Полегшення при ішіасі",
      posture: "Офіс і шия (гаджети)",
      athlete: "Відновлення атлетів",
      pediatric: "Дитяча й сімейна постава",
    },
    safeWindowLabel: "Безпечне вікно",
    lbsUnit: "lbs",
    kgUnit: "кг",
    cmUnit: "см",
    minUnit: "хв",
    pullUnit: "кг",
    headUpRangeLabel: "Діапазон 8°–35° головою вгору",
    threePiecePill: "3 секції",
    twoPiecePill: "2 секції",
    discLoadShort: "тиск на диски",
    trialShort: "Тест 60 днів",
    wideSuffix: " — Посилена 30 см (до 150 кг)",
    weightMinTick: "30 кг",
    weightMidTick: "100 кг (26 см)",
    weightMaxTick: "150 кг (30 см)",
    heightMinTick: "122 см",
    heightMidTick: "193 см (26 см)",
    heightMaxTick: "206 см (30 см)",
    svgTitle: "Геометрія нахилу наживо",
    svgHeadUpright: "Голова вгорі (без припливу крові)",
    svgSmoothPull: "М'яка тяга",
    emailPlaceholder: "vash@email.com",
    shareBtn: "Поділитися / скопіювати мій план кутів",
    shareCopiedBtn: "Посилання скопійовано — надішліть фахівцю чи рідним!",
    shareTitle: "Мій план кута та Профілактора Євмінова",
    inclineRecs: {
      hernia: {
        label: "Комфорт поперекових дисків і розвантаження L4–S1",
        description:
          "М'яке витяжіння під малим кутом плавно знижує осьовий тиск на диски без захисного м'язового спазму.",
      },
      sciatica: {
        label: "Сідничний нерв і мобільність попереку",
        description:
          "Поступове подовження попереку в поєднанні зі спокійним диханням та легкими тазовими ковзаннями.",
      },
      athlete: {
        label: "Спортивне відновлення хребта після тренувань",
        description:
          "Знімає осьову втому хребта після важкої станової тяги, присідань, бігу або єдиноборств.",
      },
      pediatric: {
        label: "Дитяча постава та симетричне вирівнювання (6+ років)",
        description:
          "Надм'які симетричні вправи під наглядом дорослих проти сутулості від рюкзаків та гаджетів.",
      },
      posture: {
        label: "Офісна постава та зняття напруги в шиї",
        description:
          "Компенсує години сидячої компресії, розкриває плечі й підтримує шийне витяжіння з петлею Гліссона.",
      },
    },
    boardReasons: {
      "wide-heavy-duty-board":
        "Посилена ширина 30 см для ваги понад 100 кг (до 150 кг), світла або темна — доставка 1–2 тижні по ЄС / ~2 тижні в США та гарантія 1 рік.",
      "3-piece-travel-board":
        "Повнорозмірний Профілактор 230–245 см із 3-х частин (стандарт 26 см або посилений 30 см, світлий/темний) — доставка ~2 тижні.",
      "standard-pine-board":
        "Компактна 2-секційна «Зубна щітка» (26 см стандарт або 30 см посилена, світла/темна) з петлею Гліссона — гарантія 1 рік.",
    },
  },
  ru: {
    goals: {
      hernia: "Комфорт дисков L4–S1",
      sciatica: "Облегчение при ишиасе",
      posture: "Офис и шея (гаджеты)",
      athlete: "Восстановление атлетов",
      pediatric: "Детская и семейная осанка",
    },
    safeWindowLabel: "Безопасное окно",
    lbsUnit: "lbs",
    kgUnit: "кг",
    cmUnit: "см",
    minUnit: "мин",
    pullUnit: "кг",
    headUpRangeLabel: "Диапазон 8°–35° головой вверх",
    threePiecePill: "3 секции",
    twoPiecePill: "2 секции",
    discLoadShort: "нагрузка на диски",
    trialShort: "Тест 60 дней",
    wideSuffix: " — Усиленная 30 см (до 150 кг)",
    weightMinTick: "30 кг",
    weightMidTick: "100 кг (26 см)",
    weightMaxTick: "150 кг (30 см)",
    heightMinTick: "122 см",
    heightMidTick: "193 см (26 см)",
    heightMaxTick: "206 см (30 см)",
    svgTitle: "Геометрия наклона онлайн",
    svgHeadUpright: "Голова вверху (без прилива крови)",
    svgSmoothPull: "Мягкая тяга",
    emailPlaceholder: "vash@email.com",
    shareBtn: "Поделиться / скопировать мой план углов",
    shareCopiedBtn: "Ссылка скопирована — отправьте специалисту или семье!",
    shareTitle: "Мой план угла и Профилактора Евминова",
    inclineRecs: {
      hernia: {
        label: "Комфорт поясничных дисков и разгрузка L4–S1",
        description:
          "Мягкое вытяжение под малым углом плавно снижает осевое давление на диски без защитного мышечного спазма.",
      },
      sciatica: {
        label: "Седалищный нерв и подвижность поясницы",
        description:
          "Постепенное удлинение поясничного отдела в сочетании со спокойным дыханием и лёгкой мобилизацией таза.",
      },
      athlete: {
        label: "Спортивное восстановление спины после тренировок",
        description:
          "Снимает осевую усталость позвоночника после тяжёлой становой тяги, приседаний, бега или единоборств.",
      },
      pediatric: {
        label: "Детская осанка и симметричное выравнивание (6+ лет)",
        description:
          "Сверхмягкие симметричные упражнения под присмотром взрослых против сутулости от рюкзаков и экранов.",
      },
      posture: {
        label: "Офисная осанка и разгрузка шеи",
        description:
          "Компенсирует часы сидячей компрессии, раскрывает плечи и поддерживает шейную тракцию с петлёй Глиссона.",
      },
    },
    boardReasons: {
      "wide-heavy-duty-board":
        "Усиленная ширина 30 см для веса более 100 кг (до 150 кг), светлая или тёмная — доставка 1–2 недели по ЕС / ~2 недели в США и гарантия 1 год.",
      "3-piece-travel-board":
        "Полноразмерный Профилактор 230–245 см из 3-х частей (стандарт 26 см или усиленный 30 см, светлый/тёмный) — доставка ~2 недели.",
      "standard-pine-board":
        "Компактная 2-секционная «Зубная щётка» (26 см стандарт или 30 см усиленная, светлая/тёмная) с петлёй Глиссона — гарантия 1 год.",
    },
  },
  de: {
    goals: {
      hernia: "L4–S1 Bandscheibenkomfort",
      sciatica: "Ischias- & Bein-Entlastung",
      posture: "Büro & Handy-Nacken",
      athlete: "Athleten- / Kraftsport-Erholung",
      pediatric: "Jugend- & Familienhaltung",
    },
    safeWindowLabel: "Sicherer Bereich",
    lbsUnit: "lbs",
    kgUnit: "kg",
    cmUnit: "cm",
    minUnit: "Min.",
    pullUnit: "kg",
    headUpRangeLabel: "8°–35° Kopf-oben-Bereich",
    threePiecePill: "3-teilig",
    twoPiecePill: "2-teilig",
    discLoadShort: "Bandscheibenlast",
    trialShort: "60 Tage Heimtest",
    wideSuffix: " — Verstärkt Breit 30 cm (150 kg)",
    weightMinTick: "30 kg",
    weightMidTick: "100 kg (26 cm)",
    weightMaxTick: "150 kg (30 cm)",
    heightMinTick: "122 cm",
    heightMidTick: "193 cm (26 cm)",
    heightMaxTick: "206 cm (30 cm)",
    svgTitle: "Live-Neigungsgeometrie",
    svgHeadUpright: "Kopf oben (Kein Blutandrang)",
    svgSmoothPull: "Sanfter Zug",
    emailPlaceholder: "sie@beispiel.de",
    shareBtn: "Meinen Winkelplan teilen / kopieren",
    shareCopiedBtn: "Protokoll-Link kopiert – teilen Sie ihn mit Physiotherapeut oder Familie!",
    shareTitle: "Mein Evminov Wirbelsäulen-Winkel- & Boardplan",
    inclineRecs: {
      hernia: {
        label: "Lenden-Bandscheibenkomfort & L4–S1 Entlastung",
        description:
          "Sanfte Traktion bei flachem Winkel, um den axialen Bandscheibendruck schonend zu reduzieren, ohne muskuläre Schutzspannung auszulösen.",
      },
      sciatica: {
        label: "Ischiasnerv & Beweglichkeit im unteren Rücken",
        description:
          "Schrittweise Streckung des unteren Rückens in Verbindung mit ruhiger Atmung und leichten Beckenmobilisationsübungen.",
      },
      athlete: {
        label: "Sportliche Wirbelsäulen-Regeneration nach dem Training",
        description:
          "Entlastet axiale Wirbelsäulenermüdung nach schwerem Kreuzheben, Kniebeugen, Laufen oder Kampfsport.",
      },
      pediatric: {
        label: "Jugendhaltung & symmetrische Ausrichtung (Ab 6 Jahren)",
        description:
          "Ultrasanfte symmetrische Routinen unter Aufsicht Erwachsener gegen Schulranzen-Rundrücken und Bildschirmhaltung.",
      },
      posture: {
        label: "Bürohaltung & Nackenentlastung",
        description:
          "Gleicht stundenlanges Sitzen aus, öffnet gerundete Schultern und unterstützt sanfte Nackentraktion mit der Glisson-Schlinge.",
      },
    },
    boardReasons: {
      "wide-heavy-duty-board":
        "Verstärkte 30-cm-Breite für über 100 kg (bis 150 kg), Hell oder Dunkel — EU-Direkt 1–2 Wochen ($0 Aufpreis) / USA ~2 Wo. & 1 Jahr Garantie.",
      "3-piece-travel-board":
        "Vollständiges 230–245 cm Evminov Board in 3 zerlegbaren Teilen (26 cm Standard oder 30 cm Verstärkt) — ~2 Wochen Lieferung.",
      "standard-pine-board":
        "Kompaktes 2-teiliges Evminov Board (26 cm Standard oder 30 cm Verstärkt, Hell/Dunkel) inkl. Glisson-Schlinge — 1 Jahr Garantie.",
    },
  },
  pl: {
    goals: {
      hernia: "Komfort krążków L4–S1",
      sciatica: "Ulga rwy kulszowej i nóg",
      posture: "Praca biurowa i szyja",
      athlete: "Regeneracja sportowców",
      pediatric: "Postawa dzieci i rodziny",
    },
    safeWindowLabel: "Bezpieczny zakres",
    lbsUnit: "lbs",
    kgUnit: "kg",
    cmUnit: "cm",
    minUnit: "min",
    pullUnit: "kg",
    headUpRangeLabel: "Zakres 8°–35° głową w górze",
    threePiecePill: "3 części",
    twoPiecePill: "2 części",
    discLoadShort: "ucisk dysków",
    trialShort: "60 dni testu",
    wideSuffix: " — Wzmocniona 30 cm (do 150 kg)",
    weightMinTick: "30 kg",
    weightMidTick: "100 kg (26 cm)",
    weightMaxTick: "150 kg (30 cm)",
    heightMinTick: "122 cm",
    heightMidTick: "193 cm (26 cm)",
    heightMaxTick: "206 cm (30 cm)",
    svgTitle: "Geometria nachylenia na żywo",
    svgHeadUpright: "Głowa w górze (zero napływu krwi)",
    svgSmoothPull: "Łagodny ciąg",
    emailPlaceholder: "twoj@email.pl",
    shareBtn: "Udostępnij / skopiuj mój plan kąta",
    shareCopiedBtn: "Link skopiowany — wyślij fizjoterapeucie lub rodzinie!",
    shareTitle: "Mój plan kąta i deski Jewminowa",
    inclineRecs: {
      hernia: {
        label: "Komfort krążków lędźwiowych i odciążenie L4–S1",
        description:
          "Łagodna trakcja pod niskim kątem płynnie zmniejszająca osiowy ucisk na krążki bez wywoływania obronnego napięcia mięśni.",
      },
      sciatica: {
        label: "Nerw kulszowy i mobilność dolnego odcinka pleców",
        description:
          "Stopniowe wydłużanie odcinka lędźwiowego połączone ze spokojnym oddechem i delikatnymi ćwiczeniami miednicy.",
      },
      athlete: {
        label: "Sportowa regeneracja kręgosłupa po treningu",
        description:
          "Odciąża zmęczenie osiowe kręgosłupa po ciężkim martwym ciągu, przysiadach, bieganiu czy sportach walki.",
      },
      pediatric: {
        label: "Postawa młodzieży i symetria (od 6 lat)",
        description:
          "Ultradelikatne, symetryczne ćwiczenia pod nadzorem dorosłych przeciw garbieniu od plecaka i ekranów.",
      },
      posture: {
        label: "Postawa przy biurku i ulga dla szyi",
        description:
          "Równoważy wielogodzinne siedzenie, otwiera zaokrąglone barki i wspiera trakcję szyjną pętlą Glissona.",
      },
    },
    boardReasons: {
      "wide-heavy-duty-board":
        "Wzmocniona szerokość 30 cm dla wagi >100 kg (do 150 kg), Jasna lub Ciemna — wysyłka z Ukrainy: 1–2 tygodnie w Europie ($0 dopłaty), ~2 tyg. USA/Kanada, 10–18 dni świat (+$65 USD / +$90 CAD).",
      "3-piece-travel-board":
        "Pełnowymiarowa deska 230–245 cm w 3 częściach (26 cm Standard lub 30 cm Wzmocniona, Jasna / Ciemna) — 1–2 tygodnie w Europie ($0), ~2 tyg. USA/Kanada, 10–18 dni świat.",
      "standard-pine-board":
        "Kompaktowa 2-częściowa deska Jewminowa (26 cm Standard lub 30 cm Wzmocniona, Jasna / Ciemna) z pętlą Glissona — 1–2 tyg. w Europie ($0), ~2 tyg. USA/Kanada, 1 rok gwarancji.",
    },
  },
  nl: {
    goals: {
      hernia: "L4–S1 tussenwervelschijf-comfort",
      sciatica: "Ischias- & beenverlichting",
      posture: "Bureau & schermnek",
      athlete: "Herstel voor sporters",
      pediatric: "Jeugd- & gezinshouding",
    },
    safeWindowLabel: "Veilig bereik",
    lbsUnit: "lbs",
    kgUnit: "kg",
    cmUnit: "cm",
    minUnit: "min",
    pullUnit: "kg",
    headUpRangeLabel: "Bereik 8°–35° hoofd omhoog",
    threePiecePill: "3-delig",
    twoPiecePill: "2-delig",
    discLoadShort: "schijfbelasting",
    trialShort: "60 dagen proef",
    wideSuffix: " — Versterkt Breed 30 cm (150 kg)",
    weightMinTick: "30 kg",
    weightMidTick: "100 kg (26 cm)",
    weightMaxTick: "150 kg (30 cm)",
    heightMinTick: "122 cm",
    heightMidTick: "193 cm (26 cm)",
    heightMaxTick: "206 cm (30 cm)",
    svgTitle: "Live hellingsgeometrie",
    svgHeadUpright: "Hoofd omhoog (geen druk naar het hoofd)",
    svgSmoothPull: "Zachte trekkracht",
    emailPlaceholder: "uw@email.nl",
    shareBtn: "Deel / kopieer mijn hoekplan",
    shareCopiedBtn: "Link gekopieerd — deel met uw fysiotherapeut of familie!",
    shareTitle: "Mijn Evminov-hoek- & boardplan",
    inclineRecs: {
      hernia: {
        label: "Lumbaal schijfcomfort & L4–S1 ontlasting",
        description:
          "Milde tractie onder een lage hoek om de axiale druk soepel te verlichten zonder beschermende spierspanning uit te lokken.",
      },
      sciatica: {
        label: "Ischiaszenuw & mobiliteit van de onderrug",
        description:
          "Geleidelijke verlenging van de onderrug gecombineerd met rustige ademhaling en lichte bekkenmobilisatie.",
      },
      athlete: {
        label: "Sportief rugherstel na de training",
        description:
          "Ontlast axiale vermoeidheid van de wervelkolom na zware deadlifts, squats, hardlopen of vechtsport.",
      },
      pediatric: {
        label: "Jeugdhouding & symmetrie (vanaf 6 jaar)",
        description:
          "Zeer zachte symmetrische routines onder toezicht van volwassenen tegen schooltas- en schermhouding.",
      },
      posture: {
        label: "Bureauhouding & nekverlichting",
        description:
          "Compenseert urenlang zitten, opent ronde schouders en ondersteunt zachte nektractie met de Glisson-lus.",
      },
    },
    boardReasons: {
      "wide-heavy-duty-board":
        "Versterkt Breed 30 cm deck voor >100 kg (tot 150 kg), Licht of Donker — directe verzending uit Oekraïne: 1–2 weken in Europa ($0 extra), ~2 wkn VS/Canada, 10–18 dagen wereldwijd (+$65 USD / +$90 CAD).",
      "3-piece-travel-board":
        "Volledig 230–245 cm Evminov-bord in 3 demontabele delen (26 cm Standaard of 30 cm Versterkt, Licht / Donker) — 1–2 weken in Europa ($0), ~2 wkn VS/Canada, 10–18 dagen wereldwijd.",
      "standard-pine-board":
        "Compact 2-delig Evminov-bord (26 cm Standaard of 30 cm Versterkt, Licht / Donker) incl. Glisson-lus — 1–2 weken in Europa ($0), ~2 wkn VS/Canada, 1 jaar garantie.",
    },
  },
};

export function buildCalculatorShareText(
  lang: Locale,
  angle: number,
  pullLbs: number,
  unloadingPct: number,
  boardName: string
): string {
  const pullKg = lbsToKg(pullLbs);
  switch (lang) {
    case "es":
      return `Mi plan de ángulo Evminov: inclinación ${angle}° (${pullKg} kg de tracción axial suave, ~${unloadingPct}% de descarga) — tabla recomendada: ${boardName}.`;
    case "fr":
      return `Mon plan d'angle Evminov : inclinaison ${angle}° (${pullKg} kg de traction douce, ~${unloadingPct} % de décharge) — planche recommandée : ${boardName}.`;
    case "uk":
      return `Мій план нахилу Evminov: кут ${angle}° (м'яка тяга ${pullKg} кг, ~${unloadingPct}% розвантаження) — рекомендована дошка: ${boardName}.`;
    case "ru":
      return `Мой план наклона Evminov: угол ${angle}° (мягкая тяга ${pullKg} кг, ~${unloadingPct}% разгрузки) — рекомендуемая доска: ${boardName}.`;
    case "de":
      return `Mein Evminov Winkelplan: ${angle}° Neigung (${pullKg} kg sanfter axialer Zug, ~${unloadingPct} % Entlastung) – empfohlenes Board: ${boardName}.`;
    case "pl":
      return `Mój plan kąta Jewminowa: nachylenie ${angle}° (${pullKg} kg łagodnego ciągu osiowego, ~${unloadingPct}% odciążenia) — rekomendowana deska: ${boardName}.`;
    case "nl":
      return `Mijn Evminov-hoekplan: ${angle}° helling (${pullKg} kg soepele axiale trekkracht, ~${unloadingPct}% ontlasting) — aanbevolen bord: ${boardName}.`;
    case "en":
    default:
      return `My Evminov spine angle plan: ${angle}° incline (${pullLbs} lb smooth axial pull, ~${unloadingPct}% unloading) — recommended board: ${boardName}.`;
  }
}

export function buildCalculatorSvgAria(
  lang: Locale,
  angle: number,
  pullLbs: number
): string {
  const pullKg = lbsToKg(pullLbs);
  switch (lang) {
    case "es":
      return `Tabla Evminov inclinada a ${angle} grados produciendo ${pullLbs} libras (${pullKg} kg) de tracción axial suave`;
    case "fr":
      return `Planche Evminov inclinée à ${angle} degrés produisant ${pullKg} kg (${pullLbs} lb) de traction axiale douce`;
    case "uk":
      return `Профілактор Євмінова під кутом ${angle} градусів забезпечує ${pullKg} кг (${pullLbs} фунтів) плавної осьової тяги`;
    case "ru":
      return `Доска Евминова под углом ${angle} градусов создаёт ${pullKg} кг (${pullLbs} фунтов) плавной осевой тяги`;
    case "de":
      return `Evminov Board im Winkel von ${angle} Grad mit ${pullKg} kg (${pullLbs} lb) sanfter axialer Zugkraft`;
    case "pl":
      return `Deska Evminova nachylona pod kątem ${angle} stopni generująca ${pullKg} kg (${pullLbs} lb) łagodnej siły ciągu osiowego`;
    case "nl":
      return `Evminov Board onder een hoek van ${angle} graden met ${pullKg} kg (${pullLbs} lb) soepele axiale trekkracht`;
    case "en":
    default:
      return `Evminov board tilted at ${angle} degrees producing ${pullLbs} pounds of smooth axial traction`;
  }
}

export function getLocalizedBoardRecReason(slug: string, lang: Locale): string {
  const reasons = CALCULATOR_COPY[lang].boardReasons;
  if (slug === "wide-heavy-duty-board") return reasons["wide-heavy-duty-board"];
  if (slug === "3-piece-travel-board") return reasons["3-piece-travel-board"];
  return reasons["standard-pine-board"];
}

export interface AccessoriesSectionCopy {
  eyebrow: string;
  title: string;
  subtitle: string;
  shippingBanner: string;
  addToOrder: string;
  wizardHeading: string;
  wizardHint: string;
}

export const ACCESSORIES_SECTION_COPY: Record<Locale, AccessoriesSectionCopy> = {
  en: {
    eyebrow: "Official US & Canada Accessories (6 Items)",
    title: "Stands, Mounting Hooks, Carry Cases & Wall Protection Panels",
    subtitle:
      "Complete your 3-Piece (230–245 cm) or 2-Piece Evminov Board setup with authentic factory accessories — engineered for both Standard 26 cm and Reinforced Wide 30 cm decks.",
    shippingBanner:
      "International courier delivery across the United States & Canada takes approximately 2 weeks • Every board includes a 1-Year Warranty.",
    addToOrder: "Add to Order",
    wizardHeading: "Official Accessories & Add-Ons (Optional)",
    wizardHint:
      "Select any accessories to ship together with your board (4-Piece Ladder Stand max 123 cm, Mounting Hooks, Carry Cases, or 2-Piece Wall Protection Panels).",
  },
  es: {
    eyebrow: "Accesorios Oficiales EE. UU. y Canadá (6 Artículos)",
    title: "Soportes, Ganchos, Fundas y Paneles Protectores de Pared",
    subtitle:
      "Completa tu tabla Evminov de 3 piezas (230–245 cm) o 2 piezas con accesorios originales de fábrica — compatibles con ancho Estándar 26 cm y Reforzado 30 cm.",
    shippingBanner:
      "La entrega por mensajería internacional en EE. UU. y Canadá tarda aproximadamente 2 semanas • Garantía de 1 Año.",
    addToOrder: "Añadir al Pedido",
    wizardHeading: "Accesorios Oficiales Opcionales",
    wizardHint:
      "Selecciona los accesorios que deseas incluir (Soporte-Escalera 4 piezas, Ganchos, Fundas o Paneles Protectores de Pared en 2 piezas).",
  },
  fr: {
    eyebrow: "Accessoires Officiels USA & Canada (6 Articles)",
    title: "Support-Échelle, Crochets, Housses & Panneaux de Protection Murale",
    subtitle:
      "Complétez votre planche Evminov 3 pièces (230–245 cm) ou 2 pièces avec nos accessoires d'origine — compatibles Standard 26 cm et Large Renforcé 30 cm.",
    shippingBanner:
      "Livraison par transporteurs internationaux aux États-Unis et au Canada en environ 2 semaines • Garantie 1 An.",
    addToOrder: "Ajouter à la Commande",
    wizardHeading: "Accessoires Officiels Optionnels",
    wizardHint:
      "Sélectionnez vos accessoires (Support-Échelle 4 pièces, Crochets, Housses ou Panneaux Muraux de Protection 2 pièces).",
  },
  de: {
    eyebrow: "Offizielles Zubehör für USA & Kanada (6 Artikel)",
    title: "Leiterständer, Haken, Tragetaschen & Wandschutzplatten",
    subtitle:
      "Ergänzen Sie Ihr 3-teiliges (230–245 cm) oder 2-teiliges Evminov Board mit Original-Zubehör — passend für Standard 26 cm und Verstärkt 30 cm.",
    shippingBanner:
      "Lieferung per internationalem Kurier in die USA & nach Kanada dauert ca. 2 Wochen • 1 Jahr Garantie.",
    addToOrder: "Zur Bestellung hinzufügen",
    wizardHeading: "Offizielles Zubehör (Optional)",
    wizardHint:
      "Wählen Sie gewünschtes Zubehör (4-teiliger Leiterständer, Haken, Tragetaschen oder 2-teilige Wandschutzplatten).",
  },
  uk: {
    eyebrow: IS_UKRAINE
      ? "Офіційні Аксесуари (Україна • 8 Позицій)"
      : IS_EUROPE
      ? "Офіційні Аксесуари (Європа • 6 Позицій)"
      : "Офіційні Аксесуари (США та Канада • 6 Позицій)",
    title: "Стійка-Драбинка, Гачки, Чохли та Захисні Панелі на Стіну",
    subtitle: IS_UKRAINE
      ? "Укомплектуйте цільний (1 частина) або розбірний (2/3 частини) Профілактор Євмінова оригінальними аксесуарами — під стандарт 26 см і посилений 30 см."
      : "Укомплектуйте ваш 3-секційний (230–245 см) або 2-секційний Профілактор Євмінова оригінальними аксесуарами від виробника — для стандартної (26 см) і посиленої (30 см) моделей.",
    shippingBanner: IS_UKRAINE
      ? "Доставка по Україні займає 3–5 робочих днів • Кожна дошка має техпаспорт і гарантію 1 рік."
      : IS_EUROPE
      ? "Пряма доставка кур'єром по Європі займає 1–2 тижні • Офіційна гарантія 1 рік."
      : "Доставка міжнародними перевізниками по США та Канаді займає приблизно 2 тижні • Офіційна гарантія 1 рік.",
    addToOrder: "Додати до Замовлення",
    wizardHeading: "Офіційні аксесуари (опціонально)",
    wizardHint: IS_UKRAINE
      ? "Оберіть потрібні аксесуари: стійка-драбинка (5 000 ₴), гачки (755 ₴), чохли (2 450 ₴), цільна або 2-секційна захисна панель на стіну."
      : "Оберіть потрібні аксесуари: стійка-драбинка (4 частини, макс. 123 см), гачки, чохли або 2-секційна захисна панель на стіну.",
  },
  ru: {
    eyebrow: IS_UKRAINE
      ? "Официальные Аксессуары (Украина • 8 Позиций)"
      : IS_EUROPE
      ? "Официальные Аксессуары (Европа • 6 Позиций)"
      : "Официальные Аксессуары (США и Канада • 6 Позиций)",
    title: "Стойка-Лесенка, Крючки, Чехлы и Защитные Панели на Стену",
    subtitle: IS_UKRAINE
      ? "Дополните цельный (1 часть) или разборный (2/3 части) Профилактор Евминова оригинальными аксессуарами — для стандартной 26 см и усиленной 30 см моделей."
      : "Дополните ваш 3-секционный (230–245 см) или 2-секционный Профилактор Евминова оригинальными аксессуарами от производителя — для стандартной (26 см) и усиленной (30 см) моделей.",
    shippingBanner: IS_UKRAINE
      ? "Доставка по Украине занимает 3–5 рабочих дней • Каждая доска имеет техпаспорт и гарантию 1 год."
      : IS_EUROPE
      ? "Прямая курьерская доставка по Европе занимает 1–2 недели • Официальная гарантия 1 год."
      : "Доставка международными перевозчиками по США и Канаде занимает примерно 2 недели • Официальная гарантия 1 год.",
    addToOrder: "Добавить к Заказу",
    wizardHeading: "Официальные аксессуары (опционально)",
    wizardHint: IS_UKRAINE
      ? "Отметьте нужные аксессуары: стойка-лесенка (5 000 ₴), крючки (755 ₴), чехлы (2 450 ₴), цельная или 2-секционная защитная панель на стену."
      : "Отметьте нужные аксессуары: стойка-лесенка (4 части, макс. 123 см), крючки, чехлы или защитная панель на стену из 2 частей.",
  },
  pl: {
    eyebrow: "Oficjalne akcesoria (6 pozycji)",
    title: "Stojaki drabinkowe, haki montażowe, pokrowce i panele ochronne na ścianę",
    subtitle:
      "Uzupełnij swoją 3-częściową (230–245 cm) lub 2-częściową deskę Evminova o oryginalne akcesoria fabryczne — zaprojektowane dla szerokości Standard 26 cm i Wzmocnionej Szerokiej 30 cm.",
    shippingBanner:
      "Wysyłka bezpośrednio z Ukrainy trwa 1–2 tygodnie w Europie ($0 dopłaty), ~2 tygodnie w USA i Kanadzie oraz 10–18 dni na świecie (+$65 USD / +$90 CAD) • 1 rok gwarancji.",
    addToOrder: "Dodaj do zamówienia",
    wizardHeading: "Oficjalne akcesoria i dodatki (opcjonalnie)",
    wizardHint:
      "Wybierz akcesoria do wysyłki z deską (4-częściowy stojak drabinkowy maks. 123 cm, haki montażowe, pokrowce lub 2-częściowe panele ochronne na ścianę).",
  },
  nl: {
    eyebrow: "Officiële accessoires (6 artikelen)",
    title: "Ladderstandaards, montagehaken, draagtassen & wandbeschermingspanelen",
    subtitle:
      "Maak uw 3-delige (230–245 cm) of 2-delige Evminov Board compleet met originele fabrieksaccessoires — geschikt voor zowel Standaard 26 cm als Versterkt Breed 30 cm.",
    shippingBanner:
      "Directe verzending uit Oekraïne duurt 1–2 weken in Europa ($0 extra), ~2 weken in de VS & Canada en 10–18 dagen wereldwijd (+$65 USD / +$90 CAD) • 1 jaar garantie.",
    addToOrder: "Toevoegen aan bestelling",
    wizardHeading: "Officiële accessoires & uitbreidingen (optioneel)",
    wizardHint:
      "Kies accessoires om mee te sturen met uw board (4-delige ladderstandaard max. 123 cm, montagehaken, draagtassen of 2-delige wandbeschermingspanelen).",
  },
};

export interface OrderWizardCopy {
  pageSubtitle: string;
  shippingDirect: string;
  shippingDirectDesc: string;
  shippingExpress: string;
  shippingExpressDesc: string;
  addFreeStand: string;
  addFreeStandDesc: string;
  hsaCheckbox: string;
  stripeNotice: string;
  successBody: string;
  orderRef: string;
  estimatedHsaLabel: string;
  micError: string;
  validationNameEmail: string;
  submitErrorFallback: string;
  submitErrorCatch: string;
  needFasterHelp: string;
  orEmail: string;
  directShort: string;
  caExpressShort: string;
  usStatesOptgroup: string;
  intlOptgroup: string;
  intlCanada: string;
  intlEu: string;
  intlUk: string;
  intlUkraine: string;
  intlOther: string;
  phonePlaceholder: string;
  finishLabel: string;
  standItemLabel: string;
  klarnaInstallments: string;
  trialWarrantyLine: string;
  trackingLine: string;
  calcPrefillPrefix: string;
  calcGoalWord: string;
  calcAngleWord: string;
}

const BASE_ORDER_WIZARD_COPY: Record<Locale, OrderWizardCopy> = {
  en: {
    pageSubtitle:
      "Zero upfront risk. Reserve your board directly with our Glendale, California team — we confirm stock, exact UPS/FedEx shipping, and send your secure payment invoice or HSA/FSA documentation.",
    shippingDirect: "Direct Workshop Shipping (10–16 business days)",
    shippingDirectDesc:
      "Best value — shipped direct from our master woodworking workshop.",
    shippingExpress: "Glendale, CA US Warehouse Express (1–4 business days)",
    shippingExpressDesc:
      "Fast insured UPS/FedEx dispatch from California to all 50 US states.",
    addFreeStand: "Add Demountable Free-Standing Ladder Stand (+$275)",
    addFreeStandDesc:
      "Zero wall drilling required — ideal for apartments and rentals.",
    hsaCheckbox:
      "Include itemized wellness equipment invoice & LMN guide for HSA/FSA claim",
    stripeNotice:
      `Direct online card checkout via Stripe launches early next year. Submitting this form reserves your selected folding board immediately with zero upfront charge — our operator emails your confirmation & payment instructions from ${SITE_CONFIG.ordersEmail} (or message us on WhatsApp ${SITE_CONFIG.phoneDisplay}).`,
    successBody:
      "We sent a confirmation summary to your email and alerted our Glendale, CA fulfillment team. Expect shipping verification and your payment link within 1 business day.",
    orderRef: "Reference ID",
    estimatedHsaLabel: "Est. Net After ~30% HSA/FSA",
    micError: "Microphone permission denied or unavailable on this browser.",
    validationNameEmail: "Please enter your name and email address.",
    submitErrorFallback: "Unable to submit reservation.",
    submitErrorCatch: "Could not submit order request.",
    needFasterHelp: "Need faster assistance? Message us on",
    orEmail: "or email",
    directShort: "Direct",
    caExpressShort: "CA Express",
    usStatesOptgroup: "United States (All 50 States)",
    intlOptgroup: "International Delivery",
    intlCanada: "Canada (CAD / USD)",
    intlEu: "European Union (EUR)",
    intlUk: "United Kingdom",
    intlUkraine: "Ukraine",
    intlOther: "Other Country (40+ Shipped)",
    phonePlaceholder: "+1 (747) 000-0000",
    finishLabel: "Finish",
    standItemLabel: "Free-Standing Ladder Stand",
    klarnaInstallments: "Est. 4× bi-weekly installments:",
    trialWarrantyLine: "60-Day Home Trial & 1-Year Frame Warranty",
    trackingLine: "Insured UPS / FedEx Tracking",
    calcPrefillPrefix: "Calculator profile:",
    calcGoalWord: "goal",
    calcAngleWord: "starting angle",
  },
  es: {
    pageSubtitle:
      "Sin riesgo inicial. Reserva tu tabla directamente con nuestro equipo en Glendale, California — confirmamos disponibilidad, envío exacto por UPS/FedEx y enviamos tu enlace de pago seguro o factura HSA/FSA.",
    shippingDirect: "Envío Directo de Taller (10–16 días hábiles)",
    shippingDirectDesc:
      "Mejor precio — enviado directamente desde nuestro taller maestro de carpintería.",
    shippingExpress: "Express Almacén Glendale, CA (1–4 días hábiles)",
    shippingExpressDesc:
      "Despacho rápido y asegurado por UPS/FedEx desde California a los 50 estados de EE. UU.",
    addFreeStand: "Añadir Soporte Independiente Sin Taladrar (+$275)",
    addFreeStandDesc:
      "Sin perforar paredes — ideal para apartamentos y alquileres.",
    hsaCheckbox:
      "Incluir factura detallada de equipo de bienestar y guía LMN para reembolso HSA/FSA",
    stripeNotice:
      `El pago directo en línea con tarjeta (Stripe) se activará a principios del próximo año. Enviar este formulario reserva tu tabla plegable al instante sin cargo previo y recibirás confirmación e instrucciones de pago desde ${SITE_CONFIG.ordersEmail} (o vía WhatsApp ${SITE_CONFIG.phoneDisplay}).`,
    successBody:
      "Enviamos un resumen de confirmación a tu correo y notificamos a nuestro equipo de despacho en Glendale, CA. Recibirás la verificación de envío y tu enlace de pago en 1 día hábil.",
    orderRef: "Código de Referencia",
    estimatedHsaLabel: "Neto Est. Tras ~30% HSA/FSA",
    micError: "Permiso de micrófono denegado o no disponible en este navegador.",
    validationNameEmail: "Por favor ingresa tu nombre y correo electrónico.",
    submitErrorFallback: "No se pudo enviar la reserva.",
    submitErrorCatch: "No se pudo procesar la solicitud de pedido.",
    needFasterHelp: "¿Necesitas ayuda más rápida? Escríbenos por",
    orEmail: "o escribe a",
    directShort: "Directo",
    caExpressShort: "Express CA",
    usStatesOptgroup: "Estados Unidos (Los 50 Estados)",
    intlOptgroup: "Entrega Internacional",
    intlCanada: "Canadá (CAD / USD)",
    intlEu: "Unión Europea (EUR)",
    intlUk: "Reino Unido",
    intlUkraine: "Ucrania",
    intlOther: "Otro País (40+ Destinos)",
    phonePlaceholder: "+1 (747) 000-0000",
    finishLabel: "Acabado",
    standItemLabel: "Soporte Escalera Independiente",
    klarnaInstallments: "Est. 4× cuotas quincenales:",
    trialWarrantyLine: "Prueba en Casa de 60 Días y Garantía de 1 Año",
    trackingLine: "Rastreo Asegurado UPS / FedEx",
    calcPrefillPrefix: "Perfil de calculadora:",
    calcGoalWord: "objetivo",
    calcAngleWord: "ángulo inicial",
  },
  fr: {
    pageSubtitle:
      "Aucun risque au départ. Réservez votre planche directement auprès de notre équipe à Glendale (Californie) — nous confirmons le stock, les frais UPS/FedEx exacts et vous envoyons votre lien de paiement sécurisé ou facture HSA/FSA.",
    shippingDirect: "Livraison Directe Atelier (10–16 jours ouvrables)",
    shippingDirectDesc:
      "Meilleur tarif — expédié directement depuis notre atelier d'ébénisterie.",
    shippingExpress: "Express Entrepôt Glendale, CA (1–4 jours ouvrables)",
    shippingExpressDesc:
      "Expédition rapide et assurée UPS/FedEx depuis la Californie vers les 50 États US.",
    addFreeStand: "Ajouter le Support Autoportant Sans Perçage (+275 $)",
    addFreeStandDesc:
      "Aucun trou dans le mur — idéal pour appartements et locations.",
    hsaCheckbox:
      "Inclure une facture détaillée d'équipement de bien-être et le guide LMN (HSA/FSA)",
    stripeNotice:
      `Le paiement direct en ligne par carte (Stripe) sera activé en début d'année prochaine. L'envoi de ce formulaire réserve immédiatement votre planche pliable sans frais initiaux et vous transmet confirmation et instructions de paiement depuis ${SITE_CONFIG.ordersEmail} (ou via WhatsApp ${SITE_CONFIG.phoneDisplay}).`,
    successBody:
      "Nous avons envoyé un récapitulatif de confirmation à votre adresse courriel et averti notre entrepôt de Glendale, CA. Attendez la vérification d'expédition et votre lien de paiement sous 1 jour ouvrable.",
    orderRef: "Référence",
    estimatedHsaLabel: "Net Est. Après ~30 % HSA/FSA",
    micError: "Accès au microphone refusé ou indisponible sur ce navigateur.",
    validationNameEmail: "Veuillez saisir votre nom et votre adresse courriel.",
    submitErrorFallback: "Impossible d'envoyer la réservation.",
    submitErrorCatch: "La demande de commande n'a pas pu être transmise.",
    needFasterHelp: "Besoin d'une aide plus rapide ? Écrivez-nous sur",
    orEmail: "ou écrivez à",
    directShort: "Direct",
    caExpressShort: "Express CA",
    usStatesOptgroup: "États-Unis (50 États)",
    intlOptgroup: "Livraison Internationale",
    intlCanada: "Canada (CAD / USD)",
    intlEu: "Union Européenne (EUR)",
    intlUk: "Royaume-Uni",
    intlUkraine: "Ukraine",
    intlOther: "Autre Pays (40+ Pays Livrés)",
    phonePlaceholder: "+1 (747) 000-0000",
    finishLabel: "Finition",
    standItemLabel: "Support Échelle Autoportant",
    klarnaInstallments: "Est. 4× versements bi-mensuels :",
    trialWarrantyLine: "Essai 60 Jours & Garantie Structurelle 1 An",
    trackingLine: "Suivi Assuré UPS / FedEx",
    calcPrefillPrefix: "Profil calculateur :",
    calcGoalWord: "objectif",
    calcAngleWord: "angle de départ",
  },
  uk: {
    pageSubtitle: IS_UKRAINE
      ? "Без передоплати на сайті. Замовте цільний (від 9 550 ₴) або розбірний Профілактор Євмінова напряму з виробництва в Україні — доставка 3–5 робочих днів, підтримка Telegram, WhatsApp і Viber +380 98 900 92 93."
      : "Без передоплати на сайті. Забронюйте потрібну модель напряму в нашому центрі в Глендейлі, Каліфорнія — ми підтвердимо наявність, тариф UPS/FedEx та надішлемо офіційний інвойс або документи для HSA/FSA.",
    shippingDirect: IS_UKRAINE
      ? "Доставка по Україні (3–5 робочих днів)"
      : "Пряма доставка з виробництва (10–16 робочих днів)",
    shippingDirectDesc: IS_UKRAINE
      ? "Відправка напряму з виробництва по всій Україні."
      : "Найвигідніша ціна напряму з майстерні.",
    shippingExpress: "Експрес зі складу в Glendale, CA (1–4 робочі дні)",
    shippingExpressDesc:
      "Швидка застрахована доставка UPS/FedEx по всіх 50 штатах США.",
    addFreeStand: IS_UKRAINE
      ? "Додати розбірну стійку-драбинку (+5 000 ₴)"
      : "Додати розбірну підлогову стійку (+$275)",
    addFreeStandDesc:
      "Без жодного отвору у стіні — ідеально для орендованого житла.",
    hsaCheckbox:
      "Додати деталізований інвойс та шаблон LMN для HSA/FSA у США",
    stripeNotice: IS_UKRAINE
      ? `Оформлення замовлення резервує ваш Профілактор без жодної передплати. Менеджер підтвердить комплектацію та умови доставки (3–5 робочих днів) з ${SITE_CONFIG.ordersEmail} або через Telegram / WhatsApp / Viber ${SITE_CONFIG.phoneDisplay}.`
      : `Пряма онлайн-оплата карткою через Stripe запрацює на початку року. Відправка цієї форми миттєво бронює вашу розбірну дошку без передоплати — оператор надішле підтвердження та деталі оплати з ${SITE_CONFIG.ordersEmail} (або напишіть у WhatsApp ${SITE_CONFIG.phoneDisplay}).`,
    successBody: IS_UKRAINE
      ? "Ми надіслали деталі на ваш email і передали замовлення менеджеру в Україні. Очікуйте підтвердження та деталі доставки (3–5 робочих днів)."
      : "Ми надіслали деталі на ваш email і сповістили склад у Глендейлі, Каліфорнія. Очікуйте підтвердження доставки та посилання на оплату протягом 1 робочого дня.",
    orderRef: "Номер Заявки",
    estimatedHsaLabel: "Орієнт. після ~30% HSA/FSA",
    micError: "Доступ до мікрофона заборонено або не підтримується цим браузером.",
    validationNameEmail: "Будь ласка, введіть ваше ім'я та електронну пошту.",
    submitErrorFallback: "Не вдалося надіслати бронювання.",
    submitErrorCatch: "Не вдалося оформити заявку на замовлення.",
    needFasterHelp: "Потрібна швидша допомога? Напишіть нам у",
    orEmail: "або пишіть на",
    directShort: "Пряма",
    caExpressShort: "Експрес CA",
    usStatesOptgroup: "Сполучені Штати (Усі 50 Штатів)",
    intlOptgroup: "Міжнародна Доставка",
    intlCanada: "Канада (CAD / USD)",
    intlEu: "Європейський Союз (EUR)",
    intlUk: "Велика Британія",
    intlUkraine: "Україна",
    intlOther: "Інша Країна (40+ Країн)",
    phonePlaceholder: IS_UKRAINE || IS_EUROPE ? "+380 98 900 92 93" : "+1 (747) 000-0000",
    finishLabel: "Покриття",
    standItemLabel: "Розбірна Стійка-Драбинка",
    klarnaInstallments: "Орієнт. 4× платежі раз на 2 тижні:",
    trialWarrantyLine: "60 Днів Домашнього Тесту та 1 Рік Гарантії",
    trackingLine: IS_UKRAINE
      ? "Доставка по Україні за 3–5 робочих днів із трекінгом"
      : "Застрахований Трекінг UPS / FedEx",
    calcPrefillPrefix: "Профіль калькулятора:",
    calcGoalWord: "мета",
    calcAngleWord: "стартовий кут",
  },
  ru: {
    pageSubtitle: IS_UKRAINE
      ? "Без риска и предоплаты на сайте. Закажите цельный (от 9 550 ₴) или разборный Профилактор Евминова напрямую с производства в Украине — доставка 3–5 рабочих дней, Telegram, WhatsApp и Viber +380 98 900 92 93."
      : "Без риска и предоплаты на сайте. Забронируйте модель напрямую через наш центр в Глендейле, Калифорния — мы подтвердим наличие, доставку UPS/FedEx и вышлем официальный счёт или документы для HSA/FSA.",
    shippingDirect: IS_UKRAINE
      ? "Доставка по Украине (3–5 рабочих дней)"
      : "Прямая доставка с производства (10–16 рабочих дней)",
    shippingDirectDesc: IS_UKRAINE
      ? "Отправка напрямую с производства по всей Украине."
      : "Лучшая цена напрямую от производителя.",
    shippingExpress: "Экспресс со склада в Glendale, CA (1–4 рабочих дня)",
    shippingExpressDesc:
      "Быстрая застрахованная доставка UPS/FedEx по всем 50 штатам США.",
    addFreeStand: IS_UKRAINE
      ? "Добавить разборную стойку-лесенку (+5 000 ₴)"
      : "Добавить разборную напольную стойку (+$275)",
    addFreeStandDesc: "Без сверления стен — идеально для съёмных квартир.",
    hsaCheckbox:
      "Включить детализированный инвойс и шаблон LMN для HSA/FSA в США",
    stripeNotice: IS_UKRAINE
      ? `Отправка формы мгновенно бронирует ваш Профилактор без предоплаты. Менеджер свяжется с вами для подтверждения доставки (3–5 рабочих дней) с ${SITE_CONFIG.ordersEmail} или через Telegram / WhatsApp / Viber ${SITE_CONFIG.phoneDisplay}.`
      : `Прямая онлайн-оплата картой через Stripe запустится в начале года. Отправка этой формы мгновенно бронирует вашу разборную доску без предоплаты — оператор отправит подтверждение и реквизиты оплаты с ${SITE_CONFIG.ordersEmail} (или напишите в WhatsApp ${SITE_CONFIG.phoneDisplay}).`,
    successBody: IS_UKRAINE
      ? "Мы отправили детали на ваш email и передали заказ менеджеру в Украине. Ожидайте подтверждение и доставку за 3–5 рабочих дней."
      : "Мы отправили детали на ваш email и уведомили склад в Глендейле, Калифорния. Ожидайте подтверждение доставки и ссылку на оплату в течение 1 рабочего дня.",
    orderRef: "Номер Заявки",
    estimatedHsaLabel: "Ориент. после ~30% HSA/FSA",
    micError: "Доступ к микрофону отклонён или не поддерживается этим браузером.",
    validationNameEmail: "Пожалуйста, укажите ваше имя и адрес электронной почты.",
    submitErrorFallback: "Не удалось отправить бронирование.",
    submitErrorCatch: "Не удалось отправить заявку на заказ.",
    needFasterHelp: "Нужна более быстрая помощь? Напишите нам в",
    orEmail: "или напишите на",
    directShort: "Прямая",
    caExpressShort: "Экспресс CA",
    usStatesOptgroup: "Соединённые Штаты (Все 50 Штатов)",
    intlOptgroup: "Международная Доставка",
    intlCanada: "Канада (CAD / USD)",
    intlEu: "Европейский Союз (EUR)",
    intlUk: "Великобритания",
    intlUkraine: "Украина",
    intlOther: "Другая Страна (40+ Стран)",
    phonePlaceholder: IS_UKRAINE || IS_EUROPE ? "+380 98 900 92 93" : "+1 (747) 000-0000",
    finishLabel: "Покрытие",
    standItemLabel: "Разборная Стойка-Лесенка",
    klarnaInstallments: "Ориент. 4× платежа раз в 2 недели:",
    trialWarrantyLine: "60 Дней Домашнего Теста и 1 Год Гарантии",
    trackingLine: IS_UKRAINE
      ? "Доставка по Украине за 3–5 рабочих дней с трекингом"
      : "Застрахованный Трекинг UPS / FedEx",
    calcPrefillPrefix: "Профиль калькулятора:",
    calcGoalWord: "цель",
    calcAngleWord: "стартовый угол",
  },
  de: {
    pageSubtitle:
      "Kein Risiko im Voraus. Reservieren Sie Ihr Board direkt bei unserem Team in Glendale, Kalifornien – wir bestätigen Lagerbestand, exakten UPS/FedEx-Versand und senden Ihren sicheren Zahlungslink oder Ihre HSA/FSA-Unterlagen.",
    shippingDirect: "Direktversand ab Werkstatt (10–16 Werktage)",
    shippingDirectDesc:
      "Bestes Preis-Leistungs-Verhältnis – direkt aus unserer Meister-Holzwerkstatt.",
    shippingExpress: "Glendale, CA US-Lager Express (1–4 Werktage)",
    shippingExpressDesc:
      "Schneller versicherter UPS/FedEx-Versand ab Kalifornien in alle 50 US-Staaten.",
    addFreeStand: "Zerlegbaren Freistehenden Leiterständer hinzufügen (+$275)",
    addFreeStandDesc:
      "Kein Bohren in der Wand erforderlich – ideal für Mietwohnungen.",
    hsaCheckbox:
      "Detaillierte Rechnung für Wellness-Equipment & LMN-Leitfaden für HSA/FSA-Erstattung beilegen",
    stripeNotice:
      `Die direkte Online-Kartenzahlung über Stripe startet Anfang nächsten Jahres. Mit dem Absenden dieses Formulars reservieren Sie Ihr klappbares Board sofort unverbindlich und erhalten Bestätigung sowie Zahlungsdetails von ${SITE_CONFIG.ordersEmail} (oder per WhatsApp ${SITE_CONFIG.phoneDisplay}).`,
    successBody:
      "Wir haben eine Bestätigungsübersicht an Ihre E-Mail gesendet und unser Versandteam in Glendale, CA informiert. Versandbestätigung und Zahlungslink folgen innerhalb von 1 Werktag.",
    orderRef: "Referenz-ID",
    estimatedHsaLabel: "Gesch. Netto nach ~30 % HSA/FSA",
    micError: "Mikrofonberechtigung verweigert oder in diesem Browser nicht verfügbar.",
    validationNameEmail: "Bitte geben Sie Ihren Namen und Ihre E-Mail-Adresse ein.",
    submitErrorFallback: "Reservierung konnte nicht übermittelt werden.",
    submitErrorCatch: "Bestellanfrage konnte nicht gesendet werden.",
    needFasterHelp: "Brauchen Sie schnellere Hilfe? Schreiben Sie uns auf",
    orEmail: "oder schreiben Sie an",
    directShort: "Direkt",
    caExpressShort: "CA Express",
    usStatesOptgroup: "Vereinigte Staaten (Alle 50 Bundesstaaten)",
    intlOptgroup: "Internationaler Versand",
    intlCanada: "Kanada (CAD / USD)",
    intlEu: "Europäische Union (EUR)",
    intlUk: "Vereinigtes Königreich",
    intlUkraine: "Ukraine",
    intlOther: "Anderes Land (40+ Lieferländer)",
    phonePlaceholder: "+1 (747) 000-0000",
    finishLabel: "Oberfläche",
    standItemLabel: "Freistehender Leiterständer",
    klarnaInstallments: "Gesch. 4× zweiwöchentliche Raten:",
    trialWarrantyLine: "60-Tage-Heimtest & 1 Jahr Rahmengarantie",
    trackingLine: "Versichertes UPS / FedEx Tracking",
    calcPrefillPrefix: "Rechner-Profil:",
    calcGoalWord: "Ziel",
    calcAngleWord: "Startwinkel",
  },
  pl: {
    pageSubtitle:
      "Zero ryzyka z góry. Zarezerwuj deskę bezpośrednio u naszego zespołu — potwierdzimy dostępność, dokładną wysyłkę (1–2 tygodnie w Europie z Ukrainy za $0 dopłaty, ~2 tyg. USA/Kanada, 10–18 dni świat +$65 USD / +$90 CAD) i prześlemy bezpieczny link do płatności lub dokumentację HSA/FSA.",
    shippingDirect: "Bezpośrednia wysyłka z Ukrainy (1–2 tygodnie w Europie $0 / ~2 tyg. USA i Kanada / 10–18 dni świat)",
    shippingDirectDesc:
      "Najlepsza cena — wysyłka bezpośrednio z naszego warsztatu na Ukrainie ($0 dopłaty w Europie, +$65 USD / +$90 CAD pozostałe kierunki światowe).",
    shippingExpress: "Express USA / Kanada (priorytet kurierski)",
    shippingExpressDesc:
      "Przyspieszona, ubezpieczona dostawa kurierska do 50 stanów USA i prowincji Kanady.",
    addFreeStand: `Dodaj 4-częściowy wolnostojący stojak drabinkowy (+${IS_CANADA ? "$395 CAD" : "$275"})`,
    addFreeStandDesc:
      "Bez wiercenia w ścianie — idealny do mieszkań i lokali na wynajem.",
    hsaCheckbox:
      "Dołącz szczegółowy rachunek za sprzęt wellness i przewodnik LMN do refundacji HSA/FSA",
    stripeNotice:
      `Bezpośrednie płatności kartą online przez Stripe startują na początku przyszłego roku. Wysłanie formularza natychmiast rezerwuje wybraną deskę bez opłat wstępnych — operator prześle potwierdzenie i instrukcje płatności z ${SITE_CONFIG.ordersEmail} (lub przez WhatsApp ${SITE_CONFIG.phoneDisplay}).`,
    successBody:
      "Wysłaliśmy podsumowanie potwierdzenia na Twój e-mail i powiadomiliśmy nasz zespół logistyczny. Weryfikację wysyłki oraz link do płatności otrzymasz w ciągu 1 dnia roboczego.",
    orderRef: "Numer referencyjny",
    estimatedHsaLabel: "Szac. netto po ~30% HSA/FSA",
    micError: "Brak zgody na mikrofon lub mikrofon jest niedostępny w tej przeglądarce.",
    validationNameEmail: "Podaj swoje imię i nazwisko oraz adres e-mail.",
    submitErrorFallback: "Nie udało się wysłać rezerwacji.",
    submitErrorCatch: "Nie udało się wysłać zgłoszenia zamówienia.",
    needFasterHelp: "Potrzebujesz szybszej pomocy? Napisz do nas na",
    orEmail: "lub wyślij e-mail na",
    directShort: "Bezpośrednia",
    caExpressShort: "Express",
    usStatesOptgroup: "Stany Zjednoczone (wszystkie 50 stanów)",
    intlOptgroup: "Dostawa międzynarodowa",
    intlCanada: "Kanada (CAD / USD)",
    intlEu: "Unia Europejska (1–2 tyg., $0 dopłaty)",
    intlUk: "Wielka Brytania",
    intlUkraine: "Ukraina",
    intlOther: "Inny kraj (40+ krajów, 10–18 dni)",
    phonePlaceholder: IS_EUROPE || IS_UKRAINE ? "+380 98 900 92 93" : "+1 (747) 000-0000",
    finishLabel: "Wykończenie",
    standItemLabel: "4-częściowy stojak drabinkowy",
    klarnaInstallments: "Szac. 4× raty co 2 tygodnie:",
    trialWarrantyLine: "60-dniowy test domowy i 1 rok gwarancji na ramę",
    trackingLine: "Ubezpieczone śledzenie przesyłki kurierskiej",
    calcPrefillPrefix: "Profil z kalkulatora:",
    calcGoalWord: "cel",
    calcAngleWord: "kąt startowy",
  },
  nl: {
    pageSubtitle:
      "Geen risico vooraf. Reserveer uw board rechtstreeks bij ons team — wij bevestigen de voorraad, de exacte verzending (1–2 weken in Europa uit Oekraïne voor $0 extra, ~2 wkn VS/Canada, 10–18 dagen wereldwijd +$65 USD / +$90 CAD) en sturen uw veilige betaallink of HSA/FSA-documentatie.",
    shippingDirect: "Directe verzending uit Oekraïne (1–2 weken Europa $0 / ~2 wkn VS & Canada / 10–18 dagen wereldwijd)",
    shippingDirectDesc:
      "Beste prijs — rechtstreeks verzonden vanuit onze meesterwerkplaats in Oekraïne ($0 extra in Europa, +$65 USD / +$90 CAD wereldwijd).",
    shippingExpress: "Express VS / Canada (prioritaire koerier)",
    shippingExpressDesc:
      "Versnelde, verzekerde koerierslevering in alle 50 VS-staten en Canadese provincies.",
    addFreeStand: `Voeg 4-delige vrijstaande ladderstandaard toe (+${IS_CANADA ? "$395 CAD" : "$275"})`,
    addFreeStandDesc:
      "Zonder boren in de muur — ideaal voor appartementen en huurwoningen.",
    hsaCheckbox:
      "Gespecificeerde wellness-factuur & LMN-gids voor HSA/FSA-declaratie bijvoegen",
    stripeNotice:
      `Direct online afrekenen met betaalkaart via Stripe start begin volgend jaar. Door dit formulier te verzenden reserveert u uw opvouwbare board direct zonder kosten vooraf — onze medewerker mailt uw bevestiging en betaalinstructies vanaf ${SITE_CONFIG.ordersEmail} (of stuur een bericht via WhatsApp ${SITE_CONFIG.phoneDisplay}).`,
    successBody:
      "We hebben een bevestigingsoverzicht naar uw e-mailadres gestuurd en ons logistieke team ingelicht. U ontvangt binnen 1 werkdag verzendbevestiging en uw betaallink.",
    orderRef: "Referentie-ID",
    estimatedHsaLabel: "Gesch. netto na ~30% HSA/FSA",
    micError: "Microfoontoestemming geweigerd of niet beschikbaar in deze browser.",
    validationNameEmail: "Vul uw naam en e-mailadres in.",
    submitErrorFallback: "Kan reservering niet verzenden.",
    submitErrorCatch: "Kan bestelaanvraag niet verzenden.",
    needFasterHelp: "Sneller hulp nodig? Stuur ons een bericht via",
    orEmail: "of mail naar",
    directShort: "Direct",
    caExpressShort: "Express",
    usStatesOptgroup: "Verenigde Staten (alle 50 staten)",
    intlOptgroup: "Internationale levering",
    intlCanada: "Canada (CAD / USD)",
    intlEu: "Europese Unie (1–2 weken, $0 extra)",
    intlUk: "Verenigd Koninkrijk",
    intlUkraine: "Oekraïne",
    intlOther: "Ander land (40+ landen, 10–18 dagen)",
    phonePlaceholder: IS_EUROPE || IS_UKRAINE ? "+380 98 900 92 93" : "+1 (747) 000-0000",
    finishLabel: "Afwerking",
    standItemLabel: "4-delige vrijstaande ladderstandaard",
    klarnaInstallments: "Gesch. 4× tweewekelijkse termijnen:",
    trialWarrantyLine: "60 dagen thuisproef & 1 jaar framegarantie",
    trackingLine: "Verzekerde koerierstracking",
    calcPrefillPrefix: "Calculatorprofiel:",
    calcGoalWord: "doel",
    calcAngleWord: "starthoek",
  },
};

const EU_ORDER_WIZARD_OVERRIDES: Partial<Record<Locale, Partial<OrderWizardCopy>>> = {
  en: {
    pageSubtitle:
      "Zero upfront risk. Reserve your board directly in EUR with our European logistics team — we confirm stock, insured 1–2 week delivery across the EU (0% EU duty on 2-piece & 3-piece boards), and send your itemized EUR invoice.",
    shippingDirect: "Direct Workshop to Europe (1–2 weeks • €0 surcharge)",
    shippingDirectDesc:
      "Insured road/parcel delivery directly from our workshop to Germany, Poland, Netherlands, Czechia, France, Italy, Spain & EU.",
    addFreeStand: "Add Demountable Free-Standing Ladder Stand (+€100)",
    hsaCheckbox: "Include itemized EU VAT / HS 9506.91 equipment invoice (EUR)",
    stripeNotice: `No upfront payment on submit. Sending this reservation locks your configuration & EUR price immediately — our EU desk emails confirmation and SEPA / card payment instructions from ${SITE_CONFIG.ordersEmail} (or WhatsApp / Telegram ${SITE_CONFIG.phoneDisplay}).`,
    successBody:
      "We sent your order summary by email and alerted our European dispatch desk. Expect courier verification and your EUR payment link within 1 business day.",
    trackingLine: "Insured EU Courier Tracking (1–2 Weeks)",
  },
  es: {
    pageSubtitle:
      "Sin riesgo inicial. Reserva tu tabla en EUR con nuestro equipo europeo — confirmamos stock, envío asegurado de 1–2 semanas en la UE (0% arancel UE) y enviamos tu factura en EUR.",
    shippingDirect: "Envío Directo de Taller a Europa (1–2 semanas • €0 extra)",
    shippingDirectDesc:
      "Entrega asegurada directa de taller a España, Alemania, Francia, Italia, Polonia, Países Bajos y toda la UE.",
    addFreeStand: "Añadir Soporte Escalera Independiente (+€100)",
    hsaCheckbox: "Incluir factura detallada en EUR (código HS 9506.91)",
    stripeNotice: `Sin cargo previo al enviar. Tu reserva fija el precio en EUR al instante — recibirás confirmación e instrucciones SEPA / tarjeta desde ${SITE_CONFIG.ordersEmail} (o WhatsApp ${SITE_CONFIG.phoneDisplay}).`,
    successBody:
      "Enviamos el resumen a tu correo y notificamos a nuestro equipo de envíos en Europa. Recibirás verificación y enlace de pago en EUR en 1 día hábil.",
    trackingLine: "Rastreo Asegurado UE (1–2 Semanas)",
  },
  fr: {
    pageSubtitle:
      "Aucun risque au départ. Réservez votre planche en EUR auprès de notre équipe européenne — nous confirmons le stock, la livraison assurée en UE (1–2 semaines, 0% droits UE) et envoyons votre facture en EUR.",
    shippingDirect: "Livraison Directe Atelier Europe (1–2 semaines • €0)",
    shippingDirectDesc:
      "Expédition assurée directe vers la France, Belgique, Allemagne, Pays-Bas, Espagne, Italie et toute l'UE.",
    addFreeStand: "Ajouter le Support Échelle Autoportant (+€100)",
    hsaCheckbox: "Inclure une facture détaillée en EUR (code HS 9506.91)",
    stripeNotice: `Aucun prélèvement à l'envoi. Ce formulaire bloque immédiatement votre configuration et prix en EUR — confirmation et paiement SEPA / carte depuis ${SITE_CONFIG.ordersEmail} (ou WhatsApp ${SITE_CONFIG.phoneDisplay}).`,
    successBody:
      "Nous avons envoyé le récapitulatif par e-mail à notre équipe logistique Europe. Vous recevrez la confirmation et le lien de paiement en EUR sous 1 jour ouvré.",
    trackingLine: "Suivi Transporteur UE Assuré (1–2 Semaines)",
  },
  de: {
    pageSubtitle:
      "Kein Risiko im Voraus. Reservieren Sie Ihr Board direkt in EUR über unseren EU-Versand — wir bestätigen Bestand, versicherten 1–2-Wochen-Versand in die EU (0 % EU-Zoll auf Faltboards) und senden Ihre EUR-Rechnung.",
    shippingDirect: "Direktversand ab Werkstatt nach Europa (1–2 Wochen • €0)",
    shippingDirectDesc:
      "Versicherter Direktversand nach Deutschland, Österreich, Polen, Niederlande, Frankreich, Italien & EU.",
    addFreeStand: "Zerlegbaren Freistehenden Leiterständer hinzufügen (+€100)",
    hsaCheckbox: "Detaillierte EUR-Rechnung (HS-Code 9506.91) beilegen",
    stripeNotice: `Keine Vorauszahlung beim Absenden. Sie sichern sich Ihren EUR-Preis sofort — unser EU-Team sendet Ihnen Bestätigung sowie SEPA-/Kartenzahlungsdaten von ${SITE_CONFIG.ordersEmail} (oder WhatsApp / Telegram ${SITE_CONFIG.phoneDisplay}).`,
    successBody:
      "Wir haben eine Bestätigung an Ihre E-Mail gesendet und unser EU-Versandteam informiert. Versanddetails und Zahlungslink folgen innerhalb von 1 Werktag.",
    trackingLine: "Versichertes EU-Kurier-Tracking (1–2 Wochen)",
  },
  pl: {
    pageSubtitle:
      "Zero ryzyka z góry. Zarezerwuj deskę w EUR u naszego zespołu europejskiego — potwierdzimy dostępność, ubezpieczoną dostawę 1–2 tygodnie do Polski i całej UE (0% cła UE) oraz wyślemy fakturę EUR.",
    shippingDirect: "Bezpośrednia wysyłka do Europy (1–2 tygodnie • €0 dopłaty)",
    shippingDirectDesc:
      "Ubezpieczona dostawa prosto z warsztatu do Polski, Niemiec, Czech, Słowacji, Holandii i całej UE.",
    addFreeStand: "Dodaj 4-częściowy wolnostojący stojak drabinkowy (+€100)",
    hsaCheckbox: "Dołącz szczegółową fakturę w EUR (HS 9506.91)",
    stripeNotice: `Brak opłaty przy wysłaniu formularza. Rezerwacja od razu blokuje Twoją konfigurację i cenę w EUR — potwierdzenie i płatność SEPA / kartą wyślemy z ${SITE_CONFIG.ordersEmail} (lub WhatsApp / Telegram ${SITE_CONFIG.phoneDisplay}).`,
    successBody:
      "Wysłaliśmy podsumowanie na Twój e-mail i powiadomiliśmy europejski dział wysyłek. Potwierdzenie i link do płatności w EUR otrzymasz w ciągu 1 dnia roboczego.",
    trackingLine: "Ubezpieczone śledzenie UE (1–2 tygodnie)",
  },
  nl: {
    pageSubtitle:
      "Geen risico vooraf. Reserveer uw Evminov-board direct in EUR via ons Europese logistieke team — we bevestigen voorraad, verzekerde 1–2 weken EU-levering (0% EU-invoerrecht) en sturen uw EUR-factuur.",
    shippingDirect: "Directe Werkplaatslevering Europa (1–2 weken • €0)",
    shippingDirectDesc:
      "Verzekerde levering naar Nederland, België, Duitsland, Frankrijk, Polen en de hele EU.",
    addFreeStand: "Voeg vrijstaande 4-delige ladderstandaard toe (+€100)",
    hsaCheckbox: "Gedetailleerde EUR-factuur meesturen (HS 9506.91)",
    stripeNotice: `Geen betaling vooraf bij verzenden. Uw reservering legt direct uw EUR-prijs vast — ons EU-team mailt bevestiging en SEPA / kaartbetaallink vanaf ${SITE_CONFIG.ordersEmail} (of WhatsApp ${SITE_CONFIG.phoneDisplay}).`,
    successBody:
      "We hebben een samenvatting gemaild en ons Europese verzendteam geïnformeerd. U ontvangt binnen 1 werkdag koerierbevestiging en EUR-betaallink.",
    trackingLine: "Verzekerde EU-koerierstracking (1–2 weken)",
  },
  uk: {
    pageSubtitle:
      "Без передоплати на сайті. Забронюйте Профілактор у євро (EUR) з доставкою по Європі за 1–2 тижні (€0 доплата за ЄС-доставку на розбірні моделі) — підтвердимо наявність та надішлемо офіційний інвойс.",
    shippingDirect: "Пряма доставка в Європу (1–2 тижні • €0 доплата)",
    shippingDirectDesc: "Застрахована доставка напряму в Польщу, Німеччину, Чехію, Францію, Іспанію, Нідерланди та весь ЄС.",
    addFreeStand: "Додати розбірну стійку-драбинку (+€100)",
    hsaCheckbox: "Додати деталізований інвойс у євро (HS 9506.91)",
    stripeNotice: `Без передплати на сайті. Заявка одразу фіксує конфігурацію та ціну в EUR — менеджер зв'яжеться з ${SITE_CONFIG.ordersEmail} або через Telegram / WhatsApp / Viber ${SITE_CONFIG.phoneDisplay}.`,
    successBody:
      "Ми надіслали деталі на ваш email і передали замовлення європейському логісту. Очікуйте підтвердження та інвойс у EUR протягом 1 робочого дня.",
    trackingLine: "Застрахована доставка по ЄС (1–2 тижні)",
  },
  ru: {
    pageSubtitle:
      "Без предоплаты на сайте. Забронируйте Профилактор в евро (EUR) с доставкой по Европе за 1–2 недели (€0 доплата за доставку в ЕС) — подтвердим наличие и отправим инвойс в EUR.",
    shippingDirect: "Прямая доставка в Европу (1–2 недели • €0 доплата)",
    shippingDirectDesc: "Застрахованная доставка в Германию, Польшу, Чехию, Францию, Испанию, Нидерланды и весь ЕС.",
    addFreeStand: "Добавить разборную стойку-лесенку (+€100)",
    hsaCheckbox: "Включить детализированный инвойс в EUR (HS 9506.91)",
    stripeNotice: `Без предоплаты на сайте. Заявка сразу фиксирует конфигурацию и цену в EUR — менеджер свяжется с ${SITE_CONFIG.ordersEmail} или через Telegram / WhatsApp / Viber ${SITE_CONFIG.phoneDisplay}.`,
    successBody:
      "Мы отправили детали на ваш email и передали заказ европейскому отделу логистики. Ожидайте подтверждение и счёт в EUR в течение 1 рабочего дня.",
    trackingLine: "Застрахованная доставка по ЕС (1–2 недели)",
  },
};

const UA_ORDER_WIZARD_OVERRIDES: Partial<Record<Locale, Partial<OrderWizardCopy>>> = {
  uk: {
    hsaCheckbox: "Додати товарний чек і паспорт з гарантією виробника (UAH)",
    trackingLine: "Нова Пошта (3–5 робочих днів) або самовивіз Київ / Одеса",
  },
  ru: {
    hsaCheckbox: "Включить товарный чек и паспорт с гарантией производителя (UAH)",
    trackingLine: "Новая Почта (3–5 рабочих дней) или самовывоз Киев / Одесса",
  },
};

const CA_ORDER_WIZARD_OVERRIDES: Partial<Record<Locale, Partial<OrderWizardCopy>>> = {
  en: {
    pageSubtitle:
      "Zero upfront risk. Reserve your board directly in CAD with our North American fulfillment team — we confirm stock, insured UPS/FedEx courier to all 10 provinces & 3 territories, and send your CAD invoice with Extended Health / CRA Line 33099 receipt.",
    shippingExpress: "Canada Express Dispatch (3–6 business days)",
    shippingExpressDesc:
      "Fast insured UPS/FedEx courier delivery across all 10 Canadian provinces & 3 territories.",
    addFreeStand: "Add Demountable Free-Standing Ladder Stand (+$395 CAD)",
    hsaCheckbox:
      "Include itemized CAD wellness equipment receipt for Extended Health / CRA Line 33099",
    stripeNotice: `Direct CAD checkout launches soon. Submitting this form locks your configuration & CAD price immediately with zero upfront charge — our Canadian fulfillment team emails confirmation & payment instructions from ${SITE_CONFIG.ordersEmail} (or message us on WhatsApp ${SITE_CONFIG.phoneDisplay}).`,
    successBody:
      "We sent a confirmation summary to your email and alerted our North American fulfillment desk. Expect shipping verification across Canada and your CAD payment link within 1 business day.",
    estimatedHsaLabel: "Est. Net After ~30% Extended Health / CRA",
    caExpressShort: "Canada Express",
  },
  es: {
    pageSubtitle:
      "Sin riesgo inicial. Reserva tu tabla directamente en CAD para Canadá — confirmamos disponibilidad, envío asegurado UPS/FedEx a las 13 provincias y territorios y recibo en CAD para Extended Health / CRA Línea 33099.",
    shippingExpress: "Envío Express Canadá (3–6 días hábiles)",
    shippingExpressDesc:
      "Entrega asegurada UPS/FedEx en las 10 provincias y 3 territorios de Canadá.",
    addFreeStand: "Añadir Soporte Escalera Independiente (+$395 CAD)",
    hsaCheckbox:
      "Incluir recibo detallado en CAD para Extended Health / CRA Línea 33099",
    stripeNotice: `El pago directo en CAD estará disponible pronto. Enviar este formulario reserva tu configuración al instante sin cargo previo — nuestro equipo en Canadá envía confirmación y enlace desde ${SITE_CONFIG.ordersEmail} (o WhatsApp ${SITE_CONFIG.phoneDisplay}).`,
    successBody:
      "Enviamos el resumen a tu correo y notificamos a nuestro equipo en Norteamérica. Recibirás confirmación de envío en Canadá y enlace de pago en CAD en 1 día hábil.",
    estimatedHsaLabel: "Est. neto tras ~30% Extended Health / CRA",
    caExpressShort: "Express Canadá",
  },
  fr: {
    pageSubtitle:
      "Aucun risque au départ. Réservez votre planche en CAD auprès de notre équipe canadienne — nous confirmons le stock, la livraison assurée UPS/FedEx dans les 13 provinces et territoires, et envoyons votre reçu en CAD pour Assurance Collective / ARC Ligne 33099.",
    shippingExpress: "Expédition Express Canada (3–6 jours ouvrables)",
    shippingExpressDesc:
      "Livraison rapide et assurée UPS/FedEx dans les 10 provinces et 3 territoires du Canada.",
    addFreeStand: "Ajouter le Support-Échelle Autoportant (+395 $ CAD)",
    hsaCheckbox:
      "Inclure un reçu détaillé en CAD pour Assurance Collective / ARC Ligne 33099",
    stripeNotice: `Le paiement direct en CAD arrive bientôt. Ce formulaire bloque immédiatement votre configuration sans prélèvement — notre équipe canadienne envoie la confirmation depuis ${SITE_CONFIG.ordersEmail} (ou WhatsApp ${SITE_CONFIG.phoneDisplay}).`,
    successBody:
      "Nous avons envoyé le récapitulatif par courriel à notre équipe nord-américaine. Vous recevrez la vérification d'expédition au Canada et le lien de paiement en CAD sous 1 jour ouvrable.",
    estimatedHsaLabel: "Est. net après ~30 % Assurance / ARC",
    caExpressShort: "Express Canada",
  },
  de: {
    pageSubtitle:
      "Kein Risiko im Voraus. Reservieren Sie Ihr Board direkt in CAD für Kanada — wir bestätigen Bestand, versicherten UPS/FedEx-Kurier in alle 13 Provinzen und senden Ihre CAD-Quittung für Extended Health / CRA Zeile 33099.",
    shippingExpress: "Kanada Express-Versand (3–6 Werktage)",
    shippingExpressDesc:
      "Schneller versicherter UPS/FedEx-Versand in alle 10 kanadischen Provinzen & 3 Territorien.",
    addFreeStand: "Zerlegbaren Freistehenden Leiterständer hinzufügen (+$395 CAD)",
    hsaCheckbox:
      "Detaillierte CAD-Quittung für Extended Health / CRA Zeile 33099 beifügen",
    stripeNotice: `Direkte CAD-Kartenzahlung folgt in Kürze. Mit dem Absenden reservieren Sie Ihre Konfiguration sofort ohne Vorabzahlung — Bestätigung & Zahlungslink folgen von ${SITE_CONFIG.ordersEmail} (oder WhatsApp ${SITE_CONFIG.phoneDisplay}).`,
    successBody:
      "Wir haben Ihre Zusammenfassung per E-Mail gesendet und unser Nordamerika-Team benachrichtigt. Sie erhalten Versandbestätigung für Kanada und CAD-Zahlungslink innerhalb von 1 Werktag.",
    estimatedHsaLabel: "Gesch. netto nach ~30 % Extended Health / CRA",
    caExpressShort: "Kanada Express",
  },
  pl: {
    pageSubtitle:
      "Zero ryzyka z góry. Zarezerwuj deskę w CAD z dostawą do Kanady — potwierdzimy dostępność, ubezpieczoną wysyłkę UPS/FedEx do wszystkich 13 prowincji i wyślemy rachunek w CAD dla Extended Health / CRA Line 33099.",
    shippingExpress: "Kanada Express (3–6 dni roboczych)",
    shippingExpressDesc:
      "Szybka ubezpieczona dostawa UPS/FedEx do wszystkich 10 prowincji i 3 terytoriów Kanady.",
    addFreeStand: "Dodaj 4-częściowy wolnostojący stojak drabinkowy (+$395 CAD)",
    hsaCheckbox:
      "Dołącz szczegółowy rachunek w CAD dla Extended Health / CRA Line 33099",
    stripeNotice: `Bezpośrednia płatność w CAD wkrótce rusza. Wysłanie formularza od razu rezerwuje Twoją konfigurację bez przedpłaty — potwierdzenie i instrukcje wyślemy z ${SITE_CONFIG.ordersEmail} (lub WhatsApp ${SITE_CONFIG.phoneDisplay}).`,
    successBody:
      "Wysłaliśmy podsumowanie na Twój e-mail i powiadomiliśmy zespół wysyłek w Ameryce Płn. Potwierdzenie wysyłki do Kanady i link w CAD otrzymasz w 1 dzień roboczy.",
    estimatedHsaLabel: "Szac. po ~30% Extended Health / CRA",
    caExpressShort: "Kanada Express",
  },
  nl: {
    pageSubtitle:
      "Geen risico vooraf. Reserveer uw board direct in CAD voor Canada — we bevestigen voorraad, verzekerde UPS/FedEx-levering in alle 13 provincies en sturen uw CAD-factuur voor Extended Health / CRA Line 33099.",
    shippingExpress: "Canada Express (3–6 werkdagen)",
    shippingExpressDesc:
      "Snelle verzekerde UPS/FedEx-koerier naar alle 10 Canadese provincies & 3 territoria.",
    addFreeStand: "Voeg vrijstaande 4-delige ladderstandaard toe (+$395 CAD)",
    hsaCheckbox:
      "Voeg gespecificeerd CAD-bewijs toe voor Extended Health / CRA Line 33099",
    stripeNotice: `Directe CAD-betaling volgt binnenkort. Uw aanvraag legt direct uw configuratie vast zonder vooruitbetaling — bevestiging en betaallink volgen vanaf ${SITE_CONFIG.ordersEmail} (of WhatsApp ${SITE_CONFIG.phoneDisplay}).`,
    successBody:
      "We hebben een samenvatting gemaild en ons Noord-Amerika team geïnformeerd. U ontvangt binnen 1 werkdag verzendbevestiging voor Canada en uw CAD-betaallink.",
    estimatedHsaLabel: "Gesch. netto na ~30% Extended Health / CRA",
    caExpressShort: "Canada Express",
  },
  uk: {
    pageSubtitle:
      "Без ризику та передоплати на сайті. Забронюйте модель у CAD для Канади — ми підтвердимо наявність, застраховану доставку UPS/FedEx по всіх 10 провінціях та 3 територіях і надішлемо інвойс у CAD для Extended Health / CRA Line 33099.",
    shippingExpress: "Канада Експрес (3–6 робочих днів)",
    shippingExpressDesc:
      "Швидка застрахована доставка UPS/FedEx по всіх 10 провінціях і 3 територіях Канади.",
    addFreeStand: "Додати розбірну підлогову стійку (+$395 CAD)",
    hsaCheckbox:
      "Додати деталізований інвойс у CAD для Extended Health / CRA Line 33099",
    stripeNotice: `Пряма онлайн-оплата в CAD невдовзі запрацює. Надсилання форми миттєво бронює вашу конфігурацію без передоплати — менеджер надішле підтвердження та реквізити з ${SITE_CONFIG.ordersEmail} (або напишіть у WhatsApp ${SITE_CONFIG.phoneDisplay}).`,
    successBody:
      "Ми надіслали деталі на ваш email і сповістили північноамериканський відділ відправки. Очікуйте підтвердження доставки по Канаді та посилання на оплату в CAD протягом 1 робочого дня.",
    estimatedHsaLabel: "Орієнт. після ~30% Extended Health / CRA",
    caExpressShort: "Експрес Канада",
  },
  ru: {
    pageSubtitle:
      "Без риска и предоплаты на сайте. Забронируйте модель в CAD для Канады — мы подтвердим наличие, застрахованную доставку UPS/FedEx по всем 10 провинциям и 3 территориям и вышлем инвойс в CAD для Extended Health / CRA Line 33099.",
    shippingExpress: "Канада Экспресс (3–6 рабочих дней)",
    shippingExpressDesc:
      "Быстрая застрахованная доставка UPS/FedEx по всем 10 провинциям и 3 территориям Канады.",
    addFreeStand: "Добавить разборную напольную стойку (+$395 CAD)",
    hsaCheckbox:
      "Включить детализированный инвойс в CAD для Extended Health / CRA Line 33099",
    stripeNotice: `Прямая онлайн-оплата в CAD скоро запустится. Отправка этой формы мгновенно бронирует вашу конфигурацию без предоплаты — менеджер отправит подтверждение и ссылку на оплату с ${SITE_CONFIG.ordersEmail} (или напишите в WhatsApp ${SITE_CONFIG.phoneDisplay}).`,
    successBody:
      "Мы отправили детали на ваш email и уведомили североамериканский отдел отправки. Ожидайте подтверждение доставки по Канаде и ссылку на оплату в CAD в течение 1 рабочего дня.",
    estimatedHsaLabel: "Ориент. после ~30% Extended Health / CRA",
    caExpressShort: "Экспресс Канада",
  },
};

export const ORDER_WIZARD_COPY: Record<Locale, OrderWizardCopy> = (
  Object.keys(BASE_ORDER_WIZARD_COPY) as Locale[]
).reduce((acc, loc) => {
  const base = BASE_ORDER_WIZARD_COPY[loc];
  const regionalPatch = IS_UKRAINE
    ? UA_ORDER_WIZARD_OVERRIDES[loc]
    : IS_EUROPE
      ? EU_ORDER_WIZARD_OVERRIDES[loc]
      : IS_CANADA
        ? CA_ORDER_WIZARD_OVERRIDES[loc]
        : undefined;
  acc[loc] = regionalPatch ? { ...base, ...regionalPatch } : base;
  return acc;
}, {} as Record<Locale, OrderWizardCopy>);

export const EU_PRIVATE_CARRIER_CALLOUT: Record<Locale, { title: string; body: string }> = {
  en: {
    title: "Europe Delivery: Private Carrier Only (Flat-Pack Disassembly Available)",
    body: "Folding 2-piece & 3-piece boards (€225–€250) ship via regular EU couriers. The 1-piece solid board (€195 / €205) ships to Europe only via your private carrier (minibus, van, or car). On request, we wrap only the bare flat wooden plank (fits on vehicle floor or rack) and pack the sliding handle carriage and legs in a small separate box.",
  },
  es: {
    title: "Entrega en Europa: Solo Transportista Privado (Desmontaje Plano Opcional)",
    body: "Las tablas plegables (2 y 3 piezas, €225–€250) van por mensajería UE. La maciza de 1 pieza (€195 / €205) llega a Europa solo por tu transportista privado (furgoneta, microbús o coche). Bajo pedido, envolvemos solo el tablero plano (cabe en suelo o baca) y apartamos carro y patas en una caja pequeña.",
  },
  fr: {
    title: "Livraison Europe : Transporteur Privé Uniquement (Démontage Plat Sur Demande)",
    body: "Les modèles pliables 2 & 3 pièces (€225–€250) passent par colis UE standard. La planche monobloc 1 pièce (€195 / €205) part uniquement par votre transporteur privé (minibus, utilitaire, voiture). Sur demande, nous emballons la planche nue séparément (sol ou galerie) et mettons chariot et pieds dans une petite boîte.",
  },
  de: {
    title: "EU-Lieferung: Nur Privattransport (Platzsparende Zerlegung auf Wunsch)",
    body: "Die 2- & 3-teiligen Modelle (€225–€250) kommen per Standard-EU-Paketdienst. Das einteilige Massiv-Board (€195 / €205) liefern wir in die EU nur über Ihren Privattransport (Kleinbus/Transporter/PKW): Auf Wunsch legen wir Schlitten & Füße in einen kleinen Karton und verpacken separat nur das flache Brett.",
  },
  pl: {
    title: "Dostawa do Europy: Tylko Przewoźnik Prywatny (Opcja Płaskiego Pakowania)",
    body: "Deski składane 2- i 3-częściowe (€225–€250) wysyłamy kurierem po całej UE. Jednoczęściowa lita deska (€195 / €205) trafia do Europy wyłącznie przez prywatnego przewoźnika (bus/auto). Na życzenie odkręcamy wózek i nóżki do małego kartonika, zostawiając płaską owiniętą deskę na podłogę lub półkę busa.",
  },
  nl: {
    title: "EU-Levering: Alleen Privévervoerder (Compacte Demontage Op Verzoek)",
    body: "De 2- & 3-delige borden (€225–€250) reizen per gewone EU-koerier. Het 1-delige massieve board (€195 / €205) gaat naar Europa uitsluitend via uw privévervoerder (bus/auto). Op verzoek verpakken we alleen de vlakke plank apart en stoppen slede & pootjes in een klein doosje.",
  },
  uk: {
    title: "Доставка в Європу: лише приватним перевізником (мінімальний об’єм під запит)",
    body: "Розбірні дошки з 2 та 3 частин (€225–€250) доставляються звичайними перевізниками по ЄС. Цільний Профілактор з 1 частини (€195 / €205) доступний для Європи лише вашим приватним перевізником (бус/маршрутка/авто). На прохання знімаємо каретку й ніжки в окрему маленьку коробку, щоб покласти тільки плоску дошку на підлогу чи полицю.",
  },
  ru: {
    title: "Доставка в Европу: только частным перевозчиком (минимум места по запросу)",
    body: "Разборные доски из 2 и 3 частей (€225–€250) отправляются по ЕС обычными перевозчиками. Цельный Профилактор из 1 части (€195 / €205) доступен в Европу только вашим частным перевозчиком (бус/маршрутка/машина). По желанию снимаем каретку и ножки в маленькую коробочку, чтобы отдельно упаковать только плоскую доску (на пол или верхнюю полку буса).",
  },
};
