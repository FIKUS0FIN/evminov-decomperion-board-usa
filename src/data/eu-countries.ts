import type { UsStateShippingData } from "@/data/us-states";

export type EuCountryShippingData = Omit<UsStateShippingData, "region"> & {
  region:
    | "Western Europe"
    | "Central Europe"
    | "Southern Europe"
    | "Northern Europe & UK"
    | "Eastern Europe"
    | "Mediterranean & Israel";
};

const RAW_EU_COUNTRIES: Array<Omit<EuCountryShippingData, "slug">> = [
  {
    code: "DE",
    name: "Germany",
    region: "Western Europe",
    expressDays: "1–2 weeks direct (0% EU duty)",
    carrier: "DHL Paket / DPD / Nova Post Europe",
    majorCities: ["Berlin", "Munich", "Hamburg", "Frankfurt", "Cologne"],
    housingNote:
      "Includes heavy-duty wall bracket & masonry anchors for German Altbau brick, concrete, or timber-stud walls; optional 4-Piece Ladder Stand (€100) requires zero drilling for rental flats.",
  },
  {
    code: "PL",
    name: "Poland",
    region: "Central Europe",
    expressDays: "1–2 weeks direct (0% EU duty)",
    carrier: "Nova Post Poland / DHL / DPD",
    majorCities: ["Warsaw", "Kraków", "Wrocław", "Gdańsk", "Poznań"],
    housingNote:
      "Fastest EU border corridor via Nova Post Poland & DPD with <=120 cm parcel packaging. Includes masonry anchors for concrete/brick walls or freestanding 4-Piece Stand option.",
  },
  {
    code: "NL",
    name: "Netherlands",
    region: "Western Europe",
    expressDays: "1–2 weeks direct (0% EU duty)",
    carrier: "DHL Parcel / DPD / PostNL",
    majorCities: ["Amsterdam", "Rotterdam", "Utrecht", "The Hague", "Eindhoven"],
    housingNote:
      "Compact <=120 cm folding panels pass narrow Dutch canal-house stairwells easily; includes masonry/timber mounting hardware plus optional no-drill 4-Piece Ladder Stand.",
  },
  {
    code: "FR",
    name: "France",
    region: "Western Europe",
    expressDays: "1–2 weeks direct (0% EU duty)",
    carrier: "DPD France / Chronopost / DHL",
    majorCities: ["Paris", "Lyon", "Marseille", "Toulouse", "Bordeaux"],
    housingNote:
      "Full French onboarding manual included. Fits Haussmann apartments and modern residences cleanly; add the 4-Piece Demountable Stand (€100) for drill-free rental setups.",
  },
  {
    code: "ES",
    name: "Spain",
    region: "Southern Europe",
    expressDays: "1–2 weeks direct (0% EU duty)",
    carrier: "DHL Express / DPD / SEUR",
    majorCities: ["Madrid", "Barcelona", "Valencia", "Seville", "Málaga"],
    housingNote:
      "Includes concrete & hollow-brick wall anchors suited for Spanish apartments; compact 2-Piece and 3-Piece sections fold under 120 cm for easy indoor storage.",
  },
  {
    code: "IT",
    name: "Italy",
    region: "Southern Europe",
    expressDays: "1–2 weeks direct (0% EU duty)",
    carrier: "DHL / BRT (DPD Group)",
    majorCities: ["Milan", "Rome", "Turin", "Bologna", "Florence"],
    housingNote:
      "Kiln-dried Carpathian pine & alder resists Mediterranean humidity; includes masonry wall bracket or pairs with the freestanding 4-Piece Ladder Stand for zero drilling.",
  },
  {
    code: "GB",
    name: "United Kingdom",
    region: "Northern Europe & UK",
    expressDays: "1–2 weeks direct",
    carrier: "DHL / DPD UK / Nova Post UK",
    majorCities: ["London", "Manchester", "Birmingham", "Edinburgh", "Bristol"],
    housingNote:
      "Compact <=120 cm panels fit Victorian terraces and modern flats smoothly; mount into brick/masonry or choose the freestanding 4-Piece Stand (€100) for rented homes.",
  },
  {
    code: "BE",
    name: "Belgium",
    region: "Western Europe",
    expressDays: "1–2 weeks direct (0% EU duty)",
    carrier: "DPD Belgium / DHL / bpost",
    majorCities: ["Brussels", "Antwerp", "Ghent", "Bruges", "Liège"],
    housingNote:
      "Bilingual FR/NL/EN documentation included. Ships in <=120 cm tracked parcels with 0% EU customs duty under HS 9506.91.",
  },
  {
    code: "AT",
    name: "Austria",
    region: "Central Europe",
    expressDays: "1–2 weeks direct (0% EU duty)",
    carrier: "DPD Austria / DHL / Österreichische Post",
    majorCities: ["Vienna", "Graz", "Linz", "Salzburg", "Innsbruck"],
    housingNote:
      "Full German manual & itemized EUR invoice included; mounts securely to solid Austrian brick/concrete walls or pairs with the drill-free 4-Piece Stand.",
  },
  {
    code: "CZ",
    name: "Czechia",
    region: "Central Europe",
    expressDays: "1–2 weeks direct (0% EU duty)",
    carrier: "Nova Post CZ / DPD / PPL",
    majorCities: ["Prague", "Brno", "Ostrava", "Plzeň"],
    housingNote:
      "Rapid Central European transit with 0% EU customs duty (HS 9506.91). Ideal for panelák & brick apartments using masonry anchors or the freestanding stand.",
  },
  {
    code: "SK",
    name: "Slovakia",
    region: "Central Europe",
    expressDays: "1–2 weeks direct (0% EU duty)",
    carrier: "Nova Post SK / DPD / Slovak Parcel",
    majorCities: ["Bratislava", "Košice", "Prešov", "Žilina"],
    housingNote:
      "Direct neighboring-corridor dispatch from Ukraine in <=120 cm protective cartons with 0% EU customs duty and free Glisson Cervical Loop.",
  },
  {
    code: "CH",
    name: "Switzerland",
    region: "Central Europe",
    expressDays: "1–2 weeks direct",
    carrier: "DHL / DPD Switzerland / Swiss Post",
    majorCities: ["Zürich", "Geneva", "Basel", "Bern", "Lausanne"],
    housingNote:
      "Full DE/FR/EN manuals and commercial invoice (HS 9506.91) included for Swiss customs clearance; zero-drill 4-Piece Stand protects rental apartment walls.",
  },
  {
    code: "IE",
    name: "Ireland",
    region: "Northern Europe & UK",
    expressDays: "1–2 weeks direct (0% EU duty)",
    carrier: "DPD Ireland / DHL",
    majorCities: ["Dublin", "Cork", "Galway", "Limerick"],
    housingNote:
      "Water-sealed natural lacquer handles coastal Irish humidity; ships duty-free within the EU single market under HS 9506.91.",
  },
  {
    code: "PT",
    name: "Portugal",
    region: "Southern Europe",
    expressDays: "1–2 weeks direct (0% EU duty)",
    carrier: "DPD Portugal / DHL",
    majorCities: ["Lisbon", "Porto", "Braga", "Faro"],
    housingNote:
      "Insured EU tracked courier delivery directly to residential addresses across Portugal with €0 extra shipping and 60-day home trial.",
  },
  {
    code: "SE",
    name: "Sweden",
    region: "Northern Europe & UK",
    expressDays: "1–2 weeks direct (0% EU duty)",
    carrier: "DHL / PostNord / DPD",
    majorCities: ["Stockholm", "Gothenburg", "Malmö", "Uppsala"],
    housingNote:
      "Compatible with standard Nordic ribbstol (Swedish wall bars) when paired with optional Mounting Hooks (€17) or our 4-Piece Ladder Stand (€100).",
  },
  {
    code: "RO",
    name: "Romania",
    region: "Eastern Europe",
    expressDays: "1–2 weeks direct (0% EU duty)",
    carrier: "Nova Post RO / Fan Courier / DPD",
    majorCities: ["Bucharest", "Cluj-Napoca", "Timișoara", "Iași"],
    housingNote:
      "Neighboring EU corridor dispatch with 0% customs duty (HS 9506.91); included concrete/brick anchors fit Romanian apartment walls, or choose the drill-free 4-Piece Stand (€100).",
  },
  {
    code: "HU",
    name: "Hungary",
    region: "Central Europe",
    expressDays: "1–2 weeks direct (0% EU duty)",
    carrier: "Nova Post HU / DPD / GLS Hungary",
    majorCities: ["Budapest", "Debrecen", "Szeged", "Miskolc"],
    housingNote:
      "Rapid neighboring EU dispatch under HS 9506.91 (0% EU customs duty) in compact <=120 cm boxes suited to Budapest brick and panel apartment lifts.",
  },
  {
    code: "NO",
    name: "Norway",
    region: "Northern Europe & UK",
    expressDays: "1–2 weeks direct",
    carrier: "DHL Express / PostNord / Bring",
    majorCities: ["Oslo", "Bergen", "Trondheim", "Stavanger"],
    housingNote:
      "Full HS 9506.91 customs invoice included for Norwegian Toll clearance; pairs seamlessly with Scandinavian ribbevegg (Swedish wall bars) via Mounting Hooks (€17).",
  },
  {
    code: "DK",
    name: "Denmark",
    region: "Northern Europe & UK",
    expressDays: "1–2 weeks direct (0% EU duty)",
    carrier: "DPD / DHL / PostNord Denmark",
    majorCities: ["Copenhagen", "Aarhus", "Odense", "Aalborg"],
    housingNote:
      "0% EU customs duty (HS 9506.91) with zero extra shipping fee; low-profile 6 cm wall fold fits compact Copenhagen apartments or freestanding Ladder Stand setups.",
  },
  {
    code: "IL",
    name: "Israel",
    region: "Mediterranean & Israel",
    expressDays: "9–14 business days (Air Courier)",
    carrier: "DHL Express / EMS Air Courier",
    majorCities: ["Tel Aviv", "Jerusalem", "Haifa", "Herzliya", "Netanya"],
    housingNote:
      "Ships in compact <=120 cm parcel boxes via Ben Gurion Air Hub (TLV) with itemized commercial invoice under HS 9506.91.0030. Includes heavy-duty masonry anchors for reinforced concrete & mamad safe-room walls, or choose the zero-drill 4-Piece Ladder Stand (€100) for rental apartments.",
  },
];

export const EU_COUNTRIES: EuCountryShippingData[] = RAW_EU_COUNTRIES.map((c) => ({
  ...c,
  slug: c.name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, ""),
}));

export function getEuCountryBySlug(
  slug: string
): EuCountryShippingData | undefined {
  return EU_COUNTRIES.find((c) => c.slug === slug);
}

export function getAllEuCountrySlugs(): string[] {
  return EU_COUNTRIES.map((c) => c.slug);
}
