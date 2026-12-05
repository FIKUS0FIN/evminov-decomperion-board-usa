export interface EdgeProductSummary {
  slug: string;
  sku: string;
  name: string;
  currency: "USD" | "CAD" | "EUR" | "UAH";
  directPrice: number;
  expressPrice: number;
  wideDirectPrice: number;
  wideExpressPrice: number;
  /** Backwards-compatible aliases (equal to regional currency amount) */
  directPriceUsd: number;
  expressPriceUsd: number;
  weightLimitLbs: number;
  wideWeightLimitLbs: number;
  heightLimit: string;
  widths: string[];
  finishes: string[];
  url: string;
  orderUrl: string;
  summary: string;
}

export interface EdgeAccessorySummary {
  id: string;
  sku: string;
  name: string;
  price: number;
  currency: "USD" | "CAD" | "EUR" | "UAH";
  compatibleWith:
    | "all"
    | "1-piece-solid-board"
    | "2-piece-full-board"
    | "3-piece-travel-board"
    | "2-piece-folding-board";
  summary: string;
}

export interface RegionalEdgeConfig {
  isCanada: boolean;
  isEurope: boolean;
  isUkraine: boolean;
  region: "US" | "CA" | "EU" | "UA";
  origin: string;
  host: string;
  brand: string;
  currency: "USD" | "CAD" | "EUR" | "UAH";
  phone: string;
  whatsapp: string;
  telegram: string;
  email: string;
  ordersEmail: string;
  hub: string;
  benefitsNote: string;
}

export const SUPPORTED_EDGE_LOCALES = ["en", "es", "fr", "de", "pl", "nl", "uk", "ru"] as const;
export const US_EDGE_LOCALES = ["en", "es", "fr", "uk", "ru"] as const;
export const CANADA_EDGE_LOCALES = ["en", "fr", "uk", "ru"] as const;
export const UA_EDGE_LOCALES = ["uk", "ru"] as const;

export function getRegionalEdgeConfig(originOrUrl?: string): RegionalEdgeConfig {
  const lower = (originOrUrl || "").toLowerCase();
  const isCanada = lower.includes("evminovcanada.com");
  const isEurope = lower.includes("evminov.shop");
  const isUkraine = lower.includes("evminovsboard.kyiv.ua");

  if (isCanada) {
    return {
      isCanada: true,
      isEurope: false,
      isUkraine: false,
      region: "CA",
      origin: "https://evminovcanada.com",
      host: "evminovcanada.com",
      brand: "Evminov Spine Systems Canada",
      currency: "CAD",
      phone: "+1 (747) 306-0140",
      whatsapp: "https://wa.me/17473060140",
      telegram: "https://t.me/evminovusa",
      email: "support@evminovcanada.com",
      ordersEmail: "orders@evminovcanada.com",
      hub: "Canada Nationwide Courier Delivery (All Provinces) • North American Hub: Glendale, CA",
      benefitsNote:
        "Itemized wellness equipment receipt + printable Letter of Medical Necessity (LMN) Builder at /guides/hsa-fsa-spinal-decompression-lmn-guide/#lmn-builder provided for Canadian Extended Health Benefits & CRA Medical Expense claims (subject to plan approval).",
    };
  }

  if (isEurope) {
    return {
      isCanada: false,
      isEurope: true,
      isUkraine: false,
      region: "EU",
      origin: "https://evminov.shop",
      host: "evminov.shop",
      brand: "Evminov Spine Systems Europe",
      currency: "EUR",
      phone: "+380 98 900 92 93",
      whatsapp: "https://wa.me/380989009293",
      telegram: "https://t.me/+380989009293",
      email: "support@evminov.shop",
      ordersEmail: "orders@evminov.shop",
      hub: "Direct European Workshop Dispatch (1–2 Weeks across EU, UK & Europe • €0 Extra Shipping • 0% EU Customs Duty)",
      benefitsNote:
        "Formal itemized EUR invoice with HS Code 9506.91 included for EU private insurance / Mutuelle / Privatkasse / Vitaliteitsbudget reimbursement (plus printable LMN Builder at /guides/hsa-fsa-spinal-decompression-lmn-guide/#lmn-builder).",
    };
  }

  if (isUkraine) {
    return {
      isCanada: false,
      isEurope: false,
      isUkraine: true,
      region: "UA",
      origin: "https://evminovsboard.kyiv.ua",
      host: "evminovsboard.kyiv.ua",
      brand: "Evminov Україна (evminovsboard.kyiv.ua)",
      currency: "UAH",
      phone: "+380 98 900 92 93",
      whatsapp: "https://wa.me/380989009293",
      telegram: "https://t.me/+380989009293",
      email: "support@evminovsboard.kyiv.ua",
      ordersEmail: "orders@evminovsboard.kyiv.ua",
      hub: "Доставка по Україні за 3–5 робочих днів та самовивіз у Києві й Одесі (Telegram, WhatsApp, Viber +380 98 900 92 93)",
      benefitsNote:
        "Офіційний паспорт виробу, 1 рік гарантії виробника та індивідуальний підбір цільного чи розбірного Профілактора по Україні.",
    };
  }

  return {
    isCanada: false,
    isEurope: false,
    isUkraine: false,
    region: "US",
    origin: "https://evminovusa.com",
    host: "evminovusa.com",
    brand: "Evminov Spine Systems USA",
    currency: "USD",
    phone: "+1 (747) 306-0140",
    whatsapp: "https://wa.me/17473060140",
    telegram: "https://t.me/evminovusa",
    email: "support@evminovusa.com",
    ordersEmail: "orders@evminovusa.com",
    hub: "4525 San Fernando Rd, Unit H, Glendale, CA 91204, USA",
    benefitsNote:
      "Itemized wellness equipment receipt + free printable Letter of Medical Necessity (LMN) Builder at /guides/hsa-fsa-spinal-decompression-lmn-guide/#lmn-builder provided for ~25–35% pre-tax HSA/FSA reimbursement (requires healthcare provider LMN and plan approval).",
  };
}

