import { Locale } from "@/i18n/types";
import { IS_CANADA, IS_EUROPE, IS_UKRAINE } from "@/lib/region-config";

export interface HeroSlideText {
  badge: string;
  caption: string;
  alt: string;
}

export interface HeroGalleryCopy {
  prevAria: string;
  nextAria: string;
  tablistAria: string;
  viewPrefix: string;
  slides: [
    HeroSlideText,
    HeroSlideText,
    HeroSlideText,
    HeroSlideText,
    HeroSlideText,
    HeroSlideText,
  ];
}

const BASE_HERO_GALLERY_COPY: Record<Locale, HeroGalleryCopy> = {
  en: {
    prevAria: "Previous product photo",
    nextAria: "Next product photo",
    tablistAria: "Evminov Board Showcase Photos",
    viewPrefix: "View",
    slides: [
      {
        badge: "3-Piece (230–245 cm)",
        caption: "Full-length 3-section Evminov Board with steel couplers & sliding carriage",
        alt: "3-piece Evminov Spine Decompression Board mounted on 4-piece ladder stand",
      },
      {
        badge: "Compact < 120 cm Transit",
        caption: "3 demountable Carpathian pine sections, steel couplers & handle carriage",
        alt: "Disassembled 3-piece Carpathian pine Evminov board sections and sliding carriage",
      },
      {
        badge: "15° Controlled Traction",
        caption: "Gentle axial spine unloading with zero upside-down head rush",
        alt: "Classic Evminov Spine Decompression Board in controlled inclined traction",
      },
      {
        badge: "Light & Dark Pine Finishes",
        caption: "Handcrafted resonant Carpathian pine in Light Natural Pine or Dark Walnut Pine",
        alt: "Light Natural Pine and Dark Walnut Pine Evminov Boards side by side",
      },
      {
        badge: "2-Piece \"Spine Toothbrush\"",
        caption: "Compact 2-section model with built-in freestanding floor T-stand",
        alt: "Compact 2-piece Spine Toothbrush Evminov model on freestanding T-stand",
      },
      {
        badge: "Included Free ($49 Value)",
        caption: "Soft padded Glisson Cervical Loop, manual & serialized factory passport",
        alt: "Official cotton-padded Glisson Loop cervical traction harness and passport",
      },
    ],
  },
  es: {
    prevAria: "Foto anterior del producto",
    nextAria: "Siguiente foto del producto",
    tablistAria: "Galería de la Tabla Evminov",
    viewPrefix: "Ver",
    slides: [
      {
        badge: "3 Piezas (230–245 cm)",
        caption: "Tabla Evminov completa de 3 secciones con uniones de acero y carro deslizante",
        alt: "Tabla Evminov de 3 piezas instalada en soporte-escalera de 4 piezas",
      },
      {
        badge: "Envío Compacto < 120 cm",
        caption: "3 secciones desmontables de pino de los Cárpatos y carro deslizante",
        alt: "3 secciones desmontables de la tabla Evminov de pino y carro deslizante",
      },
      {
        badge: "Tracción Controlada 15°",
        caption: "Descarga axial suave de la columna sin congestión cefálica",
        alt: "Tabla clásica Evminov en tracción inclinada controlada",
      },
      {
        badge: "Pino Claro y Nogal Oscuro",
        caption: "Pino resonante de los Cárpatos en Pino Natural Claro o Pino Nogal Oscuro",
        alt: "Tablas Evminov en Pino Natural Claro y Nogal Oscuro",
      },
      {
        badge: "«Cepillo Espinal» 2 Piezas",
        caption: "Modelo compacto de 2 secciones con soporte propio de suelo en T",
        alt: "Modelo compacto Cepillo Espinal Evminov de 2 piezas con soporte propio",
      },
      {
        badge: "Gratis ($49 de Valor)",
        caption: "Lazo Cervical de Glisson acolchado, manual y pasaporte oficial de fábrica",
        alt: "Arnés cervical Lazo de Glisson acolchado y pasaporte oficial incluidos gratis",
      },
    ],
  },
  fr: {
    prevAria: "Photo précédente",
    nextAria: "Photo suivante",
    tablistAria: "Photos de présentation de la Planche Evminov",
    viewPrefix: "Voir",
    slides: [
      {
        badge: "3 Pièces (230–245 cm)",
        caption: "Planche Evminov complète 3 sections avec raccords acier et chariot coulissant",
        alt: "Planche Evminov 3 pièces installée sur le support-échelle 4 pièces",
      },
      {
        badge: "Format Compact < 120 cm",
        caption: "3 sections démontables en pin des Carpates et chariot coulissant",
        alt: "3 sections démontées de la planche Evminov en pin et chariot",
      },
      {
        badge: "Traction Contrôlée 15°",
        caption: "Décharge vertébrale douce sans afflux sanguin vers la tête",
        alt: "Planche classique Evminov en traction inclinée contrôlée",
      },
      {
        badge: "Pin Clair & Noyer Foncé",
        caption: "Pin résonant des Carpates en finition Pin Naturel Clair ou Noyer Foncé",
        alt: "Planches Evminov en Pin Naturel Clair et Pin Noyer Foncé",
      },
      {
        badge: "Modèle 2 Pièces Compact",
        caption: "«Brosse Vertébrale» 2 sections avec pied de sol en T intégré",
        alt: "Planche compacte 2 pièces Brosse Vertébrale sur son pied en T",
      },
      {
        badge: "Offerte (Valeur 49 $)",
        caption: "Boucle de Glisson matelassée, guide et passeport officiel numéroté",
        alt: "Harnais cervical Boucle de Glisson et passeport officiel inclus gratuitement",
      },
    ],
  },
  uk: {
    prevAria: "Попереднє фото",
    nextAria: "Наступне фото",
    tablistAria: "Галерея Профілактора Євмінова",
    viewPrefix: "Переглянути",
    slides: [
      {
        badge: "3 частини (230–245 см)",
        caption: "Повнорозмірний 3-секційний Профілактор Євмінова зі сталевими стиками та кареткою",
        alt: "3-секційний Профілактор Євмінова на розбірній стійці-драбинці",
      },
      {
        badge: "Компактно < 120 см",
        caption: "3 розбірні секції з карпатської сосни, сталеві пластини та каретка",
        alt: "Розібраний 3-секційний Профілактор Євмінова з карпатської сосни",
      },
      {
        badge: "Кероване витягування 15°",
        caption: "М’яке осьове розвантаження хребта на класичній панелі без припливу крові до голови",
        alt: "Класичний Профілактор Євмінова під контрольованим нахилом",
      },
      {
        badge: "Світла та Темна Сосна",
        caption: "Обидва фініші — резонансна карпатська сосна: Світла Натуральна або Темний Горіх",
        alt: "Світлий і Темний класичний Профілактор Євмінова поруч",
      },
      {
        badge: "«Зубна щітка» з 2-х частин",
        caption: "Компактна модель із 2-х частин на власній складній підлоговій Т-опорі",
        alt: "Компактний Профілактор «Зубна щітка для хребта» на власній підлоговій опорі",
      },
      {
        badge: "У подарунок ($49)",
        caption: "М’яка Петля Гліссона, методичка та офіційний техпаспорт із серійним номером",
        alt: "Оригінальна Петля Гліссона, паспорт і методичка в комплекті",
      },
    ],
  },
  ru: {
    prevAria: "Предыдущее фото",
    nextAria: "Следующее фото",
    tablistAria: "Галерея Профилактора Евминова",
    viewPrefix: "Посмотреть",
    slides: [
      {
        badge: "3 части (230–245 см)",
        caption: "Полноразмерный 3-секционный Профилактор Евминова со стальными стыками и кареткой",
        alt: "3-секционный Профилактор Евминова на разборной стойке-лесенке",
      },
      {
        badge: "Компактно < 120 см",
        caption: "3 разборные секции из карпатской сосны, стальные пластины и каретка",
        alt: "Разобранный 3-секционный Профилактор Евминова из карпатской сосны",
      },
      {
        badge: "Контролируемая Тяга 15°",
        caption: "Мягкая осевая разгрузка позвоночника на классической доске без прилива крови к голове",
        alt: "Классический Профилактор Евминова под контролируемым наклоном",
      },
      {
        badge: "Светлая и Тёмная Сосна",
        caption: "Оба цвета — резонансная карпатская сосна: Светлая Натуральная или Тёмный Орех",
        alt: "Светлый и Тёмный классический Профилактор Евминова рядом",
      },
      {
        badge: "«Зубная щётка» из 2-х частей",
        caption: "Компактная модель из 2-х частей на собственной складной напольной Т-опоре",
        alt: "Компактный Профилактор «Зубная щётка для позвоночника» на собственной опоре",
      },
      {
        badge: "В Подарок ($49)",
        caption: "Мягкая Петля Глиссона, методичка и официальный техпаспорт с серийным номером",
        alt: "Оригинальная мягкая Петля Глиссона и паспорт в комплекте",
      },
    ],
  },
  de: {
    prevAria: "Vorheriges Produktfoto",
    nextAria: "Nächstes Produktfoto",
    tablistAria: "Evminov Board Produktfotos",
    viewPrefix: "Ansicht",
    slides: [
      {
        badge: "3-teilig (230–245 cm)",
        caption: "Volllängen-Evminov Board aus 3 Modulen mit Stahlverbindern & Gleitschlitten",
        alt: "3-teiliges Evminov Wirbelsäulen-Board am 4-teiligen Leiterständer",
      },
      {
        badge: "Packmaß < 120 cm",
        caption: "3 zerlegbare Karpaten-Kiefer-Segmente, Stahlverbinder & Schlitten",
        alt: "Zerlegtes 3-teiliges Evminov Board aus Karpaten-Kiefer mit Gleitschlitten",
      },
      {
        badge: "15° Kontrollierte Traktion",
        caption: "Sanfte axiale Wirbelsäulen-Entlastung ganz ohne Kopfüber-Blutstau",
        alt: "Klassisches Evminov Board bei kontrollierter geneigter Traktion",
      },
      {
        badge: "Helle & Dunkle Kiefer",
        caption: "Resonante Karpaten-Kiefer in Helle Naturkiefer oder Dunkler Nussbaum",
        alt: "Evminov Boards in Heller Naturkiefer und Dunklem Nussbaum nebeneinander",
      },
      {
        badge: "2-teilige Kompakt-Variante",
        caption: "„Wirbelsäulen-Zahnbürste“ (2 Teile) mit eigenem Boden-T-Ständer",
        alt: "Kompaktes 2-teiliges Evminov Board mit integriertem Bodenständer",
      },
      {
        badge: "Gratis enthalten ($49 Wert)",
        caption: "Weich gepolsterte Glisson-Schlaufe, Handbuch & nummerierter Werkspass",
        alt: "Offizielle Glisson-Schlinge und Werkspass kostenlos im Lieferumfang",
      },
    ],
  },
  pl: {
    prevAria: "Poprzednie zdjęcie produktu",
    nextAria: "Następne zdjęcie produktu",
    tablistAria: "Zdjęcia Deski Jewminowa",
    viewPrefix: "Widok",
    slides: [
      {
        badge: "3 części (230–245 cm)",
        caption: "Pełnowymiarowa 3-częściowa deska Evminova ze stalowymi złączami i wózkiem",
        alt: "3-częściowa deska Evminova na 4-częściowym stojaku drabinkowym",
      },
      {
        badge: "Paczka < 120 cm",
        caption: "3 rozkładane sekcje z sosny karpackiej, stalowe łączniki i wózek",
        alt: "Rozłożona 3-częściowa deska Evminova z sosny karpackiej",
      },
      {
        badge: "Kontrolowana Trakcja 15°",
        caption: "Łagodne osiowe odciążenie kręgosłupa bez wiszenia głową w dół",
        alt: "Klasyczna deska Evminova podczas kontrolowanego odciążenia pod kątem",
      },
      {
        badge: "Jasna i Ciemna Sosna",
        caption: "Rezonująca sosna karpacka w kolorze Jasnej Sosny lub Ciemnego Orzecha",
        alt: "Deski Evminova w kolorze Jasnej Sosny i Ciemnego Orzecha obok siebie",
      },
      {
        badge: "Kompakt 2-częściowy",
        caption: "„Szczoteczka do kręgosłupa” (2 części) z własną składaną podporą podłogową",
        alt: "Kompaktowa 2-częściowa deska Evminova z własną podporą T",
      },
      {
        badge: "Gratis w Zestawie (wartość $49)",
        caption: "Miękka pętla Glissona, instrukcja i numerowany paszport fabryczny",
        alt: "Oryginalna pętla Glissona i paszport fabryczny w zestawie gratis",
      },
    ],
  },
  nl: {
    prevAria: "Vorige productfoto",
    nextAria: "Volgende productfoto",
    tablistAria: "Evminov-bord Productfoto's",
    viewPrefix: "Weergave",
    slides: [
      {
        badge: "3-delig (230–245 cm)",
        caption: "Volledig 3-delig Evminov Board met stalen koppelingen en glijslede",
        alt: "3-delig Evminov Board gemonteerd op 4-delige ladderstandaard",
      },
      {
        badge: "Compact Pakket < 120 cm",
        caption: "3 demontabele delen van Karpatisch grenen met koppelingen en slede",
        alt: "Gedemonteerd 3-delig Evminov Board van Karpatisch grenen",
      },
      {
        badge: "15° Gecontroleerde Tractie",
        caption: "Zachte axiale rugontlasting met het hoofd omhoog — zonder bloedstuwing",
        alt: "Klassiek Evminov Board in gecontroleerde hellende tractie",
      },
      {
        badge: "Licht & Donker Grenen",
        caption: "Veerkrachtig Karpatisch grenen in Licht Natuurlijk Grenen of Donker Walnoot",
        alt: "Evminov Boards in Licht Grenen en Donker Walnoot naast elkaar",
      },
      {
        badge: "Compact 2-delig Model",
        caption: "„Ruggengraat-tandenborstel” (2 delen) met eigen T-vormige vloerstandaard",
        alt: "Compact 2-delig Evminov Board op geïntegreerde vloerstandaard",
      },
      {
        badge: "Gratis Meegeleverd ($49 Waarde)",
        caption: "Zacht gevoerde Glisson-neklus, handleiding & genummerd fabriekspaspoort",
        alt: "Officiële Glisson-neklus en fabriekspaspoort gratis inbegrepen",
      },
    ],
  },
};

export interface PathwayCardCopy {
  title: string;
  subtitle: string;
  tag: string;
}

