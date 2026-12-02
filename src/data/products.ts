import { Locale } from "@/i18n/types";
import { IS_CANADA, IS_EUROPE, IS_UKRAINE } from "@/lib/region-config";

export interface ProductGalleryImage {
  url: string;
  label: string;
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
  | "wall-panel-standard-2pc"
  | "wall-panel-wide-2pc";

export const STAND_PRICE = IS_UKRAINE ? 5000 : IS_EUROPE ? 255 : IS_CANADA ? 395 : 275;
export const HOOKS_PRICE = IS_UKRAINE ? 850 : IS_EUROPE ? 35 : IS_CANADA ? 50 : 35;
export const CARRY_CASE_PRICE = IS_UKRAINE ? 2400 : IS_EUROPE ? 95 : IS_CANADA ? 150 : 105;
export const WALL_PANEL_STD_PRICE = IS_UKRAINE ? 3600 : IS_EUROPE ? 145 : IS_CANADA ? 220 : 155;
export const WALL_PANEL_WIDE_PRICE = IS_UKRAINE ? 4100 : IS_EUROPE ? 165 : IS_CANADA ? 250 : 175;

export interface OfficialAccessory {
  id: OfficialAccessoryId;
  sku: string;
  priceUsd: number;
  priceUsdBase: number;
  priceCad: number;
  priceEur: number;
  priceUah: number;
  image: string;
  compatibleWith: "all" | "3-piece-travel-board" | "2-piece-folding-board";
  tag: Record<Locale, string>;
  name: Record<Locale, string>;
  spec: Record<Locale, string>;
  desc: Record<Locale, string>;
}

export const OFFICIAL_ACCESSORIES: OfficialAccessory[] = [
  {
    id: "ladder-stand-4pc",
    sku: "EV-STAND-4PC-123",
    priceUsd: STAND_PRICE,
    priceUsdBase: 275,
    priceCad: 395,
    priceEur: 255,
    priceUah: 5000,
    image: "/images/authentic/evminov-board-profile.jpg",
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
    priceEur: 35,
    priceUah: 850,
    image: "/images/products/board-wall-mount-hardware.jpg",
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
    priceEur: 95,
    priceUah: 2400,
    image: "/images/products/board-natural-pine-finish.jpg",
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
    priceEur: 95,
    priceUah: 2400,
    image: "/images/products/board-natural-pine-finish.jpg",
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
    priceEur: 145,
    priceUah: 3600,
    image: "/images/products/board-studio-woodgrain.jpg",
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
    priceEur: 165,
    priceUah: 4100,
    image: "/images/products/board-studio-woodgrain.jpg",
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
];

export const PRODUCTS: ProductItem[] = [
  {
    id: "evminov-folding-3part",
    slug: "3-piece-travel-board",
    sku: "EV-FOLD-3P-245",
    category: "board",
    boardType: "folding-3",
    name: IS_UKRAINE
      ? "Профілактор Євмінова розбірний з 3-х частин (230–245 см)"
      : IS_EUROPE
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
    badge: IS_UKRAINE
      ? "Україна • 3 секції (230–245 см) • 26 см / 30 см"
      : IS_EUROPE
      ? "EU Direct • 3-Piece (230–245 cm) • 26 cm / 30 cm"
      : "US & Canada Flagship • 3-Piece (230–245 cm) • 26 cm / 30 cm",
    subtitle: IS_UKRAINE
      ? "Повнорозмірний 3-секційний Профілактор Євмінова (230–245 см) напряму з виробництва: швидка доставка Новою Поштою по Україні (1–3 дні) або самовивіз у Києві та Одесі. Стандарт 26 см (до 100 кг) або Посилений широкий 30 см (до 150 кг), світла вільха або темний горіх."
      : IS_EUROPE
      ? "Full-length 230–245 cm home spinal decompression device engineered in 3 demountable sections for direct European courier delivery (5–12 business days, €0 extra shipping, 0% EU customs duty under HS 9506.91). Choose Standard 26 cm (up to 100 kg) or Heavy-Duty Reinforced Wide 30 cm (>100 kg / up to 150 kg) in Light or Dark finish — a head-up inversion table alternative."
      : "Full-length 230–245 cm (90.5\"–96.5\") home spinal decompression device engineered exclusively in 3 demountable sections for US & Canada international courier delivery (~2 weeks). Choose Standard 26 cm (up to 100 kg / 220 lbs) or Heavy-Duty Reinforced Wide 30 cm (>100 kg / up to 330 lbs) in Light or Dark finish — a head-up inversion table alternative.",
    keyFeature: IS_UKRAINE
      ? "Повна довжина 230–245 см, 3 секції до 120 см для зручної доставки Новою Поштою. Стандарт 26 см (10 900 ₴) або Посилена 30 см (11 700 ₴). Опційно: стійка-драбинка та сумки-чохли."
      : IS_EUROPE
      ? "Full 230–245 cm 3-piece home spinal decompression board with precision steel couplers. Choose Standard 26 cm or Heavy-Duty Wide 30 cm (up to 150 kg), Light or Dark finish. Optional 4-Piece Ladder Stand & 2-Bag Case Set."
      : "Full 230–245 cm 3-piece home spinal decompression board with precision steel couplers. Choose Standard 26 cm or Heavy-Duty Wide 30 cm (up to 330 lbs), Light or Dark finish. Optional 4-Piece Ladder Stand & 2-Bag Case Set.",
    directPriceUsd: IS_UKRAINE ? 10900 : IS_EUROPE ? 445 : IS_CANADA ? 635 : 480,
    expressPriceUsd: IS_UKRAINE ? 10900 : IS_EUROPE ? 445 : IS_CANADA ? 777 : 595,
    wideDirectPriceUsd: IS_UKRAINE ? 11700 : IS_EUROPE ? 475 : IS_CANADA ? 735 : 510,
    wideExpressPriceUsd: IS_UKRAINE ? 11700 : IS_EUROPE ? 475 : IS_CANADA ? 835 : 630,
    wideSurchargeUsd: IS_UKRAINE ? 800 : IS_EUROPE ? 30 : IS_CANADA ? 100 : 30,
    standIncluded: false,
    standOptional: true,
    standAddUsd: STAND_PRICE,
    weightLimitLbs: 220,
    wideWeightLimitLbs: 330,
    heightLimitLabel: IS_UKRAINE
      ? "Довжина 230–245 см (Зріст до 193 см / Широка до 205 см)"
      : IS_EUROPE
      ? "Board 230–245 cm (Users up to 193 cm / Wide 205 cm)"
      : "Board 230–245 cm (Users up to 6'4\" / Wide 6'9\")",
    boardWeightLabel: "Width: 26 cm Standard / 30 cm Reinforced",
    material: "Resonant Light (Natural Warm Amber Alder) or Dark (Dark Walnut Pine) with dual steel couplers",
    construction: "3-Piece Demountable Panel Only (230–245 cm) • 26 cm or 30 cm Width",
    mobility: IS_UKRAINE
      ? "Нова Пошта по Україні (1–3 дні) • Київ та Одеса самовивіз • 6 аксесуарів"
      : IS_EUROPE
      ? "EU Direct Courier (5–12 business days • 0% EU Duty HS 9506.91) • 6 Official Accessories"
      : "International Courier Ready (~2 weeks US & Canada) • 6 Official Accessories",
    inclineRange: "8° to 90°",
    foldedDepth: "3 demountable sections (under 120 cm packed for international parcel transit)",
    includes: [
      IS_UKRAINE
        ? "Ширина на вибір: Стандарт 26 см (10 900 ₴, до 100 кг) або Посилена широка 30 см (11 700 ₴, до 150 кг)"
        : IS_EUROPE
        ? "Width choice: Standard 26 cm (€445 EU Direct, up to 100 kg) or Reinforced Wide 30 cm (€475 EU Direct, up to 150 kg)"
        : IS_CANADA
        ? "Width choice: Standard 26 cm ($635 Direct from Ukraine / $777 Express CAD) or Reinforced Wide 30 cm ($735 Direct / $835 Express CAD, for >100 kg)"
        : "Width choice: Standard 26 cm ($480 Direct from Ukraine / $595 Express USD) or Reinforced Wide 30 cm ($510 Direct / $630 Express USD, for >100 kg / up to 330 lbs)",
      "Finish choice: Light (Natural Warm Amber Alder) or Dark (Dark Walnut Pine)",
      IS_UKRAINE
        ? "Петля Гліссона у подарунок, набір кріплення на стіну (цегла/бетон), методичка вправ та техпаспорт із голограмою"
        : IS_EUROPE
        ? "Patented Glisson Cervical Loop, brick/concrete/wood wall mounting kit, illustrated manual & official product passport"
        : "Patented Glisson Cervical Loop, wall mounting hardware, illustrated manual & official product passport",
      "Compatible with 4-Piece Ladder Stand (max 123 cm), Mounting Hooks, 2-Bag Case Set & 2-Piece Wall Protection Panels",
      IS_UKRAINE
        ? "Доставка Новою Поштою 1–3 дні по Україні • 60 днів тесту та гарантія 1 рік від виробника"
        : IS_EUROPE
        ? "5–12 business days EU Direct via Nova Post Europe, DHL & DPD • 60-Day Home Trial & 1-Year Warranty"
        : "~2 weeks delivery via international carriers • 60-Day Home Trial & 1-Year Warranty",
    ],
    finishes: ["Natural Warm Amber Alder", "Dark Walnut Pine"],
    image: "/images/authentic/hero-full-device-traction.jpg",
    galleryImages: [
      { url: "/images/authentic/hero-full-device-traction.jpg", label: "3-Piece Evminov Board (230–245 cm)" },
      { url: "/images/products/board-perspective-view.jpg", label: "Light & Dark Wood Finishes" },
      { url: "/images/products/board-natural-pine-finish.jpg", label: "Optional 2-Bag Protective Case Set" },
      { url: "/images/products/board-wall-mount-hardware.jpg", label: "Optional Ladder/Wall Mounting Hooks" },
      { url: "/images/products/board-studio-woodgrain.jpg", label: "Optional 2-Piece Wall Protection Panel" },
      { url: "/images/products/glisson-loop-studio.jpg", label: "Free Glisson Cervical Loop" },
    ],
    popular: true,
    faqs: [
      {
        q: IS_EUROPE
          ? "Why does the full-length Evminov Board ship across Europe in 3 demountable sections?"
          : "Why does the full-length Evminov Board ship to the US & Canada in 3 pieces?",
        a: IS_EUROPE
          ? "European parcel couriers (Nova Post Europe, DHL, DPD) enforce a 120 cm parcel limit. Our 3-Piece Demountable Evminov Board delivers the full 230–245 cm clinical training length while packing safely under 120 cm for 5–12 business day EU Direct delivery with €0 extra shipping."
          : "International parcel couriers enforce a 120 cm maximum package length. Our 3-Piece Demountable Evminov Board delivers the full 230–245 cm (90.5\"–96.5\") clinical training length while packing safely under 120 cm for ~2-week courier delivery across the US and Canada.",
      },
      {
        q: "Should I choose Standard 26 cm or Reinforced Wide 30 cm?",
        a: IS_EUROPE
          ? "Choose Standard 26 cm (€445 EU Direct) if you weigh up to 100 kg. Choose Reinforced Wide 30 cm (€475 EU Direct) if you weigh over 100 kg (rated up to 150 kg) or prefer extra shoulder width. Both widths come in Light or Dark finish and fit our 4-Piece Demountable Ladder Stand (€255)."
          : IS_CANADA
          ? "Choose Standard 26 cm ($635 Direct from Ukraine / $777 Express CAD) if you weigh up to 100 kg (220 lbs). Choose Reinforced Wide 30 cm ($735 Direct / $835 Express CAD) if you weigh over 100 kg (up to 150 kg / 330 lbs). Both widths are available in Light and Dark finishes."
          : "Choose Standard 26 cm ($480 Direct from Ukraine / $595 Express USD) if you weigh up to 100 kg (220 lbs). Choose Reinforced Wide 30 cm ($510 Direct / $630 Express USD) if you weigh over 100 kg (rated up to 150 kg / 330 lbs) or prefer extra shoulder width. Both widths are available in Light and Dark finishes and fit our 4-Piece Demountable Ladder Stand.",
      },
      {
        q: "Why choose the 3-Piece Evminov Board as a home spinal decompression device instead of an inversion table?",
        a: IS_EUROPE
          ? "Unlike bulky 90° inversion tables, this heavy-duty home spinal decompression board (up to 150 kg in Wide 30 cm) keeps your head elevated at 8°–35° with zero ankle clamps, includes a Glisson Cervical Loop, mounts easily to European brick/concrete walls, and pairs with the optional 4-Piece Ladder Stand (€255) or 2-Bag Case Set (€95)."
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
    directPriceUsd: IS_UKRAINE ? 9950 : IS_EUROPE ? 420 : IS_CANADA ? 620 : 455,
    expressPriceUsd: IS_UKRAINE ? 9950 : IS_EUROPE ? 420 : IS_CANADA ? 770 : 565,
    wideDirectPriceUsd: IS_UKRAINE ? 10750 : IS_EUROPE ? 460 : IS_CANADA ? 705 : 495,
    wideExpressPriceUsd: IS_UKRAINE ? 10750 : IS_EUROPE ? 460 : IS_CANADA ? 830 : 595,
    wideSurchargeUsd: IS_UKRAINE ? 800 : IS_EUROPE ? 40 : IS_CANADA ? 85 : 40,
    standIncluded: false,
    standOptional: true,
    standAddUsd: STAND_PRICE,
    weightLimitLbs: 220,
    wideWeightLimitLbs: 330,
    heightLimitLabel: IS_UKRAINE
      ? "Компактна 2-секційна (Зріст до 193 см / Широка до 205 см)"
      : IS_EUROPE
      ? "Compact 2-Piece (Users up to 193 cm / Wide 205 cm)"
      : "Compact 2-Piece (Users up to 6'4\" / Wide 6'9\")",
    boardWeightLabel: "Width: 26 cm Standard / 30 cm Reinforced",
    material: "Resonant Light (Natural Warm Amber Alder) or Dark (Dark Walnut Pine) with steel coupler",
    construction: "2-Piece Demountable Panel (2 Sections Only) • 26 cm or 30 cm Width",
    mobility: IS_UKRAINE
      ? "Зберігання у шафі • Нова Пошта по Україні 1–3 дні"
      : IS_EUROPE
      ? "Compact Home Storage • EU Direct Courier (5–12 business days, €0 extra)"
      : "Compact Home Storage • International Courier (~2 weeks US & Canada)",
    inclineRange: "8° to 90°",
    foldedDepth: "2 compact demountable halves (fits closets, under bed, or single carry bag)",
    includes: [
      IS_UKRAINE
        ? "Ширина на вибір: Стандарт 26 см (9 950 ₴, до 100 кг) або Посилена широка 30 см (10 750 ₴, до 150 кг)"
        : IS_EUROPE
        ? "Width choice: Standard 26 cm (€420 EU Direct, up to 100 kg) or Reinforced Wide 30 cm (€460 EU Direct, up to 150 kg)"
        : IS_CANADA
        ? "Width choice: Standard 26 cm ($620 Direct from Ukraine / $770 Express CAD) or Reinforced Wide 30 cm ($705 Direct / $830 Express CAD, for >100 kg)"
        : "Width choice: Standard 26 cm ($455 Direct from Ukraine / $565 Express USD) or Reinforced Wide 30 cm ($495 Direct / $595 Express USD, for >100 kg / up to 330 lbs)",
      "Finish choice: Light (Natural Warm Amber Alder) or Dark (Dark Walnut Pine)",
      IS_UKRAINE
        ? "Петля Гліссона у подарунок, набір кріплення на стіну, методичка та техпаспорт із голограмою"
        : IS_EUROPE
        ? "Patented Glisson Cervical Loop, brick/concrete/wood wall mounting kit, illustrated manual & official product passport"
        : "Patented Glisson Cervical Loop, wall mounting hardware, illustrated manual & official product passport",
      `Compatible with Single Carry Case Bag (${IS_UKRAINE ? `${CARRY_CASE_PRICE} ₴` : IS_EUROPE ? `€${CARRY_CASE_PRICE}` : `$${CARRY_CASE_PRICE}`}), 4-Piece Ladder Stand (max 123 cm, ${IS_UKRAINE ? `${STAND_PRICE} ₴` : IS_EUROPE ? `€${STAND_PRICE}` : `$${STAND_PRICE}`}), and Mounting Hooks (${IS_UKRAINE ? `${HOOKS_PRICE} ₴` : IS_EUROPE ? `€${HOOKS_PRICE}` : `$${HOOKS_PRICE}`})`,
      IS_UKRAINE
        ? "Доставка Новою Поштою 1–3 дні по Україні • 60 днів тесту та гарантія 1 рік"
        : IS_EUROPE
        ? "5–12 business days EU Direct via Nova Post Europe, DHL & DPD • 60-Day Home Trial & 1-Year Warranty"
        : "~2 weeks delivery via international carriers • 60-Day Home Trial & 1-Year Warranty",
    ],
    finishes: ["Natural Warm Amber Alder", "Dark Walnut Pine"],
    image: "/images/authentic/evminov-board-profile.jpg",
    galleryImages: [
      { url: "/images/authentic/evminov-board-profile.jpg", label: "2-Piece Folding Evminov Board" },
      { url: "/images/products/board-perspective-view.jpg", label: "Light & Dark Wood Finishes" },
      { url: "/images/products/board-studio-incline.jpg", label: "Dark Walnut Pine Finish" },
      { url: "/images/authentic/hero-carriage-traction-detail.jpg", label: "Cushioned Multi-Position Grips" },
      { url: "/images/products/board-wall-mount-hardware.jpg", label: "Optional Stand/Wall Mounting Hooks" },
      { url: "/images/products/glisson-loop-studio.jpg", label: "Free Glisson Cervical Loop" },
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
          ? "EU Direct orders dispatch from our Ukrainian workshop via Nova Post Europe, DHL, or DPD in 5–12 business days with €0 extra shipping and 0% EU customs duty on HS 9506.91 under the EU–Ukraine Free Trade Agreement."
          : "All demountable 2-piece and 3-piece Evminov Boards ship via tracked international couriers and typically arrive in approximately 2 weeks across the United States and Canada.",
      },
      {
        q: "Is the 2-Piece model a good portable lumbar traction device or mini inversion table alternative?",
        a: IS_EUROPE
          ? "Yes — it packs into 2 compact sections that store neatly inside an apartment wardrobe or the optional Single Carry Bag (€95), takes up minimal floor space, and delivers 8°–35° lumbar and cervical decompression without hanging upside down."
          : IS_CANADA
          ? "Yes — it packs into 2 compact sections that store inside a closet or the optional Single Carry Bag ($150 CAD), weighs far less than bulky mini inversion tables, and delivers 8°–35° lumbar and cervical decompression without hanging upside down."
          : "Yes — it packs into 2 compact sections that fit inside an apartment closet or the optional Single Carry Bag ($105 USD), takes up minimal space compared to mini inversion tables, and provides 8°–35° lumbar and cervical traction without hanging upside down.",
      },
    ],
  },
];

export function getProductBySlug(slug: string): ProductItem | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getAllProductSlugs(): string[] {
  return PRODUCTS.map((p) => p.slug);
}