export function getRegionalEdgeProducts(originOrUrl?: string): EdgeProductSummary[] {
  const cfg = getRegionalEdgeConfig(originOrUrl);
  const c = cfg.currency;
  const o = cfg.origin;

  if (cfg.isUkraine) {
    return [
      {
        slug: "1-piece-solid-board",
        sku: "EV-SOLID-1P-245",
        name: "Профілактор Євмінова цільний (230–245 см • 1 частина — Вибір №1)",
        currency: c,
        directPrice: 9550,
        expressPrice: 9550,
        wideDirectPrice: 10000,
        wideExpressPrice: 10000,
        directPriceUsd: 9550,
        expressPriceUsd: 9550,
        weightLimitLbs: 220,
        wideWeightLimitLbs: 330,
        heightLimit: "Панель 230–245 см (до 193 см Стандарт / 205 см Широкий)",
        widths: ["Стандарт 26 см (до 100 кг) — 9 550 ₴", "Посилений 30 см (>100 кг) — 10 000 ₴"],
        finishes: ["Світлий (Натуральна Сосна)", "Темний (Темний Горіх)"],
        url: `${o}/products/1-piece-solid-board/`,
        orderUrl: `${o}/order/?product=1-piece-solid-board&width=standard&step=1#order-form`,
        summary:
          "Класичний цільний Профілактор з 1 частини (найвигідніша ціна та доставка по Україні за 3–5 робочих днів). Петля Гліссона у подарунок та гарантія 1 рік.",
      },
      {
        slug: "2-piece-full-board",
        sku: "EV-FOLD-2P-245",
        name: "Профілактор Євмінова з 2-х частин (230–245 см)",
        currency: c,
        directPrice: 11100,
        expressPrice: 11100,
        wideDirectPrice: 11550,
        wideExpressPrice: 11550,
        directPriceUsd: 11100,
        expressPriceUsd: 11100,
        weightLimitLbs: 220,
        wideWeightLimitLbs: 330,
        heightLimit: "Панель 230–245 см (до 193 см Стандарт / 205 см Широкий)",
        widths: ["Стандарт 26 см (до 100 кг) — 11 100 ₴", "Посилений 30 см (>100 кг) — 11 550 ₴"],
        finishes: ["Світлий (Натуральна Сосна)", "Темний (Темний Горіх)"],
        url: `${o}/products/2-piece-full-board/`,
        orderUrl: `${o}/order/?product=2-piece-full-board&width=standard&step=1#order-form`,
        summary:
          "Повнорозмірна розбірна панель з 2-х частин для зручного занесення в ліфт або перевезення в авто (доставка 3–5 робочих днів).",
      },
      {
        slug: "3-piece-travel-board",
        sku: "EV-FOLD-3P-245",
        name: "Профілактор Євмінова з 3-х частин (230–245 см)",
        currency: c,
        directPrice: 11750,
        expressPrice: 11750,
        wideDirectPrice: 12200,
        wideExpressPrice: 12200,
        directPriceUsd: 11750,
        expressPriceUsd: 11750,
        weightLimitLbs: 220,
        wideWeightLimitLbs: 330,
        heightLimit: "Панель 230–245 см (до 193 см Стандарт / 205 см Широкий)",
        widths: ["Стандарт 26 см (до 100 кг) — 11 750 ₴", "Посилений 30 см (>100 кг) — 12 200 ₴"],
        finishes: ["Світлий (Натуральна Сосна)", "Темний (Темний Горіх)"],
        url: `${o}/products/3-piece-travel-board/`,
        orderUrl: `${o}/order/?product=3-piece-travel-board&width=standard&step=1#order-form`,
        summary:
          "Компактна у пакуванні 3-секційна панель 230–245 см для подорожей (сумісна з комплектом із 2 сумок-чохлів за 2 450 ₴).",
      },
      {
        slug: "2-piece-folding-board",
        sku: "EV-FOLD-2P-ST",
        name: "«Зубна щітка для хребта» (тільки з 2-х частин)",
        currency: c,
        directPrice: 11750,
        expressPrice: 11750,
        wideDirectPrice: 12200,
        wideExpressPrice: 12200,
        directPriceUsd: 11750,
        expressPriceUsd: 11750,
        weightLimitLbs: 220,
        wideWeightLimitLbs: 330,
        heightLimit: "Компактна 2-секційна (до 193 см Стандарт / 205 см Широка)",
        widths: ["Стандарт 26 см (до 100 кг) — 11 750 ₴", "Посилена 30 см (>100 кг) — 12 200 ₴"],
        finishes: ["Світлий (Натуральна Сосна)", "Темний (Темний Горіх)"],
        url: `${o}/products/2-piece-folding-board/`,
        orderUrl: `${o}/order/?product=2-piece-folding-board&width=standard&step=1#order-form`,
        summary:
          "Компактна модель з 2-х частин (окрема сумка-чохол 2 450 ₴), доставка по Україні 3–5 робочих днів.",
      },
    ];
  }

  if (cfg.isEurope) {
    return [
      {
        slug: "3-piece-travel-board",
        sku: "EV-FOLD-3P-245",
        name: "3-Piece Folding Evminov Board (230–245 cm • EU Courier Flagship)",
        currency: c,
        directPrice: 240,
        expressPrice: 240,
        wideDirectPrice: 250,
        wideExpressPrice: 250,
        directPriceUsd: 240,
        expressPriceUsd: 240,
        weightLimitLbs: 220,
        wideWeightLimitLbs: 330,
        heightLimit: "Board 230–245 cm (up to 193 cm Standard / 205 cm Wide)",
        widths: ["Standard 26 cm (up to 100 kg) — €240 EUR", "Reinforced Wide 30 cm (>100 kg) — €250 EUR"],
        finishes: ["Light (Light Natural Pine)", "Dark (Dark Walnut Pine)"],
        url: `${o}/products/3-piece-travel-board/`,
        orderUrl: `${o}/order/?product=3-piece-travel-board&width=standard&step=1#order-form`,
        summary:
          "Full-length 230–245 cm demountable 3-piece Evminov Board (<=120 cm courier packed, 1–2 weeks EU Direct) with free Glisson Cervical Loop, wall mount kit & 1-Year Warranty.",
      },
      {
        slug: "2-piece-full-board",
        sku: "EV-FOLD-2P-245",
        name: "2-Piece Folding Full Evminov Board (230–245 cm • EU)",
        currency: c,
        directPrice: 225,
        expressPrice: 225,
        wideDirectPrice: 235,
        wideExpressPrice: 235,
        directPriceUsd: 225,
        expressPriceUsd: 225,
        weightLimitLbs: 220,
        wideWeightLimitLbs: 330,
        heightLimit: "Board 230–245 cm (up to 193 cm Standard / 205 cm Wide)",
        widths: ["Standard 26 cm (up to 100 kg) — €225 EUR", "Reinforced Wide 30 cm (>100 kg) — €235 EUR"],
        finishes: ["Light (Light Natural Pine)", "Dark (Dark Walnut Pine)"],
        url: `${o}/products/2-piece-full-board/`,
        orderUrl: `${o}/order/?product=2-piece-full-board&width=standard&step=1#order-form`,
        summary:
          "Full-length 230–245 cm board split in 2 sections with precision steel coupler (€225 Std / €235 Wide EUR), shipped disassembled across Europe in 1–2 weeks.",
      },
      {
        slug: "2-piece-folding-board",
        sku: "EV-FOLD-2P-ST",
        name: "2-Piece Folding Evminov Board (\"Spine Toothbrush\" • 2 Sections Only)",
        currency: c,
        directPrice: 240,
        expressPrice: 240,
        wideDirectPrice: 250,
        wideExpressPrice: 250,
        directPriceUsd: 240,
        expressPriceUsd: 240,
        weightLimitLbs: 220,
        wideWeightLimitLbs: 330,
        heightLimit: "Compact 2-Piece (up to 193 cm Standard / 205 cm Wide)",
        widths: ["Standard 26 cm (up to 100 kg) — €240 EUR", "Reinforced Wide 30 cm (>100 kg) — €250 EUR"],
        finishes: ["Light (Light Natural Pine)", "Dark (Dark Walnut Pine)"],
        url: `${o}/products/2-piece-folding-board/`,
        orderUrl: `${o}/order/?product=2-piece-folding-board&width=standard&step=1#order-form`,
        summary:
          "Compact 2-section only \"Spine Toothbrush\" model (€240 Std / €250 Wide EUR) for fast closet storage; optional Single Carry Bag (€50 EUR).",
      },
      {
        slug: "1-piece-solid-board",
        sku: "EV-SOLID-1P-245",
        name: "1-Piece Solid Evminov Board (230–245 cm • Private Carrier EU)",
        currency: c,
        directPrice: 195,
        expressPrice: 195,
        wideDirectPrice: 205,
        wideExpressPrice: 205,
        directPriceUsd: 195,
        expressPriceUsd: 195,
        weightLimitLbs: 220,
        wideWeightLimitLbs: 330,
        heightLimit: "Solid 230–245 cm (up to 193 cm Standard / 205 cm Wide)",
        widths: ["Standard 26 cm (up to 100 kg) — €195 EUR", "Reinforced Wide 30 cm (>100 kg) — €205 EUR"],
        finishes: ["Light (Light Natural Pine)", "Dark (Dark Walnut Pine)"],
        url: `${o}/products/1-piece-solid-board/`,
        orderUrl: `${o}/order/?product=1-piece-solid-board&width=standard&step=1#order-form`,
        summary:
          "1-piece solid 230–245 cm board (€195 Std / €205 Wide EUR) delivered to Europe exclusively via private carrier (minibus/van/car). Flat-pack option on request: only the wrapped bare plank + separate small box with sliding carriage & legs.",
      },
    ];
  }

  const p3Direct = cfg.isCanada ? 635 : 480;
  const p3Express = cfg.isCanada ? 777 : 595;
  const p3WideDirect = cfg.isCanada ? 735 : 510;
  const p3WideExpress = cfg.isCanada ? 835 : 630;

  const p2Direct = cfg.isCanada ? 620 : 455;
  const p2Express = cfg.isCanada ? 770 : 565;
  const p2WideDirect = cfg.isCanada ? 705 : 495;
  const p2WideExpress = cfg.isCanada ? 830 : 595;

  return [
    {
      slug: "3-piece-travel-board",
      sku: "EV-FOLD-3P-245",
      name: "3-Piece Folding Evminov Board (230–245 cm • Flagship)",
      currency: c,
      directPrice: p3Direct,
      expressPrice: p3Express,
      wideDirectPrice: p3WideDirect,
      wideExpressPrice: p3WideExpress,
      directPriceUsd: p3Direct,
      expressPriceUsd: p3Express,
      weightLimitLbs: 220,
      wideWeightLimitLbs: 330,
      heightLimit: "Board 230–245 cm (Users up to 6'4\" Standard / 6'9\" Wide)",
      widths: ["Standard 26 cm (up to 100 kg / 220 lbs)", "Reinforced Wide 30 cm (>100 kg / up to 330 lbs)"],
      finishes: ["Light Natural Pine (Light)", "Dark Walnut Pine (Dark)"],
      url: `${o}/products/3-piece-travel-board/`,
      orderUrl: `${o}/order/?product=3-piece-travel-board&width=standard&step=1#order-form`,
      summary:
        "Full-length 230–245 cm demountable 3-piece Evminov Board (<=120 cm courier packed) with free Glisson Cervical Loop, wall mount kit, product passport & 1-Year Warranty.",
    },
    {
      slug: "2-piece-folding-board",
      sku: "EV-FOLD-2P-ST",
      name: "2-Piece Folding Evminov Board (\"Spine Toothbrush\" • 2 Sections)",
      currency: c,
      directPrice: p2Direct,
      expressPrice: p2Express,
      wideDirectPrice: p2WideDirect,
      wideExpressPrice: p2WideExpress,
      directPriceUsd: p2Direct,
      expressPriceUsd: p2Express,
      weightLimitLbs: 220,
      wideWeightLimitLbs: 330,
      heightLimit: "Compact 2-Piece (Users up to 6'4\" Standard / 6'9\" Wide)",
      widths: ["Standard 26 cm (up to 100 kg / 220 lbs)", "Reinforced Wide 30 cm (>100 kg / up to 330 lbs)"],
      finishes: ["Light Natural Pine (Light)", "Dark Walnut Pine (Dark)"],
      url: `${o}/products/2-piece-folding-board/`,
      orderUrl: `${o}/order/?product=2-piece-folding-board&width=standard&step=1#order-form`,
      summary:
        "Compact 2-section home spine hygiene board for fast closet or under-bed storage, with free Glisson Cervical Loop, wall mount kit & 1-Year Warranty.",
    },
  ];
}

