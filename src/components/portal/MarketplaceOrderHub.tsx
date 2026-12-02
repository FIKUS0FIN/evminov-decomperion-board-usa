"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Check,
  ChevronDown,
  ChevronUp,
  Link2,
  Lock,
  MapPin,
  MessageSquare,
  Package,
  Printer,
  RefreshCw,
  Save,
  Send,
  ShieldCheck,
  Sparkles,
  Truck,
  User,
  XCircle,
} from "lucide-react";
import { Locale } from "@/i18n/types";
import { AUTH_UI_COPY } from "@/i18n/locales/auth";
import { AuthUser, OrderEvent, OrderRecord } from "@/components/auth/useAuth";
import { IS_CANADA, IS_EUROPE } from "@/lib/region-config";
import { SITE_CONFIG } from "@/lib/site-config";
import { getLocalizedHref } from "@/lib/url";
import { sendGTMEvent } from "@/lib/gtm";

export function deriveOwnerReferralCode(userId: string): string {
  const clean = String(userId || "")
    .replace(/[^a-zA-Z0-9]/g, "")
    .toUpperCase();
  return `EV-REF-${(clean || "SPINE1").padEnd(6, "X").slice(0, 6)}`;
}

const REFERRAL_BOX_COPY: Record<
  Locale,
  { title: string; desc: string; copyCode: string; copyLink: string; copied: string }
> = {
  en: {
    title: "Share Evminov • Give 5% Off to Friends & Family",
    desc: "Anyone using your personal code or link gets 5% off any Evminov Board on all 4 regional stores:",
    copyCode: "Copy Code",
    copyLink: "Copy Order Link",
    copied: "Copied!",
  },
  es: {
    title: "Comparte Evminov • 5% de Descuento para Amigos",
    desc: "Cualquiera que use tu código o enlace obtiene 5% de descuento en cualquier Tabla Evminov:",
    copyCode: "Copiar Código",
    copyLink: "Copiar Enlace",
    copied: "¡Copiado!",
  },
  fr: {
    title: "Partager Evminov • 5 % de Remise pour vos Proches",
    desc: "Vos proches bénéficient de 5 % de réduction avec votre code ou lien personnel :",
    copyCode: "Copier le Code",
    copyLink: "Copier le Lien",
    copied: "Copié !",
  },
  de: {
    title: "Evminov Empfehlen • 5 % Rabatt für Freunde & Familie",
    desc: "Jeder, der Ihren Code oder Link nutzt, erhält 5 % Rabatt auf jedes Evminov Board:",
    copyCode: "Code Kopieren",
    copyLink: "Bestelllink Kopieren",
    copied: "Kopiert!",
  },
  pl: {
    title: "Poleć Evminov • 5% Zniżki dla Znajomych",
    desc: "Każdy, kto użyje Twojego kodu lub linku, otrzyma 5% rabatu na dowolną Deskę Jewminowa:",
    copyCode: "Kopiuj Kod",
    copyLink: "Kopiuj Link",
    copied: "Skopiowano!",
  },
  nl: {
    title: "Deel Evminov • 5% Korting voor Vrienden & Familie",
    desc: "Iedereen die uw persoonlijke code of link gebruikt krijgt 5% korting op elk Evminov Board:",
    copyCode: "Kopieer Code",
    copyLink: "Kopieer Link",
    copied: "Gekopieerd!",
  },
  uk: {
    title: "Поділіться Evminov • Знижка 5% для друзів та рідних",
    desc: "Кожен, хто замовить Профілактор за вашим кодом або посиланням, отримає 5% знижки:",
    copyCode: "Копіювати код",
    copyLink: "Копіювати посилання",
    copied: "Скопійовано!",
  },
  ru: {
    title: "Поделитесь Evminov • Скидка 5% для друзей и близких",
    desc: "Каждый, кто оформит заказ по вашему коду или ссылке, получит скидку 5% на любую доску:",
    copyCode: "Копировать код",
    copyLink: "Копировать ссылку",
    copied: "Скопировано!",
  },
};

const TIMELINE_STEPS = [
  "new",
  "operator_review",
  "confirmed",
  "paid",
  "in_production",
  "shipped",
  "delivered",
] as const;

interface HubCopy {
  ordersHeading: string;
  ordersSub: string;
  refreshBtn: string;
  linkOrderBtn: string;
  linkOrderTitle: string;
  linkOrderDesc: string;
  linkRefPlaceholder: string;
  linkVerifyPlaceholder: string;
  linkSubmitBtn: string;
  linkingBtn: string;
  linkSuccessMsg: string;
  operatorRepliedBadge: string;
  lmnBuilderBtn: string;
  timelineHeading: string;
  historyHeading: string;
  noEventsYet: string;
  replyPlaceholder: string;
  sendReply: string;
  sending: string;
  printReceipt: string;
  showDetails: string;
  hideDetails: string;
  cancelledBanner: string;
  shippingTo: string;
  profileTitle: string;
  profileSub: string;
  personalSection: string;
  addressSection: string;
  securitySection: string;
  fullName: string;
  phone: string;
  language: string;
  stateCountry: string;
  city: string;
  street: string;
  zip: string;
  deliveryNotes: string;
  saveProfile: string;
  savingProfile: string;
  profileSaved: string;
  googleConnected: string;
  passwordConnected: string;
  currentPassword: string;
  newPassword: string;
  passwordHint: string;
  stepShort: Record<(typeof TIMELINE_STEPS)[number], string>;
}

