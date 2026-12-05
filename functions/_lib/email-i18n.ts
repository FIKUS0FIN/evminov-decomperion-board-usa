import type { AuthEnv } from "./auth";

export type EmailLocale = "en" | "es" | "fr" | "de" | "pl" | "nl" | "uk" | "ru";

const VALID_EMAIL_LOCALES = new Set<EmailLocale>([
  "en",
  "es",
  "fr",
  "de",
  "pl",
  "nl",
  "uk",
  "ru",
]);

export function normalizeEmailLocale(raw: unknown, isUkraine = false): EmailLocale {
  const defaultLoc: EmailLocale = isUkraine ? "uk" : "en";
  if (typeof raw !== "string") return defaultLoc;
  const cleaned = raw.trim().toLowerCase().split(/[-_]/)[0];
  if (VALID_EMAIL_LOCALES.has(cleaned as EmailLocale)) {
    return cleaned as EmailLocale;
  }
  return defaultLoc;
}

export function inferLocaleFromPath(path: string, hostname = ""): EmailLocale {
  const isUkraine = hostname.toLowerCase().includes("kyiv.ua");
  const match = path.trim().match(/^\/(en|es|fr|de|pl|nl|uk|ru)(?:\/|$)/i);
  if (match) {
    return normalizeEmailLocale(match[1], isUkraine);
  }
  return isUkraine ? "uk" : "en";
}

export function getEmailLocalePrefix(lang: EmailLocale, isUkraine: boolean): string {
  if (isUkraine) {
    return lang === "ru" ? "/ru" : "";
  }
  return lang === "en" ? "" : `/${lang}`;
}

export async function resolveUserPreferredEmailLocale(
  db: AuthEnv["DB"],
  opts: {
    userId?: string | null;
    email?: string | null;
    fallbackLang?: unknown;
    isUkraine?: boolean;
  }
): Promise<EmailLocale> {
  const isUa = Boolean(opts.isUkraine);
  const userId = (opts.userId || "").trim();
  const normalizedEmail = (opts.email || "").trim().toLowerCase();

  if (db && (userId || normalizedEmail)) {
    try {
      const row = userId
        ? await db
            .prepare("SELECT locale FROM users WHERE id = ? LIMIT 1")
            .bind(userId)
            .first<{ locale?: string | null }>()
        : await db
            .prepare("SELECT locale FROM users WHERE lower(email) = ? LIMIT 1")
            .bind(normalizedEmail)
            .first<{ locale?: string | null }>();
      const rawDbLocale = (row?.locale || "").trim().toLowerCase().split(/[-_]/)[0];
      if (rawDbLocale && VALID_EMAIL_LOCALES.has(rawDbLocale as EmailLocale)) {
        return rawDbLocale as EmailLocale;
      }
    } catch {
      // Ignore transient D1 lookup errors and fall back cleanly
    }
  }

  return normalizeEmailLocale(opts.fallbackLang, isUa);
}

export function formatRegionalTotal(
  amount: number,
  cfg: { isCanada: boolean; isEurope: boolean; isUkraine: boolean }
): string {
  if (cfg.isUkraine) return `${amount} ₴`;
  if (cfg.isEurope) return `€${amount} EUR`;
  if (cfg.isCanada) return `$${amount} CAD`;
  return `$${amount} USD`;
}

export function getRegionalSupportContacts(cfg: {
  isEurope: boolean;
  isUkraine: boolean;
  supportEmail: string;
}) {
  const isEuroOrUa = cfg.isEurope || cfg.isUkraine;
  return {
    phoneDisplay: isEuroOrUa ? "+380 98 900 92 93" : "+1 (747) 306-0140",
    waUrl: isEuroOrUa ? "https://wa.me/380989009293" : "https://wa.me/17473060140",
    tgUrl: isEuroOrUa ? "https://t.me/+380989009293" : "https://t.me/evminovusa",
    tgLabel: isEuroOrUa ? "+380 98 900 92 93" : "@evminovusa",
    viberUrl: cfg.isUkraine ? "viber://chat?number=%2B380989009293" : null,
    supportEmail: cfg.supportEmail,
  };
}

const LOCALIZED_STATUS_LABELS: Record<EmailLocale, Record<string, string>> = {
  en: {
    new: "Order Received",
    operator_review: "In Review by Evminov Specialist",
    confirmed: "Order Confirmed by Operator",
    paid: "Payment Verified",
    in_production: "Preparing & Quality Check",
    shipped: "Shipped — In Transit",
    delivered: "Delivered",
    cancelled: "Cancelled",
  },
  es: {
    new: "Pedido Recibido",
    operator_review: "En Revisión por Especialista Evminov",
    confirmed: "Pedido Confirmado por el Operador",
    paid: "Pago Verificado",
    in_production: "Preparación y Control de Calidad",
    shipped: "Enviado — En Tránsito",
    delivered: "Entregado",
    cancelled: "Cancelado",
  },
  fr: {
    new: "Commande Reçue",
    operator_review: "En Cours d'Examen par un Spécialiste",
    confirmed: "Commande Confirmée par l'Opérateur",
    paid: "Paiement Vérifié",
    in_production: "Préparation & Contrôle Qualité",
    shipped: "Expédiée — En Transit",
    delivered: "Livrée",
    cancelled: "Annulée",
  },
  de: {
    new: "Bestellung Eingegangen",
    operator_review: "In Prüfung durch Evminov-Spezialisten",
    confirmed: "Bestellung vom Team Bestätigt",
    paid: "Zahlung Bestätigt",
    in_production: "Vorbereitung & Qualitätsprüfung",
    shipped: "Versandt — Unterwegs",
    delivered: "Zugestellt",
    cancelled: "Storniert",
  },
  pl: {
    new: "Zamówienie Przyjęte",
    operator_review: "Weryfikacja przez Specjalistę Evminov",
    confirmed: "Zamówienie Potwierdzone przez Operatora",
    paid: "Płatność Zweryfikowana",
    in_production: "Przygotowanie i Kontrola Jakości",
    shipped: "Wysłano — W Drodze",
    delivered: "Dostarczono",
    cancelled: "Anulowano",
  },
  nl: {
    new: "Bestelling Ontvangen",
    operator_review: "In Beoordeling door Evminov-Specialist",
    confirmed: "Bestelling Bevestigd door Operator",
    paid: "Betaling Gecontroleerd",
    in_production: "Voorbereiding & Kwaliteitscontrole",
    shipped: "Verzonden — Onderweg",
    delivered: "Bezorgd",
    cancelled: "Geannuleerd",
  },
  uk: {
    new: "Замовлення отримано",
    operator_review: "На перевірці спеціалістом Євмінова",
    confirmed: "Замовлення підтверджено оператором",
    paid: "Оплату підтверджено",
    in_production: "Підготовка та перевірка якості",
    shipped: "Відправлено — в дорозі",
    delivered: "Доставлено",
    cancelled: "Скасовано",
  },
  ru: {
    new: "Заказ получен",
    operator_review: "На проверке специалистом Евминова",
    confirmed: "Заказ подтверждён оператором",
    paid: "Оплата подтверждена",
    in_production: "Подготовка и проверка качества",
    shipped: "Отправлено — в пути",
    delivered: "Доставлено",
    cancelled: "Отменено",
  },
};

export function getLocalizedStatusLabel(status: string, lang: EmailLocale): string {
  return (
    LOCALIZED_STATUS_LABELS[lang]?.[status] ||
    LOCALIZED_STATUS_LABELS.en[status] ||
    status
  );
}

export function getLocalizedOrderSubject(
  mode: string,
  orderRef: string,
  lang: EmailLocale,
  calcAngle = 15
): string {
  if (mode === "protocol_lead") {
    const subjects: Record<EmailLocale, string> = {
      en: `Your Custom Evminov Spine Plan (${calcAngle}°) + Setup Guide`,
      es: `Tu Plan Personalizado Evminov (${calcAngle}°) + Guía de Inicio`,
      fr: `Votre Plan Personnalisé Evminov (${calcAngle}°) + Guide`,
      de: `Ihr persönlicher Evminov-Winkelplan (${calcAngle}°) + Guide`,
      pl: `Twój Indywidualny Plan Kąta Evminov (${calcAngle}°) + Poradnik`,
      nl: `Uw Persoonlijke Evminov-Hoekplan (${calcAngle}°) + Gids`,
      uk: `Ваш персональний план нахилу Evminov (${calcAngle}°) + Гайд`,
      ru: `Ваш персональный план наклона Evminov (${calcAngle}°) + Гайд`,
    };
    return subjects[lang] || subjects.en;
  }

  if (mode === "warranty_registration") {
    const subjects: Record<EmailLocale, string> = {
      en: `Evminov 1-Year Structural Warranty Registered (${orderRef})`,
      es: `Garantía Estructural Evminov de 1 Año Registrada (${orderRef})`,
      fr: `Garantie Structurelle Evminov 1 An Enregistrée (${orderRef})`,
      de: `Evminov 1-Jahres-Garantie Registriert (${orderRef})`,
      pl: `Roczna Gwarancja Evminov Zarejestrowana (${orderRef})`,
      nl: `Evminov 1 Jaar Garantie Geregistreerd (${orderRef})`,
      uk: `Офіційна гарантія Evminov на 1 рік зареєстрована (${orderRef})`,
      ru: `Официальная гарантия Evminov на 1 год зарегистрирована (${orderRef})`,
    };
    return subjects[lang] || subjects.en;
  }

  const orderSubjects: Record<EmailLocale, string> = {
    en: `Evminov Reservation Confirmed — ${orderRef}`,
    es: `Reserva Evminov Confirmada — ${orderRef}`,
    fr: `Réservation Evminov Confirmée — ${orderRef}`,
    de: `Evminov Bestellung Bestätigt — ${orderRef}`,
    pl: `Zamówienie Evminov Potwierdzone — ${orderRef}`,
    nl: `Evminov Bestelling Bevestigd — ${orderRef}`,
    uk: `Замовлення Evminov прийнято — ${orderRef}`,
    ru: `Заказ Evminov принят — ${orderRef}`,
  };
  return orderSubjects[lang] || orderSubjects.en;
}