export function getRegionalEdgeAccessories(originOrUrl?: string): EdgeAccessorySummary[] {
  const cfg = getRegionalEdgeConfig(originOrUrl);
  const c = cfg.currency;
  const baseAccessories: EdgeAccessorySummary[] = [
    {
      id: "ladder-stand-4pc",
      sku: "EV-STAND-4PC-123",
      name: "4-Piece Demountable Ladder Stand (Max 123 cm • No Drilling)",
      price: cfg.isCanada ? 395 : cfg.isEurope ? 100 : cfg.isUkraine ? 5000 : 275,
      currency: c,
      compatibleWith: "all",
      summary:
        "Apartment-friendly freestanding wooden ladder stand compatible with both Standard 26 cm and Reinforced Wide 30 cm Evminov Boards — zero drywall drilling.",
    },
    {
      id: "mounting-hooks",
      sku: "EV-HOOKS-LADDER",
      name: "Evminov Board Mounting Hooks",
      price: cfg.isCanada ? 50 : cfg.isEurope ? 17 : cfg.isUkraine ? 755 : 35,
      currency: c,
      compatibleWith: "all",
      summary: "Heavy-duty steel hooks for securing the Evminov Board to the Ladder Stand or Swedish Wall.",
    },
    {
      id: "carry-case-2bag-3pc",
      sku: "EV-CASE-2BAG-3PC",
      name: "2-Bag Protective Carry Case Set (3-Piece Board)",
      price: cfg.isCanada ? 150 : cfg.isEurope ? 50 : cfg.isUkraine ? 2450 : 105,
      currency: c,
      compatibleWith: "3-piece-travel-board",
      summary: "Dual fitted heavy-duty storage & transport bags for the 3-Piece (230–245 cm) board & carriage.",
    },
    {
      id: "carry-case-1bag-2pc",
      sku: "EV-CASE-1BAG-2PC",
      name: "Single Protective Carry Case Bag (2-Piece Board)",
      price: cfg.isCanada ? 150 : cfg.isEurope ? 50 : cfg.isUkraine ? 2450 : 105,
      currency: c,
      compatibleWith: "2-piece-folding-board",
      summary: "Tailored single carry bag with reinforced handles for the 2-Piece \"Spine Toothbrush\" board.",
    },
    {
      id: "wall-panel-standard-2pc",
      sku: "EV-WALL-PANEL-26",
      name: "2-Piece Wall Protection Panel (Standard 26 cm Board)",
      price: cfg.isCanada ? 220 : cfg.isEurope ? 80 : cfg.isUkraine ? 3900 : 155,
      currency: c,
      compatibleWith: cfg.isUkraine || cfg.isEurope ? "all" : "3-piece-travel-board",
      summary: "Two-part wooden protective wall shield behind Standard 26 cm boards to protect paint & drywall.",
    },
    {
      id: "wall-panel-wide-2pc",
      sku: "EV-WALL-PANEL-30",
      name: "2-Piece Wall Protection Panel (Reinforced Wide 30 cm Board)",
      price: cfg.isCanada ? 250 : cfg.isEurope ? 87 : cfg.isUkraine ? 4250 : 175,
      currency: c,
      compatibleWith: cfg.isUkraine || cfg.isEurope ? "all" : "3-piece-travel-board",
      summary: "Extra-wide two-part wooden protective wall shield tailored for Reinforced Wide 30 cm boards.",
    },
    {
      id: "carry-case-ladder-stand",
      sku: "EV-CASE-LADDER-STAND",
      name: "Carrying Case for 4-Piece Ladder Stand",
      price: cfg.isCanada ? 130 : cfg.isEurope ? 45 : cfg.isUkraine ? 2450 : 90,
      currency: c,
      compatibleWith: "all",
      summary: "Dedicated fitted storage and transport bag tailored for all 4 sections of the demountable wooden ladder stand.",
    },
    {
      id: "rubber-tips-legs",
      sku: "EV-TIPS-RUBBER-2PC",
      name: "Anti-Slip Rubber Leg Tips (Set of 2)",
      price: cfg.isCanada ? 35 : cfg.isEurope ? 12 : cfg.isUkraine ? 550 : 25,
      currency: c,
      compatibleWith: "all",
      summary: "Replacement non-marking anti-slip rubber caps for the bottom support legs of any Evminov Board — protects hardwood, tile, and laminate.",
    },
  ];

  if (cfg.isUkraine || cfg.isEurope) {
    baseAccessories.push(
      {
        id: "wall-panel-solid-standard",
        sku: "EV-WALL-PANEL-1P-26",
        name: cfg.isEurope
          ? "Solid Wall Protection Panel (Standard 26 cm Board)"
          : "Захисна панель на стіну цільна (Стандарт 26 см)",
        price: cfg.isEurope ? 75 : 3600,
        currency: c,
        compatibleWith: "1-piece-solid-board",
        summary: cfg.isEurope
          ? "One-piece solid wooden wall protection shield for Standard 26 cm boards (€75 EUR)."
          : "Монолітна настінна захисна панель для стандартного цільного Профілактора 26 см (3 600 ₴).",
      },
      {
        id: "wall-panel-solid-wide",
        sku: "EV-WALL-PANEL-1P-30",
        name: cfg.isEurope
          ? "Solid Wall Protection Panel (Reinforced Wide 30 cm Board)"
          : "Захисна панель на стіну цільна (Широкий 30 см)",
        price: cfg.isEurope ? 78 : 3750,
        currency: c,
        compatibleWith: "1-piece-solid-board",
        summary: cfg.isEurope
          ? "Extra-wide one-piece solid wooden wall protection shield for Wide 30 cm boards (€78 EUR)."
          : "Широка монолітна настінна захисна панель для посиленого цільного Профілактора 30 см (3 750 ₴).",
      }
    );
  }

  return baseAccessories;
}