const HUB_COPY: Record<Locale, HubCopy> = {
  en: {
    ordersHeading: "My Orders & Live Fulfillment Timeline",
    ordersSub: "Track real-time status, message our specialist directly, or print your itemized wellness receipt.",
    refreshBtn: "Refresh",
    linkOrderBtn: "Link EV-... Order",
    linkOrderTitle: "Link an Order Placed by Phone, WhatsApp, or Another Email",
    linkOrderDesc: "Enter your EV-... reference and the email or last 4 phone digits on that order.",
    linkRefPlaceholder: "EV-XXXXXXXX",
    linkVerifyPlaceholder: "Order email or last 4 phone digits",
    linkSubmitBtn: "Verify & Link Order",
    linkingBtn: "Linking...",
    linkSuccessMsg: "Order linked to your portal!",
    operatorRepliedBadge: "New Reply from Specialist",
    lmnBuilderBtn: IS_CANADA ? "Benefits / CRA Guide" : "LMN Tax Builder",
    timelineHeading: "Live Order Progress",
    historyHeading: "Updates & Operator Chat",
    noEventsYet: "Order received — our Evminov Spine Med specialist will update you shortly.",
    replyPlaceholder: "Write a message to your specialist (address check, questions)...",
    sendReply: "Send",
    sending: "Sending...",
    printReceipt: IS_EUROPE
      ? "Print EUR Invoice"
      : IS_CANADA
      ? "Print CAD / CRA Receipt"
      : "Print HSA/FSA Receipt",
    showDetails: "Chat & Updates",
    hideDetails: "Hide Chat",
    cancelledBanner: "This order was cancelled.",
    shippingTo: "Shipping to",
    profileTitle: "Account Profile & Saved Shipping Address",
    profileSub: "Saved contact details and shipping address automatically prefill orders and warranty forms.",
    personalSection: "Personal Details",
    addressSection: "Saved Shipping Address",
    securitySection: "Sign-In & Password",
    fullName: "Full Name",
    phone: "Phone Number",
    language: "Preferred Language",
    stateCountry: IS_CANADA ? "Province / Territory" : "State / Country",
    city: "City",
    street: "Street Address & Apt",
    zip: IS_CANADA ? "Postal Code" : "ZIP / Postal Code",
    deliveryNotes: "Delivery Instructions (optional)",
    saveProfile: "Save Account Settings",
    savingProfile: "Saving...",
    profileSaved: "Profile & shipping address saved!",
    googleConnected: "Google Sign-In Connected",
    passwordConnected: "Email & Password Active",
    currentPassword: "Current Password",
    newPassword: "New Password (optional, min 8 chars)",
    passwordHint: "Leave blank to keep your current password.",
    stepShort: {
      new: "Received",
      operator_review: "Operator Review",
      confirmed: "Confirmed",
      paid: "Paid",
      in_production: "Preparing",
      shipped: "Shipped",
      delivered: "Delivered",
    },
  },
  es: {
    ordersHeading: "Mis Pedidos y Seguimiento en Vivo",
    ordersSub: "Sigue el estado en tiempo real, chatea con tu especialista o imprime tu factura.",
    refreshBtn: "Actualizar",
    linkOrderBtn: "Vincular EV-...",
    linkOrderTitle: "Vincular un Pedido por Teléfono, WhatsApp u Otro Correo",
    linkOrderDesc: "Ingresa tu código EV-... y el correo o los últimos 4 dígitos del teléfono del pedido.",
    linkRefPlaceholder: "EV-XXXXXXXX",
    linkVerifyPlaceholder: "Correo o últimos 4 dígitos",
    linkSubmitBtn: "Verificar y Vincular",
    linkingBtn: "Vinculando...",
    linkSuccessMsg: "¡Pedido vinculado a tu cuenta!",
    operatorRepliedBadge: "Respuesta del Especialista",
    lmnBuilderBtn: "Guía LMN / Seguro",
    timelineHeading: "Progreso del Pedido en Vivo",
    historyHeading: "Actualizaciones y Chat",
    noEventsYet: "Pedido recibido — nuestro especialista Evminov Spine Med le actualizará pronto.",
    replyPlaceholder: "Escriba un mensaje al operador (dirección, preguntas)...",
    sendReply: "Enviar",
    sending: "Enviando...",
    printReceipt: IS_CANADA ? "Recibo CAD / CRA" : "Recibo HSA/FSA",
    showDetails: "Chat y Detalles",
    hideDetails: "Ocultar",
    cancelledBanner: "Este pedido fue cancelado.",
    shippingTo: "Envío a",
    profileTitle: "Perfil y Dirección de Envío Guardada",
    profileSub: "Sus datos y dirección se completan automáticamente en futuros pedidos y garantías.",
    personalSection: "Datos Personales",
    addressSection: "Dirección de Envío",
    securitySection: "Acceso y Contraseña",
    fullName: "Nombre Completo",
    phone: "Teléfono",
    language: "Idioma Preferido",
    stateCountry: "Estado / Provincia",
    city: "Ciudad",
    street: "Calle y Apartamento",
    zip: "Código Postal",
    deliveryNotes: "Instrucciones de Entrega",
    saveProfile: "Guardar Cambios",
    savingProfile: "Guardando...",
    profileSaved: "¡Perfil y dirección guardados!",
    googleConnected: "Google Conectado",
    passwordConnected: "Contraseña Activa",
    currentPassword: "Contraseña Actual",
    newPassword: "Nueva Contraseña (opcional, mín. 8)",
    passwordHint: "Deje vacío para mantener la contraseña actual.",
    stepShort: {
      new: "Recibido",
      operator_review: "Revisión",
      confirmed: "Confirmado",
      paid: "Pagado",
      in_production: "Preparación",
      shipped: "Enviado",
      delivered: "Entregado",
    },
  },
  fr: {
    ordersHeading: "Mes Commandes & Suivi en Direct",
    ordersSub: "Suivez l'expédition, échangez avec votre spécialiste ou imprimez votre facture.",
    refreshBtn: "Actualiser",
    linkOrderBtn: "Lier EV-...",
    linkOrderTitle: "Lier une Commande Passée par Téléphone, WhatsApp ou Autre Courriel",
    linkOrderDesc: "Entrez la référence EV-... et le courriel ou les 4 derniers chiffres du téléphone.",
    linkRefPlaceholder: "EV-XXXXXXXX",
    linkVerifyPlaceholder: "Courriel ou 4 derniers chiffres",
    linkSubmitBtn: "Vérifier & Lier",
    linkingBtn: "Liaison...",
    linkSuccessMsg: "Commande liée à votre compte !",
    operatorRepliedBadge: "Réponse du Spécialiste",
    lmnBuilderBtn: IS_CANADA ? "Guide Assurance / ARC" : "Assistant LMN",
    timelineHeading: "Suivi en Direct",
    historyHeading: "Mises à Jour & Messagerie",
    noEventsYet: "Commande reçue — notre spécialiste Evminov Spine Med vous répondra rapidement.",
    replyPlaceholder: "Écrire un message à l'opérateur (adresse, questions)...",
    sendReply: "Envoyer",
    sending: "Envoi...",
    printReceipt: IS_CANADA ? "Facture CAD / ARC" : "Facture HSA/FSA",
    showDetails: "Chat & Détails",
    hideDetails: "Masquer",
    cancelledBanner: "Cette commande a été annulée.",
    shippingTo: "Livraison",
    profileTitle: "Profil & Adresse de Livraison",
    profileSub: "Vos informations pré-remplissent automatiquement vos commandes et garanties.",
    personalSection: "Informations Personnelles",
    addressSection: "Adresse de Livraison",
    securitySection: "Connexion & Mot de Passe",
    fullName: "Nom Complet",
    phone: "Téléphone",
    language: "Langue Préférée",
    stateCountry: "Province / État",
    city: "Ville",
    street: "Adresse & Appartement",
    zip: "Code Postal",
    deliveryNotes: "Instructions de Livraison",
    saveProfile: "Enregistrer",
    savingProfile: "Enregistrement...",
    profileSaved: "Profil et adresse enregistrés !",
    googleConnected: "Google Connecté",
    passwordConnected: "Mot de Passe Actif",
    currentPassword: "Mot de Passe Actuel",
    newPassword: "Nouveau Mot de Passe (optionnel, min 8)",
    passwordHint: "Laissez vide pour conserver le mot de passe actuel.",
    stepShort: {
      new: "Reçue",
      operator_review: "Vérification",
      confirmed: "Confirmée",
      paid: "Payée",
      in_production: "Préparation",
      shipped: "Expédiée",
      delivered: "Livrée",
    },
  },
  de: {
    ordersHeading: "Meine Bestellungen & Live-Status",
    ordersSub: "Verfolgen Sie Ihren Versand, schreiben Sie dem Berater oder drucken Sie den Beleg.",
    refreshBtn: "Aktualisieren",
    linkOrderBtn: "EV-... verknüpfen",
    linkOrderTitle: "Telefon- oder WhatsApp-Bestellung verknüpfen",
    linkOrderDesc: "Geben Sie Ihre EV-... Referenz sowie E-Mail oder die letzten 4 Telefonziffern ein.",
    linkRefPlaceholder: "EV-XXXXXXXX",
    linkVerifyPlaceholder: "E-Mail oder letzte 4 Ziffern",
    linkSubmitBtn: "Prüfen & verknüpfen",
    linkingBtn: "Wird verknüpft...",
    linkSuccessMsg: "Bestellung verknüpft!",
    operatorRepliedBadge: "Neue Berater-Antwort",
    lmnBuilderBtn: "LMN / Steuer-Guide",
    timelineHeading: "Live-Bestellstatus",
    historyHeading: "Updates & Chat",
    noEventsYet: "Bestellung eingegangen — unser Evminov Spine Med Berater meldet sich in Kürze.",
    replyPlaceholder: "Nachricht an Ihren Berater schreiben...",
    sendReply: "Senden",
    sending: "Wird gesendet...",
    printReceipt: IS_CANADA ? "CAD / CRA Beleg" : "Rechnung / Beleg",
    showDetails: "Chat & Details",
    hideDetails: "Ausblenden",
    cancelledBanner: "Diese Bestellung wurde storniert.",
    shippingTo: "Lieferadresse",
    profileTitle: "Kundenprofil & Gespeicherte Lieferadresse",
    profileSub: "Ihre Daten werden bei neuen Bestellungen & Garantien automatisch vorausgefüllt.",
    personalSection: "Persönliche Daten",
    addressSection: "Lieferadresse",
    securitySection: "Anmeldung & Passwort",
    fullName: "Vollständiger Name",
    phone: "Telefonnummer",
    language: "Bevorzugte Sprache",
    stateCountry: "Bundesland / Provinz",
    city: "Stadt",
    street: "Straße & Hausnummer",
    zip: "Postleitzahl",
    deliveryNotes: "Lieferhinweise (optional)",
    saveProfile: "Profil speichern",
    savingProfile: "Wird gespeichert...",
    profileSaved: "Profil & Lieferadresse gespeichert!",
    googleConnected: "Google verbunden",
    passwordConnected: "Passwort aktiv",
    currentPassword: "Aktuelles Passwort",
    newPassword: "Neues Passwort (optional, min. 8 Zeichen)",
    passwordHint: "Leer lassen, um das aktuelle Passwort zu behalten.",
    stepShort: {
      new: "Eingegangen",
      operator_review: "Prüfung",
      confirmed: "Bestätigt",
      paid: "Bezahlt",
      in_production: "Vorbereitung",
      shipped: "Versendet",
      delivered: "Zugestellt",
    },
  },
  pl: {
    ordersHeading: "Moje Zamówienia i Status Realizacji",
    ordersSub: "Śledź przesyłkę na żywo, pisz bezpośrednio ze specjalistą lub wydrukuj fakturę.",
    refreshBtn: "Odśwież",
    linkOrderBtn: "Powiąż EV-...",
    linkOrderTitle: "Powiąż zamówienie złożone telefonicznie, na WhatsApp lub innym e-mailem",
    linkOrderDesc: "Wpisz numer referencyjny EV-... oraz e-mail lub ostatnie 4 cyfry telefonu z zamówienia.",
    linkRefPlaceholder: "EV-XXXXXXXX",
    linkVerifyPlaceholder: "E-mail lub 4 ostatnie cyfry telefonu",
    linkSubmitBtn: "Zweryfikuj i powiąż",
    linkingBtn: "Łączenie...",
    linkSuccessMsg: "Zamówienie zostało przypisane do Twojego konta!",
    operatorRepliedBadge: "Nowa odpowiedź specjalisty",
    lmnBuilderBtn: IS_CANADA ? "Przewodnik CRA / Ubezpieczenie" : "Generator LMN",
    timelineHeading: "Postęp Zamówienia na Żywo",
    historyHeading: "Aktualizacje i Czat z Operatorem",
    noEventsYet: "Zamówienie przyjęte — nasz specjalista Evminov Spine Med wkrótce się odezwie.",
    replyPlaceholder: "Napisz wiadomość do specjalisty (adres, pytania o wysyłkę)...",
    sendReply: "Wyślij",
    sending: "Wysyłanie...",
    printReceipt: IS_CANADA ? "Drukuj rachunek CAD / CRA" : "Drukuj rachunek HSA/FSA",
    showDetails: "Czat i szczegóły",
    hideDetails: "Ukryj czat",
    cancelledBanner: "To zamówienie zostało anulowane.",
    shippingTo: "Adres dostawy",
    profileTitle: "Profil Konta i Zapisany Adres Dostawy",
    profileSub: "Zapisane dane i adres automatycznie uzupełniają przyszłe zamówienia i formularze gwarancyjne.",
    personalSection: "Dane osobowe",
    addressSection: "Zapisany adres dostawy",
    securitySection: "Logowanie i hasło",
    fullName: "Imię i nazwisko",
    phone: "Numer telefonu",
    language: "Preferowany język",
    stateCountry: IS_CANADA ? "Prowincja / Terytorium" : "Kraj / Stan",
    city: "Miasto",
    street: "Ulica, numer domu i mieszkania",
    zip: "Kod pocztowy",
    deliveryNotes: "Uwagi dla kuriera (opcjonalnie)",
    saveProfile: "Zapisz ustawienia konta",
    savingProfile: "Zapisywanie...",
    profileSaved: "Profil i adres dostawy zapisane!",
    googleConnected: "Połączono z Google",
    passwordConnected: "Hasło aktywne",
    currentPassword: "Obecne hasło",
    newPassword: "Nowe hasło (opcjonalnie, min. 8 znaków)",
    passwordHint: "Pozostaw puste, aby zachować obecne hasło.",
    stepShort: {
      new: "Przyjęto",
      operator_review: "Weryfikacja",
      confirmed: "Potwierdzono",
      paid: "Opłacono",
      in_production: "Przygotowanie",
      shipped: "Wysłano",
      delivered: "Dostarczono",
    },
  },
  nl: {
    ordersHeading: "Mijn Bestellingen & Live Status",
    ordersSub: "Volg uw verzending realtime, chat direct met onze specialist of print uw gespecificeerde bon.",
    refreshBtn: "Vernieuwen",
    linkOrderBtn: "EV-... koppelen",
    linkOrderTitle: "Bestelling via telefoon, WhatsApp of ander e-mailadres koppelen",
    linkOrderDesc: "Voer uw EV-... referentie in en het e-mailadres of de laatste 4 cijfers van het telefoonnummer.",
    linkRefPlaceholder: "EV-XXXXXXXX",
    linkVerifyPlaceholder: "E-mail of laatste 4 cijfers",
    linkSubmitBtn: "Controleren & koppelen",
    linkingBtn: "Koppelen...",
    linkSuccessMsg: "Bestelling gekoppeld aan uw portaal!",
    operatorRepliedBadge: "Nieuw bericht van specialist",
    lmnBuilderBtn: IS_CANADA ? "Extended Health / CRA Gids" : "LMN-Hulpmiddel",
    timelineHeading: "Live Bestelvoortgang",
    historyHeading: "Updates & Chat met Specialist",
    noEventsYet: "Bestelling ontvangen — onze Evminov Spine Med specialist neemt snel contact op.",
    replyPlaceholder: "Schrijf een bericht naar uw specialist (adrescontrole, vragen)...",
    sendReply: "Verzenden",
    sending: "Verzenden...",
    printReceipt: IS_CANADA ? "CAD / CRA-bon printen" : "HSA/FSA-bon printen",
    showDetails: "Chat & details",
    hideDetails: "Verbergen",
    cancelledBanner: "Deze bestelling is geannuleerd.",
    shippingTo: "Verzending naar",
    profileTitle: "Accountprofiel & Opgeslagen Afleveradres",
    profileSub: "Opgeslagen contactgegevens en adres worden automatisch ingevuld bij bestellingen en garantie.",
    personalSection: "Persoonlijke gegevens",
    addressSection: "Opgeslagen afleveradres",
    securitySection: "Inloggen & wachtwoord",
    fullName: "Volledige naam",
    phone: "Telefoonnummer",
    language: "Voorkeurstaal",
    stateCountry: IS_CANADA ? "Provincie / Territorium" : "Land / Staat",
    city: "Stad",
    street: "Straat & huisnummer",
    zip: "Postcode",
    deliveryNotes: "Bezorginstructies (optioneel)",
    saveProfile: "Accountinstellingen opslaan",
    savingProfile: "Opslaan...",
    profileSaved: "Profiel en afleveradres opgeslagen!",
    googleConnected: "Google gekoppeld",
    passwordConnected: "Wachtwoord actief",
    currentPassword: "Huidig wachtwoord",
    newPassword: "Nieuw wachtwoord (optioneel, min. 8 tekens)",
    passwordHint: "Laat leeg om uw huidige wachtwoord te behouden.",
    stepShort: {
      new: "Ontvangen",
      operator_review: "Controle",
      confirmed: "Bevestigd",
      paid: "Betaald",
      in_production: "Voorbereiding",
      shipped: "Verzonden",
      delivered: "Bezorgd",
    },
  },
  uk: {
    ordersHeading: "Мої замовлення та живий статус",
    ordersSub: "Слідкуйте за доставкою, пишіть оператору напряму або друкуйте чек для страховки.",
    refreshBtn: "Оновити",
    linkOrderBtn: "Прив'язати EV-...",
    linkOrderTitle: "Знайти й прив'язати замовлення (WhatsApp / Телефон / інший email)",
    linkOrderDesc: "Введіть номер замовлення EV-... та email або останні 4 цифри телефону з заявки.",
    linkRefPlaceholder: "EV-XXXXXXXX",
    linkVerifyPlaceholder: "Email або останні 4 цифри телефону",
    linkSubmitBtn: "Перевірити і прив'язати",
    linkingBtn: "Пошук...",
    linkSuccessMsg: "Замовлення прив'язано до вашого кабінету!",
    operatorRepliedBadge: "Нова відповідь оператора",
    lmnBuilderBtn: IS_CANADA ? "Гід для CRA / страховки" : "Конструктор довідки LMN",
    timelineHeading: "Етапи виконання замовлення",
    historyHeading: "Оновлення та чат з оператором",
    noEventsYet: "Замовлення отримано — оператор Evminov Spine Med скоро зв'яжеться з вами.",
    replyPlaceholder: "Написати оператору (уточнення адреси, трекінгу, комплектації)...",
    sendReply: "Надіслати",
    sending: "Надсилаємо...",
    printReceipt: IS_CANADA ? "Друк чеку (CAD / CRA)" : "Друк квитанції (HSA/FSA)",
    showDetails: "Чат і деталі",
    hideDetails: "Згорнути",
    cancelledBanner: "Це замовлення скасовано.",
    shippingTo: "Доставка",
    profileTitle: "Особистий профіль та адреса доставки",
    profileSub: "Збережені контакти й адреса автоматично підставляються у замовлення та гарантію.",
    personalSection: "Особисті дані",
    addressSection: "Збережена адреса доставки",
    securitySection: "Вхід та пароль",
    fullName: "Ім'я та прізвище",
    phone: "Номер телефону",
    language: "Мова спілкування",
    stateCountry: IS_CANADA ? "Провінція / Територія" : "Штат / Країна",
    city: "Місто",
    street: "Вулиця, будинок, квартира",
    zip: IS_CANADA ? "Поштовий індекс (Postal Code)" : "Поштовий індекс (ZIP)",
    deliveryNotes: "Примітка для кур'єра (необов'язково)",
    saveProfile: "Зберегти профіль",
    savingProfile: "Збереження...",
    profileSaved: "Профіль та адресу доставки збережено!",
    googleConnected: "Google підключено",
    passwordConnected: "Пароль встановлено",
    currentPassword: "Поточний пароль",
    newPassword: "Новий пароль (необов'язково, мін. 8 символів)",
    passwordHint: "Залиште порожнім, якщо не змінюєте пароль.",
    stepShort: {
      new: "Отримано",
      operator_review: "Оператор",
      confirmed: "Підтверджено",
      paid: "Оплачено",
      in_production: "Підготовка",
      shipped: "Відправлено",
      delivered: "Доставлено",
    },
  },
  ru: {
    ordersHeading: "Мои заказы и живой статус",
    ordersSub: "Отслеживайте доставку, пишите оператору или печатайте чек для страховки.",
    refreshBtn: "Обновить",
    linkOrderBtn: "Привязать EV-...",
    linkOrderTitle: "Найти и привязать заказ (WhatsApp / Телефон / другой email)",
    linkOrderDesc: "Введите номер EV-... и email или последние 4 цифры телефона из заказа.",
    linkRefPlaceholder: "EV-XXXXXXXX",
    linkVerifyPlaceholder: "Email или последние 4 цифры телефона",
    linkSubmitBtn: "Проверить и привязать",
    linkingBtn: "Поиск...",
    linkSuccessMsg: "Заказ привязан к вашему кабинету!",
    operatorRepliedBadge: "Новый ответ оператора",
    lmnBuilderBtn: IS_CANADA ? "Гид для CRA / страховки" : "Конструктор справки LMN",
    timelineHeading: "Этапы выполнения заказа",
    historyHeading: "Обновления и чат с оператором",
    noEventsYet: "Заказ получен — оператор Evminov Spine Med скоро свяжется с вами.",
    replyPlaceholder: "Написать оператору (уточнение адреса, трекинга, комплектации)...",
    sendReply: "Отправить",
    sending: "Отправка...",
    printReceipt: IS_CANADA ? "Печать чека (CAD / CRA)" : "Печать квитанции (HSA/FSA)",
    showDetails: "Чат и детали",
    hideDetails: "Свернуть",
    cancelledBanner: "Этот заказ отменён.",
    shippingTo: "Доставка",
    profileTitle: "Личный профиль и адрес доставки",
    profileSub: "Сохранённые контакты и адрес автоматически подставляются в заказы и гарантию.",
    personalSection: "Личные данные",
    addressSection: "Сохранённый адрес доставки",
    securitySection: "Вход и пароль",
    fullName: "Имя и фамилия",
    phone: "Номер телефона",
    language: "Язык общения",
    stateCountry: IS_CANADA ? "Провинция / Территория" : "Штат / Страна",
    city: "Город",
    street: "Улица, дом, квартира",
    zip: IS_CANADA ? "Почтовый индекс (Postal Code)" : "Почтовый индекс (ZIP)",
    deliveryNotes: "Примечание для курьера (необязательно)",
    saveProfile: "Сохранить профиль",
    savingProfile: "Сохранение...",
    profileSaved: "Профиль и адрес доставки сохранены!",
    googleConnected: "Google подключён",
    passwordConnected: "Пароль установлен",
    currentPassword: "Текущий пароль",
    newPassword: "Новый пароль (необязательно, мин. 8 символов)",
    passwordHint: "Оставьте пустым, если не меняете пароль.",
    stepShort: {
      new: "Получен",
      operator_review: "Оператор",
      confirmed: "Подтверждён",
      paid: "Оплачен",
      in_production: "Подготовка",
      shipped: "Отправлен",
      delivered: "Доставлен",
    },
  },
};

