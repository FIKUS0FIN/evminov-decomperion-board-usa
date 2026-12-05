import { Locale } from "@/i18n/types";
import { IS_CANADA, IS_EUROPE, IS_UKRAINE } from "@/lib/region-config";

export interface ProductGalleryImage {
  url: string;
  label: string;
  localizedLabels?: Partial<Record<Locale, string>>;
}

export interface ProductItem {
  id: string;
  slug: string;
  sku: string;
  category: "board" | "accessory";
  boardType: "solid" | "folding-2" | "folding-3" | "wide" | "alder" | "stand";
  name: string;
  localizedNames: Record<Locale, string>;
  badge: string;
  subtitle: string;
  keyFeature: string;
  directPriceUsd: number;
  expressPriceUsd: number;
  wideDirectPriceUsd: number;
  wideExpressPriceUsd: number;
  wideSurchargeUsd: number;
  standIncluded: boolean;
  standOptional: boolean;
  standAddUsd: number;
  weightLimitLbs: number;
  wideWeightLimitLbs: number;
  heightLimitLabel: string;
  boardWeightLabel: string;
  material: string;
  construction: string;
  mobility: string;
  inclineRange: string;
  foldedDepth: string;
  includes: string[];
  finishes: string[];
  image: string;
  galleryImages: ProductGalleryImage[];
  popular: boolean;
  faqs: Array<{ q: string; a: string }>;
}

export function getProductPrice(
  product: ProductItem,
  width: "standard" | "wide",
  shipping: "direct" | "express"
): number {
  if (width === "wide") {
    return shipping === "express"
      ? product.wideExpressPriceUsd
      : product.wideDirectPriceUsd;
  }
  return shipping === "express"
    ? product.expressPriceUsd
    : product.directPriceUsd;
}

export type OfficialAccessoryId =
  | "ladder-stand-4pc"
  | "mounting-hooks"
  | "carry-case-2bag-3pc"
  | "carry-case-1bag-2pc"
  | "carry-case-ladder-stand"
  | "wall-panel-standard-2pc"
  | "wall-panel-wide-2pc"
  | "rubber-tips-legs"
  | "wall-panel-solid-standard"
  | "wall-panel-solid-wide";

export const STAND_PRICE = IS_UKRAINE ? 5000 : IS_EUROPE ? 100 : IS_CANADA ? 395 : 275;
export const HOOKS_PRICE = IS_UKRAINE ? 755 : IS_EUROPE ? 17 : IS_CANADA ? 50 : 35;
export const CARRY_CASE_PRICE = IS_UKRAINE ? 2450 : IS_EUROPE ? 50 : IS_CANADA ? 150 : 105;
export const LADDER_CASE_PRICE = IS_UKRAINE ? 2450 : IS_EUROPE ? 45 : IS_CANADA ? 130 : 90;
export const RUBBER_TIPS_PRICE = IS_UKRAINE ? 550 : IS_EUROPE ? 12 : IS_CANADA ? 35 : 25;
export const WALL_PANEL_STD_PRICE = IS_UKRAINE ? 3900 : IS_EUROPE ? 80 : IS_CANADA ? 220 : 155;
export const WALL_PANEL_WIDE_PRICE = IS_UKRAINE ? 4250 : IS_EUROPE ? 87 : IS_CANADA ? 250 : 175;
export const WALL_PANEL_SOLID_STD_PRICE = IS_UKRAINE ? 3600 : 75;
export const WALL_PANEL_SOLID_WIDE_PRICE = IS_UKRAINE ? 3750 : 78;

export interface OfficialAccessory {
  id: OfficialAccessoryId;
  sku: string;
  priceUsd: number;
  priceUsdBase: number;
  priceCad: number;
  priceEur: number;
  priceUah: number;
  image: string;
  compatibleWith:
    | "all"
    | "1-piece-solid-board"
    | "2-piece-full-board"
    | "3-piece-travel-board"
    | "2-piece-folding-board";
  tag: Record<Locale, string>;
  name: Record<Locale, string>;
  spec: Record<Locale, string>;
  desc: Record<Locale, string>;
}

