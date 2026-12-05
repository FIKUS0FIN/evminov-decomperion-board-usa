import {
  getRegionalEdgeAccessories,
  getRegionalEdgeConfig,
  getRegionalEdgeProducts,
  queryEvminovKnowledge,
  SUPPORTED_EDGE_LOCALES,
} from "./ask";

const SERVER_INFO = {
  name: "com.evminovusa/mcp-server",
  title: "Evminov Spine Systems MCP Server",
  version: "2.1.0",
};

const TOOLS = [
  {
    name: "get_contact_and_shipping_info",
    description:
      "Get verified Evminov Spine Systems (USA, Canada, Europe, Ukraine & Worldwide) contact details, WhatsApp/Telegram/Viber support, patents, 1-year warranty, 60-day trial, HSA/FSA & Canadian Benefits notes, EU 1–2 week Direct dispatch (€0 / $0 extra, HS 9506.91 duty-free origin), UA 3–5 business day dispatch, and Worldwide +$65 USD (+$90 CAD / +€60 EUR) air courier timelines.",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "list_evminov_boards",
    description:
      "List the official Evminov decompression boards (3-Piece 230-245 cm, 2-Piece Full 230-245 cm, 2-Piece Spine Toothbrush & 1-Piece Solid 230-245 cm) with exact Standard 26 cm & Reinforced Wide 30 cm regional pricing (USD on US / CAD on Canada / EUR on Europe evminov.shop / UAH on Ukraine evminovsboard.kyiv.ua), finishes, and URLs.",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "list_official_accessories",
    description:
      "List all official Evminov factory accessories (4-Piece Demountable Ladder Stand max 123 cm, Mounting Hooks, 2-Bag & Single Carry Cases, and 2-Piece / Solid 26 cm & 30 cm Wall Protection Panels) with prices and compatibility.",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "calculate_traction_and_recommend_board",
    description:
      "Calculate axial spine traction physics (F = W * sin(theta) - 0.08 * W * cos(theta)), safe incline window, recommended folding Evminov board & width (26 cm Standard vs 30 cm Reinforced Wide), and ~30% pre-tax HSA/FSA or Canadian benefits net estimate.",
    inputSchema: {
      type: "object",
      properties: {
        weightLbs: { type: "number", description: "Body weight in pounds (65-350)" },
        weightKg: { type: "number", description: "Optional body weight in kg (30-160); overrides weightLbs if supplied" },
        heightInches: { type: "number", description: "Height in inches (48-84)" },
        angleDegrees: { type: "number", description: "Desired incline angle in degrees (8-35)" },
        goal: {
          type: "string",
          enum: ["hernia", "sciatica", "athlete", "pediatric", "posture"],
        },
        needsCompact2Piece: {
          type: "boolean",
          description: "True if user wants the compact 2-piece Spine Toothbrush model for closet storage",
        },
        needsPortability: {
          type: "boolean",
          description: "Legacy alias for full 3-piece demountable travel/trunk board",
        },
        lang: {
          type: "string",
          enum: ["en", "es", "fr", "de", "pl", "nl", "uk", "ru"],
        },
      },
      required: ["heightInches"],
    },
  },
  {
    name: "compare_evminov_vs_inversion_table",
    description:
      "Return structured biomechanical and safety differences between the Evminov head-up inclined board (8-35 deg) and 90-degree Teeter/inversion tables, plus links to Nubax, Saunders, Chirp, and Dead Hang comparisons.",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "search_spine_guides",
    description:
      "Query the 8-language Evminov Spine Systems knowledge base for product sizing, EU/Worldwide shipping, B2B clinic/studio wholesale tiers, wall mounting, HSA/FSA LMN, piriformis vs sciatica, nerve flossing & sleep, spondylolisthesis/facet safety, dead hang vs Evminov, or athlete recovery.",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string" },
        lang: { type: "string", enum: ["en", "es", "fr", "de", "pl", "nl", "uk", "ru"] },
      },
      required: ["query"],
    },
  },
  {
    name: "create_evminov_checkout_session",
    description:
      "Create a structured ACP checkout quote and pre-filled 1-click order session URL for a 2-Piece or 3-Piece Evminov Spine Decompression Board (Standard 26 cm or Reinforced Wide 30 cm, Light or Dark finish, Direct or Express) plus optional official accessories in USD (US), CAD (Canada), or EUR (Europe).",
    inputSchema: {
      type: "object",
      properties: {
        productSlug: {
          type: "string",
          enum: ["1-piece-solid-board", "2-piece-full-board", "3-piece-travel-board", "2-piece-folding-board"],
          description: "Evminov board model (all 4 models in Europe EUR & Ukraine UAH — note 1-piece-solid-board in EU is private carrier only with flat-pack option; 3-piece & 2-piece globally)",
        },
        width: {
          type: "string",
          enum: ["standard", "wide"],
          description: "standard = 26 cm (up to 100 kg / 220 lbs); wide = 30 cm (>100 kg / up to 330 lbs)",
        },
        finish: {
          type: "string",
          enum: ["light", "dark"],
          description: "Wood finish: light (Light Natural Pine) or dark (Dark Walnut Pine)",
        },
        shipping: {
          type: "string",
          enum: ["direct", "express"],
          description: "direct (3–5 business days UA / 1–2 weeks EU / ~2 weeks US & CA) or express (local North America hub)",
        },
        accessoryIds: {
          type: "array",
          items: { type: "string" },
          description: "Optional official accessory slugs: ladder-stand-4pc, mounting-hooks, carry-case-2bag-3pc, carry-case-1bag-2pc, carry-case-ladder-stand, wall-panel-standard-2pc, wall-panel-wide-2pc, rubber-tips-legs, wall-panel-solid-standard, wall-panel-solid-wide",
        },
        lang: {
          type: "string",
          enum: ["en", "es", "fr", "de", "pl", "nl", "uk", "ru"],
        },
      },
    },
  },
];