const BASE_PATHWAYS_ITEMS: Record<Locale, PathwayCardCopy[]> = {
  en: [
    { title: "Why Not Inversion?", subtitle: "Zero upside-down head rush", tag: "Safety Compare" },
    { title: "L4–S1 Disc Comfort", subtitle: "Low-angle 12°–20° unloading", tag: "Lumbar Focus" },
    { title: "Sciatica & Nerve Ease", subtitle: "Gentle lumbar decompression", tag: "Sciatic Mobility" },
    { title: "Kids & Family Posture", subtitle: "Ages 4–85+ Spine Toothbrush", tag: "Kids & Teens" },
    { title: "Cervical Neck Traction", subtitle: "Free Glisson Loop at 8°–12°", tag: "Neck & C1–C7" },
    { title: "Athletic Recovery", subtitle: "Post-deadlift & squat relief", tag: "Heavy Lifters" },
    { title: "Desk Worker Posture", subtitle: "Reverses 8h sitting slump", tag: "WFH & Nurses" },
    { title: "16\" Wall & Renter Setup", subtitle: "Single stud or no-drill stand", tag: "Installation" },
  ],
  es: [
    { title: "¿Por Qué No Inversión?", subtitle: "Cero congestión cefálica", tag: "Seguridad" },
    { title: "Confort Discal L4–S1", subtitle: "Descarga suave a 12°–20°", tag: "Enfoque Lumbar" },
    { title: "Alivio de Ciática", subtitle: "Descompresión lumbar suave", tag: "Movilidad Ciática" },
    { title: "Postura Infantil y Familiar", subtitle: "Edades 4–85+ Higiene Espinal", tag: "Niños y Familia" },
    { title: "Tracción Cervical", subtitle: "Lazo de Glisson gratis a 8°–12°", tag: "Cuello C1–C7" },
    { title: "Recuperación Atlética", subtitle: "Alivio post-peso muerto y squat", tag: "Atletas" },
    { title: "Postura de Escritorio", subtitle: "Revierte 8h sentado", tag: "Oficina y Salud" },
    { title: "Montaje 16\" o Sin Taladro", subtitle: "1 viga o soporte independiente", tag: "Instalación" },
  ],
  fr: [
    { title: "Pourquoi Pas l'Inversion ?", subtitle: "Zéro afflux sanguin tête", tag: "Sécurité" },
    { title: "Confort Discal L4–S1", subtitle: "Décharge douce 12°–20°", tag: "Focus Lombaire" },
    { title: "Confort Sciatique", subtitle: "Décompression lombaire douce", tag: "Mobilité" },
    { title: "Posture Enfants & Famille", subtitle: "4–85+ ans Hygiène Vertébrale", tag: "Famille" },
    { title: "Traction Cervicale", subtitle: "Boucle Glisson offerte 8°–12°", tag: "Nuque C1–C7" },
    { title: "Récupération Sportive", subtitle: "Post-squat & soulevé de terre", tag: "Athlètes" },
    { title: "Posture Télétravail", subtitle: "Inverse 8h en position assise", tag: "Bureau & Soins" },
    { title: "Fixation 16\" ou Sans Perçage", subtitle: "1 montant ou support libre", tag: "Installation" },
  ],
  uk: [
    { title: "Чому не інверсія?", subtitle: "Без припливу крові до голови", tag: "Порівняння" },
    { title: "Комфорт Дисків L4–S1", subtitle: "М'яке розвантаження 12°–20°", tag: "Поперек" },
    { title: "Ішіас та Нерв", subtitle: "Делікатна декомпресія", tag: "Мобільність" },
    { title: "Діти та Сімейна Постава", subtitle: "Вік 4–85+ «Зубна щітка»", tag: "Діти та Родина" },
    { title: "Витяжка Шиї", subtitle: "Петля Гліссона безкоштовно", tag: "Шия C1–C7" },
    { title: "Спортивне Відновлення", subtitle: "Після тяги та присідань", tag: "Атлети" },
    { title: "Офісна Постава", subtitle: "Знімає 8 год сидіння", tag: "Офіс та Медики" },
    { title: "Монтаж 16\" або Стійка", subtitle: "1 стійка або без свердління", tag: "Встановлення" },
  ],
  ru: [
    { title: "Почему не инверсия?", subtitle: "Без прилива крови к голове", tag: "Сравнение" },
    { title: "Комфорт Дисков L4–S1", subtitle: "Мягкая разгрузка 12°–20°", tag: "Поясница" },
    { title: "Ишиас и Нерв", subtitle: "Деликатная декомпрессия", tag: "Подвижность" },
    { title: "Дети и Семейная Осанка", subtitle: "Возраст 4–85+ «Зубная щётка»", tag: "Дети и Семья" },
    { title: "Вытяжка Шеи", subtitle: "Петля Глиссона бесплатно", tag: "Шея C1–C7" },
    { title: "Спортивное Восстановление", subtitle: "После тяги и приседаний", tag: "Атлеты" },
    { title: "Офисная Осанка", subtitle: "Снимает 8 ч сидения", tag: "Офис и Медики" },
    { title: "Монтаж 16\" или Стойка", subtitle: "1 стойка или без сверления", tag: "Установка" },
  ],
  de: [
    { title: "Warum keine Inversion?", subtitle: "Kein Kopfüber-Blutstau", tag: "Sicherheitsvergleich" },
    { title: "L4–S1 Bandscheiben-Komfort", subtitle: "Sanfte 12°–20° Entlastung", tag: "Lendenwirbel" },
    { title: "Ischias & Nervenentlastung", subtitle: "Sanfte Lenden-Dekompression", tag: "Ischias-Mobilität" },
    { title: "Kinder- & Familienhaltung", subtitle: "4–85+ Jahre Rücken-Zahnbürste", tag: "Kinder & Familie" },
    { title: "Halswirbel-Traktion", subtitle: "Gratis Glisson-Schlaufe 8°–12°", tag: "Nacken C1–C7" },
    { title: "Sportregeneration", subtitle: "Nach Kreuzheben & Kniebeugen", tag: "Kraftsportler" },
    { title: "Büro- & Homeoffice-Haltung", subtitle: "Gleicht 8 Std. Sitzen aus", tag: "Büro & Pflege" },
    { title: "16\"-Wand oder Ständer", subtitle: "1 Holzständer oder bohrfrei", tag: "Montage" },
  ],
  pl: [
    { title: "Dlaczego nie inwersja?", subtitle: "Zero napływu krwi do głowy", tag: "Bezpieczeństwo" },
    { title: "Komfort Krążków L4–S1", subtitle: "Łagodne odciążenie 12°–20°", tag: "Odcinek Lędźwiowy" },
    { title: "Rwa Kulszowa i Nerw", subtitle: "Delikatna dekompresja lędźwi", tag: "Mobilność" },
    { title: "Postawa Dzieci i Rodziny", subtitle: "4–85+ lat Szczoteczka Kręgosłupa", tag: "Dzieci i Rodzina" },
    { title: "Trakcja Szyjna", subtitle: "Gratis pętla Glissona 8°–12°", tag: "Szyja C1–C7" },
    { title: "Regeneracja Sportowa", subtitle: "Po martwym ciągu i przysiadach", tag: "Siłownia" },
    { title: "Postawa przy Biurku", subtitle: "Odwraca 8 godz. siedzenia", tag: "Biuro i Opieka" },
    { title: "Montaż 16\" lub Stojak", subtitle: "1 belka lub bez wiercenia", tag: "Montaż" },
  ],
  nl: [
    { title: "Waarom Geen Inversie?", subtitle: "Geen bloedstuwing naar hoofd", tag: "Veiligheid" },
    { title: "L4–S1 Schijfcomfort", subtitle: "Milde 12°–20° ontlasting", tag: "Onderrug" },
    { title: "Ischias & Zenuwruimte", subtitle: "Zachte lumbale decompressie", tag: "Mobiliteit" },
    { title: "Gezin & Jeugdhouding", subtitle: "4–85+ jaar Rug-Tandenborstel", tag: "Gezin & Jeugd" },
    { title: "Cervicale Nektractie", subtitle: "Gratis Glisson-neklus 8°–12°", tag: "Nek C1–C7" },
    { title: "Sportherstel", subtitle: "Na deadlifts & squats", tag: "Krachtsporters" },
    { title: "Bureau- & Thuiswerkhouding", subtitle: "Compenseert 8 uur zitten", tag: "Kantoor & Zorg" },
    { title: "Wandmontage of Standaard", subtitle: "16\" stijl of boorvrije voet", tag: "Installatie" },
  ],
};

export interface InversionVisualCopy {
  evminovBadge: string;
  evminovSub: string;
  evminovRecommended: string;
  evminovAria: string;
  evminovHeadUp: string;
  evminovSvgTitle: string;
  evminovSvgSub: string;
  evminovModes: Array<{
    angle: number;
    label: string;
    tractionPct: string;
    desc: string;
  }>;
  evminovMetrics: Array<{ label: string; value: string }>;
  evminovPoints: Array<{ bold: string; text: string }>;
  invBadge: string;
  invSub: string;
  invWarningTag: string;
  invAria: string;
  invSvgTitle: string;
  invSvgSub: string;
  invMetrics: Array<{ label: string; value: string }>;
  invPoints: Array<{ bold: string; text: string }>;
  ctaEyebrow: string;
  ctaTitle: string;
  ctaSubtitle: string;
  ctaTrustPills: string[];
  ctaPrimary: string;
  ctaSecondary: string;
  ctaCompareLink: string;
}