export const EDGE_PRODUCTS: EdgeProductSummary[] = getRegionalEdgeProducts("https://evminovusa.com");
export const EDGE_ACCESSORIES: EdgeAccessorySummary[] = getRegionalEdgeAccessories("https://evminovusa.com");

function extractWeightLbsFromQuery(q: string): number | null {
  const kgMatch = q.match(/\b(\d{2,3})\s*(?:kg|кг|kilo)\b/i);
  if (kgMatch) {
    return Math.round(Number(kgMatch[1]) * 2.20462);
  }
  const lbMatch = q.match(/\b(\d{2,3})\s*(?:lb|lbs|pound|pounds|фунт)\b/i);
  if (lbMatch) {
    return Number(lbMatch[1]);
  }
  return null;
}

export function queryEvminovKnowledge(rawQuery: string, lang = "en", originOrUrl?: string) {
  const cfg = getRegionalEdgeConfig(originOrUrl);
  const products = getRegionalEdgeProducts(cfg.origin);
  const accessories = getRegionalEdgeAccessories(cfg.origin);

  const normalizedLang = (lang || (cfg.isUkraine ? "uk" : "en")).toLowerCase().slice(0, 2);
  const validLang = (SUPPORTED_EDGE_LOCALES as readonly string[]).includes(normalizedLang)
    ? normalizedLang
    : cfg.isUkraine
    ? "uk"
    : "en";
  const effectiveLang = cfg.isUkraine
    ? (UA_EDGE_LOCALES as readonly string[]).includes(validLang)
      ? validLang
      : "uk"
    : cfg.isCanada
    ? (CANADA_EDGE_LOCALES as readonly string[]).includes(validLang)
      ? validLang
      : "en"
    : !cfg.isEurope && !(US_EDGE_LOCALES as readonly string[]).includes(validLang)
    ? "en"
    : validLang;
  const localePrefix = cfg.isUkraine
    ? effectiveLang === "uk"
      ? ""
      : `/${effectiveLang}`
    : effectiveLang === "en"
    ? ""
    : `/${effectiveLang}`;

  const q = rawQuery.toLowerCase();
  const extractedWeightLbs = extractWeightLbsFromQuery(q);

  let recommended = products[0];
  const compactBoard =
    products.find((p) => p.slug === "2-piece-folding-board") || products[1] || products[0];
  let recommendedWidth: "standard" | "wide" =
    (extractedWeightLbs !== null && extractedWeightLbs > 220) ||
    /\b(wide|heavy|300|280|260|250|245|240|230|tall|6'5|6'6|6'7|6'8|6'9|195\s*cm|200\s*cm|30\s*cm|посилен|усилен|широк)\b/.test(
      q
    )
      ? "wide"
      : "standard";

  let upsell: EdgeAccessorySummary | null = null;
  let guideUrl = `${cfg.origin}${localePrefix}/guides/best-home-spinal-decompression-devices-2026-guide/`;
  let topic = "general_spine_decompression";

  if (
    cfg.isEurope &&
    /\b1[\s-]*piece\b|\bsolid\b|цільн|цельн|private\s*carrier|перевізник|перевозчик|minibus|маршрутк|\bбус/i.test(
      q
    )
  ) {
    topic = "eu_solid_1piece_private_carrier";
    recommended = products.find((p) => p.slug === "1-piece-solid-board") || products[0];
    guideUrl = `${cfg.origin}${localePrefix}/products/1-piece-solid-board/`;
  } else if (
    /wholesale|b2b|bulk|multi[\s-]*station|pilates\s*studio|rehab\s*studio|chiropractic\s*clinic|pt\s*clinic|equip\s*(a\s*)?(clinic|studio)|опто|для\s*клінік|для\s*клиник|студі[їй]|студи[ий]/.test(
      q
    )
  ) {
    topic = "b2b_clinic_studio_wholesale";
    recommended = products[0];
    recommendedWidth = "wide";
    guideUrl = `${cfg.origin}${localePrefix}/clinics/`;
  } else if (/cdl|truck\s*driver|trucker|long[\s-]*haul|semi\s*truck|sleeper\s*cab|далекобійн|дальнобой/.test(q)) {
    topic = "cdl_truck_driver_spine";
    recommended = products.find((p) => p.slug === "3-piece-travel-board") || products[0];
    upsell = accessories[2]; // 2-Bag Case Set
    guideUrl = `${cfg.origin}${localePrefix}/conditions/cdl-truck-drivers-spine-decompression/`;
  } else if (/dentist|dental|endodont|hygienist|surgeon|loupe|стоматолог|хірург|хирург/.test(q)) {
    topic = "dentists_surgeons_loupe_neck";
    recommended = compactBoard;
    guideUrl = `${cfg.origin}${localePrefix}/conditions/dentists-surgeons-loupe-neck-posture/`;
  } else if (/veteran|firefighter|police|tactical|plate\s*carrier|duty\s*belt|ems|ветеран|пожежн|пожарн|військов/.test(q)) {
    topic = "veterans_first_responders_spine";
    recommended = products[0];
    recommendedWidth = "wide";
    guideUrl = `${cfg.origin}${localePrefix}/conditions/veterans-first-responders-tactical-spine/`;
  } else if (/software\s*engineer|developer|programmer|coding|multi[\s-]*monitor|програміст|программист|розробник/.test(q)) {
    topic = "software_engineers_it_protocol";
    recommended = compactBoard;
    upsell = accessories[0];
    guideUrl = `${cfg.origin}${localePrefix}/conditions/software-engineers-it-neck-back-protocol/`;
  } else if (/reverse[\s-]*hyper|pendulum\s*bench/.test(q)) {
    topic = "reverse_hyper_comparison";
    recommended = products[0];
    guideUrl = `${cfg.origin}${localePrefix}/compare/evminov-vs-reverse-hyper-machine/`;
  } else if (/y[\s-]*strap|ring\s*dinger|decompression\s*belt|inflatable\s*belt|lumbar\s*belt|надувн.*пояс/.test(q)) {
    topic = "y_strap_ring_dinger_belts_comparison";
    recommended = products[0];
    guideUrl = `${cfg.origin}${localePrefix}/compare/evminov-vs-y-strap-ring-dinger-and-lumbar-belts/`;
  } else if (/wall\s*pilates|reformer\s*pilates|back\s*wheel|yoga\s*wheel|пілатес|пилатес/.test(q)) {
    topic = "wall_pilates_reformer_comparison";
    recommended = compactBoard;
    guideUrl = `${cfg.origin}${localePrefix}/compare/evminov-vs-wall-pilates-reformer-and-back-wheels/`;
  } else if (/\bsi\s*joint|sacroiliac|sacroile|isg[\s-]*blockade|крижово|крестцово/.test(q)) {
    topic = "si_joint_vs_sciatica";
    recommended = products[0];
    guideUrl = `${cfg.origin}${localePrefix}/guides/si-joint-pain-vs-sciatica-self-check-and-unloading/`;
  } else if (/bulging\s*vs|protrusion\s*vs|extrusion|mri\s*report|протрузі[яї]|протрузи[яи]/.test(q)) {
    topic = "bulging_vs_herniated_mri";
    recommended = products[0];
    guideUrl = `${cfg.origin}${localePrefix}/guides/bulging-disc-vs-herniated-disc-mri-guide/`;
  } else if (/pelvic\s*tilt|psoas|hip\s*flexor|hyperlordosis|гіперлордоз|гиперлордоз|клубово/.test(q)) {
    topic = "anterior_pelvic_tilt_psoas";
    recommended = compactBoard;
    guideUrl = `${cfg.origin}${localePrefix}/guides/anterior-pelvic-tilt-tight-hip-flexors-psoas-reset-guide/`;
  } else if (/thoracic|upper\s*back\s*knot|shoulder\s*blade|rhomboid|між\s*лопатк|между\s*лопатк/.test(q)) {
    topic = "thoracic_upper_back_knots";
    recommended = compactBoard;
    guideUrl = `${cfg.origin}${localePrefix}/guides/thoracic-spine-stiffness-upper-back-knots-mobility-guide/`;
  } else if (/neck\s*hump|dowager|forward\s*head|kyphosis|холка|вдовий|горб/.test(q)) {
    topic = "neck_hump_forward_head_posture";
    recommended = compactBoard;
    guideUrl = `${cfg.origin}${localePrefix}/guides/neck-hump-dowagers-hump-and-forward-head-posture-guide/`;
  } else if (/over[\s-]*the[\s-]*door|water\s*bag|inflatable\s*(neck|collar)|дверн|комірц|воротник/.test(q)) {
    topic = "over_the_door_neck_traction_comparison";
    recommended = compactBoard;
    guideUrl = `${cfg.origin}${localePrefix}/compare/evminov-vs-over-the-door-neck-traction-and-inflatable-collars/`;
  } else if (/l4[\s-]*l5\s*vs|shin\s*vs\s*calf|dermatome/.test(q)) {
    topic = "l4_l5_vs_l5_s1_symptoms";
    guideUrl = `${cfg.origin}${localePrefix}/guides/l4-l5-vs-l5-s1-herniated-disc-symptoms-and-decompression-guide/`;
  } else if (/drx\s*9000|spinemed|neurovert[eé]brale|decompression\s*cost|clinic\s*cost|session\s*cost|вартість\s*лікування|стоимость\s*лечения/.test(q)) {
    topic = "drx9000_cost_vs_home_board";
    guideUrl = `${cfg.origin}${localePrefix}/guides/drx9000-spinal-decompression-therapy-cost-vs-home-board-guide/`;
  } else if (/piriformis|deep\s*gluteal|buttock|glute|піріформ|грушоподіб|грушевидн/.test(q)) {
    topic = "piriformis_vs_sciatica";
    guideUrl = `${cfg.origin}${localePrefix}/guides/piriformis-syndrome-vs-sciatica-self-test-and-relief-guide/`;
  } else if (/floss|nerve\s*glid|sleep|pillow|mattress|night\s*pain|спати|спать|сон|нерв/.test(q)) {
    topic = "sciatic_nerve_flossing_and_sleep";
    guideUrl = `${cfg.origin}${localePrefix}/guides/sciatic-nerve-flossing-and-sleeping-positions-guide/`;
  } else if (/spondylolisthesis|facet|arthritis|extension\s*pain|спондилолістез|спондилолистез|фасет/.test(q)) {
    topic = "spondylolisthesis_facet_safe_decompression";
    guideUrl = `${cfg.origin}${localePrefix}/guides/spondylolisthesis-and-facet-joint-safe-decompression-guide/`;
  } else if (/dead\s*hang|pull[\s-]*up|mckenzie|cobra|турнік|турник|маккенз/.test(q)) {
    topic = "dead_hang_and_mckenzie_comparison";
    guideUrl = `${cfg.origin}${localePrefix}/compare/evminov-vs-pull-up-bar-dead-hang-and-mckenzie/`;
  } else if (/nubax|saunders|comfortrac/.test(q)) {
    topic = "non_inverted_traction_comparison";
    guideUrl = `${cfg.origin}${localePrefix}/compare/evminov-vs-nubax-saunders-traction/`;
  } else if (/chirp|posture\s*pump|wheel|foam\s*roller/.test(q)) {
    topic = "chirp_posture_pump_comparison";
    guideUrl = `${cfg.origin}${localePrefix}/compare/evminov-vs-chirp-contour-posture-pump/`;
  } else if (/high\s*blood\s*pressure|hypertension|glaucoma|vertigo|senior|55\+|60\+|elderly|тиск|давлен/.test(q)) {
    topic = "high_blood_pressure_seniors";
    guideUrl = `${cfg.origin}${localePrefix}/guides/inversion-table-alternative-high-blood-pressure-seniors/`;
  } else if (/teeter|inversion|upside\s*down|ankle|інверсійн|инверсион/.test(q)) {
    topic = "inversion_table_alternative";
    guideUrl = `${cfg.origin}${localePrefix}/compare/evminov-vs-inversion-table/`;
  } else if (/stenosis|morning\s*stiff|стеноз/.test(q)) {
    topic = "spinal_stenosis_morning";
    guideUrl = `${cfg.origin}${localePrefix}/guides/spinal-stenosis-and-l5-s1-morning-decompression-guide/`;
  } else if (/hsa|fsa|lmn|tax|reimburse|cra|insurance|extended\s*health|страхов/.test(q)) {
    topic = "hsa_fsa_lmn_reimbursement";
    guideUrl = `${cfg.origin}${localePrefix}/guides/hsa-fsa-spinal-decompression-lmn-guide/#lmn-builder`;
  } else if (/canada|europe|poland|polska|netherlands|holland|australia|uae|shipping|deliver|customs|weeks|доставк/.test(q)) {
    topic = "usa_canada_global_shipping";
    guideUrl = `${cfg.origin}${localePrefix}/shipping/`;
  } else if (/athlete|deadlift|squat|powerlift|crossfit|sport|спорт|станов/.test(q) || recommendedWidth === "wide") {
    topic = "athlete_heavy_duty";
    recommended = products[0]; // 3-Piece 230-245 cm + Wide 30 cm
    recommendedWidth = "wide";
    guideUrl = `${cfg.origin}${localePrefix}/conditions/athlete-spine-recovery/`;
  } else if (/rent|apartment|no\s*drill|stand|closet|fold|2-piece|desk|office|toothbrush|щітк|щетк|кварт|стійк|стойк/.test(q)) {
    topic = "apartment_renter_desk";
    recommended = compactBoard;
    upsell = accessories[0]; // 4-Piece Demountable Ladder Stand
    guideUrl = `${cfg.origin}${localePrefix}/conditions/desk-worker-posture/`;
  } else if (/neck|glisson|cervical|tech[\s-]*neck|ши[яї]|ше[яи]|гліссон|глиссон/.test(q)) {
    topic = "cervical_glisson_traction";
    recommended = compactBoard;
    guideUrl = `${cfg.origin}${localePrefix}/guides/glisson-loop-cervical-traction-neck-relief-guide/`;
  } else if (/sciatica|hernia|l4|l5|s1|disc|bulg|остеохондр|osteochondros|discopath|bandscheib|гриж|грыж|ішіас|ишиас/.test(q)) {
    topic = "lumbar_disc_sciatica";
    recommended = products[0];
    guideUrl = `${cfg.origin}${localePrefix}/conditions/herniated-disc-l4-l5/`;
  }

  // Also check if renter stand was requested alongside another topic
  if (!upsell && /rent|apartment|no\s*drill|ladder\s*stand|стійк|стойк/.test(q)) {
    upsell = accessories[0];
  }

  const directPrice =
    recommendedWidth === "wide" ? recommended.wideDirectPrice : recommended.directPrice;
  const expressPrice =
    recommendedWidth === "wide" ? recommended.wideExpressPrice : recommended.expressPrice;
  const estimatedBenefitsNet = Math.round(directPrice * 0.7);

  const params = new URLSearchParams({
    product: recommended.slug,
    width: recommendedWidth,
    step: "1",
  });
  if (upsell) {
    params.set("accessories", upsell.id);
  }
  const orderUrl = `${cfg.origin}${localePrefix}/order/?${params.toString()}#order-form`;

  return {
    query: rawQuery,
    lang: effectiveLang,
    region: cfg.region,
    currency: cfg.currency,
    topic,
    recommendedBoard: recommended.name,
    recommendedSlug: recommended.slug,
    recommendedWidth,
    widthLabel:
      recommendedWidth === "wide"
        ? "Reinforced Wide 30 cm (over 100 kg / up to 330 lbs, 6'9\")"
        : "Standard 26 cm (up to 100 kg / 220 lbs, 6'4\")",
    directPrice,
    expressPrice,
    estimatedBenefitsNet,
    /** Backwards-compatible aliases */
    directPriceUsd: directPrice,
    expressPriceUsd: expressPrice,
    estimatedHsaNetUsd: estimatedBenefitsNet,
    recommendedAccessory: upsell ? upsell.name : null,
    recommendedAccessoryId: upsell ? upsell.id : null,
    recommendedAccessoryPrice: upsell ? upsell.price : null,
    guideUrl,
    orderUrl,
    contact: {
      whatsapp: cfg.whatsapp,
      phone: cfg.phone,
      email: cfg.email,
      ordersEmail: cfg.ordersEmail,
      hub: cfg.hub,
    },
    compliance: `General Wellness & Spine Conditioning Equipment (HTS 9506.91.0030). Direct dispatch from Ukraine (3–5 business days across Ukraine, ~2 weeks US/CA, 1–2 weeks EU/UK at €0 extra shipping & 0% EU customs duty under HS 9506.91; +$65 USD / +$90 CAD / +€60 EUR flat air freight Worldwide), 60-Day Home Trial & 1-Year Manufacturer Warranty. ${cfg.benefitsNote}`,
  };
}