function executeTool(name: string, args: Record<string, unknown> = {}, requestOrigin?: string) {
  const cfg = getRegionalEdgeConfig(requestOrigin);
  const products = getRegionalEdgeProducts(cfg.origin);
  const accessories = getRegionalEdgeAccessories(cfg.origin);

  switch (name) {
    case "get_contact_and_shipping_info":
      return {
        brand: cfg.brand,
        region: cfg.region,
        currency: cfg.currency,
        website: `${cfg.origin}/`,
        languages: SUPPORTED_EDGE_LOCALES,
        whatsapp: cfg.whatsapp,
        phone: cfg.phone,
        email: cfg.email,
        ordersEmail: cfg.ordersEmail,
        hubAddress: cfg.hub,
        b2bClinicsUrl: `${cfg.origin}/clinics/`,
        b2bVolumeTiers: "1 station: Standard Direct | 2-3 stations: 5% off | 4-6 stations: 10% off | 7+ stations: 15% off",
        patents: "US 6,869,387 B2 | EP 1 038 512 B1 | WO 1999/043288 | UA 27976 & 28849A",
        shipping: {
          internationalCourier:
            "Approximately 2 weeks via tracked international parcel carriers across all 50 US states and all Canadian provinces (demountable 2-piece & 3-piece panels <=120 cm)",
          europeDirect:
            "1–2 weeks Direct from Ukraine workshop across EU (27), UK, Switzerland & Norway via Nova Post Europe, DHL & DPD at Direct base price (€0 / $0 extra shipping; 0% EU customs duty on HS 9506.91 under EU–Ukraine FTA)",
          ukraineDelivery:
            "3–5 business days across Ukraine (flagship 1-Piece Solid board from 9 550 ₴ + folding options) via Nova Poshta or Kyiv/Odesa pickup",
          worldwideAirCourier:
            "10–18 business days Worldwide (Australia, New Zealand, UAE, Israel, Asia, LATAM) at Direct base price + flat $65 USD ($90 CAD) air freight surcharge",
          upcomingLocalExpress:
            "Local Express warehouse & Stripe/Klarna online card checkout launching in the New Year; zero-risk reservation + WhatsApp/email operator confirmation active now",
        },
        policies: {
          homeTrialDays: 60,
          frameWarrantyYears: 1,
          classification: "General Wellness & Spine Conditioning Equipment (HTS 9506.91.0030)",
          benefitsNote: cfg.benefitsNote,
        },
      };

    case "list_evminov_boards":
      return {
        region: cfg.region,
        currency: cfg.currency,
        items: products,
        accessoriesCount: accessories.length,
        note: "All models come in Standard 26 cm (up to 100 kg / 220 lbs) or Reinforced Wide 30 cm (>100 kg / up to 330 lbs), in Light (Light Natural Pine) or Dark (Dark Walnut Pine), with free Glisson Cervical Loop & 1-Year Warranty. On Europe (evminov.shop), 1-piece solid boards (€195/€205) ship strictly via private carrier (flat-pack disassembly available on request).",
      };

    case "list_official_accessories":
      return {
        region: cfg.region,
        currency: cfg.currency,
        items: accessories,
      };

    case "calculate_traction_and_recommend_board": {
      const weightFromKg = args.weightKg ? Number(args.weightKg) * 2.20462 : null;
      const weight = Math.max(40, Math.min(400, Number(weightFromKg || args.weightLbs || 175)));
      const height = Math.max(48, Math.min(84, Number(args.heightInches || 70)));
      const angle = Math.max(8, Math.min(35, Number(args.angleDegrees || 15)));
      const compact2Piece = Boolean(args.needsCompact2Piece);
      const rawLang = String(args.lang || (cfg.isUkraine ? "uk" : "en")).toLowerCase().slice(0, 2);
      const localePrefix = cfg.isUkraine
        ? rawLang === "ru"
          ? "/ru"
          : ""
        : rawLang !== "en" && (SUPPORTED_EDGE_LOCALES as readonly string[]).includes(rawLang)
        ? `/${rawLang}`
        : "";

      const rad = (angle * Math.PI) / 180;
      const netTractionLbs = Math.max(
        0,
        Math.round(weight * Math.sin(rad) - weight * Math.cos(rad) * 0.08)
      );

      const recommendedWidth: "standard" | "wide" =
        weight > 220 || height > 76 ? "wide" : "standard";
      const slug = compact2Piece
        ? "2-piece-folding-board"
        : cfg.isUkraine
        ? "1-piece-solid-board"
        : "3-piece-travel-board";
      const product = products.find((p) => p.slug === slug) || products[0];

      const directPrice =
        recommendedWidth === "wide" ? product.wideDirectPrice : product.directPrice;
      const expressPrice =
        recommendedWidth === "wide" ? product.wideExpressPrice : product.expressPrice;
      const estimatedBenefitsNet = Math.round(directPrice * 0.7);

      return {
        region: cfg.region,
        currency: cfg.currency,
        weightLbs: Math.round(weight),
        weightKg: Math.round(weight * 0.453592),
        heightInches: height,
        angleDegrees: angle,
        netTractionLbs,
        percentBodyweight: Math.round((netTractionLbs / weight) * 100),
        recommendedBoard: product.name,
        slug: product.slug,
        recommendedWidth,
        widthLabel:
          recommendedWidth === "wide"
            ? "Reinforced Wide 30 cm (up to 330 lbs / 150 kg, 6'9\")"
            : "Standard 26 cm (up to 220 lbs / 100 kg, 6'4\")",
        directPrice,
        expressPrice,
        estimatedBenefitsNet,
        directPriceUsd: directPrice,
        expressPriceUsd: expressPrice,
        estimatedHsaNetUsd: estimatedBenefitsNet,
        orderUrl: `${cfg.origin}${localePrefix}/order/?product=${product.slug}&width=${recommendedWidth}&angle=${angle}&step=1#order-form`,
      };
    }

    case "compare_evminov_vs_inversion_table":
      return {
        region: cfg.region,
        comparisonUrl: `${cfg.origin}/compare/evminov-vs-inversion-table/`,
        relatedComparisons: [
          `${cfg.origin}/compare/evminov-vs-teeter/`,
          `${cfg.origin}/compare/evminov-vs-nubax-saunders-traction/`,
          `${cfg.origin}/compare/evminov-vs-chirp-contour-posture-pump/`,
          `${cfg.origin}/compare/evminov-vs-pull-up-bar-dead-hang-and-mckenzie/`,
        ],
        summary:
          "Evminov uses supported 8-35 degree head-up inclined planes on resonant flexing wood; inversion tables hang users upside down at 60-90 degrees by their ankles.",
        keyAdvantages: [
          "Zero blood rush or intraocular eye pressure spike (head stays upright — safer for hypertension, glaucoma, vertigo, and seniors 55+)",
          "Zero ankle or knee clamping pain",
          "Active deep paraspinal micro-muscle conditioning during decompression rather than passive hanging",
          "Demountable 2-piece & 3-piece panels fold away cleanly instead of occupying 15+ sq ft of floor space",
          "Includes patented Glisson Cervical Loop free & 1-Year Manufacturer Warranty",
        ],
      };

    case "search_spine_guides":
      return queryEvminovKnowledge(
        String(args.query || "evminov board"),
        String(args.lang || "en"),
        cfg.origin
      );

    case "create_evminov_checkout_session": {
      const slug =
        args.productSlug === "1-piece-solid-board" ||
        args.productSlug === "2-piece-full-board" ||
        args.productSlug === "2-piece-folding-board" ||
        args.productSlug === "3-piece-travel-board"
          ? args.productSlug
          : cfg.isUkraine
          ? "1-piece-solid-board"
          : "3-piece-travel-board";
      const width: "standard" | "wide" = args.width === "wide" ? "wide" : "standard";
      const finish: "light" | "dark" = args.finish === "dark" ? "dark" : "light";
      const shipping: "direct" | "express" = args.shipping === "express" ? "express" : "direct";
      const rawLang = String(args.lang || (cfg.isUkraine ? "uk" : "en")).toLowerCase().slice(0, 2);
      const localePrefix = cfg.isUkraine
        ? rawLang === "ru"
          ? "/ru"
          : ""
        : rawLang !== "en" && (SUPPORTED_EDGE_LOCALES as readonly string[]).includes(rawLang)
        ? `/${rawLang}`
        : "";

      const board = products.find((p) => p.slug === slug) || products[0];
      const boardPrice =
        width === "wide"
          ? shipping === "express"
            ? board.wideExpressPrice
            : board.wideDirectPrice
          : shipping === "express"
          ? board.expressPrice
          : board.directPrice;

      const lineItems = [
        {
          id: board.slug,
          sku: width === "wide" ? `${board.sku}-30CM` : board.sku,
          name: `${board.name} (${width === "wide" ? "Reinforced Wide 30 cm" : "Standard 26 cm"} • ${finish === "dark" ? "Dark Walnut" : "Light Natural Pine"} • ${shipping === "express" ? "Express" : "Direct from Ukraine"})`,
          quantity: 1,
          unitPrice: boardPrice,
          currency: cfg.currency,
        },
      ];

      const rawAccIds = Array.isArray(args.accessoryIds) ? args.accessoryIds : [];
      const validAccIds: string[] = [];
      for (const rawId of rawAccIds) {
        const key = String(rawId || "").trim().toLowerCase();
        const foundAcc = accessories.find(
          (a) => a.id.toLowerCase() === key || a.sku.toLowerCase() === key
        );
        if (foundAcc && !validAccIds.includes(foundAcc.id)) {
          validAccIds.push(foundAcc.id);
          lineItems.push({
            id: foundAcc.id,
            sku: foundAcc.sku,
            name: foundAcc.name,
            quantity: 1,
            unitPrice: foundAcc.price,
            currency: cfg.currency,
          });
        }
      }

      const totalAmount = lineItems.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
      const estimatedBenefitsNet = Math.round(totalAmount * 0.7);
      const sessionId = `cs_evminov_${crypto.randomUUID().replace(/-/g, "").slice(0, 16)}`;
      const params = new URLSearchParams({
        product: board.slug,
        width,
        finish,
        shipping,
        step: "1",
        acp_session: sessionId,
      });
      if (validAccIds.length > 0) {
        params.set("accessories", validAccIds.join(","));
      }

      return {
        sessionId,
        region: cfg.region,
        currency: cfg.currency,
        lineItems,
        totalAmount,
        estimatedBenefitsNet,
        checkoutUrl: `${cfg.origin}${localePrefix}/order/?${params.toString()}#order-form`,
        acpEndpoint: `${cfg.origin}/api/acp/checkout_sessions`,
        submitOrderEndpoint: `${cfg.origin}/api/submit-order`,
        compliance: `General Wellness & Spine Conditioning Equipment (HTS 9506.91.0030). ${cfg.benefitsNote}`,
      };
    }

    default:
      return null;
  }
}