const BASE_INVERSION_VISUAL_COPY: Record<Locale, InversionVisualCopy> = {
  en: {
    evminovBadge: "Evminov Method (8°–35° Upright)",
    evminovSub: "Active + Relaxed",
    evminovRecommended: "Recommended Choice",
    evminovAria: "Interactive 3D Evminov inclined board keeping head above heart for calm spinal unloading",
    evminovHeadUp: "HEAD ABOVE HEART",
    evminovSvgTitle: "Controlled Flex-Pine Incline",
    evminovSvgSub: "Normal blood flow • Zero ankle clamping • Deep core activation",
    evminovModes: [
      { angle: 12, label: "12° Gentle", tractionPct: "21% traction", desc: "Calm lumbar & sciatic unloading" },
      { angle: 18, label: "18° Daily", tractionPct: "31% traction", desc: "Optimal disc hydration + deep core" },
      { angle: 28, label: "28° Athletic", tractionPct: "47% traction", desc: "Post-lifting spine reset & mobility" },
    ],
    evminovMetrics: [
      { label: "Head Pressure", value: "Normal (0 spike)" },
      { label: "Core Muscles", value: "Active Stabilizers" },
      { label: "Home Footprint", value: "2.4\" Flat Fold" },
    ],
    evminovPoints: [
      { bold: "Head stays above heart:", text: "zero cranial blood rush, dizziness, or ocular pressure spikes." },
      { bold: "Full spine support:", text: "resonant Carpathian wood cushions every vertebra while deep stabilizers train." },
      { bold: "All-ages safe (4 to 85+):", text: "2-Piece & 3-Piece folding models store neatly in any bedroom or office." },
    ],
    invBadge: "Traditional Inversion Tables (60°–90°)",
    invSub: "Passive Hang Only",
    invWarningTag: "High Pressure Risk",
    invAria: "Traditional 90 degree upside down inversion table showing cranial blood rush and ankle clamping stress",
    invSvgTitle: "60°–90° Upside-Down Hang",
    invSvgSub: "Blood rushes to head/eyes • Clamped ankles • Bulky 16 sq ft frame",
    invMetrics: [
      { label: "Head Pressure", value: "High Spike" },
      { label: "Core Muscles", value: "0% (Passive)" },
      { label: "Home Footprint", value: "16 sq ft Steel" },
    ],
    invPoints: [
      { bold: "Upside-down pressure:", text: "hanging inverted raises blood pressure in the head, sinuses, and eyes." },
      { bold: "Ankle & knee strain:", text: "clamps full body weight onto ankles and knees with zero core strengthening." },
      { bold: "Passive rebound:", text: "without stabilizer activation, gravity re-compresses discs minutes after standing up." },
    ],
    ctaEyebrow: "Switch to Calm, Head-Up Decompression",
    ctaTitle: "Experience 15 minutes a day without hanging upside down",
    ctaSubtitle: "Choose our 3-Piece Evminov Board (230–245 cm) or compact 2-Piece Board in Standard 26 cm or Reinforced Wide 30 cm, Light or Dark finish.",
    ctaTrustPills: [IS_CANADA ? "From $620 CAD" : "From $455 USD", "60-Day Home Trial", IS_CANADA ? "Extended Health / CRA" : "HSA/FSA Eligible (with LMN)", "1-Yr Warranty"],
    ctaPrimary: "Configure Your Evminov Board",
    ctaSecondary: "Calculate Your Safe Angle",
    ctaCompareLink: "Read full clinical comparison",
  },
  es: {
    evminovBadge: "Método Evminov (8°–35° Cabeza Arriba)",
    evminovSub: "Activo + Relajado",
    evminovRecommended: "Opción Recomendada",
    evminovAria: "Tabla inclinada 3D Evminov que mantiene la cabeza elevada para descarga espinal calma",
    evminovHeadUp: "CABEZA SOBRE CORAZÓN",
    evminovSvgTitle: "Inclinación Controlada en Madera",
    evminovSvgSub: "Flujo sanguíneo normal • Sin pinzas de tobillo • Core profundo",
    evminovModes: [
      { angle: 12, label: "12° Suave", tractionPct: "21% tracción", desc: "Alivio lumbar y ciático suave" },
      { angle: 18, label: "18° Diario", tractionPct: "31% tracción", desc: "Hidratación discal + core profundo" },
      { angle: 28, label: "28° Atlético", tractionPct: "47% tracción", desc: "Recuperación post-entrenamiento" },
    ],
    evminovMetrics: [
      { label: "Presión Cefálica", value: "Normal (0 picos)" },
      { label: "Músculos Core", value: "Estabilizadores Activos" },
      { label: "Espacio en Casa", value: "6 cm Plegada" },
    ],
    evminovPoints: [
      { bold: "Cabeza sobre el corazón:", text: "cero congestión craneal, mareos o picos de presión ocular." },
      { bold: "Soporte espinal total:", text: "la madera resonante amortigua cada vértebra mientras entrena estabilizadores." },
      { bold: "Seguro para todas las edades (4–85+):", text: "modelos plegables de 2 y 3 piezas ideales para cualquier hogar." },
    ],
    invBadge: "Mesas de Inversión Tradicionales (60°–90°)",
    invSub: "Solo Colgado Pasivo",
    invWarningTag: "Alto Riesgo de Presión",
    invAria: "Mesa de inversión tradicional a 90 grados con congestión cefálica y estrés en tobillos",
    invSvgTitle: "Colgado Boca Abajo 60°–90°",
    invSvgSub: "Sangre hacia cabeza/ojos • Tobillos apretados • Ocupa 1,5 m²",
    invMetrics: [
      { label: "Presión Cefálica", value: "Pico Elevado" },
      { label: "Músculos Core", value: "0% (Pasivo)" },
      { label: "Espacio en Casa", value: "1,5 m² Acero" },
    ],
    invPoints: [
      { bold: "Presión invertida:", text: "colgar boca abajo eleva la presión en cabeza, senos paranasales y ojos." },
      { bold: "Estrés en tobillos y rodillas:", text: "cuelga todo el peso por los tobillos sin fortalecer el core." },
      { bold: "Rebote pasivo:", text: "sin activar estabilizadores, la gravedad vuelve a comprimir los discos en minutos." },
    ],
    ctaEyebrow: "Pasa a una Descompresión Calma con Cabeza Arriba",
    ctaTitle: "Disfruta 15 minutos al día sin colgarte boca abajo",
    ctaSubtitle: "Elige la Tabla Evminov de 3 Piezas (230–245 cm) o la compacta de 2 Piezas en 26 cm Estándar o 30 cm Reforzada, tono Claro u Oscuro.",
    ctaTrustPills: [IS_CANADA ? "Desde $620 CAD" : "Desde $455 USD", "Prueba de 60 Días", IS_CANADA ? "Seguro / CRA" : "Elegible HSA/FSA (con LMN)", "Garantía 1 Año"],
    ctaPrimary: "Configurar Tu Tabla Evminov",
    ctaSecondary: "Calcular Tu Ángulo Seguro",
    ctaCompareLink: "Ver comparativa clínica completa",
  },
  fr: {
    evminovBadge: "Méthode Evminov (8°–35° Tête Haute)",
    evminovSub: "Actif + Détendu",
    evminovRecommended: "Choix Recommandé",
    evminovAria: "Planche Evminov 3D interactive gardant la tête au-dessus du cœur pour une décompression calme",
    evminovHeadUp: "TÊTE AU-DESSUS DU CŒUR",
    evminovSvgTitle: "Inclinaison Douce Contrôlée",
    evminovSvgSub: "Circulation normale • Sans serrage chevilles • Gainage profond",
    evminovModes: [
      { angle: 12, label: "12° Doux", tractionPct: "21% traction", desc: "Soulagement lombaire & sciatique" },
      { angle: 18, label: "18° Quotidien", tractionPct: "31% traction", desc: "Hydratation discale + gainage" },
      { angle: 28, label: "28° Sportif", tractionPct: "47% traction", desc: "Récupération post-entraînement" },
    ],
    evminovMetrics: [
      { label: "Pression Crânienne", value: "Normale (0 pic)" },
      { label: "Muscles Profonds", value: "Stabilisateurs Actifs" },
      { label: "Encombrement", value: "6 cm Repliée" },
    ],
    evminovPoints: [
      { bold: "Tête au-dessus du cœur :", text: "aucun afflux sanguin, vertige ni pic de pression oculaire." },
      { bold: "Soutien dorsal intégral :", text: "le bois résonant des Carpates amortit chaque vertèbre pendant le renforcement." },
      { bold: "Adapté de 4 à 85+ ans :", text: "modèles pliables 2 ou 3 pièces faciles à ranger dans une chambre ou un bureau." },
    ],
    invBadge: "Tables d'Inversion Classiques (60°–90°)",
    invSub: "Suspension Passive Seule",
    invWarningTag: "Risque de Pression",
    invAria: "Table d'inversion à 90 degrés montrant l'afflux sanguin vers la tête et la tension aux chevilles",
    invSvgTitle: "Suspension Tête en Bas 60°–90°",
    invSvgSub: "Afflux vers tête/yeux • Chevilles serrées • Cadre 1,5 m²",
    invMetrics: [
      { label: "Pression Crânienne", value: "Pic Élevé" },
      { label: "Muscles Profonds", value: "0% (Passif)" },
      { label: "Encombrement", value: "1,5 m² Acier" },
    ],
    invPoints: [
      { bold: "Pression inversée :", text: "se suspendre tête en bas augmente la pression crânienne et oculaire." },
      { bold: "Tension chevilles et genoux :", text: "supporte tout le poids par les chevilles sans aucun gainage." },
      { bold: "Effet rebond passif :", text: "sans muscles stabilisateurs, la gravité recomprime les disques en quelques minutes." },
    ],
    ctaEyebrow: "Passez à une Décompression Calme Tête Haute",
    ctaTitle: "15 minutes par jour sans vous suspendre tête en bas",
    ctaSubtitle: "Choisissez la Planche 3 Pièces (230–245 cm) ou 2 Pièces en largeur Standard 26 cm ou Renforcée 30 cm, finition Claire ou Foncée.",
    ctaTrustPills: [IS_CANADA ? "Dès 620 $ CAD" : "Dès 455 $ USD", "Essai 60 Jours", IS_CANADA ? "Assurances / ARC" : "Éligible HSA/FSA (LMN)", "Garantie 1 An"],
    ctaPrimary: "Configurer Votre Planche",
    ctaSecondary: "Calculer Mon Angle Sûr",
    ctaCompareLink: "Lire la comparaison complète",
  },
  uk: {
    evminovBadge: "Методика Євмінова (8°–35° Головою Вгору)",
    evminovSub: "Активно + Спокійно",
    evminovRecommended: "Розумний Вибір",
    evminovAria: "Інтерактивна 3D-дошка Євмінова тримає голову вище серця для безпечного розвантаження хребта",
    evminovHeadUp: "ГОЛОВА ВИЩЕ СЕРЦЯ",
    evminovSvgTitle: "Керований Нахил на Дереві",
    evminovSvgSub: "Нормальний кровотік • Без затиску щиколоток • Глибокий кор",
    evminovModes: [
      { angle: 12, label: "12° Делікатний", tractionPct: "21% витяжки", desc: "М'яке розвантаження попереку та сідничного нерва" },
      { angle: 18, label: "18° Щоденний", tractionPct: "31% витяжки", desc: "Живлення дисків + активація глибокого кору" },
      { angle: 28, label: "28° Атлетичний", tractionPct: "47% витяжки", desc: "Відновлення спини після тренувань і навантажень" },
    ],
    evminovMetrics: [
      { label: "Тиск у голові", value: "Норма (0 стрибків)" },
      { label: "М’язи-стабілізатори", value: "Активний корсет" },
      { label: "Місце вдома", value: "6 см складена" },
    ],
    evminovPoints: [
      { bold: "Голова вище серця:", text: "нуль припливу крові, запаморочення чи стрибків очного тиску." },
      { bold: "Повна опора хребта:", text: "резонансна деревина амортизує кожен хребець під час тренування стабілізаторів." },
      { bold: "Безпечно для будь-якого віку (4–85+):", text: "складні 2-секційні та 3-секційні моделі легко поміщаються в кімнаті чи офісі." },
    ],
    invBadge: "Звичайні інверсійні столи (60°–90°)",
    invSub: "Лише пасивний вис",
    invWarningTag: "Ризик тиску",
    invAria: "Звичайний інверсійний стіл на 90 градусів із припливом крові до голови та навантаженням на щиколотки",
    invSvgTitle: "Вис головою вниз 60°–90°",
    invSvgSub: "Приплив до голови/очей • Затиснуті щиколотки • Рама 1,5 м²",
    invMetrics: [
      { label: "Тиск у голові", value: "Різкий стрибок" },
      { label: "М’язи-стабілізатори", value: "0% (пасивно)" },
      { label: "Місце вдома", value: "1,5 м² сталь" },
    ],
    invPoints: [
      { bold: "Тиск у голові:", text: "вис догори ногами підвищує тиск у голові, пазухах та очах." },
      { bold: "Біль у щиколотках і колінах:", text: "утримує всю вагу тіла за щиколотки без зміцнення глибоких м’язів." },
      { bold: "Швидкий відкат:", text: "без активації м’язів-стабілізаторів гравітація знову стискає диски за лічені хвилини." },
    ],
    ctaEyebrow: "Переходьте на спокійну декомпресію головою вгору",
    ctaTitle: "15 хвилин на день для здорової спини без вису догори ногами",
    ctaSubtitle: "Обирайте Профілактор із 3-х частин (230–245 см) або 2-секційну «Зубну щітку» у ширині 26 см чи посиленій 30 см, світлу або темну.",
    ctaTrustPills: [IS_CANADA ? "Від $620 CAD" : "Від $455 USD", "Тест-драйв 60 днів", IS_CANADA ? "Extended Health / CRA" : "HSA/FSA (з LMN)", "Гарантія 1 рік"],
    ctaPrimary: "Налаштувати свою дошку",
    ctaSecondary: "Розрахувати безпечний кут",
    ctaCompareLink: "Читати повне клінічне порівняння",
  },
  ru: {
    evminovBadge: "Методика Евминова (8°–35° головой вверх)",
    evminovSub: "Активно + спокойно",
    evminovRecommended: "Разумный выбор",
    evminovAria: "Интерактивная 3D-доска Евминова держит голову выше сердца для безопасной разгрузки позвоночника",
    evminovHeadUp: "ГОЛОВА ВЫШЕ СЕРДЦА",
    evminovSvgTitle: "Управляемый наклон на дереве",
    evminovSvgSub: "Нормальный кровоток • Без зажима лодыжек • Глубокие стабилизаторы",
    evminovModes: [
      { angle: 12, label: "12° Щадящий", tractionPct: "21% вытяжки", desc: "Мягкая разгрузка поясницы и седалищного нерва" },
      { angle: 18, label: "18° Ежедневный", tractionPct: "31% вытяжки", desc: "Питание дисков + глубокие мышцы-стабилизаторы" },
      { angle: 28, label: "28° Атлетичный", tractionPct: "47% вытяжки", desc: "Восстановление спины после тренировок" },
    ],
    evminovMetrics: [
      { label: "Давление в голове", value: "Норма (0 скачков)" },
      { label: "Мышцы-стабилизаторы", value: "Активный корсет" },
      { label: "Место дома", value: "6 см в сложенном виде" },
    ],
    evminovPoints: [
      { bold: "Голова выше сердца:", text: "ноль прилива крови, головокружения и скачков глазного давления." },
      { bold: "Полная опора позвоночника:", text: "резонансная древесина амортизирует каждый позвонок при тренировке стабилизаторов." },
      { bold: "Безопасно для любого возраста (4–85+):", text: "складные 2-секционные и 3-секционные модели легко хранятся в спальне или офисе." },
    ],
    invBadge: "Обычные инверсионные столы (60°–90°)",
    invSub: "Только пассивный вис",
    invWarningTag: "Риск давления",
    invAria: "Обычный инверсионный стол на 90 градусов с приливом крови к голове и нагрузкой на лодыжки",
    invSvgTitle: "Вис головой вниз 60°–90°",
    invSvgSub: "Прилив к голове/глазам • Зажатые лодыжки • Рама 1,5 м²",
    invMetrics: [
      { label: "Давление в голове", value: "Резкий скачок" },
      { label: "Мышцы-стабилизаторы", value: "0% (пассивно)" },
      { label: "Место дома", value: "1,5 м² сталь" },
    ],
    invPoints: [
      { bold: "Давление в голове:", text: "вис вниз головой повышает давление в голове, пазухах и глазах." },
      { bold: "Боль в лодыжках и коленях:", text: "подвешивает весь вес тела за лодыжки без укрепления глубоких мышц." },
      { bold: "Быстрый откат:", text: "без активации стабилизаторов гравитация снова сжимает диски за считаные минуты." },
    ],
    ctaEyebrow: "Переходите на спокойную декомпрессию головой вверх",
    ctaTitle: "15 минут в день для здоровой спины без виса вверх ногами",
    ctaSubtitle: "Выбирайте Профилактор из 3-х частей (230–245 см) или 2-секционную «Зубную щётку» в ширине 26 см или усиленной 30 см, светлую или тёмную.",
    ctaTrustPills: [IS_CANADA ? "От $620 CAD" : "От $455 USD", "Тест-драйв 60 дней", IS_CANADA ? "Extended Health / CRA" : "HSA/FSA (с LMN)", "Гарантия 1 год"],
    ctaPrimary: "Настроить свою доску",
    ctaSecondary: "Рассчитать безопасный угол",
    ctaCompareLink: "Читать полное клиническое сравнение",
  },
  de: {
    evminovBadge: "Evminov-Methode (8°–35° Kopf oben)",
    evminovSub: "Aktiv + Entspannt",
    evminovRecommended: "Empfohlene Wahl",
    evminovAria: "Interaktives 3D-Evminov-Board hält den Kopf über dem Herzen für ruhige Wirbelsäulen-Entlastung",
    evminovHeadUp: "KOPF ÜBER HERZ",
    evminovSvgTitle: "Kontrollierte Holz-Neigung",
    evminovSvgSub: "Normaler Blutfluss • Keine Knöchelklemmen • Tiefes Core-Training",
    evminovModes: [
      { angle: 12, label: "12° Sanft", tractionPct: "21% Traktion", desc: "Ruhige Lenden- & Ischias-Entlastung" },
      { angle: 18, label: "18° Täglich", tractionPct: "31% Traktion", desc: "Bandscheiben-Hydration + tiefer Core" },
      { angle: 28, label: "28° Athletisch", tractionPct: "47% Traktion", desc: "Post-Workout-Rücken-Reset" },
    ],
    evminovMetrics: [
      { label: "Kopfdruck", value: "Normal (0 Spitzen)" },
      { label: "Rumpfmuskulatur", value: "Aktive Stabilisatoren" },
      { label: "Platzbedarf", value: "6 cm Flach Klappbar" },
    ],
    evminovPoints: [
      { bold: "Kopf bleibt über dem Herzen:", text: "kein Blutstau im Kopf, kein Schwindel und keine Augendruckspitzen." },
      { bold: "Volle Wirbelsäulen-Stützung:", text: "resonantes Karpatenholz polstert jeden Wirbel, während tiefe Stabilisatoren trainieren." },
      { bold: "Sicher für alle Altersgruppen (4 bis 85+):", text: "2-teilige & 3-teilige Klappmodelle passen ordentlich in jedes Zimmer oder Büro." },
    ],
    invBadge: "Klassische Inversionsbänke (60°–90°)",
    invSub: "Nur passives Hängen",
    invWarningTag: "Hohes Druckrisiko",
    invAria: "Klassische 90-Grad-Inversionsbank mit Blutstau im Kopf und Knöchelbelastung",
    invSvgTitle: "60°–90° Kopfüber-Hängen",
    invSvgSub: "Blut staut in Kopf/Augen • Eingeklemmte Knöchel • Sperriger 1,5 m² Rahmen",
    invMetrics: [
      { label: "Kopfdruck", value: "Starke Spitze" },
      { label: "Rumpfmuskulatur", value: "0% (Passiv)" },
      { label: "Platzbedarf", value: "1,5 m² Stahlrahmen" },
    ],
    invPoints: [
      { bold: "Kopfüber-Druck:", text: "Kopfüberhängen erhöht den Druck in Kopf, Nebenhöhlen und Augen." },
      { bold: "Knöchel- & Kniebelastung:", text: "hängt das gesamte Körpergewicht an Knöchel und Knie ohne jede Rumpfkräftigung." },
      { bold: "Passiver Rückfall:", text: "ohne Aktivierung der Stabilisatoren staucht die Schwerkraft die Bandscheiben Minuten nach dem Aufstehen erneut." },
    ],
    ctaEyebrow: "Wechseln Sie zu ruhiger Kopf-oben-Dekompression",
    ctaTitle: "15 Minuten täglich ohne Kopfüber-Hängen",
    ctaSubtitle: "Wählen Sie das 3-teilige Evminov Board (230–245 cm) oder das kompakte 2-teilige Board in 26 cm Standard oder 30 cm Verstärkt, Hell oder Dunkel.",
    ctaTrustPills: [IS_CANADA ? "Ab $620 CAD" : "Ab $455 USD", "60-Tage-Testphase", IS_CANADA ? "Extended Health / CRA" : "HSA/FSA (mit LMN)", "1 Jahr Garantie"],
    ctaPrimary: "Ihr Evminov Board Konfigurieren",
    ctaSecondary: "Sicheren Winkel Berechnen",
    ctaCompareLink: "Vollständigen klinischen Vergleich lesen",
  },
  pl: {
    evminovBadge: "Metoda Jewminowa (8°–35° Głowa w Górze)",
    evminovSub: "Aktywnie + Spokojnie",
    evminovRecommended: "Zalecany Wybór",
    evminovAria: "Interaktywna Deska Jewminowa 3D utrzymująca głowę powyżej serca dla bezpiecznego odciążenia kręgosłupa",
    evminovHeadUp: "GŁOWA POWYŻEJ SERCA",
    evminovSvgTitle: "Kontrolowane Nachylenie z Sosny",
    evminovSvgSub: "Normalne krążenie • Bez ucisku kostek • Aktywacja głębokiego core",
    evminovModes: [
      { angle: 12, label: "12° Łagodny", tractionPct: "21% trakcji", desc: "Spokojne odciążenie lędźwi i kulszowe" },
      { angle: 18, label: "18° Codzienny", tractionPct: "31% trakcji", desc: "Nawodnienie krążków + głęboki core" },
      { angle: 28, label: "28° Sportowy", tractionPct: "47% trakcji", desc: "Reset kręgosłupa po treningu siłowym" },
    ],
    evminovMetrics: [
      { label: "Ciśnienie w Głowie", value: "Normalne (0 skoków)" },
      { label: "Mięśnie Core", value: "Aktywne Stabilizatory" },
      { label: "Miejsce w Domu", value: "6 cm na Płasko" },
    ],
    evminovPoints: [
      { bold: "Głowa pozostaje powyżej serca:", text: "zero napływu krwi do głowy, zawrotów i skoków ciśnienia w oczach." },
      { bold: "Pełne podparcie kręgosłupa:", text: "rezonująca sosna karpacka amortyzuje każdy kręg podczas pracy stabilizatorów." },
      { bold: "Bezpieczna dla każdego wieku (4–85+):", text: "modele składane 2- i 3-częściowe łatwo schować w sypialni lub biurze." },
    ],
    invBadge: "Tradycyjne Ławki Inwersyjne (60°–90°)",
    invSub: "Tylko bierne wiszenie",
    invWarningTag: "Wysokie Ryzyko Ciśnienia",
    invAria: "Tradycyjna ławka inwersyjna 90 stopni pokazująca napływ krwi do głowy i ucisk na kostki",
    invSvgTitle: "60°–90° Wiszenie Głową w Dół",
    invSvgSub: "Krew napływa do głowy i oczu • Ściśnięte kostki • Ciężka rama 1,5 m²",
    invMetrics: [
      { label: "Ciśnienie w Głowie", value: "Wysoki Skok" },
      { label: "Mięśnie Core", value: "0% (Bierne)" },
      { label: "Miejsce w Domu", value: "1,5 m² Stali" },
    ],
    invPoints: [
      { bold: "Ciśnienie głową w dół:", text: "wiszenie do góry nogami podnosi ciśnienie w głowie, zatokach i gałkach ocznych." },
      { bold: "Przeciążenie kostek i kolan:", text: "cały ciężar ciała wisi na klamrach przy kostkach bez wzmacniania core." },
      { bold: "Bierny nawrót ucisku:", text: "bez aktywacji stabilizatorów grawitacja szybko ponownie ściska krążki po wstaniu." },
    ],
    ctaEyebrow: "Przejdź na spokojne odciążenie z głową w górze",
    ctaTitle: "15 minut dziennie bez wiszenia głową w dół",
    ctaSubtitle: "Wybierz 3-częściową Deskę Jewminowa (230–245 cm) lub kompaktową 2-częściową w szerokości Standard 26 cm albo Wzmocnionej 30 cm, Jasną lub Ciemną.",
    ctaTrustPills: [IS_CANADA ? "Od $620 CAD" : "Od $455 USD", "60 Dni Testu w Domu", IS_CANADA ? "Extended Health / CRA" : "HSA/FSA (z LMN)", "1 Rok Gwarancji"],
    ctaPrimary: "Skonfiguruj Deskę Jewminowa",
    ctaSecondary: "Oblicz Bezpieczny Kąt",
    ctaCompareLink: "Przeczytaj pełne porównanie kliniczne",
  },
  nl: {
    evminovBadge: "Evminov-methode (8°–35° Hoofd Omhoog)",
    evminovSub: "Actief + Ontspannen",
    evminovRecommended: "Aanbevolen Keuze",
    evminovAria: "Interactief 3D Evminov-bord dat het hoofd boven het hart houdt voor rustige wervelkolomdecompressie",
    evminovHeadUp: "HOOFD BOVEN HART",
    evminovSvgTitle: "Gecontroleerde Grenen Helling",
    evminovSvgSub: "Normale doorbloeding • Geen enkelklemmen • Diepe core-activatie",
    evminovModes: [
      { angle: 12, label: "12° Mild", tractionPct: "21% tractie", desc: "Rustige onderrug- & ischias-ontlasting" },
      { angle: 18, label: "18° Dagelijks", tractionPct: "31% tractie", desc: "Schijfhydratatie + diepe core" },
      { angle: 28, label: "28° Sportief", tractionPct: "47% tractie", desc: "Rug-reset na zware training" },
    ],
    evminovMetrics: [
      { label: "Hoofddruk", value: "Normaal (0 pieken)" },
      { label: "Rompspieren", value: "Actieve Stabilisatoren" },
      { label: "Ruimte Thuis", value: "6 cm Plat Inklapbaar" },
    ],
    evminovPoints: [
      { bold: "Hoofd blijft boven het hart:", text: "geen bloedstuwing naar het hoofd, geen duizeligheid of oogdrukpieken." },
      { bold: "Volledige rugondersteuning:", text: "veerkrachtig Karpatisch grenen vangt elke wervel op terwijl diepe stabilisatoren trainen." },
      { bold: "Veilig voor elke leeftijd (4 tot 85+):", text: "2-delige en 3-delige inklapbare modellen passen netjes in elke kamer of kantoor." },
    ],
    invBadge: "Traditionele Inversietafels (60°–90°)",
    invSub: "Alleen passief hangen",
    invWarningTag: "Hoog Drukrisico",
    invAria: "Traditionele 90-graden inversietafel die bloedstuwing naar het hoofd en enkelbelasting toont",
    invSvgTitle: "60°–90° Ondersteboven Hangen",
    invSvgSub: "Bloed stuwt naar hoofd/ogen • Klemmen op enkels • Log 1,5 m² frame",
    invMetrics: [
      { label: "Hoofddruk", value: "Hoge Piek" },
      { label: "Rompspieren", value: "0% (Passief)" },
      { label: "Ruimte Thuis", value: "1,5 m² Staalframe" },
    ],
    invPoints: [
      { bold: "Druk door ondersteboven hangen:", text: "omgekeerd hangen verhoogt de bloeddruk in hoofd, bijholten en ogen." },
      { bold: "Belasting van enkels & knieën:", text: "hangt het volle lichaamsgewicht aan uw enkels zonder enige core-versterking." },
      { bold: "Passieve terugval:", text: "zonder activatie van stabilisatoren drukt de zwaartekracht de schijven na het opstaan snel weer samen." },
    ],
    ctaEyebrow: "Stap over op rustige decompressie met het hoofd omhoog",
    ctaTitle: "15 minuten per dag zonder ondersteboven te hangen",
    ctaSubtitle: "Kies ons 3-delig Evminov-bord (230–245 cm) of het compacte 2-delige bord in 26 cm Standaard of 30 cm Versterkt Breed, Licht of Donker.",
    ctaTrustPills: [IS_CANADA ? "Vanaf $620 CAD" : "Vanaf $455 USD", "60 Dagen Thuisproef", IS_CANADA ? "Extended Health / CRA" : "HSA/FSA (met LMN)", "1 Jaar Garantie"],
    ctaPrimary: "Configureer Uw Evminov-bord",
    ctaSecondary: "Bereken Uw Veilige Hoek",
    ctaCompareLink: "Lees volledige klinische vergelijking",
  },
};

