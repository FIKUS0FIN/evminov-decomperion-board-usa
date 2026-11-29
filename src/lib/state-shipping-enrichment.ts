import { UsStateShippingData } from "@/data/us-states";
import { CaProvinceShippingData } from "@/data/ca-provinces";
import { VERIFIED_REVIEWS, VerifiedReviewItem } from "@/data/reviews";

export interface StateRegionalIntelligence {
  corridorTitle: string;
  corridorSummary: string;
  taxAndBenefitsTitle: string;
  taxRateLabel: string;
  taxAndBenefitsSummary: string;
  architectureTitle: string;
  architectureSummary: string;
  climateTimberNote: string;
  recommendedReviewIds: [string, string];
  relevantProtocolLinks: Array<{ href: string; label: string; tag: string }>;
}

const US_BASE_SALES_TAX_PCT: Record<string, string> = {
  AL: "4.0%",
  AK: "0% (Statewide — local boroughs may vary)",
  AZ: "5.6%",
  AR: "6.5%",
  CA: "7.25% (Base California rate)",
  CO: "2.9%",
  CT: "6.35%",
  DE: "0% (Tax-Free State)",
  FL: "6.0%",
  GA: "4.0%",
  HI: "4.0% (GET)",
  ID: "6.0%",
  IL: "6.25%",
  IN: "7.0%",
  IA: "6.0%",
  KS: "6.5%",
  KY: "6.0%",
  LA: "4.45%",
  ME: "5.5%",
  MD: "6.0%",
  MA: "6.25%",
  MI: "6.0%",
  MN: "6.875%",
  MS: "7.0%",
  MO: "4.225%",
  MT: "0% (Tax-Free State)",
  NE: "5.5%",
  NV: "6.85%",
  NH: "0% (Tax-Free State)",
  NJ: "6.625%",
  NM: "4.875% (GRT)",
  NY: "4.0%",
  NC: "4.75%",
  ND: "5.0%",
  OH: "5.75%",
  OK: "4.5%",
  OR: "0% (Tax-Free State)",
  PA: "6.0%",
  RI: "7.0%",
  SC: "6.0%",
  SD: "4.2%",
  TN: "7.0%",
  TX: "6.25%",
  UT: "4.85%",
  VT: "6.0%",
  VA: "4.3%",
  WA: "6.5%",
  WV: "6.0%",
  WI: "5.0%",
  WY: "4.0%",
};