export interface OrderEmailCopy {
  hello: string;
  valuedCustomer: string;
  reference: string;
  orderIntro: string;
  warrantyIntro: string;
  fullName: string;
  email: string;
  phone: string;
  stateOrCountry: string;
  shippingAddress: string;
  model: string;
  fulfillment: string;
  standAddon: string;
  receiptDocLabel: string;
  yesItemized: string;
  noLabel: string;
  estimatedTotal: string;
  customerNotes: string;
  notProvided: string;
  portalTrackPrefix: string;
  portalLinkText: string;
  portalFollowUp: string;
  receiptReadyNote: string;
  orderUpdateTag: string;
  statusUpdatedIntro: (orderRef: string, productName: string) => string;
  manualRegisteredIntro: (orderRef: string) => string;
  currentStatus: string;
  trackingNumber: string;
  operatorMessageHeader: string;
  helpPrefix: string;
  helpOrPortal: string;
  helpOrReply: string;
  statusLabel: string;
  destinationLabel: string;
  totalLabel: string;
}

export function getOrderEmailCopy(
  lang: EmailLocale,
  cfg: { isCanada: boolean; isEurope: boolean; isUkraine: boolean }
): OrderEmailCopy {
  const receiptNoteByLang: Record<EmailLocale, string> = {
    en: cfg.isCanada
      ? " (Extended Health / HSA ready)"
      : cfg.isEurope
        ? " (HS 9506.91 VAT / Private Insurance ready)"
        : cfg.isUkraine
          ? " (Official warranty & passport included)"
          : " (HSA/FSA ready)",
    es: cfg.isEurope
      ? " (factura comercial HS 9506.91 en EUR)"
      : " (con recibo detallado para HSA/FSA)",
    fr: cfg.isCanada
      ? " (reçu détaillé pour assurance santé)"
      : cfg.isEurope
        ? " (facture commerciale HS 9506.91 en EUR)"
        : " (reçu détaillé HSA/FSA)",
    de: " (detaillierte EUR-Rechnung HS 9506.91)",
    pl: " (szczegółowa faktura HS 9506.91 w EUR)",
    nl: " (gespecificeerde EUR-factuur HS 9506.91)",
    uk: cfg.isUkraine
      ? " (офіційний паспорт виробу та гарантійний талон у комплекті)"
      : cfg.isEurope
        ? " (деталізований інвойс EUR HS 9506.91)"
        : " (з деталізованим інвойсом для відшкодування)",
    ru: cfg.isUkraine
      ? " (официальный паспорт и гарантийный талон в комплекте)"
      : cfg.isEurope
        ? " (детализированный инвойс EUR HS 9506.91)"
        : " (с детализированным инвойсом)",
  };

  const tables: Record<EmailLocale, Omit<OrderEmailCopy, "receiptReadyNote">> = {
    en: {
      hello: "Hello",
      valuedCustomer: "Valued Customer",
      reference: "Reference",
      orderIntro: "Thank you for contacting Evminov Spine Systems. Our team has received your request with the following details:",
      warrantyIntro: "Your Evminov 1-Year Structural Warranty registration has been logged with the following details:",
      fullName: "Full Name",
      email: "Email",
      phone: "Phone",
      stateOrCountry: "State / Country",
      shippingAddress: "Shipping Address",
      model: "Model",
      fulfillment: "Fulfillment",
      standAddon: "+ Free-Standing Stand",
      receiptDocLabel: cfg.isEurope ? "Itemized EUR Invoice" : cfg.isUkraine ? "Warranty Passport" : "HSA/FSA Receipt",
      yesItemized: "Yes (Included)",
      noLabel: "No",
      estimatedTotal: "Estimated Total",
      customerNotes: "Customer Notes",
      notProvided: "Not provided",
      portalTrackPrefix: "Track your order status anytime in your ",
      portalLinkText: "Patient Portal",
      portalFollowUp: ". We will follow up within 1 business day with shipping confirmation and your itemized invoice",
      orderUpdateTag: "Order Update",
      statusUpdatedIntro: (ref, prod) => `Your order <strong>${ref}</strong> (${prod}) has been updated:`,
      manualRegisteredIntro: (ref) => `Your Evminov order <strong>${ref}</strong> has been registered by our operator:`,
      currentStatus: "Current Status",
      trackingNumber: "Tracking Number:",
      operatorMessageHeader: "Message from Evminov Specialist",
      helpPrefix: "Need faster help? Message our team on ",
      helpOrPortal: ", track your order live in your ",
      helpOrReply: ", or simply reply to this email.",
      statusLabel: "Status",
      destinationLabel: "Destination",
      totalLabel: "Total",
    },
    es: {
      hello: "Hola",
      valuedCustomer: "Estimado/a Cliente",
      reference: "Referencia",
      orderIntro: "Gracias por contactar con Evminov Spine Systems. Hemos recibido tu solicitud con los siguientes detalles:",
      warrantyIntro: "Tu registro de Garantía Estructural de 1 Año Evminov ha quedado guardado con estos datos:",
      fullName: "Nombre completo",
      email: "Correo electrónico",
      phone: "Teléfono",
      stateOrCountry: "Estado / País",
      shippingAddress: "Dirección de envío",
      model: "Modelo",
      fulfillment: "Modalidad de envío",
      standAddon: "+ Soporte Independiente",
      receiptDocLabel: cfg.isEurope ? "Factura EUR (HS 9506.91)" : "Recibo HSA/FSA",
      yesItemized: "Sí (Incluido)",
      noLabel: "No",
      estimatedTotal: "Total Estimado",
      customerNotes: "Notas del cliente",
      notProvided: "No indicado",
      portalTrackPrefix: "Consulta el estado de tu pedido en cualquier momento desde tu ",
      portalLinkText: "Portal del Paciente",
      portalFollowUp: ". Te responderemos en un plazo máximo de 1 día hábil con la confirmación de envío y tu factura detallada",
      orderUpdateTag: "Actualización de Pedido",
      statusUpdatedIntro: (ref, prod) => `Tu pedido <strong>${ref}</strong> (${prod}) ha sido actualizado:`,
      manualRegisteredIntro: (ref) => `Nuestro operador ha registrado tu pedido Evminov <strong>${ref}</strong>:`,
      currentStatus: "Estado Actual",
      trackingNumber: "Número de Seguimiento:",
      operatorMessageHeader: "Mensaje del Especialista Evminov",
      helpPrefix: "¿Necesitas ayuda rápida? Escríbenos por ",
      helpOrPortal: ", sigue el pedido en directo en tu ",
      helpOrReply: ", o responde directamente a este correo.",
      statusLabel: "Estado",
      destinationLabel: "Destino",
      totalLabel: "Total",
    },
    fr: {
      hello: "Bonjour",
      valuedCustomer: "Cher client",
      reference: "Référence",
      orderIntro: "Merci d'avoir contacté Evminov Spine Systems. Notre équipe a bien reçu votre demande avec les informations suivantes :",
      warrantyIntro: "Votre garantie constructeur Evminov d'un an a été enregistrée avec les détails ci-dessous :",
      fullName: "Nom complet",
      email: "E-mail",
      phone: "Téléphone",
      stateOrCountry: "Pays / Province / État",
      shippingAddress: "Adresse de livraison",
      model: "Modèle",
      fulfillment: "Mode d'expédition",
      standAddon: "+ Support Autoportant",
      receiptDocLabel: cfg.isEurope ? "Facture EUR (HS 9506.91)" : "Reçu détaillé",
      yesItemized: "Oui (Inclus)",
      noLabel: "Non",
      estimatedTotal: "Total Estimé",
      customerNotes: "Notes client",
      notProvided: "Non renseigné",
      portalTrackPrefix: "Suivez l'avancement de votre commande à tout moment dans votre ",
      portalLinkText: "Portail Patient",
      portalFollowUp: ". Nous vous recontacterons sous 1 jour ouvré avec la confirmation d'expédition et votre facture détaillée",
      orderUpdateTag: "Mise à jour de Commande",
      statusUpdatedIntro: (ref, prod) => `Votre commande <strong>${ref}</strong> (${prod}) a été mise à jour :`,
      manualRegisteredIntro: (ref) => `Votre commande Evminov <strong>${ref}</strong> a été enregistrée par notre opérateur :`,
      currentStatus: "Statut Actuel",
      trackingNumber: "Numéro de Suivi :",
      operatorMessageHeader: "Message de l'Équipe Evminov",
      helpPrefix: "Besoin d'une réponse rapide ? Écrivez-nous sur ",
      helpOrPortal: ", suivez votre colis dans votre ",
      helpOrReply: ", ou répondez simplement à cet e-mail.",
      statusLabel: "Statut",
      destinationLabel: "Destination",
      totalLabel: "Total",
    },
    de: {
      hello: "Hallo",
      valuedCustomer: "Sehr geehrte(r) Kundin/Kunde",
      reference: "Bestellnummer",
      orderIntro: "Vielen Dank für Ihre Anfrage bei Evminov Spine Systems. Wir haben Ihre Bestellung mit folgenden Angaben erhalten:",
      warrantyIntro: "Ihre 1-Jahres-Herstellergarantie wurde mit folgenden Angaben registriert:",
      fullName: "Vollständiger Name",
      email: "E-Mail",
      phone: "Telefon",
      stateOrCountry: "Land / Region",
      shippingAddress: "Lieferadresse",
      model: "Modell",
      fulfillment: "Versandart",
      standAddon: "+ Freistehendes Stativ",
      receiptDocLabel: "Detaillierte EUR-Rechnung",
      yesItemized: "Ja (Enthalten)",
      noLabel: "Nein",
      estimatedTotal: "Voraussichtlicher Gesamtbetrag",
      customerNotes: "Kundenhinweise",
      notProvided: "Nicht angegeben",
      portalTrackPrefix: "Verfolgen Sie den Status jederzeit in Ihrem ",
      portalLinkText: "Kundenportal",
      portalFollowUp: ". Wir melden uns innerhalb von 1 Werktag mit der Versandbestätigung und Ihrer detaillierten Rechnung",
      orderUpdateTag: "Bestell-Update",
      statusUpdatedIntro: (ref, prod) => `Ihre Bestellung <strong>${ref}</strong> (${prod}) wurde aktualisiert:`,
      manualRegisteredIntro: (ref) => `Ihre Evminov-Bestellung <strong>${ref}</strong> wurde durch unser Team erfasst:`,
      currentStatus: "Aktueller Status",
      trackingNumber: "Sendungsnummer:",
      operatorMessageHeader: "Nachricht vom Evminov-Team",
      helpPrefix: "Brauchen Sie schnelle Hilfe? Schreiben Sie uns per ",
      helpOrPortal: ", prüfen Sie den Status in Ihrem ",
      helpOrReply: ", oder antworten Sie einfach auf diese E-Mail.",
      statusLabel: "Status",
      destinationLabel: "Zieladresse",
      totalLabel: "Gesamt",
    },
    pl: {
      hello: "Dzień dobry",
      valuedCustomer: "Szanowny Kliencie",
      reference: "Numer referencyjny",
      orderIntro: "Dziękujemy za kontakt z Evminov Spine Systems. Otrzymaliśmy Twoje zgłoszenie z następującymi danymi:",
      warrantyIntro: "Twoja roczna gwarancja Evminov została zarejestrowana z poniższymi danymi:",
      fullName: "Imię i nazwisko",
      email: "E-mail",
      phone: "Telefon",
      stateOrCountry: "Kraj / Region",
      shippingAddress: "Adres dostawy",
      model: "Model",
      fulfillment: "Forma dostawy",
      standAddon: "+ Wolnostojący Stojak",
      receiptDocLabel: "Faktura EUR (HS 9506.91)",
      yesItemized: "Tak (W zestawie)",
      noLabel: "Nie",
      estimatedTotal: "Szacowana Kwota",
      customerNotes: "Uwagi klienta",
      notProvided: "Nie podano",
      portalTrackPrefix: "Śledź status zamówienia w dowolnym momencie w swoim ",
      portalLinkText: "Portalu Pacjenta",
      portalFollowUp: ". Skontaktujemy się w ciągu 1 dnia roboczego z potwierdzeniem wysyłki i szczegółową fakturą",
      orderUpdateTag: "Aktualizacja Zamówienia",
      statusUpdatedIntro: (ref, prod) => `Twoje zamówienie <strong>${ref}</strong> (${prod}) zostało zaktualizowane:`,
      manualRegisteredIntro: (ref) => `Twoje zamówienie Evminov <strong>${ref}</strong> zostało zarejestrowane przez operatora:`,
      currentStatus: "Aktualny Status",
      trackingNumber: "Numer Przesyłki:",
      operatorMessageHeader: "Wiadomość od Zespołu Evminov",
      helpPrefix: "Potrzebujesz szybkiej pomocy? Napisz do nas na ",
      helpOrPortal: ", sprawdź status w ",
      helpOrReply: ", albo po prostu odpowiedz na ten e-mail.",
      statusLabel: "Status",
      destinationLabel: "Adres dostawy",
      totalLabel: "Suma",
    },
    nl: {
      hello: "Hallo",
      valuedCustomer: "Beste klant",
      reference: "Referentie",
      orderIntro: "Bedankt voor uw bestelling bij Evminov Spine Systems. Wij hebben uw aanvraag met onderstaande gegevens ontvangen:",
      warrantyIntro: "Uw Evminov-fabrieksgarantie van 1 jaar is geregistreerd met deze gegevens:",
      fullName: "Volledige naam",
      email: "E-mail",
      phone: "Telefoon",
      stateOrCountry: "Land / Provincie",
      shippingAddress: "Bezorgadres",
      model: "Model",
      fulfillment: "Verzendwijze",
      standAddon: "+ Vrijstaande Standaard",
      receiptDocLabel: "EUR-Factuur (HS 9506.91)",
      yesItemized: "Ja (Inbegrepen)",
      noLabel: "Nee",
      estimatedTotal: "Geschat Totaal",
      customerNotes: "Opmerkingen",
      notProvided: "Niet opgegeven",
      portalTrackPrefix: "Volg uw bestelling op elk moment via uw ",
      portalLinkText: "Patiëntenportaal",
      portalFollowUp: ". We nemen binnen 1 werkdag contact op met verzendbevestiging en gespecificeerde factuur",
      orderUpdateTag: "Bestelupdate",
      statusUpdatedIntro: (ref, prod) => `Uw bestelling <strong>${ref}</strong> (${prod}) is bijgewerkt:`,
      manualRegisteredIntro: (ref) => `Uw Evminov-bestelling <strong>${ref}</strong> is geregistreerd door onze medewerker:`,
      currentStatus: "Huidige Status",
      trackingNumber: "Track & Trace-nummer:",
      operatorMessageHeader: "Bericht van het Evminov-team",
      helpPrefix: "Sneller hulp nodig? Stuur ons een bericht via ",
      helpOrPortal: ", volg uw bestelling live in uw ",
      helpOrReply: ", of beantwoord deze e-mail.",
      statusLabel: "Status",
      destinationLabel: "Bestemming",
      totalLabel: "Totaal",
    },
    uk: {
      hello: "Вітаємо",
      valuedCustomer: "Шановний клієнте",
      reference: "Номер замовлення",
      orderIntro: "Дякуємо за замовлення в Evminov Spine Systems. Ми отримали вашу заявку з такими даними:",
      warrantyIntro: "Вашу офіційну 1-річну гарантію Evminov зареєстровано з такими даними:",
      fullName: "Ім’я та прізвище",
      email: "Електронна пошта",
      phone: "Телефон",
      stateOrCountry: cfg.isUkraine ? "Область / Місто" : "Країна / Штат",
      shippingAddress: "Адреса доставки",
      model: "Модель",
      fulfillment: "Доставка",
      standAddon: "+ Розбірна стійка-драбинка",
      receiptDocLabel: cfg.isUkraine ? "Паспорт і гарантійний талон" : cfg.isEurope ? "Деталізований інвойс EUR" : "Чек для відшкодування",
      yesItemized: "Так (у комплекті)",
      noLabel: "Ні",
      estimatedTotal: "Орієнтовна сума",
      customerNotes: "Коментар клієнта",
      notProvided: "Не вказано",
      portalTrackPrefix: "Відстежуйте статус замовлення в будь-який час у вашому ",
      portalLinkText: "Особистому кабінеті",
      portalFollowUp: ". Наш менеджер зв’яжеться з вами протягом 1 робочого дня для підтвердження відправки та деталей оплати",
      orderUpdateTag: "Оновлення замовлення",
      statusUpdatedIntro: (ref, prod) => `Статус вашого замовлення <strong>${ref}</strong> (${prod}) оновлено:`,
      manualRegisteredIntro: (ref) => `Ваш менеджер оформив замовлення Evminov <strong>${ref}</strong>:`,
      currentStatus: "Поточний статус",
      trackingNumber: "ТТН / Трекінг-номер:",
      operatorMessageHeader: "Повідомлення від менеджера Evminov",
      helpPrefix: "Потрібна швидка консультація? Напишіть нам у ",
      helpOrPortal: ", відстежуйте статус у ",
      helpOrReply: ", або просто відповідайте на цей лист.",
      statusLabel: "Статус",
      destinationLabel: "Адреса доставки",
      totalLabel: "Сума",
    },
    ru: {
      hello: "Здравствуйте",
      valuedCustomer: "Уважаемый клиент",
      reference: "Номер заказа",
      orderIntro: "Спасибо за обращение в Evminov Spine Systems. Мы получили вашу заявку со следующими данными:",
      warrantyIntro: "Ваша официальная гарантия Evminov на 1 год зарегистрирована со следующими данными:",
      fullName: "Имя и фамилия",
      email: "Электронная почта",
      phone: "Телефон",
      stateOrCountry: cfg.isUkraine ? "Область / Город" : "Страна / Штат",
      shippingAddress: "Адрес доставки",
      model: "Модель",
      fulfillment: "Доставка",
      standAddon: "+ Разборная стойка-лесенка",
      receiptDocLabel: cfg.isUkraine ? "Паспорт и гарантийный талон" : cfg.isEurope ? "Детализированный инвойс EUR" : "Чек для возмещения",
      yesItemized: "Да (в комплекте)",
      noLabel: "Нет",
      estimatedTotal: "Ориентировочная сумма",
      customerNotes: "Комментарий клиента",
      notProvided: "Не указано",
      portalTrackPrefix: "Отслеживайте статус заказа в любое время в вашем ",
      portalLinkText: "Личном кабинете",
      portalFollowUp: ". Наш менеджер свяжется с вами в течение 1 рабочего дня для подтверждения отправки и деталей оплаты",
      orderUpdateTag: "Обновление заказа",
      statusUpdatedIntro: (ref, prod) => `Статус вашего заказа <strong>${ref}</strong> (${prod}) обновлён:`,
      manualRegisteredIntro: (ref) => `Наш оператор зарегистрировал ваш заказ Evminov <strong>${ref}</strong>:`,
      currentStatus: "Текущий статус",
      trackingNumber: "ТТН / Трек-номер:",
      operatorMessageHeader: "Сообщение от специалиста Evminov",
      helpPrefix: "Нужен быстрый ответ? Напишите нам в ",
      helpOrPortal: ", отслеживайте заказ в ",
      helpOrReply: ", или просто ответьте на это письмо.",
      statusLabel: "Статус",
      destinationLabel: "Адрес доставки",
      totalLabel: "Сумма",
    },
  };

  return {
    ...tables[lang],
    receiptReadyNote: receiptNoteByLang[lang],
  };
}