const BASE_OFFICIAL_ACCESSORIES: OfficialAccessory[] = [
  {
    id: "ladder-stand-4pc",
    sku: "EV-STAND-4PC-123",
    priceUsd: STAND_PRICE,
    priceUsdBase: 275,
    priceCad: 395,
    priceEur: 100,
    priceUah: 5000,
    image: "/images/accessories/ladder-stand-4parts-cutout.png",
    compatibleWith: "all",
    tag: {
      en: "4-Piece Demountable • Max 123 cm",
      es: "Desmontable 4 Piezas • Máx. 123 cm",
      fr: "Démontable 4 Pièces • Max 123 cm",
      de: "4-teilig Zerlegbar • Max. 123 cm",
      pl: "4-częściowy składany • Maks. 123 cm",
      nl: "4-delig demontabel • Max. 123 cm",
      uk: "Розбірна з 4 частин • Макс. 123 см",
      ru: "Разборная из 4 частей • Макс. 123 см",
    },
    name: {
      en: "4-Piece Demountable Ladder Stand (Max 123 cm)",
      es: "Soporte-Escalera Desmontable de 4 Piezas (Máx. 123 cm)",
      fr: "Support-Échelle Démontable 4 Pièces (Max 123 cm)",
      de: "4-teiliger Zerlegbarer Leiterständer (Max. 123 cm)",
      pl: "4-częściowy rozkładany stojak drabinkowy (maks. 123 cm)",
      nl: "4-delige demontabele ladderstandaard (max. 123 cm)",
      uk: "Стійка-драбинка розбірна з 4 частин (макс. 123 см)",
      ru: "Стойка-лесенка разборная из 4 частей (макс. 123 см)",
    },
    spec: {
      en: "Fits Standard (26 cm) & Reinforced Wide (30 cm) Evminov Boards • Zero wall drilling",
      es: "Compatible con modelos Estándar (26 cm) y Reforzado (30 cm) • Sin perforar paredes",
      fr: "Compatible Standard (26 cm) et Large Renforcé (30 cm) • Zéro perçage mural",
      de: "Für Standard (26 cm) & Verstärkt (30 cm) Evminov Boards • Ohne Wandbohren",
      pl: "Do desek Evminova Standard (26 cm) i Wzmocnionej Szerokiej (30 cm) • Bez wiercenia w ścianie",
      nl: "Geschikt voor Standaard (26 cm) & Versterkte Brede (30 cm) Evminov Boards • Zonder boren",
      uk: "Для стандартної (26 см) та посиленої (30 см) моделі Профілактора Євмінова",
      ru: "Для стандартной (26 см) и усиленной (30 см) модели Профилактора Евминова",
    },
    desc: {
      en: "Freestanding 4-part demountable wooden ladder stand (max height 123 cm / 48.4\") engineered for both Standard 26 cm and Reinforced Wide 30 cm Evminov Boards.",
      es: "Soporte-escalera independiente desmontable en 4 partes (altura máx. 123 cm) para tablas Evminov Estándar (26 cm) y Reforzadas (30 cm).",
      fr: "Support-échelle autoportant démontable en 4 pièces (hauteur max 123 cm) compatible avec les planches Evminov Standard (26 cm) et Larges (30 cm).",
      de: "Freistehender 4-teiliger zerlegbarer Leiterständer (max. Höhe 123 cm) für Standard- (26 cm) und verstärkte (30 cm) Evminov Boards.",
      pl: "Wolnostojący, 4-częściowy drewniany stojak drabinkowy (maks. wysokość 123 cm) zaprojektowany zarówno dla desek Evminova Standard (26 cm), jak i Wzmocnionych Szerokich (30 cm) — bez wiercenia w ścianie.",
      nl: "Vrijstaande 4-delige demontabele houten ladderstandaard (max. hoogte 123 cm), ontworpen voor zowel Standaard (26 cm) als Versterkte Brede (30 cm) Evminov Boards.",
      uk: "Розбірна підлогова стійка-драбинка з 4 частин (макс. висота 123 см) для стандартної (26 см) і посиленої (30 см) моделі Профілактора Євмінова без свердління стін.",
      ru: "Разборная напольная стойка-лесенка из 4 частей (макс. высота 123 см) для стандартной (26 см) и усиленной (30 см) модели Профилактора Евминова без сверления стен.",
    },
  },
  {
    id: "mounting-hooks",
    sku: "EV-HOOKS-LADDER",
    priceUsd: HOOKS_PRICE,
    priceUsdBase: 35,
    priceCad: 50,
    priceEur: 17,
    priceUah: 755,
    image: "/images/accessories/mounting-hook-cutout.png",
    compatibleWith: "all",
    tag: {
      en: "Stand & Swedish Wall",
      es: "Soporte y Espaldera",
      fr: "Support & Espalier",
      de: "Ständer & Sprossenwand",
      pl: "Do stojaka i drabinki",
      nl: "Standaard & wandrek",
      uk: "Для стійки та шведської стінки",
      ru: "Для стойки и шведской стенки",
    },
    name: {
      en: "Evminov Board Mounting Hooks",
      es: "Ganchos de Montaje para Tabla Evminov",
      fr: "Crochets de Fixation pour Planche Evminov",
      de: "Befestigungshaken für Evminov Board",
      pl: "Haki montażowe do deski Evminova",
      nl: "Montagehaken voor Evminov Board",
      uk: "Гачки для Профілактора Євмінова",
      ru: "Крючки для Профилактора Евминова",
    },
    spec: {
      en: "Heavy-duty steel hooks for Ladder Stand or Swedish Wall rungs",
      es: "Ganchos de acero para fijar en soporte-escalera o espaldera sueca",
      fr: "Crochets acier robustes pour support-échelle ou espalier suédois",
      de: "Robuste Stahlhaken für Leiterständer oder Sprossenwand",
      pl: "Wytrzymałe haki stalowe do stojaka lub szczebli drabinki gimnastycznej",
      nl: "Robuuste stalen haken voor ladderstandaard of Zweedse wandrekspijlen",
      uk: "Для надійного кріплення на стійку-драбинку або шведську стінку",
      ru: "Для надёжного крепления на стойку-лесенку или на шведскую стенку",
    },
    desc: {
      en: "Precision-formed steel mounting hooks that lock your Evminov Board onto any rung of the 4-Piece Ladder Stand or a home Swedish Wall for fast angle changes.",
      es: "Ganchos metálicos de precisión para fijar la tabla Evminov a cualquier peldaño del soporte-escalera o espaldera sueca y cambiar el ángulo al instante.",
      fr: "Crochets en acier de précision permettant d'accrocher la planche Evminov sur le support-échelle ou un espalier suédois pour changer d'angle rapidement.",
      de: "Präzisions-Stahlhaken zum sicheren Einhängen des Evminov Boards an Leiterständer oder Sprossenwand für schnelle Winkelwechsel.",
      pl: "Precyzyjnie profilowane stalowe haki montażowe blokujące deskę Evminova na dowolnym szczeblu 4-częściowego stojaka lub domowej drabinki gimnastycznej w celu szybkiej zmiany kąta.",
      nl: "Nauwkeurig gevormde stalen montagehaken waarmee u het Evminov Board stevig op elke sport van de 4-delige ladderstandaard of een Zweeds wandrek klikt voor snelle hoekwissels.",
      uk: "Посилені сталеві гачки для фіксації Профілактора Євмінова на перекладинах стійки-драбинки або шведської стінки для швидкої зміни кута нахилу.",
      ru: "Усиленные стальные крючки для крепления Профилактора Евминова на перекладины стойки-лесенки или шведской стенки для быстрой смены угла наклона.",
    },
  },
  {
    id: "carry-case-2bag-3pc",
    sku: "EV-CASE-2BAG-3PC",
    priceUsd: CARRY_CASE_PRICE,
    priceUsdBase: 105,
    priceCad: 150,
    priceEur: 50,
    priceUah: 2450,
    image: "/images/accessories/carrying-case-2bag-cutout.png",
    compatibleWith: "3-piece-travel-board",
    tag: {
      en: "2-Bag Set • For 3-Piece Board",
      es: "Set 2 Bolsas • Para Tabla 3 Piezas",
      fr: "Lot 2 Sacs • Pour Planche 3 Pièces",
      de: "2-Taschen-Set • Für 3-teiliges Board",
      pl: "Zestaw 2 toreb • Do deski 3-częściowej",
      nl: "2-delige tassenset • Voor 3-delig Board",
      uk: "Комплект 2 сумки • Для 3-секційної",
      ru: "Комплект 2 сумки • Для 3-секционной",
    },
    name: {
      en: "2-Bag Protective Carry Case Set (3-Piece Board)",
      es: "Set de 2 Fundas Protectoras (Tabla de 3 Piezas)",
      fr: "Ensemble 2 Housses de Transport (Planche 3 Pièces)",
      de: "2-teiliges Tragetaschen-Set (3-teiliges Board)",
      pl: "Zestaw 2 pokrowców transportowych (deska 3-częściowa)",
      nl: "2-delige beschermende draagtassenset (3-delig Board)",
      uk: "Комплект чохлів із двох сумок для Профілактора Євмінова",
      ru: "Комплект чехлов из двух сумок для Профилактора Евминова",
    },
    spec: {
      en: "2 fitted heavy-duty carry bags for the 3-Piece (230–245 cm) board & carriage",
      es: "2 bolsas reforzadas para las secciones de la tabla de 3 piezas y carro",
      fr: "2 sacs robustes adaptés aux 3 sections (230–245 cm) et au chariot",
      de: "2 passgenaue Taschen für 3-teilige Paneele (230–245 cm) & Schlitten",
      pl: "2 dopasowane, wytrzymałe torby na 3-częściową deskę (230–245 cm) i wózek",
      nl: "2 op maat gemaakte stevige draagtassen voor het 3-delige Board (230–245 cm) & slede",
      uk: "2 міцні сумки для 3-секційного Профілактора (230–245 см) та каретки",
      ru: "2 прочные сумки для 3-секционного Профилактора (230–245 см) и каретки",
    },
    desc: {
      en: "Durable 2-bag protective case set specifically tailored for storing and transporting the 3-Piece Folding Evminov Board (230–245 cm) plus sliding carriage.",
      es: "Set resistente de 2 bolsas diseñado a medida para guardar y transportar la tabla Evminov plegable de 3 piezas (230–245 cm) y su carro.",
      fr: "Ensemble de 2 housses résistantes sur mesure pour ranger et transporter la planche Evminov 3 pièces (230–245 cm) et son chariot.",
      de: "Strapazierfähiges 2-Taschen-Set passgenau für Lagerung und Transport des 3-teiligen Evminov Boards (230–245 cm) inklusive Schlitten.",
      pl: "Wytrzymały zestaw 2 toreb ochronnych uszytych specjalnie do przechowywania i transportu 3-częściowej składanej deski Evminova (230–245 cm) wraz z przesuwnym wózkiem.",
      nl: "Duurzame 2-delige beschermende tassenset op maat gemaakt voor het opbergen en vervoeren van het 3-delige opvouwbare Evminov Board (230–245 cm) inclusief slede.",
      uk: "Міцний комплект із двох захисних сумок, пошитий спеціально для зручного зберігання та транспортування 3-секційного Профілактора Євмінова (230–245 см) і каретки.",
      ru: "Прочный комплект из двух защитных сумок, сшитый специально для удобного хранения и перевозки 3-секционного Профилактора Евминова (230–245 см) и каретки.",
    },
  },
  {
    id: "carry-case-1bag-2pc",
    sku: "EV-CASE-1BAG-2PC",
    priceUsd: CARRY_CASE_PRICE,
    priceUsdBase: 105,
    priceCad: 150,
    priceEur: 50,
    priceUah: 2450,
    image: "/images/authentic/protective-2bag-travel-set.jpg",
    compatibleWith: "2-piece-folding-board",
    tag: {
      en: "1 Bag • For 2-Piece Board",
      es: "1 Bolsa • Para Tabla 2 Piezas",
      fr: "1 Sac • Pour Planche 2 Pièces",
      de: "1 Tasche • Für 2-teiliges Board",
      pl: "1 torba • Do deski 2-częściowej",
      nl: "1 tas • Voor 2-delig Board",
      uk: "1 сумка • Для 2-секційної дошки",
      ru: "1 сумка • Для 2-секционной доски",
    },
    name: {
      en: "Single Carry Case Bag (2-Piece Spine Toothbrush Board)",
      es: "Funda Individual de Transporte (Tabla de 2 Piezas)",
      fr: "Housse de Transport Individuelle (Planche 2 Pièces)",
      de: "Einzel-Tragetasche (2-teiliges Board)",
      pl: "Pojedynczy pokrowiec transportowy (deska 2-częściowa)",
      nl: "Enkele draagtas (2-delig Evminov Board)",
      uk: "Чохол для 2-секційної дошки «Зубна щітка» (одна сумка)",
      ru: "Чехол для 2-секционной доски «Зубная щётка» (одна сумка)",
    },
    spec: {
      en: "1 fitted protective bag tailored for the 2-Piece Evminov Board",
      es: "1 bolsa protectora a medida para la tabla plegable de 2 piezas",
      fr: "1 sac de protection ajusté pour la planche pliable 2 pièces",
      de: "1 passgenaue Schutztasche für das 2-teilige Evminov Board",
      pl: "1 dopasowana torba ochronna do kompaktowej 2-częściowej deski Evminova",
      nl: "1 op maat gemaakte beschermtas voor het 2-delige Evminov Board",
      uk: "1 міцна сумка-чохол для компактної 2-секційної дошки",
      ru: "1 прочная сумка-чехол для компактной 2-секционной доски",
    },
    desc: {
      en: "Dedicated single protective carry bag with reinforced handles designed specifically for the 2-Piece Folding Evminov Board (\"Spine Toothbrush\" compact model).",
      es: "Bolsa protectora individual con asas reforzadas diseñada específicamente para el modelo compacto plegable de 2 piezas.",
      fr: "Housse de transport individuelle avec poignées renforcées conçue spécialement pour la planche Evminov pliable en 2 pièces.",
      de: "Passgenaue Einzel-Schutztasche mit verstärkten Griffen speziell für das kompakte 2-teilige Evminov Board.",
      pl: "Dedykowana pojedyncza torba ochronna ze wzmocnionymi uchwytami, zaprojektowana specjalnie dla kompaktowej 2-częściowej deski Evminova („Szczoteczka do kręgosłupa”).",
      nl: "Speciale enkele beschermende draagtas met verstevigde handgrepen, ontworpen voor het compacte 2-delige opvouwbare Evminov Board.",
      uk: "Окрема захисна сумка-чохол із посиленими ручками, розроблена спеціально для 2-секційної моделі «Зубна щітка для хребта».",
      ru: "Отдельная защитная сумка-чехол с усиленными ручками, разработанная специально для 2-секционной модели «Зубная щётка для позвоночника».",
    },
  },
  {
    id: "wall-panel-standard-2pc",
    sku: "EV-WALL-PANEL-26",
    priceUsd: WALL_PANEL_STD_PRICE,
    priceUsdBase: 155,
    priceCad: 220,
    priceEur: 80,
    priceUah: 3900,
    image: "/images/accessories/wall-panel-2piece-light.png",
    compatibleWith: "3-piece-travel-board",
    tag: {
      en: "2-Piece Panel • Standard 26 cm",
      es: "Panel 2 Piezas • Estándar 26 cm",
      fr: "Panneau 2 Pièces • Standard 26 cm",
      de: "2-teilig • Standard 26 cm",
      pl: "2-częściowy panel • Standard 26 cm",
      nl: "2-delig paneel • Standaard 26 cm",
      uk: "З 2 частин • Стандарт 26 см",
      ru: "Из 2 частей • Стандарт 26 см",
    },
    name: {
      en: "2-Piece Wall Protection Panel (Standard 26 cm Board)",
      es: "Panel Protector de Pared en 2 Piezas (Tabla Estándar 26 cm)",
      fr: "Panneau de Protection Mural 2 Pièces (Standard 26 cm)",
      de: "2-teilige Wandschutzplatte (Standard 26 cm Board)",
      pl: "2-częściowy panel ochronny na ścianę (deska Standard 26 cm)",
      nl: "2-delig wandbeschermingspaneel (Standaard 26 cm Board)",
      uk: "Захисна панель на стіну з 2 частин (для стандартного 26 см)",
      ru: "Защитная панель на стену из 2 частей (для стандартного 26 см)",
    },
    spec: {
      en: "2-part wall shield that protects drywall & paint behind Standard 26 cm boards",
      es: "Escudo mural de 2 piezas que protege pintura y drywall tras la tabla estándar 26 cm",
      fr: "Protection murale 2 pièces contre les traces de chaussures/chaîne (modèle 26 cm)",
      de: "2-teiliger Wandschutz für Tapete & Trockenbau hinter Standard 26 cm Boards",
      pl: "2-częściowa osłona ścienna chroniąca tynk i farbę za deską Standard 26 cm",
      nl: "2-delig wandscherm dat stucwerk en verf beschermt achter Standaard 26 cm Boards",
      uk: "Захищає стіну та шпалери в зоні контакту для стандартного Профілактора (26 см)",
      ru: "Защищает стену и обои в зоне контакта для стандартного Профилактора (26 см)",
    },
    desc: {
      en: "Two-piece wooden protective wall shield mounted behind your Standard 26 cm Evminov Board to keep drywall, wallpaper, and paint spotless during angle changes and daily workouts.",
      es: "Panel protector de pared en 2 piezas que mantiene intactos tu pared, pintura o papel tapiz detrás del modelo Estándar de 26 cm.",
      fr: "Panneau mural protecteur en 2 pièces qui préserve vos murs et cloisons derrière votre planche Evminov Standard 26 cm.",
      de: "Zweiteilige Wandschutzplatte hinter dem Standard 26 cm Evminov Board — schützt Wandfarbe und Tapete zuverlässig im täglichen Training.",
      pl: "Dwuczęściowy drewniany panel ochronny montowany na ścianie za standardową deską Evminova (26 cm) — chroni ścianę, tapetę i farbę podczas zmiany kąta i codziennych ćwiczeń.",
      nl: "Tweedelig houten beschermingspaneel voor aan de muur achter uw Standaard 26 cm Evminov Board — beschermt gipsplaat, behang en verf tijdens dagelijkse trainingen.",
      uk: "Двосекційна захисна панель на стіну спеціально для стандартного Профілактора Євмінова (26 см) — зберігає шпалери й фарбу в ідеальному стані під час щоденних занять.",
      ru: "Защитная панель на стену из двух частей для стандартного Профилактора Евминова (26 см) — бережёт обои и покраску стены при смене углов и ежедневных занятиях.",
    },
  },
  {
    id: "wall-panel-wide-2pc",
    sku: "EV-WALL-PANEL-30",
    priceUsd: WALL_PANEL_WIDE_PRICE,
    priceUsdBase: 175,
    priceCad: 250,
    priceEur: 87,
    priceUah: 4250,
    image: "/images/accessories/wall-panel-2piece-dark-home.png",
    compatibleWith: "3-piece-travel-board",
    tag: {
      en: "2-Piece Panel • Wide 30 cm",
      es: "Panel 2 Piezas • Ancha 30 cm",
      fr: "Panneau 2 Pièces • Large 30 cm",
      de: "2-teilig • Breit 30 cm",
      pl: "2-częściowy panel • Szeroka 30 cm",
      nl: "2-delig paneel • Breed 30 cm",
      uk: "З 2 частин • Широка 30 см",
      ru: "Из 2 частей • Широкая 30 см",
    },
    name: {
      en: "2-Piece Wall Protection Panel (Reinforced Wide 30 cm Board)",
      es: "Panel Protector de Pared en 2 Piezas (Tabla Reforzada 30 cm)",
      fr: "Panneau de Protection Mural 2 Pièces (Large Renforcé 30 cm)",
      de: "2-teilige Wandschutzplatte (Verstärktes 30 cm Board)",
      pl: "2-częściowy panel ochronny na ścianę (deska Wzmocniona 30 cm)",
      nl: "2-delig wandbeschermingspaneel (Versterkt Breed 30 cm Board)",
      uk: "Захисна панель на стіну з 2 частин (для широкого 30 см)",
      ru: "Защитная панель на стену из 2 частей (для широкого 30 см)",
    },
    spec: {
      en: "Extra-wide 2-part wall shield tailored for Reinforced Wide 30 cm Evminov Boards",
      es: "Escudo mural extra ancho en 2 piezas para el modelo Reforzado de 30 cm",
      fr: "Protection murale extra-large en 2 pièces pour planche Large Renforcée 30 cm",
      de: "Extra breiter 2-teiliger Wandschutz für verstärkte 30 cm Evminov Boards",
      pl: "Poszerzona 2-częściowa osłona ścienna dopasowana do deski Wzmocnionej Szerokiej 30 cm",
      nl: "Extra breed 2-delig wandscherm op maat voor Versterkte Brede 30 cm Evminov Boards",
      uk: "Посилена широка 2-секційна панель на стіну для Профілактора шириною 30 см",
      ru: "Широкая защитная панель на стену из 2 частей для усиленного Профилактора 30 см",
    },
    desc: {
      en: "Two-piece wide protective wall shield sized specifically for Reinforced Wide 30 cm Evminov Boards — protects drywall and paint from scuffs and cable contact.",
      es: "Panel protector de pared extra ancho en 2 piezas diseñado a medida para el modelo Reforzado de 30 cm.",
      fr: "Panneau mural protecteur extra-large en 2 pièces spécialement dimensionné pour les modèles Renforcés 30 cm.",
      de: "Zweiteilige extra breite Wandschutzplatte speziell für das verstärkte 30 cm Evminov Board — schützt zuverlässig vor Abrieb.",
      pl: "Dwuczęściowy szeroki panel ochronny dopasowany specjalnie do deski Wzmocnionej Szerokiej 30 cm — chroni ścianę i farbę przed otarciami i kontaktem z linką.",
      nl: "Tweedelig breed wandbeschermingspaneel speciaal op maat voor Versterkte Brede 30 cm Evminov Boards — beschermt muren en verf betrouwbaar tegen slijtage.",
      uk: "Захисна панель на стіну з двох частин, розроблена спеціально під ширину посиленого Профілактора Євмінова (30 см) — захищає стіну від потертостей.",
      ru: "Защитная панель на стену из двух частей для широкого усиленного Профилактора Евминова (30 см) — надёжно защищает стену от следов и потёртостей.",
    },
  },
  {
    id: "carry-case-ladder-stand",
    sku: "EV-CASE-LADDER-STAND",
    priceUsd: LADDER_CASE_PRICE,
    priceUsdBase: 90,
    priceCad: 130,
    priceEur: 45,
    priceUah: 2450,
    image: "/images/accessories/ladder-stand-carry-case.png",
    compatibleWith: "all",
    tag: {
      en: "Carry Bag • For Ladder Stand",
      es: "Funda • Para Soporte-Escalera",
      fr: "Housse • Pour Support-Échelle",
      de: "Tasche • Für Leiterständer",
      pl: "Torba • Do stojaka drabinkowego",
      nl: "Draagtas • Voor ladderstandaard",
      uk: "Чохол-сумка • Для стійки-драбинки",
      ru: "Чехол-сумка • Для стойки-лесенки",
    },
    name: {
      en: "Carrying Case for 4-Piece Ladder Stand",
      es: "Funda de Transporte para Soporte-Escalera (4 Piezas)",
      fr: "Housse de Transport pour Support-Échelle 4 Pièces",
      de: "Tragetasche für 4-teiligen Leiterständer",
      pl: "Torba transportowa do 4-częściowego stojaka drabinkowego",
      nl: "Draagtas voor 4-delige ladderstandaard",
      uk: "Чохол-сумка для розбірної стійки-драбинки (4 частини)",
      ru: "Чехол-сумка для разборной стойки-лесенки (4 части)",
    },
    spec: {
      en: "Fitted heavy-duty storage & travel bag for all 4 sections of the Ladder Stand",
      es: "Bolsa resistente a medida para las 4 secciones del soporte-escalera",
      fr: "Housse robuste adaptée aux 4 sections du support-échelle démontable",
      de: "Passgenaue Schutztasche für alle 4 Elemente des zerlegbaren Leiterständers",
      pl: "Dopasowana, wytrzymała torba na wszystkie 4 elementy rozkładanego stojaka drabinkowego",
      nl: "Op maat gemaakte stevige tas voor alle 4 delen van de demontabele ladderstandaard",
      uk: "Міцна сумка-чохол під усі 4 секції розбірної стійки-драбинки (EV-STAND-4PC-123)",
      ru: "Прочная сумка-чехол под все 4 секции разборной стойки-лесенки (EV-STAND-4PC-123)",
    },
    desc: {
      en: "Dedicated padded carry bag engineered specifically for the 4-Piece Demountable Ladder Stand — keeps all 4 wooden sections protected and compact during apartment storage or relocation.",
      es: "Funda protectora diseñada específicamente para el soporte-escalera desmontable de 4 piezas, ideal para guardarlo o transportarlo de forma compacta.",
      fr: "Housse de transport dédiée au support-échelle démontable en 4 pièces, pour ranger et déplacer proprement les 4 éléments en bois.",
      de: "Speziell gefertigte Tragetasche für den 4-teiligen zerlegbaren Leiterständer — schützt alle 4 Holzelemente bei Lagerung und Transport.",
      pl: "Dedykowana torba ochronna zaprojektowana specjalnie dla 4-częściowego rozkładanego stojaka drabinkowego — ułatwia kompaktowe przechowywanie i przewożenie.",
      nl: "Speciale draagtas voor de 4-delige demontabele ladderstandaard — houdt alle vier de houten delen netjes beschermd bij opbergen of verplaatsen.",
      uk: "Окрема фірмова сумка-чохол, спеціально розроблена під розбірну стійку-драбинку з 4 частин — зручно зберігати вдома та перевозити разом із Профілактором.",
      ru: "Отдельная фирменная сумка-чехол, сшитая специально под разборную стойку-лесенку из 4 частей — удобно хранить дома и перевозить с собой.",
    },
  },
  {
    id: "rubber-tips-legs",
    sku: "EV-TIPS-RUBBER-2PC",
    priceUsd: RUBBER_TIPS_PRICE,
    priceUsdBase: 25,
    priceCad: 35,
    priceEur: 12,
    priceUah: 550,
    image: "/images/accessories/rubber-tips-legs-cutout.png",
    compatibleWith: "all",
    tag: {
      en: "Set of 2 • Floor Protection",
      es: "Set de 2 • Protección de Suelo",
      fr: "Paire (2) • Protection du Sol",
      de: "2er-Set • Bodenschutz",
      pl: "Komplet 2 szt. • Ochrona podłogi",
      nl: "Set van 2 • Vloerbescherming",
      uk: "Комплект 2 шт. • Захист підлоги",
      ru: "Комплект 2 шт. • Защита пола",
    },
    name: {
      en: "Anti-Slip Rubber Leg Tips (Set of 2)",
      es: "Punteras de Goma Antideslizantes para Patas (Set de 2)",
      fr: "Embouts en Caoutchouc Antidérapants pour Pieds (Paire)",
      de: "Rutschfeste Gummikappen für Standfüße (2er-Set)",
      pl: "Antypoślizgowe gumowe nakładki na nóżki (komplet 2 szt.)",
      nl: "Antislip rubberen voetdoppen (set van 2)",
      uk: "Гумові наконечники для ніжок Профілактора (комплект 2 шт.)",
      ru: "Резиновые наконечники для ножек Профилактора (комплект 2 шт.)",
    },
    spec: {
      en: "Non-marking high-grip replacement rubber caps for any Evminov Board lower support legs",
      es: "Tapones de goma antideslizantes que protegen parquet y cerámica en cualquier modelo Evminov",
      fr: "Embouts antidérapants non marquants pour protéger parquet et carrelage sous les pieds de la planche",
      de: "Abriebfeste, rutschhemmende Schutzkappen für Parkett, Laminat und Fliesen bei jedem Evminov Board",
      pl: "Niebrudzące nakładki antypoślizgowe chroniące parkiet, panele i płytki pod stopkami każdej deski Evminova",
      nl: "Streepvrije antislip rubberen doppen die parket, laminaat en tegels beschermen onder elk Evminov Board",
      uk: "Протиковзкі захисні ковпачки на нижні опори будь-якого Профілактора Євмінова — не дряпають паркет і плитку",
      ru: "Противоскользящие защитные насадки на нижние опоры любого Профилактора Евминова — берегут паркет и плитку",
    },
    desc: {
      en: "Original replacement non-marking rubber tips (set of 2) that slide snugly over the bottom metal support legs of any Evminov Board, protecting hardwood floors, tile, and laminate while ensuring zero floor slip.",
      es: "Juego de 2 punteras de goma originales antideslizantes que cubren las patas inferiores de cualquier Tabla Evminov para proteger el suelo y asegurar máxima estabilidad.",
      fr: "Lot de 2 embouts de rechange en caoutchouc antidérapant qui se glissent sur les pieds inférieurs de toute planche Evminov afin de protéger vos sols sans glisser.",
      de: "Originales 2er-Set rutschfester Gummischutzkappen für die unteren Metallfüße jedes Evminov Boards — schützt Parkett, Fliesen und Laminat und verhindert Verrutschen.",
      pl: "Oryginalny komplet 2 antypoślizgowych nakładek gumowych na dolne metalowe nóżki każdej deski Evminova — skutecznie chronią podłogę i stabilizują sprzęt.",
      nl: "Originele set van 2 streepvrije antislip rubberen doppen voor over de onderste metalen poten van elk Evminov Board — voorkomt krassen en wegglijden.",
      uk: "Оригінальні змінні гумові наконечники (2 шт.) на нижні металеві ніжки будь-якого Профілактора Євмінова — забезпечують надійне зчеплення з підлогою та захищають паркет, ламінат і плитку.",
      ru: "Оригинальные сменные резиновые наконечники (2 шт.) на нижние металлические ножки любого Профилактора Евминова — надёжно фиксируют доску на полу и берегут паркет, ламинат и плитку.",
    },
  },
];