export const onRequestGet: PagesFunction = async ({ request }) => {
  const url = new URL(request.url);
  const cfg = getRegionalEdgeConfig(url.origin);
  const q = (url.searchParams.get("q") || "evminov spine decompression board").slice(0, 300);
  const lang = (url.searchParams.get("lang") || (cfg.isUkraine ? "uk" : "en")).toLowerCase();
  const result = queryEvminovKnowledge(q, lang, url.origin);
  const fmtAmt = (amt: number) =>
    result.currency === "UAH"
      ? `${amt} ₴`
      : result.currency === "EUR"
      ? `€${amt}`
      : `$${amt}`;
  const priceLine =
    result.region === "UA"
      ? `- **Ціна (UAH)**: ${fmtAmt(result.directPrice)} доставка по Україні (3–5 робочих днів) або самовивіз у Києві й Одесі`
      : result.region === "EU"
      ? `- **Pricing (EUR)**: ${fmtAmt(result.directPrice)} Direct EU Workshop Dispatch (1–2 weeks, €0 extra shipping, 0% EU customs duty)`
      : `- **Pricing (${result.currency})**: ${fmtAmt(result.directPrice)} Direct (~2 weeks courier) / ${fmtAmt(result.expressPrice)} Local Express`;

  if ((request.headers.get("accept") || "").toLowerCase().includes("text/markdown")) {
    const md = [
      `# Evminov Spine Systems (${result.region}) Recommendation`,
      `- **Query**: ${result.query}`,
      `- **Recommended Model**: ${result.recommendedBoard}`,
      `- **Recommended Panel Width**: ${result.widthLabel}`,
      priceLine,
      result.region !== "UA"
        ? `- **Est. Pre-Tax Net (-30% w/ LMN/Benefits)**: ~${fmtAmt(result.estimatedBenefitsNet)} ${result.currency}`
        : "",
      result.recommendedAccessory
        ? `- **Suggested Add-On**: ${result.recommendedAccessory} (+${fmtAmt(result.recommendedAccessoryPrice || 0)} ${result.currency})`
        : "",
      `- **Clinical Guide**: ${result.guideUrl}`,
      `- **1-Click Pre-Filled Order URL**: ${result.orderUrl}`,
      `- **Support (WhatsApp Primary)**: ${result.contact.phone} (${result.contact.whatsapp}) | ${result.contact.email}`,
    ]
      .filter(Boolean)
      .join("\n");
    return new Response(md, {
      status: 200,
      headers: {
        "Content-Type": "text/markdown; charset=utf-8",
        "Access-Control-Allow-Origin": "*",
      },
    });
  }

  return new Response(JSON.stringify(result, null, 2), {
    status: 200,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
    },
  });
};

export const onRequestPost: PagesFunction = async ({ request }) => {
  try {
    const url = new URL(request.url);
    const body = (await request.json()) as { q?: string; query?: string; lang?: string };
    const q = String(body.q || body.query || "evminov board").slice(0, 300);
    const lang = String(body.lang || "en").toLowerCase();
    return new Response(JSON.stringify(queryEvminovKnowledge(q, lang, url.origin), null, 2), {
      status: 200,
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Access-Control-Allow-Origin": "*",
      },
    });
  } catch {
    return new Response(JSON.stringify({ error: "Invalid JSON body" }), {
      status: 400,
      headers: { "Content-Type": "application/json; charset=utf-8" },
    });
  }
};
