import type { UsStateShippingData } from "@/data/us-states";

export type GlobalShippingData = Omit<UsStateShippingData, "region"> & {
  region: "Global Air Courier";
  customsHub: string;
  localTaxNote: string;
  climateCare: string;
};

export const GLOBAL_TIER1_DESTINATIONS: GlobalShippingData[] = [
  {
    code: "AU",
    slug: "australia",
    name: "Australia",
    region: "Global Air Courier",
    expressDays: "10–18 business days (+$65 air courier)",
    carrier: "DHL Express / FedEx International / EMS Air",
    majorCities: ["Sydney", "Melbourne", "Brisbane", "Perth", "Adelaide"],
    customsHub: "Sydney / Melbourne International Gateway",
    localTaxNote:
      "Goods imported into Australia under AUD $1,000 generally qualify for simplified customs clearance under HS 9506.91.0030 (General Wellness & Spine Conditioning Equipment). Every order includes a detailed commercial invoice & airwaybill confirmation.",
    housingNote:
      "Includes both timber-frame bracket screws for Australian brick-veneer/gyprock homes and masonry anchors for double-brick or concrete apartments — or add the zero-drill 4-Piece Ladder Stand (+$275 USD).",
    climateCare:
      "Kiln-dried laminated Carpathian pine sealed in water-based lacquer handles coastal Sydney, Brisbane, and Perth humidity smoothly (mu = 0.08 carriage glide).",
  },
  {
    code: "NZ",
    slug: "new-zealand",
    name: "New Zealand",
    region: "Global Air Courier",
    expressDays: "10–18 business days (+$65 air courier)",
    carrier: "DHL Express / NZ Post International",
    majorCities: ["Auckland", "Wellington", "Christchurch", "Hamilton"],
    customsHub: "Auckland International Air Cargo Hub",
    localTaxNote:
      "Compact <=120 cm 2-piece and 3-piece folding panels clear New Zealand Customs cleanly under HS 9506.91.0030 without oversized air-pallet charges. Flat +$65 USD international air courier fee covers tracked door delivery.",
    housingNote:
      "Installs in ~15 minutes on standard New Zealand timber framing (GIB over studs) with included steel bracket, or stands drill-free in Auckland/Wellington rentals via the 4-Piece Ladder Stand.",
    climateCare:
      "Multi-layer lacquered Carpathian timber resists damp maritime winters and preserves low-friction carriage travel year-round.",
  },
  {
    code: "SG",
    slug: "singapore",
    name: "Singapore",
    region: "Global Air Courier",
    expressDays: "10–16 business days (+$65 air courier)",
    carrier: "DHL Express / FedEx Priority Air",
    majorCities: ["Central Region", "Orchard", "Tampines", "Jurong East"],
    customsHub: "Changi Airfreight Centre (SIN)",
    localTaxNote:
      "HS 9506.91.0030 commercial invoice included for Singapore Customs GST clearance. Compact <=120 cm sectional boxes carry easily in HDB flats and condominium lifts without freight elevator booking.",
    housingNote:
      "Concrete and brick masonry anchors fit HDB/condo solid walls cleanly; renters and condo owners who prefer zero drilling love the collapsible 4-Piece Ladder Stand (stores neatly when tucked away).",
    climateCare:
      "Tropical air-conditioned and humid climate ready: sealed multi-coat timber lacquer resists tropical moisture without warping.",
  },
  {
    code: "AE",
    slug: "united-arab-emirates",
    name: "United Arab Emirates",
    region: "Global Air Courier",
    expressDays: "10–16 business days (+$65 air courier)",
    carrier: "DHL Express / Aramex / FedEx International",
    majorCities: ["Dubai", "Abu Dhabi", "Sharjah"],
    customsHub: "Dubai (DXB) / Abu Dhabi Air Cargo",
    localTaxNote:
      "Ships in compact <=120 cm parcels with itemized USD commercial invoice (HS 9506.91.0030) for standard UAE customs clearance (+$65 USD flat air-courier dispatch).",
    housingNote:
      "Engineered for Dubai & Abu Dhabi villas and high-rise apartments: choose heavy-duty masonry wall anchors for concrete block or the zero-drill 4-Piece Demountable Ladder Stand for lease properties.",
    climateCare:
      "Kiln-stabilized laminated Carpathian pine tolerates continuous indoor AC cooling cleanly while keeping carriage friction ultra-smooth.",
  },
  {
    code: "IL",
    slug: "israel",
    name: "Israel",
    region: "Global Air Courier",
    expressDays: "10–16 business days (+$65 air courier)",
    carrier: "DHL Express / EMS Air Courier",
    majorCities: ["Tel Aviv", "Jerusalem", "Haifa", "Herzliya", "Netanya"],
    customsHub: "Ben Gurion International Air Hub (TLV)",
    localTaxNote:
      "Ships in <=120 cm parcel boxes at +$65 USD flat air freight with itemized commercial invoice under HS 9506.91.0030. Bilingual EN / RU / UK guidebooks & concierge support included.",
    housingNote:
      "Standard reinforced concrete, mamad safe-room masonry, or plaster-over-block Israeli walls mount securely with included heavy-duty steel anchors — or choose the 4-Piece No-Drill Stand for apartments.",
    climateCare:
      "Multi-coat lacquered Carpathian timber handles Mediterranean coastal humidity cleanly and folds flat (6 cm depth) against any wall.",
  },
];

export function getGlobalDestinationBySlug(
  slug: string
): GlobalShippingData | undefined {
  return GLOBAL_TIER1_DESTINATIONS.find((d) => d.slug === slug);
}