export interface HomeMatrixCopy {
  colFactor: string;
  colEvminov: string;
  colInversion: string;
  colClinic: string;
  rows: Array<{ metric: string; evminov: string; inversion: string; clinic: string }>;
}

const BASE_HOME_MATRIX_COPY: Record<Locale, HomeMatrixCopy> = {
  en: {
    colFactor: "Factor",
    colEvminov: "Evminov Spine Board",
    colInversion: "90° Inversion Tables",
    colClinic: "Clinic Traction Visits",
    rows: [
      { metric: "Head & Eye Pressure", evminov: "Safe upright 8°–35° (zero rush)", inversion: "High cranial & intraocular spike", clinic: "Safe horizontal table" },
      { metric: "Active Core Strengthening", evminov: "Yes — builds deep stabilizers", inversion: "No — passive hanging only", clinic: "Passive machine pull only" },
      { metric: "Ankle & Knee Strain", evminov: "Zero — relaxed overhead grip", inversion: "Painful ankle locks & knee pull", clinic: "Zero ankle clamping" },
      { metric: "Cervical Neck Traction", evminov: "Free Glisson Loop included", inversion: "Not included", clinic: "Separate billed modality" },
      { metric: "Floor Space Required", evminov: "Folds flat to 2.4\" on wall", inversion: "Bulky 15+ sq ft steel A-frame", clinic: "Requires driving & parking" },
      {
        metric: "3-Year Cost",
        evminov: IS_CANADA ? "$620 CAD one-time (~$434 CAD HSA)" : "$455 one-time (~$318 HSA)",
        inversion: IS_CANADA ? "$480–$800 CAD (often unused)" : "$350–$600 (often unused)",
        clinic: IS_CANADA ? "$4,500–$14,000+ CAD recurring" : "$4,000–$12,000+ recurring",
      },
    ],
  },
  es: {
    colFactor: "Factor",
    colEvminov: "Tabla espinal Evminov",
    colInversion: "Mesas de inversión 90°",
    colClinic: "Visitas a clínica",
    rows: [
      { metric: "Presión cefálica y ocular", evminov: "Seguro cabeza arriba 8°–35°", inversion: "Pico alto craneal y ocular", clinic: "Mesa horizontal segura" },
      { metric: "Fortalecimiento profundo", evminov: "Sí — entrena estabilizadores", inversion: "No — solo colgado pasivo", clinic: "Solo tracción pasiva" },
      { metric: "Tensión en tobillos y rodillas", evminov: "Cero — agarre superior suave", inversion: "Pinzas dolorosas en tobillos", clinic: "Sin pinzas de tobillo" },
      { metric: "Tracción cervical", evminov: "Fronda de Glisson incluida gratis", inversion: "No incluida", clinic: "Sesión cobrada aparte" },
      { metric: "Espacio en casa", evminov: "Se pliega a 6 cm en la pared", inversion: "Marco de acero de 1,5 m²", clinic: "Requiere traslados" },
      {
        metric: "Costo a 3 años",
        evminov: IS_CANADA ? "$620 CAD pago único (~$434 CAD)" : "$455 pago único (~$318 HSA)",
        inversion: IS_CANADA ? "$480–$800 CAD (suele abandonarse)" : "$350–$600 (suele abandonarse)",
        clinic: IS_CANADA ? "$4,500–$14,000+ CAD recurrentes" : "$4,000–$12,000+ recurrentes",
      },
    ],
  },
  fr: {
    colFactor: "Critère",
    colEvminov: "Planche Evminov",
    colInversion: "Tables d'inversion 90°",
    colClinic: "Séances en clinique",
    rows: [
      { metric: "Pression crânienne & oculaire", evminov: "Sûr tête haute 8°–35°", inversion: "Pic oculaire & crânien élevé", clinic: "Table horizontale sûre" },
      { metric: "Gainage profond actif", evminov: "Oui — muscles stabilisateurs", inversion: "Non — suspension passive", clinic: "Traction passive seule" },
      { metric: "Tension chevilles & genoux", evminov: "Zéro — poignées hautes", inversion: "Pinces douloureuses", clinic: "Aucun serrage cheville" },
      { metric: "Traction cervicale", evminov: "Sangle de Glisson offerte", inversion: "Non incluse", clinic: "Facturée séparément" },
      { metric: "Encombrement au sol", evminov: "Pliage plat 6 cm au mur", inversion: "Cadre acier 1,5 m²", clinic: "Trajets & attente" },
      {
        metric: "Coût sur 3 ans",
        evminov: IS_CANADA ? "620 $ CAD unique (~434 $ CAD)" : "455 $ US unique (~318 $ HSA)",
        inversion: IS_CANADA ? "480–800 $ CAD (souvent inutilisée)" : "350–600 $ (souvent inutilisée)",
        clinic: IS_CANADA ? "4 500–14 000 $+ CAD cumulés" : "4 000–12 000 $+ cumulés",
      },
    ],
  },
  uk: {
    colFactor: "Критерій",
    colEvminov: "Дошка Євмінова",
    colInversion: "Інверсійні столи 90°",
    colClinic: "Візити в клініку",
    rows: [
      { metric: "Тиск у голові та очах", evminov: "Безпечно 8°–35° (без припливу)", inversion: "Різкий стрибок очного тиску", clinic: "Горизонтальний стіл" },
      { metric: "Зміцнення м’язів-стабілізаторів", evminov: "Так — тренує глибокий корсет", inversion: "Ні — лише пасивний вис", clinic: "Лише пасивна витяжка" },
      { metric: "Навантаження на щиколотки", evminov: "Нульове — зручний хват руками", inversion: "Болючі затискачі щиколоток", clinic: "Без затиску щиколоток" },
      { metric: "Шийна тракція", evminov: "Петля Гліссона в подарунок", inversion: "Не входить у комплект", clinic: "Окрема платна процедура" },
      { metric: "Місце у квартирі", evminov: "Складається до 6 см до стіни", inversion: "Громіздка рама 1,5 м²", clinic: "Дорога та черги" },
      {
        metric: "Витрати за 3 роки",
        evminov: IS_CANADA ? "$620 CAD разово (~$434 CAD)" : "$455 разово (~$318 HSA)",
        inversion: IS_CANADA ? "$480–$800 CAD (часто припадає пилом)" : "$350–$600 (часто припадає пилом)",
        clinic: IS_CANADA ? "$4,500–$14,000+ CAD постійно" : "$4,000–$12,000+ постійно",
      },
    ],
  },
  ru: {
    colFactor: "Критерий",
    colEvminov: "Доска Евминова",
    colInversion: "Инверсионные столы 90°",
    colClinic: "Визиты в клинику",
    rows: [
      { metric: "Давление в голове и глазах", evminov: "Безопасно 8°–35° (без прилива)", inversion: "Резкий скачок глазного давления", clinic: "Горизонтальный стол" },
      { metric: "Глубокие мышцы-стабилизаторы", evminov: "Да — тренирует корсет спины", inversion: "Нет — только пассивный вис", clinic: "Только пассивная вытяжка" },
      { metric: "Нагрузка на лодыжки", evminov: "Нулевая — удобный хват руками", inversion: "Болезненные зажимы лодыжек", clinic: "Без зажима лодыжек" },
      { metric: "Шейная тракция", evminov: "Петля Глиссона в подарок", inversion: "Не входит в комплект", clinic: "Отдельная платная процедура" },
      { metric: "Место в квартире", evminov: "Складывается до 6 см к стене", inversion: "Громоздкая рама 1,5 м²", clinic: "Дорога и очереди" },
      {
        metric: "Расходы за 3 года",
        evminov: IS_CANADA ? "$620 CAD разово (~$434 CAD)" : "$455 разово (~$318 HSA)",
        inversion: IS_CANADA ? "$480–$800 CAD (часто пылится)" : "$350–$600 (часто пылится)",
        clinic: IS_CANADA ? "$4,500–$14,000+ CAD регулярно" : "$4,000–$12,000+ регулярно",
      },
    ],
  },
  de: {
    colFactor: "Faktor",
    colEvminov: "Evminov Board",
    colInversion: "90° Inversionsbänke",
    colClinic: "Klinik-Traktionstermine",
    rows: [
      { metric: "Kopf- & Augendruck", evminov: "Sicher aufrecht 8°–35° (kein Stau)", inversion: "Hoher Kopf- & Augendruckanstieg", clinic: "Sichere horizontale Liege" },
      { metric: "Aktive Rumpfkräftigung", evminov: "Ja — stärkt tiefe Stabilisatoren", inversion: "Nein — nur passives Hängen", clinic: "Nur passiver Maschinenzug" },
      { metric: "Knöchel- & Kniebelastung", evminov: "Keine — entspannter Haltegriff", inversion: "Schmerzhafte Knöchelklemmen", clinic: "Keine Knöchelfixierung" },
      { metric: "Halswirbel-Traktion", evminov: "Glisson-Schlinge gratis enthalten", inversion: "Nicht enthalten", clinic: "Separat abgerechnete Leistung" },
      { metric: "Platzbedarf zuhause", evminov: "Klappt auf 6 cm flach an die Wand", inversion: "Sperriger 1,5 m² Stahlrahmen", clinic: "Anfahrt & Parkplatzsuche" },
      {
        metric: "3-Jahres-Kosten",
        evminov: IS_CANADA ? "$620 CAD einmalig (~$434 CAD)" : "$455 einmalig (~$318 HSA)",
        inversion: IS_CANADA ? "$480–$800 CAD (oft ungenutzt)" : "$350–$600 (oft ungenutzt)",
        clinic: IS_CANADA ? "$4,500–$14,000+ CAD laufend" : "$4,000–$12,000+ laufend",
      },
    ],
  },
  pl: {
    colFactor: "Kryterium",
    colEvminov: "Deska Jewminowa",
    colInversion: "Ławki inwersyjne 90°",
    colClinic: "Wizyty w gabinecie",
    rows: [
      { metric: "Ciśnienie w głowie i oczach", evminov: "Bezpiecznie z głową w górze 8°–35°", inversion: "Wysoki skok ciśnienia w głowie", clinic: "Bezpieczny stół poziomy" },
      { metric: "Aktywne wzmocnienie głębokie", evminov: "Tak — wzmacnia stabilizatory", inversion: "Nie — tylko bierne wiszenie", clinic: "Tylko bierny naciąg maszyny" },
      { metric: "Obciążenie kostek i kolan", evminov: "Zero — wygodny chwyt rękami", inversion: "Bolesne klamry na kostkach", clinic: "Brak ucisku na kostki" },
      { metric: "Trakcja szyjna", evminov: "Pętla Glissona gratis w zestawie", inversion: "Brak w zestawie", clinic: "Osobno płatny zabieg" },
      { metric: "Miejsce w mieszkaniu", evminov: "Składa się na płasko do 6 cm", inversion: "Masywna rama stalowa 1,5 m²", clinic: "Dojazdy i parkowanie" },
      {
        metric: "Koszt 3-letni",
        evminov: IS_CANADA ? "$620 CAD jednorazowo (~$434 CAD)" : "$455 jednorazowo (~$318 HSA)",
        inversion: IS_CANADA ? "$480–$800 CAD (często nieużywana)" : "$350–$600 (często nieużywana)",
        clinic: IS_CANADA ? "$4,500–$14,000+ CAD cyklicznie" : "$4,000–$12,000+ cyklicznie",
      },
    ],
  },
  nl: {
    colFactor: "Factor",
    colEvminov: "Evminov-bord",
    colInversion: "90° inversietafels",
    colClinic: "Kliniek-tractiesessies",
    rows: [
      { metric: "Hoofd- & oogdruk", evminov: "Veilig hoofd omhoog 8°–35°", inversion: "Hoge drukpiek in hoofd & ogen", clinic: "Veilige horizontale tafel" },
      { metric: "Actieve core-versterking", evminov: "Ja — traint diepe stabilisatoren", inversion: "Nee — alleen passief hangen", clinic: "Alleen passieve machinetractie" },
      { metric: "Enkel- & kniebelasting", evminov: "Nul — ontspannen handgreep", inversion: "Pijnlijke enkelklemmen", clinic: "Geen enkelklemmen" },
      { metric: "Cervicale nektractie", evminov: "Gratis Glisson-neklus inbegrepen", inversion: "Niet inbegrepen", clinic: "Apart gefactureerd" },
      { metric: "Vloerruimte thuis", evminov: "Klapt plat op tot 6 cm aan muur", inversion: "Log 1,5 m² stalen A-frame", clinic: "Reistijd & parkeren" },
      {
        metric: "Kosten over 3 jaar",
        evminov: IS_CANADA ? "$620 CAD eenmalig (~$434 CAD)" : "$455 eenmalig (~$318 HSA)",
        inversion: IS_CANADA ? "$480–$800 CAD (vaak ongebruikt)" : "$350–$600 (vaak ongebruikt)",
        clinic: IS_CANADA ? "$4,500–$14,000+ CAD doorlopend" : "$4,000–$12,000+ doorlopend",
      },
    ],
  },
};

export interface GlobalRoiCopy {
  badge: string;
  heading: string;
  intro: string;
  emblemTop: string;
  emblemSub: string;
  kpi1Title: string;
  kpi1Desc: string;
  kpi2Title: string;
  kpi2Desc: string;
  kpi3Title: string;
  kpi3Desc: string;
  kpi4Title: string;
  kpi4DescPrefix: string;
  kpi4DescSuffix: string;
  calcBadge: string;
  calcHeading: string;
  calcSub: string;
  visitsLabel: string;
  visitsUnit: string;
  copayLabel: string;
  clinicBarLabel: string;
  boardBarLabel: string;
  savingsLabel: string;
  ctaReserve: string;
  logisticsEyebrow: string;
  logisticsHeading: string;
  regions: Array<{ region: string; countries: string; transit: string }>;
}

