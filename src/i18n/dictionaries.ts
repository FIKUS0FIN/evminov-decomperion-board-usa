import { Locale } from "@/i18n/types";
import { IS_CANADA, IS_EUROPE, IS_UKRAINE } from "@/lib/region-config";

export interface SiteDictionary {
  meta: {
    siteTitle: string;
    siteDescription: string;
    keywords: string[];
  };
  nav: {
    products: string;
    calculator: string;
    compare: string;
    conditions: string;
    guides: string;
    shipping: string;
    centers: string;
    orderNow: string;
    callUs: string;
    skipToContent: string;
    hsaToggleLabel: string;
    hsaToggleActive: string;
    hsaToggleHint: string;
  };
  hero: {
    badge: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    trustItems: string[];
    startingFrom: string;
    klarnaNote: string;
    hsaSavedNote: string;
  };
  sections: {
    calculatorTitle: string;
    calculatorSubtitle: string;
    catalogTitle: string;
    catalogSubtitle: string;
    compareTitle: string;
    compareSubtitle: string;
    conditionsTitle: string;
    conditionsSubtitle: string;
    videosTitle: string;
    videosSubtitle: string;
    galleryTitle: string;
    gallerySubtitle: string;
    patentsTitle: string;
    patentsSubtitle: string;
    shippingTitle: string;
    shippingSubtitle: string;
    guidesTitle: string;
    guidesSubtitle: string;
    faqTitle: string;
    faqSubtitle: string;
    finalCtaTitle: string;
    finalCtaSubtitle: string;
    finalCtaButton: string;
  };
  productUi: {
    directPriceLabel: string;
    usExpressLabel: string;
    hsaEstimatedLabel: string;
    klarnaLabel: string;
    viewDetails: string;
    orderModel: string;
    addStand: string;
    weightLimit: string;
    heightLimit: string;
    material: string;
    inclineRange: string;
    storageProfile: string;
    whatsIncluded: string;
    finishes: string;
    specsTitle: string;
    trialBadge: string;
  };
  calculatorUi: {
    goalLabel: string;
    weightLabel: string;
    heightLabel: string;
    angleLabel: string;
    portableLabel: string;
    netTraction: string;
    bodyweightPull: string;
    discUnloading: string;
    recommendedRange: string;
    recommendedBoard: string;
    dailyDuration: string;
    ctaOrderPrefilled: string;
    emailProtocolTitle: string;
    emailProtocolPlaceholder: string;
    emailProtocolButton: string;
    emailProtocolSuccess: string;
  };
  orderUi: {
    pageTitle: string;
    pageSubtitle: string;
    step1: string;
    step2: string;
    step3: string;
    selectModel: string;
    selectFinish: string;
    selectShipping: string;
    shippingDirect: string;
    shippingDirectDesc: string;
    shippingExpress: string;
    shippingExpressDesc: string;
    addFreeStand: string;
    addFreeStandDesc: string;
    hsaCheckbox: string;
    nameLabel: string;
    emailLabel: string;
    phoneLabel: string;
    stateLabel: string;
    addressLabel: string;
    notesLabel: string;
    voiceDictate: string;
    voiceRecording: string;
    submitReservation: string;
    submitting: string;
    stripeNotice: string;
    successTitle: string;
    successBody: string;
    orderRef: string;
    summaryTitle: string;
    totalLabel: string;
    estimatedHsaLabel: string;
    nextStep: string;
    prevStep: string;
  };
  chatUi: {
    buttonLabel: string;
    title: string;
    subtitle: string;
    placeholder: string;
    welcome: string;
    photoHint: string;
    send: string;
    disclaimer: string;
  };
  consentUi: {
    title: string;
    body: string;
    acceptAll: string;
    necessaryOnly: string;
    customize: string;
    save: string;
    analyticsLabel: string;
    marketingLabel: string;
  };
  footer: {
    tagline: string;
    shopHeading: string;
    resourcesHeading: string;
    legalHeading: string;
    contactHeading: string;
    privacy: string;
    terms: string;
    shippingReturns: string;
    wellnessDisclaimer: string;
    welcomeQr: string;
    cookieSettings: string;
    wellnessNotice: string;
    rights: string;
  };
  mobileDock: {
    chat: string;
    calc: string;
    order: string;
    call: string;
  };
}

const en: SiteDictionary = {
  meta: {
    siteTitle: "Evminov USA | Home Spinal Decompression Board & Wooden Back Stretcher",
    siteDescription:
      "Spinal decompression at home without hanging upside down. Authentic Carpathian pine wooden back stretcher & inversion table alternative (8°–35°) with free Glisson Cervical Loop, US delivery & HSA/FSA LMN receipt.",
    keywords: [
      "evminov board usa",
      "spinal decompression at home",
      "wooden back stretcher",
      "inversion table alternative",
      "glisson cervical traction loop",
      "home spinal decompression device",
      "hsa fsa spine equipment",
    ],
  },
  nav: {
    products: "Boards",
    calculator: "Angle Calculator",
    compare: "Compare",
    conditions: "Spine Goals",
    guides: "Guides",
    shipping: "US Shipping",
    centers: "Heritage 1996",
    orderNow: "Order Board",
    callUs: "Call US Hub",
    skipToContent: "Skip to main content",
    hsaToggleLabel: "HSA/FSA ~30% Tax Savings",
    hsaToggleActive: "Showing Est. HSA/FSA Net Price (-30%)",
    hsaToggleHint: "Pre-tax estimate with provider LMN",
  },
  hero: {
    badge: "Patented Since 1996 • Ships to All 50 US States, Canada & EU",
    title: "Controlled Inclined Spine Decompression",
    titleHighlight: "Without Hanging Upside Down",
    subtitle:
      "Handcrafted resonant Carpathian pine boards engineered for gentle 8°–35° spinal unloading and deep paraspinal muscle conditioning in 10 minutes a day. Zero blood rush, zero ankle strain.",
    ctaPrimary: "Configure & Order Board",
    ctaSecondary: "Calculate Your Angle",
    trustItems: [
      "US Patent 6,869,387 B2 & EU Patent EP 1 038 512 B1",
      "Glisson Cervical Loop Included Free",
      "60-Day Home Trial & 1-Year Frame Warranty",
      "Itemized Receipt for HSA / FSA Pre-Tax Claims",
    ],
    startingFrom: "Starting from",
    klarnaNote: "4 interest-free bi-weekly payments from",
    hsaSavedNote: "Est. net after ~30% HSA/FSA tax savings",
  },
  sections: {
    calculatorTitle: "Interactive Biomechanical Angle & Board Sizing Calculator",
    calculatorSubtitle:
      "Enter your weight, height, and goal to calculate exact traction force (F = W × sin θ − friction), safe starting incline, and ideal Evminov board size.",
    catalogTitle: IS_CANADA
      ? "Evminov Folding Spine Boards & Accessories — Canada (CAD)"
      : "Evminov Folding Spine Boards & Official Accessories (USD)",
    catalogSubtitle: IS_CANADA
      ? "Compare demountable 3-piece (230–245 cm) and 2-piece (\"Spine Toothbrush\") Evminov boards in 26 cm Standard or 30 cm Wide, plus 6 factory accessories with Canadian Extended Health / HSA receipts."
      : "Compare demountable 3-piece (230–245 cm) and 2-piece (\"Spine Toothbrush\") Evminov boards in 26 cm Standard or 30 cm Wide, plus 6 factory accessories with free Glisson loop, 16\" stud kit & HSA/FSA documentation.",
    compareTitle: "Evminov Board vs. Inversion Tables, Back Stretchers & Clinics",
    compareSubtitle:
      "See why spine specialists and strength athletes choose supported low-angle traction (8°–35°) over hanging upside down at 90°.",
    conditionsTitle: "Targeted Spine Wellness Programs by Goal",
    conditionsSubtitle:
      "Explore tailored low-angle decompression routines for lower back stiffness, sciatica comfort, athletic recovery, desk posture, and youth alignment.",
    videosTitle: "Authentic Evminov Method & 16\" Wall Mounting Videos",
    videosSubtitle:
      "Watch real demonstrations from the Evminov USA channel (@evminoviusa). Videos load on click for instant page speed.",
    galleryTitle: "20 Authentic Evminov Exercise Protocols",
    gallerySubtitle:
      "Low-amplitude kinetic movements performed while the spine is supported and unloaded along the flexing wooden deck.",
    patentsTitle: "30 Years of Heritage & International Patents (Since 1996)",
    patentsSubtitle:
      "Protected across the United States, European Union, WIPO/PCT, and Ukraine — engineered by Vyacheslav Evminov for lifelong daily spine hygiene.",
    shippingTitle: "Direct Insured Shipping to All 50 US States & Worldwide",
    shippingSubtitle:
      "Dispatched from our Glendale, California operations hub (1–4 business days US express) or direct from our European workshop to the US, Canada, EU, and Ukraine.",
    guidesTitle: "Evidence-Informed Spine Education & Guides",
    guidesSubtitle:
      "Deep biomechanical breakdowns covering inversion table safety, disc hydration mechanics, lifter recovery, desk posture, and home installation.",
    faqTitle: "Frequently Asked Questions",
    faqSubtitle:
      "Clear answers on 16\" drywall wood-stud installation, renter stands, HSA/FSA itemized receipts, shipping timelines, and contraindications.",
    finalCtaTitle: "Ready for 10 Minutes of Daily Spine Relief at Home?",
    finalCtaSubtitle:
      "Configure your Evminov board with instant sizing, choose direct or California express dispatch, and receive an itemized HSA/FSA-ready receipt.",
    finalCtaButton: "Reserve Your Evminov Board",
  },
  productUi: {
    directPriceLabel: "Direct Workshop Delivery",
    usExpressLabel: "California Warehouse Express (1–4 Days)",
    hsaEstimatedLabel: "Est. HSA/FSA Net (-30%)",
    klarnaLabel: "4 bi-weekly payments of",
    viewDetails: "Full Specs & Gallery",
    orderModel: "Configure & Order",
    addStand: "Add No-Drill Renter Stand",
    weightLimit: "Weight Capacity",
    heightLimit: "User Height",
    material: "Timber",
    inclineRange: "Incline Range",
    storageProfile: "Storage Footprint",
    whatsIncluded: "Included in the Box",
    finishes: "Available Finishes",
    specsTitle: "Technical Specifications",
    trialBadge: "60-Day Home Trial • 1-Yr Frame Warranty",
  },
  calculatorUi: {
    goalLabel: "Primary Spine Goal",
    weightLabel: "Body Weight",
    heightLabel: "User Height",
    angleLabel: "Incline Angle",
    portableLabel: "Need compact folding / travel storage?",
    netTraction: "Net Axial Traction",
    bodyweightPull: "Bodyweight Ratio",
    discUnloading: "Axial Load Reduction",
    recommendedRange: "Recommended Angle Window",
    recommendedBoard: "Best-Fit Evminov Model",
    dailyDuration: "Suggested Daily Session",
    ctaOrderPrefilled: "Order This Exact Setup",
    emailProtocolTitle: "Email My Custom Angle Plan + 16\" Stud Mounting Checklist",
    emailProtocolPlaceholder: "you@example.com",
    emailProtocolButton: "Send Free Plan",
    emailProtocolSuccess: "Sent! Check your inbox for your personalized Evminov protocol.",
  },
  orderUi: {
    pageTitle: "Configure & Reserve Your Evminov Board",
    pageSubtitle:
      "Zero upfront risk. Reserve your board directly with our Glendale, California team — we confirm stock, exact UPS/FedEx shipping, and send your secure payment invoice or HSA/FSA documentation.",
    step1: "1. Choose Board",
    step2: "2. Shipping & Extras",
    step3: "3. Delivery Details",
    selectModel: "Select Board Model",
    selectFinish: "Select Wood Finish",
    selectShipping: "Fulfillment Speed",
    shippingDirect: "Direct Workshop Shipping (10–16 business days)",
    shippingDirectDesc: "Best value — shipped direct from our master woodworking workshop.",
    shippingExpress: "Glendale, CA US Warehouse Express (1–4 business days)",
    shippingExpressDesc: "Fast insured UPS/FedEx dispatch from California to all 50 US states.",
    addFreeStand: IS_CANADA
      ? "Add Demountable Free-Standing Ladder Stand (+$395 CAD)"
      : "Add Demountable Free-Standing Ladder Stand (+$275)",
    addFreeStandDesc: "Zero wall drilling required — ideal for apartments and rentals.",
    hsaCheckbox: "Include itemized wellness equipment invoice & LMN guide for HSA/FSA claim",
    nameLabel: "Full Name",
    emailLabel: "Email Address",
    phoneLabel: "Phone Number (US / International)",
    stateLabel: "US State / Country",
    addressLabel: "City & ZIP / Delivery Address",
    notesLabel: "Height, Weight, or Questions (Optional)",
    voiceDictate: "Dictate by Voice",
    voiceRecording: "Recording… Click to Stop",
    submitReservation: "Submit Order & Request Payment Link",
    submitting: "Sending order…",
    stripeNotice:
      "Direct online card checkout (Stripe, Apple Pay, Google Pay, Klarna) is being finalized for our US LLC entity. Submitting this form reserves your selected unit immediately and emails you a confirmation + payment link from orders@evminovusa.com.",
    successTitle: "Your Evminov Reservation Is Confirmed!",
    successBody:
      "We sent a confirmation summary to your email and alerted our Glendale, CA fulfillment team. Expect shipping verification and your payment link within 1 business day.",
    orderRef: "Reference ID",
    summaryTitle: "Order Summary",
    totalLabel: "Estimated Total",
    estimatedHsaLabel: "Est. Net After ~30% HSA/FSA",
    nextStep: "Continue",
    prevStep: "Back",
  },
  chatUi: {
    buttonLabel: "Ask Spine Concierge",
    title: "Evminov AI Spine Concierge",
    subtitle: "Exact 26 vs 30 cm sizing, traction math, wall photo & shipping",
    placeholder: "Type your weight, height, goal, or question…",
    welcome:
      "Hi! Share your weight, height, and goal (e.g., L4–L5 disc, sciatica, neck, or studio setup) — I’ll calculate your exact board width (26 vs 30 cm), safe angle, axial pull, and US/CA/EU delivery pricing.",
    photoHint: "Attach wall or room photo",
    send: "Send",
    disclaimer: "General wellness guidance only — not medical diagnosis.",
  },
  consentUi: {
    title: "Privacy & Cookie Preferences",
    body: "We use essential cookies to keep your order configuration working, plus optional analytics to improve site speed and user experience. You can change your choice anytime.",
    acceptAll: "Accept All",
    necessaryOnly: "Necessary Only",
    customize: "Customize",
    save: "Save Preferences",
    analyticsLabel: "Analytics (GA4 & Microsoft Clarity)",
    marketingLabel: "Marketing & Ad Measurement",
  },
  footer: {
    tagline:
      "Authentic patented Evminov inclined spine decompression boards. Engineered since 1996 for safe daily spine wellness across the US, Canada, Europe, and Ukraine.",
    shopHeading: "Boards & Tools",
    resourcesHeading: "Guides & Comparisons",
    legalHeading: "Policies & Safety",
    contactHeading: "US Operations Hub",
    privacy: "Privacy Policy",
    terms: "Terms of Service",
    shippingReturns: "Shipping & 60-Day Returns",
    wellnessDisclaimer: "Wellness & Safety Disclaimer",
    welcomeQr: "Owner Setup & Review Hub",
    cookieSettings: "Cookie Settings",
    wellnessNotice:
      "General Wellness Equipment Notice: Evminov Spine Systems boards are classified as General Wellness & Spine Conditioning Equipment (HTS 9506.91.0030). Information on this website is for educational purposes and is not intended to diagnose, treat, cure, or prevent any disease. Consult a licensed physician before starting any new exercise or traction routine, especially if you have acute spinal trauma or severe medical conditions.",
    rights: "All rights reserved.",
  },
  mobileDock: {
    chat: "AI Help",
    calc: "Angle",
    order: "Order",
    call: "Call",
  },
};