const CA_PROVINCIAL_TAX: Record<string, { label: string; detail: string; customsHub: string }> = {
  ON: {
    label: "13% HST (Ontario)",
    detail:
      "Ontario residents frequently submit itemized Evminov CAD receipts (HS 9506.91.0030) to employer Extended Health plans (Sun Life, Manulife, Canada Life, Green Shield) or claim eligible out-of-pocket amounts on CRA Line 33099 with a physician note.",
    customsHub: "Toronto Pearson (YYZ) / Mississauga Gateway",
  },
  QC: {
    label: "5% GST + 9.975% QST (Quebec)",
    detail:
      "Quebec buyers receive bilingual English/French itemized receipts suitable for Desjardins, Beneva, Sun Life, or CRA/Revenu Québec medical expense reviews alongside a clinician recommendation.",
    customsHub: "Montréal-Trudeau (YUL) / Ville Saint-Laurent Hub",
  },
  BC: {
    label: "5% GST + 7% PST (British Columbia)",
    detail:
      "British Columbia households use itemized CAD wellness invoices for Pacific Blue Cross, Manulife HSA accounts, or federal CRA Line 33099 claims when paired with a medical practitioner prescription.",
    customsHub: "Vancouver (YVR) / Richmond Air & Ground Gateway",
  },
  AB: {
    label: "5% GST Only (0% PST in Alberta)",
    detail:
      "Alberta enjoys 0% provincial retail sales tax (5% federal GST only), and Calgary/Edmonton buyers can apply corporate HSA or Alberta Blue Cross Health Spending Accounts with a supporting provider letter.",
    customsHub: "Calgary (YYC) & Edmonton Regional Hub",
  },
  MB: {
    label: "5% GST + 7% RST (Manitoba)",
    detail:
      "Manitoba buyers avoid winter clinic trips with itemized CAD paperwork prepared for Manitoba Blue Cross, Canada Life, or CRA Line 33099 medical expense documentation.",
    customsHub: "Winnipeg Richardson (YWG) Central Gateway",
  },
  SK: {
    label: "5% GST + 6% PST (Saskatchewan)",
    detail:
      "Saskatchewan residents receive full commercial invoices classified under HS 9506.91.0030 for Saskatchewan Blue Cross, group HSA plans, or CRA Line 33099 tax filings.",
    customsHub: "Saskatoon / Regina Prairie Distribution",
  },
  NS: {
    label: "15% HST (Nova Scotia)",
    detail:
      "Nova Scotia orders ship with transparent CAD pricing, customs classification HS 9506.91.0030, and itemized receipts formatted for Medavie Blue Cross or group HSA review.",
    customsHub: "Halifax Stanfield (YHZ) Atlantic Gateway",
  },
  NB: {
    label: "15% HST (New Brunswick)",
    detail:
      "New Brunswick buyers receive bilingual EN/FR documentation and itemized CAD receipts usable for Medavie Blue Cross or CRA Line 33099 evaluation.",
    customsHub: "Moncton / Halifax Atlantic Corridor",
  },
  NL: {
    label: "15% HST (Newfoundland and Labrador)",
    detail:
      "St. John's and island destinations receive reinforced parcel shipping with full tracking and itemized CAD invoices ready for employer Extended Health plans.",
    customsHub: "St. John's (YYT) / Halifax Atlantic Air",
  },
  PE: {
    label: "15% HST (Prince Edward Island)",
    detail:
      "PEI deliveries arrive via tracked Canada Post Expedited / UPS Canada service with an itemized CAD receipt for group health or CRA Line 33099 claims.",
    customsHub: "Charlottetown / Moncton Regional Link",
  },
  YT: {
    label: "5% GST Only (0% Territorial Sales Tax)",
    detail:
      "Yukon buyers benefit from zero territorial sales tax (5% GST only) and compact <=120 cm parcel packaging optimized for Yukon air/ground routing.",
    customsHub: "Whitehorse (YXY) Northern Air Parcel",
  },
  NT: {
    label: "5% GST Only (0% Territorial Sales Tax)",
    detail:
      "Northwest Territories shipments use sub-120 cm multi-piece packaging to avoid oversized freight fees and include itemized CAD documentation for benefits review.",
    customsHub: "Yellowknife (YZF) Expedited Air Hub",
  },
  NU: {
    label: "5% GST Only (0% Territorial Sales Tax)",
    detail:
      "Nunavut buyers enjoy 0% territorial sales tax and compact <=120 cm travel-ready board sections built for northern air parcel delivery.",
    customsHub: "Iqaluit (YFB) Canada Post Air Parcel",
  },
};

const TECH_HUB_STATES = new Set(["CA", "WA", "NY", "MA", "TX", "NC", "VA", "MD", "IL", "CO", "ON", "BC", "QC"]);
const FREIGHT_CORRIDOR_STATES = new Set(["IL", "OH", "IN", "PA", "TX", "GA", "TN", "MO", "NE", "KS", "IA", "WI", "AB", "MB", "SK"]);
const WARM_OR_COASTAL_STATES = new Set(["FL", "LA", "SC", "HI", "AZ", "NV", "NS", "NB", "NL", "PE"]);

