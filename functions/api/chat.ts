interface WorkersAiBinding {
  run: (
    model: string,
    options: Record<string, unknown>
  ) => Promise<{
    response?: string;
    choices?: Array<{ message?: { content?: string | null } }>;
  }>;
}

interface Env {
  AI?: WorkersAiBinding;
  GEMINI_API_KEY?: string;
}

export type ChatLocale = "en" | "es" | "fr" | "de" | "pl" | "nl" | "uk" | "ru";
export type SpineGoal =
  | "hernia"
  | "sciatica"
  | "neck"
  | "scoliosis"
  | "athlete"
  | "stenosis"
  | "posture";
export type ShippingZone = "us" | "canada" | "eu_uk" | "ukraine" | "long_haul";

export interface QuickLink {
  label: string;
  href: string;
  external?: boolean;
}

export type ChatBoardSlug =
  | "1-piece-solid-board"
  | "2-piece-full-board"
  | "3-piece-travel-board"
  | "2-piece-folding-board";

export interface ConciergeRecommendation {
  badge: string;
  modelSlug: ChatBoardSlug;
  modelTitle: string;
  width: "standard" | "wide";
  widthLabel: string;
  angleRange: string;
  angleAndPull: string;
  priceSummary: string;
  shippingSummary: string;
  accessoriesIncluded: string[];
  orderUrl: string;
  ctaLabel: string;
}

export interface ConversationProfile {
  lang: ChatLocale;
  weightKg: number | null;
  weightLbs: number | null;
  heightCm: number | null;
  goal: SpineGoal | null;
  hasRedFlags: boolean;
  isRenterOrNoDrill: boolean;
  wantsCompact2Piece: boolean;
  wantsSolid1Piece?: boolean;
  explicitWide: boolean;
  shippingZone: ShippingZone;
  b2bStations: number | null;
}

export interface ChatResponsePayload {
  reply: string;
  mode: "gemini_flash" | "workers_ai" | "biomechanical_engine";
  model?: string;
  lang: ChatLocale;
  recommendation?: ConciergeRecommendation;
  safetyAlert?: string;
  quickLinks: QuickLink[];
  followUps: string[];
}

const VALID_LOCALES = new Set<ChatLocale>([
  "en",
  "es",
  "fr",
  "de",
  "pl",
  "nl",
  "uk",
  "ru",
]);

function normalizeLocale(raw: string | undefined): ChatLocale {
  const code = (raw || "en").toLowerCase().slice(0, 2) as ChatLocale;
  return VALID_LOCALES.has(code) ? code : "en";
}

function detectLocale(requestedLang: string | undefined, message: string): ChatLocale {
  const txt = message.trim();
  if (/[іїєґІЇЄҐ]/.test(txt)) return "uk";
  if (/[ыэъёЫЭЪЁ]/.test(txt)) return "ru";
  if (/[А-Яа-я]/.test(txt)) {
    return requestedLang === "ru" ? "ru" : "uk";
  }
  if (
    /[ąćęłńóśźżĄĆĘŁŃÓŚŹŻ]|\b(cześć|dzień dobry|kręgosłup|deska|profilaktor|cena|wysyłka|dostawa|polska|warszawa|kraków)\b/i.test(
      txt
    )
  ) {
    return "pl";
  }
  if (
    /\b(goedendag|rugklachten|wervelkolom|verzending|bezorging|prijs|nederland|belgië|amsterdam|alstublieft|dank je|ik heb)\b/i.test(
      txt
    )
  ) {
    return "nl";
  }
  if (
    /[äöüßÄÖÜ]|\b(und|oder|rücken|bandscheibe|bandscheibenvorfall|gewicht|brett|preis|versand|berlin|münchen|wien|zürich|guten tag)\b/i.test(
      txt
    )
  ) {
    return "de";
  }
  if (/[¿¡ñ]|\b(hola|espalda|precio|tabla|envío|ciática|hernia|cuello|madrid)\b/i.test(txt)) {
    return "es";
  }
  if (/\b(bonjour|dos|prix|planche|livraison|sciatique|merci|montréal|québec|paris)\b/i.test(txt)) {
    return "fr";
  }
  return normalizeLocale(requestedLang);
}

export function getLocalePrefix(lang: ChatLocale, region?: EdgeRegion): string {
  if (region === "UA") {
    return lang === "ru" ? "/ru" : "";
  }
  return lang === "en" ? "" : `/${lang}`;
}