const es: SiteDictionary = {
  ...en,
  meta: {
    siteTitle: "Evminov EE. UU. | Descompresión Espinal en Casa y Hernia Discal",
    siteDescription:
      "Tablas Evminov originales para descompresión espinal en casa, ejercicios de hernia discal L4–L5 y ciática sin colgarte boca abajo. Envío a los 50 estados de EE. UU. y recibo HSA/FSA.",
    keywords: [
      "tabla evminov estados unidos",
      "descompresion espinal en casa",
      "ejercicios hernia discal l4 l5",
      "ejercicios para la ciatica",
      "alternativa a mesa de inversion",
      "equipo columna vertebral hsa fsa",
    ],
  },
  nav: {
    products: "Tablas",
    calculator: "Calculadora",
    compare: "Comparar",
    conditions: "Objetivos",
    guides: "Guías",
    shipping: "Envíos EE. UU. y mundo",
    centers: "Historia 1996",
    orderNow: "Pedir tabla",
    callUs: "Llamar",
    skipToContent: "Saltar al contenido principal",
    hsaToggleLabel: "Ahorro HSA/FSA ~30%",
    hsaToggleActive: "Mostrando precio neto est. HSA/FSA (-30%)",
    hsaToggleHint: "Estimación antes de impuestos con carta LMN",
  },
  hero: {
    badge: "Patentada desde 1996 • Envío a EE. UU., Canadá, UE (1–2 sem.) y mundo",
    title: "Descompresión espinal inclinada segura",
    titleHighlight: "sin colgar boca abajo",
    subtitle:
      "Tablas artesanales de pino resonante de los Cárpatos diseñadas para descarga espinal suave de 8°–35° y fortalecimiento profundo en solo 10 minutos al día. Sin presión en la cabeza ni en los tobillos.",
    ctaPrimary: "Configurar y pedir",
    ctaSecondary: "Calcular tu ángulo",
    trustItems: [
      "Patente EE. UU. 6,869,387 B2 y Patente UE EP 1 038 512 B1",
      "Fronda cervical de Glisson incluida gratis",
      "Prueba en casa de 60 días y garantía de 1 año",
      "Envío directo UE (sin arancel HS 9506.91) o Express EE. UU.",
    ],
    startingFrom: "Desde",
    klarnaNote: "4 pagos quincenales sin intereses desde",
    hsaSavedNote: "Neto estimado tras ~30% ahorro fiscal HSA/FSA",
  },
  sections: {
    calculatorTitle: "Calculadora biomecánica de ángulo y tamaño de tabla",
    calculatorSubtitle:
      "Ingresa tu peso, estatura y objetivo para calcular la fuerza de tracción exacta, el ángulo inicial seguro y el modelo Evminov ideal.",
    catalogTitle: IS_CANADA
      ? "Comprar Tabla de Descompresión Espinal Evminov en Canadá (CAD)"
      : "Comprar Tabla de Descompresión Espinal Evminov en EE. UU., UE y mundo (USD)",
    catalogSubtitle: IS_CANADA
      ? "Cada tabla plegable se fabrica en pino de los Cárpatos con fronda cervical Glisson gratis, recibo Extended Health / CRA y entrega asegurada en Canadá."
      : "Cada tabla plegable se fabrica en pino de los Cárpatos con fronda cervical Glisson gratis, kit de pared (ladrillo, hormigón o vigas 16\") y factura detallada HSA/FSA.",
    compareTitle: "Tabla Evminov vs. mesas de inversión, estiradores y clínicas",
    compareSubtitle:
      "Descubre por qué especialistas y atletas prefieren la tracción inclinada con soporte completo (8°–35°) en lugar de colgar boca abajo a 90°.",
    conditionsTitle: "Programas de bienestar espinal según tu objetivo",
    conditionsSubtitle:
      "Rutinas de descompresión controlada para molestias lumbares, ciática, recuperación deportiva, postura de oficina y postura juvenil.",
    videosTitle: "Videos oficiales del método Evminov e instalación en pared",
    videosSubtitle:
      "Demostraciones reales del canal oficial Evminov USA (@evminoviusa).",
    galleryTitle: "20 protocolos auténticos de ejercicios Evminov",
    gallerySubtitle:
      "Movimientos cinéticos suaves realizados con la columna totalmente apoyada y descargada.",
    patentsTitle: "30 años de trayectoria y patentes internacionales (desde 1996)",
    patentsSubtitle:
      "Protegida en EE. UU., Unión Europea, WIPO y Ucrania — creada por Vyacheslav Evminov.",
    shippingTitle: "Envío asegurado a los 50 estados de EE. UU., Europa (1–2 sem.) y todo el mundo",
    shippingSubtitle:
      "Envío directo UE (1–2 semanas, $0 extra, libre de arancel HS 9506.91), despacho desde Glendale, California, o mensajería aérea internacional (+$65 USD).",
    guidesTitle: "Guías educativas sobre salud espinal",
    guidesSubtitle:
      "Artículos profundos sobre seguridad de mesas de inversión, hidratación discal, recuperación de atletas e instalación doméstica.",
    faqTitle: "Preguntas frecuentes",
    faqSubtitle:
      "Respuestas claras sobre instalación en pared (hormigón, ladrillo o drywall 16\"), soporte sin taladrar, facturas HSA/FSA y tiempos de envío.",
    finalCtaTitle: "¿Listo para 10 minutos diarios de alivio espinal en casa?",
    finalCtaSubtitle:
      "Configura tu tabla Evminov con talla exacta y recibe confirmación directa desde nuestro centro en California.",
    finalCtaButton: "Reservar mi tabla Evminov",
  },
  productUi: {
    ...en.productUi,
    directPriceLabel: "Envío directo (taller / UE)",
    usExpressLabel: "Almacén California Express (1–4 días)",
    hsaEstimatedLabel: "Neto est. HSA/FSA (-30%)",
    klarnaLabel: "4 pagos quincenales de",
    viewDetails: "Ver especificaciones",
    orderModel: "Configurar y pedir",
    addStand: "Añadir soporte sin taladrar",
    weightLimit: "Peso máximo",
    heightLimit: "Estatura",
    material: "Madera",
    inclineRange: "Rango de inclinación",
    storageProfile: "Espacio de guardado",
    whatsIncluded: "Incluido en la caja",
    finishes: "Acabados disponibles",
    specsTitle: "Especificaciones técnicas",
    trialBadge: "Prueba de 60 días • Garantía de 1 año",
  },
  calculatorUi: {
    ...en.calculatorUi,
    goalLabel: "Objetivo principal",
    weightLabel: "Peso corporal",
    heightLabel: "Estatura",
    angleLabel: "Ángulo de inclinación",
    portableLabel: "¿Necesitas modelo plegable / de viaje?",
    netTraction: "Tracción axial neta",
    bodyweightPull: "% del peso corporal",
    discUnloading: "Reducción de carga axial",
    recommendedRange: "Rango de ángulo sugerido",
    recommendedBoard: "Modelo Evminov recomendado",
    dailyDuration: "Duración diaria sugerida",
    ctaOrderPrefilled: "Pedir esta configuración",
    emailProtocolTitle: "Enviar mi plan de ángulos + guía de montaje por email",
    emailProtocolButton: "Enviar plan gratis",
    emailProtocolSuccess: "¡Enviado! Revisa tu correo para ver tu plan personalizado.",
  },
  orderUi: {
    ...en.orderUi,
    pageTitle: "Configura y reserva tu tabla Evminov",
    pageSubtitle:
      "Sin riesgo inicial. Reserva tu tabla con nuestro equipo en Glendale, California — confirmamos stock, envío (EE. UU., UE Directo 1–2 sem. o Mundial) y enviamos tu enlace de pago o factura detallada.",
    step1: "1. Elegir tabla",
    step2: "2. Envío y extras",
    step3: "3. Datos de entrega",
    selectModel: "Selecciona el modelo",
    selectFinish: "Selecciona el acabado",
    selectShipping: "Velocidad de envío",
    shippingDirect: "Envío directo UE / taller (1–2 semanas UE / ~2 sem. EE. UU., $0 extra)",
    shippingDirectDesc: "Mejor precio — envío directo desde nuestro taller (libre de arancel UE–Ucrania HS 9506.91).",
    shippingExpress: "Almacén California Express (EE. UU.) / Aéreo Mundial (+$65 USD)",
    shippingExpressDesc: "Despacho asegurado UPS / FedEx en EE. UU. o mensajería aérea prioritaria mundial.",
    addFreeStand: IS_CANADA
      ? "Añadir soporte-escalera desmontable (+$395 CAD)"
      : "Añadir soporte-escalera desmontable (+$275)",
    addFreeStandDesc: "Sin perforar paredes — ideal para apartamentos y alquileres.",
    hsaCheckbox: "Incluir factura detallada de equipo de bienestar y guía LMN para HSA/FSA",
    nameLabel: "Nombre completo",
    emailLabel: "Correo electrónico",
    phoneLabel: "Teléfono / WhatsApp",
    stateLabel: "Estado de EE. UU. / Provincia / País",
    addressLabel: "Ciudad, código postal / dirección de entrega",
    notesLabel: "Estatura, peso o preguntas (opcional)",
    voiceDictate: "Dictar por voz",
    voiceRecording: "Grabando… Pulsa para detener",
    submitReservation: "Enviar reserva y solicitar enlace de pago",
    submitting: "Enviando pedido…",
    stripeNotice:
      "El pago directo en línea con tarjeta (Stripe, Apple Pay, Klarna) se está finalizando para nuestra LLC en EE. UU. Al enviar este formulario reservas tu tabla sin cargo inicial y recibes confirmación y enlace de pago desde orders@evminovusa.com.",
    successTitle: "¡Tu reserva Evminov está confirmada!",
    successBody:
      "Enviamos el resumen a tu correo y notificamos a nuestro equipo en California. Recibirás verificación y enlace de pago en 1 día hábil.",
    orderRef: "Código de referencia",
    summaryTitle: "Resumen del pedido",
    totalLabel: "Total estimado",
    estimatedHsaLabel: "Neto est. tras ~30% HSA/FSA",
    nextStep: "Continuar",
    prevStep: "Atrás",
  },
  chatUi: {
    ...en.chatUi,
    buttonLabel: "Asistente AI",
    title: "Asistente espinal Evminov AI",
    subtitle: "Cálculo 26 vs 30 cm, tracción, foto de pared y envíos",
    placeholder: "Escribe tu peso, altura, objetivo o duda…",
    welcome:
      "¡Hola! Indica tu peso, estatura y objetivo (lumbar L4–L5, ciática, cuello o clínica) y calcularé al instante tu ancho (26 vs 30 cm), ángulo seguro, tracción y envío a EE. UU., Canadá o UE.",
    photoHint: "Adjuntar foto de la pared o habitación",
    send: "Enviar",
    disclaimer: "Orientación general de bienestar — no constituye diagnóstico médico.",
  },
  consentUi: {
    title: "Privacidad y Cookies",
    body: "Usamos cookies esenciales para tu configuración y analíticas opcionales para mejorar la experiencia.",
    acceptAll: "Aceptar Todo",
    necessaryOnly: "Solo Esenciales",
    customize: "Personalizar",
    save: "Guardar",
    analyticsLabel: "Analítica (GA4 y Microsoft Clarity)",
    marketingLabel: "Marketing y Medición",
  },
  footer: {
    ...en.footer,
    tagline:
      "Tablas patentadas Evminov de descompresión espinal inclinada. Diseñadas desde 1996 para el cuidado diario de la espalda en EE. UU., Canadá, Europa y Ucrania.",
    shopHeading: "Tablas y Herramientas",
    resourcesHeading: "Guías y Comparativas",
    legalHeading: "Políticas y Seguridad",
    contactHeading: "Centro de Operaciones EE. UU.",
    privacy: "Política de Privacidad",
    terms: "Términos de Servicio",
    shippingReturns: "Envíos y Devoluciones (60 Días)",
    wellnessDisclaimer: "Aviso de Bienestar y Seguridad",
    welcomeQr: "Guía de Instalación y Reseñas",
    cookieSettings: "Preferencias de Cookies",
    wellnessNotice:
      "Aviso sobre equipo de bienestar general: Las tablas Evminov Spine Systems están clasificadas como equipo de bienestar general y acondicionamiento espinal (HTS 9506.91.0030). La información de este sitio es educativa y no pretende diagnosticar, tratar, curar ni prevenir enfermedades. Consulta con un médico autorizado antes de iniciar ejercicios o tracción.",
    rights: "Todos los derechos reservados.",
  },
  mobileDock: {
    chat: "Ayuda AI",
    calc: "Ángulo",
    order: "Pedir",
    call: "Llamar",
  },
};

const fr: SiteDictionary = {
  ...en,
  meta: {
    siteTitle: "Evminov | Alternative Table d'Inversion Pliable & Décompression Vertébrale",
    siteDescription:
      "Alternative sécuritaire à la table d'inversion pliable (8°–35° tête haute). Décompression vertébrale en pin des Carpates pour hernie discale et nerf sciatique. Livraison Canada, France & USA.",
    keywords: [
      "alternative table d inversion pliable",
      "table a inversion",
      "hernie discale exercices",
      "nerf sciatique etirement",
      "decompression vertebrale maison",
      "planche evminov canada",
    ],
  },
  nav: {
    products: "Planches",
    calculator: "Calculateur",
    compare: "Comparer",
    conditions: "Objectifs",
    guides: "Guides",
    shipping: "Livraison",
    centers: "Histoire 1996",
    orderNow: "Commander",
    callUs: "Appeler",
    skipToContent: "Aller au contenu principal",
    hsaToggleLabel: "Économie HSA/FSA ~30%",
    hsaToggleActive: "Prix net estimé HSA/FSA (-30%)",
    hsaToggleHint: "Estimation avant impôts (USA)",
  },
  hero: {
    badge: "Breveté depuis 1996 • Livraison USA, Canada, UE Direct (1–2 sem.) & monde",
    title: "Décompression vertébrale inclinée contrôlée",
    titleHighlight: "sans pendre la tête en bas",
    subtitle:
      "Planches artisanales en pin des Carpates conçues pour une décharge vertébrale douce (8°–35°) et le renforcement profond du dos en 10 minutes par jour. Zéro afflux sanguin vers la tête.",
    ctaPrimary: "Configurer & commander",
    ctaSecondary: "Calculer mon angle",
    trustItems: [
      "Brevet US 6,869,387 B2 & Brevet Européen EP 1 038 512 B1",
      "Sangle cervicale de Glisson incluse gratuitement",
      "Essai à domicile 60 jours & garantie 1 an",
      "Facture détaillée santé (mutuelle / assurance / HSA)",
    ],
    startingFrom: "À partir de",
    klarnaNote: "4 paiements bi-mensuels sans frais dès",
    hsaSavedNote: "Net estimé après ~30% d'économie HSA/FSA",
  },
  sections: {
    calculatorTitle: "Calculateur biomécanique d'angle et de taille",
    calculatorSubtitle:
      "Saisissez votre poids, taille et objectif pour obtenir la force de traction exacte, l'angle de départ et le modèle Evminov adapté.",
    catalogTitle: IS_CANADA
      ? "Planches Evminov pliantes & accessoires officiels — Canada (CAD)"
      : "Planches Evminov pliantes & accessoires officiels (USD)",
    catalogSubtitle: IS_CANADA
      ? "Comparez les modèles démontables 3 sections (230–245 cm) et 2 sections en largeurs 26 cm ou 30 cm renforcée, plus 8 accessoires d'origine avec sangle de Glisson et reçu d'assurance santé au Canada."
      : "Comparez les modèles démontables 3 sections (230–245 cm) et 2 sections en largeurs 26 cm ou 30 cm renforcée, plus 8 accessoires officiels avec sangle de Glisson, kit mural (béton/bois) et reçu santé.",
    compareTitle: "Planche Evminov vs. tables d'inversion, étireurs et cliniques",
    compareSubtitle:
      "Pourquoi les spécialistes et athlètes choisissent la traction inclinée soutenue (8°–35°) plutôt que l'inversion à 90°.",
    conditionsTitle: "Programmes de bien-être vertébral par objectif",
    conditionsSubtitle:
      "Routines adaptées pour confort lombaire, sciatique, récupération sportive, posture de bureau et alignement des jeunes.",
    videosTitle: "Vidéos officielles de la méthode Evminov et du montage",
    videosSubtitle:
      "Démonstrations authentiques de la chaîne officielle Evminov USA (@evminoviusa).",
    galleryTitle: "20 protocoles d'exercices Evminov authentiques",
    gallerySubtitle:
      "Mouvements cinétiques doux effectués en décharge complète sur le bois souple.",
    patentsTitle: "30 ans d'expertise et brevets internationaux (depuis 1996)",
    patentsSubtitle:
      "Protégé aux États-Unis, en Europe (OEB), WIPO et Ukraine — conçu par Vyacheslav Evminov.",
    shippingTitle: "Livraison assurée en Amérique du Nord, en Europe (1–2 sem.) et dans le monde",
    shippingSubtitle:
      "Envoi direct UE sans droits de douane (1–2 semaines, 0 $ extra, SH 9506.91), expédition depuis Glendale, Californie ou courrier aérien mondial (+65 $ US).",
    guidesTitle: "Guides éducatifs sur la biomécanique du dos",
    guidesSubtitle:
      "Analyses détaillées sur les tables d'inversion, l'hydratation discale, la récupération sportive et l'installation.",
    faqTitle: "Questions fréquentes",
    faqSubtitle:
      "Tout savoir sur le montage mural (béton, brique ou montants 16\"), le support autoportant pour locataires, les délais et contre-indications.",
    finalCtaTitle: "Prêt pour 10 minutes de soulagement dorsal par jour ?",
    finalCtaSubtitle:
      "Configurez votre planche Evminov et recevez une confirmation directe de notre équipe.",
    finalCtaButton: "Réserver ma planche Evminov",
  },
  productUi: {
    ...en.productUi,
    directPriceLabel: "Livraison directe (UE / atelier)",
    usExpressLabel: "Entrepôt Californie Express (1–4 jours)",
    hsaEstimatedLabel: "Net est. HSA/FSA (-30%)",
    klarnaLabel: "4 paiements de",
    viewDetails: "Fiche complète",
    orderModel: "Configurer & commander",
    addStand: "Ajouter le support sans perçage",
    weightLimit: "Charge maximale",
    heightLimit: "Taille utilisateur",
    material: "Bois",
    inclineRange: "Plage d'inclinaison",
    storageProfile: "Encombrement",
    whatsIncluded: "Inclus dans le coffret",
    finishes: "Finitions disponibles",
    specsTitle: "Spécifications techniques",
    trialBadge: "Essai 60 jours • Garantie 1 an",
  },
  calculatorUi: {
    ...en.calculatorUi,
    goalLabel: "Objectif principal",
    weightLabel: "Poids corporel",
    heightLabel: "Taille",
    angleLabel: "Angle d'inclinaison",
    portableLabel: "Besoin d'un modèle pliable / voyage ?",
    netTraction: "Traction axiale nette",
    bodyweightPull: "% du poids",
    discUnloading: "Réduction de charge",
    recommendedRange: "Plage d'angle recommandée",
    recommendedBoard: "Modèle Evminov conseillé",
    dailyDuration: "Durée quotidienne",
    ctaOrderPrefilled: "Commander cette configuration",
    emailProtocolTitle: "Recevoir mon plan d'angles + guide de montage par email",
    emailProtocolButton: "Envoyer le plan",
    emailProtocolSuccess: "Envoyé ! Vérifiez votre boîte de réception.",
  },
  orderUi: {
    ...en.orderUi,
    pageTitle: "Configurer et réserver votre planche Evminov",
    pageSubtitle:
      "Aucun risque au départ. Réservez votre planche auprès de notre équipe nord-américaine — nous confirmons le stock, l'expédition suivie (~2 semaines) et vous envoyons votre facture proforma ou reçu détaillé.",
    step1: "1. Modèle",
    step2: "2. Livraison & options",
    step3: "3. Coordonnées",
    selectModel: "Choisir le modèle",
    selectFinish: "Choisir la finition",
    selectShipping: "Mode d'expédition",
    shippingDirect: "Envoi direct UE / atelier (1–2 semaines en Europe, ~2 sem. USA/Canada, 0 $ extra)",
    shippingDirectDesc: "Meilleur tarif — exonéré de droits UE–Ukraine (SH 9506.91), colis compacts ≤120 cm.",
    shippingExpress: "Express USA (Glendale, CA 1–4 j) / Courrier aérien mondial (+65 $ US)",
    shippingExpressDesc: "Envoi assuré par UPS/FedEx en Amérique du Nord ou courrier aérien prioritaire mondial.",
    addFreeStand: IS_CANADA
      ? "Ajouter le support-échelle autoportant 4 pièces (+395 $ CAD)"
      : "Ajouter le support-échelle autoportant 4 pièces (+275 $)",
    addFreeStandDesc: "Zéro perçage au mur — idéal pour appartements et locataires.",
    hsaCheckbox: "Inclure une facture détaillée d'équipement de bien-être et le guide LMN / assurance",
    nameLabel: "Nom complet",
    emailLabel: "Adresse courriel",
    phoneLabel: "Téléphone / WhatsApp",
    stateLabel: "Province (Canada) / État (USA) / Pays",
    addressLabel: "Ville, code postal / adresse de livraison",
    notesLabel: "Taille, poids ou questions (optionnel)",
    voiceDictate: "Dicter à la voix",
    voiceRecording: "Enregistrement… Cliquez pour arrêter",
    submitReservation: "Envoyer la réservation",
    submitting: "Envoi en cours…",
    stripeNotice:
      "Le paiement direct par carte en ligne (Stripe, Apple Pay, Klarna) est en cours de finalisation pour notre LLC américaine. L'envoi de ce formulaire bloque votre configuration sans frais initiaux et vous transmet confirmation et lien de règlement depuis orders@evminovusa.com.",
    successTitle: "Votre réservation Evminov est confirmée !",
    successBody:
      "Nous avons envoyé un récapitulatif par courriel et averti notre équipe logistique. Vous recevrez les détails de livraison sous 1 jour ouvrable.",
    orderRef: "Numéro de référence",
    summaryTitle: "Récapitulatif",
    totalLabel: "Total estimé",
    estimatedHsaLabel: "Net est. après ~30% remboursement",
    nextStep: "Continuer",
    prevStep: "Retour",
  },
  chatUi: {
    ...en.chatUi,
    buttonLabel: "Concierge IA",
    title: "Concierge IA Evminov",
    subtitle: "Largeur 26 vs 30 cm, traction, photo murale et livraison",
    placeholder: "Indiquez poids, taille, objectif ou question…",
    welcome:
      "Bonjour ! Indiquez votre poids, taille et objectif (L4–L5, sciatique, nuque ou studio) — je calcule instantanément la largeur (26 vs 30 cm), l'angle sûr, la traction et la livraison Canada, USA ou UE.",
    photoHint: "Joindre une photo du mur ou de la pièce",
    send: "Envoyer",
    disclaimer: "Conseils généraux de bien-être — ne remplace pas un avis médical.",
  },
  consentUi: {
    title: "Confidentialité et Cookies",
    body: "Nous utilisons des cookies essentiels et des statistiques optionnelles pour améliorer le site.",
    acceptAll: "Tout Accepter",
    necessaryOnly: "Essentiels Uniquement",
    customize: "Personnaliser",
    save: "Enregistrer",
    analyticsLabel: "Statistiques (GA4 & Clarity)",
    marketingLabel: "Marketing",
  },
  footer: {
    ...en.footer,
    tagline:
      "Planches brevetées Evminov de décompression vertébrale inclinée depuis 1996. États-Unis, Canada, Europe et Ukraine.",
    shopHeading: "Planches & Outils",
    resourcesHeading: "Guides & Comparatifs",
    legalHeading: "Mentions & Sécurité",
    contactHeading: "Centre Nord-Américain",
    privacy: "Politique de Confidentialité",
    terms: "Conditions d'Utilisation",
    shippingReturns: "Livraison & Retours 60 Jours",
    wellnessDisclaimer: "Avis Bien-Être & Sécurité",
    welcomeQr: "Installation & Avis Clients",
    cookieSettings: "Paramètres Cookies",
    wellnessNotice:
      "Avis équipement de bien-être général : Les planches Evminov Spine Systems sont classées comme équipement de bien-être général et de conditionnement dorsal (HTS 9506.91.0030). Ce site est à visée éducative et ne vise pas à diagnostiquer, traiter, guérir ou prévenir une maladie. Consultez un médecin qualifié avant de commencer toute routine.",
    rights: "Tous droits réservés.",
  },
  mobileDock: {
    chat: "Aide IA",
    calc: "Angle",
    order: "Offre",
    call: "Appeler",
  },
};