function getUsCorridorText(state: UsStateShippingData): string {
  switch (state.region) {
    case "West Coast":
      return `Dispatched along the I-5 / I-15 Pacific Corridor linked to our Glendale, CA fulfillment hub (4525 San Fernando Rd, Unit H). Precision-coupled <=120 cm demountable sections travel via standard insured ${state.carrier} parcel service to ${state.majorCities.slice(0, 3).join(", ")}, eliminating the \$250+ oversized LTL pallet surcharges common with rigid 8-foot boards.`;
    case "Mountain West":
      return `Routed eastward across the I-15 / I-10 / I-40 Western Corridor toward ${state.majorCities.slice(0, 3).join(", ")}. Because both the 2-Piece Spine Toothbrush and 3-Piece Folding board split into <=120 cm sections, ${state.carrier} handles doorstep residential delivery without commercial liftgate fees.`;
    case "Midwest":
      return `Serves the Great Lakes & Central Freight Network (${state.majorCities.slice(0, 3).join(", ")}) via ${state.carrier}. Currently dispatches direct in ~2 weeks with full tracking and insurance, with 2–3 day Glendale regional ground service expanding in the New Year.`;
    case "South":
      return `Travels the I-10 / I-20 / I-40 Southern Corridor into ${state.majorCities.slice(0, 3).join(", ")} via ${state.carrier}. Compact multi-piece crating protects the Carpathian pine or alder core against hub transfers while qualifying for standard residential parcel drop-off.`;
    case "Northeast":
      return `Air-ground East Coast linehaul into ${state.majorCities.slice(0, 3).join(", ")} via ${state.carrier}. The sub-120 cm box fits walk-up lobbies, elevators, and brownstone hallways cleanly—no freight truck appointment required.`;
    case "Non-Contiguous":
      return `Specialized non-contiguous parcel routing via ${state.carrier} to ${state.majorCities.slice(0, 3).join(", ")}. Because all panels are capped at 120 cm, boards qualify for tracked air parcel transport instead of costly ocean/air pallet freight.`;
  }
}

function getUsTaxText(state: UsStateShippingData): { label: string; summary: string } {
  const rate = US_BASE_SALES_TAX_PCT[state.code] || "Varies locally";
  const taxFreeStates = new Set(["DE", "MT", "NH", "OR"]);
  if (taxFreeStates.has(state.code)) {
    return {
      label: rate,
      summary: `${state.name} buyers enjoy 0% state sales tax on top of federal HSA/FSA pre-tax eligibility under IRS Publication 502 (~25%–35% effective federal + FICA tax savings when accompanied by a healthcare provider Letter of Medical Necessity and plan approval). Itemized HTS 9506.91.0030 invoice included free.`,
    };
  }
  if (state.code === "CA" || state.code === "NJ") {
    return {
      label: rate,
      summary: `${state.name} uses a base ${rate} rate. Note: while ${state.code} does not conform to federal HSA tax exemptions at the state income-tax level, federal income + payroll FICA pre-tax HSA/FSA savings (~22%–30% under IRS Pub 502 with a clinician LMN) still apply on qualifying wellness purchases.`,
    };
  }
  return {
    label: rate,
    summary: `${state.name} base state rate is ${rate} (local county/city add-ons may vary). Qualifying ${state.name} buyers routinely combine itemized Evminov receipts (HTS 9506.91.0030) with a healthcare provider Letter of Medical Necessity (LMN) for ~25%–35% pre-tax HSA/FSA reimbursement savings subject to plan approval.`,
  };
}