const UA_SOLID_WALL_PANELS: OfficialAccessory[] = [
  {
    id: "wall-panel-solid-standard",
    sku: "EV-WALL-PANEL-1P-26",
    priceUsd: WALL_PANEL_SOLID_STD_PRICE,
    priceUsdBase: 140,
    priceCad: 200,
    priceEur: 75,
    priceUah: 3600,
    image: "/images/accessories/wall-panel-2piece-light.png",
    compatibleWith: "1-piece-solid-board",
    tag: {
      en: "Solid 1-Piece • 26 cm",
      es: "Panel Sólido • 26 cm",
      fr: "Panneau Monobloc • 26 cm",
      de: "Einteilig • 26 cm",
      pl: "Jednoczęściowy • 26 cm",
      nl: "Uit 1 stuk • 26 cm",
      uk: "Цільна • Стандарт 26 см",
      ru: "Цельная • Стандарт 26 см",
    },
    name: {
      en: "Solid Wall Protection Panel (Standard 26 cm)",
      es: "Panel Protector Sólido (Estándar 26 cm)",
      fr: "Panneau Mural Monobloc (Standard 26 cm)",
      de: "Einteilige Wandschutzplatte (Standard 26 cm)",
      pl: "Jednoczęściowy panel ochronny (Standard 26 cm)",
      nl: "Massief wandpaneel (Standaard 26 cm)",
      uk: "Захисна панель на стіну цільна для стандартного 26 см",
      ru: "Защитная панель на стену цельная для стандартного 26 см",
    },
    spec: {
      en: "1-piece wooden wall shield for Standard 26 cm Evminov Board",
      es: "Escudo mural sólido de 1 pieza para tabla de 26 cm",
      fr: "Protection murale monobloc pour planche Standard 26 cm",
      de: "Einteiliger Wandschutz für Standard 26 cm Board",
      pl: "Jednoczęściowa osłona ścienna dla deski 26 cm",
      nl: "Massief wandscherm voor Standaard 26 cm Board",
      uk: IS_UKRAINE
        ? "Цільна захисна панель для стандартного Профілактора 26 см — 3 600 ₴"
        : "Цільна захисна панель для стандартного Профілактора 26 см — €75",
      ru: IS_UKRAINE
        ? "Цельная защитная панель для стандартного Профилактора 26 см — 3 600 ₴"
        : "Цельная защитная панель для стандартного Профилактора 26 см — €75",
    },
    desc: {
      en: "One-piece wooden wall shield mounted behind your Standard 26 cm Evminov Board.",
      es: "Panel sólido de madera para proteger la pared detrás del modelo de 26 cm.",
      fr: "Panneau mural monobloc en bois protégeant votre mur derrière la planche 26 cm.",
      de: "Einteilige Holz-Wandschutzplatte hinter dem Standard 26 cm Board.",
      pl: "Jednoczęściowy panel ochronny montowany na ścianie za deską 26 cm.",
      nl: "Massief houten beschermpaneel voor achter het Standaard 26 cm Board.",
      uk: "Цільна дерев'яна панель на стіну для стандартного Профілактора шириною 26 см — ідеально захищає шпалери та стіну без стиків.",
      ru: "Цельная деревянная панель на стену для стандартного Профилактора 26 см — защищает обои и отделку без стыков.",
    },
  },
  {
    id: "wall-panel-solid-wide",
    sku: "EV-WALL-PANEL-1P-30",
    priceUsd: WALL_PANEL_SOLID_WIDE_PRICE,
    priceUsdBase: 150,
    priceCad: 215,
    priceEur: 78,
    priceUah: 3750,
    image: "/images/accessories/wall-panel-2piece-dark-home.png",
    compatibleWith: "1-piece-solid-board",
    tag: {
      en: "Solid 1-Piece • Wide 30 cm",
      es: "Panel Sólido • Ancha 30 cm",
      fr: "Panneau Monobloc • Large 30 cm",
      de: "Einteilig • Breit 30 cm",
      pl: "Jednoczęściowy • Szeroka 30 cm",
      nl: "Uit 1 stuk • Breed 30 cm",
      uk: "Цільна • Широка 30 см",
      ru: "Цельная • Широкая 30 см",
    },
    name: {
      en: "Solid Wall Protection Panel (Wide 30 cm)",
      es: "Panel Protector Sólido (Ancha 30 cm)",
      fr: "Panneau Mural Monobloc (Large 30 cm)",
      de: "Einteilige Wandschutzplatte (Breit 30 cm)",
      pl: "Jednoczęściowy panel ochronny (Szeroka 30 cm)",
      nl: "Massief wandpaneel (Breed 30 cm)",
      uk: "Захисна панель на стіну цільна для широкого 30 см",
      ru: "Защитная панель для широкого Профилактора цельная (30 см)",
    },
    spec: {
      en: "1-piece wide wooden wall shield for 30 cm Reinforced Evminov Board",
      es: "Escudo mural sólido ancho para tabla de 30 cm",
      fr: "Protection murale monobloc large pour planche 30 cm",
      de: "Einteiliger breiter Wandschutz für 30 cm Board",
      pl: "Jednoczęściowa szeroka osłona dla deski 30 cm",
      nl: "Massief breed wandscherm voor 30 cm Board",
      uk: IS_UKRAINE
        ? "Цільна широка панель для посиленого Профілактора 30 см — 3 750 ₴"
        : "Цільна широка панель для посиленого Профілактора 30 см — €78",
      ru: IS_UKRAINE
        ? "Цельная широкая панель для усиленного Профилактора 30 см — 3 750 ₴"
        : "Цельная широкая панель для усиленного Профилактора 30 см — €78",
    },
    desc: {
      en: "Wide one-piece wooden wall shield tailored for Reinforced Wide 30 cm Evminov Boards.",
      es: "Panel sólido ancho para proteger la pared detrás del modelo reforzado de 30 cm.",
      fr: "Panneau mural monobloc large conçu pour la planche renforcée 30 cm.",
      de: "Breite einteilige Holz-Wandschutzplatte für verstärkte 30 cm Boards.",
      pl: "Szeroki jednoczęściowy panel ochronny dla wzmocnionej deski 30 cm.",
      nl: "Breed massief wandpaneel voor Versterkte 30 cm Boards.",
      uk: "Цільна широка панель на стіну спеціально для посиленого Профілактора шириною 30 см — бездоганний захист без стиків.",
      ru: "Цельная широкая панель на стену специально для усиленного Профилактора шириной 30 см — надёжная защита без стыков.",
    },
  },
];