const BASE_GLOBAL_ROI_COPY: Record<Locale, GlobalRoiCopy> = {
  en: {
    badge: "Continuous Spine Methodology Since 1996 • 30 Years Worldwide",
    heading: "Trusted Across 40+ Countries — Built to Save Thousands vs. Endless Clinic Visits",
    intro: "Founded in Kyiv in 1996 by honored rowing coach Vyacheslav Evminov, the patented inclined board has supported home spine care, studios, and athletic programs for three decades — replacing recurring commute-heavy appointments with 10 calm minutes at home.",
    emblemTop: "EVMINOV ORIGINAL",
    emblemSub: "Patented Since 1996",
    kpi1Title: "Years Since 1996",
    kpi1Desc: "Three decades of continuous spine methodology across studios, sports clubs, and home setups.",
    kpi2Title: "Countries Delivered",
    kpi2Desc: "Glendale, CA express dispatch for all 50 US states plus worldwide tracked delivery.",
    kpi3Title: "Hours Reclaimed / Year",
    kpi3Desc: "Skip traffic, parking, and waiting rooms with a 10-minute home routine on your schedule.",
    kpi4Title: "Typical Annual Clinic Spend",
    kpi4DescPrefix: IS_CANADA ? "One-time $620 CAD board pays for itself in ~" : "One-time $455 board pays for itself in ~",
    kpi4DescSuffix: "typical therapy or massage sessions.",
    calcBadge: "Interactive Time & Cost Freedom Calculator",
    calcHeading: "See How Fast an Evminov Board Pays for Itself",
    calcSub: "Adjust your typical massage, chiropractic, or physical therapy co-pays to compare 3-year costs.",
    visitsLabel: "Clinic Visits / Week",
    visitsUnit: "× / week",
    copayLabel: "Avg. Co-Pay / Session",
    clinicBarLabel: "3 Years of Recurring Clinic Co-Pays",
    boardBarLabel: "Evminov Board (One-Time • 1-Year Frame Warranty)",
    savingsLabel: "Est. 3-Year Savings",
    ctaReserve: IS_CANADA ? "Reserve Your Board ($620 CAD)" : "Reserve Your Board ($455)",
    logisticsEyebrow: "Worldwide Tracked Logistics",
    logisticsHeading: "Global Delivery Coverage (40+ Countries)",
    regions: [
      { region: "North America", countries: "United States (All 50 States), Canada, Mexico", transit: "1–4 business days (CA Express)" },
      { region: "European Union", countries: "France, Germany, Poland, Italy, Spain, Netherlands, Austria, Sweden", transit: "3–7 business days" },
      { region: "United Kingdom & Ireland", countries: "England, Scotland, Wales, Northern Ireland, Ireland", transit: "5–8 business days" },
      { region: "Ukraine & Eastern Europe", countries: "Kyiv, Lviv, Odesa, Dnipro & regional partner centers", transit: "2–4 business days" },
      { region: "Australia & Oceania", countries: "Sydney, Melbourne, Brisbane, Perth, New Zealand", transit: "7–12 business days" },
      { region: "Middle East & Asia", countries: "UAE, Israel, Japan, South Korea, Singapore", transit: "7–12 business days" },
    ],
  },
  es: {
    badge: "Metodología Espinal Continua Desde 1996 • 30 Años en el Mundo",
    heading: "Confiado en Más de 40 Países — Ahorre Miles Frente a Visitas Sin Fin a Clínicas",
    intro: "Fundada en Kyiv en 1996 por el entrenador Vyacheslav Evminov, la tabla inclinada patentada lleva tres décadas ayudando en hogares y clubes — sustituyendo citas costosas por 10 minutos tranquilos en casa.",
    emblemTop: "EVMINOV ORIGINAL",
    emblemSub: "Patentado Desde 1996",
    kpi1Title: "Años Desde 1996",
    kpi1Desc: "Tres décadas de metodología espinal continua en estudios, clubes deportivos y hogares.",
    kpi2Title: "Países con Entrega",
    kpi2Desc: "Envío exprés desde Glendale, CA a los 50 estados de EE. UU. y envíos globales con rastreo.",
    kpi3Title: "Horas Ahorradas / Año",
    kpi3Desc: "Evite tráfico, estacionamiento y salas de espera con 10 minutos en su horario.",
    kpi4Title: "Gasto Anual Típico en Clínica",
    kpi4DescPrefix: IS_CANADA ? "Una tabla de $620 CAD se amortiza en ~" : "Una tabla de $455 se amortiza en ~",
    kpi4DescSuffix: "sesiones típicas de terapia o masaje.",
    calcBadge: "Calculadora Interactiva de Ahorro y Tiempo",
    calcHeading: "Vea Qué Rápido Se Amortiza Su Tabla Evminov",
    calcSub: "Ajuste sus copagos habituales de fisioterapia, quiropráctica o masaje para comparar 3 años.",
    visitsLabel: "Visitas / Semana",
    visitsUnit: "× / semana",
    copayLabel: "Copago Promedio / Sesión",
    clinicBarLabel: "3 Años de Copagos Recurrentes en Clínica",
    boardBarLabel: "Tabla Evminov (Pago Único • Garantía 1 Año)",
    savingsLabel: "Ahorro Est. en 3 Años",
    ctaReserve: IS_CANADA ? "Reservar mi tabla ($620 CAD)" : "Reservar mi tabla ($455)",
    logisticsEyebrow: "Logística Mundial con Rastreo",
    logisticsHeading: "Cobertura Global (40+ Países)",
    regions: [
      { region: "Norteamérica", countries: "EE. UU. (50 estados), Canadá, México", transit: "1–4 días hábiles (CA Express)" },
      { region: "Unión Europea", countries: "España, Francia, Alemania, Polonia, Italia, Países Bajos", transit: "3–7 días hábiles" },
      { region: "Reino Unido e Irlanda", countries: "Inglaterra, Escocia, Gales, Irlanda", transit: "5–8 días hábiles" },
      { region: "Ucrania y Europa del Este", countries: "Kyiv, Lviv, Odesa, Dnipro y centros asociados", transit: "2–4 días hábiles" },
      { region: "Australia y Oceanía", countries: "Sídney, Melbourne, Brisbane, Nueva Zelanda", transit: "7–12 días hábiles" },
      { region: "Oriente Medio y Asia", countries: "EAU, Israel, Japón, Corea del Sur, Singapur", transit: "7–12 días hábiles" },
    ],
  },
  fr: {
    badge: "Méthode Vertébrale Continue Depuis 1996 • 30 Ans dans le Monde",
    heading: "Plébiscitée dans 40+ Pays — Économisez des Milliers vs. des Séances Sans Fin",
    intro: "Fondée à Kyiv en 1996 par l'entraîneur Vyacheslav Evminov, la planche inclinée brevetée accompagne foyers et sportifs depuis trois décennies — remplaçant les trajets répétés par 10 minutes calmes chez vous.",
    emblemTop: "EVMINOV ORIGINAL",
    emblemSub: "Breveté Depuis 1996",
    kpi1Title: "Ans Depuis 1996",
    kpi1Desc: "Trois décennies de méthode vertébrale continue en studios, clubs et à domicile.",
    kpi2Title: "Pays Livrés",
    kpi2Desc: "Expédition express depuis Glendale, CA (50 États US) et livraison mondiale suivie.",
    kpi3Title: "Heures Gagnées / An",
    kpi3Desc: "Évitez trajets, parking et salles d'attente avec 10 minutes à votre rythme.",
    kpi4Title: "Coût Annuel Moyen en Clinique",
    kpi4DescPrefix: IS_CANADA ? "Une planche à 620 $ CAD est rentabilisée en ~" : "Une planche à 455 $ US est rentabilisée en ~",
    kpi4DescSuffix: "séances de kiné ou massage.",
    calcBadge: "Calculateur Interactif Temps & Économies",
    calcHeading: "Découvrez en Combien de Séances Votre Planche Est Rentabilisée",
    calcSub: "Ajustez vos tarifs habituels de kiné, ostéo ou massage pour comparer sur 3 ans.",
    visitsLabel: "Séances / Semaine",
    visitsUnit: "× / sem.",
    copayLabel: "Tarif Moyen / Séance",
    clinicBarLabel: "3 Ans de Séances Répétées en Cabinet",
    boardBarLabel: "Planche Evminov (Achat Unique • Garantie 1 An)",
    savingsLabel: "Économie Est. sur 3 Ans",
    ctaReserve: IS_CANADA ? "Réserver ma planche (620 $ CAD)" : "Réserver ma planche (455 $ US)",
    logisticsEyebrow: "Logistique Internationale Suivie",
    logisticsHeading: "Couverture Mondiale (40+ Pays)",
    regions: [
      { region: "Amérique du Nord", countries: "États-Unis (50 États), Canada, Mexique", transit: "1–4 jours ouvrés (CA Express)" },
      { region: "Union Européenne", countries: "France, Allemagne, Pologne, Italie, Espagne, Belgique, Suisse", transit: "3–7 jours ouvrés" },
      { region: "Royaume-Uni & Irlande", countries: "Angleterre, Écosse, Pays de Galles, Irlande", transit: "5–8 jours ouvrés" },
      { region: "Ukraine & Europe de l'Est", countries: "Kyiv, Lviv, Odesa, Dnipro & centres partenaires", transit: "2–4 jours ouvrés" },
      { region: "Australie & Océanie", countries: "Sydney, Melbourne, Brisbane, Nouvelle-Zélande", transit: "7–12 jours ouvrés" },
      { region: "Moyen-Orient & Asie", countries: "EAU, Israël, Japon, Corée du Sud, Singapour", transit: "7–12 jours ouvrés" },
    ],
  },
  uk: {
    badge: "Безперервна Методика з 1996 Року • 30 Років у Світі",
    heading: "Довіра у 40+ Країнах — Економте Тисячі Замість Нескінченних Візитів у Клініки",
    intro: "Заснована в Києві у 1996 році заслуженим тренером В'ячеславом Євміновим, запатентована похила дошка вже три десятиліття допомагає вдома, у студіях та спортклубах — замінюючи поїздки на 10 спокійних хвилин удома.",
    emblemTop: "EVMINOV ОРИГІНАЛ",
    emblemSub: "Запатентовано з 1996",
    kpi1Title: "Років із 1996",
    kpi1Desc: "Три десятиліття перевіреної методики в центрах, спортклубах та домашніх умовах.",
    kpi2Title: "Країн Доставки",
    kpi2Desc: "Експрес-доставка з Глендейла (CA) по всіх 50 штатах США та по всьому світу.",
    kpi3Title: "Годин Збережено / Рік",
    kpi3Desc: "Без заторів, паркування та черг — 10 хвилин вдома у зручний для вас час.",
    kpi4Title: "Типові Витрати на Клініку / Рік",
    kpi4DescPrefix: IS_CANADA ? "Разова покупка дошки за $620 CAD окупається за ~" : "Разова покупка дошки за $455 окупається за ~",
    kpi4DescSuffix: "сеансів масажу чи фізіотерапії.",
    calcBadge: "Інтерактивний Калькулятор Часу та Економії",
    calcHeading: "Порахуйте, Як Швидко Окупиться Дошка Євмінова",
    calcSub: "Вкажіть вашу типову частоту та вартість сеансів масажу чи мануальної терапії за 3 роки.",
    visitsLabel: "Візитів / Тиждень",
    visitsUnit: "× / тиждень",
    copayLabel: "Середня Ціна Сеансу",
    clinicBarLabel: "3 Роки Регулярних Візитів у Клініку",
    boardBarLabel: "Дошка Євмінова (Разово • Гарантія 1 Рік)",
    savingsLabel: "Орієнтовна Економія за 3 Роки",
    ctaReserve: IS_CANADA ? "Забронювати дошку ($620 CAD)" : "Забронювати дошку ($455)",
    logisticsEyebrow: "Міжнародна Логістика з Трекінгом",
    logisticsHeading: "Географія Доставки (40+ Країн)",
    regions: [
      { region: "Північна Америка", countries: "США (усі 50 штатів), Канада, Мексика", transit: "1–4 роб. дні (CA Express)" },
      { region: "Європейський Союз", countries: "Польща, Німеччина, Франція, Італія, Іспанія, Нідерланди", transit: "3–7 роб. днів" },
      { region: "Велика Британія та Ірландія", countries: "Англія, Шотландія, Уельс, Ірландія", transit: "5–8 роб. днів" },
      { region: "Україна та Східна Європа", countries: "Київ, Львів, Одеса, Дніпро та партнерські центри", transit: "2–4 роб. дні" },
      { region: "Австралія та Океанія", countries: "Сідней, Мельбурн, Брисбен, Нова Зеландія", transit: "7–12 роб. днів" },
      { region: "Близький Схід та Азія", countries: "ОАЕ, Ізраїль, Японія, Південна Корея, Сінгапур", transit: "7–12 роб. днів" },
    ],
  },
  ru: {
    badge: "Непрерывная Методика с 1996 Года • 30 Лет в Мире",
    heading: "Доверие в 40+ Странах — Экономьте Тысячи Вместо Бесконечных Визитов в Клиники",
    intro: "Основанная в Киеве в 1996 году заслуженным тренером Вячеславом Евминовым, запатентованная наклонная доска уже три десятилетия помогает дома, в студиях и спортклубах — заменяя поездки на 10 спокойных минут дома.",
    emblemTop: "EVMINOV ОРИГИНАЛ",
    emblemSub: "Запатентовано с 1996",
    kpi1Title: "Лет с 1996 Года",
    kpi1Desc: "Три десятилетия проверенной методики в центрах, спортклубах и дома.",
    kpi2Title: "Стран Доставки",
    kpi2Desc: "Экспресс-доставка из Глендейла (CA) по всем 50 штатам США и по всему миру.",
    kpi3Title: "Часов Сохранено / Год",
    kpi3Desc: "Без пробок, парковки и очередей — 10 минут дома в удобное время.",
    kpi4Title: "Обычные Расходы на Клинику / Год",
    kpi4DescPrefix: IS_CANADA ? "Разовая покупка доски за $620 CAD окупается за ~" : "Разовая покупка доски за $455 окупается за ~",
    kpi4DescSuffix: "сеансов массажа или физиотерапии.",
    calcBadge: "Интерактивный Калькулятор Времени и Экономии",
    calcHeading: "Посчитайте, Как Быстро Окупится Доска Евминова",
    calcSub: "Укажите вашу обычную частоту и стоимость сеансов массажа или терапии за 3 года.",
    visitsLabel: "Визитов / Неделю",
    visitsUnit: "× / неделю",
    copayLabel: "Средняя Цена Сеанса",
    clinicBarLabel: "3 Года Регулярных Визитов в Клинику",
    boardBarLabel: "Доска Евминова (Разово • Гарантия 1 Год)",
    savingsLabel: "Ориентировочная Экономия за 3 Года",
    ctaReserve: IS_CANADA ? "Забронировать доску ($620 CAD)" : "Забронировать доску ($455)",
    logisticsEyebrow: "Международная Логистика с Трекингом",
    logisticsHeading: "География Доставки (40+ Стран)",
    regions: [
      { region: "Северная Америка", countries: "США (все 50 штатов), Канада, Мексика", transit: "1–4 раб. дня (CA Express)" },
      { region: "Европейский Союз", countries: "Польша, Германия, Франция, Италия, Испания, Нидерланды", transit: "3–7 раб. дней" },
      { region: "Великобритания и Ирландия", countries: "Англия, Шотландия, Уэльс, Ирландия", transit: "5–8 раб. дней" },
      { region: "Украина и Восточная Европа", countries: "Киев, Львов, Одесса, Днепр и партнёрские центры", transit: "2–4 раб. дня" },
      { region: "Австралия и Океания", countries: "Сидней, Мельбурн, Брисбен, Новая Зеландия", transit: "7–12 раб. дней" },
      { region: "Ближний Восток и Азия", countries: "ОАЭ, Израиль, Япония, Южная Корея, Сингапур", transit: "7–12 раб. дней" },
    ],
  },
  de: {
    badge: "Kontinuierliche Wirbelsäulen-Methodik seit 1996 • 30 Jahre weltweit",
    heading: "In über 40 Ländern bewährt — Spart Tausende gegenüber endlosen Klinikbesuchen",
    intro: "1996 in Kyjiw vom verdienten Rudertrainer Wjatscheslaw Ewminow gegründet, unterstützt das patentierte geneigte Board seit drei Jahrzehnten Privathaushalte, Studios und Sportprogramme — und ersetzt zeitraubende Termine durch 10 ruhige Minuten zuhause.",
    emblemTop: "EVMINOV ORIGINAL",
    emblemSub: "Patentiert seit 1996",
    kpi1Title: "Jahre seit 1996",
    kpi1Desc: "Drei Jahrzehnte kontinuierliche Wirbelsäulen-Methodik in Studios, Sportvereinen und Privathaushalten.",
    kpi2Title: "Belieferte Länder",
    kpi2Desc: "Expressversand ab Glendale, CA in alle 50 US-Bundesstaaten sowie weltweiter Versand mit Sendungsverfolgung.",
    kpi3Title: "Gesparte Stunden / Jahr",
    kpi3Desc: "Kein Stau, keine Parkplatzsuche, kein Wartezimmer — 10 Minuten zuhause nach Ihrem eigenen Zeitplan.",
    kpi4Title: "Typische Klinik-Kosten / Jahr",
    kpi4DescPrefix: IS_CANADA ? "Ein einmaliges $620-CAD-Board amortisiert sich bereits nach ~" : "Ein einmaliges $455-Board amortisiert sich bereits nach ~",
    kpi4DescSuffix: "typischen Therapie- oder Massage-Sitzungen.",
    calcBadge: "Interaktiver Zeit- & Kosten-Ersparnisrechner",
    calcHeading: "Sehen Sie, wie schnell sich ein Evminov Board bezahlt macht",
    calcSub: "Passen Sie Ihre üblichen Zuzahlungen für Massage, Chiropraktik oder Physiotherapie für den 3-Jahres-Vergleich an.",
    visitsLabel: "Termine / Woche",
    visitsUnit: "× / Woche",
    copayLabel: "Durchschn. Eigenanteil / Sitzung",
    clinicBarLabel: "3 Jahre wiederkehrende Klinik-Zuzahlungen",
    boardBarLabel: "Evminov Board (Einmalig • 1 Jahr Rahmengarantie)",
    savingsLabel: "Gesch. 3-Jahres-Ersparnis",
    ctaReserve: IS_CANADA ? "Ihr Board reservieren ($620 CAD)" : "Ihr Board reservieren ($455)",
    logisticsEyebrow: "Weltweite Logistik mit Tracking",
    logisticsHeading: "Weltweite Lieferabdeckung (40+ Länder)",
    regions: [
      { region: "Nordamerika", countries: "USA (alle 50 Bundesstaaten), Kanada, Mexiko", transit: "1–4 Werktage (CA Express)" },
      { region: "Europäische Union", countries: "Deutschland, Österreich, Frankreich, Polen, Italien, Spanien, Niederlande, Schweden", transit: "3–7 Werktage" },
      { region: "Großbritannien & Irland", countries: "England, Schottland, Wales, Nordirland, Irland", transit: "5–8 Werktage" },
      { region: "Ukraine & Osteuropa", countries: "Kyjiw, Lwiw, Odessa, Dnipro & regionale Partnerzentren", transit: "2–4 Werktage" },
      { region: "Australien & Ozeanien", countries: "Sydney, Melbourne, Brisbane, Perth, Neuseeland", transit: "7–12 Werktage" },
      { region: "Naher Osten & Asien", countries: "VAE, Israel, Japan, Südkorea, Singapur", transit: "7–12 Werktage" },
    ],
  },
  pl: {
    badge: "Nieprzerwana Metodyka Kręgosłupa od 1996 Roku • 30 Lat na Świecie",
    heading: "Zaufanie w Ponad 40 Krajach — Oszczędność Tysięcy względem Wizyt w Klinikach",
    intro: "Założona w Kijowie w 1996 roku przez trenera wioślarstwa Wiaczesława Jewminowa, opatentowana deska pochylna od trzech dekad wspiera domową higienę kręgosłupa, studia i sportowców — zamieniając czasochłonne wizyty w 10 spokojnych minut w domu.",
    emblemTop: "EVMINOV ORIGINAL",
    emblemSub: "Patent od 1996 roku",
    kpi1Title: "Lat od 1996",
    kpi1Desc: "Trzy dekady ciągłej metodyki pracy z kręgosłupem w studiach, klubach i domach.",
    kpi2Title: "Krajów Dostaw",
    kpi2Desc: "Wysyłka EU Direct (1–2 tyg., $0 dopłaty, HS 9506.91), Ekspres w USA i kurier lotniczy na świat.",
    kpi3Title: "Godzin Zyskanych / Rok",
    kpi3Desc: "Koniec z korkami, parkowaniem i poczekalniami — 10 minut w domu o wybranej porze.",
    kpi4Title: "Typowy Koszt Klinik / Rok",
    kpi4DescPrefix: IS_CANADA ? "Jednorazowa deska za $620 CAD zwraca się po ok. " : "Jednorazowa deska za $455 zwraca się po ok. ",
    kpi4DescSuffix: "typowych sesjach terapii lub masażu.",
    calcBadge: "Interaktywny kalkulator oszczędności czasu i kosztów",
    calcHeading: "Sprawdź, jak szybko zwraca się deska Jewminowa",
    calcSub: "Dopasuj typowe wydatki na masaże, chiropraktykę lub fizjoterapię, aby porównać koszty w 3 lata.",
    visitsLabel: "Wizyty / tydz.",
    visitsUnit: "× / tydz.",
    copayLabel: "Średni koszt / sesja",
    clinicBarLabel: "3 lata regularnych wizyt w gabinetach",
    boardBarLabel: "Deska Jewminowa (jednorazowo • 1 rok gwarancji)",
    savingsLabel: "Szac. oszczędność w 3 lata",
    ctaReserve: IS_CANADA ? "Zarezerwuj deskę ($620 CAD)" : "Zarezerwuj deskę ($455)",
    logisticsEyebrow: "Śledzona Logistyka Światowa",
    logisticsHeading: "Zasięg Dostaw na Świecie (40+ Krajów)",
    regions: [
      { region: "Unia Europejska (EU Direct)", countries: "Polska, Niemcy, Holandia, Francja, Włochy, Hiszpania, Austria, Szwecja", transit: "1–2 tygodnie ($0 dopłaty, HS 9506.91)" },
      { region: "Ameryka Północna", countries: "USA (wszystkie 50 stanów), Kanada, Meksyk", transit: "1–4 dni robocze (Ekspres CA)" },
      { region: "Wielka Brytania i Irlandia", countries: "Anglia, Szkocja, Walia, Irlandia Płn., Irlandia", transit: "5–8 dni roboczych" },
      { region: "Ukraina i Europa Wschodnia", countries: "Kijów, Lwów, Odessa, Dniepr i centra partnerskie", transit: "2–4 dni robocze" },
      { region: "Australia i Oceania", countries: "Sydney, Melbourne, Brisbane, Perth, Nowa Zelandia", transit: "7–12 dni roboczych (+$65 kurier lotniczy)" },
      { region: "Bliski Wschód i Azja", countries: "ZEA, Izrael, Japonia, Korea Płd., Singapur", transit: "7–12 dni roboczych (+$65 kurier lotniczy)" },
    ],
  },
  nl: {
    badge: "Doorlopende Rugmethode sinds 1996 • 30 Jaar Wereldwijd",
    heading: "Vertrouwd in 40+ Landen — Bespaar Duizenden t.o.v. Eindeloze Kliniekbezoeken",
    intro: "Opgericht in Kyiv in 1996 door roeicoach Vjatsjeslav Evminov, ondersteunt het gepatenteerde hellende bord al drie decennia thuiszorg, studio's en sporters — en vervangt tijdrovende afspraken door 10 rustige minuten thuis.",
    emblemTop: "EVMINOV ORIGINAL",
    emblemSub: "Gepatenteerd sinds 1996",
    kpi1Title: "Jaar sinds 1996",
    kpi1Desc: "Drie decennia doorlopende wervelkolommethodiek in studio's, sportclubs en huishoudens.",
    kpi2Title: "Landen Geleverd",
    kpi2Desc: "EU Direct (1–2 wk, $0 toeslag, HS 9506.91), VS Express en wereldwijde luchtkoerier.",
    kpi3Title: "Uren Bespaard / Jaar",
    kpi3Desc: "Geen files, parkeerkosten of wachtkamers — 10 minuten thuis op uw eigen moment.",
    kpi4Title: "Typische Kliniekkosten / Jaar",
    kpi4DescPrefix: IS_CANADA ? "Een eenmalig bord vanaf $620 CAD verdient zich terug in ~" : "Een eenmalig bord vanaf $455 verdient zich terug in ~",
    kpi4DescSuffix: "gemiddelde therapie- of massagesessies.",
    calcBadge: "Interactieve tijd- & kostenbesparingscalculator",
    calcHeading: "Zie hoe snel een Evminov-bord zich terugverdient",
    calcSub: "Stel uw gebruikelijke uitgaven voor massage, chiropractie of fysiotherapie in voor een 3-jaarsvergelijking.",
    visitsLabel: "Kliniekbezoeken / week",
    visitsUnit: "× / week",
    copayLabel: "Gem. bijdrage / sessie",
    clinicBarLabel: "3 jaar doorlopende kliniekbezoeken",
    boardBarLabel: "Evminov-bord (eenmalig • 1 jaar garantie)",
    savingsLabel: "Geschatte 3-jaarsbesparing",
    ctaReserve: IS_CANADA ? "Reserveer uw bord ($620 CAD)" : "Reserveer uw bord ($455)",
    logisticsEyebrow: "Wereldwijde Traceerbare Logistiek",
    logisticsHeading: "Wereldwijde Levering (40+ Landen)",
    regions: [
      { region: "Europese Unie (EU Direct)", countries: "Nederland, België, Duitsland, Polen, Frankrijk, Italië, Spanje, Oostenrijk", transit: "1–2 weken ($0 toeslag, HS 9506.91)" },
      { region: "Noord-Amerika", countries: "VS (alle 50 staten), Canada, Mexico", transit: "1–4 werkdagen (CA Express)" },
      { region: "Verenigd Koninkrijk & Ierland", countries: "Engeland, Schotland, Wales, Noord-Ierland, Ierland", transit: "5–8 werkdagen" },
      { region: "Oekraïne & Oost-Europa", countries: "Kyiv, Lviv, Odesa, Dnipro & partnercentra", transit: "2–4 werkdagen" },
      { region: "Australië & Oceanië", countries: "Sydney, Melbourne, Brisbane, Perth, Nieuw-Zeeland", transit: "7–12 werkdagen (+$65 luchtkoerier)" },
      { region: "Midden-Oosten & Azië", countries: "VAE, Israël, Japan, Zuid-Korea, Singapore", transit: "7–12 werkdagen (+$65 luchtkoerier)" },
    ],
  },
};