function getArchitectureAndClimate(
  state: UsStateShippingData | CaProvinceShippingData,
  isCanada: boolean
): { arch: string; climate: string } {
  if (isCanada) {
    if (state.code === "ON" || state.code === "QC" || state.code === "BC") {
      return {
        arch: `${state.housingNote} High-rise condos in ${state.majorCities[0]} often use metal steel-stud partitions rather than 16" wood studs—if your interior wall uses steel framing, pair your board with the freestanding 4-Piece Demountable Ladder Stand (max 123 cm, 350 lb rating) for zero drywall stress.`,
        climate:
          state.code === "BC"
            ? "Pacific coastal moisture note: our sealed multi-layer water-based lacquer guards Carpathian pine and amber alder against damp coastal winters—wipe dry if stored near an uninsulated exterior wall."
            : "Four-season humidity guidance: in winter forced-air heated homes or summer humidity, store sections indoors away from direct baseboard heaters to keep the laminated rail core dead straight.",
      };
    }
    return {
      arch: `${state.housingNote} Standard Canadian wood-frame homes built on 16-inch stud centers install in ~15 minutes using the included bracket and lag bolts, while finished basements or rental suites can use the no-drill 4-Piece Ladder Stand.`,
      climate:
        state.region === "Atlantic Canada"
          ? "Atlantic maritime climate protection: triple-coated natural lacquer seals the wood pores against coastal salt air while keeping surface friction low (mu = 0.08)."
          : "Dry northern winter care: multi-ply glued Carpathian timber is kiln-dried to resist indoor heating dryness without warping or squeaking.",
    };
  }

  const usState = state as UsStateShippingData;
  if (usState.code === "FL" || usState.code === "LA" || usState.code === "HI" || usState.code === "SC") {
    return {
      arch: `${usState.housingNote} In coastal CBS concrete-block or poured-masonry homes common across ${usState.majorCities[0]}, use concrete sleeve anchors into solid block or select the drill-free 4-Piece Demountable Ladder Stand for HOA-restricted condos.`,
      climate:
        "Subtropical & coastal humidity care: finished with sealed multi-coat timber lacquer (Dark Walnut Pine or Natural Warm Amber Alder) to resist humid coastal air while preserving the smooth sliding carriage glide.",
    };
  }
  if (usState.region === "Northeast" || usState.code === "IL") {
    return {
      arch: `${usState.housingNote} Historic brownstones, brick rowhouses, and pre-war plaster apartments in ${usState.majorCities[0]} often have brick party walls or metal-stud renovations—choose masonry anchors for solid brick or the 3.5 sq ft Free-Standing Ladder Stand to protect landlord deposits.`,
      climate:
        "Seasonal radiator & winter dryness care: multi-layer kiln-dried timber stays warp-resistant near dry apartment radiators; folded sections store cleanly inside standard closets.",
    };
  }
  if (usState.region === "Mountain West" || usState.code === "AZ" || usState.code === "NV") {
    return {
      arch: `${usState.housingNote} Stucco-over-wood 16-inch framing across ${usState.majorCities.slice(0, 2).join(" & ")} accepts the included steel wall bracket cleanly once interior drywall studs are verified with an electronic stud finder.`,
      climate:
        "Arid & high-altitude wood care: kiln-stabilized Carpathian pine and select Ukrainian alder retain structural bounce and smooth mu = 0.08 slide properties even in low indoor humidity.",
    };
  }
  return {
    arch: `${usState.housingNote} Most single-family residences in ${usState.majorCities[0]} and surrounding ${usState.name} suburbs use standard 16-inch on-center wood studs—locate stud center at 78\"–86\" height or add the freestanding 4-Piece Stand for basement/home-gym setups.`,
    climate:
      "Multi-ply acoustic-flex Carpathian timber resists indoor seasonal temperature swings and folds flat (2.4\" thick or <=120 cm sectional storage) between daily 10-minute sessions.",
  };
}