export function getTrackingInfo(tracking: string): { carrier: string; url: string } {
  const clean = tracking.trim();
  if (/^1Z/i.test(clean)) {
    return {
      carrier: "UPS",
      url: `https://www.ups.com/track?tracknum=${encodeURIComponent(clean)}`,
    };
  }
  if (/^\d{12,15}$/.test(clean) || /^\d{20,22}$/.test(clean)) {
    return {
      carrier: "FedEx",
      url: `https://www.fedex.com/fedextrack/?trknbr=${encodeURIComponent(clean)}`,
    };
  }
  if (/^[A-Z]{2}\d{9}CA$/i.test(clean) || /^\d{16}$/.test(clean)) {
    return {
      carrier: "Canada Post",
      url: `https://www.canadapost-postescanada.ca/track-reperage/en#/search?searchFor=${encodeURIComponent(clean)}`,
    };
  }
  if (/^(CV|MEEST|MGL)/i.test(clean)) {
    return {
      carrier: "Meest",
      url: `https://t.meest-group.com/?track=${encodeURIComponent(clean)}`,
    };
  }
  if (/^\d{10}$/.test(clean) || /^(JJD|GM|LX)/i.test(clean)) {
    return {
      carrier: "DHL",
      url: `https://www.dhl.com/en/express/tracking.html?AWB=${encodeURIComponent(clean)}`,
    };
  }
  if (/^(94|93|92|91|EC|EA|LZ)/i.test(clean)) {
    return {
      carrier: "USPS",
      url: `https://tools.usps.com/go/TrackConfirmAction?tLabels=${encodeURIComponent(clean)}`,
    };
  }
  return {
    carrier: "Parcel",
    url: `https://www.17track.net/en/track?nums=${encodeURIComponent(clean)}`,
  };
}