export interface AudienceTabCopy {
  id: string;
  label: string;
  angle: string;
  duration: string;
  problemTitle: string;
  problemDesc: string;
  whyOthersFail: string;
  evminovSolution: [string, string, string];
  ctaLabel: string;
}

export interface AthleteSectionCopy {
  badge: string;
  heading: string;
  subtitle: string;
  tablistAria: string;
  whyShortfallLabel: string;
  calcCta: string;
  stripHeading: string;
  stripLabels: string[];
  tabs: AudienceTabCopy[];
}

export const ATHLETE_DESK_COPY: Record<Locale, AthleteSectionCopy> = {
  en: {
    badge: "Performance & Everyday Ergonomics",
    heading: "Spine Restoration for Athletes, Desk Workers, Nurses & Active Lifestyles",
    subtitle: "Why traditional pull-up bars, foam rollers, and extreme inversion tables fall short — and how calibrated inclined unloading restores spinal comfort in 10 minutes.",
    tablistAria: "Audience spine recovery profiles",
    whyShortfallLabel: "Why Common Shortcuts Fall Short:",
    calcCta: "Calculate Your Safe Angle",
    stripHeading: "Authentic Evminov Movement Library",
    stripLabels: ["Pelvic Bridge", "Lateral Symmetry", "Lumbar Mobility", "Passive Unload", "Prone Stabilizers", "Posterior Chain", "Hip Flexor Release", "Thoracic Flow"],
    tabs: [
      {
        id: "athletes",
        label: "Strength Athletes & Lifters",
        angle: "20°–35° Athletic",
        duration: "12–15 min post-workout",
        problemTitle: "Barbell Compression After Heavy Deadlifts, Squats & CrossFit",
        problemDesc: "Heavy axial loading compresses lumbar discs and leaves paraspinal erectors locked tight for 48–72 hours. Hanging from a pull-up bar forces your lats and grip to tense — preventing deep spinal muscles from actually letting go.",
        whyOthersFail: "Pull-up bar hanging strains shoulders before the lower back relaxes; foam rollers only massage surface fascia without creating true longitudinal space.",
        evminovSolution: [
          "Lie supported along resilient Carpathian pine so erectors turn off while gravity gently elongates lumbar segments.",
          "Pair decompression with unloaded core activation (Wide Heavy-Duty model rated up to 330 lbs & 6'9\").",
          "Integrates directly into home gym walls — folds flat to 2.4\" between lifting sessions.",
        ],
        ctaLabel: "Explore Athlete Spine Recovery",
      },
      {
        id: "desk",
        label: "Desk & Remote Workers",
        angle: "12°–18° Daily Reset",
        duration: "10 min after work",
        problemTitle: "8+ Hours of Seated Compression, Tight Hip Flexors & Tech-Neck",
        problemDesc: "Prolonged sitting places up to 40% more pressure on lower lumbar discs than standing, shortening hip flexors (psoas) while pulling shoulders and cervical vertebrae forward.",
        whyOthersFail: "Ergonomic chairs slow slouching but never reverse gravity's downward axial compression accumulated across an 8-hour workday.",
        evminovSolution: [
          "10 calm evening minutes open tight chest fascia, lengthen shortened psoas muscles, and unload L4–S1 discs.",
          "Includes the padded Glisson Cervical Loop FREE for gentle 8°–12° neck and upper-back tension release.",
          "Mounts neatly behind a home-office door or pairs with the No-Drill Apartment Stand.",
        ],
        ctaLabel: "Explore Desk Worker Posture",
      },
      {
        id: "standing",
        label: "Nurses & Standing Shifts",
        angle: "10°–16° Evening Unload",
        duration: "8–12 min post-shift",
        problemTitle: "12-Hour Concrete Floors, Lumbar Fatigue & Leg Heaviness",
        problemDesc: "Nurses, surgeons, chefs, educators, and retail staff endure relentless vertical gravity all shift, leaving lower-back facet joints compressed and legs aching by evening.",
        whyOthersFail: "Lying flat on a soft couch offers no gentle longitudinal traction to restore natural lumbar spacing after 12 hours upright.",
        evminovSolution: [
          "Immediate zero-axial-load supine position eases compressed lower-back tightness within minutes.",
          "Gentle rhythmic ankle flexes and low-incline glides encourage circulation and calm nervous-system recovery.",
          "5-second sliding carriage lock makes angle changes effortless for anyone.",
        ],
        ctaLabel: "Explore Lower Back & Sciatic Mobility",
      },
      {
        id: "cervical",
        label: "Neck, Shoulders & Tactical",
        angle: "8°–12° Cervical / 18° Core",
        duration: "8–10 min daily",
        problemTitle: "Upper-Back Stiffness, Gear Load & Cervical Tension",
        problemDesc: "Whether from heavy vests, long commutes, or laptop screens, chronic upper-thoracic and neck tension restricts mobility and radiates fatigue across the shoulder blades.",
        whyOthersFail: "Inflatable neck collars can compress the jaw unevenly and ignore thoracic posture alignment underneath.",
        evminovSolution: [
          "Padded cotton Glisson Loop aligns smoothly with the inclined board plane at ultra-gentle 8°–12° angles.",
          "Builds symmetrical upper-back stabilizer endurance without impact or violent cracking.",
          "One compact station covers cervical, thoracic, and lumbar conditioning for the whole household.",
        ],
        ctaLabel: "Explore Cervical Neck Care",
      },
    ],
  },
  es: {
    badge: "Rendimiento y Ergonomía Diaria",
    heading: "Restauración Espinal para Atletas, Oficina, Enfermería y Vida Activa",
    subtitle: "Por qué las barras de dominadas, rodillos de espuma y mesas de inversión extremas se quedan cortos — y cómo 10 minutos inclinados restauran el confort.",
    tablistAria: "Perfiles de recuperación espinal",
    whyShortfallLabel: "Por Qué Fallan los Atajos Comunes:",
    calcCta: "Calcular Mi Ángulo Seguro",
    stripHeading: "Biblioteca de Movimientos Evminov",
    stripLabels: ["Puente Pélvico", "Simetría Lateral", "Movilidad Lumbar", "Descarga Pasiva", "Estabilizadores", "Cadena Posterior", "Flexores Cadera", "Flujo Torácico"],
    tabs: [
      {
        id: "athletes",
        label: "Atletas de Fuerza",
        angle: "20°–35° Atlético",
        duration: "12–15 min post-entreno",
        problemTitle: "Compresión por Barra tras Peso Muerto, Sentadillas y CrossFit",
        problemDesc: "Las cargas axiales pesadas comprimen los discos lumbares. Colgarse de una barra tensa dorsales y agarre, impidiendo que la espalda profunda se relaje.",
        whyOthersFail: "Colgarse fatiga los hombros antes de soltar la lumbar; el foam roller solo masajea la superficie.",
        evminovSolution: [
          "Apóyese en pino de los Cárpatos para apagar erectores mientras la gravedad alarga suavemente la lumbar.",
          "Combine descompresión con core sin carga (modelo Wide hasta 150 kg y 2,06 m).",
          "Se pliega a 6 cm en la pared de su gimnasio doméstico.",
        ],
        ctaLabel: "Ver Recuperación Atlética",
      },
      {
        id: "desk",
        label: "Oficina y Teletrabajo",
        angle: "12°–18° Reinicio Diario",
        duration: "10 min tras trabajar",
        problemTitle: "Más de 8 Horas Sentado, Psoas Corto y Cuello Tecnológico",
        problemDesc: "Sentarse ejerce hasta un 40% más presión sobre discos lumbares que estar de pie, acortando flexores de cadera y adelantando el cuello.",
        whyOthersFail: "Las sillas ergonómicas no revierten la compresión axial acumulada durante la jornada.",
        evminovSolution: [
          "10 minutos nocturnos abren el pecho, alargan el psoas y descargan L4–S1.",
          "Incluye Lazo Cervical de Glisson acolchado GRATIS para descarga cervical de 8°–12°.",
          "Cabe detrás de la puerta o con el Soporte Sin Taladro para departamentos.",
        ],
        ctaLabel: "Ver Postura de Escritorio",
      },
      {
        id: "standing",
        label: "Enfermería y Turnos de Pie",
        angle: "10°–16° Descarga Nocturna",
        duration: "8–12 min post-turno",
        problemTitle: "12 Horas sobre Suelos Duros, Fatiga Lumbar y Piernas Cansadas",
        problemDesc: "Personal sanitario, chefs y docentes soportan gravedad vertical continua que comprime las facetas lumbares al final del turno.",
        whyOthersFail: "Tumbarse en el sofá no aporta tracción longitudinal suave para recuperar el espacio lumbar.",
        evminovSolution: [
          "Posición supina sin carga axial alivia la rigidez lumbar en minutos.",
          "Flexiones rítmicas de tobillo favorecen la circulación y el descanso.",
          "Cambio de ángulo en 5 segundos muy fácil de ajustar.",
        ],
        ctaLabel: "Ver Alivio Lumbar y Ciática",
      },
      {
        id: "cervical",
        label: "Cuello, Hombros y Táctico",
        angle: "8°–12° Cervical / 18° Core",
        duration: "8–10 min diarios",
        problemTitle: "Rigidez Dorsal Alta, Carga de Equipo y Tensión Cervical",
        problemDesc: "Chalecos pesados, conducción larga o portátiles generan tensión crónica entre omóplatos y cuello.",
        whyOthersFail: "Los collarines inflables presionan la mandíbula y no alinean la zona torácica.",
        evminovSolution: [
          "El Lazo de Glisson de algodón se alinea con el plano inclinado a 8°–12°.",
          "Desarrolla resistencia simétrica superior sin crujidos bruscos.",
          "Una sola estación cubre cuello, dorsal y lumbar para toda la familia.",
        ],
        ctaLabel: "Ver Cuidado Cervical",
      },
    ],
  },
  fr: {
    badge: "Performance & Ergonomie Quotidienne",
    heading: "Restauration Vertébrale pour Sportifs, Télétravail, Soignants & Vie Active",
    subtitle: "Pourquoi barres fixes, rouleaux et tables d'inversion extrêmes ne suffisent pas — et comment 10 minutes inclinées libèrent votre dos.",
    tablistAria: "Profils de récupération vertébrale",
    whyShortfallLabel: "Limites des Solutions Classiques :",
    calcCta: "Calculer Mon Angle Sûr",
    stripHeading: "Mouvements Authentiques Evminov",
    stripLabels: ["Pont Pelvien", "Symétrie Latérale", "Mobilité Lombaire", "Décharge Passive", "Stabilisateurs", "Chaîne Postérieure", "Psoas & Hanches", "Mobilité Thoracique"],
    tabs: [
      {
        id: "athletes",
        label: "Sportifs & Force",
        angle: "20°–35° Athlétique",
        duration: "12–15 min post-séance",
        problemTitle: "Compression après Soulevé de Terre, Squat & CrossFit",
        problemDesc: "Les charges axiales lourdes compriment les disques lombaires. La suspension à la barre fixe crispe les dorsaux et empêche le relâchement profond.",
        whyOthersFail: "La barre fixe fatigue les épaules avant le dos ; le rouleau ne crée aucun espace longitudinal.",
        evminovSolution: [
          "Soutenu sur le pin des Carpates, le bas du dos se relâche complètement.",
          "Associez décompression et gainage sans charge (modèle Wide jusqu'à 150 kg).",
          "Se replie à 6 cm au mur de votre salle maison.",
        ],
        ctaLabel: "Voir Récupération Sportive",
      },
      {
        id: "desk",
        label: "Bureau & Télétravail",
        angle: "12°–18° Reset Quotidien",
        duration: "10 min après le travail",
        problemTitle: "8h+ Assis, Psoas Raccourcis & Tech-Neck",
        problemDesc: "Rester assis augmente la pression discale jusqu'à 40 %, raccourcit les fléchisseurs de hanche et projette la tête en avant.",
        whyOthersFail: "Même un fauteuil ergonomique n'annule pas la gravité accumulée sur 8 heures.",
        evminovSolution: [
          "10 minutes le soir ouvrent la cage thoracique et déchargent L4–S1.",
          "Boucle de Glisson matelassée OFFERTE pour la nuque à 8°–12°.",
          "Se fixe derrière une porte ou sur support autoportant sans perçage.",
        ],
        ctaLabel: "Voir Posture Télétravail",
      },
      {
        id: "standing",
        label: "Soignants & Postes Debout",
        angle: "10°–16° Décharge Soir",
        duration: "8–12 min post-garde",
        problemTitle: "12 Heures Debout, Fatigue Lombaire & Jambes Lourdes",
        problemDesc: "Infirmiers, chirurgiens et enseignants subissent une gravité constante qui comprime les lombaires en fin de journée.",
        whyOthersFail: "S'allonger sur un canapé n'apporte aucune traction longitudinale douce.",
        evminovSolution: [
          "Position dorsale sans charge axiale qui soulage le bas du dos en minutes.",
          "Flexions douces des chevilles stimulant circulation et détente.",
          "Réglage d'angle en 5 secondes ultra-simple à manipuler.",
        ],
        ctaLabel: "Voir Confort Lombaire & Sciatique",
      },
      {
        id: "cervical",
        label: "Nuque, Épaules & Tactique",
        angle: "8°–12° Cervical / 18° Core",
        duration: "8–10 min/jour",
        problemTitle: "Raideur Dorsale Haute, Charge d'Équipement & Nuque Tendue",
        problemDesc: "Gilets lourds, trajets ou écrans créent des tensions chroniques entre les omoplates et dans le cou.",
        whyOthersFail: "Les colliers gonflables compriment la mâchoire sans corriger le dos.",
        evminovSolution: [
          "Boucle de Glisson en coton parfaitement alignée sur le plan à 8°–12°.",
          "Renforce les stabilisateurs cervicaux sans craquements brusques.",
          "Une station compacte pour nuque, dos et lombaires.",
        ],
        ctaLabel: "Voir Soin Cervical",
      },
    ],
  },
  uk: {
    badge: "Спорт та Щоденна Ергономіка",
    heading: "Відновлення Хребта для Атлетів, Офісу, Медиків та Активного Життя",
    subtitle: "Чому турніки, масажні роли та інверсійні столи не вирішують проблему — і як 10 хвилин під контрольованим кутом повертають легкість.",
    tablistAria: "Профілі відновлення хребта",
    whyShortfallLabel: "Чому Звичайні Засоби Не Працюють:",
    calcCta: "Розрахувати Мій Кут",
    stripHeading: "Автентична Бібліотека Вправ Євмінова",
    stripLabels: ["Тазовий Місток", "Бокова Симетрія", "Мобільність Попереку", "Пасивна Тяга", "Стабілізатори", "Задній Ланцюг", "Згиначі Стегна", "Грудний Відділ"],
    tabs: [
      {
        id: "athletes",
        label: "Атлети та Силовий Спорт",
        angle: "20°–35° Спортивний",
        duration: "12–15 хв після залу",
        problemTitle: "Компресія від Штанги після Станової Тяги, Присідань та CrossFit",
        problemDesc: "Важке осьове навантаження стискає диски й тримає розгиначі спини у спазмі 48–72 години. Вис на турніку напружує найширші м'язи й не дає попереку розслабитися.",
        whyOthersFail: "Турнік перевантажує плечі раніше, ніж розслабляється спина; рол масажує лише поверхневу фасцію.",
        evminovSolution: [
          "На пружній карпатській сосні м'язи спини вимикаються, а гравітація м'яко подовжує поперек.",
          "Поєднуйте декомпресію з кором без компресії (Широка модель до 150 кг і 206 см).",
          "Складається до 6 см уздовж стіни домашнього спортзалу.",
        ],
        ctaLabel: "Детальніше про Відновлення Атлетів",
      },
      {
        id: "desk",
        label: "Офіс та віддалена робота",
        angle: "12°–18° Щоденне відновлення",
        duration: "10 хв після роботи",
        problemTitle: "8+ Годин Сидіння, Затиснутий Псоас та «Офісна Шия»",
        problemDesc: "Тривале сидіння створює до 40% більший тиск на диски, ніж стояння, скорочує згиначі стегна й висуває шию вперед.",
        whyOthersFail: "Навіть дороге крісло не знімає накопичене за день гравітаційне стиснення.",
        evminovSolution: [
          "10 спокійних хвилин увечері розкривають грудну клітку, подовжують псоас і розвантажують L4–S1.",
          "М'яка Петля Гліссона в ПОДАРУНОК для делікатної витяжки шиї під 8°–12°.",
          "Кріпиться за дверима кабінету або ставиться на стійку без свердління.",
        ],
        ctaLabel: "Детальніше про Офісну Поставу",
      },
      {
        id: "standing",
        label: "Медики та Робота на Ногах",
        angle: "10°–16° Вечірня Витяжка",
        duration: "8–12 хв після зміни",
        problemTitle: "12 Годин на Ногах, Втома Попереку та Важкість у Ногах",
        problemDesc: "Медсестри, хірурги, кухарі та вчителі весь день відчувають вертикальне стиснення фасеткових суглобів попереку.",
        whyOthersFail: "Лежання на м'якому дивані не створює м'якої поздовжньої тяги для відновлення проміжків між хребцями.",
        evminovSolution: [
          "Положення без осьового навантаження за хвилини знімає вечірню скутість попереку.",
          "Плавні рухи стопами покращують кровообіг та заспокоюють нервову систему.",
          "Зручна зміна кута нахилу за 5 секунд під силу кожному.",
        ],
        ctaLabel: "Детальніше про Поперек та Ішіас",
      },
      {
        id: "cervical",
        label: "Шия, Плечі та Тактичні Навантаження",
        angle: "8°–12° Шия / 18° Кор",
        duration: "8–10 хв щодня",
        problemTitle: "Скутість Верхньої Спини, Спорядження та Шийна Напруга",
        problemDesc: "Важке спорядження, довге кермування чи ноутбук викликають хронічну напругу між лопатками й у шиї.",
        whyOthersFail: "Надувні коміри тиснуть на щелепу та ігнорують грудний відділ хребта.",
        evminovSolution: [
          "Бавовняна Петля Гліссона ідеально вирівнює шию під ультрам'яким кутом 8°–12°.",
          "Розвиває симетричну витривалість верхньої спини без різких хрустів.",
          "Одна компактна станція для шиї, грудного відділу та попереку.",
        ],
        ctaLabel: "Детальніше про Догляд за Шиєю",
      },
    ],
  },
  ru: {
    badge: "Спорт и Ежедневная Эргономика",
    heading: "Восстановление Позвоночника для Атлетов, Офиса, Медиков и Активной Жизни",
    subtitle: "Почему турники, роллы и инверсионные столы не решают проблему — и как 10 минут под контролируемым углом возвращают лёгкость.",
    tablistAria: "Профили восстановления позвоночника",
    whyShortfallLabel: "Почему Обычные Способы Не Работают:",
    calcCta: "Рассчитать Мой Угол",
    stripHeading: "Аутентичная Библиотека Упражнений Евминова",
    stripLabels: ["Тазовый Мостик", "Боковая Симметрия", "Подвижность Поясницы", "Пассивная Тяга", "Стабилизаторы", "Задняя Цепь", "Сгибатели Бедра", "Грудной Отдел"],
    tabs: [
      {
        id: "athletes",
        label: "Атлеты и Силовой Спорт",
        angle: "20°–35° Спортивный",
        duration: "12–15 мин после зала",
        problemTitle: "Компрессия от Штанги после Становой Тяги, Приседаний и CrossFit",
        problemDesc: "Тяжёлая осевая нагрузка сжимает диски и держит разгибатели спины в спазме 48–72 часа. Вис на турнике напрягает широчайшие и не даёт пояснице расслабиться.",
        whyOthersFail: "Турник утомляет плечи раньше, чем расслабляется спина; ролл массирует лишь поверхность.",
        evminovSolution: [
          "На упругой карпатской сосне мышцы спины отключаются, а гравитация мягко удлиняет поясницу.",
          "Сочетайте декомпрессию с кором без компрессии (Широкая модель до 150 кг и 206 см).",
          "Складывается до 6 см вдоль стены домашнего зала.",
        ],
        ctaLabel: "Подробнее о Восстановлении Атлетов",
      },
      {
        id: "desk",
        label: "Офис и удалённая работа",
        angle: "12°–18° Ежедневная разгрузка",
        duration: "10 мин после работы",
        problemTitle: "8+ Часов Сидения, Зажатый Псоас и «Офисная Шея»",
        problemDesc: "Длительное сидение создаёт до 40% большее давление на диски, чем стояние, укорачивает сгибатели бедра и выдвигает шею вперёд.",
        whyOthersFail: "Даже дорогое кресло не снимает накопленное за день гравитационное сжатие.",
        evminovSolution: [
          "10 спокойных минут вечером раскрывают грудную клетку, удлиняют псоас и разгружают L4–S1.",
          "Мягкая Петля Глиссона в ПОДАРОК для деликатной вытяжки шеи под 8°–12°.",
          "Крепится за дверью кабинета или ставится на стойку без сверления.",
        ],
        ctaLabel: "Подробнее об Офисной Осанке",
      },
      {
        id: "standing",
        label: "Медики и Работа на Ногах",
        angle: "10°–16° Вечерняя Вытяжка",
        duration: "8–12 мин после смены",
        problemTitle: "12 Часов на Ногах, Усталость Поясницы и Тяжесть в Ногах",
        problemDesc: "Медсёстры, хирурги, повара и учителя весь день испытывают вертикальное сжатие фасеточных суставов поясницы.",
        whyOthersFail: "Лежание на мягком диване не даёт мягкой продольной тяги для восстановления межпозвонковых промежутков.",
        evminovSolution: [
          "Положение без осевой нагрузки за минуты снимает вечернюю скованность поясницы.",
          "Плавные движения стопами улучшают кровообращение и успокаивают нервную систему.",
          "Удобная смена угла наклона за 5 секунд под силу каждому.",
        ],
        ctaLabel: "Подробнее о Пояснице и Ишиасе",
      },
      {
        id: "cervical",
        label: "Шея, Плечи и Тактика",
        angle: "8°–12° Шея / 18° Кор",
        duration: "8–10 мин ежедневно",
        problemTitle: "Скованность Верхней Спины, Снаряжение и Шейное Напряжение",
        problemDesc: "Тяжёлое снаряжение, долгое вождение или ноутбук вызывают хроническое напряжение между лопатками и в шее.",
        whyOthersFail: "Надувные воротники давят на челюсть и игнорируют грудной отдел позвоночника.",
        evminovSolution: [
          "Хлопковая Петля Глиссона выравнивает шею под ультрамягким углом 8°–12°.",
          "Развивает симметричную выносливость верхней спины без резких хрустов.",
          "Одна компактная станция для шеи, грудного отдела и поясницы.",
        ],
        ctaLabel: "Подробнее об Уходе за Шеей",
      },
    ],
  },
  de: {
    badge: "Leistung & Alltagsergonomie",
    heading: "Wirbelsäulen-Regeneration für Sportler, Büroarbeit, Pflegekräfte & Aktive",
    subtitle: "Warum Klimmzugstangen, Faszienrollen und extreme Inversionsbänke zu kurz greifen — und wie kalibrierte geneigte Entlastung in 10 Minuten neuen Rückenkomfort bringt.",
    tablistAria: "Zielgruppen-Profile für Wirbelsäulen-Regeneration",
    whyShortfallLabel: "Warum gängige Abkürzungen zu kurz greifen:",
    calcCta: "Meinen sicheren Winkel berechnen",
    stripHeading: "Authentische Evminov-Bewegungsbibliothek",
    stripLabels: ["Beckenbrücke", "Seitliche Symmetrie", "Lendenmobilität", "Passive Entlastung", "Bauchlage-Stabilisatoren", "Hintere Kette", "Hüftbeuger-Dehnung", "Brustwirbel-Flow"],
    tabs: [
      {
        id: "athletes",
        label: "Kraftsportler & Lifter",
        angle: "20°–35° Athletisch",
        duration: "12–15 Min. nach dem Training",
        problemTitle: "Langhantel-Kompression nach schwerem Kreuzheben, Kniebeugen & CrossFit",
        problemDesc: "Schwere axiale Lasten komprimieren die Lendenbandscheiben und halten die Rückenstrecker 48–72 Stunden angespannt. Hängen an der Klimmzugstange spannt Latissimus und Griff an — sodass die tiefe Rückenmuskulatur nicht wirklich loslässt.",
        whyOthersFail: "Klimmzugstangen ermüden Schultern, bevor der untere Rücken entspannt; Faszienrollen massieren nur die Oberfläche ohne echten Längszug.",
        evminovSolution: [
          "Liegen Sie gestützt auf federnder Karpaten-Kiefer, sodass die Rückenstrecker abschalten, während die Schwerkraft die Lendenwirbel sanft streckt.",
          "Kombinieren Sie Dekompression mit entlasteter Core-Aktivierung (Wide Heavy-Duty Modell bis 330 lbs / 150 kg & 2,06 m).",
          "Passt direkt an die Home-Gym-Wand — klappt zwischen den Einheiten auf 6 cm flach zusammen.",
        ],
        ctaLabel: "Sportregeneration entdecken",
      },
      {
        id: "desk",
        label: "Büro & Homeoffice",
        angle: "12°–18° Täglicher Reset",
        duration: "10 Min. nach Feierabend",
        problemTitle: "8+ Stunden Sitzkompression, verkürzte Hüftbeuger & Tech-Neck",
        problemDesc: "Langes Sitzen belastet die unteren Lendenbandscheiben bis zu 40% stärker als Stehen, verkürzt die Hüftbeuger (Psoas) und zieht Schultern sowie Halswirbelsäule nach vorn.",
        whyOthersFail: "Ergonomische Stühle verlangsamen das Zusammensacken, kehren aber die über 8 Stunden angesammelte axiale Kompression nicht um.",
        evminovSolution: [
          "10 ruhige Minuten am Abend öffnen die Brustfaszien, strecken den verkürzten Psoas und entlasten L4–S1.",
          "Inklusive gepolsterter Glisson-Schlinge GRATIS für sanfte 8°–12° Nacken- und Schulterentlastung.",
          "Passt ordentlich hinter eine Bürotür oder auf den bohrfreien Wohnungsständer.",
        ],
        ctaLabel: "Bürohaltung-Programm ansehen",
      },
      {
        id: "standing",
        label: "Pflege & Stehberufe",
        angle: "10°–16° Abend-Entlastung",
        duration: "8–12 Min. nach der Schicht",
        problemTitle: "12 Stunden auf harten Böden, Lendenmüdigkeit & schwere Beine",
        problemDesc: "Pflegekräfte, Chirurgen, Köche, Lehrkräfte und Verkäufer tragen die gesamte Schicht vertikale Schwerkraft, was Facettengelenke staucht und Beine abends schwer macht.",
        whyOthersFail: "Flaches Liegen auf dem Sofa erzeugt keinen sanften Längszug, um die natürlichen Wirbelabstände wiederherzustellen.",
        evminovSolution: [
          "Sofortige Rückenlage ohne axiale Last löst abendliche Lendensteifheit innerhalb weniger Minuten.",
          "Sanfte rhythmische Fußgelenksbewegungen fördern Durchblutung und ruhige Regeneration.",
          "Schnelle 5-Sekunden-Winkelverstellung für jeden mühelos nutzbar.",
        ],
        ctaLabel: "Lenden- & Ischias-Mobilität ansehen",
      },
      {
        id: "cervical",
        label: "Nacken, Schultern & Einsatz",
        angle: "8°–12° Nacken / 18° Core",
        duration: "8–10 Min. täglich",
        problemTitle: "Steifer oberer Rücken, Ausrüstungslast & Nackenverspannung",
        problemDesc: "Ob schwere Schutzwesten, langes Autofahren oder Laptop-Arbeit — chronische Spannung in Brustwirbelsäule und Nacken schränkt die Beweglichkeit ein.",
        whyOthersFail: "Aufblasbare Nackenkissen drücken oft ungleichmäßig auf den Kiefer und ignorieren die darunterliegende Brustwirbelhaltung.",
        evminovSolution: [
          "Die baumwollgepolsterte Glisson-Schlaufe richtet sich sauber auf der geneigten Ebene bei sanften 8°–12° aus.",
          "Stärkt symmetrische Stabilisatoren des oberen Rückens ohne Ruck oder gewaltsames Einrenken.",
          "Eine kompakte Station für Hals-, Brust- und Lendenwirbelsäule im ganzen Haushalt.",
        ],
        ctaLabel: "Nacken- & HWS-Pflege entdecken",
      },
    ],
  },
  pl: {
    badge: "Wydajność i Codzienna Ergonomia",
    heading: "Regeneracja Kręgosłupa dla Sportowców, Biura, Opieki Medycznej i Aktywnych",
    subtitle: "Dlaczego zwykłe drążki do podciągania, wałki piankowe i ławki inwersyjne zawodzą — i jak 10 minut odciążenia pod kątem przywraca komfort.",
    tablistAria: "Profile regeneracji kręgosłupa",
    whyShortfallLabel: "Dlaczego Powszechne Skróty Zawodzą:",
    calcCta: "Oblicz Swój Bezpieczny Kąt",
    stripHeading: "Autentyczna Biblioteka Ruchów Jewminowa",
    stripLabels: ["Mostek Miednicy", "Symetria Boczna", "Mobilność Lędźwi", "Bierne Odciążenie", "Stabilizatory", "Taśma Tylna", "Zginacze Bioder", "Przepływ Piersiowy"],
    tabs: [
      {
        id: "athletes",
        label: "Sportowcy Siłowi",
        angle: "20°–35° Sportowy",
        duration: "12–15 min po treningu",
        problemTitle: "Kompresja po Ciężkim Martwym Ciągu, Przysiadach i CrossFit",
        problemDesc: "Duże obciążenia osiowe ściskają krążki lędźwiowe i napinają prostowniki na 48–72 godziny. Zwis na drążku napina mięśnie najszersze i chwyt, nie pozwalając głębokim mięśniom naprawdę odpuścić.",
        whyOthersFail: "Zwis na drążku męczy barki zanim lędźwie się rozluźnią; wałek piankowy masuje jedynie powięź powierzchniową bez wydłużenia osiowego.",
        evminovSolution: [
          "Połóż się na sprężystej sośnie karpackiej, aby prostowniki mogły się wyłączyć, podczas gdy grawitacja łagodnie wydłuża lędźwie.",
          "Połącz dekompresję z odciążoną pracą core (model Wide Heavy-Duty do 150 kg i 206 cm wzrostu).",
          "Montuje się przy ścianie domowej siłowni — między sesjami składa się płasko do 6 cm.",
        ],
        ctaLabel: "Zobacz Regenerację Sportową",
      },
      {
        id: "desk",
        label: "Praca Biurowa i Zdalna",
        angle: "12°–18° Wieczorny Reset",
        duration: "10 min po pracy",
        problemTitle: "8+ Godzin Siedzenia, Przykurczone Zginacze Bioder i Szyja od Ekranu",
        problemDesc: "Długotrwałe siedzenie generuje do 40% większy nacisk na dolne krążki niż stanie, skracając zginacze bioder (psoas) oraz wysuwając barki i szyję do przodu.",
        whyOthersFail: "Fotele ergonomiczne spowalniają garbienie, ale nigdy nie odwracają osiowego ścisku zgromadzonego w ciągu 8 godzin pracy.",
        evminovSolution: [
          "10 spokojnych minut wieczorem otwiera powięź klatki, wydłuża zginacze bioder i odciąża segmenty L4–S1.",
          "Zawiera wyściełaną pętlę Glissona GRATIS do łagodnego rozluźnienia szyi i górnych pleców pod kątem 8°–12°.",
          "Mieści się dyskretnie za drzwiami gabinetu lub na stojaku wolnostojącym bez wiercenia.",
        ],
        ctaLabel: "Zobacz Program dla Biura",
      },
      {
        id: "standing",
        label: "Pielęgniarki i Praca Stojąca",
        angle: "10°–16° Wieczorna Ulga",
        duration: "8–12 min po zmianie",
        problemTitle: "12 Godzin na Twardych Podłogach, Zmęczenie Lędźwi i Ciężkość Nóg",
        problemDesc: "Pielęgniarki, lekarze, kucharze, nauczyciele i sprzedawcy znoszą pionową grawitację przez całą zmianę, co obciąża stawy międzywyrostkowe i męczy nogi.",
        whyOthersFail: "Leżenie na miękkiej kanapie nie zapewnia delikatnej trakcji wzdłużnej potrzebnej po 12 godzinach stania.",
        evminovSolution: [
          "Natychmiastowa pozycja na plecach z zerowym obciążeniem osiowym rozluźnia lędźwie w kilka minut.",
          "Łagodne rytmiczne ruchy stóp i ślizgi pod małym kątem wspierają krążenie i spokojną regenerację.",
          "Wygodna 5-sekundowa regulacja kąta ułatwia każdemu codzienną obsługę.",
        ],
        ctaLabel: "Zobacz Mobilność Lędźwi i Rwy",
      },
      {
        id: "cervical",
        label: "Szyja, Barki i Służby",
        angle: "8°–12° Szyja / 18° Core",
        duration: "8–10 min dziennie",
        problemTitle: "Sztywność Górnych Pleców, Ciężar Wyposażenia i Napięcie Szyi",
        problemDesc: "Od ciężkich kamizelek, długich dojazdów czy pracy przy laptopie — przewlekłe napięcie piersiowo-szyjne ogranicza ruchomość i promieniuje między łopatki.",
        whyOthersFail: "Dmuchane kołnierze szyjne często nierównomiernie uciskają żuchwę i pomijają ustawienie odcinka piersiowego.",
        evminovSolution: [
          "Bawełniana pętla Glissona pracuje równolegle do pochylonej deski pod bardzo łagodnym kątem 8°–12°.",
          "Buduje symetryczną wytrzymałość stabilizatorów górnych pleców bez szarpnięć i gwałtownego nastawiania.",
          "Jedna kompaktowa stacja obsługuje odcinek szyjny, piersiowy i lędźwiowy dla całej rodziny.",
        ],
        ctaLabel: "Zobacz Opiekę nad Odcinkiem Szyjnym",
      },
    ],
  },
  nl: {
    badge: "Prestaties & Dagelijkse Ergonomie",
    heading: "Rugherstel voor Sporters, Kantoorwerkers, Zorgverleners & Actieve Mensen",
    subtitle: "Waarom optrekstangen, foamrollers en extreme inversietafels tekortschieten — en hoe gekalibreerde hellende ontlasting in 10 minuten comfort herstelt.",
    tablistAria: "Doelgroepprofielen voor rugherstel",
    whyShortfallLabel: "Waarom Veelgebruikte Oplossingen Tekortschieten:",
    calcCta: "Bereken Uw Veilige Hoek",
    stripHeading: "Authentieke Evminov-Bewegingsbibliotheek",
    stripLabels: ["Bekkenbrug", "Zijdelingse Symmetrie", "Lumbale Mobiliteit", "Passieve Ontlasting", "Buikstabilisatoren", "Achterste Keten", "Heupbuiger-Release", "Thoracale Flow"],
    tabs: [
      {
        id: "athletes",
        label: "Krachtsporters & Lifters",
        angle: "20°–35° Sportief",
        duration: "12–15 min na training",
        problemTitle: "Haltercompressie na Zware Deadlifts, Squats & CrossFit",
        problemDesc: "Zware axiale belasting drukt lendenwervels samen en houdt rugstrekkers 48–72 uur gespannen. Hangen aan een optrekstang dwingt lats en grip tot spanning — zodat diepe rugspieren niet echt loslaten.",
        whyOthersFail: "Hangen aan een stang vermoeit schouders voordat de onderrug ontspant; een foamroller masseert alleen oppervlakkige fascie zonder echte lengtetractie.",
        evminovSolution: [
          "Lig ondersteund op veerkrachtig Karpatisch grenen zodat rugstrekkers uitschakelen terwijl zwaartekracht de onderrug zacht verlengt.",
          "Combineer decompressie met onbelaste core-activatie (Versterkt Breed model tot 150 kg & 2,06 m).",
          "Past direct aan de home-gym wand — klapt tussen trainingen plat op tot 6 cm.",
        ],
        ctaLabel: "Bekijk Sportherstel",
      },
      {
        id: "desk",
        label: "Kantoor- & Thuiswerkers",
        angle: "12°–18° Dagelijkse Reset",
        duration: "10 min na werktijd",
        problemTitle: "8+ Uur Zitcompressie, Strakke Heupbuigers & Tech-Neck",
        problemDesc: "Langdurig zitten geeft tot 40% meer druk op de onderste tussenwervelschijven dan staan, verkort heupbuigers (psoas) en trekt schouders en nek naar voren.",
        whyOthersFail: "Ergonomische stoelen vertragen inzakken, maar keren de gedurende 8 uur opgebouwde axiale compressie niet om.",
        evminovSolution: [
          "10 rustige avondminuten openen de borstfascie, verlengen verkorte psoas-spieren en ontlasten L4–S1.",
          "Inclusief GRATIS gevoerde Glisson-neklus voor zachte nek- en bovenrugontlasting op 8°–12°.",
          "Hangt netjes achter een kantoordeur of staat op de boorvrije vrijstaande standaard.",
        ],
        ctaLabel: "Bekijk Bureauhouding-programma",
      },
      {
        id: "standing",
        label: "Verpleegkundigen & Staand Werk",
        angle: "10°–16° Avondontlasting",
        duration: "8–12 min na dienst",
        problemTitle: "12 Uur op Harde Vloeren, Onderrugvermoeidheid & Zware Benen",
        problemDesc: "Verpleegkundigen, chirurgen, koks, docenten en winkelpersoneel doorstaan een hele dienst verticale zwaartekracht, wat facetgewrichten samendrukt.",
        whyOthersFail: "Plat op een zachte bank liggen geeft geen zachte lengtetractie om de natuurlijke tussenwervelruimte te herstellen.",
        evminovSolution: [
          "Directe rugligging zonder axiale belasting verlicht stijfheid in de onderrug binnen enkele minuten.",
          "Zachte ritmische enkelbewegingen op een milde helling stimuleren doorbloeding en herstel.",
          "Snelle 5-seconden hoekverstelling maakt aanpassen voor iedereen moeiteloos.",
        ],
        ctaLabel: "Bekijk Onderrug- & Ischiasmobiliteit",
      },
      {
        id: "cervical",
        label: "Nek, Schouders & Tactisch",
        angle: "8°–12° Nek / 18° Core",
        duration: "8–10 min per dag",
        problemTitle: "Stijve Bovenrug, Uitrustingslast & Nekspanning",
        problemDesc: "Of het nu gaat om zware vesten, lange autoritten of laptopwerk — chronische spanning in bovenrug en nek beperkt de mobiliteit.",
        whyOthersFail: "Opblaasbare nekkragen drukken vaak ongelijk op de kaak en negeren de onderliggende houding van de bovenrug.",
        evminovSolution: [
          "De katoenen Glisson-neklus volgt vloeiend het hellende vlak onder uiterst milde hoeken van 8°–12°.",
          "Bouwt symmetrisch uithoudingsvermogen van de bovenrug op zonder schokken of kraken.",
          "Eén compact station bedient nek, bovenrug en onderrug voor het hele huishouden.",
        ],
        ctaLabel: "Bekijk Nekverzorging",
      },
    ],
  },
};