function getRelevantProtocolsAndReviews(
  state: UsStateShippingData | CaProvinceShippingData
): {
  reviewIds: [string, string];
  links: Array<{ href: string; label: string; tag: string }>;
} {
  if (TECH_HUB_STATES.has(state.code)) {
    return {
      reviewIds: ["gmap-prymorskyi-irina-posture", "gmap-tairova-karina-l"],
      links: [
        {
          href: "/conditions/software-engineers-it-neck-back-protocol/",
          label: "Desk & Tech Neck 8-Min Spine Reset",
          tag: "Remote & Office",
        },
        {
          href: "/guides/neck-hump-dowagers-hump-and-forward-head-posture-guide/",
          label: "Glisson Loop Cervical & C7–T1 Guide",
          tag: "Upper Back",
        },
        {
          href: "/compare/evminov-vs-teeter/",
          label: "Evminov vs. Inversion Tables (Zero Head Rush)",
          tag: "Comparison",
        },
      ],
    };
  }
  if (FREIGHT_CORRIDOR_STATES.has(state.code)) {
    return {
      reviewIds: ["gmap-cheremushky-olya-savchenko", "gmap-cheremushky-daryna-navrotska"],
      links: [
        {
          href: "/conditions/cdl-truck-drivers-spine-decompression/",
          label: "CDL Truckers & Long-Drive Lumbar Recovery",
          tag: "Occupational",
        },
        {
          href: "/guides/l4-l5-vs-l5-s1-herniated-disc-symptoms-and-decompression-guide/",
          label: "L4–L5 vs. L5–S1 Disc Comfort Guide",
          tag: "Lumbar",
        },
        {
          href: "/conditions/veterans-first-responders-tactical-spine/",
          label: "Heavy-Duty 330 lb Tactical & Lifter Setup",
          tag: "30 cm Wide",
        },
      ],
    };
  }
  if (WARM_OR_COASTAL_STATES.has(state.code)) {
    return {
      reviewIds: ["gmap-prymorskyi-maryna-podrugina", "gmap-kotovskoho-tatiana-vasylchenko"],
      links: [
        {
          href: "/guides/inversion-table-alternative-high-blood-pressure-seniors/",
          label: "Head-Up Safe Decompression for 55+ & BP Concerns",
          tag: "Head-Up Safe",
        },
        {
          href: "/guides/si-joint-pain-vs-sciatica-self-check-and-unloading/",
          label: "SI Joint vs. Sciatica Unloading Guide",
          tag: "Mobility",
        },
        {
          href: "/compare/evminov-vs-wall-pilates-reformer-and-back-wheels/",
          label: "Evminov vs. Reformers & Back Wheels",
          tag: "Comparison",
        },
      ],
    };
  }
  return {
    reviewIds: ["gmap-tairova-viktoriia-pieganova", "gmap-kotovskoho-oleksandr-boiko"],
    links: [
      {
        href: "/guides/hsa-fsa-spinal-decompression-lmn-guide/",
        label: "HSA / FSA & LMN Reimbursement Checklist",
        tag: "Pre-Tax Guide",
      },
      {
        href: "/guides/buy-evminov-board-usa-canada-shipping-guide/",
        label: "<=120 cm Folding Board Shipping & Assembly",
        tag: "Logistics",
      },
      {
        href: "/compare/evminov-vs-inversion-table/",
        label: "Why Inclined Support Beats 90° Inversion",
        tag: "Comparison",
      },
    ],
  };
}

export function getStateRegionalIntelligence(
  state: UsStateShippingData | CaProvinceShippingData,
  isCanada: boolean
): StateRegionalIntelligence {
  const { arch, climate } = getArchitectureAndClimate(state, isCanada);
  const { reviewIds, links } = getRelevantProtocolsAndReviews(state);

  if (isCanada) {
    const caTax = CA_PROVINCIAL_TAX[state.code] || CA_PROVINCIAL_TAX.ON;
    return {
      corridorTitle: `${state.name} Customs & Courier Routing (${caTax.customsHub})`,
      corridorSummary: `Orders bound for ${state.majorCities.slice(0, 3).join(", ")} enter Canada through the ${caTax.customsHub} under HS 9506.91.0030 (Sports & Fitness Conditioning Equipment). Keeping every demountable board section <=120 cm enables standard ${state.carrier} residential delivery instead of costly freight trucking.`,
      taxAndBenefitsTitle: `${state.name} Tax Rate & Extended Health / CRA Line 33099`,
      taxRateLabel: caTax.label,
      taxAndBenefitsSummary: caTax.detail,
      architectureTitle: `${state.name} Home Framing, Condos & Climate Care`,
      architectureSummary: arch,
      climateTimberNote: climate,
      recommendedReviewIds: reviewIds,
      relevantProtocolLinks: links,
    };
  }

  const usState = state as UsStateShippingData;
  const usTax = getUsTaxText(usState);
  return {
    corridorTitle: `${usState.region} Freight Corridor to ${usState.name} (${usState.code})`,
    corridorSummary: getUsCorridorText(usState),
    taxAndBenefitsTitle: `${usState.name} Sales Tax & IRS Pub 502 HSA/FSA Context`,
    taxRateLabel: usTax.label,
    taxAndBenefitsSummary: usTax.summary,
    architectureTitle: `${usState.name} Wall Framing, Masonry & Timber Care`,
    architectureSummary: arch,
    climateTimberNote: climate,
    recommendedReviewIds: reviewIds,
    relevantProtocolLinks: links,
  };
}

export function getMatchedReviewsForState(
  reviewIds: [string, string]
): VerifiedReviewItem[] {
  return reviewIds
    .map((id) => VERIFIED_REVIEWS.find((r) => r.id === id))
    .filter((r): r is VerifiedReviewItem => Boolean(r));
}