export const onRequestPost: PagesFunction = async ({ request }) => {
  try {
    const requestOrigin = new URL(request.url).origin;
    const req = (await request.json()) as {
      jsonrpc?: string;
      id?: string | number | null;
      method?: string;
      params?: Record<string, unknown>;
    };

    const id = req.id ?? null;

    if (req.method === "initialize") {
      return new Response(
        JSON.stringify({
          jsonrpc: "2.0",
          id,
          result: {
            protocolVersion: "2024-11-05",
            capabilities: { tools: {} },
            serverInfo: SERVER_INFO,
          },
        }),
        {
          status: 200,
          headers: {
            "Content-Type": "application/json; charset=utf-8",
            "Access-Control-Allow-Origin": "*",
          },
        }
      );
    }

    if (req.method === "tools/list") {
      return new Response(
        JSON.stringify({ jsonrpc: "2.0", id, result: { tools: TOOLS } }),
        {
          status: 200,
          headers: {
            "Content-Type": "application/json; charset=utf-8",
            "Access-Control-Allow-Origin": "*",
          },
        }
      );
    }

    if (req.method === "tools/call") {
      const toolName = String(req.params?.name || "");
      const toolArgs = (req.params?.arguments as Record<string, unknown>) || {};
      const payload = executeTool(toolName, toolArgs, requestOrigin);
      if (!payload) {
        return new Response(
          JSON.stringify({
            jsonrpc: "2.0",
            id,
            error: { code: -32601, message: `Unknown tool: ${toolName}` },
          }),
          { status: 404, headers: { "Content-Type": "application/json; charset=utf-8" } }
        );
      }
      return new Response(
        JSON.stringify({
          jsonrpc: "2.0",
          id,
          result: {
            content: [{ type: "text", text: JSON.stringify(payload, null, 2) }],
          },
        }),
        {
          status: 200,
          headers: {
            "Content-Type": "application/json; charset=utf-8",
            "Access-Control-Allow-Origin": "*",
          },
        }
      );
    }

    return new Response(
      JSON.stringify({
        jsonrpc: "2.0",
        id,
        error: { code: -32601, message: `Unsupported MCP method: ${req.method}` },
      }),
      { status: 400, headers: { "Content-Type": "application/json; charset=utf-8" } }
    );
  } catch {
    return new Response(
      JSON.stringify({
        jsonrpc: "2.0",
        id: null,
        error: { code: -32700, message: "Parse error" },
      }),
      { status: 400, headers: { "Content-Type": "application/json; charset=utf-8" } }
    );
  }
};

export const onRequestOptions: PagesFunction = async () =>
  new Response(null, {
    status: 204,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    },
  });