const uk: SiteDictionary = {
  ...en,
  meta: {
    siteTitle: "Профілактор Євмінова Купити у США, Канаді та ЄС — Офіційний Сайт",
    siteDescription:
      "Оригінальний Профілактор Євмінова (дошка Євмінова) з карпатської сосни + Петля Гліссона у комплекті. Безпечна декомпресія хребта 8°–35° замість інверсійних столів. Доставка США, Канада, ЄС.",
    keywords: [
      "дошка євмінова купити",
      "профілактор євмінова купити сша канада",
      "офіційний сайт євмінова",
      "петля гліссона декомпресія шиї",
      "остеохондроз протрузія L4 L5 вправи",
      "защемлення сідничного нерва",
    ],
  },
  nav: {
    products: "Дошки",
    calculator: "Калькулятор кута",
    compare: "Порівняння",
    conditions: "Для кого",
    guides: "Гайди",
    shipping: "Доставка",
    centers: "Історія 1996",
    orderNow: "Замовити",
    callUs: "Подзвонити",
    skipToContent: "Перейти до основного вмісту",
    hsaToggleLabel: "Економія HSA/FSA ~30%",
    hsaToggleActive: "Показано орієнтовну ціну з HSA/FSA (-30%)",
    hsaToggleHint: "Оцінка для США з листом LMN",
  },
  hero: {
    badge: "Запатентовано з 1996 року • Доставка у США, Канаду, ЄС (1–2 тиж.) та по світу",
    title: "Керована похила декомпресія хребта",
    titleHighlight: "Без висіння догори ногами",
    subtitle:
      "Оригінальний Профілактор Євмінова (дошка Євмінова) з резонансної карпатської сосни для м’якого розвантаження хребта під кутом 8°–35° та зміцнення глибоких м’язів спини за 10 хвилин на день. Без стрибків тиску та болю в щиколотках.",
    ctaPrimary: "Підібрати й замовити",
    ctaSecondary: "Розрахувати кут нахилу",
    trustItems: [
      "Патент США US 6,869,387 B2, ЄС EP 1 038 512 B1 та України № 27976",
      "Петля Гліссона для шиї в подарунок",
      "60 днів тесту вдома та 1 рік гарантії на раму",
      "Пряма доставка в ЄС (1–2 тижні, HS 9506.91 без мита) або США Express",
    ],
    startingFrom: "Від",
    klarnaNote: "4 безвідсоткові платежі кожні 2 тижні від",
    hsaSavedNote: "Орієнтовно після ~30% економії HSA/FSA",
  },
  sections: {
    calculatorTitle: "Інтерактивний калькулятор кута нахилу та ширини дошки",
    calculatorSubtitle:
      "Введіть вашу вагу, зріст і мету занять, щоб розрахувати силу осьового витягування, безпечний стартовий кут та потрібну модель Профілактора Євмінова.",
    catalogTitle: IS_CANADA
      ? "Купити Профілактор Євмінова в Канаді — оригінальні складні моделі (CAD)"
      : "Купити Профілактор Євмінова в США, ЄС і світі — оригінальні складні моделі (USD)",
    catalogSubtitle: IS_CANADA
      ? "Оригінальний Профілактор Євмінова (дошка Євмінова) з карпатської сосни з петлею Гліссона в подарунок, митним пакетом HS 9506.91.0030 та квитанціями для Extended Health / CRA."
      : "Оригінальний Профілактор Євмінова (дошка Євмінова) з карпатської сосни з петлею Гліссона в подарунок, кріпленням на цеглу/бетон або балки 16\", гарантією 1 рік та документами під HSA/FSA.",
    compareTitle: "Профілактор Євмінова (дошка Євмінова) vs інверсійні столи, тренажери та клініки",
    compareSubtitle:
      "Чому фахівці та спортсмени обирають кероване похиле розвантаження з опорою спини (8°–35°) замість висіння догори ногами під 90°.",
    conditionsTitle: "Оздоровчі програми за вашими задачами",
    conditionsSubtitle:
      "Адаптовані протоколи нахилу для комфорту попереку, при затисканні сідничного нерва, для відновлення атлетів, офісної постави та дітей.",
    videosTitle: "Офіційні відео методики Євмінова та монтажу на стіну",
    videosSubtitle:
      "Реальні демонстрації з нашого каналу Evminov USA (@evminoviusa). Відео завантажується лише після кліку для миттєвої швидкості сторінки.",
    galleryTitle: "20 автентичних протоколів вправ Євмінова",
    gallerySubtitle:
      "Плавні малоамплітудні рухи на тлі м’якого розвантаження хребта на пружній дерев’яній панелі.",
    patentsTitle: "30 років досвіду та міжнародні патенти (з 1996 року)",
    patentsSubtitle:
      "Запатентовано у США, Європі, WIPO та Україні — винахід В’ячеслава Євмінова для щоденної гігієни хребта.",
    shippingTitle: "Доставка Профілактора Євмінова по США, Канаді, в ЄС (1–2 тиж.) та світі",
    shippingSubtitle:
      "Пряма безмитна доставка в ЄС (1–2 тижні, $0 доплати, HS 9506.91), експрес у США з Каліфорнії або авіакур’єр по світу (+$65 USD).",
    guidesTitle: "Експертні статті та гайди про здоров’я спини",
    guidesSubtitle:
      "Біомеханіка дисків, ризики інверсійних столів, відновлення після тренувань, профілактика сутулості та домашній монтаж.",
    faqTitle: "Поширені запитання",
    faqSubtitle:
      "Усе про кріплення на цеглу, бетон або американські балки 16\", підлогову стійку без свердління, HSA/FSA та правила безпеки.",
    finalCtaTitle: "Готові приділяти спині 10 хвилин на день вдома?",
    finalCtaSubtitle:
      "Підберіть свою модель Профілактора Євмінова, перевірте кут нахилу та отримайте підтвердження з нашого хабу в Каліфорнії.",
    finalCtaButton: "Забронювати Профілактор Євмінова",
  },
  productUi: {
    ...en.productUi,
    directPriceLabel: "Пряма доставка (ЄС / майстерня)",
    usExpressLabel: "Склад у Каліфорнії Express (1–4 дні)",
    hsaEstimatedLabel: "Орієнт. з HSA/FSA (-30%)",
    klarnaLabel: "4 платежі по",
    viewDetails: "Деталі та фото",
    orderModel: "Налаштувати й замовити",
    addStand: "Додати стійку без свердління",
    weightLimit: "Макс. вага",
    heightLimit: "Зріст користувача",
    material: "Деревина",
    inclineRange: "Діапазон кутів",
    storageProfile: "Зберігання",
    whatsIncluded: "Комплектація",
    finishes: "Кольори покриття",
    specsTitle: "Технічні характеристики",
    trialBadge: "60 днів тест-драйву • 1 рік гарантії",
  },
  calculatorUi: {
    ...en.calculatorUi,
    goalLabel: "Основна мета занять",
    weightLabel: "Вага тіла",
    heightLabel: "Зріст",
    angleLabel: "Кут нахилу дошки",
    portableLabel: "Потрібна складна модель для шафи / авто?",
    netTraction: "Чиста сила витяжіння",
    bodyweightPull: "% від ваги тіла",
    discUnloading: "Розвантаження дисків",
    recommendedRange: "Рекомендований діапазон кутів",
    recommendedBoard: "Ідеальна модель дошки",
    dailyDuration: "Рекомендована тривалість",
    ctaOrderPrefilled: "Замовити цю конфігурацію",
    emailProtocolTitle: "Надіслати мій план кутів + чеклист монтажу на email",
    emailProtocolButton: "Отримати план безкоштовно",
    emailProtocolSuccess: "Надіслано! Перевірте вашу пошту.",
  },
  orderUi: {
    ...en.orderUi,
    pageTitle: "Оформлення та бронювання Профілактора Євмінова",
    pageSubtitle:
      "Без передоплати на сайті. Забронюйте потрібну модель напряму в нашому центрі в Каліфорнії — ми підтвердимо наявність, доставку (США, ЄС Direct 1–2 тиж. або Світ) та надішлемо офіційний інвойс.",
    step1: "1. Вибір дошки",
    step2: "2. Доставка та опції",
    step3: "3. Контакти доставки",
    selectModel: "Оберіть модель дошки",
    selectFinish: "Оберіть покриття",
    selectShipping: "Спосіб доставки",
    shippingDirect: "Пряма доставка в ЄС / із виробництва (1–2 тижні ЄС / ~2 тижні США, $0 доплати)",
    shippingDirectDesc: "Найвигідніша ціна — безмитне походження ЄС–Україна (HS 9506.91), компактні секції.",
    shippingExpress: "Експрес США (Glendale, CA 1–4 дні) / Авіакур’єр Світ (+$65 USD)",
    shippingExpressDesc: "Швидка застрахована доставка UPS/FedEx у США або пріоритетний авіакур’єр по світу.",
    addFreeStand: IS_CANADA
      ? "Додати розбірну підлогову стійку (+$395 CAD)"
      : "Додати розбірну підлогову стійку (+$275)",
    addFreeStandDesc: "Без жодного отвору у стіні — ідеально для орендованого житла.",
    hsaCheckbox: "Додати деталізований інвойс та шаблон LMN для HSA/FSA у США",
    nameLabel: "Ім’я та прізвище",
    emailLabel: "Електронна пошта",
    phoneLabel: "Телефон (США / Міжнародний)",
    stateLabel: "Штат США / Провінція / Країна",
    addressLabel: "Місто, індекс / адреса доставки",
    notesLabel: "Зріст, вага або запитання (необов’язково)",
    voiceDictate: "Надиктувати голосом",
    voiceRecording: "Йде запис… Натисніть, щоб зупинити",
    submitReservation: "Надіслати замовлення та запросити інвойс",
    submitting: "Надсилаємо замовлення…",
    stripeNotice:
      "Пряма онлайн-оплата карткою (Stripe, Apple Pay, Google Pay, Klarna) завершує підключення під американську LLC. Після відправки цієї форми ми миттєво бронюємо дошку й надсилаємо підтвердження та посилання на оплату з orders@evminovusa.com.",
    successTitle: "Ваше Бронювання Підтверджено!",
    successBody:
      "Ми надіслали деталі на ваш email і сповістили склад у Каліфорнії. Очікуйте підтвердження доставки протягом 1 робочого дня.",
    orderRef: "Номер Заявки",
    summaryTitle: "Ваше Замовлення",
    totalLabel: "Орієнтовна Сума",
    estimatedHsaLabel: "Орієнт. після ~30% HSA/FSA",
    nextStep: "Далі",
    prevStep: "Назад",
  },
  chatUi: {
    ...en.chatUi,
    buttonLabel: "AI-Консультант",
    title: "AI-Консультант Evminov",
    subtitle: "Підбір 26 чи 30 см, розрахунок тяги, фото стіни й доставка",
    placeholder: "Вкажіть вагу, зріст, мету або запитання…",
    welcome:
      "Вітаю! Напишіть вашу вагу, зріст і задачу (L4–L5, сідничний нерв, шия чи клініка) — я миттєво розрахую ширину дошки (26 чи 30 см), стартовий кут, силу тяги та доставку в США, Канаду чи ЄС.",
    photoHint: "Додати фото стіни",
    send: "Надіслати",
    disclaimer: "Інформація має ознайомчий характер і не замінює консультацію лікаря.",
  },
  consentUi: {
    title: "Конфіденційність та Cookies",
    body: "Ми використовуємо необхідні cookies для роботи замовлення та опційну аналітику для покращення сайту.",
    acceptAll: "Прийняти Всі",
    necessaryOnly: "Лише Необхідні",
    customize: "Налаштувати",
    save: "Зберегти",
    analyticsLabel: "Аналітика (GA4 та Microsoft Clarity)",
    marketingLabel: "Маркетинг та Вимірювання Реклами",
  },
  footer: {
    ...en.footer,
    tagline:
      "Оригінальні запатентовані тренажери «Профілактори Євмінова» (дошка Євмінова) з 1996 року для щоденного здоров'я спини у США, Канаді, Європі та Україні.",
    shopHeading: "Дошки та Інструменти",
    resourcesHeading: "Гайди та Порівняння",
    legalHeading: "Політики та Безпека",
    contactHeading: "Представництво у США",
    privacy: "Політика Конфіденційності",
    terms: "Умови Використання",
    shippingReturns: "Доставка та Повернення (60 Днів)",
    wellnessDisclaimer: "Застереження щодо Безпеки",
    welcomeQr: "Налаштування та відгуки власників",
    cookieSettings: "Налаштування Cookies",
    wellnessNotice:
      "Примітка щодо обладнання загального оздоровлення: Профілактори Evminov Spine Systems класифікуються як обладнання загального оздоровлення та зміцнення спини (HTS 9506.91.0030). Інформація на сайті має освітній характер і не призначена для діагностики, лікування чи профілактики захворювань. Перед початком вправ проконсультуйтеся з лікарем.",
    rights: "Усі права захищено.",
  },
  mobileDock: {
    chat: "AI-Чат",
    calc: "Кут",
    order: "Замовити",
    call: "Дзвінок",
  },
};