function formatShortDate(iso: string): string {
  if (!iso) return "";
  try {
    return new Date(iso).toLocaleString(undefined, {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return iso.slice(0, 16);
  }
}

interface MarketplaceOrderHubProps {
  lang: Locale;
  user: AuthUser;
  view?: "all" | "orders" | "profile";
  onUserUpdated: (user: AuthUser) => void;
  orders: OrderRecord[];
  ordersLoading: boolean;
  onRefreshOrders?: () => void;
  onOrderClaimed?: (order: OrderRecord) => void;
  onOrderEventAdded: (orderId: string, ev: OrderEvent) => void;
}

export function MarketplaceOrderHub({
  lang,
  user,
  view = "all",
  onUserUpdated,
  orders,
  ordersLoading,
  onRefreshOrders,
  onOrderClaimed,
  onOrderEventAdded,
}: MarketplaceOrderHubProps) {
  const authCopy = AUTH_UI_COPY[lang];
  const copy = HUB_COPY[lang];

  const [internalTab, setInternalTab] = useState<"orders" | "account">("orders");
  const activeView = view === "orders" ? "orders" : view === "profile" ? "account" : internalTab;

  const [expandedOrderId, setExpandedOrderId] = useState<string | null>(
    orders[0]?.id || null
  );
  const [replyText, setReplyText] = useState<Record<string, string>>({});
  const [sendingOrderId, setSendingOrderId] = useState<string | null>(null);

  // Claim / Link EV-... Order state
  const [showClaimForm, setShowClaimForm] = useState(false);
  const [claimRef, setClaimRef] = useState("");
  const [claimVerify, setClaimVerify] = useState("");
  const [claiming, setClaiming] = useState(false);
  const [claimMsg, setClaimMsg] = useState<{ ok: boolean; text: string } | null>(null);

  // Account profile form state
  const [name, setName] = useState(user.name || "");
  const [phone, setPhone] = useState(user.phone || "");
  const [prefLocale, setPrefLocale] = useState(user.locale || lang);
  const [shippingState, setShippingState] = useState(user.shippingState || "");
  const [shippingCity, setShippingCity] = useState(user.shippingCity || "");
  const [shippingAddress, setShippingAddress] = useState(user.shippingAddress || "");
  const [shippingZip, setShippingZip] = useState(user.shippingZip || "");
  const [deliveryNotes, setDeliveryNotes] = useState(user.deliveryNotes || "");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileMsg, setProfileMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [refCopied, setRefCopied] = useState<"code" | "link" | null>(null);

  const ownerRefCode = deriveOwnerReferralCode(user.id);
  const ownerRefLink = `${SITE_CONFIG.canonicalOrigin}${getLocalizedHref("/order/", lang)}?ref=${ownerRefCode}`;
  const refCopy = REFERRAL_BOX_COPY[lang];

  const handleCopyReferral = async (kind: "code" | "link", value: string) => {
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        await navigator.clipboard.writeText(value);
        setRefCopied(kind);
        sendGTMEvent("portal_referral_copy", { kind, code: ownerRefCode, locale: lang });
        window.setTimeout(() => setRefCopied(null), 2500);
      }
    } catch {
      // ignore
    }
  };

  const handleSendReply = async (orderId: string) => {
    const message = (replyText[orderId] || "").trim();
    if (!message) return;
    setSendingOrderId(orderId);
    try {
      const res = await fetch("/api/orders/message", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId, message }),
      });
      const data = (await res.json()) as { ok?: boolean; event?: OrderEvent };
      if (res.ok && data.ok && data.event) {
        onOrderEventAdded(orderId, data.event);
        setReplyText((prev) => ({ ...prev, [orderId]: "" }));
        sendGTMEvent("portal_operator_message", { locale: lang });
      }
    } finally {
      setSendingOrderId(null);
    }
  };

  const handleClaimOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setClaiming(true);
    setClaimMsg(null);
    try {
      const res = await fetch("/api/orders/claim", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderRef: claimRef.trim(),
          verifyContact: claimVerify.trim(),
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        order?: OrderRecord;
        error?: string;
      };
      if (!res.ok || !data.ok || !data.order) {
        throw new Error(data.error || "Could not link order.");
      }
      onOrderClaimed?.(data.order);
      setExpandedOrderId(data.order.id);
      setClaimRef("");
      setClaimVerify("");
      setClaimMsg({ ok: true, text: copy.linkSuccessMsg });
      sendGTMEvent("portal_order_linked", { locale: lang });
    } catch (err) {
      setClaimMsg({
        ok: false,
        text: err instanceof Error ? err.message : "Could not link order.",
      });
    } finally {
      setClaiming(false);
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProfile(true);
    setProfileMsg(null);
    try {
      const res = await fetch("/api/account/profile", {
        method: "PATCH",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          locale: prefLocale,
          shippingState,
          shippingCity,
          shippingAddress,
          shippingZip,
          deliveryNotes,
          currentPassword: currentPassword || undefined,
          newPassword: newPassword || undefined,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; user?: AuthUser; error?: string };
      if (!res.ok || !data.ok || !data.user) {
        throw new Error(data.error || "Update failed");
      }
      onUserUpdated(data.user);
      setCurrentPassword("");
      setNewPassword("");
      setProfileMsg({ ok: true, text: copy.profileSaved });
      sendGTMEvent("portal_profile_saved", { locale: lang });
    } catch (err) {
      setProfileMsg({
        ok: false,
        text: err instanceof Error ? err.message : "Update failed",
      });
    } finally {
      setSavingProfile(false);
    }
  };

  const handlePrintReceipt = (ord: OrderRecord) => {
    const w = window.open("", "_blank", "width=760,height=840");
    if (!w) return;
    const benefitNote = IS_EUROPE
      ? "European Union & UK Invoice: itemized EUR commercial invoice (HS 9506.91, 0% EU customs duty under the EU-Ukraine FTA) suitable for private supplemental insurance or employer wellness budgets."
      : IS_CANADA
      ? "Canadian Extended Health / CRA Line 33099: submit this itemized CAD wellness receipt (HS 9506.91.0030) alongside a written practitioner prescription where applicable."
      : "US HSA / FSA Reimbursement: submit this itemized wellness receipt (HTS 9506.91.0030) alongside a Letter of Medical Necessity (LMN) from your healthcare provider.";
    w.document.write(`
      <html><head><title>Evminov Receipt ${ord.order_ref}</title>
      <style>body{font-family:-apple-system,Segoe UI,Roboto,sans-serif;padding:36px;color:#0f172a;max-width:680px;margin:0 auto;}
      .hdr{border-bottom:2px solid #0b1f3a;padding-bottom:14px;margin-bottom:20px;}
      table{width:100%;border-collapse:collapse;margin:16px 0;}td{padding:8px;border-bottom:1px solid #e2e8f0;font-size:13px;}
      </style></head><body>
      <div class="hdr"><h1 style="margin:0;font-size:20px;">${SITE_CONFIG.legalName.toUpperCase()} — ITEMIZED WELLNESS RECEIPT</h1>
      <p style="margin:4px 0 0;font-size:12px;color:#475569;">Reference: ${ord.order_ref} • HS/HTS 9506.91.0030 (General Wellness &amp; Spine Conditioning Equipment)</p></div>
      <table>
        <tr><td><strong>Customer</strong></td><td>${ord.customer_name || user.name} (${ord.customer_email})</td></tr>
        <tr><td><strong>Phone</strong></td><td>${ord.customer_phone || user.phone || "—"}</td></tr>
        <tr><td><strong>Shipping Destination</strong></td><td>${ord.state_or_country} ${ord.address}</td></tr>
        <tr><td><strong>Equipment &amp; Configuration</strong></td><td>${ord.product_name}${ord.finish ? ` (${ord.finish})` : ""}${ord.include_stand ? " + 4-Piece Ladder Stand" : ""}</td></tr>
        ${ord.customer_notes ? `<tr><td><strong>Details / Accessories</strong></td><td>${ord.customer_notes}</td></tr>` : ""}
        <tr><td><strong>Fulfillment</strong></td><td>${ord.shipping_method}</td></tr>
        <tr><td><strong>Status</strong></td><td>${authCopy.statuses[ord.status] || ord.status}</td></tr>
        ${ord.tracking_number ? `<tr><td><strong>Tracking</strong></td><td>${ord.tracking_number}</td></tr>` : ""}
        <tr><td><strong>Total (${SITE_CONFIG.currency})</strong></td><td><strong>${IS_EUROPE ? `€${ord.total_usd}` : `$${ord.total_usd}`} ${SITE_CONFIG.currency}</strong></td></tr>
      </table>
      <p style="font-size:11px;color:#64748b;margin-top:24px;">${SITE_CONFIG.legalName} • WhatsApp: ${SITE_CONFIG.phoneDisplay} • ${SITE_CONFIG.supportEmail} • 1-Year Manufacturer Warranty<br/>
      ${benefitNote}</p>
      <script>window.print();</script></body></html>
    `);
    w.document.close();
    sendGTMEvent("portal_receipt_print", {
      product_slug: ord.product_slug,
      locale: lang,
    });
  };

  return (
    <div className="space-y-6">
      {view === "all" && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
          <div className="inline-flex rounded-2xl bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => setInternalTab("orders")}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-extrabold transition ${
                activeView === "orders"
                  ? "bg-slate-950 text-white shadow-sm"
                  : "text-slate-600 hover:text-slate-950"
              }`}
            >
              <Package className="h-4 w-4" />
              <span>Orders ({orders.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setInternalTab("account")}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-extrabold transition ${
                activeView === "account"
                  ? "bg-slate-950 text-white shadow-sm"
                  : "text-slate-600 hover:text-slate-950"
              }`}
            >
              <User className="h-4 w-4" />
              <span>{copy.profileTitle}</span>
            </button>
          </div>
        </div>
      )}

      {/* ORDERS & LIVE TIMELINE */}
      {activeView === "orders" && (
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <h2 className="font-display text-xl font-black text-slate-950">
                {copy.ordersHeading}
              </h2>
              <p className="mt-0.5 text-xs text-slate-500">{copy.ordersSub}</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setShowClaimForm((v) => !v);
                  setClaimMsg(null);
                }}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-bold text-slate-800 transition hover:bg-slate-100"
              >
                <Link2 className="h-3.5 w-3.5 text-teal-700" />
                <span>{copy.linkOrderBtn}</span>
              </button>
              {onRefreshOrders && (
                <button
                  type="button"
                  onClick={onRefreshOrders}
                  disabled={ordersLoading}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${ordersLoading ? "animate-spin" : ""}`} />
                  <span>{copy.refreshBtn}</span>
                </button>
              )}
              <Link
                href={getLocalizedHref("/order/", lang)}
                className="rounded-xl bg-teal-700 px-4 py-2 text-xs font-extrabold text-white transition hover:bg-teal-800"
              >
                {authCopy.placeFirstOrder}
              </Link>
            </div>
          </div>

          {/* OWNER REFERRAL / SHARE & EARN CARD */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4">
            <div className="min-w-0 flex-1">
              <p className="flex items-center gap-1.5 text-xs font-extrabold text-emerald-950">
                <Sparkles className="h-3.5 w-3.5 text-emerald-700" />
                <span>{refCopy.title}</span>
              </p>
              <p className="mt-0.5 text-xs text-slate-600">{refCopy.desc}</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <code className="rounded-lg border border-emerald-300 bg-white px-2.5 py-1.5 font-mono text-xs font-black text-emerald-900">
                {ownerRefCode}
              </code>
              <button
                type="button"
                onClick={() => void handleCopyReferral("code", ownerRefCode)}
                className="cursor-pointer rounded-xl border border-emerald-300 bg-white px-3 py-1.5 text-xs font-bold text-emerald-900 hover:bg-emerald-100"
              >
                {refCopied === "code" ? refCopy.copied : refCopy.copyCode}
              </button>
              <button
                type="button"
                onClick={() => void handleCopyReferral("link", ownerRefLink)}
                className="cursor-pointer rounded-xl bg-emerald-700 px-3 py-1.5 text-xs font-extrabold text-white hover:bg-emerald-800"
              >
                {refCopied === "link" ? refCopy.copied : refCopy.copyLink}
              </button>
            </div>
          </div>

          {/* LINK / CLAIM EXISTING EV-... ORDER FORM */}
          {(showClaimForm || (!ordersLoading && orders.length === 0)) && (
            <form
              onSubmit={handleClaimOrder}
              className="mt-5 rounded-2xl border border-teal-200 bg-teal-50/40 p-4 sm:p-5"
            >
              <div className="flex items-start gap-2.5">
                <Link2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />
                <div className="flex-1">
                  <h3 className="text-sm font-extrabold text-slate-950">
                    {copy.linkOrderTitle}
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-600">{copy.linkOrderDesc}</p>
                </div>
              </div>

              <div className="mt-3 grid gap-2.5 sm:grid-cols-12">
                <input
                  type="text"
                  required
                  value={claimRef}
                  onChange={(e) => setClaimRef(e.target.value.toUpperCase())}
                  placeholder={copy.linkRefPlaceholder}
                  className="rounded-xl border border-slate-300 bg-white px-3.5 py-2 font-mono text-xs font-bold uppercase text-slate-950 focus:border-teal-600 focus:outline-none sm:col-span-4"
                />
                <input
                  type="text"
                  value={claimVerify}
                  onChange={(e) => setClaimVerify(e.target.value)}
                  placeholder={copy.linkVerifyPlaceholder}
                  className="rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs text-slate-950 focus:border-teal-600 focus:outline-none sm:col-span-5"
                />
                <button
                  type="submit"
                  disabled={claiming}
                  className="rounded-xl bg-[#0B1F3A] px-4 py-2 text-xs font-extrabold text-white transition hover:bg-teal-800 disabled:opacity-50 sm:col-span-3"
                >
                  {claiming ? copy.linkingBtn : copy.linkSubmitBtn}
                </button>
              </div>

              {claimMsg && (
                <p
                  className={`mt-2.5 text-xs font-bold ${
                    claimMsg.ok ? "text-emerald-800" : "text-rose-700"
                  }`}
                >
                  {claimMsg.text}
                </p>
              )}
            </form>
          )}

          <div className="mt-5">
            {ordersLoading ? (
              <p className="text-xs text-slate-500">{authCopy.loadingSession}</p>
            ) : orders.length === 0 ? (
              <div className="rounded-2xl bg-slate-50 p-6 text-center text-xs text-slate-600">
                {authCopy.noOrdersYet}
              </div>
            ) : (
              <div className="space-y-5">
                {orders.map((ord) => {
                  const isCancelled = ord.status === "cancelled";
                  const currentIdx = TIMELINE_STEPS.indexOf(
                    ord.status as (typeof TIMELINE_STEPS)[number]
                  );
                  const activeStepIdx = currentIdx === -1 ? 0 : currentIdx;
                  const isExpanded = expandedOrderId === ord.id;
                  const events = ord.events || [];
                  const lastEv = events[events.length - 1];
                  const hasAdminReply = lastEv?.author_role === "admin";
                  const trackInfo = ord.tracking_number
                    ? getTrackingInfo(ord.tracking_number)
                    : null;

                  return (
                    <div
                      key={ord.id}
                      className="rounded-2xl border border-slate-200 bg-slate-50/50 p-4 sm:p-5"
                    >
                      {/* Order Header */}
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-sm font-black text-slate-950">
                              {ord.order_ref}
                            </span>
                            <span
                              className={`rounded-full px-3 py-0.5 text-[11px] font-extrabold ${
                                isCancelled
                                  ? "bg-rose-100 text-rose-900"
                                  : "bg-teal-100 text-teal-900"
                              }`}
                            >
                              {authCopy.statuses[ord.status] || ord.status}
                            </span>
                            {hasAdminReply && (
                              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-extrabold text-emerald-900">
                                <Sparkles className="h-3 w-3" />
                                {copy.operatorRepliedBadge}
                              </span>
                            )}
                          </div>
                          <p className="mt-1 text-sm font-bold text-slate-900">
                            {ord.product_name} {ord.finish ? `• ${ord.finish}` : ""}
                            {ord.include_stand ? " + Free-Standing Stand" : ""}
                          </p>
                          <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600">
                            {ord.total_usd > 0 && (
                              <span>
                                {authCopy.totalLabel}:{" "}
                                <strong className="text-slate-950">
                                  ${ord.total_usd} {SITE_CONFIG.currency}
                                </strong>
                              </span>
                            )}
                            {(ord.state_or_country || ord.address) && (
                              <span className="inline-flex items-center gap-1">
                                <MapPin className="h-3.5 w-3.5 text-slate-400" />
                                {copy.shippingTo}:{" "}
                                <strong>
                                  {`${ord.state_or_country} ${ord.address}`.trim()}
                                </strong>
                              </span>
                            )}
                            {trackInfo && (
                              <a
                                href={trackInfo.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 font-mono font-bold text-teal-700 underline hover:text-teal-900"
                              >
                                <Truck className="h-3.5 w-3.5" />
                                <span>
                                  {trackInfo.carrier}: {ord.tracking_number}
                                </span>
                              </a>
                            )}
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <Link
                            href={getLocalizedHref(
                              "/guides/hsa-fsa-spinal-decompression-lmn-guide/#lmn-builder",
                              lang
                            )}
                            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
                          >
                            <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                            <span>{copy.lmnBuilderBtn}</span>
                          </Link>
                          <button
                            type="button"
                            onClick={() => handlePrintReceipt(ord)}
                            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
                          >
                            <Printer className="h-3.5 w-3.5" />
                            <span>{copy.printReceipt}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedOrderId(isExpanded ? null : ord.id)
                            }
                            className="inline-flex items-center gap-1 rounded-xl bg-slate-900 px-3 py-1.5 text-xs font-bold text-white hover:bg-teal-700"
                          >
                            <span>
                              {isExpanded ? copy.hideDetails : copy.showDetails}
                            </span>
                            {isExpanded ? (
                              <ChevronUp className="h-3.5 w-3.5" />
                            ) : (
                              <ChevronDown className="h-3.5 w-3.5" />
                            )}
                          </button>
                        </div>
                      </div>

                      {/* LEFT-TO-RIGHT HORIZONTAL PROGRESS TIMELINE */}
                      <div className="mt-5 rounded-2xl border border-slate-200/80 bg-white p-4">
                        <p className="mb-3 text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                          {copy.timelineHeading}
                        </p>

                        {isCancelled ? (
                          <div className="flex items-center gap-2 rounded-xl bg-rose-50 px-3.5 py-2.5 text-xs font-bold text-rose-800">
                            <XCircle className="h-4 w-4 shrink-0" />
                            <span>{copy.cancelledBanner}</span>
                          </div>
                        ) : (
                          <div className="overflow-x-auto pb-1">
                            <div className="relative flex min-w-[560px] items-start justify-between">
                              <div className="absolute left-4 right-4 top-3.5 h-1 rounded-full bg-slate-200" />
                              <div
                                className="absolute left-4 top-3.5 h-1 rounded-full bg-emerald-500 transition-all duration-500"
                                style={{
                                  width: `calc(${
                                    (activeStepIdx / (TIMELINE_STEPS.length - 1)) * 100
                                  }% - 16px)`,
                                }}
                              />

                              {TIMELINE_STEPS.map((st, idx) => {
                                const done = idx < activeStepIdx;
                                const active = idx === activeStepIdx;
                                return (
                                  <div
                                    key={st}
                                    className="relative z-10 flex w-20 flex-col items-center text-center"
                                  >
                                    <div
                                      className={`flex h-7 w-7 items-center justify-center rounded-full border-2 text-[11px] font-black transition ${
                                        done
                                          ? "border-emerald-500 bg-emerald-500 text-white"
                                          : active
                                          ? "border-teal-600 bg-white text-teal-700 ring-4 ring-teal-100"
                                          : "border-slate-300 bg-white text-slate-400"
                                      }`}
                                    >
                                      {done ? <Check className="h-3.5 w-3.5" /> : idx + 1}
                                    </div>
                                    <span
                                      className={`mt-2 text-[11px] leading-tight ${
                                        active
                                          ? "font-extrabold text-teal-900"
                                          : done
                                          ? "font-bold text-emerald-800"
                                          : "font-medium text-slate-400"
                                      }`}
                                    >
                                      {copy.stepShort[st]}
                                    </span>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </div>

                      {/* EXPANDED EVENT HISTORY & OPERATOR MESSAGING */}
                      {isExpanded && (
                        <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-4">
                          <h3 className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-slate-600">
                            <MessageSquare className="h-3.5 w-3.5 text-teal-700" />
                            <span>{copy.historyHeading}</span>
                          </h3>

                          {events.length === 0 ? (
                            <p className="mt-2.5 text-xs text-slate-500">
                              {copy.noEventsYet}
                            </p>
                          ) : (
                            <div className="mt-3 space-y-2.5">
                              {events.map((ev) => {
                                const isCustomer = ev.author_role === "customer";
                                return (
                                  <div
                                    key={ev.id}
                                    className={`rounded-xl px-3.5 py-2.5 text-xs ${
                                      isCustomer
                                        ? "ml-6 border border-slate-200 bg-slate-50 text-slate-800"
                                        : "mr-6 border border-teal-100 bg-teal-50/50 text-slate-900"
                                    }`}
                                  >
                                    <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
                                      <span className="font-bold text-slate-700">
                                        {ev.author_name || "Evminov Spine Med"}
                                      </span>
                                      <span>{formatShortDate(ev.created_at)}</span>
                                    </div>
                                    <p className="mt-1 whitespace-pre-line leading-relaxed">
                                      {ev.message}
                                    </p>
                                  </div>
                                );
                              })}
                            </div>
                          )}

                          {/* Reply Box */}
                          <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                            <input
                              type="text"
                              value={replyText[ord.id] || ""}
                              onChange={(e) =>
                                setReplyText((prev) => ({
                                  ...prev,
                                  [ord.id]: e.target.value,
                                }))
                              }
                              placeholder={copy.replyPlaceholder}
                              className="flex-1 rounded-xl border border-slate-300 px-3.5 py-2 text-xs text-slate-900 focus:border-teal-600 focus:outline-none"
                            />
                            <button
                              type="button"
                              disabled={
                                sendingOrderId === ord.id ||
                                !(replyText[ord.id] || "").trim()
                              }
                              onClick={() => void handleSendReply(ord.id)}
                              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-teal-700 px-4 py-2 text-xs font-extrabold text-white hover:bg-teal-800 disabled:opacity-50"
                            >
                              <Send className="h-3.5 w-3.5" />
                              <span>
                                {sendingOrderId === ord.id
                                  ? copy.sending
                                  : copy.sendReply}
                              </span>
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* MY ACCOUNT / PROFILE & SAVED ADDRESS */}
      {activeView === "account" && (
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
          <form onSubmit={handleSaveProfile} className="space-y-6">
            <div>
              <h2 className="font-display text-lg font-black text-slate-950">
                {copy.profileTitle}
              </h2>
              <p className="mt-0.5 text-xs text-slate-500">{copy.profileSub}</p>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <div className="space-y-3.5 rounded-2xl border border-slate-200 bg-slate-50/50 p-5">
                <h3 className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-slate-700">
                  <User className="h-4 w-4 text-teal-700" />
                  <span>{copy.personalSection}</span>
                </h3>

                <div>
                  <label className="block text-xs font-bold text-slate-700">
                    {copy.fullName}
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-950"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700">
                    Email
                  </label>
                  <input
                    type="email"
                    disabled
                    value={user.email}
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-100 px-3.5 py-2 text-sm text-slate-500"
                  />
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-bold text-slate-700">
                      {copy.phone}
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 (747) 234-5678"
                      className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-950"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700">
                      {copy.language}
                    </label>
                    <select
                      value={prefLocale}
                      onChange={(e) => setPrefLocale(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-950"
                    >
                      <option value="en">{IS_EUROPE ? "English (EU/UK)" : IS_CANADA ? "English (CA)" : "English (US)"}</option>
                      <option value="es">Español</option>
                      <option value="fr">Français</option>
                      <option value="de">Deutsch</option>
                      <option value="pl">Polski</option>
                      <option value="nl">Nederlands</option>
                      <option value="uk">Українська</option>
                      <option value="ru">Русский</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="space-y-3.5 rounded-2xl border border-slate-200 bg-slate-50/50 p-5">
                <h3 className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-slate-700">
                  <MapPin className="h-4 w-4 text-teal-700" />
                  <span>{copy.addressSection}</span>
                </h3>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-bold text-slate-700">
                      {copy.stateCountry}
                    </label>
                    <input
                      type="text"
                      value={shippingState}
                      onChange={(e) => setShippingState(e.target.value)}
                      placeholder={IS_EUROPE ? "Germany / Poland / Netherlands" : IS_CANADA ? "Ontario / Quebec / BC" : "California (CA) / Texas"}
                      className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-950"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700">
                      {copy.city}
                    </label>
                    <input
                      type="text"
                      value={shippingCity}
                      onChange={(e) => setShippingCity(e.target.value)}
                      placeholder={IS_EUROPE ? "Berlin / Warsaw / Amsterdam" : IS_CANADA ? "Toronto / Montreal" : "Los Angeles / Chicago"}
                      className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-950"
                    />
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-3">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-slate-700">
                      {copy.street}
                    </label>
                    <input
                      type="text"
                      value={shippingAddress}
                      onChange={(e) => setShippingAddress(e.target.value)}
                      placeholder="123 Main St, Apt 4B"
                      className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-950"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700">
                      {copy.zip}
                    </label>
                    <input
                      type="text"
                      value={shippingZip}
                      onChange={(e) => setShippingZip(e.target.value)}
                      placeholder={IS_EUROPE ? "10115 / 00-001" : IS_CANADA ? "M5V 2T6" : "91204"}
                      className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-950"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700">
                    {copy.deliveryNotes}
                  </label>
                  <input
                    type="text"
                    value={deliveryNotes}
                    onChange={(e) => setDeliveryNotes(e.target.value)}
                    placeholder="Gate / buzzer code, drop-off preference..."
                    className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-950"
                  />
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50/50 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-slate-700">
                  <Lock className="h-4 w-4 text-teal-700" />
                  <span>{copy.securitySection}</span>
                </h3>
                <div className="flex flex-wrap gap-2 text-[11px] font-bold">
                  {user.hasGoogle && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-1 text-blue-800">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      {copy.googleConnected}
                    </span>
                  )}
                  {user.hasPassword && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-emerald-800">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      {copy.passwordConnected}
                    </span>
                  )}
                </div>
              </div>

              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {user.hasPassword && (
                  <div>
                    <label className="block text-xs font-bold text-slate-700">
                      {copy.currentPassword}
                    </label>
                    <input
                      type="password"
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                      placeholder="••••••••"
                      className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-950"
                    />
                  </div>
                )}
                <div>
                  <label className="block text-xs font-bold text-slate-700">
                    {copy.newPassword}
                  </label>
                  <input
                    type="password"
                    minLength={8}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="••••••••"
                    className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-950"
                  />
                  <p className="mt-1 text-[11px] text-slate-500">{copy.passwordHint}</p>
                </div>
              </div>
            </div>

            {profileMsg && (
              <div
                className={`rounded-xl px-4 py-2.5 text-xs font-bold ${
                  profileMsg.ok
                    ? "bg-emerald-50 text-emerald-900"
                    : "bg-rose-50 text-rose-800"
                }`}
              >
                {profileMsg.text}
              </div>
            )}

            <button
              type="submit"
              disabled={savingProfile}
              className="inline-flex items-center gap-2 rounded-2xl bg-slate-950 px-6 py-3 text-sm font-black text-white shadow transition hover:bg-teal-700 disabled:opacity-50"
            >
              <Save className="h-4 w-4" />
              <span>{savingProfile ? copy.savingProfile : copy.saveProfile}</span>
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