export const OFFICIAL_ACCESSORIES: OfficialAccessory[] =
  IS_UKRAINE || IS_EUROPE
    ? [...BASE_OFFICIAL_ACCESSORIES, ...UA_SOLID_WALL_PANELS]
    : BASE_OFFICIAL_ACCESSORIES;

const BASE_GLOBAL_PRODUCTS: ProductItem[] = [
  {
    id: "evminov-folding-3part",
    slug: "3-piece-travel-board",
    sku: "EV-FOLD-3P-245",
    category: "board",
    boardType: "folding-3",
    name: IS_EUROPE
      ? "3-Piece Folding Evminov Board (230–245 cm • EU Direct)"
      : "3-Piece Folding Evminov Board (230–245 cm • US & Canada Flagship)",
    localizedNames: {
      en: "3-Piece Folding Evminov Board (230–245 cm)",
      es: "Tabla Evminov Plegable de 3 Piezas (230–245 cm)",
      fr: "Planche Evminov Pliable 3 Pièces (230–245 cm)",
      de: "3-teiliges Faltbares Evminov Board (230–245 cm)",
      pl: "3-częściowa składana deska Evminova (230–245 cm)",
      nl: "3-delig opvouwbaar Evminov Board (230–245 cm)",
      uk: "Профілактор Євмінова з 3-х частин (230–245 см)",
      ru: "Профилактор Евминова из 3-х частей (230–245 см)",
    },
    badge: IS_EUROPE
      ? "EU Direct • 3-Piece (230–245 cm) • 26 cm / 30 cm"
      : "US & Canada Flagship • 3-Piece (230–245 cm) • 26 cm / 30 cm",
    subtitle: IS_EUROPE
      ? "Full-length 230–245 cm home spinal decompression device engineered in 3 demountable sections for direct European courier delivery (1–2 weeks, €0 extra shipping, 0% EU customs duty under HS 9506.91). Choose Standard 26 cm (up to 100 kg) or Heavy-Duty Reinforced Wide 30 cm (>100 kg / up to 150 kg) in Light or Dark finish — a head-up inversion table alternative."
      : "Full-length 230–245 cm (90.5\"–96.5\") home spinal decompression device engineered exclusively in 3 demountable sections for US & Canada international courier delivery (~2 weeks). Choose Standard 26 cm (up to 100 kg / 220 lbs) or Heavy-Duty Reinforced Wide 30 cm (>100 kg / up to 330 lbs) in Light or Dark finish — a head-up inversion table alternative.",
    keyFeature: IS_EUROPE
      ? "Full 230–245 cm 3-piece home spinal decompression board with precision steel couplers. Choose Standard 26 cm or Heavy-Duty Wide 30 cm (up to 150 kg), Light or Dark finish. Optional 4-Piece Ladder Stand & 2-Bag Case Set."
      : "Full 230–245 cm 3-piece home spinal decompression board with precision steel couplers. Choose Standard 26 cm or Heavy-Duty Wide 30 cm (up to 330 lbs), Light or Dark finish. Optional 4-Piece Ladder Stand & 2-Bag Case Set.",
    directPriceUsd: IS_EUROPE ? 240 : IS_CANADA ? 635 : 480,
    expressPriceUsd: IS_EUROPE ? 240 : IS_CANADA ? 777 : 595,
    wideDirectPriceUsd: IS_EUROPE ? 250 : IS_CANADA ? 735 : 510,
    wideExpressPriceUsd: IS_EUROPE ? 250 : IS_CANADA ? 835 : 630,
    wideSurchargeUsd: IS_EUROPE ? 10 : IS_CANADA ? 100 : 30,
    standIncluded: false,
    standOptional: true,
    standAddUsd: STAND_PRICE,
    weightLimitLbs: 220,
    wideWeightLimitLbs: 330,
    heightLimitLabel: IS_EUROPE
      ? "Board 230–245 cm (Users up to 193 cm / Wide 205 cm)"
      : "Board 230–245 cm (Users up to 6'4\" / Wide 6'9\")",
    boardWeightLabel: "Width: 26 cm Standard / 30 cm Reinforced",
    material: "Resonant Carpathian Pine — Light (Light Natural Pine) or Dark (Dark Walnut Pine) with dual steel couplers",
    construction: "3-Piece Demountable Panel Only (230–245 cm) • 26 cm or 30 cm Width",
    mobility: IS_EUROPE
      ? "EU Direct Courier (1–2 weeks • 0% EU Duty HS 9506.91) • 10 Official Accessories"
      : "International Courier Ready (~2 weeks US & Canada) • 8 Official Accessories",
    inclineRange: "8° to 90°",
    foldedDepth: "3 demountable sections (under 120 cm packed for international parcel transit)",
    includes: [
      IS_EUROPE
        ? "Width choice: Standard 26 cm (€240 EU Direct, up to 100 kg) or Reinforced Wide 30 cm (€250 EU Direct, up to 150 kg)"
        : IS_CANADA
        ? "Width choice: Standard 26 cm ($635 Direct from Ukraine / $777 Express CAD) or Reinforced Wide 30 cm ($735 Direct / $835 Express CAD, for >100 kg)"
        : "Width choice: Standard 26 cm ($480 Direct from Ukraine / $595 Express USD) or Reinforced Wide 30 cm ($510 Direct / $630 Express USD, for >100 kg / up to 330 lbs)",
      "Finish choice: Light (Light Natural Pine) or Dark (Dark Walnut Pine)",
      IS_EUROPE
        ? "Patented Glisson Cervical Loop, brick/concrete/wood wall mounting kit, illustrated manual & official product passport"
        : "Patented Glisson Cervical Loop, wall mounting hardware, illustrated manual & official product passport",
      "Compatible with 4-Piece Ladder Stand (max 123 cm), Mounting Hooks, 2-Bag Case Set & Wall Protection Panels",
      IS_EUROPE
        ? "1–2 weeks EU Direct via Nova Post Europe, DHL & DPD • 60-Day Home Trial & 1-Year Warranty"
        : "~2 weeks delivery via international carriers • 60-Day Home Trial & 1-Year Warranty",
    ],
    finishes: ["Light Natural Pine", "Dark Walnut Pine"],
    image: "/images/authentic/home-3piece-ladder-stand.jpg",
    galleryImages: [
      { url: "/images/authentic/home-3piece-ladder-stand.jpg", label: "3-Piece Evminov Board (230–245 cm) on Stand" },
      { url: "/images/products/3piece-board-front-cutout.png", label: "3-Piece Board & Sliding Carriage (Studio Cutout)" },
      { url: "/images/products/board-perspective-view.jpg", label: "Light Natural Pine & Dark Walnut Pine" },
      { url: "/images/authentic/carrying-case-packed-3sections.jpg", label: "Packed 3 Sections & 2-Bag Case Set" },
      { url: "/images/accessories/wall-panel-2piece-dark-home.png", label: "Optional Wall Protection Panel" },
      { url: "/images/products/glisson-loop-studio.jpg", label: "Free Glisson Cervical Loop & Passport" },
      {
        url: "/images/products/3piece-board-back-rail-cutout.png",
        label: "Rear Locking Rail & Steel Couplers",
        localizedLabels: {
          en: "Rear Locking Rail & Steel Couplers",
          es: "Riel Trasero y Acopladores de Acero",
          fr: "Rail Arrière et Raccords en Acier",
          de: "Rückseitige Schiene & Stahlkupplungen",
          pl: "Tylna szyna i łączniki stalowe",
          nl: "Achterrail & stalen koppelingen",
          uk: "Задня напрямна рейка та сталеві муфти",
          ru: "Задняя направляющая рейка и стальные муфты",
        },
      },
      {
        url: "/images/authentic/studio-inverted-stretch-dark.jpg",
        label: "Full-Length Spinal Decompression Stretch",
        localizedLabels: {
          en: "Full-Length Spinal Decompression Stretch",
          es: "Estiramiento y Descompresión Espinal Completa",
          fr: "Étirement de Décompression Vertébrale Complète",
          de: "Ganzkörper-Dehnübung zur Wirbelsäulenentlastung",
          pl: "Pełnowymiarowe rozciąganie i dekompresja kręgosłupa",
          nl: "Volledige rek- en decompressieoefening",
          uk: "Вправа витягування хребта на повнорозмірній дошці",
          ru: "Упражнение вытяжения позвоночника на полноразмерной доске",
        },
      },
      {
        url: "/images/authentic/classic-board-on-wall-bars.png",
        label: "Mounted on Swedish Wall Bars with Steel Hooks",
        localizedLabels: {
          en: "Mounted on Swedish Wall Bars with Steel Hooks",
          es: "Fijación en Espaldera Sueca con Ganchos de Acero",
          fr: "Fixation sur Espalier Suédois avec Crochets Acier",
          de: "Befestigung an Sprossenwand mit Stahlhaken",
          pl: "Montaż na drabince gimnastycznej za pomocą haków",
          nl: "Bevestiging op Zweeds wandrek met stalen haken",
          uk: "Кріплення класичного Профілактора на шведську стінку",
          ru: "Крепление классического Профилактора на шведскую стенку",
        },
      },
    ],
    popular: true,
    faqs: [
      {
        q: IS_EUROPE
          ? "Why does the full-length Evminov Board ship across Europe in 3 demountable sections?"
          : "Why does the full-length Evminov Board ship to the US & Canada in 3 pieces?",
        a: IS_EUROPE
          ? "European parcel couriers (Nova Post Europe, DHL, DPD) enforce a 120 cm parcel limit. Our 3-Piece Demountable Evminov Board delivers the full 230–245 cm clinical training length while packing safely under 120 cm for 1–2 weeks EU Direct delivery (€240 Standard / €250 Wide)."
          : "International parcel couriers enforce a 120 cm maximum package length. Our 3-Piece Demountable Evminov Board delivers the full 230–245 cm (90.5\"–96.5\") clinical training length while packing safely under 120 cm for ~2-week courier delivery across the US and Canada.",
      },
      {
        q: "Should I choose Standard 26 cm or Reinforced Wide 30 cm?",
        a: IS_EUROPE
          ? "Choose Standard 26 cm (€240 EUR) if you weigh up to 100 kg. Choose Reinforced Wide 30 cm (€250 EUR) if you weigh over 100 kg (rated up to 150 kg) or prefer extra shoulder width. Both widths come in Light or Dark finish and fit our 4-Piece Demountable Ladder Stand (€100)."
          : IS_CANADA
          ? "Choose Standard 26 cm ($635 Direct from Ukraine / $777 Express CAD) if you weigh up to 100 kg (220 lbs). Choose Reinforced Wide 30 cm ($735 Direct / $835 Express CAD) if you weigh over 100 kg (up to 150 kg / 330 lbs). Both widths are available in Light and Dark finishes."
          : "Choose Standard 26 cm ($480 Direct from Ukraine / $595 Express USD) if you weigh up to 100 kg (220 lbs). Choose Reinforced Wide 30 cm ($510 Direct / $630 Express USD) if you weigh over 100 kg (rated up to 150 kg / 330 lbs) or prefer extra shoulder width. Both widths are available in Light and Dark finishes and fit our 4-Piece Demountable Ladder Stand.",
      },
      {
        q: "Why choose the 3-Piece Evminov Board as a home spinal decompression device instead of an inversion table?",
        a: IS_EUROPE
          ? "Unlike bulky 90° inversion tables, this heavy-duty home spinal decompression board (up to 150 kg in Wide 30 cm) keeps your head elevated at 8°–35° with zero ankle clamps, includes a Glisson Cervical Loop, mounts easily to European brick/concrete walls, and pairs with the optional 4-Piece Ladder Stand (€100) or 2-Bag Case Set (€50)."
          : IS_CANADA
          ? "Unlike bulky 90° inversion tables, this heavy-duty home spinal decompression board (up to 330 lbs in Wide 30 cm) keeps your head elevated at 8°–35° with zero ankle clamps, includes a Glisson Cervical Loop, and pairs with the optional 4-Piece Ladder Stand ($395 CAD) or 2-Bag Case Set ($150 CAD)."
          : "Unlike bulky 90° inversion tables, this heavy-duty home spinal decompression device (up to 330 lbs in Wide 30 cm) keeps your head elevated at 8°–35° with zero ankle clamps, includes a Glisson Cervical Loop, and pairs with the optional 4-Piece Ladder Stand ($275 USD) or 2-Bag Case Set ($105 USD).",
      },
    ],
  },
  {
    id: "evminov-folding-2part",
    slug: "2-piece-folding-board",
    sku: "EV-FOLD-2P-ST",
    category: "board",
    boardType: "folding-2",
    name: "2-Piece Folding Evminov Board (\"Spine Toothbrush\" • 2 Sections Only)",
    localizedNames: {
      en: "2-Piece Folding Evminov Board (\"Spine Toothbrush\")",
      es: "Tabla Evminov Plegable de 2 Piezas (\"Cepillo Espinal\")",
      fr: "Planche Evminov Pliable 2 Pièces (\"Brosse Vertébrale\")",
      de: "2-teiliges Evminov Board (\"Wirbelsäulen-Zahnbürste\")",
      pl: "2-częściowa składana deska Evminova („Szczoteczka do kręgosłupa”)",
      nl: "2-delig opvouwbaar Evminov Board (\"Ruggengraat-tandenborstel\")",
      uk: "Профілактор «Зубна щітка для хребта» (з 2-х частин)",
      ru: "«Зубная щётка для позвоночника» (из 2-х частей)",
    },
    badge: "Compact 2-Piece Only • 26 cm Standard / 30 cm Reinforced",
    subtitle:
      "Compact portable lumbar traction device built exclusively in 2 demountable sections for fast apartment or closet storage — an ideal foldable, mini inversion table alternative without upside-down inversion. Choose Standard 26 cm (up to 100 kg / 220 lbs) or Heavy-Duty Wide 30 cm (>100 kg / up to 330 lbs) in Light or Dark finish.",
    keyFeature:
      "Portable 2-section foldable lumbar traction & decompression board (26 cm or Heavy-Duty 30 cm up to 330 lbs), Light or Dark finish. Optional Single Carry Bag & 4-Piece Ladder Stand.",
    directPriceUsd: IS_EUROPE ? 240 : IS_CANADA ? 620 : 455,
    expressPriceUsd: IS_EUROPE ? 240 : IS_CANADA ? 770 : 565,
    wideDirectPriceUsd: IS_EUROPE ? 250 : IS_CANADA ? 705 : 495,
    wideExpressPriceUsd: IS_EUROPE ? 250 : IS_CANADA ? 830 : 595,
    wideSurchargeUsd: IS_EUROPE ? 10 : IS_CANADA ? 85 : 40,
    standIncluded: false,
    standOptional: true,
    standAddUsd: STAND_PRICE,
    weightLimitLbs: 220,
    wideWeightLimitLbs: 330,
    heightLimitLabel: IS_EUROPE
      ? "Compact 2-Piece (Users up to 193 cm / Wide 205 cm)"
      : "Compact 2-Piece (Users up to 6'4\" / Wide 6'9\")",
    boardWeightLabel: "Width: 26 cm Standard / 30 cm Reinforced",
    material: "Resonant Carpathian Pine — Light (Light Natural Pine) or Dark (Dark Walnut Pine) with steel coupler",
    construction: "2-Piece Demountable Panel (2 Sections Only) • 26 cm or 30 cm Width",
    mobility: IS_EUROPE
      ? "Compact Home Storage • EU Direct Courier (1–2 weeks, €0 extra)"
      : "Compact Home Storage • International Courier (~2 weeks US & Canada)",
    inclineRange: "Low-angle freestanding support",
    foldedDepth: "2 compact demountable halves (fits closets, under bed, or single carry bag)",
    includes: [
      IS_EUROPE
        ? "Width choice: Standard 26 cm (€240 EU Direct, up to 100 kg) or Reinforced Wide 30 cm (€250 EU Direct, up to 150 kg)"
        : IS_CANADA
        ? "Width choice: Standard 26 cm ($620 Direct from Ukraine / $770 Express CAD) or Reinforced Wide 30 cm ($705 Direct / $830 Express CAD, for >100 kg)"
        : "Width choice: Standard 26 cm ($455 Direct from Ukraine / $565 Express USD) or Reinforced Wide 30 cm ($495 Direct / $595 Express USD, for >100 kg / up to 330 lbs)",
      "Finish choice: Light (Light Natural Pine) or Dark (Dark Walnut Pine)",
      "Built-in freestanding T-stand floor support, top T-bar handles, Patented Glisson Cervical Loop, illustrated manual & official product passport",
      `Compatible with dedicated Single Carry Case Bag (${IS_EUROPE ? `€${CARRY_CASE_PRICE}` : `$${CARRY_CASE_PRICE}`})`,
      IS_EUROPE
        ? "1–2 weeks EU Direct via Nova Post Europe, DHL & DPD • 60-Day Home Trial & 1-Year Warranty"
        : "~2 weeks delivery via international carriers • 60-Day Home Trial & 1-Year Warranty",
    ],
    finishes: ["Light Natural Pine", "Dark Walnut Pine"],
    image: "/images/authentic/hero-full-device-traction.jpg",
    galleryImages: [
      { url: "/images/authentic/hero-full-device-traction.jpg", label: "Spine Toothbrush (2-Piece Compact Model)" },
      { url: "/images/products/toothbrush-side-profile-dark.png", label: "Freestanding T-Stand & Multi-Position Handles" },
      { url: "/images/authentic/hero-carriage-traction-detail.jpg", label: "Cushioned Multi-Position Grips" },
      { url: "/images/authentic/exercise-bridge-pelvic.jpg", label: "Daily Low-Angle Spine Hygiene" },
      { url: "/images/authentic/evminov-board-head-mount.jpg", label: "Stainless Steel Handle Lock" },
      { url: "/images/products/glisson-loop-studio.jpg", label: "Official Factory Passport & Manual" },
      {
        url: "/images/products/toothbrush-2piece-light.png",
        label: "Light Natural Pine — 2-Piece Spine Toothbrush",
        localizedLabels: {
          en: "Light Natural Pine — 2-Piece Spine Toothbrush",
          es: "Pino Natural Claro — Cepillo Espinal de 2 Piezas",
          fr: "Pin Naturel Clair — Brosse Vertébrale 2 Pièces",
          de: "Helle Kiefer — 2-teilige Wirbelsäulen-Zahnbürste",
          pl: "Jasna Sosna — 2-częściowa Szczoteczka do kręgosłupa",
          nl: "Licht Natuurlijk Grenen — 2-delige Ruggengraat-tandenborstel",
          uk: "Світла Сосна — «Зубна щітка для хребта» (з 2-х частин)",
          ru: "Светлая Сосна — «Зубная щётка для позвоночника» (из 2-х частей)",
        },
      },
      {
        url: "/images/products/toothbrush-2piece-dark.png",
        label: "Dark Walnut Pine — 2-Piece Spine Toothbrush",
        localizedLabels: {
          en: "Dark Walnut Pine — 2-Piece Spine Toothbrush",
          es: "Nogal Oscuro (Pino) — Cepillo Espinal de 2 Piezas",
          fr: "Noyer Foncé (Pin) — Brosse Vertébrale 2 Pièces",
          de: "Dunkle Walnuss (Kiefer) — 2-teilige Wirbelsäulen-Zahnbürste",
          pl: "Ciemny Orzech (Sosna) — 2-częściowa Szczoteczka do kręgosłupa",
          nl: "Donker Walnoot (Grenen) — 2-delige Ruggengraat-tandenborstel",
          uk: "Темний Горіх — «Зубна щітка для хребта» (з 2-х частин)",
          ru: "Тёмный Орех — «Зубная щётка для позвоночника» (из 2-х частей)",
        },
      },
    ],
    popular: false,
    faqs: [
      {
        q: "What is the 2-Piece \"Spine Toothbrush\" Evminov model?",
        a: "It is Evminov's compact daily spine-hygiene model built exclusively in 2 demountable sections. It offers the same choice of Standard 26 cm (up to 100 kg) or Reinforced Wide 30 cm (>100 kg) width in Light or Dark wood finish, with a dedicated optional Single Carry Bag.",
      },
      {
        q: IS_EUROPE
          ? "How long does delivery take across Europe and is there customs duty?"
          : "How long does shipping take to the US and Canada?",
        a: IS_EUROPE
          ? "EU Direct orders dispatch from our Ukrainian workshop via Nova Post Europe, DHL, or DPD in 1–2 weeks with €0 extra shipping and 0% EU customs duty on HS 9506.91 under the EU–Ukraine Free Trade Agreement."
          : "All demountable 2-piece and 3-piece Evminov Boards ship via tracked international couriers and typically arrive in approximately 2 weeks across the United States and Canada.",
      },
      {
        q: "Is the 2-Piece model a good portable lumbar traction device or mini inversion table alternative?",
        a: IS_EUROPE
          ? "Yes — it packs into 2 compact sections that store neatly inside an apartment wardrobe or the optional Single Carry Bag (€50), takes up minimal floor space, and delivers 8°–35° lumbar and cervical decompression without hanging upside down."
          : IS_CANADA
          ? "Yes — it packs into 2 compact sections that store inside a closet or the optional Single Carry Bag ($150 CAD), weighs far less than bulky mini inversion tables, and delivers 8°–35° lumbar and cervical decompression without hanging upside down."
          : "Yes — it packs into 2 compact sections that fit inside an apartment closet or the optional Single Carry Bag ($105 USD), takes up minimal space compared to mini inversion tables, and provides 8°–35° lumbar and cervical traction without hanging upside down.",
      },
    ],
  },
];