const ru: SiteDictionary = {
  ...en,
  meta: {
    siteTitle: "Профилактор Евминова (доска Евминова) Купить в США и Канаде — Официальный Сайт",
    siteDescription:
      "Оригинальные запатентованные тренажёры «Профилакторы Евминова» (доска Евминова) из карпатской сосны + Петля Глиссона в комплекте. Безопасная разгрузка позвоночника 8°–35° вместо инверсионного стола. Доставка по США, Канаде и ЕС.",
    keywords: [
      "доска евминова купить в сша",
      "профилактор евминова купить канада",
      "доска евминова официальный сайт",
      "петля глиссона для шеи",
      "остеохондроз протрузия дисков упражнения",
      "защемление седалищного нерва",
    ],
  },
  nav: {
    products: "Доски",
    calculator: "Калькулятор угла",
    compare: "Сравнение",
    conditions: "Цели",
    guides: "Статьи",
    shipping: "Доставка",
    centers: "История 1996",
    orderNow: "Заказать",
    callUs: "Позвонить",
    skipToContent: "Перейти к основному содержанию",
    hsaToggleLabel: "Налоговый вычет / HSA ~30%",
    hsaToggleActive: "Показана ориентировочная цена с вычетом (-30%)",
    hsaToggleHint: "Оценка для HSA/FSA (США) с письмом LMN; в ЕС/Канаде — детализированный инвойс",
  },
  hero: {
    badge: "Запатентовано с 1996 года • Доставка в США, Канаду, ЕС и Украину",
    title: "Управляемая наклонная декомпрессия позвоночника",
    titleHighlight: "Без виса вниз головой",
    subtitle:
      "Оригинальный запатентованный тренажёр «Профилактор Евминова» (доска Евминова) из резонансной карпатской сосны для мягкой разгрузки позвоночника под углом 8°–35° и укрепления глубоких мышц-стабилизаторов за 10 минут в день. Без прилива крови к голове и нагрузки на голеностоп.",
    ctaPrimary: "Подобрать и заказать",
    ctaSecondary: "Рассчитать угол наклона",
    trustItems: [
      "Патент США US 6,869,387 B2, ЕС EP 1 038 512 B1 и Украины № 27976",
      "Петля Глиссона для шеи в комплекте бесплатно",
      "60 дней домашнего теста и 1 год гарантии на раму",
      "Детализированный инвойс (HS 9506.91) для HSA/FSA или местной страховки",
    ],
    startingFrom: "От",
    klarnaNote: "4 беспроцентных платежа раз в 2 недели от",
    hsaSavedNote: "Ориентировочно после ~30% вычета / HSA",
  },
  sections: {
    calculatorTitle: "Интерактивный калькулятор угла наклона и ширины доски",
    calculatorSubtitle:
      "Укажите ваш вес, рост и цель занятий, чтобы рассчитать силу осевого вытяжения, безопасный стартовый угол и нужную модель Профилактора Евминова.",
    catalogTitle: IS_CANADA
      ? "Купить Профилактор Евминова (доску Евминова) в Канаде — модели и цены (CAD)"
      : "Купить Профилактор Евминова (доску Евминова) — модели и цены (USD / ЕС / мир)",
    catalogSubtitle: IS_CANADA
      ? "Оригинальные разборные тренажёры «Профилакторы Евминова» (доска Евминова) из карпатской сосны с петлёй Глиссона в комплекте, кодом HS 9506.91.0030 и квитанциями для Extended Health / CRA."
      : "Оригинальные разборные тренажёры «Профилакторы Евминова» (доска Евминова) из карпатской сосны с петлёй Глиссона в комплекте: прямая доставка в ЕС (1–2 недели, $0 доплаты, HS 9506.91), экспресс по США, монтаж на кирпич/бетон или стойки 16\" и гарантия 1 год.",
    compareTitle: "Профилактор Евминова (доска Евминова) vs инверсионные столы, тренажёры и клиники",
    compareSubtitle:
      "Почему специалисты и спортсмены выбирают управляемую наклонную тракцию с полной опорой спины (8°–35°) вместо виса под 90°.",
    conditionsTitle: "Оздоровительные программы под ваши задачи",
    conditionsSubtitle:
      "Протоколы мягкой разгрузки для комфорта поясницы, при защемлении седалищного нерва, восстановления спортсменов, офисной осанки и детей.",
    videosTitle: "Официальные видео методики Евминова и монтажа на стену",
    videosSubtitle:
      "Реальные демонстрации с официального YouTube-канала Evminov USA (@evminoviusa).",
    galleryTitle: "20 аутентичных протоколов упражнений Евминова",
    gallerySubtitle:
      "Плавные малоамплитудные упражнения на фоне мягкой разгрузки позвоночника на упругой деревянной панели.",
    patentsTitle: "30 лет опыта и международные патенты (с 1996 года)",
    patentsSubtitle:
      "Запатентовано в США, Европе, WIPO и Украине — изобретение Вячеслава Евминова для ежедневной гигиены позвоночника.",
    shippingTitle: "Доставка Профилактора Евминова (доски Евминова) в США, ЕС, Великобританию и по всему миру",
    shippingSubtitle:
      "Застрахованная доставка компактными разборными секциями с трекингом: ЕС Direct (1–2 недели, $0 доплаты, беспошлинно по HS 9506.91), США и мир.",
    guidesTitle: "Экспертные статьи и руководства о здоровье спины",
    guidesSubtitle:
      "Биомеханика дисков, риски инверсионных столов, восстановление после тренировок, осанка детей и домашний монтаж.",
    faqTitle: "Частые вопросы",
    faqSubtitle:
      "Монтаж на кирпич/бетон или стойки гипсокартона 16\", стойка без сверления для арендаторов, инвойсы HSA/FSA и страховки, правила безопасности.",
    finalCtaTitle: "Готовы уделять спине 10 минут в день дома?",
    finalCtaSubtitle:
      "Выберите модель Профилактора Евминова (доски Евминова), рассчитайте безопасный угол и получите подтверждение и трек-номер заказа.",
    finalCtaButton: "Забронировать Профилактор Евминова",
  },
  productUi: {
    ...en.productUi,
    directPriceLabel: "Прямая доставка с производства (США и ЕС)",
    usExpressLabel: "Склад в Калифорнии Express (1–4 дня)",
    hsaEstimatedLabel: "Ориент. после вычета / HSA (-30%)",
    klarnaLabel: "4 платежа по",
    viewDetails: "Характеристики и фото",
    orderModel: "Настроить и заказать",
    addStand: "Добавить стойку без сверления",
    weightLimit: "Макс. вес",
    heightLimit: "Рост пользователя",
    material: "Древесина",
    inclineRange: "Диапазон углов",
    storageProfile: "Хранение",
    whatsIncluded: "Комплектация",
    finishes: "Варианты покрытия",
    specsTitle: "Технические характеристики",
    trialBadge: "60 дней домашнего теста • 1 год гарантии",
  },
  calculatorUi: {
    ...en.calculatorUi,
    goalLabel: "Основная цель занятий",
    weightLabel: "Вес тела",
    heightLabel: "Рост",
    angleLabel: "Угол наклона доски",
    portableLabel: "Нужна складная модель для шкафа / авто?",
    netTraction: "Чистая сила вытяжения",
    bodyweightPull: "% от веса тела",
    discUnloading: "Разгрузка дисков",
    recommendedRange: "Рекомендуемый диапазон углов",
    recommendedBoard: "Подходящая модель доски",
    dailyDuration: "Рекомендуемая длительность",
    ctaOrderPrefilled: "Заказать эту конфигурацию",
    emailProtocolTitle: "Отправить мой план углов и чеклист монтажа на email",
    emailProtocolButton: "Получить план бесплатно",
    emailProtocolSuccess: "Отправлено! Проверьте вашу почту.",
  },
  orderUi: {
    ...en.orderUi,
    pageTitle: "Оформление и бронирование Профилактора Евминова (доски Евминова)",
    pageSubtitle:
      "Без риска и предоплаты на сайте. Забронируйте модель напрямую — мы подтвердим наличие, доставку (ЕС, США, Канада или мир) и вышлем официальный счёт.",
    step1: "1. Выбор доски",
    step2: "2. Доставка и опции",
    step3: "3. Контакты доставки",
    selectModel: "Выберите модель доски",
    selectFinish: "Выберите покрытие",
    selectShipping: "Способ доставки",
    shippingDirect: "Прямая доставка с производства (США 10–16 дн. / ЕС 1–2 нед., $0 доплаты)",
    shippingDirectDesc: "Лучшая цена напрямую от производителя с беспошлинным кодом HS 9506.91.",
    shippingExpress: "Экспресс со склада в Glendale, CA (1–4 рабочих дня по США)",
    shippingExpressDesc: "Быстрая застрахованная доставка UPS/FedEx по всем 50 штатам США.",
    addFreeStand: IS_CANADA
      ? "Добавить разборную напольную стойку (+$395 CAD)"
      : "Добавить разборную напольную стойку (+$275)",
    addFreeStandDesc: "Без сверления стен — идеально для съёмных квартир.",
    hsaCheckbox: "Включить детализированный инвойс и шаблон LMN для HSA/FSA или страховки",
    nameLabel: "Имя и фамилия",
    emailLabel: "Электронная почта",
    phoneLabel: "Телефон (США / ЕС / международный)",
    stateLabel: "Штат США / Страна",
    addressLabel: "Город, индекс / адрес доставки",
    notesLabel: "Рост, вес или вопросы (необязательно)",
    voiceDictate: "Надиктовать голосом",
    voiceRecording: "Идёт запись… Нажмите, чтобы остановить",
    submitReservation: "Отправить заказ и запросить ссылку на оплату",
    submitting: "Отправляем заказ…",
    stripeNotice:
      "Прямая онлайн-оплата картой (Stripe, Apple Pay, Google Pay, Klarna) подключается под американскую LLC. Отправка этой формы мгновенно бронирует доску и отправляет подтверждение с orders@evminovusa.com.",
    successTitle: "Ваше бронирование подтверждено!",
    successBody:
      "Мы отправили детали на ваш email и уведомили отдел логистики. Ожидайте подтверждение доставки в течение 1 рабочего дня.",
    orderRef: "Номер заявки",
    summaryTitle: "Ваш заказ",
    totalLabel: "Ориентировочная сумма",
    estimatedHsaLabel: "Ориент. после ~30% HSA/FSA",
    nextStep: "Далее",
    prevStep: "Назад",
  },
  chatUi: {
    ...en.chatUi,
    buttonLabel: "AI-Консультант",
    title: "AI-Консультант Evminov",
    subtitle: "Подбор 26 или 30 см, расчёт тяги, фото стены и доставка",
    placeholder: "Укажите вес, рост, задачу или вопрос…",
    welcome:
      "Здравствуйте! Напишите ваш вес, рост и задачу (поясница L4–L5, седалищный нерв, шея или клиника) — я сразу рассчитаю ширину (26 или 30 см), безопасный угол, тягу и доставку в США, Канаду или ЕС.",
    photoHint: "Прикрепить фото стены",
    send: "Отправить",
    disclaimer: "Информация носит ознакомительный характер и не заменяет консультацию врача.",
  },
  consentUi: {
    title: "Конфиденциальность и Cookies",
    body: "Мы используем обязательные cookies для работы заказа и опциональную аналитику для улучшения сайта.",
    acceptAll: "Принять Все",
    necessaryOnly: "Только Обязательные",
    customize: "Настроить",
    save: "Сохранить",
    analyticsLabel: "Аналитика (GA4 и Microsoft Clarity)",
    marketingLabel: "Маркетинг и Измерение Рекламы",
  },
  footer: {
    ...en.footer,
    tagline:
      "Оригинальные запатентованные тренажёры «Профилакторы Евминова» (доска Евминова) с 1996 года для ежедневного здоровья позвоночника в США, Канаде, Европе и Украине.",
    shopHeading: "Доски и Инструменты",
    resourcesHeading: "Статьи и Сравнения",
    legalHeading: "Политики и Безопасность",
    contactHeading: "Офис в США",
    privacy: "Политика Конфиденциальности",
    terms: "Условия Использования",
    shippingReturns: "Доставка и Возврат (60 Дней)",
    wellnessDisclaimer: "Дисклеймер Безопасности",
    welcomeQr: "Настройка и отзывы владельцев",
    cookieSettings: "Настройки Cookies",
    wellnessNotice:
      "Уведомление об оборудовании общего оздоровления: Профилакторы Evminov Spine Systems классифицируются как оборудование для общего оздоровления и укрепления спины (HTS 9506.91.0030). Информация на сайте носит образовательный характер и не предназначена для диагностики или лечения заболеваний. Перед началом занятий проконсультируйтесь с врачом.",
    rights: "Все права защищены.",
  },
  mobileDock: {
    chat: "AI-Чат",
    calc: "Угол",
    order: "Заказать",
    call: "Звонок",
  },
};

const de: SiteDictionary = {
  meta: {
    siteTitle: "Evminov Spine Systems | Geneigtes Wirbelsäulen-Dekompressionsboard",
    siteDescription:
      "Authentische handgefertigte Evminov Wirbelsäulen-Dekompressionsboards aus Karpaten-Kiefer. Sichere Niedrigwinkel-Alternative zu Inversionsbänken (8°–35°). Lieferung in die USA, Kanada & EU, 60 Tage Heimtest.",
    keywords: [
      "evminov board kaufen",
      "bandscheibenvorfall l4 l5 uebungen zuhause",
      "isg blockade loesen vs ischias",
      "osteochondrose rueckentrainer",
      "alternative zur inversionsbank",
      "wirbelsäulen dekompression zuhause",
    ],
  },
  nav: {
    products: "Boards",
    calculator: "Winkelrechner",
    compare: "Vergleich",
    conditions: "Rückenziele",
    guides: "Ratgeber",
    shipping: "EU-, US- & Weltversand",
    centers: "Tradition 1996",
    orderNow: "Board bestellen",
    callUs: "Beratung & Kontakt",
    skipToContent: "Zum Hauptinhalt springen",
    hsaToggleLabel: "HSA/FSA ~30% Steuerersparnis",
    hsaToggleActive: "Geschätzter HSA/FSA-Nettopreis (-30%)",
    hsaToggleHint: "Steuerfreie Schätzung mit ärztlichem LMN (USA)",
  },
  hero: {
    badge: "Patentiert seit 1996 • EU-Direktversand (1–2 Wo., $0 Aufpreis), USA & Kanada",
    title: "Kontrollierte geneigte Wirbelsäulen-Dekompression",
    titleHighlight: "Ohne kopfüber zu hängen",
    subtitle:
      "Handgefertigte Boards aus resonanter Karpaten-Kiefer für sanfte Wirbelsäulen-Entlastung bei 8°–35° und tiefes Rückenmuskel-Training in 10 Minuten täglich. Kein Blutstau im Kopf, keine Knöchelbelastung.",
    ctaPrimary: "Konfigurieren & Bestellen",
    ctaSecondary: "Winkel berechnen",
    trustItems: [
      "US-Patent 6,869,387 B2 & EU-Patent EP 1 038 512 B1",
      "Glisson-Schlinge für die Halswirbelsäule gratis enthalten",
      "60 Tage Heimtest & 1 Jahr Rahmengarantie",
      "Zollfreier EU-Direktversand (HS 9506.91) oder US-Express",
    ],
    startingFrom: "Ab",
    klarnaNote: "4 zinsfreie Raten alle 2 Wochen ab",
    hsaSavedNote: "Geschätzter Nettobetrag nach ~30% HSA/FSA-Ersparnis",
  },
  sections: {
    calculatorTitle: "Interaktiver biomechanischer Winkel- & Board-Größenrechner",
    calculatorSubtitle:
      "Geben Sie Gewicht, Körpergröße und Ziel ein, um die exakte Zugkraft (F = W × sin θ − Reibung), den sicheren Startwinkel und die ideale Evminov-Board-Größe zu berechnen.",
    catalogTitle: IS_CANADA
      ? "Zerlegbare Evminov Boards & Offizielles Zubehör — Kanada (CAD)"
      : "Zerlegbare Evminov Boards & Offizielles Zubehör (USD)",
    catalogSubtitle: IS_CANADA
      ? "Vergleichen Sie die zerlegbaren 3-teiligen (230–245 cm) und 2-teiligen Evminov Boards in 26 cm Standard oder 30 cm Breite plus 6 Original-Zubehörteile inklusive Glisson-Schlinge."
      : "Vergleichen Sie die zerlegbaren 3-teiligen (230–245 cm) und 2-teiligen Evminov Boards in 26 cm Standard oder 30 cm Breite plus 6 Original-Zubehörteile mit Glisson-Schlinge, Wandkit & Einzelrechnung.",
    compareTitle: "Evminov Board vs. Inversionsbänke, Rückendehner & Kliniken",
    compareSubtitle:
      "Warum Rückenspezialisten und Kraftsportler unterstützte Niedrigwinkel-Traktion (8°–35°) dem Kopfüberhängen bei 90° vorziehen.",
    conditionsTitle: "Gezielte Wirbelsäulen-Wellnessprogramme nach Ziel",
    conditionsSubtitle:
      "Entdecken Sie abgestimmte Niedrigwinkel-Routinen für Lendenwirbel-Komfort, Ischias-Entlastung, sportliche Regeneration, Bürohaltung und Jugend-Ausrichtung.",
    videosTitle: "Offizielle Evminov-Methode & Wandmontage-Videos",
    videosSubtitle:
      "Echte Demonstrationen vom offiziellen Evminov-USA-Kanal (@evminoviusa). Videos laden erst beim Klick für maximale Seitengeschwindigkeit.",
    galleryTitle: "20 Authentische Evminov-Übungsprotokolle",
    gallerySubtitle:
      "Sanfte Bewegungen mit geringer Amplitude bei vollständig gestützter und entlasteter Wirbelsäule auf der federnden Holzfläche.",
    patentsTitle: "30 Jahre Tradition & Internationale Patente (Seit 1996)",
    patentsSubtitle:
      "Geschützt in den USA, der Europäischen Union, bei der WIPO/PCT und in der Ukraine — entwickelt von Wjatscheslaw Ewminow für tägliche Wirbelsäulenhygiene.",
    shippingTitle: "Direkter versicherter Versand in die EU (1–2 Wo.), USA & weltweit",
    shippingSubtitle:
      "Zollfreier EU-Direktversand (1–2 Wochen, $0 Aufpreis, HS 9506.91), US-Lager in Glendale, Kalifornien (1–4 Werktage) oder weltweiter Luftkurier (+$65 USD).",
    guidesTitle: "Evidenzbasierte Wirbelsäulen-Ratgeber & Wissen",
    guidesSubtitle:
      "Fundierte biomechanische Analysen zu Inversionsbank-Sicherheit, Bandscheiben-Hydratation, Regeneration nach schwerem Heben, Bürohaltung und Montage.",
    faqTitle: "Häufig gestellte Fragen",
    faqSubtitle:
      "Klare Antworten zu Wandmontage (Beton, Mauerwerk & 16\"-Holzständer), freistehendem Ständer, Rechnungen, Lieferzeiten und Kontraindikationen.",
    finalCtaTitle: "Bereit für 10 Minuten tägliche Rückenentlastung zuhause?",
    finalCtaSubtitle:
      "Konfigurieren Sie Ihr Evminov Board mit passender Größe, wählen Sie EU-Direktversand ($0 Aufpreis) oder Kalifornien-Express und erhalten Sie eine detaillierte Rechnung.",
    finalCtaButton: "Evminov Board reservieren",
  },
  productUi: {
    directPriceLabel: "EU-Direkt- / Werkstattversand",
    usExpressLabel: "Kalifornien-Lager Express (USA, 1–4 Tage)",
    hsaEstimatedLabel: "Gesch. HSA/FSA Netto (-30%)",
    klarnaLabel: "4 zweiwöchentliche Raten à",
    viewDetails: "Alle Daten & Galerie",
    orderModel: "Konfigurieren & Bestellen",
    addStand: "Bohrfreien Ständer hinzufügen",
    weightLimit: "Max. Traglast",
    heightLimit: "Körpergröße",
    material: "Holzart",
    inclineRange: "Neigungsbereich",
    storageProfile: "Platzbedarf",
    whatsIncluded: "Lieferumfang",
    finishes: "Verfügbare Oberflächen",
    specsTitle: "Technische Daten",
    trialBadge: "60 Tage Heimtest • 1 Jahr Rahmengarantie",
  },
  calculatorUi: {
    goalLabel: "Primäres Rückenziel",
    weightLabel: "Körpergewicht",
    heightLabel: "Körpergröße",
    angleLabel: "Neigungswinkel",
    portableLabel: "Kompaktes Klapp- / Reisemodell benötigt?",
    netTraction: "Netto-Axialzugkraft",
    bodyweightPull: "Anteil am Körpergewicht",
    discUnloading: "Axiale Entlastung",
    recommendedRange: "Empfohlener Winkelbereich",
    recommendedBoard: "Passendes Evminov-Modell",
    dailyDuration: "Empfohlene Tagesdauer",
    ctaOrderPrefilled: "Exakt diese Konfiguration bestellen",
    emailProtocolTitle: "Meinen Winkelplan + Montage-Checkliste per E-Mail senden",
    emailProtocolPlaceholder: "sie@beispiel.de",
    emailProtocolButton: "Plan kostenlos senden",
    emailProtocolSuccess: "Gesendet! Prüfen Sie Ihr Postfach für Ihr persönliches Evminov-Protokoll.",
  },
  orderUi: {
    pageTitle: "Evminov Board konfigurieren & reservieren",
    pageSubtitle:
      "Kein Vorauszahlungsrisiko. Reservieren Sie Ihr Board direkt bei unserem Team — wir bestätigen Bestand, Versandart (EU-Direkt, US-Express oder Weltweit-Luftkurier) und senden Ihnen Ihren sicheren Zahlungslink.",
    step1: "1. Board wählen",
    step2: "2. Versand & Extras",
    step3: "3. Lieferdaten",
    selectModel: "Board-Modell wählen",
    selectFinish: "Holzoberfläche wählen",
    selectShipping: "Versandart",
    shippingDirect: "EU-Direkt- / Werkstattversand (1–2 Wochen EU / ~2 Wo. USA, $0 Aufpreis)",
    shippingDirectDesc: "Bestes Preis-Leistungs-Verhältnis — zollfreier EU–Ukraine-Ursprung (HS 9506.91).",
    shippingExpress: "US-Lager Express (Glendale, CA 1–4 T.) / Weltweit Luftkurier (+$65 USD)",
    shippingExpressDesc: "Schneller versicherter UPS/FedEx-Versand in den USA oder weltweiter Prioritäts-Luftkurier.",
    addFreeStand: IS_CANADA
      ? "Zerlegbaren freistehenden Leiterständer hinzufügen (+$395 CAD)"
      : "Zerlegbaren freistehenden Leiterständer hinzufügen (+$275)",
    addFreeStandDesc: "Kein Bohren in Wände erforderlich — ideal für Mietwohnungen.",
    hsaCheckbox: "Aufgeschlüsselte Wellness-Geräte-Rechnung & LMN-Leitfaden für HSA/FSA beilegen",
    nameLabel: "Vollständiger Name",
    emailLabel: "E-Mail-Adresse",
    phoneLabel: "Telefonnummer (USA / International)",
    stateLabel: "US-Bundesstaat / Land",
    addressLabel: "Stadt, PLZ / Lieferadresse",
    notesLabel: "Körpergröße, Gewicht oder Fragen (Optional)",
    voiceDictate: "Per Sprache diktieren",
    voiceRecording: "Aufnahme läuft… Zum Stoppen klicken",
    submitReservation: "Bestellung absenden & Zahlungslink anfordern",
    submitting: "Bestellung wird gesendet…",
    stripeNotice:
      "Die direkte Online-Kartenzahlung (Stripe, Apple Pay, Google Pay, Klarna) wird derzeit für unsere US-LLC finalisiert. Mit dem Absenden dieses Formulars reservieren Sie Ihr gewähltes Modell sofort und erhalten eine Bestätigung samt Zahlungslink von orders@evminovusa.com.",
    successTitle: "Ihre Evminov-Reservierung ist bestätigt!",
    successBody:
      "Wir haben eine Bestätigung an Ihre E-Mail gesendet und unser Versandteam in Glendale, CA benachrichtigt. Sie erhalten Versandbestätigung und Zahlungslink innerhalb von 1 Werktag.",
    orderRef: "Referenznummer",
    summaryTitle: "Bestellübersicht",
    totalLabel: "Geschätzte Gesamtsumme",
    estimatedHsaLabel: "Gesch. Netto nach ~30% HSA/FSA",
    nextStep: "Weiter",
    prevStep: "Zurück",
  },
  chatUi: {
    buttonLabel: "KI-Rückenberater",
    title: "Evminov KI-Wirbelsäulenberater",
    subtitle: "26 vs. 30 cm Breitenwahl, Zugkraft, Wandfoto & EU/US-Versand",
    placeholder: "Gewicht, Größe, Ziel oder Frage eingeben…",
    welcome:
      "Hallo! Nennen Sie mir Gewicht, Körpergröße und Ihr Ziel (z. B. L4–L5, Ischias, Nacken oder Praxis) — ich berechne direkt Ihre Breite (26 vs. 30 cm), den Startwinkel, die Zugkraft und den Versand in die EU, USA oder nach Kanada.",
    photoHint: "Wand- oder Raumfoto anhängen",
    send: "Senden",
    disclaimer: "Nur allgemeine Wellness-Hinweise — keine medizinische Diagnose.",
  },
  consentUi: {
    title: "Datenschutz & Cookie-Einstellungen",
    body: "Wir verwenden notwendige Cookies für Ihre Bestellkonfiguration sowie optionale Analysen zur Verbesserung von Geschwindigkeit und Nutzererlebnis. Sie können Ihre Wahl jederzeit ändern.",
    acceptAll: "Alle akzeptieren",
    necessaryOnly: "Nur notwendige",
    customize: "Anpassen",
    save: "Einstellungen speichern",
    analyticsLabel: "Analyse (GA4 & Microsoft Clarity)",
    marketingLabel: "Marketing & Werbemessung",
  },
  footer: {
    tagline:
      "Authentische patentierte Evminov geneigte Wirbelsäulen-Dekompressionsboards. Seit 1996 für sichere tägliche Rückenpflege in den USA, Kanada, Europa und der Ukraine.",
    shopHeading: "Boards & Tools",
    resourcesHeading: "Ratgeber & Vergleiche",
    legalHeading: "Richtlinien & Sicherheit",
    contactHeading: "US-Logistikzentrum",
    privacy: "Datenschutzerklärung",
    terms: "Nutzungsbedingungen",
    shippingReturns: "Versand & 60-Tage-Rückgabe",
    wellnessDisclaimer: "Wellness- & Sicherheitshinweis",
    welcomeQr: "Montage- & Bewertungs-Hub",
    cookieSettings: "Cookie-Einstellungen",
    wellnessNotice:
      "Hinweis zu allgemeinem Wellness-Equipment: Evminov Spine Systems Boards sind als allgemeines Wellness- und Wirbelsäulen-Trainingsgerät (HTS 9506.91.0030) klassifiziert. Die Informationen auf dieser Website dienen ausschließlich Bildungszwecken und sind nicht dazu bestimmt, Krankheiten zu diagnostizieren, zu behandeln, zu heilen oder zu verhindern. Konsultieren Sie vor Beginn eines neuen Trainings- oder Traktionsprogramms einen zugelassenen Arzt, insbesondere bei akuten Wirbelsäulenverletzungen oder schweren Vorerkrankungen.",
    rights: "Alle Rechte vorbehalten.",
  },
  mobileDock: {
    chat: "KI-Hilfe",
    calc: "Winkel",
    order: "Bestellen",
    call: "Anrufen",
  },
};