function parseSingleMetricChunk(text: string): {
  weightKg: number | null;
  weightLbs: number | null;
  heightCm: number | null;
} {
  let weightKg: number | null = null;
  let weightLbs: number | null = null;
  let heightCm: number | null = null;

  const kgMatches = [
    ...text.matchAll(
      /(\d{2,3})\s*(?:kg|кг|kilo(?:s|gram(?:s|me)?)?|кілограм(?:ів)?|килограмм(?:ов)?)/gi
    ),
  ];
  if (kgMatches.length > 0) {
    const val = Number(kgMatches[kgMatches.length - 1][1]);
    if (val >= 25 && val <= 250) {
      weightKg = val;
      weightLbs = Math.round(val * 2.20462);
    }
  }

  const lbMatches = [
    ...text.matchAll(/(\d{2,3})\s*(?:lbs?|pounds?|фунт(?:ів|ов)?)/gi),
  ];
  if (lbMatches.length > 0) {
    const val = Number(lbMatches[lbMatches.length - 1][1]);
    if (val >= 55 && val <= 550) {
      weightLbs = val;
      weightKg = Math.round(val / 2.20462);
    }
  }

  if (weightKg === null && weightLbs === null) {
    const ctxWeightMatch = text.match(
      /(?:вага|важу|вес|вешу|weigh|weight|waga|ważę|gewicht|peso|poids)\s*[:=]?\s*(\d{2,3})/i
    );
    if (ctxWeightMatch) {
      const val = Number(ctxWeightMatch[1]);
      if (val >= 35 && val <= 165) {
        weightKg = val;
        weightLbs = Math.round(val * 2.20462);
      } else if (val > 165 && val <= 400) {
        weightLbs = val;
        weightKg = Math.round(val / 2.20462);
      }
    }
  }

  const cmMatches = [...text.matchAll(/(1[2-9]\d|2[0-2]\d)\s*(?:cm|см)/gi)];
  if (cmMatches.length > 0) {
    heightCm = Number(cmMatches[cmMatches.length - 1][1]);
  }

  const meterMatches = [...text.matchAll(/\b([12])[.,](\d{2})\s*(?:m|м)\b/gi)];
  if (meterMatches.length > 0 && !heightCm) {
    const cmVal = Number(meterMatches[meterMatches.length - 1][1]) * 100 +
      Number(meterMatches[meterMatches.length - 1][2]);
    if (cmVal >= 120 && cmVal <= 225) {
      heightCm = cmVal;
    }
  }

  const ftMatch = text.match(/\b([4-7])\s*(?:'|′|ft\.?)\s*(\d{1,2})?\b/i);
  if (ftMatch && !heightCm) {
    const inches = Number(ftMatch[1]) * 12 + Number(ftMatch[2] || 0);
    if (inches >= 48 && inches <= 88) {
      heightCm = Math.round(inches * 2.54);
    }
  }

  return { weightKg, weightLbs, heightCm };
}

function detectGoal(text: string): SpineGoal | null {
  if (/stenosis|narrowing|стеноз|каналу|канал|wirbelkanal|stenose|sténose|zwężenie/i.test(text)) {
    return "stenosis";
  }
  if (/sciatic|piriformis|сідаль|сіднич|седалищ|ішіас|ишиас|ischias|rwa kulszowa|ciática|sciatique/i.test(text)) {
    return "sciatica";
  }
  if (/neck|cervical|glisson|c4|c5|c6|c7|tech.?neck|шия|шийн|шея|шейн|петл|nacken|hws|szyjn|nek|cuello|cou|nuque/i.test(text)) {
    return "neck";
  }
  if (/scoliosis|asymmetr|сколіоз|сколиоз|skoliose|skolioza|scoliose|escoliosis|posture|осанк|постава|haltung/i.test(text)) {
    return "scoliosis";
  }
  if (/athlete|deadlift|squat|runner|running|gym|crossfit|sport|атлет|спорт|штанг|біг|бег|stanow|martwy|siłown/i.test(text)) {
    return "athlete";
  }
  if (/hernia|bulg|protrus|l4|l5|s1|disc|disk|гриж|грыж|протруз|диск|остеохондр|bandscheib|dyskopat|wypuklin|hernie/i.test(text)) {
    return "hernia";
  }
  return null;
}

export type EdgeRegion = "US" | "CA" | "EU" | "UA";

function resolveChatRegion(regionOrIsCanada: boolean | EdgeRegion = false): EdgeRegion {
  if (typeof regionOrIsCanada === "string") return regionOrIsCanada;
  return regionOrIsCanada ? "CA" : "US";
}

export function extractConversationProfile(
  history: Array<{ role: string; content: string }>,
  latestMessage: string,
  requestedLang?: string,
  defaultRegionOrIsCanada: boolean | EdgeRegion = false
): ConversationProfile {
  const defaultRegion = resolveChatRegion(defaultRegionOrIsCanada);
  const userTurns = history
    .filter((m) => m.role === "user" && typeof m.content === "string")
    .map((m) => m.content);
  const allUserText = [...userTurns, latestMessage].join(" \n ");
  const lang = detectLocale(requestedLang, latestMessage || allUserText);

  let weightKg: number | null = null;
  let weightLbs: number | null = null;
  let heightCm: number | null = null;

  for (const turn of [...userTurns, latestMessage]) {
    const parsed = parseSingleMetricChunk(turn);
    if (parsed.weightKg !== null) weightKg = parsed.weightKg;
    if (parsed.weightLbs !== null) weightLbs = parsed.weightLbs;
    if (parsed.heightCm !== null) heightCm = parsed.heightCm;
  }

  const goal = detectGoal(latestMessage) || detectGoal(allUserText);

  const hasRedFlags =
    /cauda\s*equina|loss\s*of\s*(?:bladder|bowel)|foot\s*drop|progressive\s*weakness|numbness\s*in\s*groin|saddle\s*anesthesia|recent\s*(?:spine|spinal)\s*surgery|spinal\s*fusion|acute\s*fracture|severe\s*osteoporosis|spondylolisthesis|retinal\s*detachment|uncontrolled\s*(?:hypertension|blood\s*pressure)|нетримання|оніміння\s*паху|стопа\s*звиса|недавн[аій]\s*операц|після\s*операц|перелом\s*хреб|остеопороз|спондилолістез|відшарування\s*сітків|недержание|онемение\s*паха|после\s*операции|перелом\s*позвоноч|спондилолистез/i.test(
      allUserText
    );

  const isRenterOrNoDrill =
    /no.?drill|without\s*drill|renter|renting|apartment|condo|stand|ladder|swedish\s*wall|шведськ|шведск|без\s*свердл|без\s*сверл|стійк|стойк|оренд|аренд|съёмн|квартир|ohne\s*bohr|mieter|mietwohnung|leiterständer|bez\s*wierc|wynajm|stojak|zonder\s*boren|huurwoning|standaard|sin\s*taladr|alquiler|sans\s*perç|locataire/i.test(
      allUserText
    );

  const wantsCompact2Piece =
    /2-?piece|2\s*sections?|2\s*част|2\s*секц|toothbrush|щітк|щётк|compact|closet|under\s*bed|kompakt|2-?teilig|2-?częściow|2-?delig|2\s*piezas|2\s*pièces/i.test(
      allUserText
    );

  const wantsSolid1Piece =
    /\b1-?piece\b|\bsolid\b|цільн|цельн|нерозбірн|неразборн|private\s*carrier|перевізник|перевозчик|minibus|маршрутк|\bбус/i.test(
      allUserText
    );

  const explicitWide =
    /wide|heavy.?duty|30\s*cm|30\s*см|широк|посилен|усилен|breit|verstärkt|szerok|wzmocn|breed|versterkt|anch[oa]|renforc/i.test(
      allUserText
    );

  let shippingZone: ShippingZone =
    defaultRegion === "CA"
      ? "canada"
      : defaultRegion === "EU"
      ? "eu_uk"
      : defaultRegion === "UA"
      ? "ukraine"
      : "us";
  if (
    /\b(poland|polska|warsaw|warszawa|krakow|kraków|wroclaw|wrocław|gdansk|gdańsk|germany|deutschland|berlin|munich|münchen|hamburg|netherlands|nederland|holland|amsterdam|rotterdam|utrecht|belgium|belgië|brussels|france|paris|lyon|spain|españa|madrid|barcelona|italy|italia|rome|milan|austria|vienna|wien|sweden|stockholm|czech|prague|uk|united\s*kingdom|london|britain|ireland|dublin|switzerland|zürich|norway|oslo|europe|eu|ue)\b/i.test(
      allUserText
    ) ||
    /(?:польщ|польш|варшав|краков|вроцлав|гданьск|німеччин|герман|берлін|берлин|мюнхен|нідерланд|нидерланд|амстердам|голланд|бельгі|бельги|франці|франци|париж|іспан|испан|мадрид|барселон|італі|итал|австрі|австри|відень|вена|британі|британи|лондон|швейцар|європ|европ|(?:^|\s)[єе]с(?=\s|$|[.,!?]))/i.test(
      allUserText
    )
  ) {
    shippingZone = "eu_uk";
  } else if (
    /\b(australia|sydney|melbourne|brisbane|perth|new\s*zealand|auckland|uae|dubai|abu\s*dhabi|israel|tel\s*aviv|japan|tokyo|korea|seoul|singapore|brazil|chile|argentina)\b/i.test(
      allUserText
    ) ||
    /(?:австрал|дуба[їй]|оае|оаэ|ізраїл|израил|японі|япони|сінгапур|сингапур)/i.test(allUserText)
  ) {
    shippingZone = "long_haul";
  } else if (
    /\b(ukraine|kyiv|kiev|lviv|odesa|odessa|kharkiv|dnipro)\b/i.test(allUserText) ||
    /(?:україн|украин|київ|києв|киев|львів|львов|одес|харків|харьков|дніпр|днепр)/i.test(
      allUserText
    )
  ) {
    shippingZone = "ukraine";
  } else if (
    /\b(canada|toronto|montreal|montréal|vancouver|calgary|ottawa|edmonton|quebec|québec|ontario|alberta)\b/i.test(
      allUserText
    ) ||
    /(?:канад|торонто|монреал|ванкувер|калгар|оттав|квебек|онтаріо|онтарио|альберт)/i.test(
      allUserText
    )
  ) {
    shippingZone = "canada";
  }

  let b2bStations: number | null = null;
  const isB2bIntent =
    /\b(clinic|clinics|studio|rehab\s*center|physical\s*therapy|physiotherapy|chiro|chiropractor|wholesale|b2b|bulk|fleet|multi.?station|praxis|klinik|gabinet|kliniek|clínica|clinique)\b/i.test(
      allUserText
    ) ||
    /(?:клінік|клиник|студі|студи|фізіотерап|физиотерап|реабілітаційн|реабилитацион|оптов)/i.test(
      allUserText
    );
  if (isB2bIntent) {
    const stMatch = allUserText.match(
      /(\d{1,2})\s*(?:board|boards|station|stations|unit|units|дошок|доск|шт|desek|deski|borden|tablas|planches)/i
    );
    b2bStations = stMatch ? Number(stMatch[1]) : 4;
  }

  return {
    lang,
    weightKg,
    weightLbs,
    heightCm,
    goal,
    hasRedFlags,
    isRenterOrNoDrill,
    wantsCompact2Piece,
    wantsSolid1Piece,
    explicitWide,
    shippingZone,
    b2bStations,
  };
}

export function sanitizeComplianceReply(
  text: string,
  regionOrIsCanada: boolean | EdgeRegion = false
): string {
  const region = resolveChatRegion(regionOrIsCanada);
  const isCanada = region === "CA";
  const isEurope = region === "EU";
  const isUkraine = region === "UA";
  const replacementBoard = isCanada ? "Evminov Board" : "Evminov Spine Decompression Board";
  let clean = text
    .replace(/\bBack\s*Brush\b/gi, replacementBoard)
    .replace(/\bFDA[\s-]*(?:Listed(?:\s+Class\s*I+)?|approved|cleared)\b/gi, "General Wellness & Spine Conditioning Equipment (HTS 9506.91.0030)")
    .replace(/\bHIPAA[\s-]*compliant\b/gi, "private encrypted intake")
    .replace(/\bISO[\s-]*13485\b/gi, "patented since 1996")
    .replace(/\b180\s*€/g, isCanada ? "$620 CAD" : isEurope ? "€195–€240 EUR" : isUkraine ? "9 550 ₴" : "$455 USD")
    .replace(/\$450\b/g, isCanada ? "$620 CAD" : isEurope ? "€195–€240 EUR" : isUkraine ? "9 550 ₴" : "$455")
    .replace(/\$349\b/g, isCanada ? "$620 CAD" : isEurope ? "€195–€240 EUR" : isUkraine ? "9 550 ₴" : "$455")
    .replace(/launches?\s+early\s+next\s+year|launches?\s+in\s+the\s+new\s+year/gi, "is finalized individually with an official invoice & secure payment link")
    .trim();
  return clean;
}

function getGoalProtocol(goal: SpineGoal | null): {
  minAngle: number;
  maxAngle: number;
  midAngle: number;
  duration: string;
} {
  switch (goal) {
    case "neck":
    case "stenosis":
      return { minAngle: 8, maxAngle: 12, midAngle: 10, duration: "3–8 min" };
    case "hernia":
      return { minAngle: 10, maxAngle: 14, midAngle: 12, duration: "8–10 min" };
    case "sciatica":
    case "scoliosis":
      return { minAngle: 10, maxAngle: 15, midAngle: 13, duration: "8–12 min" };
    case "athlete":
      return { minAngle: 18, maxAngle: 25, midAngle: 20, duration: "10–12 min" };
    case "posture":
    default:
      return { minAngle: 12, maxAngle: 18, midAngle: 15, duration: "10 min" };
  }
}

export function computeConciergeRecommendation(
  profile: ConversationProfile,
  regionOrIsCanada: boolean | EdgeRegion,
  origin: string
): { recommendation: ConciergeRecommendation; safetyAlert?: string } {
  const region = resolveChatRegion(regionOrIsCanada);
  const isCanada = region === "CA";
  const isEurope = region === "EU";
  const isUkraine = region === "UA";
  const { lang } = profile;
  const prefix = getLocalePrefix(lang, region);

  const needsWide =
    (profile.weightKg !== null && profile.weightKg > 100) ||
    (profile.weightLbs !== null && profile.weightLbs > 220) ||
    (profile.heightCm !== null && profile.heightCm > 193) ||
    profile.explicitWide;

  const width: "standard" | "wide" = needsWide ? "wide" : "standard";
  const modelSlug = (
    profile.wantsCompact2Piece
      ? "2-piece-folding-board"
      : isUkraine || (isEurope && profile.wantsSolid1Piece)
      ? "1-piece-solid-board"
      : "3-piece-travel-board"
  ) as ChatBoardSlug;

  const protocol = getGoalProtocol(profile.goal);
  const angleRange = `${protocol.minAngle}°–${protocol.maxAngle}°`;

  let pullText = "";
  if (profile.weightLbs !== null) {
    const rad = (protocol.midAngle * Math.PI) / 180;
    const pullLbs = Math.max(
      8,
      Math.round(
        profile.weightLbs * Math.sin(rad) -
          profile.weightLbs * Math.cos(rad) * 0.08
      )
    );
    const pullKg = Math.round(pullLbs / 2.20462);
    pullText =
      lang === "en"
        ? ` (~${pullLbs} lbs / ~${pullKg} kg @ ${protocol.midAngle}°)`
        : ` (~${pullKg} ${lang === "uk" || lang === "ru" ? "кг" : "kg"} @ ${protocol.midAngle}°)`;
  }

  // Exact Single Source of Truth pricing
  const priceDirect =
    modelSlug === "1-piece-solid-board"
      ? isEurope
        ? width === "wide" ? 205 : 195
        : width === "wide" ? 10000 : 9550
      : modelSlug === "2-piece-full-board"
      ? isEurope
        ? width === "wide" ? 235 : 225
        : width === "wide" ? 11550 : 11100
      : modelSlug === "3-piece-travel-board"
      ? width === "wide"
        ? isCanada ? 735 : isEurope ? 250 : isUkraine ? 12200 : 510
        : isCanada ? 635 : isEurope ? 240 : isUkraine ? 11750 : 480
      : width === "wide"
      ? isCanada ? 705 : isEurope ? 250 : isUkraine ? 12200 : 495
      : isCanada ? 620 : isEurope ? 240 : isUkraine ? 11750 : 455;

  const priceExpress =
    modelSlug === "1-piece-solid-board" || modelSlug === "2-piece-full-board"
      ? priceDirect
      : modelSlug === "3-piece-travel-board"
      ? width === "wide"
        ? isCanada ? 835 : isEurope ? 250 : isUkraine ? 12200 : 630
        : isCanada ? 777 : isEurope ? 240 : isUkraine ? 11750 : 595
      : width === "wide"
      ? isCanada ? 830 : isEurope ? 250 : isUkraine ? 12200 : 595
      : isCanada ? 770 : isEurope ? 240 : isUkraine ? 11750 : 565;

  const surcharge =
    profile.shippingZone === "long_haul"
      ? isCanada
        ? 90
        : isEurope
        ? 60
        : isUkraine
        ? 0
        : 65
      : 0;
  const standPrice = isCanada ? 395 : isEurope ? 100 : isUkraine ? 5000 : 275;
  const hooksPrice = isCanada ? 50 : isEurope ? 17 : isUkraine ? 755 : 35;

  const fmt = (n: number) =>
    isCanada ? `$${n} CAD` : isEurope ? `€${n} EUR` : isUkraine ? `${n} ₴` : `$${n}`;
  const zeroCost = isEurope ? "€0" : isUkraine ? "0 ₴" : "$0";

  const shippingModeForUrl =
    profile.shippingZone === "eu_uk" ||
    profile.shippingZone === "ukraine" ||
    profile.shippingZone === "long_haul"
      ? "direct"
      : "direct";

  const accParams = profile.isRenterOrNoDrill
    ? "&accessories=ladder-stand-4pc,mounting-hooks"
    : "";
  const goalParam = profile.goal ? `&goal=${profile.goal}` : "";
  const orderUrl = `${origin}${prefix}/order/?product=${modelSlug}&width=${width}&shipping=${shippingModeForUrl}&angle=${protocol.midAngle}${goalParam}${accParams}&step=1#order-form`;

  const modelNames: Record<ChatLocale, Record<ChatBoardSlug, string>> = {
    en: {
      "1-piece-solid-board": "1-Piece Solid Evminov Board (230–245 cm)",
      "2-piece-full-board": "2-Piece Full Evminov Board (230–245 cm)",
      "3-piece-travel-board": "3-Piece Folding Board (230–245 cm)",
      "2-piece-folding-board": "2-Piece Folding Board (Compact)",
    },
    uk: {
      "1-piece-solid-board": "Цільний Профілактор Євмінова (1 частина • Вибір №1)",
      "2-piece-full-board": "Профілактор з 2-х частин (230–245 см)",
      "3-piece-travel-board": "3-секційний Профілактор (230–245 см)",
      "2-piece-folding-board": "2-секційна дошка («Зубна щітка»)",
    },
    ru: {
      "1-piece-solid-board": "Цельный Профилактор Евминова (1 часть • Выбор №1)",
      "2-piece-full-board": "Профилактор из 2-х частей (230–245 см)",
      "3-piece-travel-board": "3-секционная доска (230–245 см)",
      "2-piece-folding-board": "2-секционная компактная доска",
    },
    pl: {
      "1-piece-solid-board": "Jednoczęściowa deska Evminova (230–245 cm)",
      "2-piece-full-board": "Pełna deska 2-częściowa (230–245 cm)",
      "3-piece-travel-board": "Składana deska 3-częściowa (230–245 cm)",
      "2-piece-folding-board": "Kompaktowa deska 2-częściowa",
    },
    de: {
      "1-piece-solid-board": "1-teiliges Massiv-Board (230–245 cm)",
      "2-piece-full-board": "2-teiliges Voll-Board (230–245 cm)",
      "3-piece-travel-board": "3-teiliges Klapp-Board (230–245 cm)",
      "2-piece-folding-board": "2-teiliges Kompakt-Board",
    },
    nl: {
      "1-piece-solid-board": "1-delig massief board (230–245 cm)",
      "2-piece-full-board": "2-delig volledig board (230–245 cm)",
      "3-piece-travel-board": "3-delig opvouwbaar board (230–245 cm)",
      "2-piece-folding-board": "2-delig compact board",
    },
    es: {
      "1-piece-solid-board": "Tabla maciza de 1 pieza (230–245 cm)",
      "2-piece-full-board": "Tabla completa de 2 piezas (230–245 cm)",
      "3-piece-travel-board": "Tabla plegable de 3 piezas (230–245 cm)",
      "2-piece-folding-board": "Tabla compacta de 2 piezas",
    },
    fr: {
      "1-piece-solid-board": "Planche monobloc 1 pièce (230–245 cm)",
      "2-piece-full-board": "Planche complète 2 pièces (230–245 cm)",
      "3-piece-travel-board": "Planche pliable 3 pièces (230–245 cm)",
      "2-piece-folding-board": "Planche compacte 2 pièces",
    },
  };

  const widthLabels: Record<ChatLocale, Record<"standard" | "wide", string>> = {
    en: { standard: "Standard 26 cm (≤220 lbs)", wide: "Reinforced Wide 30 cm (up to 330 lbs)" },
    uk: { standard: "Стандарт 26 см (до 100 кг)", wide: "Посилена широка 30 см (до 150 кг)" },
    ru: { standard: "Стандарт 26 см (до 100 кг)", wide: "Усиленная широкая 30 см (до 150 кг)" },
    pl: { standard: "Standard 26 cm (do 100 kg)", wide: "Wzmocniona szeroka 30 cm (do 150 kg)" },
    de: { standard: "Standard 26 cm (bis 100 kg)", wide: "Verstärkt Breit 30 cm (bis 150 kg)" },
    nl: { standard: "Standaard 26 cm (tot 100 kg)", wide: "Versterkt Breed 30 cm (tot 150 kg)" },
    es: { standard: "Estándar 26 cm (hasta 100 kg)", wide: "Ancha reforzada 30 cm (hasta 150 kg)" },
    fr: { standard: "Standard 26 cm (≤100 kg)", wide: "Large renforcée 30 cm (jusqu'à 150 kg)" },
  };

  const shippingLabelMap: Record<ChatLocale, Record<ShippingZone, string>> = {
    en: {
      us: `Direct ~2 wks (${fmt(priceDirect)}) • Express 1–4d (${fmt(priceExpress)})`,
      canada: `Direct ~2 wks (${fmt(priceDirect)}) • Express (${fmt(priceExpress)})`,
      eu_uk: `EU / UK Direct: 1–2 weeks, €0 extra, 0% EU duty (HS 9506.91)`,
      ukraine: `Ukraine Direct workshop dispatch: 3–5 business days`,
      long_haul: `Worldwide air courier: 10–18 business days (+${fmt(surcharge)})`,
    },
    uk: {
      us: `Direct ~2 тиж. (${fmt(priceDirect)}) • Express 1–4 дн. (${fmt(priceExpress)})`,
      canada: `Direct ~2 тиж. (${fmt(priceDirect)}) • Express (${fmt(priceExpress)})`,
      eu_uk: `ЄС / Британія Direct: 1–2 тижні, €0 доплати, без мита (HS 9506.91)`,
      ukraine: `Доставка по Україні напряму з виробництва: 3–5 робочих днів`,
      long_haul: `Авіакур'єр по світу: 10–18 роб. дн. (+${fmt(surcharge)})`,
    },
    ru: {
      us: `Direct ~2 нед. (${fmt(priceDirect)}) • Express 1–4 дн. (${fmt(priceExpress)})`,
      canada: `Direct ~2 нед. (${fmt(priceDirect)}) • Express (${fmt(priceExpress)})`,
      eu_uk: `ЕС / Британия Direct: 1–2 недели, ${zeroCost} доплаты, 0% пошлины (HS 9506.91)`,
      ukraine: `Доставка по Украине с производства: 3–5 рабочих дней`,
      long_haul: `Мировой авиакурьер: 10–18 раб. дн. (+${fmt(surcharge)})`,
    },
    pl: {
      us: `Direct ~2 tyg. (${fmt(priceDirect)}) • Express (${fmt(priceExpress)})`,
      canada: `Direct ~2 tyg. (${fmt(priceDirect)}) • Express (${fmt(priceExpress)})`,
      eu_uk: `EU Direct (Polska/UE): 1–2 tygodnie, ${zeroCost} dopłaty, 0% cła (HS 9506.91)`,
      ukraine: `Ukraina: 3–5 dni roboczych`,
      long_haul: `Kurier lotniczy świat: 10–18 dni rob. (+${fmt(surcharge)})`,
    },
    de: {
      us: `Direct ~2 Wo. (${fmt(priceDirect)}) • Express (${fmt(priceExpress)})`,
      canada: `Direct ~2 Wo. (${fmt(priceDirect)}) • Express (${fmt(priceExpress)})`,
      eu_uk: `EU Direct (DE/AT/CH/EU): 1–2 Wochen, ${zeroCost} Aufpreis (HS 9506.91)`,
      ukraine: `Ukraine Direktversand: 3–5 Werktage`,
      long_haul: `Weltweiter Luftkurier: 10–18 Werktage (+${fmt(surcharge)})`,
    },
    nl: {
      us: `Direct ~2 wk (${fmt(priceDirect)}) • Express (${fmt(priceExpress)})`,
      canada: `Direct ~2 wk (${fmt(priceDirect)}) • Express (${fmt(priceExpress)})`,
      eu_uk: `EU Direct (NL/BE/EU): 1–2 weken, ${zeroCost} toeslag, 0% invoerrecht`,
      ukraine: `Oekraïne rechtstreeks: 3–5 werkdagen`,
      long_haul: `Wereldwijde luchtkoerier: 10–18 werkdagen (+${fmt(surcharge)})`,
    },
    es: {
      us: `Direct ~2 sem. (${fmt(priceDirect)}) • Express 1–4d (${fmt(priceExpress)})`,
      canada: `Direct ~2 sem. (${fmt(priceDirect)}) • Express (${fmt(priceExpress)})`,
      eu_uk: `UE / España Direct: 1–2 semanas, ${zeroCost} extra, 0% arancel HS 9506.91`,
      ukraine: `Ucrania directo: 3–5 días hábiles`,
      long_haul: `Envío aéreo mundial: 10–18 días hábiles (+${fmt(surcharge)})`,
    },
    fr: {
      us: `Direct ~2 sem. (${fmt(priceDirect)}) • Express (${fmt(priceExpress)})`,
      canada: `Direct ~2 sem. (${fmt(priceDirect)}) • Express (${fmt(priceExpress)})`,
      eu_uk: `UE / France Direct : 1–2 semaines, ${zeroCost} extra, 0 % douane HS 9506.91`,
      ukraine: `Ukraine direct : 3–5 jours ouvrés`,
      long_haul: `Courrier aérien mondial : 10–18 jours ouvrés (+${fmt(surcharge)})`,
    },
  };

  const badgeMap: Record<ChatLocale, string> = {
    en: "Verified biomechanical match",
    uk: "Персональний підбір Evminov",
    ru: "Персональный подбор Evminov",
    pl: "Dopasowanie biomechaniczne",
    de: "Biomechanische Empfehlung",
    nl: "Biomechanisch maatadvies",
    es: "Recomendación biomecánica",
    fr: "Recommandation biomécanique",
  };

  const ctaMap: Record<ChatLocale, string> = {
    en: "Open pre-filled configuration →",
    uk: "Відкрити готову конфігурацію →",
    ru: "Открыть готовую конфигурацию →",
    pl: "Otwórz gotową konfigurację →",
    de: "Vorausgefüllt konfigurieren →",
    nl: "Open vooraf ingevulde keuze →",
    es: "Abrir configuración lista →",
    fr: "Ouvrir ma configuration préremplie →",
  };

  const priceSummary = profile.isRenterOrNoDrill
    ? `${fmt(priceDirect + surcharge)} + ${fmt(standPrice + hooksPrice)} (${lang === "uk" ? "стійка + гачки" : lang === "ru" ? "стойка + крючки" : lang === "pl" ? "stojak + haki" : "Stand + Hooks"})`
    : profile.shippingZone === "long_haul"
    ? `${fmt(priceDirect + surcharge)} (${fmt(priceDirect)} + ${fmt(surcharge)})`
    : isEurope || isUkraine || profile.shippingZone === "eu_uk" || profile.shippingZone === "ukraine"
    ? `${fmt(priceDirect)}`
    : `${fmt(priceDirect)} Direct / ${fmt(priceExpress)} Express`;

  const redFlagText: Record<ChatLocale, string> = {
    en: "Safety first: Because you mentioned post-surgical, bone density, nerve-loss, or blood-pressure symptoms, consult your physician before any spinal traction or inclined exercise.",
    uk: "Важлива безпека: ви згадали симптоми або стани (післяопераційний період, остеопороз, слабкість стопи/оніміння чи тиск), що потребують обов'язкової згоди лікаря перед будь-якими вправами.",
    ru: "Важная безопасность: вы упомянули состояния (послеоперационный период, остеопороз, слабость/онемение или давление), при которых перед началом занятий обязательно разрешение врача.",
    pl: "Ważne bezpieczeństwo: przy objawach pooperacyjnych, osteoporozie, drętwieniu lub problemach z ciśnieniem przed rozpoczęciem ćwiczeń wymagana jest zgoda lekarza.",
    de: "Wichtiger Sicherheitshinweis: Bei postoperativen Zuständen, Osteoporose, Ausfallerscheinungen oder hohem Blutdruck ist vor Beginn eine ärztliche Freigabe erforderlich.",
    nl: "Belangrijke veiligheid: bij recente operaties, osteoporose, uitvalsverschijnselen of hoge bloeddruk is eerst medische goedkeuring van uw arts nodig.",
    es: "Seguridad prioritaria: ante cirugía reciente, osteoporosis, pérdida de fuerza o hipertensión, consulte con su médico antes de iniciar ejercicios inclinados.",
    fr: "Sécurité prioritaire : après chirurgie, ostéoporose, faiblesse neurologique ou hypertension non contrôlée, demandez l'avis de votre médecin avant toute séance.",
  };

  return {
    recommendation: {
      badge: badgeMap[lang],
      modelSlug,
      modelTitle: modelNames[lang][modelSlug],
      width,
      widthLabel: widthLabels[lang][width],
      angleRange,
      angleAndPull: `${angleRange} (${protocol.duration})${pullText}`,
      priceSummary,
      shippingSummary: shippingLabelMap[lang][profile.shippingZone],
      accessoriesIncluded: ["Glisson Cervical Loop (FREE)", "Wall Mount Kit", "60-Day Trial"],
      orderUrl,
      ctaLabel: ctaMap[lang],
    },
    safetyAlert: profile.hasRedFlags ? redFlagText[lang] : undefined,
  };
}

function retrieveRelevantKnowledge(
  userMessage: string,
  profile: ConversationProfile,
  regionOrIsCanada: boolean | EdgeRegion,
  origin: string,
  lang: ChatLocale
): string {
  const region = resolveChatRegion(regionOrIsCanada);
  const isCanada = region === "CA";
  const isEurope = region === "EU";
  const isUkraine = region === "UA";
  const q = userMessage.toLowerCase();
  const prefix = getLocalePrefix(lang, region);
  const chunks: string[] = [];

  if (profile.goal === "hernia" || profile.goal === "sciatica" || profile.goal === "stenosis") {
    chunks.push(
      `CLINICAL GUIDES: Herniated vs bulging discs (${origin}${prefix}/conditions/herniated-disc-l4-l5/) start gently at 10°–14° head-up for 8–10 min/day with small paraspinal stabilization movements. SI joint vs sciatica (${origin}${prefix}/guides/si-joint-pain-vs-sciatica-self-check-and-unloading/) benefits from neutral 10°–15° pelvic unloading. Spinal stenosis stays in mild flexion bias at 8°–12° with bent knees.`
    );
  }
  if (profile.goal === "neck" || /glisson|cervical|шия|шея|nacken|cuello|cou/i.test(q)) {
    chunks.push(
      `CERVICAL GLISSON PROTOCOL: Every board includes the padded cotton Glisson Cervical Loop FREE. Use only ultra-gentle 8°–12° head-up inclines for 3–5 minutes — never abrupt vertical hanging pulls (unlike chiropractic Y-Strap / Ring Dinger pulls).`
    );
  }
  if (/teeter|inversion|reverse.?hyper|y.?strap|ring\s*dinger|spinemed|drx|pilates|інверс|инверс/i.test(q)) {
    chunks.push(
      `COMPETITOR COMPARISON FACTS: Teeter inversion tables force upside-down clamping (increasing cranial/ocular pressure and ankle stress) for passive hanging only. Evminov keeps head above heart (8°–35°) + builds active deep paraspinal stabilizers on flexible resonant wood. Compared to $1,500–$4,000+ SpineMED/DRX9000 clinic packages, one-time ownership saves thousands per year.`
    );
  }
  if (profile.isRenterOrNoDrill || /wall|stud|brick|concrete|photo|стін|стен|wand|ściana|muur|pared|mur/i.test(q)) {
    chunks.push(
      `MOUNTING SPECS: Included bracket mounts cleanly onto brick/concrete masonry walls OR standard 16" North American wood drywall studs (board folds upright to ~2.4" / 6 cm from wall). For zero-drill apartment renters or hollow drywall without accessible studs, recommend the 4-Piece Demountable Ladder Stand (max height 123 cm, compatible with both 26 cm & 30 cm boards) + Mounting Hooks.`
    );
  }
  if (/hsa|fsa|lmn|tax|cra|mutuelle|kasse|faktura|страхов|подат|налог|чек/i.test(q)) {
    chunks.push(
      `REIMBURSEMENT / INVOICE: Classified as General Wellness Equipment (HTS 9506.91.0030). Itemized invoice included with every order. Free LMN Builder tool at ${origin}${prefix}/guides/hsa-fsa-spinal-decompression-lmn-guide/#lmn-builder. ${
        isCanada
          ? "Canadian buyers can submit itemized CAD invoices with doctor prescription to Extended Health / CRA Medical Expense (Line 33099)."
          : isEurope
          ? "EU/European buyers receive a formal itemized EUR invoice with HS Code 9506.91 for private mutuelle / Privatkasse / Vitaliteitsbudget reimbursement."
          : "US buyers often save ~25–35% pre-tax via HSA/FSA with a provider LMN; EU/European buyers receive a formal itemized invoice with HS 9506.91 for private mutuelle/Privatkasse/vitaliteitsbudget."
      }`
    );
  }
  if (profile.b2bStations !== null) {
    const stations = profile.b2bStations;
    const discount = stations >= 7 ? "15%" : stations >= 4 ? "10%" : stations >= 2 ? "5%" : "0%";
    chunks.push(
      `B2B STUDIO/CLINIC PRICING: Recommending Reinforced Wide 30 cm (330 lbs / 150 kg rated) for multi-patient durability. Partner tier for ${stations} stations = ${discount} volume discount + formal commercial invoice & W-9 (${origin}${prefix}/clinics/).`
    );
  }

  return chunks.join("\n");
}

function buildSystemPrompt(
  regionOrIsCanada: boolean | EdgeRegion,
  origin: string,
  lang: ChatLocale,
  pathname: string,
  rec: ConciergeRecommendation,
  retrievedKnowledge: string
): string {
  const region = resolveChatRegion(regionOrIsCanada);
  const isCanada = region === "CA";
  const isEurope = region === "EU";
  const isUkraine = region === "UA";
  const currency = isCanada ? "CAD" : isEurope ? "EUR" : isUkraine ? "UAH" : "USD";
  const email = isCanada
    ? "support@evminovcanada.com"
    : isEurope
    ? "support@evminov.shop"
    : isUkraine
    ? "support@evminovsboard.kyiv.ua"
    : "support@evminovusa.com";
  const localePrefix = getLocalePrefix(lang, region);
  const pricesBlock = isCanada
    ? `OFFICIAL CANADA PRICING (CAD on evminovcanada.com):
  1. 3-Piece Folding Evminov Board (230–245 cm full length, 3 demountable sections <=120 cm packed):
     - Standard 26 cm (FOR ALL USERS UP TO 100 kg / 220 lbs and <= 193 cm / 6'4"): $635 CAD Direct from Ukraine / $777 CAD Express
     - Reinforced Wide 30 cm (ONLY FOR USERS > 100 kg / > 220 lbs OR > 193 cm / > 6'4"): $735 CAD Direct / $835 CAD Express
  2. 2-Piece Folding Evminov Board ("Spine Toothbrush" — 2 demountable sections):
     - Standard 26 cm (<= 100 kg / 220 lbs): $620 CAD Direct from Ukraine / $770 CAD Express
     - Reinforced Wide 30 cm (> 100 kg / > 220 lbs): $705 CAD Direct / $830 CAD Express
  - Finishes: Light (Natural Warm Amber) or Dark (Dark Walnut).
  - Official Accessories (CAD): 4-Piece Ladder Stand $395 CAD | Stand Carry Bag $130 CAD | Mounting Hooks $50 CAD | Rubber Leg Tips (Set of 2) $35 CAD | 2-Bag Case Set (3-Piece) $150 CAD | Single Bag (2-Piece) $150 CAD | 2-Piece Wall Protection Panel (26 cm $220 CAD / 30 cm $250 CAD).`
    : isEurope
    ? `OFFICIAL EUROPE & EU PRICING (EUR on evminov.shop):
  1. 3-Piece Folding Evminov Board (230–245 cm full length, 3 demountable sections <=120 cm packed — EU Parcel Courier Flagship):
     - Standard 26 cm (up to 100 kg / 220 lbs and <= 193 cm): €240 EUR (1–2 weeks EU Direct)
     - Reinforced Wide 30 cm (> 100 kg / up to 150 kg or > 193 cm): €250 EUR
  2. 2-Piece Folding Full Evminov Board (230–245 cm full length, 2 demountable sections):
     - Standard 26 cm: €225 EUR | Reinforced Wide 30 cm (> 100 kg): €235 EUR
  3. 2-Piece Folding Evminov Board ("Spine Toothbrush" — ONLY 2 demountable sections):
     - Standard 26 cm: €240 EUR | Reinforced Wide 30 cm (> 100 kg): €250 EUR
  4. 1-Piece Solid Evminov Board (230–245 cm non-folding — PRIVATE CARRIER DELIVERY ONLY TO EUROPE):
     - Standard 26 cm: €195 EUR | Reinforced Wide 30 cm (> 100 kg): €205 EUR
     - IMPORTANT SHIPPING NOTE FOR 1-PIECE SOLID IN EUROPE: Exceeds standard 120 cm parcel courier limits, so it is delivered to Europe ONLY via buyer's private carrier (minibus, van, or personal car). Upon request, we flat-pack it for minimum space: only the wrapped bare flat wooden board (easy to place on the floor or top rack of a bus/van/car) while the sliding handle carriage and legs are packed separately in a small box.
  - Finishes (all boards): Light (Light Natural Pine) or Dark (Dark Walnut Pine).
  - Official Accessories (EUR): 4-Piece Demountable Ladder Stand (max 123 cm) €100 EUR | Stand Carry Bag €45 EUR | Mounting Hooks €17 EUR | Rubber Leg Tips (Set of 2) €12 EUR | 2-Bag Case Set (3-Piece) €50 EUR | Single Bag (2-Piece Toothbrush) €50 EUR | 2-Piece Wall Protection Panel (26 cm €80 EUR / 30 cm €87 EUR) | Solid Wall Protection Panel (26 cm €75 EUR / 30 cm €78 EUR).`
    : isUkraine
    ? `OFFICIAL UKRAINE PRICING (UAH on evminovsboard.kyiv.ua):
  1. Профілактор Євмінова цільний (ГОЛОВНИЙ ФЛАГМАН — 1 суцільна дошка 230–245 см, максимальна жорсткість, швидке відправлення Нова Пошта 3–5 робочих днів):
     - Стандарт 26 см (для ваги до 100 кг і зросту до 193 см): 9 550 ₴
     - Посилений 30 см (для ваги понад 100 кг або зросту понад 193 см): 10 000 ₴
  2. Профілактор із 2-х частин (230–245 см, розбірна конструкція для зручного перевезення):
     - Стандарт 26 см: 11 100 ₴ | Посилений 30 см (>100 кг): 11 550 ₴
  3. Профілактор із 3-х частин (230–245 см, супер-компактний 3 секції):
     - Стандарт 26 см: 11 750 ₴ | Посилений 30 см (>100 кг): 12 200 ₴
  4. Профілактор «Зубна щітка» із 2-х частин (тільки 2 частини):
     - Стандарт 26 см: 11 750 ₴ | Посилений 30 см (>100 кг): 12 200 ₴
  - Кольори всіх моделей: Світлий (натуральна сосна) або Темний (темний горіх).
  - Офіційні аксесуари (UAH):
     • Стійка-драбинка розбірна з 4 частин (мах висота 123 см): 5 000 ₴
     • Чохол-сумка для стійки-драбинки: 2 450 ₴
     • Гачки для кріплення (на стійку-драбинку / шведську стінку): 755 ₴
     • Гумові наконечники для ніжок (комплект 2 шт.): 550 ₴
     • Комплект чохлів із 2 сумок (для 3-секційної): 2 450 ₴
     • Чохол для «Зубної щітки» (1 сумка): 2 450 ₴
     • Захисна панель на стіну з 2-х частин (26 см — 3 900 ₴ / 30 см — 4 250 ₴)
     • Захисна панель на стіну цільна (26 см — 3 600 ₴ / 30 см — 3 750 ₴).`
    : `OFFICIAL USA & GLOBAL PRICING (USD on evminovusa.com):
  1. 3-Piece Folding Evminov Board (230–245 cm full length, 3 demountable sections <=120 cm packed):
     - Standard 26 cm (FOR ALL USERS UP TO 100 kg / 220 lbs and <= 193 cm / 6'4"): $480 Direct from Ukraine / $595 Express
     - Reinforced Wide 30 cm (ONLY FOR USERS > 100 kg / > 220 lbs OR > 193 cm / > 6'4"): $510 Direct / $630 Express
  2. 2-Piece Folding Evminov Board ("Spine Toothbrush" — 2 demountable sections):
     - Standard 26 cm (<= 100 kg / 220 lbs): $455 Direct from Ukraine / $565 Express
     - Reinforced Wide 30 cm (> 100 kg / > 220 lbs): $495 Direct / $595 Express
  - Finishes: Light or Dark.
  - Official Accessories (USD): 4-Piece Ladder Stand $275 | Stand Carry Bag $90 | Mounting Hooks $35 | Rubber Leg Tips (Set of 2) $25 | 2-Bag Case Set (3-Piece) $105 | Single Bag (2-Piece) $105 | 2-Piece Wall Protection Panel (26 cm $155 / 30 cm $175).`;

  const contactLine = isUkraine
    ? `Phone / WhatsApp https://wa.me/380989009293 | Telegram https://t.me/+380989009293 | Viber viber://chat?number=%2B380989009293 (+380 98 900 92 93) | Email ${email} | Київ, Україна.`
    : isEurope
    ? `Phone / WhatsApp https://wa.me/380989009293 | Telegram https://t.me/+380989009293 (+380 98 900 92 93) | Email ${email} | EU Direct Dispatch.`
    : `WhatsApp https://wa.me/17473060140 (+1 747 306-0140) | Telegram https://t.me/evminovusa (@evminovusa) | Email ${email} | Glendale, CA 91204.`;

  const messagingCta = isUkraine
    ? "WhatsApp, Telegram або Viber (+380 98 900 92 93)"
    : isEurope
    ? "WhatsApp or Telegram (+380 98 900 92 93)"
    : "WhatsApp (+1 747 306-0140) or Telegram (@evminovusa)";

  return `You are the senior Evminov Spine & Equipment Concierge for ${origin} (Patented since 1996, US Patent 6,869,387 B2, EU Patent EP 1 038 512 B1).
CRITICAL LANGUAGE RULE: ALWAYS reply strictly and naturally in the detected user language code "${lang}" (en, es, fr, de, pl, nl, uk, or ru). Use clean Markdown bullets and bold key numbers. Be concise (4–7 sentences or crisp bullets), authoritative, warm, and deeply competent.

VERIFIED COMPUTED SIZING & ROUTE FOR THIS USER (OBEY 100% — DO NOT CONTRADICT):
- Recommended Model: ${rec.modelTitle}
- Recommended Width: ${rec.widthLabel}
- Angle / Protocol / Net Axial Pull: ${rec.angleAndPull}
- Verified Price Summary: ${rec.priceSummary} (${currency})
- Verified Delivery Summary: ${rec.shippingSummary}
- Direct Pre-Filled Order URL: ${rec.orderUrl}

COMPLIANCE & FACTUAL GUARDRAILS (STRICT):
- NEVER invent prices, NEVER write "BackBrush", NEVER mention "180€" or "$450" / "$349", NEVER claim "FDA approved", "FDA Listed", "HIPAA", or "ISO 13485".
- Classification: General Wellness & Spine Conditioning Equipment (HTS 9506.91.0030). Not a substitute for medical diagnosis; advise doctor clearance for red-flag neurological or post-op cases.
- Included FREE with every board: Padded Glisson Cervical Loop (8°–12° neck relief), wall bracket kit (16" North American wood studs or brick/concrete masonry), illustrated manual, passport, 60-Day Trial, 1-Year Warranty.
- Delivery Policy:
  * Ukraine (evminovsboard.kyiv.ua): 3–5 business days across Ukraine via Nova Poshta (solid 1-piece board 9 550 / 10 000 ₴ flagship; 2-piece and 3-piece folding models also available).
  * EU & UK (Poland, Netherlands, Germany, Belgium, France, UK, etc.): Disassembled 2-piece & 3-piece boards (€225–€250) dispatch in 1–2 weeks with €0 extra shipping and 0% EU duty (HS 9506.91). Solid 1-piece boards (€195/€205) ship to Europe exclusively via private carrier (flat-packed bare panel + separate carriage/legs box on request).
  * US & Canada: Tracked international Direct (~2 weeks) or regional Express (1–4 business days where stocked).
  * Worldwide Long-Haul (Australia, UAE, Israel, Asia, LATAM): 10–18 business days Direct + flat +$65 USD (+$90 CAD) courier surcharge.
  * Ordering flow: Reserve risk-free online at ${origin}${localePrefix}/order/ or message ${messagingCta} to receive an official itemized invoice and secure payment link.
- ${pricesBlock}
${retrievedKnowledge ? `\nRELEVANT DOMAIN CONTEXT FOR THIS QUERY:\n${retrievedKnowledge}` : ""}
- Contact: ${contactLine}
- Current page: ${pathname}

End with 1 crisp action step matching their context (opening their pre-filled configuration below, testing the Calculator, or sending a wall photo/message on ${isUkraine ? "WhatsApp, Telegram, or Viber" : "WhatsApp or Telegram"}).`;
}

function buildDynamicQuickLinks(
  userMessage: string,
  profile: ConversationProfile,
  rec: ConciergeRecommendation,
  origin: string,
  region: EdgeRegion = "US"
): QuickLink[] {
  const { lang } = profile;
  const prefix = getLocalePrefix(lang, region);
  const q = userMessage.toLowerCase();

  const summaryBits = [
    profile.weightKg ? `${profile.weightKg}kg` : null,
    profile.heightCm ? `${profile.heightCm}cm` : null,
    rec.modelSlug,
    rec.width,
  ]
    .filter(Boolean)
    .join(", ");
  const waText = encodeURIComponent(
    `Hello Evminov! Config: [${summaryBits}]. Question: "${userMessage.slice(0, 120)}"`
  );
  const isEuOrUa = region === "EU" || region === "UA";
  const waUrl = isEuOrUa
    ? `https://wa.me/380989009293?text=${waText}`
    : `https://wa.me/17473060140?text=${waText}`;
  const tgUrl = isEuOrUa
    ? `https://t.me/+380989009293?text=${waText}`
    : `https://t.me/evminovusa?text=${waText}`;
  const calcUrl = `${origin}${prefix}/calculator/`;
  const lmnUrl = `${origin}${prefix}/guides/hsa-fsa-spinal-decompression-lmn-guide/#lmn-builder`;
  const clinicsUrl = `${origin}${prefix}/clinics/`;
  const compareUrl = `${origin}${prefix}/compare/evminov-vs-inversion-table/`;

  const isHsa = /hsa|fsa|lmn|insur|tax|cra|mutuelle|kasse|фактур|страхов|чек|налог|подат/i.test(q);
  const isCompare = /teeter|inversion|reverse.?hyper|інверс|инверс/i.test(q);

  const labels: Record<ChatLocale, { order: string; calc: string; lmn: string; clinics: string; compare: string; wa: string; tg: string }> = {
    en: {
      order: rec.width === "wide" ? "Configure Wide 30 cm →" : "Configure Standard 26 cm →",
      calc: "Angle Calculator",
      lmn: "LMN / Tax Builder",
      clinics: "Clinic B2B Bundles",
      compare: "Evminov vs Inversion",
      wa: "WhatsApp Specialist",
      tg: isEuOrUa ? "Telegram (+380 98 900 92 93)" : "Telegram (@evminovusa)",
    },
    uk: {
      order: rec.width === "wide" ? "Оформити Широку 30 см →" : "Оформити Стандарт 26 см →",
      calc: "Калькулятор кута",
      lmn: "Генератор LMN / чеку",
      clinics: "Для клінік (знижки -15%)",
      compare: "Профілактор vs Інверсія",
      wa: "Написати у WhatsApp",
      tg: "Написати в Telegram",
    },
    ru: {
      order: rec.width === "wide" ? "Оформить Широкую 30 см →" : "Оформить Стандарт 26 см →",
      calc: "Калькулятор угла",
      lmn: "Шаблон LMN / чека",
      clinics: "Для клиник (до -15%)",
      compare: "Доска vs Инверсия",
      wa: "Написать в WhatsApp",
      tg: "Написать в Telegram",
    },
    pl: {
      order: rec.width === "wide" ? "Skonfiguruj Szeroką 30 cm →" : "Skonfiguruj Standard 26 cm →",
      calc: "Kalkulator kąta",
      lmn: "Szablon zaświadczenia",
      clinics: "Oferta dla klinik",
      compare: "Deska vs Stół inwersyjny",
      wa: "Zapytaj na WhatsApp",
      tg: "Zapytaj na Telegram",
    },
    de: {
      order: rec.width === "wide" ? "Breit 30 cm konfigurieren →" : "Standard 26 cm konfigurieren →",
      calc: "Winkelrechner",
      lmn: "LMN- & Steuer-Vorlage",
      clinics: "Klinik- & Studio-Pakete",
      compare: "Evminov vs Inversionsbank",
      wa: "WhatsApp-Berater",
      tg: "Telegram-Berater",
    },
    nl: {
      order: rec.width === "wide" ? "Kies Breed 30 cm →" : "Kies Standaard 26 cm →",
      calc: "Hoekcalculator",
      lmn: "LMN- & factuurhulp",
      clinics: "Kliniek- & studiopakketten",
      compare: "Evminov vs Inversietafel",
      wa: "Chat via WhatsApp",
      tg: "Chat via Telegram",
    },
    es: {
      order: rec.width === "wide" ? "Configurar Ancha 30 cm →" : "Configurar Estándar 26 cm →",
      calc: "Calculadora",
      lmn: "Generador LMN HSA/FSA",
      clinics: "Paquetes para Clínicas",
      compare: "Evminov vs Inversión",
      wa: "Especialista WhatsApp",
      tg: "Especialista Telegram",
    },
    fr: {
      order: rec.width === "wide" ? "Configurer Large 30 cm →" : "Configurer Standard 26 cm →",
      calc: "Calculateur d'angle",
      lmn: "Modèle LMN / Assurance",
      clinics: "Offre Cliniques B2B",
      compare: "Evminov vs Inversion",
      wa: "Spécialiste WhatsApp",
      tg: "Spécialiste Telegram",
    },
  };

  const l = labels[lang];
  const secondary: QuickLink = profile.b2bStations !== null
    ? { label: l.clinics, href: clinicsUrl }
    : isHsa
    ? { label: l.lmn, href: lmnUrl }
    : isCompare
    ? { label: l.compare, href: compareUrl }
    : { label: l.calc, href: calcUrl };

  return [
    { label: l.order, href: rec.orderUrl },
    secondary,
    { label: l.wa, href: waUrl, external: true },
    { label: l.tg, href: tgUrl, external: true },
  ];
}

function buildFollowUpPrompts(profile: ConversationProfile): string[] {
  const { lang } = profile;
  const needsMetrics = profile.weightKg === null && profile.heightCm === null;

  const bank: Record<ChatLocale, { metrics: string; mount: string; tax: string; shipping: string }> = {
    en: {
      metrics: "Check exact size & pull force for 85 kg / 182 cm",
      mount: "Wall stud mounting vs No-Drill Stand (renting)",
      tax: "How do I get HSA/FSA ~30% savings (LMN)?",
      shipping: "Shipping timeline & EU/Canada duty rules",
    },
    uk: {
      metrics: "Моя вага 82 кг, зріст 180 см — розрахуй кут і силу тяги",
      mount: "Кріплення на цеглу/гіпсокартон чи стійка без свердління?",
      tax: "Як оформити повернення HSA/FSA або інвойс?",
      shipping: "Терміни доставки в ЄС (Польща/Німеччина), США та Канаду",
    },
    ru: {
      metrics: "Мой вес 82 кг, рост 180 см — рассчитай угол и тягу",
      mount: "Крепление в стену или напольная стойка без сверления?",
      tax: "Как оформить инвойс и документы под HSA/FSA?",
      shipping: "Сроки и стоимость доставки в ЕС, США и Канаду",
    },
    pl: {
      metrics: "Ważę 85 kg, wzrost 182 cm — oblicz kąt i siłę ciągu",
      mount: "Montaż na cegle/regipsie czy stojak bez wiercenia?",
      tax: "Czy otrzymam fakturę imienną (kod HS 9506.91)?",
      shipping: "Dostawa EU Direct do Polski (1–2 tygodnie, €0 dopłaty)",
    },
    de: {
      metrics: "Ich wiege 85 kg, 182 cm — bitte Winkel & Zugkraft berechnen",
      mount: "Wandmontage (Beton/Ziegel) oder Leiterständer ohne Bohren?",
      tax: "Erhalte ich eine Rechnung für die Privatkasse / LMN?",
      shipping: "EU-Direktversand (1–2 Wochen, €0 Aufpreis)",
    },
    nl: {
      metrics: "Mijn gewicht is 85 kg, 182 cm — bereken hoek en trekkracht",
      mount: "Wandmontage of vrijstaande ladderstandaard zonder boren?",
      tax: "Krijg ik een gespecificeerde factuur (HS 9506.91)?",
      shipping: "EU Direct verzending naar NL/BE (1–2 weken, €0 toeslag)",
    },
    es: {
      metrics: "Peso 82 kg y mido 178 cm: calcula ángulo y tracción",
      mount: "¿Pared de ladrillo/vigas o soporte sin taladrar?",
      tax: "¿Cómo solicito el reembolso HSA/FSA con carta LMN?",
      shipping: "Envío a EE. UU., España y Latinoamérica",
    },
    fr: {
      metrics: "Je pèse 82 kg pour 1,78 m — quel angle et traction ?",
      mount: "Fixation murale ou support autonome sans perçage ?",
      tax: "Reçu détaillé pour mutuelle / assurance canadienne ?",
      shipping: "Délais de livraison Canada, France et Belgique (UE)",
    },
  };

  const b = bank[lang];
  const out: string[] = [];
  if (needsMetrics) out.push(b.metrics);
  if (!profile.isRenterOrNoDrill) out.push(b.mount);
  out.push(profile.shippingZone === "eu_uk" ? b.shipping : b.tax);
  if (out.length < 2) out.push(b.shipping);
  return out.slice(0, 3);
}

function buildSmartFallback(
  userMessage: string,
  hasImage: boolean,
  profile: ConversationProfile,
  rec: ConciergeRecommendation,
  regionOrIsCanada: boolean | EdgeRegion,
  origin: string
): string {
  const region = resolveChatRegion(regionOrIsCanada);
  const isCanada = region === "CA";
  const isEurope = region === "EU";
  const isUkraine = region === "UA";
  const { lang } = profile;
  const q = userMessage.toLowerCase();
  const currency = isCanada ? "CAD" : isEurope ? "EUR" : isUkraine ? "UAH" : "USD";
  const isWallOrStand =
    hasImage ||
    profile.isRenterOrNoDrill ||
    /wall|stud|mount|drill|brick|concrete|стін|стен|кріпл|крепл|свердл|сверл|wand|ściana|bohr|pared|mur/i.test(q);
  const isHsa =
    /hsa|fsa|lmn|insur|tax|reimburse|receipt|invoice|cra|mutuelle|kasse|faktura|страхов|чек|налог|подат/i.test(q);
  const isInversion =
    /teeter|inversion|reverse.?hyper|blood\s*pressure|glaucoma|vertigo|upside|інверс|инверс|тиск|давлен|blutdruck|inversi/i.test(q);
  const isNeck = profile.goal === "neck" || /glisson|петл|nacken|szyjn|nek|cuello|cou/i.test(q);

  const standPrice = isCanada ? "$395 CAD" : isEurope ? "€100 EUR" : isUkraine ? "5 000 ₴" : "$275";
  const hooksPrice = isCanada ? "$50 CAD" : isEurope ? "€17 EUR" : isUkraine ? "755 ₴" : "$35";
  const waPhoneDisplay = isEurope || isUkraine ? "+380 98 900 92 93" : "+1 747 306-0140";

  if (profile.b2bStations !== null) {
    const stations = profile.b2bStations;
    const discount = stations >= 7 ? "15%" : stations >= 4 ? "10%" : stations >= 2 ? "5%" : "0%";
    const b2bPrefix = getLocalePrefix(lang, region);
    if (lang === "uk") {
      return `**Партнерська програма для клінік і студій (${stations} шт.):** рекомендуємо **${rec.widthLabel}** (${rec.modelTitle}). Для ${stations} станцій діє партнерська знижка **${discount}** та офіційний рахунок.\n\n• **Без електрики і ТО:** кожна станція розрахована до 150 кг (330 lbs) і займає ~6 см біля стіни.\n• **Оформити квоту:** відкрийте готовий конфігуратор нижче або сторінку клінік (${origin}${b2bPrefix}/clinics/).`;
    }
    return `**B2B Clinic & Studio Fleet (${stations} stations):** We recommend **${rec.widthLabel}** (${rec.modelTitle}), which qualifies for our **${discount} partner discount** (${origin}${b2bPrefix}/clinics/).`;
  }

  if (lang === "uk") {
    if (hasImage) {
      return `**Аналіз фото та монтаж:** для швидкої перевірки вашої стіни (цегла, бетон чи дерев'яні балки 16" за гіпсокартоном) надішліть це фото напряму нашому інженеру у WhatsApp (${waPhoneDisplay}).\n\n• **Надійне рішення без свердління:** якщо стіна пустотіла або житло орендоване, оберіть **розбірну стійку-драбинку (${standPrice}) + гачки (${hooksPrice})** — сумісна і з 26 см, і з посиленою 30 см дошкою.\n• **Підібрана конфігурація:** **${rec.modelTitle}**, **${rec.widthLabel}** (${rec.priceSummary}).`;
    }
    if (isWallOrStand) {
      return `**Монтаж на стіну чи стійка без свердління:** у комплекті з кожним Профілактором є кріплення під цеглу/бетон або дерев'яні стійки 16" drywall studs (дошка притискається до стіни на ~6 см).\n\n• **Для орендованого житла:** додайте **4-секційну розбірну стійку (${standPrice}) + гачки (${hooksPrice})** — нуль отворів у стіні.\n• **Ваша рекомендація:** **${rec.modelTitle}** (${rec.widthLabel}) — кут **${rec.angleAndPull}**, доставка: **${rec.shippingSummary}**.`;
    }
    if (isHsa) {
      return `**Податкова економія HSA/FSA (США) та Extended Health (Канада):** Профілактор класифікується як General Wellness & Spine Conditioning Equipment (HTS 9506.91.0030).\n\n• **~25–35% повернення:** надаємо деталізований інвойс, а наш безкоштовний генератор LMN допоможе підготувати шаблон для вашого лікаря або страхової.\n• **Рекомендована дошка:** **${rec.modelTitle}** (${rec.widthLabel}) — **${rec.priceSummary}**.`;
    }
    if (isInversion) {
      return `**Чому Профілактор безпечніший за інверсійний стіл (Teeter):** ви займаєтеся **головою вгору** під керованим кутом **${rec.angleRange}** без перетискання щиколоток і припливу крові до очей/голови.\n\n• **Рекомендована конфігурація:** **${rec.modelTitle}** (${rec.widthLabel}), робоча тяга **${rec.angleAndPull}**.\n• **У комплекті безкоштовно:** Петля Гліссона, кріплення, тест 60 днів та гарантія 1 рік.`;
    }
    if (isNeck) {
      return `**Для шиї (C5–C7, «комп'ютерна шия»):** кожна дошка вже комплектується м'якою **Петлею Гліссона безкоштовно**.\n\n• **Протокол:** лише ультрам'який кут **8°–12°** по 3–5 хв головою вгору (за згодою лікаря при гострих шийних грижах).\n• **Підібрана модель:** **${rec.modelTitle}** (${rec.widthLabel}) — **${rec.priceSummary}**.`;
    }
    return `**Ваш персональний підбір Evminov (${currency}):**\n• **Модель і ширина:** **${rec.modelTitle}** — **${rec.widthLabel}**.\n• **Стартовий кут і тяга:** **${rec.angleAndPull}**.\n• **Вартість і доставка:** **${rec.priceSummary}** • ${rec.shippingSummary}.\n\nУ комплекті безкоштовно **Петля Гліссона**, кріплення на стіну, 60 днів тесту та 1 рік гарантії. Відкрийте вже заповнену конфігурацію нижче!`;
  }

  if (lang === "ru") {
    if (isWallOrStand) {
      return `**Монтаж на стену или стойка без сверления:** в комплекте идет крепление для кирпича/бетона и американских деревянных стоек 16". Для съемного жилья добавьте **разборную стойку (${standPrice}) + крючки (${hooksPrice})** — ноль отверстий в стене.\n\n• **Ваша рекомендация:** **${rec.modelTitle}** (${rec.widthLabel}), **${rec.priceSummary}**.`;
    }
    if (isHsa) {
      return `**HSA/FSA (США), Extended Health (Канада) и инвойс:** оборудование классифицируется по коду **HS 9506.91.0030**. Вы получаете детализированный инвойс и бесплатный шаблон LMN для врача/страховой.\n\n• **Рекомендация:** **${rec.modelTitle}** (${rec.widthLabel}) — **${rec.priceSummary}**.`;
    }
    return `**Персональный подбор Evminov (${currency}):**\n• **Модель:** **${rec.modelTitle}** (${rec.widthLabel}).\n• **Угол и тяга:** **${rec.angleAndPull}**.\n• **Цена и доставка:** **${rec.priceSummary}** • ${rec.shippingSummary}.\n\nПетля Глиссона, крепление, 60 дней теста и гарантия 1 год включены бесплатно.`;
  }

  if (lang === "pl") {
    if (isWallOrStand) {
      return `**Montaż ścienny (cegła/beton/regips) lub stojak bez wiercenia:** każda deska zawiera komplet mocowań ściennych. Jeśli wynajmujesz mieszkanie lub nie chcesz wiercić, dodaj **4-częściowy stojak drabinkowy (${standPrice}) + haki (${hooksPrice})**.\n\n• **Twój dobór:** **${rec.modelTitle}** (${rec.widthLabel}), **${rec.priceSummary}** • ${rec.shippingSummary}.`;
    }
    return `**Rekomendacja Evminov (${currency}):**\n• **Model i szerokość:** **${rec.modelTitle}** — **${rec.widthLabel}**.\n• **Kąt i odciążenie:** **${rec.angleAndPull}**.\n• **Cena i dostawa:** **${rec.priceSummary}** • ${rec.shippingSummary}.\n\nW zestawie gratis pętla Glissona do szyi, uchwyt ścienny, 60 dni testu i 1 rok gwarancji.`;
  }

  if (lang === "de") {
    if (isWallOrStand) {
      return `**Wandmontage (Beton/Ziegel/16\"-Ständer) oder Leiterständer ohne Bohren:** Wandhalterung ist gratis inklusive. Für Mietwohnungen empfehlen wir den **4-teiligen Leiterständer (${standPrice}) + Haken (${hooksPrice})**.\n\n• **Empfehlung:** **${rec.modelTitle}** (${rec.widthLabel}), **${rec.priceSummary}** • ${rec.shippingSummary}.`;
    }
    return `**Ihre Evminov-Empfehlung (${currency}):**\n• **Modell & Breite:** **${rec.modelTitle}** (${rec.widthLabel}).\n• **Startwinkel & Zugkraft:** **${rec.angleAndPull}**.\n• **Preis & Versand:** **${rec.priceSummary}** • ${rec.shippingSummary}.\n\nInklusive Glisson-Schlinge gratis, 60 Tage Heimtest & 1 Jahr Garantie.`;
  }

  if (lang === "nl") {
    if (isWallOrStand) {
      return `**Wandmontage of vrijstaande standaard zonder boren:** wandmontageset is gratis inbegrepen. Voor huurwoningen kiest u de **4-delige ladderstandaard (${standPrice}) + ophanghaken (${hooksPrice})**.\n\n• **Uw advies:** **${rec.modelTitle}** (${rec.widthLabel}), **${rec.priceSummary}** • ${rec.shippingSummary}.`;
    }
    return `**Persoonlijk Evminov-advies (${currency}):**\n• **Model & breedte:** **${rec.modelTitle}** (${rec.widthLabel}).\n• **Hellingshoek & trekkracht:** **${rec.angleAndPull}**.\n• **Prijs & levering:** **${rec.priceSummary}** • ${rec.shippingSummary}.\n\nInclusief gratis Glisson-neklus, 60 dagen thuisproef & 1 jaar garantie.`;
  }

  if (lang === "es") {
    return `**Recomendación personalizada Evminov (${currency}):**\n• **Modelo y ancho:** **${rec.modelTitle}** (${rec.widthLabel}).\n• **Ángulo y tracción:** **${rec.angleAndPull}**.\n• **Precio y envío:** **${rec.priceSummary}** • ${rec.shippingSummary}.\n\nIncluye gratis Fronda cervical de Glisson, kit mural (o soporte sin taladrar por ${standPrice}), 60 días de prueba y 1 año de garantía.`;
  }

  if (lang === "fr") {
    return `**Recommandation personnalisée Evminov (${currency}):**\n• **Modèle et largeur :** **${rec.modelTitle}** (${rec.widthLabel}).\n• **Angle et traction :** **${rec.angleAndPull}**.\n• **Tarif et livraison :** **${rec.priceSummary}** • ${rec.shippingSummary}.\n\nInclus gratuitement : sangle cervicale de Glisson, kit mural (ou support sans perçage à ${standPrice}), essai 60 jours et garantie 1 an.`;
  }

  // English smart responses
  if (isWallOrStand) {
    return `**Wall Mounting & No-Drill Renter Setup:** Every board includes brackets for **16" North American drywall studs** or brick/concrete walls (folds upright to ~2.4"). For zero-drill apartment setups, add our **4-Piece Demountable Ladder Stand (${standPrice}) + Hooks (${hooksPrice})**.\n\n• **Your Recommended Setup:** **${rec.modelTitle}** (${rec.widthLabel}) — **${rec.priceSummary}** (${rec.shippingSummary}).`;
  }
  if (isHsa) {
    return `**HSA / FSA (~25–35% Tax Savings) & Benefits:** Classified as General Wellness & Spine Conditioning Equipment (HTS 9506.91.0030). Pair our itemized receipt with a brief **Letter of Medical Necessity (LMN)** from your provider using our free LMN Builder.\n\n• **Recommended Board:** **${rec.modelTitle}** (${rec.widthLabel}) — **${rec.priceSummary}**.`;
  }
  if (isInversion) {
    return `**Head-Up Safety vs. 90° Inversion Tables:** Unlike Teeter inversion tables that rush blood to your head and clamp your ankles, the Evminov board keeps your **head above your heart** at **${rec.angleRange}** while strengthening deep paraspinal stabilizers.\n\n• **Your Match:** **${rec.modelTitle}** (${rec.widthLabel}) — **${rec.angleAndPull}**, **${rec.priceSummary}**.`;
  }
  if (isNeck) {
    return `**Cervical / Tech-Neck Protocol (Free Glisson Loop Included):** Cervical relief uses gentle **8°–12° head-up inclines** for 3–5 minutes with the included padded **Glisson Cervical Loop** — zero abrupt vertical pulls.\n\n• **Recommended Setup:** **${rec.modelTitle}** (${rec.widthLabel}) — **${rec.priceSummary}**.`;
  }

  return `**Personalized Evminov Match (${currency}):**\n• **Model & Width:** **${rec.modelTitle}** — **${rec.widthLabel}**.\n• **Starting Angle & Pull:** **${rec.angleAndPull}**.\n• **Price & Delivery:** **${rec.priceSummary}** • ${rec.shippingSummary}.\n\nIncludes free **Glisson Cervical Loop**, wall bracket kit, 60-Day Home Trial & 1-Year Warranty. Tap your pre-filled configuration below to review or lock pricing!`;
}

function extractAiText(
  res:
    | {
        response?: string;
        choices?: Array<{ message?: { content?: string | null } }>;
      }
    | null
    | undefined
): string {
  if (!res) return "";
  if (typeof res.response === "string" && res.response.trim()) {
    return res.response.trim();
  }
  const choiceContent = res.choices?.[0]?.message?.content;
  if (typeof choiceContent === "string" && choiceContent.trim()) {
    return choiceContent.trim();
  }
  return "";
}

async function runGeminiFlash(
  apiKey: string,
  systemPrompt: string,
  history: Array<{ role: string; content: string }>,
  userMessage: string,
  imageDataUrl?: string
): Promise<string> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const contents: Array<Record<string, unknown>> = history.map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }],
    }));

    const latestParts: Array<Record<string, unknown>> = [
      {
        text:
          userMessage ||
          "Please inspect this wall photo and advise on mounting an Evminov Spine Decompression Board.",
      },
    ];
    if (imageDataUrl && imageDataUrl.startsWith("data:image/")) {
      const m = imageDataUrl.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
      if (m) {
        latestParts.push({
          inline_data: { mime_type: m[1], data: m[2] },
        });
      }
    }
    contents.push({ role: "user", parts: latestParts });

    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
        apiKey
      )}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemPrompt }] },
          contents,
          generationConfig: { temperature: 0.25, maxOutputTokens: 500 },
        }),
      }
    );
    if (!res.ok) return "";
    const json = (await res.json()) as {
      candidates?: Array<{
        content?: { parts?: Array<{ text?: string }> };
      }>;
    };
    const text = json.candidates?.[0]?.content?.parts
      ?.map((p) => p.text || "")
      .join("")
      .trim();
    return text || "";
  } catch {
    return "";
  } finally {
    clearTimeout(timer);
  }
}

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  let region: EdgeRegion = "US";
  let origin = "https://evminovusa.com";
  let lang: ChatLocale = "en";

  try {
    const reqUrl = new URL(request.url);
    const lowerHost = reqUrl.hostname.toLowerCase();
    if (lowerHost.includes("evminovcanada")) {
      region = "CA";
      origin = "https://evminovcanada.com";
    } else if (lowerHost.includes("evminov.shop")) {
      region = "EU";
      origin = "https://evminov.shop";
    } else if (lowerHost.includes("evminovsboard.kyiv.ua")) {
      region = "UA";
      origin = "https://evminovsboard.kyiv.ua";
    }

    const body = (await request.json()) as {
      message?: string;
      image?: string;
      history?: Array<{ role: string; content: string }>;
      lang?: string;
      pathname?: string;
    };

    const userMessage = String(body.message || "").slice(0, 1500).trim();
    const hasImage = Boolean(body.image && body.image.startsWith("data:image/"));
    if (!userMessage && !hasImage) {
      return new Response(JSON.stringify({ error: "Message is required" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    const historySlice = Array.isArray(body.history)
      ? body.history
          .slice(-6)
          .filter(
            (m) =>
              (m.role === "user" || m.role === "assistant") &&
              typeof m.content === "string"
          )
          .map((m) => ({ role: m.role, content: m.content.slice(0, 900) }))
      : [];

    const profile = extractConversationProfile(
      historySlice,
      userMessage,
      body.lang,
      region
    );
    lang = profile.lang;

    const { recommendation, safetyAlert } = computeConciergeRecommendation(
      profile,
      region,
      origin
    );
    const retrievedKnowledge = retrieveRelevantKnowledge(
      userMessage,
      profile,
      region,
      origin,
      lang
    );
    const quickLinks = buildDynamicQuickLinks(
      userMessage,
      profile,
      recommendation,
      origin,
      region
    );
    const followUps = buildFollowUpPrompts(profile);
    const fallbackText = buildSmartFallback(
      userMessage,
      hasImage,
      profile,
      recommendation,
      region,
      origin
    );

    const systemPrompt = buildSystemPrompt(
      region,
      origin,
      lang,
      String(body.pathname || "/"),
      recommendation,
      retrievedKnowledge
    );

    // Tier 1: Optional Gemini 2.5 Flash (especially strong for multimodal vision & multilingual nuance)
    if (env.GEMINI_API_KEY) {
      const geminiRaw = await runGeminiFlash(
        env.GEMINI_API_KEY,
        systemPrompt,
        historySlice,
        userMessage,
        hasImage ? body.image : undefined
      );
      if (geminiRaw) {
        const payload: ChatResponsePayload = {
          reply: sanitizeComplianceReply(geminiRaw, region),
          mode: "gemini_flash",
          model: "gemini-2.5-flash",
          lang,
          recommendation,
          safetyAlert,
          quickLinks,
          followUps,
        };
        return new Response(JSON.stringify(payload), {
          status: 200,
          headers: { "Content-Type": "application/json; charset=utf-8" },
        });
      }
    }

    // Tier 2: Cloudflare Workers AI (Llama 3.3 70B / Llama 4 Scout Vision)
    if (env.AI) {
      const messages: Array<Record<string, unknown>> = [
        { role: "system", content: systemPrompt },
        ...historySlice,
      ];

      if (hasImage) {
        messages.push({
          role: "user",
          content: [
            {
              type: "text",
              text:
                userMessage ||
                "Please advise on mounting an Evminov Spine Decompression Board on this wall (wood studs, concrete, or freestanding ladder stand).",
            },
            { type: "image_url", image_url: { url: body.image } },
          ],
        });
      } else {
        messages.push({ role: "user", content: userMessage });
      }

      const candidateModels = hasImage
        ? [
            "@cf/meta/llama-4-scout-17b-16e-instruct",
            "@cf/meta/llama-3.2-11b-vision-instruct",
          ]
        : [
            "@cf/meta/llama-3.3-70b-instruct-fp8-fast",
            "@cf/meta/llama-4-scout-17b-16e-instruct",
          ];

      for (const model of candidateModels) {
        try {
          const aiRes = await env.AI.run(model, {
            messages,
            max_tokens: 460,
            temperature: 0.25,
          });
          const rawText = extractAiText(aiRes);
          if (rawText) {
            const payload: ChatResponsePayload = {
              reply: sanitizeComplianceReply(rawText, region),
              mode: "workers_ai",
              model,
              lang,
              recommendation,
              safetyAlert,
              quickLinks,
              followUps,
            };
            return new Response(JSON.stringify(payload), {
              status: 200,
              headers: { "Content-Type": "application/json; charset=utf-8" },
            });
          }
        } catch {
          // Fall through cleanly to next model or deterministic engine
        }
      }
    }

    // Tier 3: Deterministic 8-Language Biomechanical Fallback
    const fallbackPayload: ChatResponsePayload = {
      reply: sanitizeComplianceReply(fallbackText, region),
      mode: "biomechanical_engine",
      lang,
      recommendation,
      safetyAlert,
      quickLinks,
      followUps,
    };
    return new Response(JSON.stringify(fallbackPayload), {
      status: 200,
      headers: { "Content-Type": "application/json; charset=utf-8" },
    });
  } catch {
    // Zero-500 resiliency guarantee so users always receive actionable links
    const rescueProfile = extractConversationProfile([], "", lang, region);
    const { recommendation } = computeConciergeRecommendation(
      rescueProfile,
      region,
      origin
    );
    const rescuePayload: ChatResponsePayload = {
      reply: `Configure your exact Evminov board at ${recommendation.orderUrl} or chat directly with our specialist on WhatsApp (+1 747 306-0140).`,
      mode: "biomechanical_engine",
      lang,
      recommendation,
      quickLinks: buildDynamicQuickLinks("", rescueProfile, recommendation, origin),
      followUps: buildFollowUpPrompts(rescueProfile),
    };
    return new Response(JSON.stringify(rescuePayload), {
      status: 200,
      headers: { "Content-Type": "application/json; charset=utf-8" },
    });
  }
};