const UA_PRODUCTS: ProductItem[] = [
  {
    id: "evminov-solid-1part",
    slug: "1-piece-solid-board",
    sku: "EV-SOLID-1P-245",
    category: "board",
    boardType: "solid",
    name: "Профілактор Євмінова цільний (230–245 см • з 1 частини)",
    localizedNames: {
      en: "1-Piece Solid Evminov Board (230–245 cm)",
      es: "Tabla Evminov Maciza de 1 Pieza (230–245 cm)",
      fr: "Planche Evminov Monobloc 1 Pièce (230–245 cm)",
      de: "1-teiliges Massiv-Evminov Board (230–245 cm)",
      pl: "Jednoczęściowa deska Evminova (230–245 cm)",
      nl: "1-delig massief Evminov Board (230–245 cm)",
      uk: "Профілактор Євмінова цільний (230–245 см • 1 частина)",
      ru: "Профилактор Евминова цельный (230–245 см • 1 часть)",
    },
    badge: "Вибір №1 в Україні • Цільний з 1 частини • 26 см / 30 см",
    subtitle:
      "Монолітний класичний Профілактор Євмінова (230–245 см) без стиків — найвигідніша ціна та найдешевша доставка по Україні (3–5 робочих днів). Стандарт 26 см (9 550 ₴, до 100 кг) або Посилений 30 см (10 000 ₴, >100 кг) у світлому або темному дереві.",
    keyFeature:
      "Цільна нерозбірна панель 230–245 см з виробництва в Україні: Стандарт 26 см (9 550 ₴) або Посилений 30 см (10 000 ₴). Найкраще співвідношення ціни та жорсткості для дому.",
    directPriceUsd: 9550,
    expressPriceUsd: 9550,
    wideDirectPriceUsd: 10000,
    wideExpressPriceUsd: 10000,
    wideSurchargeUsd: 450,
    standIncluded: false,
    standOptional: true,
    standAddUsd: STAND_PRICE,
    weightLimitLbs: 220,
    wideWeightLimitLbs: 330,
    heightLimitLabel: "Довжина 230–245 см (Зріст до 193 см / Широкий до 205 см)",
    boardWeightLabel: "Ширина: 26 см Стандарт / 30 см Посилений",
    material: "Цільна резонансна карпатська сосна: Світлий (Натуральна Сосна) або Темний (Темний Горіх)",
    construction: "Цільна монолітна панель з 1 частини (230–245 см) • 26 см або 30 см",
    mobility: "Доставка по Україні 3–5 робочих днів • Мінімальна вартість пересилання • 10 аксесуарів",
    inclineRange: "8° до 90°",
    foldedDepth: "Цільна панель 230–245 см (кріплення на стіну, шведську стінку або стійку-драбинку)",
    includes: [
      "Ширина на вибір: Стандарт 26 см (9 550 ₴, до 100 кг) або Посилений широкий 30 см (10 000 ₴, понад 100 кг)",
      "Колір на вибір: Світлий (Натуральна Сосна) або Темний (Темний Горіх)",
      "Петля Гліссона у подарунок, набір кріплення на стіну, методичка вправ та техпаспорт із серійним номером",
      "Сумісний зі стійкою-драбинкою (5 000 ₴), гачками (755 ₴) та цільною захисною панеллю на стіну (3 600 / 3 750 ₴)",
      "Доставка по Україні 3–5 робочих днів • 60 днів тесту та гарантія 1 рік від виробника",
    ],
    finishes: ["Light Natural Pine", "Dark Walnut Pine"],
    image: "/images/products/board-studio-incline.jpg",
    galleryImages: [
      { url: "/images/products/board-studio-incline.jpg", label: "Цільний Профілактор Євмінова (230–245 см)" },
      { url: "/images/products/board-perspective-view.jpg", label: "Світла Сосна та Темний Горіх" },
      { url: "/images/accessories/wall-panel-2piece-dark-home.png", label: "Цільний Профілактор і захисна панель на стіну" },
      { url: "/images/authentic/ladder-hooks-carriage-closeup.jpg", label: "Рухома каретка та гачки на шведську стінку" },
      { url: "/images/products/board-studio-carriage.jpg", label: "Зміцнення м'язів спини на цільній панелі" },
      { url: "/images/products/glisson-loop-studio.jpg", label: "Петля Гліссона та паспорт у подарунок" },
      {
        url: "/images/authentic/studio-inverted-stretch-dark.jpg",
        label: "Розвантаження та витягування хребта в студії",
        localizedLabels: {
          en: "Full-Length Spinal Decompression Stretch",
          es: "Descompresión Espinal Completa",
          fr: "Décompression Vertébrale Complète",
          de: "Vollständige Wirbelsäulenentlastung",
          pl: "Pełna dekompresja kręgosłupa",
          nl: "Volledige decompressie van de wervelkolom",
          uk: "Розгрузочне витягування хребта на Профілакторі",
          ru: "Разгрузочное вытяжение позвоночника на Профилакторе",
        },
      },
      {
        url: "/images/authentic/studio-bridge-dark.jpg",
        label: "Силове зміцнення м'язового корсета спини",
        localizedLabels: {
          en: "Deep Core & Paraspinal Strengthening",
          es: "Fortalecimiento Muscular Profundo",
          fr: "Renforcement Musculaire Profond",
          de: "Tiefenmuskulatur-Kräftigung",
          pl: "Wzmacnianie głębokiego gorsetu mięśniowego",
          nl: "Versterking van het diepe spierkorset",
          uk: "Силове зміцнення глибоких м'язів спини",
          ru: "Силовое укрепление глубоких мышц спины",
        },
      },
      {
        url: "/images/authentic/classic-board-on-wall-bars.png",
        label: "Кріплення на шведську стінку за допомогою гачків",
        localizedLabels: {
          en: "Mounted on Swedish Wall Bars with Hooks",
          es: "Montaje en Espaldera Sueca con Ganchos",
          fr: "Fixation sur Espalier Suédois",
          de: "Montage an Sprossenwand mit Haken",
          pl: "Montaż na drabince gimnastycznej",
          nl: "Montage op Zweeds wandrek met haken",
          uk: "Кріплення на шведську стінку за допомогою гачків",
          ru: "Крепление на шведскую стенку с помощью крючков",
        },
      },
    ],
    popular: true,
    faqs: [
      {
        q: "Чому цільний Профілактор з 1 частини — найкращий вибір для України?",
        a: "В Україні ми виробляємо та доставляємо Профілактор напряму без міжнародних поштових обмежень у 120 см. Цільна дошка дешевша у виробництві (9 550 ₴ замість 11 100–11 750 ₴ за розбірну), не потребує збірки муфт і має максимальну монолітну пружність.",
      },
      {
        q: "Яку ширину обрати: Стандарт 26 см чи Посилений 30 см?",
        a: "Обирайте Стандарт 26 см (9 550 ₴) при вазі до 100 кг. Для ваги понад 100 кг (розрахований до 150 кг) або більшої площі опори плечей обирайте Посилений широкий 30 см (10 000 ₴).",
      },
      {
        q: "Скільки триває доставка цільної дошки по Україні?",
        a: "Відправляємо вантажним відділенням або кур'єром по всій Україні за 3–5 робочих днів. Для цільної моделі також доступна цільна захисна панель на стіну (3 600 ₴ / 3 750 ₴) та розбірна стійка-драбинка (5 000 ₴).",
      },
    ],
  },
  {
    id: "evminov-folding-2part-full",
    slug: "2-piece-full-board",
    sku: "EV-FOLD-2P-245",
    category: "board",
    boardType: "folding-2",
    name: "Профілактор Євмінова з 2-х частин (230–245 см)",
    localizedNames: {
      en: "2-Piece Folding Full Evminov Board (230–245 cm)",
      es: "Tabla Evminov Plegable Completa de 2 Piezas (230–245 cm)",
      fr: "Planche Evminov Complète Pliable 2 Pièces (230–245 cm)",
      de: "2-teiliges Voll-Evminov Board (230–245 cm)",
      pl: "2-częściowa pełna deska Evminova (230–245 cm)",
      nl: "2-delig volledig Evminov Board (230–245 cm)",
      uk: "Профілактор Євмінова з 2-х частин (230–245 см)",
      ru: "Профилактор Евминова из 2-х частей (230–245 см)",
    },
    badge: "Розбірний з 2-х частин (230–245 см) • 26 см / 30 см",
    subtitle:
      "Повнорозмірний Профілактор 230–245 см у розбірній конструкції з 2-х частин — зручно заносити в ліфт, перевозити в авто або зберігати між тренуваннями. Доставка по Україні 3–5 робочих днів.",
    keyFeature:
      "Повна довжина 230–245 см з 2 секцій зі сталевим замком: Стандарт 26 см (11 100 ₴) або Посилений 30 см (11 550 ₴). Світлий або темний колір.",
    directPriceUsd: 11100,
    expressPriceUsd: 11100,
    wideDirectPriceUsd: 11550,
    wideExpressPriceUsd: 11550,
    wideSurchargeUsd: 450,
    standIncluded: false,
    standOptional: true,
    standAddUsd: STAND_PRICE,
    weightLimitLbs: 220,
    wideWeightLimitLbs: 330,
    heightLimitLabel: "Довжина 230–245 см (Зріст до 193 см / Широкий до 205 см)",
    boardWeightLabel: "Ширина: 26 см Стандарт / 30 см Посилений",
    material: "Резонансна карпатська сосна: Світлий (Натуральна Сосна) або Темний (Темний Горіх) зі сталевою муфтою",
    construction: "Розбірна панель з 2-х частин (230–245 см) • 26 см або 30 см",
    mobility: "Доставка по Україні 3–5 робочих днів • Зручне транспортування в авто",
    inclineRange: "8° до 90°",
    foldedDepth: "2 секції зі сталевим стикувальним замком",
    includes: [
      "Ширина на вибір: Стандарт 26 см (11 100 ₴, до 100 кг) або Посилений широкий 30 см (11 550 ₴, понад 100 кг)",
      "Колір на вибір: Світлий (Натуральна Сосна) або Темний (Темний Горіх)",
      "Петля Гліссона у подарунок, набір кріплення на стіну, методичка та техпаспорт із серійним номером",
      "Сумісний зі стійкою-драбинкою (5 000 ₴), гачками (755 ₴) та захисними панелями на стіну",
      "Доставка по Україні 3–5 робочих днів • 60 днів тесту та гарантія 1 рік",
    ],
    finishes: ["Light Natural Pine", "Dark Walnut Pine"],
    image: "/images/products/board-perspective-view.jpg",
    galleryImages: [
      { url: "/images/products/board-perspective-view.jpg", label: "Профілактор з 2-х частин (230–245 см)" },
      { url: "/images/products/board-studio-incline.jpg", label: "Повнорозмірна панель 230–245 см у роботі" },
      { url: "/images/authentic/ladder-hooks-carriage-closeup.jpg", label: "Рухома каретка та гачки на шведську стінку" },
      { url: "/images/accessories/wall-panel-2piece-light.png", label: "Захисна панель на стіну (опція)" },
      { url: "/images/products/glisson-loop-studio.jpg", label: "Петля Гліссона у подарунок" },
      {
        url: "/images/authentic/studio-inverted-stretch-dark.jpg",
        label: "Розвантажувальне витягування хребта",
        localizedLabels: {
          en: "Full-Length Spinal Decompression Stretch",
          es: "Descompresión Espinal Completa",
          fr: "Décompression Vertébrale Complète",
          de: "Ganzkörper-Dehnübung",
          pl: "Rozciąganie i dekompresja kręgosłupa",
          nl: "Volledige decompressieoefening",
          uk: "Розвантажувальне витягування хребта",
          ru: "Разгрузочное вытяжение позвоночника",
        },
      },
      {
        url: "/images/authentic/classic-board-on-wall-bars.png",
        label: "Кріплення на шведську стінку",
        localizedLabels: {
          en: "Mounted on Swedish Wall Bars",
          es: "Fijación en Espaldera Sueca",
          fr: "Fixation sur Espalier Suédois",
          de: "Montage an Sprossenwand",
          pl: "Montaż na drabince gimnastycznej",
          nl: "Montage op Zweeds wandrek",
          uk: "Кріплення на шведську стінку",
          ru: "Крепление на шведскую стенку",
        },
      },
    ],
    popular: false,
    faqs: [
      {
        q: "Кому підійде Профілактор 230–245 см з 2-х частин?",
        a: "Тим, хто планує перевозити повнорозмірний Профілактор у багажнику авто, заносити у вузький ліфт чи знімати на зберігання. Якщо перевозити не потрібно, вигідніше обрати цільну модель за 9 550 ₴.",
      },
      {
        q: "Чим він відрізняється від «Зубної щітки» з 2-х частин?",
        a: "Ця модель має повну довжину класичного Профілактора 230–245 см (ціна 11 100 ₴ / 11 550 ₴), а «Зубна щітка» — спеціальна компактна модель для щоденної профілактики з 2-х частин (11 750 ₴ / 12 200 ₴).",
      },
    ],
  },
  {
    id: "evminov-folding-3part",
    slug: "3-piece-travel-board",
    sku: "EV-FOLD-3P-245",
    category: "board",
    boardType: "folding-3",
    name: "Профілактор Євмінова з 3-х частин (230–245 см)",
    localizedNames: {
      en: "3-Piece Folding Evminov Board (230–245 cm)",
      es: "Tabla Evminov Plegable de 3 Piezas (230–245 cm)",
      fr: "Planche Evminov Pliable 3 Pièces (230–245 cm)",
      de: "3-teiliges Faltbares Evminov Board (230–245 cm)",
      pl: "3-częściowa składana deska Evminova (230–245 cm)",
      nl: "3-delig opvouwbaar Evminov Board (230–245 cm)",
      uk: "Профілактор Євмінова з 3-х частин (230–245 см)",
      ru: "Профилактор Евминова из 3-х частей (230–245 см)",
    },
    badge: "3 розбірні частини (230–245 см) • 26 см / 30 см",
    subtitle:
      "Максимально компактний у перевезенні повнорозмірний Профілактор (230–245 см) із 3-х частин — зручно брати в поїздки або пересилати навіть у невеликому пакуванні. Доставка по Україні 3–5 робочих днів.",
    keyFeature:
      "Розбірна панель з 3-х частин 230–245 см: Стандарт 26 см (11 750 ₴) або Посилений 30 см (12 200 ₴). Опційно: комплект чохлів із 2 сумок (2 450 ₴).",
    directPriceUsd: 11750,
    expressPriceUsd: 11750,
    wideDirectPriceUsd: 12200,
    wideExpressPriceUsd: 12200,
    wideSurchargeUsd: 450,
    standIncluded: false,
    standOptional: true,
    standAddUsd: STAND_PRICE,
    weightLimitLbs: 220,
    wideWeightLimitLbs: 330,
    heightLimitLabel: "Довжина 230–245 см (Зріст до 193 см / Широкий до 205 см)",
    boardWeightLabel: "Ширина: 26 см Стандарт / 30 см Посилений",
    material: "Резонансна карпатська сосна: Світлий (Натуральна Сосна) або Темний (Темний Горіх) з подвійними сталевими муфтами",
    construction: "Розбірна панель з 3-х частин (230–245 см) • 26 см або 30 см",
    mobility: "Доставка по Україні 3–5 робочих днів • Компактний формат для подорожей",
    inclineRange: "8° до 90°",
    foldedDepth: "3 розбірні секції (уміщуються в комплект чохлів із 2 сумок)",
    includes: [
      "Ширина на вибір: Стандарт 26 см (11 750 ₴, до 100 кг) або Посилений широкий 30 см (12 200 ₴, понад 100 кг)",
      "Колір на вибір: Світлий (Натуральна Сосна) або Темний (Темний Горіх)",
      "Петля Гліссона у подарунок, набір кріплення на стіну, методичка та техпаспорт із серійним номером",
      "Сумісний із комплектом чохлів з 2 сумок (2 450 ₴), стійкою-драбинкою (5 000 ₴) та гачками (755 ₴)",
      "Доставка по Україні 3–5 робочих днів • 60 днів тесту та гарантія 1 рік",
    ],
    finishes: ["Light Natural Pine", "Dark Walnut Pine"],
    image: "/images/authentic/home-3piece-ladder-stand.jpg",
    galleryImages: [
      { url: "/images/authentic/home-3piece-ladder-stand.jpg", label: "Профілактор з 3-х частин (230–245 см) на стійці" },
      { url: "/images/products/3piece-board-front-cutout.png", label: "3 розбірні секції та рухома каретка" },
      { url: "/images/products/board-perspective-view.jpg", label: "Світла Сосна та Темний Горіх" },
      { url: "/images/authentic/carrying-case-packed-3sections.jpg", label: "Комплект чохлів із 2 сумок (опція)" },
      { url: "/images/accessories/wall-panel-2piece-dark-home.png", label: "Захисна панель на стіну (опція)" },
      { url: "/images/products/glisson-loop-studio.jpg", label: "Петля Гліссона та паспорт у подарунок" },
      {
        url: "/images/products/3piece-board-back-rail-cutout.png",
        label: "Задня напрямна рейка та сталеві муфти",
        localizedLabels: {
          en: "Rear Locking Rail & Steel Couplers",
          es: "Riel Trasero y Acopladores de Acero",
          fr: "Rail Arrière et Raccords en Acier",
          de: "Rückseitige Schiene & Stahlkupplungen",
          pl: "Tylna szyna i łączniki stalowe",
          nl: "Achterrail & stalen koppelingen",
          uk: "Задня напрямна рейка та сталеві муфти",
          ru: "Задняя направляющая рейка и стальные муфты",
        },
      },
      {
        url: "/images/authentic/studio-inverted-stretch-dark.jpg",
        label: "Вправа витягування хребта на повнорозмірній дошці",
        localizedLabels: {
          en: "Full-Length Spinal Decompression Stretch",
          es: "Estiramiento y Descompresión Espinal Completa",
          fr: "Étirement de Décompression Vertébrale Complète",
          de: "Ganzkörper-Dehnübung zur Wirbelsäulenentlastung",
          pl: "Pełnowymiarowe rozciąganie i dekompresja kręgosłupa",
          nl: "Volledige rek- en decompressieoefening",
          uk: "Вправа витягування хребта на повнорозмірній дошці",
          ru: "Упражнение вытяжения позвоночника на полноразмерной доске",
        },
      },
      {
        url: "/images/authentic/classic-board-on-wall-bars.png",
        label: "Кріплення класичного Профілактора на шведську стінку",
        localizedLabels: {
          en: "Mounted on Swedish Wall Bars with Steel Hooks",
          es: "Fijación en Espaldera Sueca con Ganchos de Acero",
          fr: "Fixation sur Espalier Suédois avec Crochets Acier",
          de: "Befestigung an Sprossenwand mit Stahlhaken",
          pl: "Montaż na drabince gimnastycznej za pomocą haków",
          nl: "Bevestiging op Zweeds wandrek met stalen haken",
          uk: "Кріплення класичного Профілактора на шведську стінку",
          ru: "Крепление классического Профилактора на шведскую стенку",
        },
      },
    ],
    popular: false,
    faqs: [
      {
        q: "Кому підійде модель з 3-х частин в Україні?",
        a: "Вона зручна, якщо вам потрібен мінімальний розмір кожної секції для перевезення за кордон чи частих подорожей разом із комплектом чохлів з двох сумок (2 450 ₴).",
      },
      {
        q: "Чи відрізняється навантаження від цільної дошки?",
        a: "Ні: при виборі Посиленої ширини 30 см (12 200 ₴) модель так само витримує користувачів вагою понад 100 кг (до 150 кг).",
      },
    ],
  },
  {
    id: "evminov-folding-2part",
    slug: "2-piece-folding-board",
    sku: "EV-FOLD-2P-ST",
    category: "board",
    boardType: "folding-2",
    name: "«Зубна щітка для хребта» (тільки з 2-х частин)",
    localizedNames: {
      en: "2-Piece Folding Evminov Board (\"Spine Toothbrush\")",
      es: "Tabla Evminov Plegable de 2 Piezas (\"Cepillo Espinal\")",
      fr: "Planche Evminov Pliable 2 Pièces (\"Brosse Vertébrale\")",
      de: "2-teiliges Evminov Board (\"Wirbelsäulen-Zahnbürste\")",
      pl: "2-częściowa składana deska Evminova („Szczoteczka do kręgosłupa”)",
      nl: "2-delig opvouwbaar Evminov Board (\"Ruggengraat-tandenborstel\")",
      uk: "Профілактор «Зубна щітка для хребта» (тільки з 2-х частин)",
      ru: "«Зубная щётка для позвоночника» (только из 2-х частей)",
    },
    badge: "Тільки з 2-х частин • 26 см Стандарт / 30 см Посилена",
    subtitle:
      "Фірмова компактна модель «Зубна щітка для хребта» — виготовляється виключно з 2-х розбірних частин для зручного щоденного використання та зберігання у шафі. Доставка по Україні 3–5 робочих днів.",
    keyFeature:
      "Тільки з 2-х частин: Стандарт 26 см (11 750 ₴) або Посилена 30 см (12 200 ₴), світла або темна. Окремий чохол — 1 сумка (2 450 ₴).",
    directPriceUsd: 11750,
    expressPriceUsd: 11750,
    wideDirectPriceUsd: 12200,
    wideExpressPriceUsd: 12200,
    wideSurchargeUsd: 450,
    standIncluded: false,
    standOptional: true,
    standAddUsd: STAND_PRICE,
    weightLimitLbs: 220,
    wideWeightLimitLbs: 330,
    heightLimitLabel: "Компактна 2-секційна (Зріст до 193 см / Широка до 205 см)",
    boardWeightLabel: "Ширина: 26 см Стандарт / 30 см Посилена",
    material: "Резонансна карпатська сосна: Світлий (Натуральна Сосна) або Темний (Темний Горіх) зі сталевим замком",
    construction: "Тільки з 2-х розбірних частин • 26 см або 30 см",
    mobility: "Доставка по Україні 3–5 робочих днів • Компактне зберігання вдома",
    inclineRange: "Низька автономна підлогова опора",
    foldedDepth: "2 компактні секції (уміщуються в 1 сумку-чохол для ЗЩ за 2 450 ₴)",
    includes: [
      "Ширина на вибір: Стандарт 26 см (11 750 ₴, до 100 кг) або Посилена 30 см (12 200 ₴, понад 100 кг)",
      "Колір на вибір: Світлий (Натуральна Сосна) або Темний (Темний Горіх)",
      "Власна складна підлогова Т-опора, верхні рукоятки, Петля Гліссона, методичка та техпаспорт із серійним номером",
      "Сумісна з чохлом для «Зубної щітки» (1 сумка — 2 450 ₴)",
      "Доставка по Україні 3–5 робочих днів • 60 днів тесту та гарантія 1 рік",
    ],
    finishes: ["Light Natural Pine", "Dark Walnut Pine"],
    image: "/images/authentic/hero-full-device-traction.jpg",
    galleryImages: [
      { url: "/images/authentic/hero-full-device-traction.jpg", label: "«Зубна щітка для хребта» (з 2-х частин)" },
      { url: "/images/products/toothbrush-side-profile-dark.png", label: "Власна підлогова опора та Т-подібні ручки" },
      { url: "/images/authentic/hero-carriage-traction-detail.jpg", label: "М'які рукоятки для витягування" },
      { url: "/images/authentic/exercise-bridge-pelvic.jpg", label: "Щоденна гігієна хребта вдома" },
      { url: "/images/authentic/evminov-board-head-mount.jpg", label: "Нержавіючий блок рукояток" },
      { url: "/images/products/glisson-loop-studio.jpg", label: "Техпаспорт із серійним номером і методичка" },
      {
        url: "/images/products/toothbrush-2piece-light.png",
        label: "Світла Сосна — «Зубна щітка для хребта» (з 2-х частин)",
        localizedLabels: {
          en: "Light Natural Pine — 2-Piece Spine Toothbrush",
          es: "Pino Natural Claro — Cepillo Espinal de 2 Piezas",
          fr: "Pin Naturel Clair — Brosse Vertébrale 2 Pièces",
          de: "Helle Kiefer — 2-teilige Wirbelsäulen-Zahnbürste",
          pl: "Jasna Sosna — 2-częściowa Szczoteczka do kręgosłupa",
          nl: "Licht Natuurlijk Grenen — 2-delige Ruggengraat-tandenborstel",
          uk: "Світла Сосна — «Зубна щітка для хребта» (з 2-х частин)",
          ru: "Светлая Сосна — «Зубная щётка для позвоночника» (из 2-х частей)",
        },
      },
      {
        url: "/images/products/toothbrush-2piece-dark.png",
        label: "Темний Горіх — «Зубна щітка для хребта» (з 2-х частин)",
        localizedLabels: {
          en: "Dark Walnut Pine — 2-Piece Spine Toothbrush",
          es: "Nogal Oscuro (Pino) — Cepillo Espinal de 2 Piezas",
          fr: "Noyer Foncé (Pin) — Brosse Vertébrale 2 Pièces",
          de: "Dunkle Walnuss (Kiefer) — 2-teilige Wirbelsäulen-Zahnbürste",
          pl: "Ciemny Orzech (Sosna) — 2-częściowa Szczoteczka do kręgosłupa",
          nl: "Donker Walnoot (Grenen) — 2-delige Ruggengraat-tandenborstel",
          uk: "Темний Горіх — «Зубна щітка для хребта» (з 2-х частин)",
          ru: "Тёмный Орех — «Зубная щётка для позвоночника» (из 2-х частей)",
        },
      },
    ],
    popular: false,
    faqs: [
      {
        q: "Чи буває «Зубна щітка для хребта» цільною з 1 частини?",
        a: "Ні, ця модель випускається виключно з 2-х розбірних частин (Стандарт 26 см — 11 750 ₴, Посилена 30 см — 12 200 ₴).",
      },
      {
        q: "Який чохол підходить до «Зубної щітки»?",
        a: "Для неї створено окремий компактний чохол (одна сумка) за 2 450 ₴.",
      },
    ],
  },
];