const pl: SiteDictionary = {
  meta: {
    siteTitle: "Evminov Spine Systems | Deska Jewminowa do Odciążenia Kręgosłupa",
    siteDescription:
      "Oryginalna Deska Jewminowa (Profilaktor Jewminowa) z sosny karpackiej do odciążenia kręgosłupa pod kątem 8°–35° z głową w górze. Bezpośrednia wysyłka do UE (1–2 tygodnie, bez cła) i USA, 60 dni testu w domu.",
    keywords: [
      "deska jewminowa",
      "profilaktor jewminowa",
      "odciążenie kręgosłupa w domu",
      "alternatywa dla ławki inwersyjnej",
      "rwa kulszowa ćwiczenia na desce",
      "dyskopatia l4 l5 ćwiczenia w domu",
    ],
  },
  nav: {
    products: "Deski",
    calculator: "Kalkulator kąta",
    compare: "Porównanie",
    conditions: "Cele kręgosłupa",
    guides: "Poradniki",
    shipping: "Wysyłka Polska, UE i USA",
    centers: "Dziedzictwo 1996",
    orderNow: "Zamów deskę",
    callUs: "Zadzwoń do nas",
    skipToContent: "Przejdź do głównej treści",
    hsaToggleLabel: "HSA/FSA ~30% oszczędności",
    hsaToggleActive: "Szacowana cena netto HSA/FSA (-30%)",
    hsaToggleHint: "Szacunek przed opodatkowaniem z LMN (USA)",
  },
  hero: {
    badge: "Patent od 1996 • Wysyłka do UE (1–2 tyg., $0 dopłaty), USA i Kanady",
    title: "Kontrolowane odciążenie kręgosłupa pod kątem 8°–35°",
    titleHighlight: "z głową w górze — bez wiszenia do góry nogami",
    subtitle:
      "Ręcznie wykonywane deski z rezonującej sosny karpackiej do łagodnej dekompresji kręgosłupa oraz wzmacniania głębokich mięśni przykręgosłupowych w 10 minut dziennie. Zero napływu krwi do głowy, zero obciążenia kostek.",
    ctaPrimary: "Skonfiguruj i zamów deskę",
    ctaSecondary: "Oblicz swój kąt",
    trustItems: [
      "Patent USA 6,869,387 B2 i Patent UE EP 1 038 512 B1",
      "Pętla Glissona do szyi gratis w zestawie",
      "60 dni testu w domu i 1 rok gwarancji na ramę",
      "Wysyłka EU Direct (bezcłowa HS 9506.91) lub Ekspres USA",
    ],
    startingFrom: "Już od",
    klarnaNote: "4 nieoprocentowane raty co 2 tygodnie od",
    hsaSavedNote: "Szac. koszt netto po ~30% uldze HSA/FSA (USA)",
  },
  sections: {
    calculatorTitle: "Interaktywny kalkulator biomechaniczny kąta i rozmiaru deski",
    calculatorSubtitle:
      "Wpisz swoją wagę, wzrost i cel, aby obliczyć siłę trakcji (F = W × sin θ − tarcie), bezpieczny kąt początkowy oraz idealny model Deski Jewminowa.",
    catalogTitle: IS_CANADA
      ? "Składane Deski Jewminowa i akcesoria — Kanada (CAD)"
      : "Składane Deski Jewminowa i oficjalne akcesoria (USD)",
    catalogSubtitle: IS_CANADA
      ? "Porównaj rozkładane 3-częściowe (230–245 cm) i 2-częściowe („Szczoteczka dla Kręgosłupa”) Deski Jewminowa o szerokości 26 cm Standard lub 30 cm Szeroka oraz 8 oryginalnych akcesoriów."
      : "Porównaj rozkładane 3-częściowe (230–245 cm) i 2-częściowe („Szczoteczka dla Kręgosłupa”) Deski Jewminowa w szerokości 26 cm Standard lub 30 cm Szeroka oraz 8 akcesoriów z pętlą Glissona i zestawem montażowym.",
    compareTitle: "Deska Jewminowa vs. ławki inwersyjne, rozciągacze i gabinety",
    compareSubtitle:
      "Zobacz, dlaczego specjaliści i sportowcy wybierają podparte odciążenie pod kątem 8°–35° z głową w górze zamiast wiszenia pod kątem 90°.",
    conditionsTitle: "Ukierunkowane programy wellness dla kręgosłupa",
    conditionsSubtitle:
      "Poznaj programy łagodnego odciążenia dla sztywności lędźwi, komfortu przy rwie kulszowej, regeneracji sportowej, ergonomii biurowej i postawy młodzieży.",
    videosTitle: "Oficjalna Metoda Jewminowa i filmy z montażu",
    videosSubtitle:
      "Obejrzyj autentyczne materiały z kanału Evminov USA (@evminoviusa). Wideo ładują się po kliknięciu dla maksymalnej szybkości strony.",
    galleryTitle: "20 autentycznych programów ćwiczeń Jewminowa",
    gallerySubtitle:
      "Ruchy o małej amplitudzie wykonywane przy pełnym podparciu i odciążeniu kręgosłupa na sprężystej płycie z sosny karpackiej.",
    patentsTitle: "30 lat tradycji i międzynarodowe patenty (od 1996 roku)",
    patentsSubtitle:
      "Ochrona patentowa w USA, Unii Europejskiej, WIPO/PCT oraz w Ukrainie — stworzone przez Wiaczesława Jewminowa do codziennej higieny kręgosłupa.",
    shippingTitle: "Ubezpieczona wysyłka bezpośrednia do UE, USA, Kanady i na świat",
    shippingSubtitle:
      "Wysyłka EU Direct (1–2 tygodnie, $0 dopłaty, bezcłowe pochodzenie UE–Ukraina HS 9506.91), Ekspres z Glendale w Kalifornii (1–4 dni w USA) lub kurier lotniczy na cały świat (+$65 USD / +$90 CAD).",
    guidesTitle: "Rzetelne poradniki biomechaniczne o kręgosłupie",
    guidesSubtitle:
      "Szczegółowe analizy bezpieczeństwa ławek inwersyjnych, nawodnienia krążków międzykręgowych, regeneracji sportowców, postawy przy biurku i montażu domowego.",
    faqTitle: "Najczęściej zadawane pytania",
    faqSubtitle:
      "Konkretne odpowiedzi na temat montażu na ścianach (beton, cegła lub drewno), stojaka wolnostojącego bez wiercenia, faktur imiennych / HSA, wysyłki EU Direct i przeciwwskazań.",
    finalCtaTitle: "Gotowy na 10 minut codziennej ulgi dla kręgosłupa w domu?",
    finalCtaSubtitle:
      "Skonfiguruj swoją Deskę Jewminowa z dopasowaniem rozmiaru, wybierz bezpłatną wysyłkę EU Direct lub Ekspres z Kalifornii i odbierz szczegółową fakturę.",
    finalCtaButton: "Zarezerwuj swoją Deskę Jewminowa",
  },
  productUi: {
    directPriceLabel: "Wysyłka bezpośrednia (UE / warsztat)",
    usExpressLabel: "Ekspres z magazynu w Kalifornii (1–4 dni)",
    hsaEstimatedLabel: "Szac. netto HSA/FSA (-30%)",
    klarnaLabel: "4 raty co 2 tygodnie po",
    viewDetails: "Dane techniczne i galeria",
    orderModel: "Skonfiguruj i zamów",
    addStand: "Dodaj stojak bez wiercenia",
    weightLimit: "Maks. obciążenie",
    heightLimit: "Wzrost użytkownika",
    material: "Drewno",
    inclineRange: "Zakres kątów",
    storageProfile: "Wymiary po złożeniu",
    whatsIncluded: "W zestawie",
    finishes: "Dostępne wykończenia",
    specsTitle: "Specyfikacja techniczna",
    trialBadge: "60 dni testu w domu • 1 rok gwarancji",
  },
  calculatorUi: {
    goalLabel: "Główny cel dla kręgosłupa",
    weightLabel: "Masa ciała",
    heightLabel: "Wzrost",
    angleLabel: "Kąt nachylenia",
    portableLabel: "Potrzebujesz modelu składanego / podróżnego?",
    netTraction: "Siła trakcji osiowej netto",
    bodyweightPull: "Udział masy ciała",
    discUnloading: "Redukcja obciążenia osiowego",
    recommendedRange: "Zalecany zakres kątów",
    recommendedBoard: "Najlepszy model Deski Jewminowa",
    dailyDuration: "Sugerowany czas sesji",
    ctaOrderPrefilled: "Zamów dokładnie ten zestaw",
    emailProtocolTitle: "Wyślij mój plan kątów + listę kontrolną montażu na e-mail",
    emailProtocolPlaceholder: "twoj@przyklad.pl",
    emailProtocolButton: "Wyślij darmowy plan",
    emailProtocolSuccess: "Wysłano! Sprawdź skrzynkę, aby odebrać swój spersonalizowany program Jewminowa.",
  },
  orderUi: {
    pageTitle: "Skonfiguruj i zarezerwuj swoją Deskę Jewminowa",
    pageSubtitle:
      "Zero ryzyka z góry. Zarezerwuj deskę bezpośrednio w naszym zespole — potwierdzimy dostępność, wysyłkę (EU Direct 1–2 tyg., Ekspres USA lub Kurier Lotniczy) i prześlemy bezpieczny link do płatności.",
    step1: "1. Wybierz deskę",
    step2: "2. Wysyłka i dodatki",
    step3: "3. Dane dostawy",
    selectModel: "Wybierz model deski",
    selectFinish: "Wybierz wykończenie drewna",
    selectShipping: "Sposób wysyłki",
    shippingDirect: "Wysyłka bezpośrednia UE / warsztat (1–2 tyg. UE / ~2 tyg. USA, $0 dopłaty)",
    shippingDirectDesc: "Najlepsza cena — bezcłowe pochodzenie UE–Ukraina (HS 9506.91), wysyłka bezpośrednia z warsztatu.",
    shippingExpress: "Ekspres USA (Glendale, CA 1–4 dni) / Kurier lotniczy świat (+$65 USD)",
    shippingExpressDesc: "Szybka ubezpieczona wysyłka UPS/FedEx w USA lub priorytetowy kurier lotniczy na cały świat.",
    addFreeStand: IS_CANADA
      ? "Dodaj rozkładany stojak wolnostojący (+$395 CAD)"
      : "Dodaj rozkładany stojak wolnostojący (+$275)",
    addFreeStandDesc: "Bez wiercenia w ścianach — idealny do mieszkań wynajmowanych.",
    hsaCheckbox: "Dołącz szczegółową fakturę imienną (UE) oraz wzór LMN dla HSA/FSA (USA)",
    nameLabel: "Imię i nazwisko",
    emailLabel: "Adres e-mail",
    phoneLabel: "Numer telefonu (Międzynarodowy / USA)",
    stateLabel: "Kraj / Stan USA / Prowincja",
    addressLabel: "Miasto, kod pocztowy i adres dostawy",
    notesLabel: "Wzrost, waga lub pytania (opcjonalnie)",
    voiceDictate: "Dyktuj głosem",
    voiceRecording: "Nagrywanie… Kliknij, aby zatrzymać",
    submitReservation: "Wyślij zamówienie i poproś o link do płatności",
    submitting: "Wysyłanie zamówienia…",
    stripeNotice:
      "Bezpośrednie płatności kartą online (Stripe, Apple Pay, Google Pay, Klarna) są finalizowane dla naszej spółki LLC w USA. Wysłanie formularza natychmiast rezerwuje wybraną deskę i wysyła potwierdzenie z orders@evminovusa.com.",
    successTitle: "Twoja Rezerwacja Deski Jewminowa Jest Potwierdzona!",
    successBody:
      "Wysłaliśmy podsumowanie na Twój e-mail i powiadomiliśmy zespół logistyczny w Glendale, CA. Potwierdzenie wysyłki i link do płatności otrzymasz w ciągu 1 dnia roboczego.",
    orderRef: "Numer Referencyjny",
    summaryTitle: "Podsumowanie Zamówienia",
    totalLabel: "Szacowana Suma",
    estimatedHsaLabel: "Szac. Netto po ~30% HSA/FSA",
    nextStep: "Dalej",
    prevStep: "Wstecz",
  },
  chatUi: {
    buttonLabel: "Zapytaj Asystenta",
    title: "Asystent AI Kręgosłupa Evminov",
    subtitle: "Dobór 26 vs 30 cm, siła ciągu, foto ściany i wysyłka UE/USA",
    placeholder: "Podaj wagę, wzrost, cel lub pytanie…",
    welcome:
      "Cześć! Podaj wagę, wzrost i cel (np. L4–L5, rwa kulszowa, szyja lub gabinet) — od razu dobiorę szerokość deski (26 vs 30 cm), bezpieczny kąt, odciążenie i dostawę do Polski (1–2 tyg., $0 dopłaty), UE, USA lub Kanady.",
    photoHint: "Dołącz zdjęcie ściany lub pokoju",
    send: "Wyślij",
    disclaimer: "Wyłącznie ogólne wskazówki wellness — nie stanowi diagnozy medycznej.",
  },
  consentUi: {
    title: "Prywatność i Ustawienia Cookies",
    body: "Używamy niezbędnych plików cookie do obsługi konfiguratora zamówienia oraz opcjonalnej analityki w celu poprawy szybkości strony. Wybór możesz zmienić w dowolnym momencie.",
    acceptAll: "Akceptuj Wszystkie",
    necessaryOnly: "Tylko Niezbędne",
    customize: "Dostosuj",
    save: "Zapisz Ustawienia",
    analyticsLabel: "Analityka (GA4 i Microsoft Clarity)",
    marketingLabel: "Marketing i Pomiar Reklam",
  },
  footer: {
    tagline:
      "Oryginalne, opatentowane Deski Jewminowa do odciążenia kręgosłupa pod kątem 8°–35° z głową w górze. Od 1996 roku dla bezpiecznej higieny kręgosłupa w Polsce, UE, USA, Kanadzie i Ukrainie.",
    shopHeading: "Deski i Narzędzia",
    resourcesHeading: "Poradniki i Porównania",
    legalHeading: "Polityki i Bezpieczeństwo",
    contactHeading: "Centrum Operacyjne USA",
    privacy: "Polityka Prywatności",
    terms: "Regulamin",
    shippingReturns: "Wysyłka i Zwroty 60 Dni",
    wellnessDisclaimer: "Nota o Bezpieczeństwie Wellness",
    welcomeQr: "Instrukcja i Opinie Właścicieli",
    cookieSettings: "Ustawienia Cookies",
    wellnessNotice:
      "Informacja o sprzęcie ogólnego wellness: Deski Evminov Spine Systems są klasyfikowane jako sprzęt General Wellness & Spine Conditioning Equipment (HTS 9506.91.0030). Treści w serwisie mają charakter edukacyjny i nie służą diagnozowaniu ani leczeniu chorób. Przed rozpoczęciem ćwiczeń skonsultuj się z lekarzem.",
    rights: "Wszelkie prawa zastrzeżone.",
  },
  mobileDock: {
    chat: "Czat AI",
    calc: "Kąt",
    order: "Zamów",
    call: "Zadzwoń",
  },
};

