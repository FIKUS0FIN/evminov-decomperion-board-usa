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
      recSpecs: "Jasna (Olcha) lub Ciemna (Orzech) • Pętla Glissona gratis • 1 Rok Gwarancji",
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