export function getProtocolLeadPlNlCopy(
  lang: "pl" | "nl",
  ctx: {
    calcAngle: number;
    calcPull: number;
    calcDuration: number;
    gentleStartAngle: number;
    contactPhoneDisplay: string;
  }
) {
  if (lang === "pl") {
    return {
      subject: `Twój Indywidualny Plan Kąta Evminov (${ctx.calcAngle}°) + Poradnik`,
      preheader: `Bezpieczny kąt ${ctx.calcAngle}°, siła ciągu ${ctx.calcPull} lb i dopasowana składana Deska Jewminowa + wideo instruktażowe.`,
      eyebrow: "INDYWIDUALNY PLAN DLA KRĘGOSŁUPA • OD 1996",
      title: `Twój Bezpieczny Plan Odciążenia: ${ctx.calcAngle}°`,
      intro: "Poniżej znajdziesz indywidualnie wyliczony bezpieczny kąt nachylenia głową do góry, rekomendowany model składanej Deski Jewminowa, łagodny plan na 14 dni oraz oficjalne wideo.",
      kpiAngle: "Kąt docelowy",
      kpiPull: "Siła osiowa",
      kpiDisc: "Odciążenie",
      minDay: "min/dzień",
      bwLabel: "masy ciała",
      profileLabel: "Twój profil",
      headUpNote: "Głową do góry (bez napływu krwi)",
      recTitle: "DOPASOWANA DESKA EVMINOV DLA TWOJEGO PROFILU",
      recSpecs: "Jasna (Sosna) lub Ciemna (Orzech) • Pętla Glissona gratis • 1 Rok Gwarancji",
      fromLabel: "Od",
      ctaOrder: "Zamów Tę Konfigurację →",
      ctaWhatsApp: `Napisz na WhatsApp (${ctx.contactPhoneDisplay})`,
      ctaCalc: "Zmień Parametry w Kalkulatorze",
      starterTitle: "Łagodny Start: Plan na Pierwsze 14 Dni",
      step1Title: `Dni 1–3 • Spokojna adaptacja (${ctx.gentleStartAngle}°)`,
      step1Desc: "5–8 minut relaksującego leżenia głową w górę ze spokojnym oddechem — zero napięcia.",
      step2Title: `Dni 4–7 • Odciążenie docelowe (${ctx.calcAngle}°)`,
      step2Desc: `${ctx.calcDuration} min/dzień łagodnego wydłużania kręgosłupa + delikatne mikroruchy stabilizujące.`,
      step3Title: "Tydzień 2+ • Pełna higiena kręgosłupa",
      step3Desc: "Dodaj 3–5 min delikatnego odciążenia szyi za pomocą bezpłatnej Pętli Glissona (8°–12°).",
      videoBadge: "OFICJALNE WIDEO • 4:15",
      videoTitle: "Zobacz Deskę Jewminowa w Działaniu + Instrukcję Montażu",
      videoDesc: "Prawdziwe ćwiczenia, montaż do ściany oraz rozkładany 4-częściowy stojak bez wiercenia.",
      videoCta: "Obejrzyj Wideo →",
      whyTitle: "Dlaczego ponad 100 000 osób wybiera Evminov zamiast stołu inwersyjnego",
      why1: "Głowa zawsze powyżej serca — bezpieczne dla ciśnienia i oczu, bez ucisku kostek.",
      why2: "Wielowarstwowe drewno karpackie łączy dekompresję z aktywnym wzmocnieniem mięśni głębokich.",
      why3: "Składane panele 3- i 2-częściowe (≤120 cm), 8 akcesoriów, faktura EUR (0% cła UE) i 1 Rok Gwarancji.",
      exploreTitle: "Przydatne Poradniki i Porównania",
      linkProducts: "Porównaj modele składane 3- i 2-częściowe",
      linkCompare: "Deska Jewminowa vs. Ławki inwersyjne, Teeter i SportPlus",
      linkCenters: "30 lat historii klinicznej i patenty",
      linkGuides: "Poradniki: L4–S1, stenoza, rwa kulszowa i montaż",
      linkShipping: "Dostawa kurierska w UE i na świecie (1–2 tyg.)",
      linkPortal: "Portal Pacjenta i lista kontrolna montażu",
      shippingLabel: "Dostawa UE i świat:",
      shippingNote: "Monitorowana wysyłka kurierska modeli składanych z 0% cła w UE (HS 9506.91). Gwarancja 1 rok.",
    };
  }

  return {
    subject: `Uw Persoonlijke Evminov-Hoekplan (${ctx.calcAngle}°) + Gids`,
    preheader: `Veilige hoek ${ctx.calcAngle}°, ${ctx.calcPull} lb trekkracht en uw passende opvouwbare Evminov Board + officiële video.`,
    eyebrow: "PERSOONLIJK RUGPROTOCOLL • SINDS 1996",
    title: `Uw Veilige Ontlastingsplan: ${ctx.calcAngle}°`,
    intro: "Hieronder vindt u uw persoonlijke hoekberekening met het hoofd omhoog, het best passende vouwbare Evminov Board, uw rustige 14-daagse startschema en onze officiële demonstratievideo.",
    kpiAngle: "Start-hoek",
    kpiPull: "Axiale trek",
    kpiDisc: "Ontlasting",
    minDay: "min/dag",
    bwLabel: "lichaamsgewicht",
    profileLabel: "Uw profiel",
    headUpNote: "Hoofd omhoog (geen bloeddrukstuwing)",
    recTitle: "BEST PASSENDE EVMINOV BOARD VOOR UW PROFIEL",
    recSpecs: "Licht (Els) of Donker (Walnoot) • Gratis Glisson-neklus • 1 Jaar Garantie",
    fromLabel: "Vanaf",
    ctaOrder: "Bestel Deze Configuratie →",
    ctaWhatsApp: `Stel een vraag via WhatsApp (${ctx.contactPhoneDisplay})`,
    ctaCalc: "Calculator opnieuw aanpassen",
    starterTitle: "Uw Rustige 14-Daagse Startschema",
    step1Title: `Dagen 1–3 • Rustige gewenning (${ctx.gentleStartAngle}°)`,
    step1Desc: "5–8 minuten ontspannen liggen met het hoofd boven hartniveau en rustige ademhaling.",
    step2Title: `Dagen 4–7 • Gerichte ontlasting (${ctx.calcAngle}°)`,
    step2Desc: `${ctx.calcDuration} min/dag milde axiale verlenging + subtiele bewegingen voor diepe rugspieren.`,
    step3Title: "Week 2+ • Complete rughygiëne",
    step3Desc: "Voeg 3–5 min zachte nekontlasting toe met uw gratis katoenen Glisson-lus (8°–12°).",
    videoBadge: "OFFICIËLE DEMO • 4:15",
    videoTitle: "Bekijk het Evminov Board in Actie + Montagehandleiding",
    videoDesc: "Echte oefeningen met hoofd omhoog, wandmontage en het boorvrije 4-delige ladderstatief.",
    videoCta: "Bekijk Officiële Video's →",
    whyTitle: "Waarom 100.000+ gebruikers Evminov verkiezen boven inversietafels",
    why1: "Hoofd blijft rustig boven het hart — geen druk op ogen of bloedvaten en geen enkelklemmen.",
    why2: "Veerkrachtig Karpaten-hout combineert ontlasting met actieve training van diepe rugspieren.",
    why3: "Compacte 3- en 2-delige vouwborden (≤120 cm), 8 accessoires, 0% EU-invoerrecht & 1 Jaar Garantie.",
    exploreTitle: "Handige Gidsen & Vergelijkingen",
    linkProducts: "Vergelijk 3-delige & 2-delige Vouwborden",
    linkCompare: "Evminov vs. Inversietafels, Teeter & SportPlus",
    linkCenters: "30 Jaar Klinische Historie & Patenten",
    linkGuides: "Gidsen: L4–S1, Stenose, Ischias & Nekverzorging",
    linkShipping: "EU & Internationale Koeriersbezorging (1–2 weken)",
    linkPortal: "Patiëntenportaal & Montage-checklist",
    shippingLabel: "EU & Bezorging:",
    shippingNote: "Aangetekende koeriersbezorging voor vouwborden (0% EU-invoerrecht onder HS 9506.91). 1 jaar garantie.",
  };
}