const nl: SiteDictionary = {
  meta: {
    siteTitle: "Evminov Spine Systems | Hellend Evminov Rugdecompressiebord",
    siteDescription:
      "Origineel handgemaakt Evminov-bord van Karpatisch grenen voor hellende wervelkolomdecompressie onder 8°–35° met het hoofd omhoog. EU Direct levering (1–2 weken, invoerrechtvrij) en 60 dagen thuisproef.",
    keywords: [
      "evminov bord kopen",
      "rugdecompressie thuis",
      "alternatief voor inversietafel",
      "ischias oefeningen thuis",
      "hernia l4 l5 oefeningen",
      "evminov rugdecompressiebord",
    ],
  },
  nav: {
    products: "Borden",
    calculator: "Hoekcalculator",
    compare: "Vergelijk",
    conditions: "Rugdoelen",
    guides: "Gidsen",
    shipping: "NL, EU & VS verzending",
    centers: "Erfgoed 1996",
    orderNow: "Bord bestellen",
    callUs: "Bel ons",
    skipToContent: "Direct naar hoofdinhoud",
    hsaToggleLabel: "HSA/FSA ~30% belastingvoordeel",
    hsaToggleActive: "Geschatte HSA/FSA-nettoprijs (-30%)",
    hsaToggleHint: "Schatting vóór belasting met LMN (VS)",
  },
  hero: {
    badge: "Gepatenteerd sinds 1996 • EU Direct (1–2 wk, $0 toeslag), VS & Canada",
    title: "Hellende wervelkolomdecompressie onder 8°–35°",
    titleHighlight: "met het hoofd omhoog — zonder ondersteboven hangen",
    subtitle:
      "Handgemaakte borden van veerkrachtig Karpatisch grenen voor milde rugontlasting en diepe rompspieren in 10 minuten per dag. Geen bloedstuwing naar het hoofd, geen belasting van de enkels.",
    ctaPrimary: "Bord configureren & bestellen",
    ctaSecondary: "Bereken uw hoek",
    trustItems: [
      "VS-patent 6,869,387 B2 & EU-patent EP 1 038 512 B1",
      "Gratis Glisson-neklus meegeleverd",
      "60 dagen thuis proberen & 1 jaar framegarantie",
      "EU Direct (1–2 weken, HS 9506.91 invoerrechtvrij) of VS Express",
    ],
    startingFrom: "Vanaf",
    klarnaNote: "4 rentevrije tweewekelijkse termijnen vanaf",
    hsaSavedNote: "Geschat netto na ~30% HSA/FSA-voordeel (VS)",
  },
  sections: {
    calculatorTitle: "Interactieve biomechanische hoek- & maatcalculator",
    calculatorSubtitle:
      "Vul uw gewicht, lengte en doel in om de exacte trekkracht (F = W × sin θ − wrijving), veilige starthoek en het ideale Evminov-bord te berekenen.",
    catalogTitle: IS_CANADA
      ? "Inklapbare Evminov-borden & accessoires — Canada (CAD)"
      : "Inklapbare Evminov-borden & officiële accessoires (USD)",
    catalogSubtitle: IS_CANADA
      ? "Vergelijk demonteerbare 3-delige (230–245 cm) en 2-delige (\"Tandenborstel voor de Wervelkolom\") Evminov-borden in 26 cm Standaard of 30 cm Breed plus 8 officiële accessoires."
      : "Vergelijk demonteerbare 3-delige (230–245 cm) en 2-delige (\"Tandenborstel voor de Wervelkolom\") Evminov-borden in 26 cm Standaard of 30 cm Breed plus 8 accessoires inclusief gratis Glisson-neklus.",
    compareTitle: "Evminov-bord vs. inversietafels, back stretchers & klinieken",
    compareSubtitle:
      "Ontdek waarom rugspecialisten en krachtsporters kiezen voor ondersteunde hellende decompressie (8°–35°) in plaats van 90° ondersteboven hangen.",
    conditionsTitle: "Gerichte rugwellness-programma's per doel",
    conditionsSubtitle:
      "Ontdek milde hellende routines voor onderrugstijfheid, ischiascomfort, sportherstel, bureauhouding en jeugdhouding.",
    videosTitle: "Officiële Evminov-methode & wandmontage-video's",
    videosSubtitle:
      "Bekijk echte demonstraties van het Evminov USA-kanaal (@evminoviusa). Video's laden pas bij klikken voor maximale snelheid.",
    galleryTitle: "20 authentieke Evminov-oefenprotocollen",
    gallerySubtitle:
      "Bewegingen met kleine amplitude terwijl de wervelkolom ondersteund en ontlast wordt op het veerkrachtige houten bord.",
    patentsTitle: "30 jaar traditie & internationale patenten (sinds 1996)",
    patentsSubtitle:
      "Beschermd in de Verenigde Staten, de Europese Unie, WIPO/PCT en Oekraïne — ontwikkeld door Vjatsjeslav Evminov voor dagelijkse rugverzorging.",
    shippingTitle: "Verzekerde verzending naar EU (1–2 wk), alle 50 VS-staten, Canada & wereldwijd",
    shippingSubtitle:
      "EU Direct verzending (1–2 weken, $0 toeslag, invoerrechtvrije EU-Oekraïne-oorsprong HS 9506.91), CA Express vanuit Glendale, CA (1–4 werkdagen in de VS) of wereldwijde luchtkoerier (+$65 USD / +$90 CAD).",
    guidesTitle: "Biomechanische ruggidsen & kennisbank",
    guidesSubtitle:
      "Diepgaande analyses over veiligheid van inversietafels, tussenwervelschijf-hydratatie, sportherstel, bureau-ergonomie en wandmontage.",
    faqTitle: "Veelgestelde vragen",
    faqSubtitle:
      "Duidelijke antwoorden over wandmontage (baksteen, beton of hout), vrijstaande standaard zonder boren, EU Direct-verzending, factuur op naam / HSA en contra-indicaties.",
    finalCtaTitle: "Klaar voor 10 minuten dagelijkse rugverlichting thuis?",
    finalCtaSubtitle:
      "Configureer uw Evminov-bord op maat, kies voor EU Direct ($0 toeslag) of California Express en ontvang direct uw gespecificeerde factuur.",
    finalCtaButton: "Reserveer uw Evminov-bord",
  },
  productUi: {
    directPriceLabel: "Directe werkplaats- / EU-levering",
    usExpressLabel: "Californië Magazijn Express (1–4 dgn)",
    hsaEstimatedLabel: "Geschat HSA/FSA netto (-30%)",
    klarnaLabel: "4 tweewekelijkse termijnen van",
    viewDetails: "Specificaties & galerij",
    orderModel: "Configureren & bestellen",
    addStand: "Boorvrije standaard toevoegen",
    weightLimit: "Max. belasting",
    heightLimit: "Lengte gebruiker",
    material: "Houtsoort",
    inclineRange: "Hellingsbereik",
    storageProfile: "Opbergmaat",
    whatsIncluded: "In de doos",
    finishes: "Beschikbare afwerkingen",
    specsTitle: "Technische specificaties",
    trialBadge: "60 dagen thuisproef • 1 jaar garantie",
  },
  calculatorUi: {
    goalLabel: "Primair rugdoel",
    weightLabel: "Lichaamsgewicht",
    heightLabel: "Lichaamslengte",
    angleLabel: "Hellingshoek",
    portableLabel: "Compact inklapbaar / reismodel nodig?",
    netTraction: "Netto axiale trekkracht",
    bodyweightPull: "Percentage lichaamsgewicht",
    discUnloading: "Axiale drukvermindering",
    recommendedRange: "Aanbevolen hoekbereik",
    recommendedBoard: "Best passende Evminov-bord",
    dailyDuration: "Aanbevolen dagelijkse duur",
    ctaOrderPrefilled: "Bestel deze exacte configuratie",
    emailProtocolTitle: "Mail mijn hoekplan + montage-checklist",
    emailProtocolPlaceholder: "jij@voorbeeld.nl",
    emailProtocolButton: "Gratis plan verzenden",
    emailProtocolSuccess: "Verzonden! Controleer uw inbox voor uw persoonlijke Evminov-protocol.",
  },
  orderUi: {
    pageTitle: "Configureer & reserveer uw Evminov-bord",
    pageSubtitle:
      "Geen risico vooraf. Reserveer rechtstreeks bij ons team — wij bevestigen voorraad, verzending (EU Direct 1–2 wk, VS Express of wereldwijde luchtkoerier) en sturen uw beveiligde betaallink.",
    step1: "1. Kies bord",
    step2: "2. Verzending & extra's",
    step3: "3. Bezorggegevens",
    selectModel: "Selecteer model",
    selectFinish: "Kies houtafwerking",
    selectShipping: "Verzendmethode",
    shippingDirect: "EU Direct / werkplaatsverzending (1–2 weken EU / ~2 wkn VS, $0 toeslag)",
    shippingDirectDesc: "Beste prijs — invoerrechtvrije EU-Oekraïne-oorsprong (HS 9506.91), rechtstreeks uit onze meesterwerkplaats.",
    shippingExpress: "VS Express (Glendale, CA 1–4 dgn) / wereldwijde luchtkoerier (+$65 USD)",
    shippingExpressDesc: "Snelle verzekerde UPS/FedEx-verzending in de VS of prioritaire wereldwijde luchtkoerier.",
    addFreeStand: IS_CANADA
      ? "Voeg demonteerbare vrijstaande ladderstandaard toe (+$395 CAD)"
      : "Voeg demonteerbare vrijstaande ladderstandaard toe (+$275)",
    addFreeStandDesc: "Geen gaten boren in muren — ideaal voor huurwoningen.",
    hsaCheckbox: "Voeg gespecificeerde factuur op naam (EU) en LMN-gids voor HSA/FSA (VS) toe",
    nameLabel: "Volledige naam",
    emailLabel: "E-mailadres",
    phoneLabel: "Telefoonnummer (Internationaal / VS)",
    stateLabel: "Land / VS-Staat / Provincie",
    addressLabel: "Plaats, postcode & bezorgadres",
    notesLabel: "Lengte, gewicht of vragen (optioneel)",
    voiceDictate: "Inspreken met stem",
    voiceRecording: "Opname loopt… Klik om te stoppen",
    submitReservation: "Bestelling verzenden & betaallink aanvragen",
    submitting: "Bestelling wordt verzonden…",
    stripeNotice:
      "Directe online kaartbetaling (Stripe, Apple Pay, Google Pay, Klarna) wordt afgerond voor onze Amerikaanse LLC. Door dit formulier in te dienen reserveert u uw bord direct en ontvangt u bevestiging via orders@evminovusa.com.",
    successTitle: "Uw Evminov-reservering is bevestigd!",
    successBody:
      "We hebben een samenvatting gemaild en ons verzendteam in Glendale, CA geïnformeerd. Verwacht verzendbevestiging en betaallink binnen 1 werkdag.",
    orderRef: "Referentienummer",
    summaryTitle: "Besteloverzicht",
    totalLabel: "Geschat Totaal",
    estimatedHsaLabel: "Geschat Netto na ~30% HSA/FSA",
    nextStep: "Volgende",
    prevStep: "Terug",
  },
  chatUi: {
    buttonLabel: "Vraag Rugadviseur",
    title: "Evminov AI-Rugadviseur",
    subtitle: "26 vs. 30 cm advies, trekkracht, muurfoto & EU/NL-levering",
    placeholder: "Typ uw gewicht, lengte, doel of vraag…",
    welcome:
      "Hallo! Deel uw gewicht, lengte en rugdoel (bijv. L4–L5, ischias, nek of praktijk) — dan bereken ik direct uw breedte (26 vs. 30 cm), veilige hellingshoek, trekkracht en EU Direct-levering naar NL/BE (1–2 weken, $0 toeslag).",
    photoHint: "Voeg muur- of kamerfoto toe",
    send: "Verzenden",
    disclaimer: "Alleen algemene wellness-informatie — geen medische diagnose.",
  },
  consentUi: {
    title: "Privacy & Cookievoorkeuren",
    body: "Wij gebruiken noodzakelijke cookies voor uw bestelconfiguratie en optionele analyses om de website te verbeteren. U kunt uw keuze altijd wijzigen.",
    acceptAll: "Alles Accepteren",
    necessaryOnly: "Alleen Noodzakelijk",
    customize: "Aanpassen",
    save: "Voorkeuren Opslaan",
    analyticsLabel: "Analytics (GA4 & Microsoft Clarity)",
    marketingLabel: "Marketing & Advertentiemeting",
  },
  footer: {
    tagline:
      "Originele gepatenteerde Evminov-borden voor hellende wervelkolomdecompressie onder 8°–35° met het hoofd omhoog. Sinds 1996 voor dagelijkse rugzorg in Nederland, België, de VS, Canada en Oekraïne.",
    shopHeading: "Borden & Tools",
    resourcesHeading: "Gidsen & Vergelijkingen",
    legalHeading: "Beleid & Veiligheid",
    contactHeading: "VS Operatiecentrum",
    privacy: "Privacybeleid",
    terms: "Gebruiksvoorwaarden",
    shippingReturns: "Verzending & 60 Dagen Retour",
    wellnessDisclaimer: "Wellness- & Veiligheidsverklaring",
    welcomeQr: "Installatie & Ervaringen",
    cookieSettings: "Cookie-instellingen",
    wellnessNotice:
      "Kennisgeving Algemene Wellness-uitrusting: Evminov Spine Systems-borden zijn geclassificeerd als General Wellness & Spine Conditioning Equipment (HTS 9506.91.0030). Informatie op deze site is uitsluitend educatief en niet bedoeld om ziekten te diagnosticeren, behandelen, genezen of voorkomen. Raadpleeg een arts voordat u met nieuwe oefeningen begint.",
    rights: "Alle rechten voorbehouden.",
  },
  mobileDock: {
    chat: "AI-Hulp",
    calc: "Hoek",
    order: "Bestel",
    call: "Bellen",
  },
};

export const DICTIONARIES: Record<Locale, SiteDictionary> = {
  en,
  es,
  fr,
  de,
  pl,
  nl,
  uk,
  ru,
};

const CA_DICTIONARY_OVERRIDES: Record<
  Locale,
  {
    shippingNav: string;
    callUs: string;
    hsaToggleLabel: string;
    hsaToggleHint: string;
    heroBadge: string;
    shippingTitle: string;
    shippingSubtitle: string;
    contactHeading: string;
    orderShippingExpress: string;
    orderShippingExpressDesc: string;
    orderHsaCheckbox: string;
  }