function regionalizeHome1Text(str: string): string {
  if (!IS_EUROPE && !IS_UKRAINE) return str;
  const priceTag = IS_UKRAINE ? "У подарунок" : "€29";
  let out = str
    .replace(/\$49 Value/gi, `${priceTag} Included`)
    .replace(/\$49 de Valor/gi, `Incluido (${priceTag})`)
    .replace(/Valeur 49 \$/gi, `Inclus (${priceTag})`)
    .replace(/\$49 Waarde/gi, `Gratis (${priceTag})`)
    .replace(/49 \$ Wert|Wert 49 \$|\$49 Wert/gi, `Gratis (${priceTag})`)
    .replace(/Wartość \$49|wartość 49 \$/gi, `Gratis (${priceTag})`)
    .replace(/\(\$49\)|\(49\s*\$\)/g, IS_UKRAINE ? "(У подарунок)" : "(€29)")
    .replace(/4'0" to 6'9"|4'0″ to 6'9″/g, "122 to 206 cm");
  if (IS_UKRAINE) {
    out = out
      .replace(/Монтаж 16" або Стійка/g, "Цегла / Бетон чи Стійка")
      .replace(/Монтаж 16" или Стойка/g, "Кирпич / Бетон или Стойка")
      .replace(/1 стійка або без свердління/g, "На стіну або стійку 5 000 ₴")
      .replace(/1 стойка или без сверления/g, "На стену или стойку 5 000 ₴")
      .replace(/HSA\/FSA \([а-яА-Яa-zA-Zіїєґ\s]+\)/g, "Офіційна гарантія • ФОП")
      .replace(/HSA\/FSA/g, "Гарантія виробника")
      .replace(/\s*\(~\$?318\s*HSA\)/g, "")
      .replace(/Від \$455 USD|От \$455 USD/g, "Від 9 550 ₴")
      .replace(/\$455 USD|\$455/g, "9 550 ₴")
      .replace(/\$350–\$600/g, "14 000–25 000 ₴")
      .replace(/\$4,?000–\$12,?000\+/g, "45 000–120 000+ ₴")
      .replace(/Glendale, California|Glendale, CA|Глендейл[а-яієї']*, Каліфорнія|Глендейл[а-я]*, Калифорния/gi, "Київ (Україна)")
      .replace(/усіх 50 штатів США|всіх 50 штатів США|всех 50 штатов США/gi, "всієї України")
      .replace(/\+\$65 USD|\+\$65/g, "")
      .replace(/\$0/g, "0 ₴");
  } else if (IS_EUROPE) {
    out = out
      .replace(/16" Wall & Renter Setup/g, "Brick / Concrete & Stand")
      .replace(/Single stud or no-drill stand/g, "Masonry anchors or €100 stand")
      .replace(/Montaje 16" o Sin Taladro/g, "Ladrillo/Hormigón o Soporte")
      .replace(/1 viga o soporte independiente/g, "Anclaje o soporte €100")
      .replace(/Fixation 16" ou Sans Perçage/g, "Brique/Béton ou Support")
      .replace(/1 montant ou support libre/g, "Chevilles ou support 100 €")
      .replace(/16"-Wand oder Ständer/g, "Beton/Ziegel oder Ständer")
      .replace(/1 Holzständer oder bohrfrei/g, "Schwerlastdübel oder €100")
      .replace(/Montaż 16" lub Stojak/g, "Cegła/Beton lub Stojak")
      .replace(/1 belka lub bez wiercenia/g, "Kotwy lub stojak €100")
      .replace(/16" stijl of boorvrije voet/g, "Betonanker of €100 standaard")
      .replace(/Монтаж 16" або Стійка/g, "Цегла/Бетон або Стійка")
      .replace(/1 стійка або без свердління/g, "Анкери або стійка €100")
      .replace(/Монтаж 16" или Стойка/g, "Кирпич/Бетон или Стойка")
      .replace(/1 стойка или без сверления/g, "Анкеры или стойка €100")
      .replace(/Éligible HSA\/FSA \(LMN\)/g, "0% droits UE • HS 9506.91")
      .replace(/HSA\/FSA \([^)]+\)|HSA\/FSA/g, "0% EU Duty • HS 9506.91")
      .replace(/\s*\(~(?:318\s*\$|\$?318)\s*HSA\)/g, "")
      .replace(/Ab \$455 USD/g, "Ab €195 EUR")
      .replace(/From \$455 USD/g, "From €195 EUR")
      .replace(/Desde \$455 USD/g, "Desde €195 EUR")
      .replace(/Dès 455 \$ USD/g, "Dès 195 € EUR")
      .replace(/Od \$455 USD/g, "Od €195 EUR")
      .replace(/Vanaf \$455 USD/g, "Vanaf €195 EUR")
      .replace(/Від \$455 USD/g, "Від €195 EUR")
      .replace(/От \$455 USD/g, "От €195 EUR")
      .replace(/\$455 USD|\$455|455 \$ US|455 \$/g, "€195")
      .replace(/\$350–\$600|350–600 \$/g, "€320–€550")
      .replace(/\$4,?000–\$12,?000\+|4 000–12 000 \$/g, "€3,200–€9,500+")
      .replace(/Glendale, Kalifornien|Glendale, Californie|Glendale, California|Glendale, CA|Глендейл[а-яієї']*, Каліфорнія|Глендейл[а-я]*, Калифорния/gi, "EU Direct")
      .replace(/in alle 50 US-Bundesstaaten|for all 50 US states|to all 50 US states|a los 50 estados de EE\. UU\.|\(50 États US\)|do 50 stanów USA|in de 50 Amerikaanse staten/gi, "across the EU (27) & UK")
      .replace(/\(CA Express\)/g, "(EU Courier)")
      .replace(/\$0/g, "€0")
      .replace(/\+\$65/g, "+€60");
  }
  return out;
}

function mapHome1Deep<T>(val: T): T {
  if (typeof val === "string") return regionalizeHome1Text(val) as unknown as T;
  if (Array.isArray(val)) return val.map((item) => mapHome1Deep(item)) as unknown as T;
  if (val && typeof val === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(val as Record<string, unknown>)) {
      out[k] = mapHome1Deep(v);
    }
    return out as T;
  }
  return val;
}

export const HERO_GALLERY_COPY: Record<Locale, HeroGalleryCopy> =
  !IS_EUROPE && !IS_UKRAINE
    ? BASE_HERO_GALLERY_COPY
    : mapHome1Deep(BASE_HERO_GALLERY_COPY);

export const PATHWAYS_ITEMS: Record<Locale, PathwayCardCopy[]> =
  !IS_EUROPE && !IS_UKRAINE
    ? BASE_PATHWAYS_ITEMS
    : mapHome1Deep(BASE_PATHWAYS_ITEMS);

export const INVERSION_VISUAL_COPY: Record<Locale, InversionVisualCopy> =
  !IS_EUROPE && !IS_UKRAINE
    ? BASE_INVERSION_VISUAL_COPY
    : mapHome1Deep(BASE_INVERSION_VISUAL_COPY);

export const HOME_MATRIX_COPY: Record<Locale, HomeMatrixCopy> =
  !IS_EUROPE && !IS_UKRAINE
    ? BASE_HOME_MATRIX_COPY
    : mapHome1Deep(BASE_HOME_MATRIX_COPY);

export const GLOBAL_ROI_COPY: Record<Locale, GlobalRoiCopy> =
  !IS_EUROPE && !IS_UKRAINE
    ? BASE_GLOBAL_ROI_COPY
    : mapHome1Deep(BASE_GLOBAL_ROI_COPY);