function escapeMailHtml(s: string): string {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

interface OnboardingCopy {
  badge: string;
  title: string;
  intro: string;
  steps: [string, string, string];
  cta: string;
}

const DELIVERED_ONBOARDING_COPY: Record<EmailLocale, OnboardingCopy> = {
  en: {
    badge: "Days 1–7 Quick-Start Checklist",
    title: "Your Evminov Board Has Arrived — Start Gently (8°–12°)",
    intro: "To let your paraspinal muscles and discs adapt smoothly during the first week:",
    steps: [
      "Verify mounting hooks or Ladder Stand lock pins before the first session.",
      "Set a gentle 8°–12° angle for Days 1–7: 3–5 minutes per session, 1–2 times daily, breathing calmly with relaxed shoulders.",
      "Avoid sudden jumps or pushing into sharp pain. Log angle & comfort in your Patient Portal.",
    ],
    cta: "Open Setup & Training Checklist →",
  },
  es: {
    badge: "Guía Rápida Días 1–7",
    title: "Su Tabla Evminov Ha Llegado — Comience Suavemente (8°–12°)",
    intro: "Para que su musculatura paravertebral y discos se adapten progresivamente:",
    steps: [
      "Verifique la fijación de los ganchos de pared o la escalera antes de usar.",
      "Use un ángulo suave de 8°–12° los días 1–7: 3–5 minutos, 1–2 veces al día, sin dolor agudo.",
      "Registre su ángulo diario y siga la guía ilustrada en su Portal de Paciente.",
    ],
    cta: "Abrir Guía de Inicio en el Portal →",
  },
  fr: {
    badge: "Guide Rapide Jours 1–7",
    title: "Votre Planche Evminov Est Arrivée — Démarrez en Douceur (8°–12°)",
    intro: "Pour habituer progressivement vos muscles profonds du dos durant la première semaine :",
    steps: [
      "Vérifiez la fixation murale ou les goupilles de sécurité du support avant la 1ʳᵉ séance.",
      "Réglez une pente douce de 8°–12° (3–5 min, 1 à 2 fois/jour) sans jamais forcer sur une douleur.",
      "Suivez votre checklist et vos séances guidées depuis votre Portail Client.",
    ],
    cta: "Ouvrir la Checklist d'Installation →",
  },
  de: {
    badge: "Schnellstart Tage 1–7",
    title: "Ihr Evminov-Brett Ist Angekommen — Sanft Starten (8°–12°)",
    intro: "So gewöhnen sich Ihre tiefe Rückenmuskulatur und Bandscheiben optimal ein:",
    steps: [
      "Wandhaken bzw. Sprossenleiter-Arretierung vor dem ersten Training fest prüfen.",
      "In Woche 1 mit flachem Winkel (8°–12°) starten: 3–5 Minuten ruhig atmen, ohne Schmerz.",
      "Montage-Checkliste und Übungsprotokolle direkt im Patientenportal aufrufen.",
    ],
    cta: "Einrichtungs-Checkliste Öffnen →",
  },
  pl: {
    badge: "Szybki Start Dni 1–7",
    title: "Twoja Deska Evminowa Dotarła — Zacznij Spokojnie (8°–12°)",
    intro: "Aby bezpiecznie rozluźnić mięśnie przykręgosłupowe w pierwszym tygodniu:",
    steps: [
      "Przed pierwszym użyciem sprawdź stabilność haków ściennych lub stojaka.",
      "Ustaw łagodny kąt 8°–12° na 3–5 minut (1–2 razy dziennie) bez gwałtownych ruchów.",
      "Otwórz listę kontrolną montażu i dziennik postępów w Panelu Klienta.",
    ],
    cta: "Otwórz Instrukcję Startową →",
  },
  nl: {
    badge: "Snelstart Dag 1–7",
    title: "Uw Evminov-Bord Is Bezorgd — Begin Rustig (8°–12°)",
    intro: "Laat uw diepe rugspieren en tussenwervelschijven in week 1 geleidelijk wennen:",
    steps: [
      "Controleer voor de eerste sessie altijd de muurhaken of de vergrendeling van de standaard.",
      "Start met een lichte hoek van 8°–12° (3–5 minuten, 1–2x per dag) zonder pijn te forceren.",
      "Bekijk de montage-checklist en oefengids in uw Patiëntenportaal.",
    ],
    cta: "Open Startgids in Portaal →",
  },
  uk: {
    badge: "Чек-лист перших 7 днів",
    title: "Ваш Профілактор Євмінова доставлено — починайте плавно (8°–12°)",
    intro: "Щоб глибокі м’язи спини та міжхребцеві диски комфортно адаптувалися у 1-й тиждень:",
    steps: [
      "Перед першим заняттям перевірте надійність дюбель-гаків або фіксаторів стійки-драбинки.",
      "Почніть із м’якого кута 8°–12°: 3–5 хвилин 1–2 рази на день, плавне дихання, без різких рухів та гострого болю.",
      "Відкрийте покрокову інструкцію монтажу та щоденник занять у Кабінеті пацієнта.",
    ],
    cta: "Відкрити інструкцію у Кабінеті →",
  },
  ru: {
    badge: "Чек-лист первых 7 дней",
    title: "Ваш Профилактор Евминова доставлен — начинайте плавно (8°–12°)",
    intro: "Чтобы глубокие мышцы спины и диски мягко адаптировались в первую неделю:",
    steps: [
      "Перед первым занятием проверьте фиксацию настенных крюков или замков стойки-лесенки.",
      "Начните с мягкого угла 8°–12°: 3–5 минут 1–2 раза в день, без резких движений и боли.",
      "Откройте пошаговую инструкцию установки и дневник занятий в Личном кабинете.",
    ],
    cta: "Открыть инструкцию в Кабинете →",
  },
};

export function getDeliveredOnboardingHtml(
  lang: EmailLocale,
  _cfg: { isCanada: boolean; isEurope: boolean; isUkraine: boolean },
  portalUrl: string
): string {
  const c = DELIVERED_ONBOARDING_COPY[lang] || DELIVERED_ONBOARDING_COPY.en;
  return `
    <div style="background:#f0fdfa;border:1px solid #99f6e4;border-radius:10px;padding:16px 18px;margin:16px 0;">
      <div style="font-size:11px;text-transform:uppercase;letter-spacing:0.06em;color:#0f766e;font-weight:800;">${escapeMailHtml(c.badge)}</div>
      <div style="font-size:16px;font-weight:800;color:#0f172a;margin:4px 0 8px;">${escapeMailHtml(c.title)}</div>
      <p style="margin:0 0 8px;font-size:13px;color:#334155;">${escapeMailHtml(c.intro)}</p>
      <ol style="margin:0 0 12px;padding-left:18px;font-size:13px;color:#1e293b;line-height:1.55;">
        <li style="margin-bottom:4px;">${escapeMailHtml(c.steps[0])}</li>
        <li style="margin-bottom:4px;">${escapeMailHtml(c.steps[1])}</li>
        <li>${escapeMailHtml(c.steps[2])}</li>
      </ol>
      <a href="${escapeMailHtml(portalUrl)}" style="display:inline-block;background:#0f766e;color:#ffffff;text-decoration:none;font-weight:700;font-size:13px;padding:9px 14px;border-radius:8px;">${escapeMailHtml(c.cta)}</a>
    </div>`;
}

export interface ReviewRequestCopy {
  subject: (orderRef: string) => string;
  tag: string;
  hello: string;
  intro: (orderRef: string, productName: string) => string;
  askBody: string;
  photoTip: string;
  referralHeadline: string;
  referralDesc: string;
  referralLabel: string;
  portalCta: string;
  replyHint: string;
}

const REVIEW_REQUEST_COPY: Record<EmailLocale, ReviewRequestCopy> = {
  en: {
    subject: (ref) => `How is your Evminov Board? Quick check-in & 5% friend pass (${ref})`,
    tag: "2-Week Spine Check-In",
    hello: "Hello",
    intro: (ref, product) =>
      `It has been a couple of weeks since your <strong>${escapeMailHtml(product)}</strong> (${escapeMailHtml(ref)}) arrived.`,
    askBody:
      "If you have 30 seconds, simply reply to this email or leave a quick note in your Portal about how your gentle decompression routine feels.",
    photoTip:
      "Home setup photos (on a wall hook or Ladder Stand) help future buyers see how compact the board fits in a real room — feel free to attach one in reply!",
    referralHeadline: "Give 5% Off to a Friend or Clinic",
    referralDesc:
      "Share your personal owner referral code below — anyone ordering a board gets 5% off, and our team prioritizes your referrals:",
    referralLabel: "Your Owner Code",
    portalCta: "Leave Note or Copy Referral Link →",
    replyHint: "Or simply reply to this email — our specialist team reads every message.",
  },
  es: {
    subject: (ref) => `¿Cómo va su Tabla Evminov? Seguimiento y cupón 5% (${ref})`,
    tag: "Seguimiento 2 Semanas",
    hello: "Hola",
    intro: (ref, product) =>
      `Han pasado dos semanas desde que recibió su <strong>${escapeMailHtml(product)}</strong> (${escapeMailHtml(ref)}).`,
    askBody:
      "¿Cómo se siente con sus primeros ejercicios? Responda a este correo con su comentario breve.",
    photoTip:
      "Una foto de cómo instaló la tabla en casa ayuda muchísimo a otros clientes a visualizar el espacio necesario.",
    referralHeadline: "Regale un 5% de Descuento",
    referralDesc:
      "Comparta su código personal de propietario para que amigos o fisioterapeutas reciban 5% en su tabla:",
    referralLabel: "Su Código Personal",
    portalCta: "Abrir Portal y Enlace de Referido →",
    replyHint: "También puede responder directamente a este correo.",
  },
  fr: {
    subject: (ref) => `Vos premières semaines avec Evminov ? + Code -5% (${ref})`,
    tag: "Suivi à 2 Semaines",
    hello: "Bonjour",
    intro: (ref, product) =>
      `Cela fait environ deux semaines que votre <strong>${escapeMailHtml(product)}</strong> (${escapeMailHtml(ref)}) a été livrée.`,
    askBody:
      "Répondez simplement à cet e-mail pour nous partager vos premières sensations ou poser une question sur l'angle d'inclinaison.",
    photoTip:
      "Une photo de votre installation murale ou sur support aide beaucoup les futurs utilisateurs — n'hésitez pas à la joindre en réponse !",
    referralHeadline: "Offrez -5% à un Proche ou Kiné",
    referralDesc:
      "Partagez votre code personnel ci-dessous pour offrir 5 % de réduction sur toute planche Evminov :",
    referralLabel: "Votre Code Propriétaire",
    portalCta: "Accéder au Portail & Lien →",
    replyHint: "Ou répondez directement à cet e-mail.",
  },
  de: {
    subject: (ref) => `Wie läuft Ihr Evminov-Training? Kurzes Check-in & 5% Code (${ref})`,
    tag: "2-Wochen-Check-in",
    hello: "Hallo",
    intro: (ref, product) =>
      `Ihr <strong>${escapeMailHtml(product)}</strong> (${escapeMailHtml(ref)}) ist nun seit rund zwei Wochen bei Ihnen.`,
    askBody:
      "Antworten Sie uns gerne kurz auf diese E-Mail, wie sich die sanften Dehnungsübungen anfühlen oder falls Sie Tipps zum Neigungswinkel wünschen.",
    photoTip:
      "Ein kurzes Foto Ihrer Wand- oder Ständermontage hilft anderen Kundinnen und Kunden bei der Raumplanung — einfach per Antwort senden!",
    referralHeadline: "5% Empfehlungscode für Freunde & Praxis",
    referralDesc:
      "Teilen Sie Ihren persönlichen Eigentümer-Code für 5 % Rabatt auf jedes neue Evminov-Brett:",
    referralLabel: "Ihr Persönlicher Code",
    portalCta: "Zum Portal & Empfehlungslink →",
    replyHint: "Oder antworten Sie einfach direkt auf diese E-Mail.",
  },
  pl: {
    subject: (ref) => `Jak pierwsze treningi na Desce Evminowa? + Kod -5% (${ref})`,
    tag: "Kontrola po 2 Tygodniach",
    hello: "Dzień dobry",
    intro: (ref, product) =>
      `Minęły około dwa tygodnie od dostarczenia Państwa modelu <strong>${escapeMailHtml(product)}</strong> (${escapeMailHtml(ref)}).`,
    askBody:
      "Będziemy wdzięczni za krótką odpowiedź na ten e-mail, jak sprawdza się łagodna dekompresja w pierwszych tygodniach.",
    photoTip:
      "Zdjęcie montażu w domu lub gabinecie bardzo pomaga innym osobom zobaczyć, jak mało miejsca zajmuje deska.",
    referralHeadline: "Podaruj 5% Zniżki Znajomym",
    referralDesc:
      "Udostępnij swój indywidualny kod właściciela, aby znajomi lub fizjoterapeuci otrzymali 5% rabatu:",
    referralLabel: "Twój Kod Polecający",
    portalCta: "Otwórz Panel i Link Polecający →",
    replyHint: "Możesz też po prostu odpowiedzieć na tę wiadomość.",
  },
  nl: {
    subject: (ref) => `Hoe bevalt uw Evminov-Bord? Check-in & 5% code (${ref})`,
    tag: "Check-in na 2 Weken",
    hello: "Hallo",
    intro: (ref, product) =>
      `Uw <strong>${escapeMailHtml(product)}</strong> (${escapeMailHtml(ref)}) is nu ongeveer twee weken in huis.`,
    askBody:
      "Laat ons in een korte reactie op deze e-mail weten hoe uw eerste sessies verlopen of stel gerust vragen over de hellingshoek.",
    photoTip:
      "Een foto van hoe het bord bij u thuis hangt helpt toekomstige gebruikers enorm — stuur hem gerust mee!",
    referralHeadline: "Geef 5% Korting aan Vrienden",
    referralDesc:
      "Deel uw persoonlijke eigenaarscode zodat kennissen of therapeuten 5% korting krijgen:",
    referralLabel: "Uw Persoonlijke Code",
    portalCta: "Open Portaal & Deellink →",
    replyHint: "Of beantwoord direct deze e-mail.",
  },
  uk: {
    subject: (ref) => `Як перші заняття на Профілакторі Євмінова? + Код -5% (${ref})`,
    tag: "Турбота через 2 тижні після доставки",
    hello: "Вітаємо",
    intro: (ref, product) =>
      `Минуло вже близько двох тижнів після доставки вашого <strong>${escapeMailHtml(product)}</strong> (${escapeMailHtml(ref)}).`,
    askBody:
      "Поділіться у відповідь на цей лист, як почувається спина після перших плавних занять на куті 8°–12° — наші методисти завжди раді підказати по комплексу.",
    photoTip:
      "Якщо сфотографуєте Профілактор у вашому інтер’єрі (на стіні чи стійці-драбинці) і надішлете у відповідь — це дуже допоможе новим власникам оцінити компактність.",
    referralHeadline: "Подаруйте близьким знижку 5%",
    referralDesc:
      "Поділіться вашим персональним кодом власника — друзі або реабілітологи отримають 5% знижки при замовленні:",
    referralLabel: "Ваш реферальний код",
    portalCta: "Відкрити Кабінет і посилання →",
    replyHint: "Або просто дайте відповідь на цей лист — ми читаємо кожне повідомлення.",
  },
  ru: {
    subject: (ref) => `Как первые занятия на Профилакторе Евминова? + Код -5% (${ref})`,
    tag: "Забота через 2 недели после доставки",
    hello: "Здравствуйте",
    intro: (ref, product) =>
      `Прошло около двух недель с момента доставки вашего <strong>${escapeMailHtml(product)}</strong> (${escapeMailHtml(ref)}).`,
    askBody:
      "Напишите в ответ на это письмо, как проходят первые плавные занятия — наши специалисты с радостью подскажут по углу наклона и упражнениям.",
    photoTip:
      "Фотография Профилактора в вашем интерьере в ответном письме очень поможет будущим покупателям увидеть компактность конструкции.",
    referralHeadline: "Подарите близким скидку 5%",
    referralDesc:
      "Поделитесь персональным кодом владельца — друзья или специалисты получат 5% скидки на любой Профилактор:",
    referralLabel: "Ваш реферальный код",
    portalCta: "Открыть Личный кабинет →",
    replyHint: "Или просто ответьте на это письмо.",
  },
};

export function getReviewRequestEmailCopy(
  lang: EmailLocale,
  _cfg: { isCanada: boolean; isEurope: boolean; isUkraine: boolean }
): ReviewRequestCopy {
  return REVIEW_REQUEST_COPY[lang] || REVIEW_REQUEST_COPY.en;
}

export function buildReviewRequestHtml(params: {
  lang: EmailLocale;
  cfg: {
    isCanada: boolean;
    isEurope: boolean;
    isUkraine: boolean;
    brandHeader: string;
    supportEmail: string;
  };
  customerName: string;
  orderRef: string;
  productName: string;
  referralCode: string;
  portalUrl: string;
  orderShareUrl: string;
}): string {
  const { lang, cfg, customerName, orderRef, productName, referralCode, portalUrl, orderShareUrl } =
    params;
  const c = getReviewRequestEmailCopy(lang, cfg);
  const contacts = getRegionalSupportContacts(cfg);
  const googleReviewUrl = cfg.isUkraine
    ? "https://maps.google.com/?q=Evminov+Center+Kyiv+Odesa"
    : "https://maps.google.com/?q=Evminov+Spine+Systems+Glendale+CA";
  const googleReviewBtnLabel: Record<EmailLocale, string> = {
    en: "★ Leave a Google Review / Video Feedback",
    es: "★ Dejar Reseña en Google",
    fr: "★ Laisser un Avis Google",
    de: "★ Google-Bewertung Abgeben",
    pl: "★ Dodaj Opinię w Google",
    nl: "★ Google-Review Plaatsen",
    uk: "★ Залишити відгук у Google",
    ru: "★ Оставить отзыв в Google",
  };

  return `
    <div lang="${lang}" style="font-family:-apple-system,Segoe UI,Roboto,sans-serif;max-width:620px;margin:0 auto;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;">
      <div style="background:#0b1f3a;color:#fff;padding:24px;">
        <h1 style="margin:0;font-size:20px;">${escapeMailHtml(cfg.brandHeader)}</h1>
        <p style="margin:6px 0 0;font-size:12px;color:#34d399;">${escapeMailHtml(c.tag)} • ${escapeMailHtml(orderRef)}</p>
      </div>
      <div style="padding:24px;color:#1e293b;font-size:14px;line-height:1.6;">
        <p>${escapeMailHtml(c.hello)} ${escapeMailHtml(customerName)},</p>
        <p>${c.intro(orderRef, productName)}</p>
        <p>${escapeMailHtml(c.askBody)}</p>
        <p style="background:#f8fafc;border-left:4px solid #0f766e;padding:12px 14px;border-radius:6px;font-size:13px;color:#334155;">${escapeMailHtml(c.photoTip)}</p>
        <div style="background:#ecfdf5;border:1px solid #a7f3d0;border-radius:10px;padding:16px 18px;margin:18px 0;">
          <div style="font-size:15px;font-weight:800;color:#065f46;">${escapeMailHtml(c.referralHeadline)}</div>
          <p style="margin:6px 0 10px;font-size:13px;color:#064e3b;">${escapeMailHtml(c.referralDesc)}</p>
          <div style="font-size:12px;color:#047857;font-weight:700;text-transform:uppercase;">${escapeMailHtml(c.referralLabel)}</div>
          <div style="font-family:monospace;font-size:20px;font-weight:900;color:#0b1f3a;letter-spacing:0.06em;margin:4px 0 8px;">${escapeMailHtml(referralCode)}</div>
          <div style="font-size:12px;word-break:break-all;margin-bottom:12px;"><a href="${escapeMailHtml(orderShareUrl)}" style="color:#0f766e;">${escapeMailHtml(orderShareUrl)}</a></div>
          <a href="${escapeMailHtml(portalUrl)}" style="display:inline-block;background:#0f766e;color:#ffffff;text-decoration:none;font-weight:700;font-size:13px;padding:10px 15px;border-radius:8px;margin-right:8px;margin-bottom:6px;">${escapeMailHtml(c.portalCta)}</a>
          <a href="${escapeMailHtml(googleReviewUrl)}" style="display:inline-block;background:#0b1f3a;color:#ffffff;text-decoration:none;font-weight:700;font-size:13px;padding:10px 15px;border-radius:8px;margin-bottom:6px;">${escapeMailHtml(googleReviewBtnLabel[lang] || googleReviewBtnLabel.en)}</a>
        </div>
        <p style="font-size:13px;color:#475569;">${escapeMailHtml(c.replyHint)}</p>
        <p style="font-size:12px;color:#64748b;">Evminov Spine Systems • WhatsApp: ${escapeMailHtml(contacts.phoneDisplay)} • Telegram: ${escapeMailHtml(contacts.tgLabel)} • ${escapeMailHtml(cfg.supportEmail)}</p>
      </div>
    </div>
  `;
}

export interface AbandonedCheckoutCopy {
  subject: (orderRef: string) => string;
  tag: string;
  hello: string;
  intro: (orderRef: string, productName: string) => string;
  reassuranceTitle: string;
  bullets: [string, string, string];
  ctaLabel: string;
  helpLine: string;
}

const ABANDONED_CHECKOUT_COPY: Record<EmailLocale, AbandonedCheckoutCopy> = {
  en: {
    subject: (ref) => `Your Evminov Board reservation is saved (${ref})`,
    tag: "Saved Reservation & Setup Concierge",
    hello: "Hi",
    intro: (ref, product) =>
      `Your reservation <strong>${escapeMailHtml(ref)}</strong> for the <strong>${escapeMailHtml(product)}</strong> is saved — $0 is charged on the website, and official direct payment details are sent once we verify your sizing and shipping:`,
    reassuranceTitle: "3 Things Buyers Usually Ask Before Confirming",
    bullets: [
      "Renting or drywall? Mounts into 16\" wood studs / masonry in 15 min, or pairs with our zero-drill 4-Piece Ladder Stand.",
      "60-day home trial + 1-year warranty + free Glisson cervical traction loop included in every box.",
      "$0 due online today — reply with your preferred delivery city or confirm online to receive official direct payment details & an itemized HSA/FSA LMN receipt.",
    ],
    ctaLabel: "Confirm Your Reservation →",
    helpLine: "Need help choosing 26 cm vs 30 cm or ready for direct payment details? Reply directly to this email or message us on WhatsApp.",
  },
  es: {
    subject: (ref) => `Tu reserva Evminov sigue guardada (${ref})`,
    tag: "Reserva Guardada y Asesoría",
    hello: "Hola",
    intro: (ref, product) =>
      `Tu reserva <strong>${escapeMailHtml(ref)}</strong> para <strong>${escapeMailHtml(product)}</strong> sigue guardada ($0 de cobro web; enviamos los datos oficiales de pago directo al confirmar tu pedido):`,
    reassuranceTitle: "Lo Que Más Nos Preguntan Antes de Confirmar",
    bullets: [
      "¿Vives de alquiler? Se instala en vigas/hormigón en 15 min o sin taladrar con nuestro Soporte-Escalera de 4 Piezas.",
      "60 días de prueba en casa + 1 año de garantía + lazo cervical Glisson gratis.",
      "$0 hoy en la web — al confirmar talla y envío te enviamos los datos oficiales de pago directo y tu factura detallada.",
    ],
    ctaLabel: "Confirmar Mi Reserva →",
    helpLine: "¿Dudas entre 26 cm o 30 cm? Responde a este correo o escríbenos por WhatsApp.",
  },
  fr: {
    subject: (ref) => `Votre réservation Evminov est sauvegardée (${ref})`,
    tag: "Réservation Sauvegardée & Conseil",
    hello: "Bonjour",
    intro: (ref, product) =>
      `Votre réservation <strong>${escapeMailHtml(ref)}</strong> pour <strong>${escapeMailHtml(product)}</strong> est enregistrée (0 €/$ prélevé en ligne — nos coordonnées de paiement direct sont envoyées après confirmation) :`,
    reassuranceTitle: "3 Points Clés Avant de Confirmer",
    bullets: [
      "Locataire ? Fixation murale simple ou support-échelle autoportant 4 pièces sans aucun perçage.",
      "Essai à domicile 60 jours + garantie 1 an + sangle cervicale Glisson offerte.",
      "Aucun débit en ligne : après vérification de votre configuration et livraison, vous recevez nos coordonnées bancaires officielles et votre facture détaillée.",
    ],
    ctaLabel: "Confirmer Ma Réservation →",
    helpLine: "Une question sur la largeur (26 cm vs 30 cm) ? Répondez directement à cet e-mail.",
  },
  de: {
    subject: (ref) => `Ihre Evminov-Reservierung ist gespeichert (${ref})`,
    tag: "Gespeicherte Reservierung & Beratung",
    hello: "Hallo",
    intro: (ref, product) =>
      `Ihre Reservierung <strong>${escapeMailHtml(ref)}</strong> für <strong>${escapeMailHtml(product)}</strong> ist gespeichert (0 €/$ Online-Belastung — offizielle Zahlungsdaten senden wir nach Bestätigung):`,
    reassuranceTitle: "Die 3 Häufigsten Fragen Vor Der Bestätigung",
    bullets: [
      "Mietwohnung? Montage an Stein/Holz in 15 Min. oder völlig bohrfrei mit dem 4-teiligen Leiterständer.",
      "60 Tage Heimtest + 1 Jahr Garantie + kostenlose Glisson-Nackenschlinge inklusive.",
      "Keine Online-Vorauszahlung: Nach Prüfung von Breite und Versand erhalten Sie unsere offiziellen Überweisungsdaten inkl. Rechnung (0 % EU-Zoll unter HS 9506.91).",
    ],
    ctaLabel: "Reservierung Bestätigen →",
    helpLine: "Unsicher zwischen 26 cm und 30 cm? Antworten Sie einfach auf diese E-Mail oder per WhatsApp.",
  },
  pl: {
    subject: (ref) => `Twoja rezerwacja Evminov jest zapisana (${ref})`,
    tag: "Zapisana Rezerwacja i Wsparcie",
    hello: "Cześć",
    intro: (ref, product) =>
      `Twoja rezerwacja <strong>${escapeMailHtml(ref)}</strong> na <strong>${escapeMailHtml(product)}</strong> jest zapisana (0 opłaty na stronie — oficjalne dane do przelewu wysyłamy po potwierdzeniu):`,
    reassuranceTitle: "3 Rzeczy, Które Warto Wiedzieć Przed Potwierdzeniem",
    bullets: [
      "Wynajmowane mieszkanie? Montaż na ścianie albo całkowicie bez wiercenia na 4-częściowym stojaku.",
      "60 dni testu w domu + 1 rok gwarancji + pętla Glissona gratis w zestawie.",
      "Brak opłaty z góry online — po potwierdzeniu konfiguracji wyślemy oficjalne dane do płatności bezpośredniej i fakturę (0% cła w UE).",
    ],
    ctaLabel: "Potwierdź Rezerwację →",
    helpLine: "Pomóc w wyborze 26 cm czy 30 cm? Odpisz bezpośrednio na tego maila lub napisz na WhatsApp.",
  },
  nl: {
    subject: (ref) => `Uw Evminov-reservering staat nog klaar (${ref})`,
    tag: "Opgeslagen Reservering & Advies",
    hello: "Hallo",
    intro: (ref, product) =>
      `Uw reservering <strong>${escapeMailHtml(ref)}</strong> voor <strong>${escapeMailHtml(product)}</strong> is bewaard (€0/$ online afgeschreven — officiële betaalgegevens volgen na bevestiging):`,
    reassuranceTitle: "3 Punten Voor Uw Bevestiging",
    bullets: [
      "Huurwoning? Snelle muurmontage of 100% boorvrij met de 4-delige ladderstandaard.",
      "60 dagen thuis uitproberen + 1 jaar garantie + gratis Glisson-neklus meegeleverd.",
      "Geen online vooruitbetaling: na controle van maat en bezorging ontvangt u de officiële directe betaalgegevens en factuur (0% EU-invoerrechten HS 9506.91).",
    ],
    ctaLabel: "Reservering Bevestigen →",
    helpLine: "Twijfelt u tussen 26 cm of 30 cm? Beantwoord deze e-mail of stuur een WhatsApp-bericht.",
  },
  uk: {
    subject: (ref) => `Ваше бронювання Профілактора Євмінова збережено (${ref})`,
    tag: "Збережене замовлення та консультація",
    hello: "Вітаємо",
    intro: (ref, product) =>
      `Ваше бронювання <strong>${escapeMailHtml(ref)}</strong> на <strong>${escapeMailHtml(product)}</strong> збережене. Оплата зараз на сайті не списується — офіційні прямі реквізити ми надсилаємо після підтвердження замовлення та підбору:`,
    reassuranceTitle: "3 речі, які найчастіше запитують перед підтвердженням",
    bullets: [
      "Орендоване житло? Монтаж займає 15 хв або взагалі без свердління зі стійкою-драбинкою з 4 частин.",
      "60 днів домашнього тесту + 1 рік заводської гарантії + петля Гліссона у подарунок.",
      "0 передоплати на сайті — після узгодження ширини й доставки менеджер надішле офіційні прямі реквізити на email або в WhatsApp / Telegram.",
    ],
    ctaLabel: "Підтвердити замовлення →",
    helpLine: "Потрібна підказка між 26 см і 30 см чи прямі реквізити? Просто відповідайте на цей лист або пишіть у WhatsApp / Telegram.",
  },
  ru: {
    subject: (ref) => `Ваша бронь Профилактора Евминова сохранена (${ref})`,
    tag: "Сохранённый заказ и консультация",
    hello: "Здравствуйте",
    intro: (ref, product) =>
      `Ваш заказ <strong>${escapeMailHtml(ref)}</strong> на <strong>${escapeMailHtml(product)}</strong> сохранён. Оплата на сайте сейчас не списывается — официальные прямые реквизиты мы отправляем после подтверждения заказа:`,
    reassuranceTitle: "3 главных вопроса перед подтверждением",
    bullets: [
      "Съёмное жильё? Крепится на стену за 15 мин или ставится без единого отверстия на стойку-лесенку.",
      "60 дней домашнего теста + 1 год гарантии + петля Глиссона в подарок.",
      "Без предоплаты на сайте — после согласования ширины и доставки менеджер отправит официальные прямые реквизиты на email или в WhatsApp / Telegram.",
    ],
    ctaLabel: "Подтвердить заказ →",
    helpLine: "Нужна помощь с выбором ширины (26 см или 30 см) или реквизитами для оплаты? Ответьте на это письмо или напишите в WhatsApp / Telegram.",
  },
};

export function getAbandonedCheckoutEmailCopy(
  lang: EmailLocale,
  _cfg: { isCanada: boolean; isEurope: boolean; isUkraine: boolean }
): AbandonedCheckoutCopy {
  return ABANDONED_CHECKOUT_COPY[lang] || ABANDONED_CHECKOUT_COPY.en;
}

export function buildAbandonedCheckoutHtml(params: {
  lang: EmailLocale;
  cfg: {
    isCanada: boolean;
    isEurope: boolean;
    isUkraine: boolean;
    brandHeader: string;
    supportEmail: string;
  };
  customerName: string;
  orderRef: string;
  productName: string;
  resumeOrderUrl: string;
}): string {
  const { lang, cfg, customerName, orderRef, productName, resumeOrderUrl } = params;
  const c = getAbandonedCheckoutEmailCopy(lang, cfg);
  const contacts = getRegionalSupportContacts(cfg);

  return `
    <div lang="${lang}" style="font-family:-apple-system,Segoe UI,Roboto,sans-serif;max-width:620px;margin:0 auto;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;">
      <div style="background:#0b1f3a;color:#fff;padding:24px;">
        <h1 style="margin:0;font-size:20px;">${escapeMailHtml(cfg.brandHeader)}</h1>
        <p style="margin:6px 0 0;font-size:12px;color:#34d399;">${escapeMailHtml(c.tag)} • ${escapeMailHtml(orderRef)}</p>
      </div>
      <div style="padding:24px;color:#1e293b;font-size:14px;line-height:1.6;">
        <p>${escapeMailHtml(c.hello)} ${escapeMailHtml(customerName)},</p>
        <p>${c.intro(orderRef, productName)}</p>
        <div style="background:#f8fafc;border:1px solid #cbd5e1;border-radius:10px;padding:16px 18px;margin:16px 0;">
          <div style="font-size:14px;font-weight:800;color:#0f172a;margin-bottom:8px;">${escapeMailHtml(c.reassuranceTitle)}</div>
          <ul style="margin:0;padding-left:18px;font-size:13px;color:#334155;">
            ${c.bullets.map((b) => `<li style="margin-bottom:6px;">${escapeMailHtml(b)}</li>`).join("")}
          </ul>
        </div>
        <p style="margin:20px 0;">
          <a href="${escapeMailHtml(resumeOrderUrl)}" style="display:inline-block;background:#0f766e;color:#ffffff;text-decoration:none;font-weight:800;font-size:14px;padding:12px 20px;border-radius:10px;">${escapeMailHtml(c.ctaLabel)}</a>
        </p>
        <p style="font-size:13px;color:#475569;">${escapeMailHtml(c.helpLine)}</p>
        <p style="font-size:12px;color:#64748b;">Evminov Spine Systems • WhatsApp: ${escapeMailHtml(contacts.phoneDisplay)} • Telegram: ${escapeMailHtml(contacts.tgLabel)} • ${escapeMailHtml(cfg.supportEmail)}</p>
      </div>
    </div>
  `;
}