const EU_PRODUCTS: ProductItem[] = [
  BASE_GLOBAL_PRODUCTS[0],
  {
    id: "evminov-folding-2part-full",
    slug: "2-piece-full-board",
    sku: "EV-FOLD-2P-245",
    category: "board",
    boardType: "folding-2",
    name: "2-Piece Folding Full Evminov Board (230–245 cm • EU)",
    localizedNames: {
      en: "2-Piece Folding Full Evminov Board (230–245 cm)",
      es: "Tabla Evminov Plegable Completa de 2 Piezas (230–245 cm)",
      fr: "Planche Evminov Complète Pliable 2 Pièces (230–245 cm)",
      de: "2-teiliges Voll-Evminov Board (230–245 cm)",
      pl: "2-częściowa pełna deska Evminova (230–245 cm)",
      nl: "2-delig volledig Evminov Board (230–245 cm)",
      uk: "Профілактор Євмінова з 2-х частин (230–245 см)",
      ru: "Профилактор Евминова из 2-х частей (230–245 см)",
    },
    badge: "EU 2-Piece Full Length (230–245 cm) • €225 / €235",
    subtitle:
      "Full-length 230–245 cm Evminov Board in 2 demountable sections with precision steel coupler (€225 Standard 26 cm up to 100 kg / €235 Reinforced Wide 30 cm >100 kg) in Light or Dark finish. Ships disassembled in compact format across Europe.",
    keyFeature:
      "Full 230–245 cm 2-section board for Europe: Standard 26 cm (€225 EUR) or Reinforced Wide 30 cm (€235 EUR, >100 kg), Light or Dark finish.",
    directPriceUsd: 225,
    expressPriceUsd: 225,
    wideDirectPriceUsd: 235,
    wideExpressPriceUsd: 235,
    wideSurchargeUsd: 10,
    standIncluded: false,
    standOptional: true,
    standAddUsd: STAND_PRICE,
    weightLimitLbs: 220,
    wideWeightLimitLbs: 330,
    heightLimitLabel: "Board 230–245 cm (Users up to 193 cm / Wide 205 cm)",
    boardWeightLabel: "Width: 26 cm Standard / 30 cm Reinforced",
    material: "Resonant Carpathian Pine — Light (Light Natural Pine) or Dark (Dark Walnut Pine) with steel coupler",
    construction: "2-Piece Demountable Panel (230–245 cm) • 26 cm or 30 cm Width",
    mobility: "Disassembled 2-section transit across Europe • 1–2 weeks EU delivery",
    inclineRange: "8° to 90°",
    foldedDepth: "2 demountable sections with steel coupler",
    includes: [
      "Width choice: Standard 26 cm (€225 EUR, up to 100 kg) or Reinforced Wide 30 cm (€235 EUR, >100 kg / up to 150 kg)",
      "Finish choice: Light (Light Natural Pine) or Dark (Dark Walnut Pine)",
      "Patented Glisson Cervical Loop, brick/concrete/wood wall mounting kit, illustrated manual & official product passport",
      "Compatible with 4-Piece Ladder Stand (€100), Mounting Hooks (€17) & Wall Protection Panels (€75–€87)",
      "1–2 weeks EU dispatch • 60-Day Home Trial & 1-Year Warranty",
    ],
    finishes: ["Light Natural Pine", "Dark Walnut Pine"],
    image: "/images/products/board-perspective-view.jpg",
    galleryImages: [
      { url: "/images/products/board-perspective-view.jpg", label: "2-Piece Full Evminov Board (230–245 cm) — Light & Dark" },
      { url: "/images/products/board-studio-incline.jpg", label: "Full-Length Inclined Decompression (230–245 cm)" },
      { url: "/images/authentic/ladder-hooks-carriage-closeup.jpg", label: "Sliding Carriage & Steel Mounting Hooks" },
      { url: "/images/accessories/wall-panel-2piece-light.png", label: "Optional Wall Protection Panel" },
      { url: "/images/products/glisson-loop-studio.jpg", label: "Free Glisson Cervical Loop & Passport" },
      {
        url: "/images/authentic/studio-inverted-stretch-dark.jpg",
        label: "Full-Length Spinal Decompression Stretch",
        localizedLabels: {
          en: "Full-Length Spinal Decompression Stretch",
          es: "Descompresión Espinal Completa",
          fr: "Décompression Vertébrale Complète",
          de: "Ganzkörper-Dehnübung",
          pl: "Pełna dekompresja kręgosłupa",
          nl: "Volledige decompressieoefening",
          uk: "Розвантажувальне витягування хребта",
          ru: "Разгрузочное вытяжение позвоночника",
        },
      },
      {
        url: "/images/authentic/classic-board-on-wall-bars.png",
        label: "Mounted on Swedish Wall Bars with Hooks",
        localizedLabels: {
          en: "Mounted on Swedish Wall Bars with Hooks",
          es: "Fijación en Espaldera Sueca con Ganchos",
          fr: "Fixation sur Espalier Suédois",
          de: "Montage an Sprossenwand mit Haken",
          pl: "Montaż na drabince gimnastycznej",
          nl: "Montage op Zweeds wandrek met haken",
          uk: "Кріплення на шведську стінку за допомогою гачків",
          ru: "Крепление на шведскую стенку с помощью крючков",
        },
      },
    ],
    popular: false,
    faqs: [
      {
        q: "How does the 2-Piece Full Evminov Board differ from the 3-Piece model in Europe?",
        a: "Both span the full 230–245 cm clinical length: the 2-Piece model (€225 Standard / €235 Wide) splits into 2 sections for tighter single-joint rigidity, while the 3-Piece model (€240 / €250) splits under 120 cm for standard EU parcel couriers.",
      },
      {
        q: "Are the carriage and feet shipped disassembled?",
        a: "Yes — all European orders ship safely packed with the sliding carriage and feet wrapped separately for maximum protection and minimal volume in transit.",
      },
    ],
  },
  BASE_GLOBAL_PRODUCTS[1],
  {
    id: "evminov-solid-1part",
    slug: "1-piece-solid-board",
    sku: "EV-SOLID-1P-245",
    category: "board",
    boardType: "solid",
    name: "1-Piece Solid Evminov Board (230–245 cm • Private Carrier EU)",
    localizedNames: {
      en: "1-Piece Solid Evminov Board (230–245 cm)",
      es: "Tabla Evminov Maciza de 1 Pieza (230–245 cm)",
      fr: "Planche Evminov Monobloc 1 Pièce (230–245 cm)",
      de: "1-teiliges Massiv-Evminov Board (230–245 cm)",
      pl: "Jednoczęściowa deska Evminova (230–245 cm)",
      nl: "1-delig massief Evminov Board (230–245 cm)",
      uk: "Профілактор Євмінова цільний (230–245 см • 1 частина)",
      ru: "Профилактор Евминова цельный (230–245 см • 1 часть)",
    },
    badge: "Solid 1-Piece (230–245 cm) • Private Carrier EU • €195 / €205",
    subtitle:
      "Full 230–245 cm one-piece solid board (€195 Standard 26 cm / €205 Reinforced Wide 30 cm >100 kg, Light or Dark). Available to Europe strictly via buyer's private carrier (minibus, van, or car) — upon request we flat-pack only the bare wrapped wooden board while packing the sliding carriage and feet in a separate small box to occupy minimal space.",
    keyFeature:
      "One-piece solid panel (€195 Std / €205 Wide) — Private Carrier Delivery Only in Europe. Flat-packed on request: bare wooden panel + separate box with carriage & legs.",
    directPriceUsd: 195,
    expressPriceUsd: 195,
    wideDirectPriceUsd: 205,
    wideExpressPriceUsd: 205,
    wideSurchargeUsd: 10,
    standIncluded: false,
    standOptional: true,
    standAddUsd: STAND_PRICE,
    weightLimitLbs: 220,
    wideWeightLimitLbs: 330,
    heightLimitLabel: "Solid 230–245 cm (Users up to 193 cm / Wide 205 cm)",
    boardWeightLabel: "Width: 26 cm Standard / 30 cm Reinforced",
    material: "Solid Resonant Carpathian Pine — Light (Light Natural Pine) or Dark (Dark Walnut Pine) 1-piece panel",
    construction: "1-Piece Solid Panel (230–245 cm) • 26 cm or 30 cm • Private Carrier Only",
    mobility: "Private carrier (minibus/van/car) • Disassembled bare panel + separate carriage/legs box",
    inclineRange: "8° to 90°",
    foldedDepth: "230–245 cm flat wooden plank (carriage & feet packed separately in a small box)",
    includes: [
      "Width choice: Standard 26 cm (€195 EUR, up to 100 kg) or Reinforced Wide 30 cm (€205 EUR, >100 kg / up to 150 kg)",
      "Finish choice: Light (Light Natural Pine) or Dark (Dark Walnut Pine)",
      "Private Carrier Flat-Pack Option: On request we detach the sliding carriage & legs into a separate small box so only the wrapped flat board rests on the vehicle floor or overhead rack",
      "Free Glisson Cervical Loop, wall mounting kit, illustrated manual & official product passport",
      "Compatible with 4-Piece Ladder Stand (€100), Hooks (€17) & Solid Wall Panels (€75 / €78)",
    ],
    finishes: ["Light Natural Pine", "Dark Walnut Pine"],
    image: "/images/products/board-studio-incline.jpg",
    galleryImages: [
      { url: "/images/products/board-studio-incline.jpg", label: "1-Piece Solid Evminov Board (230–245 cm)" },
      { url: "/images/products/board-perspective-view.jpg", label: "Light Natural Pine & Dark Walnut Pine" },
      { url: "/images/accessories/wall-panel-2piece-dark-home.png", label: "Solid Board & Wall Protection Panel (€75/€78)" },
      { url: "/images/authentic/ladder-hooks-carriage-closeup.jpg", label: "Removable Sliding Handle Carriage & Hooks" },
      { url: "/images/products/board-studio-carriage.jpg", label: "Prone Spine Strengthening Posture" },
      { url: "/images/products/glisson-loop-studio.jpg", label: "Free Glisson Cervical Loop & Passport" },
      {
        url: "/images/authentic/studio-inverted-stretch-dark.jpg",
        label: "Full-Length Spinal Decompression Stretch",
        localizedLabels: {
          en: "Full-Length Spinal Decompression Stretch",
          es: "Descompresión Espinal Completa",
          fr: "Décompression Vertébrale Complète",
          de: "Vollständige Wirbelsäulenentlastung",
          pl: "Pełna dekompresja kręgosłupa",
          nl: "Volledige decompressie van de wervelkolom",
          uk: "Розгрузочне витягування хребта на Профілакторі",
          ru: "Разгрузочное вытяжение позвоночника на Профилакторе",
        },
      },
      {
        url: "/images/authentic/studio-bridge-dark.jpg",
        label: "Deep Core & Paraspinal Strengthening",
        localizedLabels: {
          en: "Deep Core & Paraspinal Strengthening",
          es: "Fortalecimiento Muscular Profundo",
          fr: "Renforcement Musculaire Profond",
          de: "Tiefenmuskulatur-Kräftigung",
          pl: "Wzmacnianie głębokiego gorsetu mięśniowego",
          nl: "Versterking van het diepe spierkorset",
          uk: "Силове зміцнення глибоких м'язів спини",
          ru: "Силовое укрепление глубоких мышц спины",
        },
      },
      {
        url: "/images/authentic/classic-board-on-wall-bars.png",
        label: "Mounted on Swedish Wall Bars with Hooks",
        localizedLabels: {
          en: "Mounted on Swedish Wall Bars with Hooks",
          es: "Montaje en Espaldera Sueca con Ganchos",
          fr: "Fixation sur Espalier Suédois",
          de: "Montage an Sprossenwand mit Haken",
          pl: "Montaż na drabince gimnastycznej",
          nl: "Montage op Zweeds wandrek met haken",
          uk: "Кріплення на шведську стінку за допомогою гачків",
          ru: "Крепление на шведскую стенку с помощью крючков",
        },
      },
    ],
    popular: false,
    faqs: [
      {
        q: "How can I order the 1-Piece Solid Evminov Board to Europe?",
        a: "While our 2-piece (€225–€250) and 3-piece (€240–€250) folding boards ship via standard EU couriers, the 230–245 cm one-piece solid board (€195 Standard / €205 Wide) exceeds standard 120 cm parcel limits and is delivered to Europe exclusively via your private carrier (minibus, bus, van, or personal car).",
      },
      {
        q: "How do you pack it so it takes minimal space in a minibus or car?",
        a: "Upon request, we disassemble the 1-piece board for ultra-compact transport: we wrap only the flat wooden panel (which easily lies flat on the vehicle floor or overhead bus rack), and place the sliding handle carriage and support feet into a separate small box.",
      },
    ],
  },
];

export const PRODUCTS: ProductItem[] = IS_UKRAINE
  ? UA_PRODUCTS
  : IS_EUROPE
  ? EU_PRODUCTS
  : BASE_GLOBAL_PRODUCTS;

export function getProductBySlug(slug: string): ProductItem | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getAllProductSlugs(): string[] {
  return PRODUCTS.map((p) => p.slug);
}