> = {
  en: {
    shippingNav: "Canada Shipping (CAD)",
    callUs: "Canada & NA Support",
    hsaToggleLabel: "Est. Extended Health / CRA -30%",
    hsaToggleHint: "Preview est. net cost after Extended Health or CRA Line 33099 claim (with prescription)",
    heroBadge: "30-Year Patented Methodology • CAD Pricing & All 13 Provinces",
    shippingTitle: "Express & Workshop Direct Delivery Across All 13 Canadian Provinces",
    shippingSubtitle: "In-stock CAD express courier or workshop direct dispatch with HS 9506.91.0030 customs paperwork and Extended Health / CRA Line 33099 receipts.",
    contactHeading: "Canada Orders, Bilingual Support & North America Hub",
    orderShippingExpress: "Canada Express Dispatch (3–6 business days)",
    orderShippingExpressDesc: "Insured UPS/FedEx courier across all 10 Canadian provinces & 3 territories.",
    orderHsaCheckbox: "Include itemized CAD receipt for Extended Health Benefits / CRA Line 33099",
  },
  es: {
    shippingNav: "Envío a Canadá (CAD)",
    callUs: "Soporte Canadá y N.A.",
    hsaToggleLabel: "Seguro Canadá / CRA -30%",
    hsaToggleHint: "Calcula ahorro estimado con Extended Health o crédito fiscal CRA Línea 33099",
    heroBadge: "Método Patentado (30 Años) • Precios en CAD y 13 Provincias",
    shippingTitle: "Envíos Express y Directos a las 13 Provincias de Canadá (CAD)",
    shippingSubtitle: "Envío en CAD con despacho aduanero HS 9506.91.0030 y recibo detallado para Extended Health o CRA Línea 33099.",
    contactHeading: "Pedidos en Canadá y Soporte en Norteamérica",
    orderShippingExpress: "Envío Express Canadá (3–6 días hábiles)",
    orderShippingExpressDesc: "Mensajería asegurada UPS/FedEx a las 10 provincias y 3 territorios de Canadá.",
    orderHsaCheckbox: "Incluir recibo detallado en CAD para Extended Health / CRA Línea 33099",
  },
  fr: {
    shippingNav: "Livraison Canada (CAD)",
    callUs: "Service Client Canada",
    hsaToggleLabel: "Assurance / ARC -30 %",
    hsaToggleHint: "Estimez le coût net après remboursement Assurance Collective ou ARC Ligne 33099 (avec ordonnance)",
    heroBadge: "Méthode Brevetée (30 Ans) • Prix en CAD • 13 Provinces",
    shippingTitle: "Livraison Express et Directe dans les 13 Provinces du Canada",
    shippingSubtitle: "Facturation en CAD avec documentation douanière SH 9506.91.0030 et reçus détaillés pour Assurance Collective ou ARC Ligne 33099.",
    contactHeading: "Commandes Canada, Support Bilingue & Logistique",
    orderShippingExpress: "Expédition Express Canada (3–6 jours ouvrables)",
    orderShippingExpressDesc: "Livraison assurée UPS/FedEx dans les 10 provinces et 3 territoires du Canada.",
    orderHsaCheckbox: "Inclure un reçu détaillé en CAD pour Assurance Collective / ARC Ligne 33099",
  },
  uk: {
    shippingNav: "Доставка по Канаді (CAD)",
    callUs: "Підтримка Канада та Пн. Ам.",
    hsaToggleLabel: "Extended Health / CRA -30%",
    hsaToggleHint: "Орієнтовна чиста вартість після подачі в Extended Health або податкового кредиту CRA Line 33099",
    heroBadge: "30-Річна Запатентована Методика • Ціни в CAD • Усі 13 Провінцій",
    shippingTitle: "Експрес та Пряма Доставка по Всіх 13 Провінціях Канади",
    shippingSubtitle: "Прозора оплата в CAD з митним кодом HS 9506.91.0030 та квитанціями для Extended Health чи CRA Line 33099.",
    contactHeading: "Замовлення в Канаді та Служба Підтримки",
    orderShippingExpress: "Канада Експрес (3–6 робочих днів)",
    orderShippingExpressDesc: "Швидка застрахована доставка UPS/FedEx по всіх 10 провінціях і 3 територіях Канади.",
    orderHsaCheckbox: "Додати деталізовану квитанцію в CAD для Extended Health / CRA Line 33099",
  },
  ru: {
    shippingNav: "Доставка по Канаде (CAD)",
    callUs: "Поддержка Канада и Сев. Ам.",
    hsaToggleLabel: "Extended Health / CRA -30%",
    hsaToggleHint: "Оцените итоговую стоимость с учётом страховки Extended Health или вычета CRA Line 33099",
    heroBadge: "30-Летняя Запатентованная Методика • Цены в CAD • Все 13 Провинций",
    shippingTitle: "Экспресс и Прямая Доставка во Все 13 Провинций Канады",
    shippingSubtitle: "Заказы в CAD с таможенной классификацией HS 9506.91.0030 и документами для Extended Health и CRA Line 33099.",
    contactHeading: "Заказы в Канаде и Служба Поддержки",
    orderShippingExpress: "Канада Экспресс (3–6 рабочих дней)",
    orderShippingExpressDesc: "Быстрая застрахованная доставка UPS/FedEx по всем 10 провинциям и 3 территориям Канады.",
    orderHsaCheckbox: "Включить детализированную квитанцию в CAD для Extended Health / CRA Line 33099",
  },
  de: {
    shippingNav: "Kanada-Versand (CAD)",
    callUs: "Kanada-Support",
    hsaToggleLabel: "Extended Health / CRA -30%",
    hsaToggleHint: "Nettokosten nach Erstattung über Extended Health oder CRA Zeile 33099 schätzen",
    heroBadge: "30 Jahre Patentierte Methodik • Preise in CAD • Alle 13 Provinzen",
    shippingTitle: "Express- & Direktversand in alle 13 kanadischen Provinzen",
    shippingSubtitle: "Abrechnung in CAD mit Zolldokumentation HS 9506.91.0030 sowie Belegen für Extended Health und CRA Zeile 33099.",
    contactHeading: "Kanada-Bestellungen & Nordamerika-Support",
    orderShippingExpress: "Kanada Express (3–6 Werktage)",
    orderShippingExpressDesc: "Versicherter UPS/FedEx-Versand in alle 10 kanadischen Provinzen & 3 Territorien.",
    orderHsaCheckbox: "Detaillierte CAD-Quittung für Extended Health / CRA Zeile 33099 beifügen",
  },
  pl: {
    shippingNav: "Wysyłka Kanada (CAD)",
    callUs: "Wsparcie Kanada",
    hsaToggleLabel: "Extended Health / CRA -30%",
    hsaToggleHint: "Oszacuj koszt netto po zwrocie z Extended Health lub uldze CRA Line 33099 (z zaleceniem lekarskim)",
    heroBadge: "30 Lat Opatentowanej Metody • Ceny w CAD • 13 Prowincji",
    shippingTitle: "Ekspresowa i Bezpośrednia Dostawa do Wszystkich 13 Prowincji Kanady",
    shippingSubtitle: "Rozliczenie w CAD z odprawą HS 9506.91.0030 oraz rachunkami dla Extended Health i CRA Line 33099.",
    contactHeading: "Zamówienia Kanada i Wsparcie w Ameryce Płn.",
    orderShippingExpress: "Kanada Express (3–6 dni roboczych)",
    orderShippingExpressDesc: "Ubezpieczona dostawa UPS/FedEx do wszystkich 10 prowincji i 3 terytoriów Kanady.",
    orderHsaCheckbox: "Dołącz szczegółowy rachunek w CAD dla Extended Health / CRA Line 33099",
  },
  nl: {
    shippingNav: "Canada Verzending (CAD)",
    callUs: "Canada Support",
    hsaToggleLabel: "Extended Health / CRA -30%",
    hsaToggleHint: "Schat de nettokosten na Extended Health-vergoeding of CRA Line 33099 (met voorschrift)",
    heroBadge: "30 Jaar Gepatenteerde Methode • CAD-prijzen • Alle 13 Provincies",
    shippingTitle: "Express- & Directe Levering naar Alle 13 Canadese Provincies",
    shippingSubtitle: "Afrekening in CAD met douanecode HS 9506.91.0030 en facturen voor Extended Health of CRA Line 33099.",
    contactHeading: "Canada Bestellingen & Noord-Amerika Support",
    orderShippingExpress: "Canada Express (3–6 werkdagen)",
    orderShippingExpressDesc: "Verzekerde UPS/FedEx-koerier naar alle 10 Canadese provincies & 3 territoria.",
    orderHsaCheckbox: "Voeg gespecificeerd CAD-bewijs toe voor Extended Health / CRA Line 33099",
  },
};

interface RegionalDictionaryPatch {
  siteTitle: string;
  shippingNav: string;
  callUs: string;
  hsaToggleLabel: string;
  hsaToggleHint: string;
  heroBadge: string;
  heroTrustItems: string[];
  catalogTitle: string;
  catalogSubtitle: string;
  shippingTitle: string;
  shippingSubtitle: string;
  faqSubtitle: string;
  finalCtaSubtitle: string;
  directPriceLabel: string;
  orderPageSubtitle: string;
  orderAddStand: string;
  orderHsaCheckbox: string;
  orderStripeNotice: string;
  orderSuccessBody: string;
  chatWelcome: string;
  contactHeading: string;
}

const EU_DICTIONARY_OVERRIDES: Record<Locale, RegionalDictionaryPatch> = {
  en: {
    siteTitle: "Evminov Spine Decompression Board Europe (EUR) | Official EU Store",
    shippingNav: "Europe Delivery (EUR)",
    callUs: "Europe Support",
    hsaToggleLabel: "EUR Invoice Preview",
    hsaToggleHint: "Preview itemized EUR commercial invoice option (0% EU duty HS 9506.91)",
    heroBadge: "30-Year Patented Methodology • EUR Pricing (€195–€250) • 0% EU Duty",
    heroTrustItems: [
      "Patented elastic Carpathian pine since 1996 (EU Patent EP 1 038 512 B1)",
      "Free cotton-padded Glisson Cervical Traction Loop included",
      "60-Day Home Trial + 1-Year Structural Frame Warranty",
      "Direct EU & UK Courier Delivery in 1–2 Weeks (€0 extra shipping)",
    ],
    catalogTitle: "Evminov Spine Decompression Boards — Official European Catalog (EUR)",
    catalogSubtitle:
      "Each model arrives complete with sliding alloy carriage, cotton Glisson Cervical Loop, brick/concrete wall anchors, and Factory Passport.",
    shippingTitle: "Direct EU & UK Delivery in 1–2 Weeks (0% EU Customs Duty)",
    shippingSubtitle:
      "Folding 2-piece & 3-piece models dispatch in compact <=120 cm courier cartons (€0 extra shipping, HS 9506.91). 1-piece solid boards ship via private EU carrier.",
    faqSubtitle:
      "Everything about brick/concrete & drywall mounting, freestanding rental stand (€100), EUR invoicing, and 0% EU customs duty.",
    finalCtaSubtitle:
      "Select your Evminov Board model, calculate your safe starting angle, and confirm your 1–2 week European delivery from our EU desk.",
    directPriceLabel: "Europe Direct (EUR)",
    orderPageSubtitle:
      "Reserve your official Evminov Board in EUR without upfront card risk — we verify stock, confirm your 1–2 week EU courier schedule (or private carrier for 1-piece), and send an itemized EUR invoice.",
    orderAddStand: "Add 4-Piece Demountable Stand (+€100)",
    orderHsaCheckbox: "Include itemized EUR Commercial Invoice (HS 9506.91) for private insurance / wellness",
    orderStripeNotice:
      "Protected reservation & card/SEPA invoice options with Evminov Europe Desk. Confirmation sent from orders@evminov.shop.",
    orderSuccessBody:
      "We emailed your order details and notified our European logistics coordinator. Expect delivery scheduling within 1 business day.",
    chatWelcome:
      "Hello! Share your weight (kg), height (cm), and back/neck goal — I will calculate the ideal board width (26 or 30 cm), starting incline angle, and 1–2 week EU delivery in EUR.",
    contactHeading: "Europe Orders & Support (+380 98 900 92 93)",
  },
  es: {
    siteTitle: "Tabla Evminov Europa (EUR) | Envío Directo UE en 1–2 Semanas",
    shippingNav: "Envío Europa (EUR)",
    callUs: "Soporte Europa",
    hsaToggleLabel: "Factura Detallada EUR",
    hsaToggleHint: "Ver opción de factura comercial en EUR (0% arancel UE HS 9506.91)",
    heroBadge: "Método Patentado 1996 • Precios en EUR (€195–€250) • 0% Arancel UE",
    heroTrustItems: [
      "Pino elástico de los Cárpatos desde 1996 (Patente UE EP 1 038 512 B1)",
      "Lazo Cervical de Glisson acolchado incluido gratis",
      "60 Días de Prueba en Casa + Garantía Estructural de 1 Año",
      "Envío directo a España y toda la UE en 1–2 semanas (€0 extra)",
    ],
    catalogTitle: "Tablas de Descompresión Evminov — Catálogo Europeo (EUR)",
    catalogSubtitle:
      "Cada modelo incluye carro deslizante, Lazo Cervical de Glisson gratis, anclajes para ladrillo/hormigón y Pasaporte Oficial.",
    shippingTitle: "Envío Directo a España, Europa y Reino Unido (1–2 Semanas)",
    shippingSubtitle:
      "Los modelos plegables (2 y 3 piezas) viajan en cajas <=120 cm con €0 envío extra y 0% arancel UE (HS 9506.91).",
    faqSubtitle:
      "Todo sobre fijación en pared de ladrillo/hormigón, soporte independiente para alquiler (€100), factura EUR y seguridad.",
    finalCtaSubtitle:
      "Elige tu modelo Evminov en EUR, calcula tu ángulo inicial y recibe confirmación directa de entrega europea en 1–2 semanas.",
    directPriceLabel: "Directo Europa (EUR)",
    orderPageSubtitle:
      "Sin riesgo previo en tarjeta: reserva tu modelo en EUR y nuestro equipo europeo confirmará envío (1–2 semanas) y factura detallada desde orders@evminov.shop.",
    orderAddStand: "Añadir Soporte-Escalera 4 Piezas (+€100)",
    orderHsaCheckbox: "Incluir factura comercial EUR detallada (HS 9506.91) para seguro privado",
    orderStripeNotice:
      "Reserva segura con factura EUR y coordinación europea directa desde orders@evminov.shop.",
    orderSuccessBody:
      "Hemos enviado los detalles a tu correo y avisado a nuestro equipo europeo de logística. Recibirás confirmación en 1 día hábil.",
    chatWelcome:
      "¡Hola! Indica tu peso (kg), estatura (cm) y objetivo (L4–L5, ciática o cervical) para calcular tu ancho (26 o 30 cm), ángulo y envío europeo en EUR.",
    contactHeading: "Pedidos Europa y Soporte (+380 98 900 92 93)",
  },
  fr: {
    siteTitle: "Planche Evminov Europe (EUR) | Livraison Directe UE en 1–2 Semaines",
    shippingNav: "Livraison Europe (EUR)",
    callUs: "Support Europe",
    hsaToggleLabel: "Facture Détaillée EUR",
    hsaToggleHint: "Afficher l'option de facture commerciale EUR (0 % douane UE SH 9506.91)",
    heroBadge: "Méthode Brevetée 1996 • Prix en EUR (195–250 €) • 0 % Droits UE",
    heroTrustItems: [
      "Pin des Carpates breveté depuis 1996 (Brevet UE EP 1 038 512 B1)",
      "Boucle Cervicale Glisson matelassée incluse gratuitement",
      "Essai à Domicile 60 Jours + Garantie Constructeur 1 An",
      "Livraison UE & Suisse/Belgique en 1–2 semaines (0 € de frais extra)",
    ],
    catalogTitle: "Planches de Décompression Evminov — Catalogue Européen (EUR)",
    catalogSubtitle:
      "Chaque planche est livrée complète avec chariot aluminium, Boucle de Glisson gratuite, chevilles béton/brique et Passeport Usine.",
    shippingTitle: "Livraison Directe France, Belgique, Suisse & UE (1–2 Semaines)",
    shippingSubtitle:
      "Les modèles pliables 2 et 3 pièces voyagent en colis <=120 cm (0 € extra, 0 % droits de douane UE SH 9506.91).",
    faqSubtitle:
      "Fixation sur mur brique/béton, support autoportant sans perçage (100 €), facture EUR et sécurité vertébrale.",
    finalCtaSubtitle:
      "Configurez votre Planche Evminov en EUR, calculez votre angle d'inclinaison et recevez votre suivi européen sous 1–2 semaines.",
    directPriceLabel: "Direct Europe (EUR)",
    orderPageSubtitle:
      "Réservez votre modèle en EUR sans engagement : nous confirmons le stock, la livraison UE (1–2 semaines) et envoyons la facture EUR depuis orders@evminov.shop.",
    orderAddStand: "Ajouter le Support-Échelle 4 Pièces (+100 €)",
    orderHsaCheckbox: "Inclure une facture commerciale EUR détaillée (SH 9506.91) pour mutuelle / entreprise",
    orderStripeNotice:
      "Réservation sécurisée auprès de notre bureau européen avec confirmation immédiate depuis orders@evminov.shop.",
    orderSuccessBody:
      "Nous avons envoyé le récapitulatif par e-mail et prévenu notre coordination logistique Europe. Réponse sous 1 jour ouvré.",
    chatWelcome:
      "Bonjour ! Indiquez votre poids (kg), taille (cm) et objectif (L4–L5, sciatique ou nuque) pour calculer largeur (26/30 cm), angle et livraison UE en EUR.",
    contactHeading: "Commandes Europe & Support (+380 98 900 92 93)",
  },
  de: {
    siteTitle: "Evminov Board Europa (EUR) | Offizieller EU-Shop • 1–2 Wochen Lieferung",
    shippingNav: "EU-Versand (EUR)",
    callUs: "Europa-Support",
    hsaToggleLabel: "EUR-Rechnungsvorschau",
    hsaToggleHint: "Aufgeschlüsselte EUR-Handelsrechnung anzeigen (0 % EU-Zoll HS 9506.91)",
    heroBadge: "Patentierte Methode seit 1996 • EUR-Preise (€195–€250) • 0 % EU-Zoll",
    heroTrustItems: [
      "Elastische Karpaten-Kiefer seit 1996 (EU-Patent EP 1 038 512 B1)",
      "Gepolsterte Glisson-Halsschlaufe kostenlos inklusive",
      "60 Tage Heimtest + 1 Jahr Hersteller-Garantie",
      "Direktlieferung nach DE, AT, CH & EU in 1–2 Wochen (€0 Aufpreis)",
    ],
    catalogTitle: "Evminov Boards — Offizieller Europäischer Katalog (EUR)",
    catalogSubtitle:
      "Jedes Modell wird komplett mit Metall-Schlitten, gratis Glisson-Schlaufe, Dübeln für Ziegel/Beton und Werkspass geliefert.",
    shippingTitle: "Direktlieferung nach Deutschland, Österreich, Schweiz & EU (1–2 Wochen)",
    shippingSubtitle:
      "Klappbare 2- & 3-teilige Modelle reisen im <=120-cm-Paket (€0 Aufpreis, 0 % EU-Zoll HS 9506.91). Das 1-teilige Massiv-Board kommt per EU-Privattransport.",
    faqSubtitle:
      "Alles zu Beton- & Ziegelwand-Montage, bohrungsfreiem Leiterständer (€100), EUR-Rechnung und Anwendungssicherheit.",
    finalCtaSubtitle:
      "Wählen Sie Ihr Evminov Board in EUR, berechnen Sie Ihren Startwinkel und erhalten Sie die Bestätigung für den 1–2-Wochen-EU-Versand.",
    directPriceLabel: "Europa Direkt (EUR)",
    orderPageSubtitle:
      "Unverbindlich in EUR reservieren: Unser Europa-Team prüft die Verfügbarkeit, bestätigt Ihren 1–2-Wochen-Versand und sendet Ihre Rechnung über orders@evminov.shop.",
    orderAddStand: "4-teiligen Leiterständer ohne Bohren hinzufügen (+€100)",
    orderHsaCheckbox: "Aufgeschlüsselte EUR-Rechnung (HS 9506.91) für Zusatzversicherung / Arbeitgeber beilegen",
    orderStripeNotice:
      "Sichere Reservierung über Evminov Europa mit direkter Bestätigung von orders@evminov.shop.",
    orderSuccessBody:
      "Wir haben Ihre Bestelldetails per E-Mail gesendet und unser EU-Logistikteam informiert. Rückmeldung erfolgt innerhalb von 1 Werktag.",
    chatWelcome:
      "Hallo! Nennen Sie Gewicht (kg), Größe (cm) und Beschwerden (L4–L5, Ischias, HWS) — ich berechne Breite (26/30 cm), Startwinkel und EU-Lieferung in EUR.",
    contactHeading: "Europa-Bestellungen & Support (+380 98 900 92 93)",
  },
  pl: {
    siteTitle: "Deska Jewminowa Europa i Polska (EUR) | Dostawa UE w 1–2 Tygodnie",
    shippingNav: "Dostawa Polska i UE (EUR)",
    callUs: "Wsparcie Europa",
    hsaToggleLabel: "Faktura EUR (HS 9506.91)",
    hsaToggleHint: "Podgląd dokumentacji fakturowej w EUR (0% cła UE dla sprzętu sportowego)",
    heroBadge: "Opatentowana Metoda od 1996 • Ceny w EUR (€195–€250) • 0% Cła UE",
    heroTrustItems: [
      "Sprężysta sosna karpacka od 1996 r. (Patent UE EP 1 038 512 B1)",
      "Gratis miękka pętla szyjna Glissona w każdym zamówieniu",
      "60 Dni Testów w Domu + 1 Rok Gwarancji Producenta",
      "Dostawa do Polski i całej UE w 1–2 tygodnie (€0 dopłaty)",
    ],
    catalogTitle: "Oryginalne Deski Jewminowa — Katalog Europejski (EUR)",
    catalogSubtitle:
      "Każdy zestaw zawiera wózek aluminiowy, pętlę Glissona gratis, kołki montażowe do cegły/betonu i Paszport Fabryczny.",
    shippingTitle: "Bezpośrednia Dostawa do Polski i 27 Krajów UE (1–2 Tygodnie)",
    shippingSubtitle:
      "Modele składane 2- i 3-częściowe jadą w paczkach <=120 cm (€0 dopłaty, 0% cła UE HS 9506.91). Deska jednoczęściowa — prywatnym przewoźnikiem.",
    faqSubtitle:
      "Wszystko o montażu w ścianie murowanej/betonowej, stojaku bez wiercenia (€100), fakturze EUR i bezpiecznych kątach.",
    finalCtaSubtitle:
      "Dobierz szerokość (26 lub 30 cm), oblicz swój kąt odciążenia i zamów z bezpośrednią dostawą do Polski i UE w 1–2 tygodnie.",
    directPriceLabel: "Dostawa UE (EUR)",
    orderPageSubtitle:
      "Zarezerwuj wybraną deskę w EUR bez przedpłaty kartą na stronie — potwierdzimy dostępność, dostawę (1–2 tyg.) i wyślemy fakturę z orders@evminov.shop.",
    orderAddStand: "Dodaj 4-częściowy stojak bez wiercenia (+€100)",
    orderHsaCheckbox: "Dołącz szczegółową fakturę EUR (HS 9506.91) do rozliczenia / firmy",
    orderStripeNotice:
      "Bezpieczna rezerwacja w europejskim biurze Evminov — natychmiastowe potwierdzenie wysyłamy z orders@evminov.shop.",
    orderSuccessBody:
      "Wysłaliśmy szczegóły rezerwacji na Twój e-mail i powiadomiliśmy koordynatora logistyki UE. Odpowiedź w ciągu 1 dnia roboczego.",
    chatWelcome:
      "Cześć! Podaj wagę (kg), wzrost (cm) oraz cel (L4–L5, rwa kulszowa, szyja), a od razu obliczę szerokość (26 lub 30 cm), kąt i dostawę w EUR.",
    contactHeading: "Zamówienia Europa i Wsparcie (+380 98 900 92 93)",
  },
  nl: {
    siteTitle: "Evminov Board Europa (EUR) | Directe Levering in NL, BE & EU (1–2 Weken)",
    shippingNav: "EU-Verzending (EUR)",
    callUs: "Europa Support",
    hsaToggleLabel: "EUR Factuur-Optie",
    hsaToggleHint: "Toon optie voor gespecificeerde EUR-factuur (0% EU-invoerrecht HS 9506.91)",
    heroBadge: "Gepatenteerde Methode sinds 1996 • EUR-prijzen (€195–€250) • 0% EU-recht",
    heroTrustItems: [
      "Elastisch Karpatisch grenen sinds 1996 (EU-octrooi EP 1 038 512 B1)",
      "Gratis gevoerde Glisson-neklus standaard meegeleverd",
      "60 Dagen Thuis Proberen + 1 Jaar Fabrieksgarantie",
      "Directe bezorging in NL, BE & heel de EU in 1–2 weken (€0 extra)",
    ],
    catalogTitle: "Originele Evminov Borden — Europees Overzicht (EUR)",
    catalogSubtitle:
      "Elke set wordt geleverd met aluminium slede, gratis Glisson-lus, beton-/baksteenpluggen en genummerd fabriekspaspoort.",
    shippingTitle: "Directe Bezorging in Nederland, België & Heel de EU (1–2 Weken)",
    shippingSubtitle:
      "Opvouwbare 2- en 3-delige modellen worden geleverd in dozen <=120 cm (€0 extra, 0% EU-invoerrecht HS 9506.91).",
    faqSubtitle:
      "Alles over montage op baksteen/beton, vrijstaande standaard zonder boren (€100), EUR-factuur en veilig gebruik.",
    finalCtaSubtitle:
      "Kies uw Evminov Board in EUR, bereken uw veilige hellingshoek en bevestig directe Europese levering binnen 1–2 weken.",
    directPriceLabel: "Europa Direct (EUR)",
    orderPageSubtitle:
      "Reserveer veilig in EUR: ons Europese team bevestigt de voorraad, de 1–2-weekse levering en mailt uw gespecificeerde factuur vanaf orders@evminov.shop.",
    orderAddStand: "Voeg 4-delige vrijstaande standaard toe (+€100)",
    orderHsaCheckbox: "Inclusief gespecificeerde EUR-factuur (HS 9506.91) voor vitaliteitsbudget / bedrijf",
    orderStripeNotice:
      "Veilige reservering via Evminov Europe met directe bevestiging vanaf orders@evminov.shop.",
    orderSuccessBody:
      "We hebben uw gegevens gemaild en onze Europese logistiekcoördinator geïnformeerd. U ontvangt binnen 1 werkdag bericht.",
    chatWelcome:
      "Hallo! Deel uw gewicht (kg), lengte (cm) en doel — ik bereken direct de juiste breedte (26 of 30 cm), beginhoek en EU-levering in EUR.",
    contactHeading: "Europa Bestellingen & Support (+380 98 900 92 93)",
  },
  uk: {
    siteTitle: "Профілактор Євмінова Європа (EUR) | Офіційна Доставка по ЄС 1–2 Тижні",
    shippingNav: "Доставка по Європі (EUR)",
    callUs: "Підтримка Європа",
    hsaToggleLabel: "Іменний інвойс EUR",
    hsaToggleHint: "Офіційний інвойс у євро (0% мита ЄС за кодом HS 9506.91)",
    heroBadge: "Запатентована Методика з 1996 • Ціни в EUR (€195–€250) • 0% Мита ЄС",
    heroTrustItems: [
      "Пружна карпатська сосна з 1996 року (Патент ЄС EP 1 038 512 B1)",
      "Безкоштовна бавовняна Петля Гліссона для шиї в комплекті",
      "60 Днів Тесту Вдома + 1 Рік Гарантії Виробника",
      "Доставка по Європі та Британії за 1–2 тижні (€0 доплати)",
    ],
    catalogTitle: "Профілактори Євмінова — Офіційний Каталог для Європи (EUR)",
    catalogSubtitle:
      "Кожен комплект містить каретку, безкоштовну Петлю Гліссона, кріплення на цеглу/бетон та заводський Техпаспорт.",
    shippingTitle: "Пряма Доставка по Всій Європі та Британії за 1–2 Тижні",
    shippingSubtitle:
      "Розбірні моделі (2 та 3 частини) відправляються кур'єром (0% мита ЄС HS 9506.91, €0 доплати). Цільна дошка — приватним перевізником.",
    faqSubtitle:
      "Кріплення у цеглу та бетон, підлогова стійка без свердління (€100), іменний інвойс у євро та безпечні кути.",
    finalCtaSubtitle:
      "Оберіть модель у євро (€195–€250), розрахуйте кут нахилу та оформіть доставку по Європі за 1–2 тижні.",
    directPriceLabel: "Європа (EUR)",
    orderPageSubtitle:
      "Забронюйте модель у євро без передоплати на сайті — координатор Європи підтвердить доставку (1–2 тижні) та надішле офіційний інвойс з orders@evminov.shop.",
    orderAddStand: "Додати розбірну підлогову стійку (+€100)",
    orderHsaCheckbox: "Додати іменний комерційний інвойс EUR (HS 9506.91)",
    orderStripeNotice:
      "Швидке бронювання через європейський офіс Evminov. Підтвердження надходить з orders@evminov.shop.",
    orderSuccessBody:
      "Деталі заявки надіслано на ваш email, менеджер по Європі зв'яжеться з вами впродовж 1 робочого дня.",
    chatWelcome:
      "Вітаю! Напишіть вашу вагу (кг), зріст (см) та мету — я миттєво підкажу ширину (26 чи 30 см), кут і доставку по Європі в EUR.",
    contactHeading: "Замовлення по Європі (+380 98 900 92 93)",
  },
  ru: {
    siteTitle: "Профилактор Евминова Европа (EUR) | Доставка по ЕС 1–2 Недели",
    shippingNav: "Доставка по Европе (EUR)",
    callUs: "Поддержка Европа",
    hsaToggleLabel: "Именной инвойс EUR",
    hsaToggleHint: "Официальный счёт в евро (0% пошлины ЕС по коду HS 9506.91)",
    heroBadge: "Запатентованная Методика с 1996 • Цены в EUR (€195–€250) • 0% Пошлины ЕС",
    heroTrustItems: [
      "Упругая карпатская сосна с 1996 года (Патент ЕС EP 1 038 512 B1)",
      "Бесплатная хлопковая Петля Глиссона для шеи в комплекте",
      "60 Дней Теста Дома + 1 Год Гарантии Производителя",
      "Доставка по Европе и Британии за 1–2 недели (€0 доплаты)",
    ],
    catalogTitle: "Профилакторы Евминова — Официальный Каталог для Европы (EUR)",
    catalogSubtitle:
      "Каждый комплект включает каретку, бесплатную Петлю Глиссона, крепёж для кирпича/бетона и заводской Техпаспорт.",
    shippingTitle: "Прямая Доставка по Всей Европе и Британии за 1–2 Недели",
    shippingSubtitle:
      "Разборные модели (2 и 3 части) доставляются курьером (0% пошлины ЕС HS 9506.91, €0 доплаты). Цельная доска — частным перевозчиком.",
    faqSubtitle:
      "Крепление в кирпич и бетон, стойка без сверления (€100), инвойс в евро и безопасные углы наклона.",
    finalCtaSubtitle:
      "Выберите модель в евро (€195–€250), рассчитайте угол и оформите доставку по Европе за 1–2 недели.",
    directPriceLabel: "Европа (EUR)",
    orderPageSubtitle:
      "Забронируйте модель в евро без предоплаты на сайте — координатор по Европе подтвердит доставку (1–2 недели) и отправит счёт с orders@evminov.shop.",
    orderAddStand: "Добавить разборную напольную стойку (+€100)",
    orderHsaCheckbox: "Включить именной коммерческий инвойс EUR (HS 9506.91)",
    orderStripeNotice:
      "Быстрое бронирование через европейский отдел Evminov. Подтверждение приходит с orders@evminov.shop.",
    orderSuccessBody:
      "Детали заявки отправлены на ваш email, менеджер по Европе свяжется с вами в течение 1 рабочего дня.",
    chatWelcome:
      "Здравствуйте! Напишите ваш вес (кг), рост (см) и задачу — я сразу рассчитаю ширину (26 или 30 см), угол и доставку по Европе в EUR.",
    contactHeading: "Заказы по Европе (+380 98 900 92 93)",
  },
};

