import { Locale } from "@/i18n/types";
import { IS_CANADA } from "@/lib/region-config";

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
    siteTitle: "Evminov Spine Systems USA | Inclined Spine Decompression Board",
    siteDescription:
      "Authentic handcrafted Carpathian pine Evminov spine decompression boards. Safer low-angle alternative to inversion tables (8°–35°). Direct US delivery, 60-day home trial, HSA/FSA receipt.",
    keywords: [
      "evminov board usa",
      "spinal decompression at home",
      "inversion table alternative",
      "reverse hyper alternative",
      "si joint pain vs sciatica",
      "bulging disc vs herniated disc relief",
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
    subtitle: "Board sizing, 16\" stud mounting (upload wall photo!), HSA/FSA & angles",
    placeholder: "Ask about board sizing, wall mounting, or inversion alternatives…",
    welcome:
      "Hi! I am the Evminov Spine Concierge. Ask me about choosing Standard vs. Wide vs. Folding boards, mounting on 16\" US drywall studs (you can even upload a photo of your wall!), or HSA/FSA savings.",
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
    siteTitle: "Evminov Spine Systems EE. UU. | Tabla de Descompresión Espinal",
    siteDescription:
      "Tablas Evminov originales de pino de los Cárpatos para descompresión espinal en casa (8°–35°). Alternativa segura a las mesas de inversión. Envío a los 50 estados de EE. UU. y garantía de 60 días.",
    keywords: [
      "tabla evminov estados unidos",
      "hernia discal L4 L5 ejercicios en casa",
      "nervio ciatico inflamado ejercicios",
      "descompresion espinal en casa",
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
    badge: "Patentada desde 1996 • Envío a EE. UU., Canadá, UE (5–12d) y mundo",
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
    shippingTitle: "Envío asegurado a los 50 estados de EE. UU., Europa (5–12d) y todo el mundo",
    shippingSubtitle:
      "Envío directo UE (5–12 días hábiles, $0 extra, libre de arancel HS 9506.91), despacho desde Glendale, California, o mensajería aérea internacional (+$65 USD).",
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
      "Sin riesgo inicial. Reserva tu tabla con nuestro equipo en Glendale, California — confirmamos stock, envío (EE. UU., UE Directo 5–12d o Mundial) y enviamos tu enlace de pago o factura detallada.",
    step1: "1. Elegir tabla",
    step2: "2. Envío y extras",
    step3: "3. Datos de entrega",
    selectModel: "Selecciona el modelo",
    selectFinish: "Selecciona el acabado",
    selectShipping: "Velocidad de envío",
    shippingDirect: "Envío directo UE / taller (5–12 días hábiles UE / ~2 sem. EE. UU., $0 extra)",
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
    subtitle: "Tallas, montaje 16\" (¡sube foto de tu pared!), HSA/FSA y ángulos",
    placeholder: "Pregunta sobre modelos, montaje o mesas de inversión…",
    welcome:
      "¡Hola! Soy el asistente de Evminov. Pregúntame sobre el tamaño ideal, cómo instalarla en paredes de EE. UU. (puedes subir una foto) o el ahorro con HSA/FSA.",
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
    siteTitle: "Evminov Spine Systems | Planche de Décompression Vertébrale Inclinée",
    siteDescription:
      "Planches Evminov authentiques en pin des Carpates pour décompression vertébrale à domicile (8°–35°). Alternative sûre aux tables d'inversion. Livraison États-Unis, Canada et Europe.",
    keywords: [
      "planche evminov",
      "decompression neurovertebrale maison",
      "hernie discale L4 L5 soulager",
      "nerf sciatique coince exercices",
      "alternative table inversion",
      "equipement colonne vertebrale",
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
    badge: "Breveté depuis 1996 • Livraison USA, Canada, UE Direct (5–12j) & monde",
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
      ? "Comparez les modèles démontables 3 sections (230–245 cm) et 2 sections en largeurs 26 cm ou 30 cm renforcée, plus 6 accessoires d'origine avec sangle de Glisson et reçu d'assurance santé au Canada."
      : "Comparez les modèles démontables 3 sections (230–245 cm) et 2 sections en largeurs 26 cm ou 30 cm renforcée, plus 6 accessoires officiels avec sangle de Glisson, kit mural (béton/bois) et reçu santé.",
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
    shippingTitle: "Livraison assurée en Amérique du Nord, en Europe (5–12j) et dans le monde",
    shippingSubtitle:
      "Envoi direct UE sans droits de douane (5–12 jours ouvrés, 0 $ extra, SH 9506.91), expédition depuis Glendale, Californie ou courrier aérien mondial (+65 $ US).",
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
    shippingDirect: "Envoi direct UE / atelier (5–12 j ouvrés en Europe, ~2 sem. USA/Canada, 0 $ extra)",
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
    subtitle: "Choix du modèle, montage mural (photo), angles et livraison",
    placeholder: "Posez une question sur la taille, le montage ou la livraison…",
    welcome:
      "Bonjour ! Je suis le Concierge Evminov. Demandez-moi quel modèle choisir, comment fixer la planche sans percer ou les délais de livraison au Canada, aux USA et en Europe.",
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
    siteTitle: "Evminov Spine Systems | Оригінальний Профілактор Євмінова у США, Канаді та ЄС",
    siteDescription:
      "Оригінальні запатентовані дошки (Профілактори) Євмінова з карпатської сосни та вільхи. Безпечна похила декомпресія хребта 8°–35° замість інверсійних столів. Доставка по всіх 50 штатах США, Канаді, ЄС та Україні.",
    keywords: [
      "профілактор євмінова купити сша",
      "дошка євмінова сша канада",
      "остеохондроз протрузія L4 L5 вправи вдома",
      "защемлення сідничного нерва",
      "декомпресія хребта вдома",
      "альтернатива інверсійному столу",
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
    badge: "Запатентовано з 1996 року • Доставка у США, Канаду, ЄС (5–12 дн.) та по світу",
    title: "Керована похила декомпресія хребта",
    titleHighlight: "Без висіння догори ногами",
    subtitle:
      "Оригінальні дошки з резонансної карпатської сосни для м’якого розвантаження хребта під кутом 8°–35° та зміцнення глибоких м’язів спини за 10 хвилин на день. Без стрибків тиску та болю в щиколотках.",
    ctaPrimary: "Підібрати й замовити",
    ctaSecondary: "Розрахувати кут нахилу",
    trustItems: [
      "Патент США US 6,869,387 B2, ЄС EP 1 038 512 B1 та України № 27976",
      "Петля Гліссона для шиї в подарунок",
      "60 днів тесту вдома та 1 рік гарантії на раму",
      "Пряма доставка в ЄС (5–12 дн., HS 9506.91 без мита) або США Express",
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
      ? "Оригінальні розбірні дошки з карпатської сосни з петлею Гліссона в подарунок, митним пакетом HS 9506.91.0030 та квитанціями для Extended Health / CRA."
      : "Оригінальні розбірні дошки з карпатської сосни з петлею Гліссона в подарунок, кріпленням на цеглу/бетон або балки 16\", гарантією 1 рік та документами під HSA/FSA.",
    compareTitle: "Дошка Євмінова vs інверсійні столи, тренажери та клініки",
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
    shippingTitle: "Доставка Профілактора Євмінова по США, Канаді, в ЄС (5–12 дн.) та світі",
    shippingSubtitle:
      "Пряма безмитна доставка в ЄС (5–12 робочих днів, $0 доплати, HS 9506.91), експрес у США з Каліфорнії або авіакур’єр по світу (+$65 USD).",
    guidesTitle: "Експертні статті та гайди про здоров’я спини",
    guidesSubtitle:
      "Біомеханіка дисків, ризики інверсійних столів, відновлення після тренувань, профілактика сутулості та домашній монтаж.",
    faqTitle: "Поширені запитання",
    faqSubtitle:
      "Усе про кріплення на цеглу, бетон або американські балки 16\", підлогову стійку без свердління, HSA/FSA та правила безпеки.",
    finalCtaTitle: "Готові приділяти спині 10 хвилин на день вдома?",
    finalCtaSubtitle:
      "Підберіть свою модель Профілактора Євмінова, перевірте кут нахилу та отримайте підтвердження з нашого хабу в Каліфорнії.",
    finalCtaButton: "Забронювати дошку Євмінова",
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
      "Без передоплати на сайті. Забронюйте потрібну модель напряму в нашому центрі в Каліфорнії — ми підтвердимо наявність, доставку (США, ЄС Direct 5–12 дн. або Світ) та надішлемо офіційний інвойс.",
    step1: "1. Вибір дошки",
    step2: "2. Доставка та опції",
    step3: "3. Контакти доставки",
    selectModel: "Оберіть модель дошки",
    selectFinish: "Оберіть покриття",
    selectShipping: "Спосіб доставки",
    shippingDirect: "Пряма доставка в ЄС / із виробництва (5–12 дн. ЄС / ~2 тижні США, $0 доплати)",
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
    subtitle: "Підбір дошки, монтаж 16\" (завантажте фото стіни!), кути та доставка",
    placeholder: "Запитайте про розмір дошки, монтаж чи доставку…",
    welcome:
      "Вітаю! Я AI-консультант Evminov. Допоможу підібрати модель (Стандартна, Широка, Складна), перевірити вашу стіну по фото або розрахувати доставку по США, Канаді та Європі.",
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
      "Оригінальні запатентовані Профілактори Євмінова з 1996 року для щоденного здоров'я спини у США, Канаді, Європі та Україні.",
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
    siteTitle: "Evminov Spine Systems | Оригинальная доска (профилактор) Евминова в США, ЕС и мире",
    siteDescription:
      "Оригинальные запатентованные доски Евминова из карпатской сосны. Безопасная наклонная декомпрессия позвоночника 8°–35° вместо инверсионных столов. Доставка в США, Канаду, ЕС и по всему миру.",
    keywords: [
      "доска евминова купить сша европа",
      "профилактор евминова сша канада ес",
      "остеохондроз протрузия дисков упражнения дома",
      "защемление седалищного нерва",
      "декомпрессия позвоночника дома",
      "альтернатива инверсионному столу",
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
      "Оригинальные доски из резонансной карпатской сосны для мягкой разгрузки позвоночника под углом 8°–35° и укрепления глубоких мышц-стабилизаторов за 10 минут в день. Без прилива крови к голове и нагрузки на голеностоп.",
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
      ? "Купить доску (профилактор) Евминова в Канаде — модели и цены (CAD)"
      : "Купить доску (профилактор) Евминова — модели и цены (USD / ЕС / мир)",
    catalogSubtitle: IS_CANADA
      ? "Оригинальные разборные доски из карпатской сосны с петлёй Глиссона в комплекте, кодом HS 9506.91.0030 и квитанциями для Extended Health / CRA."
      : "Оригинальные разборные доски из карпатской сосны с петлёй Глиссона в комплекте: прямая доставка в ЕС (5–12 дн., $0 доплаты, HS 9506.91), экспресс по США, монтаж на кирпич/бетон или стойки 16\" и гарантия 1 год.",
    compareTitle: "Доска Евминова vs инверсионные столы, тренажёры и клиники",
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
    shippingTitle: "Доставка доски Евминова в США, ЕС, Великобританию и по всему миру",
    shippingSubtitle:
      "Застрахованная доставка компактными разборными секциями с трекингом: ЕС Direct (5–12 дн., $0 доплаты, беспошлинно по HS 9506.91), США и мир.",
    guidesTitle: "Экспертные статьи и руководства о здоровье спины",
    guidesSubtitle:
      "Биомеханика дисков, риски инверсионных столов, восстановление после тренировок, осанка детей и домашний монтаж.",
    faqTitle: "Частые вопросы",
    faqSubtitle:
      "Монтаж на кирпич/бетон или стойки гипсокартона 16\", стойка без сверления для арендаторов, инвойсы HSA/FSA и страховки, правила безопасности.",
    finalCtaTitle: "Готовы уделять спине 10 минут в день дома?",
    finalCtaSubtitle:
      "Выберите модель доски Евминова, рассчитайте безопасный угол и получите подтверждение и трек-номер заказа.",
    finalCtaButton: "Забронировать доску Евминова",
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
    pageTitle: "Оформление и бронирование доски Евминова",
    pageSubtitle:
      "Без риска и предоплаты на сайте. Забронируйте модель напрямую — мы подтвердим наличие, доставку (ЕС, США, Канада или мир) и вышлем официальный счёт.",
    step1: "1. Выбор доски",
    step2: "2. Доставка и опции",
    step3: "3. Контакты доставки",
    selectModel: "Выберите модель доски",
    selectFinish: "Выберите покрытие",
    selectShipping: "Способ доставки",
    shippingDirect: "Прямая доставка с производства (США 10–16 дн. / ЕС 5–12 дн., $0 доплаты)",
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
    subtitle: "Подбор доски, монтаж 16\" (загрузите фото стены!), углы и доставка",
    placeholder: "Спросите про размер доски, монтаж или доставку…",
    welcome:
      "Здравствуйте! Я AI-консультант Evminov. Помогу выбрать модель (Стандартная, Широкая, Складная), оценить вашу стену по фото и рассчитать доставку по США, Канаде и Европе.",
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
      "Оригинальные запатентованные доски Евминова с 1996 года для ежедневного здоровья позвоночника в США, Канаде, Европе и Украине.",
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
    badge: "Patentiert seit 1996 • EU-Direktversand (5–12T, $0 Aufpreis), USA & Kanada",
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
    shippingTitle: "Direkter versicherter Versand in die EU (5–12T), USA & weltweit",
    shippingSubtitle:
      "Zollfreier EU-Direktversand (5–12 Werktage, $0 Aufpreis, HS 9506.91), US-Lager in Glendale, Kalifornien (1–4 Werktage) oder weltweiter Luftkurier (+$65 USD).",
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
    shippingDirect: "EU-Direkt- / Werkstattversand (5–12 Werktage EU / ~2 Wo. USA, $0 Aufpreis)",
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
    subtitle: "Board-Größe, 16\"-Wandmontage (Wandfoto hochladen!), HSA/FSA & Winkel",
    placeholder: "Fragen Sie zu Board-Größe, Wandmontage oder Inversions-Alternativen…",
    welcome:
      "Hallo! Ich bin der Evminov Wirbelsäulenberater. Fragen Sie mich zur Wahl zwischen Standard-, Wide- oder Klapp-Board, zur Montage an 16\"-US-Holzständern (Sie können sogar ein Wandfoto hochladen!) oder zu HSA/FSA-Ersparnissen.",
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
      "Oryginalna Deska Jewminowa (Profilaktor Jewminowa) z sosny karpackiej do odciążenia kręgosłupa pod kątem 8°–35° z głową w górze. Bezpośrednia wysyłka do UE (5–12 dni, bez cła) i USA, 60 dni testu w domu.",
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
    badge: "Patent od 1996 • Wysyłka do UE (5–12 dni, $0 dopłaty), USA i Kanady",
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
      ? "Porównaj rozkładane 3-częściowe (230–245 cm) i 2-częściowe („Szczoteczka dla Kręgosłupa”) Deski Jewminowa o szerokości 26 cm Standard lub 30 cm Szeroka oraz 6 oryginalnych akcesoriów."
      : "Porównaj rozkładane 3-częściowe (230–245 cm) i 2-częściowe („Szczoteczka dla Kręgosłupa”) Deski Jewminowa w szerokości 26 cm Standard lub 30 cm Szeroka oraz 6 akcesoriów z pętlą Glissona i zestawem montażowym.",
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
      "Wysyłka EU Direct (5–12 dni roboczych, $0 dopłaty, bezcłowe pochodzenie UE–Ukraina HS 9506.91), Ekspres z Glendale w Kalifornii (1–4 dni w USA) lub kurier lotniczy na cały świat (+$65 USD / +$90 CAD).",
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
      "Zero ryzyka z góry. Zarezerwuj deskę bezpośrednio w naszym zespole — potwierdzimy dostępność, wysyłkę (EU Direct 5–12 dni, Ekspres USA lub Kurier Lotniczy) i prześlemy bezpieczny link do płatności.",
    step1: "1. Wybierz deskę",
    step2: "2. Wysyłka i dodatki",
    step3: "3. Dane dostawy",
    selectModel: "Wybierz model deski",
    selectFinish: "Wybierz wykończenie drewna",
    selectShipping: "Sposób wysyłki",
    shippingDirect: "Wysyłka bezpośrednia UE / warsztat (5–12 dni UE / ~2 tyg. USA, $0 dopłaty)",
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
    subtitle: "Dobór deski, montaż (prześlij zdjęcie ściany!), wysyłka UE/USA i kąty",
    placeholder: "Zapytaj o rozmiar deski, montaż lub wysyłkę do Polski…",
    welcome:
      "Cześć! Jestem Asystentem Evminov. Pomogę dobrać model (Standard 26 cm, Szeroki 30 cm, 2- lub 3-częściowy), ocenić ścianę ze zdjęcia oraz wyjaśnić wysyłkę EU Direct (5–12 dni, bez cła HS 9506.91).",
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
      "Origineel handgemaakt Evminov-bord van Karpatisch grenen voor hellende wervelkolomdecompressie onder 8°–35° met het hoofd omhoog. EU Direct levering (5–12 werkdagen, invoerrechtvrij) en 60 dagen thuisproef.",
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
    badge: "Gepatenteerd sinds 1996 • EU Direct (5–12 dgn, $0 toeslag), VS & Canada",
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
      "EU Direct (5–12 dgn, HS 9506.91 invoerrechtvrij) of VS Express",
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
      ? "Vergelijk demonteerbare 3-delige (230–245 cm) en 2-delige (\"Tandenborstel voor de Wervelkolom\") Evminov-borden in 26 cm Standaard of 30 cm Breed plus 6 officiële accessoires."
      : "Vergelijk demonteerbare 3-delige (230–245 cm) en 2-delige (\"Tandenborstel voor de Wervelkolom\") Evminov-borden in 26 cm Standaard of 30 cm Breed plus 6 accessoires inclusief gratis Glisson-neklus.",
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
    shippingTitle: "Verzekerde verzending naar EU (5–12 dgn), alle 50 VS-staten, Canada & wereldwijd",
    shippingSubtitle:
      "EU Direct verzending (5–12 werkdagen, $0 toeslag, invoerrechtvrije EU-Oekraïne-oorsprong HS 9506.91), CA Express vanuit Glendale, CA (1–4 werkdagen in de VS) of wereldwijde luchtkoerier (+$65 USD / +$90 CAD).",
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
      "Geen risico vooraf. Reserveer rechtstreeks bij ons team — wij bevestigen voorraad, verzending (EU Direct 5–12d, VS Express of wereldwijde luchtkoerier) en sturen uw beveiligde betaallink.",
    step1: "1. Kies bord",
    step2: "2. Verzending & extra's",
    step3: "3. Bezorggegevens",
    selectModel: "Selecteer model",
    selectFinish: "Kies houtafwerking",
    selectShipping: "Verzendmethode",
    shippingDirect: "EU Direct / werkplaatsverzending (5–12 werkdagen EU / ~2 wkn VS, $0 toeslag)",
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
    subtitle: "Bordmaat, montage (upload muurfoto!), EU Direct & hoeken",
    placeholder: "Vraag naar bordmaat, wandmontage of verzending naar NL/BE…",
    welcome:
      "Hallo! Ik ben de Evminov Rugadviseur. Vraag me gerust naar Standaard 26 cm vs. Breed 30 cm vs. Inklapbaar, wandmontage (upload gerust een foto van uw muur!) of EU Direct verzending (5–12 werkdagen, $0 toeslag).",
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
  },
};

export function getDictionary(lang: Locale): SiteDictionary {
  const base = DICTIONARIES[lang] || DICTIONARIES.en;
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
    footer: {
      ...base.footer,
      contactHeading: ov.contactHeading,
    },
  };
}