const UA_DICTIONARY_OVERRIDES: Record<"uk" | "ru", RegionalDictionaryPatch> = {
  uk: {
    siteTitle: "Профілактор Євмінова Україна (UAH) | Купити Оригінал від Виробника",
    shippingNav: "Доставка по Україні (₴)",
    callUs: "Підтримка Україна",
    hsaToggleLabel: "Офіційна комплектація",
    hsaToggleHint: "Офіційний техпаспорт із голограмою, Петля Гліссона та гарантія 1 рік",
    heroBadge: "З 1996 року (30 років) • Ціни в Гривнях від 9 550 ₴ • Доставка 3–5 Робочих Днів",
    heroTrustItems: [
      "Ціни виробника в ₴: цільний 1-частинний — вибір №1 в Україні (від 9 550 ₴)",
      "Петля Гліссона для шиї та настінне кріплення в подарунок",
      "60 Днів Тесту Вдома + Заводський Техпаспорт і Гарантія 1 Рік",
      "Доставка Новою Поштою за 3–5 робочих днів • Самовивіз Київ / Одеса",
    ],
    catalogTitle: "Профілактори Євмінова — Офіційний Прайс по Україні (Гривні ₴)",
    catalogSubtitle:
      "Вигідніший вибір в Україні — цільний Профілактор з 1 частини (9 550 / 10 000 ₴), також є розбірні моделі (2 та 3 частини). У комплекті каретка, Петля Гліссона й техпаспорт.",
    shippingTitle: "Доставка Новою Поштою по Всій Україні (3–5 Робочих Днів)",
    shippingSubtitle:
      "Відправка у Київ, Львів, Одесу, Дніпро, Харків та всі області України за 3–5 робочих днів. Накладений платіж, оплата на рахунок ФОП або самовивіз.",
    faqSubtitle:
      "Усе про вибір цільної vs розбірної моделі, кріплення на цеглу й бетон, підлогову стійку без свердління (5 000 ₴) та гарантію.",
    finalCtaSubtitle:
      "Оберіть свою модель (цільну від 9 550 ₴ або розбірну), перевірте кут нахилу й замовте доставку по Україні за 3–5 робочих днів.",
    directPriceLabel: "Ціна виробника (UAH)",
    orderPageSubtitle:
      "Замовляйте напряму без переплат: оберіть модель (цільна 9 550 ₴ — хіт по Україні), спосіб доставки Новою Поштою або самовивіз і зручну оплату.",
    orderAddStand: "Додати розбірну підлогову стійку (+5 000 ₴)",
    orderHsaCheckbox: "Додати офіційний товарний чек і гарантійний талон",
    orderStripeNotice:
      "Оплата при отриманні (накладений платіж Новою Поштою), переказ на рахунок ФОП / Приват24 / Monobank або підтвердження з менеджером (orders@evminovsboard.kyiv.ua).",
    orderSuccessBody:
      "Ми надіслали підтвердження на вашу пошту та передали заявку на виробництво у Києві. Менеджер зв'яжеться з вами найближчим часом.",
    chatWelcome:
      "Вітаю! Напишіть вашу вагу (кг), зріст (см) і мету — я пораджу ширину (26 чи 30 см), поясню різницю між цільною (9 550 ₴) і розбірними моделями та доставку по Україні.",
    contactHeading: "Замовлення по Україні (+380 98 900 92 93)",
  },
  ru: {
    siteTitle: "Профилактор Евминова Украина (UAH) | Купить Оригинал от Производителя",
    shippingNav: "Доставка по Украине (₴)",
    callUs: "Поддержка Украина",
    hsaToggleLabel: "Официальная комплектация",
    hsaToggleHint: "Заводской техпаспорт с голограммой, Петля Глиссона и гарантия 1 год",
    heroBadge: "С 1996 года (30 лет) • Цены в Гривнах от 9 550 ₴ • Доставка 3–5 Рабочих Дней",
    heroTrustItems: [
      "Цены производителя в ₴: цельный из 1 части — выбор №1 в Украине (от 9 550 ₴)",
      "Петля Глиссона для шеи и настенный крепёж в подарок",
      "60 Дней Теста Дома + Заводской Техпаспорт и Гарантия 1 Год",
      "Доставка Новой Почтой за 3–5 рабочих дней • Самовывоз Киев / Одесса",
    ],
    catalogTitle: "Профилакторы Евминова — Официальный Прайс по Украине (Гривны ₴)",
    catalogSubtitle:
      "Самый выгодный выбор в Украине — цельный Профилактор из 1 части (9 550 / 10 000 ₴), также доступны разборные модели (2 и 3 части). В комплекте каретка, Петля Глиссона и техпаспорт.",
    shippingTitle: "Доставка Новой Почтой по Всей Украине (3–5 Рабочих Дней)",
    shippingSubtitle:
      "Отправка в Киев, Львов, Одессу, Днепр, Харьков и все регионы за 3–5 рабочих дней. Наложенный платёж, оплата на счёт ФОП или самовывоз.",
    faqSubtitle:
      "Всё о выборе цельной или разборной модели, креплении на кирпич и бетон, напольной стойке без сверления (5 000 ₴) и гарантии.",
    finalCtaSubtitle:
      "Выберите модель (цельную от 9 550 ₴ или разборную), проверьте угол наклона и оформите доставку по Украине за 3–5 рабочих дней.",
    directPriceLabel: "Цена производителя (UAH)",
    orderPageSubtitle:
      "Заказывайте напрямую без переплат: выберите модель (цельная 9 550 ₴ — хит в Украине), доставку Новой Почтой или самовывоз и удобный способ оплаты.",
    orderAddStand: "Добавить разборную напольную стойку (+5 000 ₴)",
    orderHsaCheckbox: "Включить официальный товарный чек и гарантийный талон",
    orderStripeNotice:
      "Наложенный платёж (оплата при получении на Новой Почте), оплата на счёт ФОП / Приват24 / Monobank или подтверждение с менеджером (orders@evminovsboard.kyiv.ua).",
    orderSuccessBody:
      "Мы отправили подтверждение на вашу почту и передали заказ на производство в Киеве. Менеджер свяжется с вами в ближайшее время.",
    chatWelcome:
      "Здравствуйте! Напишите ваш вес (кг), рост (см) и задачу — я подскажу ширину (26 или 30 см), сравню цельную (9 550 ₴) и разборные модели и сроки доставки по Украине.",
    contactHeading: "Заказы по Украине (+380 98 900 92 93)",
  },
};

function applyRegionalPatch(base: SiteDictionary, ov: RegionalDictionaryPatch): SiteDictionary {
  return {
    ...base,
    meta: {
      ...base.meta,
      siteTitle: ov.siteTitle,
    },
    nav: {
      ...base.nav,
      shipping: ov.shippingNav,
      callUs: ov.callUs,
      hsaToggleLabel: ov.hsaToggleLabel,
      hsaToggleHint: ov.hsaToggleHint,
    },
    hero: {
      ...base.hero,
      badge: ov.heroBadge,
      trustItems: ov.heroTrustItems,
    },
    sections: {
      ...base.sections,
      catalogTitle: ov.catalogTitle,
      catalogSubtitle: ov.catalogSubtitle,
      shippingTitle: ov.shippingTitle,
      shippingSubtitle: ov.shippingSubtitle,
      faqSubtitle: ov.faqSubtitle,
      finalCtaSubtitle: ov.finalCtaSubtitle,
    },
    productUi: {
      ...base.productUi,
      directPriceLabel: ov.directPriceLabel,
    },
    orderUi: {
      ...base.orderUi,
      pageSubtitle: ov.orderPageSubtitle,
      addFreeStand: ov.orderAddStand,
      hsaCheckbox: ov.orderHsaCheckbox,
      stripeNotice: ov.orderStripeNotice,
      successBody: ov.orderSuccessBody,
    },
    chatUi: {
      ...base.chatUi,
      welcome: ov.chatWelcome,
    },
    footer: {
      ...base.footer,
      contactHeading: ov.contactHeading,
    },
  };
}

export function getDictionary(lang: Locale): SiteDictionary {
  const base = DICTIONARIES[lang] || DICTIONARIES.en;
  if (IS_UKRAINE) {
    const ov = UA_DICTIONARY_OVERRIDES[lang === "ru" ? "ru" : "uk"];
    return applyRegionalPatch(base, ov);
  }
  if (IS_EUROPE) {
    const ov = EU_DICTIONARY_OVERRIDES[lang] || EU_DICTIONARY_OVERRIDES.en;
    return applyRegionalPatch(base, ov);
  }
  if (!IS_CANADA) return base;
  const ov = CA_DICTIONARY_OVERRIDES[lang] || CA_DICTIONARY_OVERRIDES.en;
  return {
    ...base,
    nav: {
      ...base.nav,
      shipping: ov.shippingNav,
      callUs: ov.callUs,
      hsaToggleLabel: ov.hsaToggleLabel,
      hsaToggleHint: ov.hsaToggleHint,
    },
    hero: {
      ...base.hero,
      badge: ov.heroBadge,
    },
    sections: {
      ...base.sections,
      shippingTitle: ov.shippingTitle,
      shippingSubtitle: ov.shippingSubtitle,
    },
    orderUi: {
      ...base.orderUi,
      shippingExpress: ov.orderShippingExpress,
      shippingExpressDesc: ov.orderShippingExpressDesc,
      hsaCheckbox: ov.orderHsaCheckbox,
    },
    footer: {
      ...base.footer,
      contactHeading: ov.contactHeading,
    },
  };
}
