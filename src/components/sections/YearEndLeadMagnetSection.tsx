"use client";

import { useEffect, useRef, useState } from "react";
import {
  CheckCircle2,
  Clock,
  FileText,
  Lock,
  MessageCircle,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Locale } from "@/i18n/types";
import { PRODUCTS } from "@/data/products";
import { IS_EUROPE, IS_UKRAINE } from "@/lib/region-config";
import { formatUSD } from "@/lib/physics";
import { SITE_CONFIG } from "@/lib/site-config";
import { getAttributionSummary, sendGTMEvent, trackLeadEvent } from "@/lib/gtm";
import { TurnstileWidget } from "@/components/ui/TurnstileWidget";
import { TelegramIcon } from "@/components/ui/TelegramIcon";

interface LeadMagnetCopy {
  badge: string;
  heading: string;
  headingHighlight: string;
  subtitle: string;
  perks: [string, string, string];
  namePlaceholder: string;
  emailPlaceholder: string;
  phonePlaceholder: string;
  optLmn: string;
  optNewYear: string;
  ctaSubmit: string;
  ctaSending: string;
  ctaWhatsApp: string;
  successTitle: string;
  successBody: string;
  privacyNote: string;
}

const LEAD_MAGNET_COPY: Record<Locale, LeadMagnetCopy> = {
  en: {
    badge: "Free Instant Kit • Year-End FSA/HSA & New Year Express Priority",
    heading: "Not Ready to Order Today? Lock Your Price & Get the",
    headingHighlight: "Free Doctor LMN + Spine Sizing Kit",
    subtitle:
      "Online card checkout & faster 2–5 day local US/CA express shipping launch in the New Year. Enter your email below to receive our ready-to-sign Doctor LMN template (save ~30% pre-tax before Dec 31 FSA deadlines), exact width sizing (26 vs 30 cm), and VIP first-in-line Express notification.",
    perks: [
      "Ready-to-send Doctor Letter of Medical Necessity (LMN) wording for US HSA/FSA & Canadian Extended Health",
      "2026 Price Lock & VIP Early-Access alert the day Local Express (2–5 days) + Stripe/Klarna checkout go live",
      "Personalized 14-Day Head-Up Decompression Starter Guide & 16\" wall-stud checklist sent to your inbox",
    ],
    namePlaceholder: "Your First Name",
    emailPlaceholder: "Email for Free LMN Kit & Price Lock *",
    phonePlaceholder: "WhatsApp / Phone (optional — for faster sizing help)",
    optLmn: "Include Doctor LMN Template (HSA / FSA ~30% savings)",
    optNewYear: "VIP Alert: Notify me first when New Year Local Express & Card Checkout open",
    ctaSubmit: "Send Me the Free Kit & Lock Price →",
    ctaSending: "Sending Your Kit…",
    ctaWhatsApp: "Or Ask Live on WhatsApp",
    successTitle: "Your Evminov VIP Kit & Price Lock Are on the Way!",
    successBody:
      "Check your inbox for your personalized protocol guide, LMN checklist, and priority sizing link. Want immediate confirmation today? Message our operator directly on WhatsApp.",
    privacyNote: "Zero spam. Instant email delivery + direct specialist support when you need it.",
  },
  es: {
    badge: "Kit Gratuito al Instante • FSA/HSA y Prioridad Exprés Año Nuevo",
    heading: "¿Aún Decidiendo? Asegura Tu Precio y Recibe el",
    headingHighlight: "Kit LMN Médico + Guía de Talla Gratis",
    subtitle:
      "El pago directo con tarjeta y el envío exprés local (2–5 días) se activan en Año Nuevo. Recibe gratis nuestra plantilla LMN para reembolso HSA/FSA (~30% antes del 31 dic.), talla exacta (26 vs 30 cm) y aviso VIP prioritario.",
    perks: [
      "Plantilla lista de Carta de Necesidad Médica (LMN) para HSA/FSA en EE. UU. y seguros en Canadá",
      "Precio 2026 asegurado + alerta VIP prioritaria cuando abra el envío exprés local y pago con tarjeta",
      "Plan personalizado de 14 días de descompresión cabeza arriba + lista de instalación en pared",
    ],
    namePlaceholder: "Tu Nombre",
    emailPlaceholder: "Correo para recibir el Kit LMN gratis *",
    phonePlaceholder: "WhatsApp / Teléfono (opcional)",
    optLmn: "Incluir plantilla LMN (ahorro HSA/FSA ~30%)",
    optNewYear: "Alerta VIP: avisarme primero al abrir envío exprés y pago con tarjeta",
    ctaSubmit: "Enviar Kit Gratis y Asegurar Precio →",
    ctaSending: "Enviando Kit…",
    ctaWhatsApp: "O Consultar en WhatsApp",
    successTitle: "¡Tu Kit Evminov y Bloqueo de Precio Fueron Enviados!",
    successBody:
      "Revisa tu correo electrónico para ver tu protocolo y guía LMN. ¿Prefieres confirmar hoy mismo? Escríbenos directo por WhatsApp.",
    privacyNote: "Cero spam. Entrega inmediata por correo.",
  },
  fr: {
    badge: "Kit Gratuit Immédiat • Reçu Remboursement & Priorité Nouvel An",
    heading: "Pas Encore Prêt ? Bloquez Votre Tarif et Recevez le",
    headingHighlight: "Kit LMN / Assurance + Guide de Taille Gratuit",
    subtitle:
      "Le paiement carte en ligne et la livraison express locale (2–5 jours) reprennent au Nouvel An. Recevez immédiatement notre modèle d'ordonnance/LMN (Canada Extended Health / US HSA-FSA), le guide 26 vs 30 cm et l'alerte VIP.",
    perks: [
      "Modèle prêt à remettre au médecin pour remboursement Assurance Maladie Complémentaire / HSA-FSA",
      "Tarif 2026 bloqué + alerte prioritaire dès l'ouverture du stock Express local et paiement carte",
      "Programme de démarrage 14 jours tête en haut + guide de fixation murale envoyé par e-mail",
    ],
    namePlaceholder: "Votre Prénom",
    emailPlaceholder: "E-mail pour recevoir le Kit Gratuit *",
    phonePlaceholder: "WhatsApp / Téléphone (optionnel)",
    optLmn: "Inclure le modèle LMN / Assurance Santé",
    optNewYear: "Alerte VIP : me prévenir dès la reprise Express & Paiement Carte",
    ctaSubmit: "Recevoir le Kit & Bloquer le Tarif →",
    ctaSending: "Envoi en cours…",
    ctaWhatsApp: "Ou Écrire sur WhatsApp",
    successTitle: "Votre Kit Evminov & Tarif Bloqué Sont Envoyés !",
    successBody:
      "Consultez votre boîte mail pour le guide personnalisé et le kit LMN. Besoin d'un conseil immédiat ? Contactez-nous sur WhatsApp.",
    privacyNote: "Zéro spam. Envoi immédiat par e-mail.",
  },
  de: {
    badge: "Gratis Sofort-Kit • Preisgarantie & Neujahrs-Express-Priorität",
    heading: "Noch am Vergleichen? Preis sichern &",
    headingHighlight: "Gratis Größen- & 14-Tage-Startpaket erhalten",
    subtitle:
      "Direkte Online-Kartenzahlung und schneller 2–5-Tage-Express starten im Neuen Jahr. Sichern Sie sich jetzt kostenlos unseren LMN-/Steuer-Leitfaden, die exakte Breitenempfehlung (26 vs 30 cm) und VIP-Priorität.",
    perks: [
      "Vorlage für ärztliche Empfehlung (LMN) für HSA/FSA & private Kostenerstattung",
      "2026-Preisgarantie & VIP-Vorabinfo sobald lokaler Expressversand & Kartenzahlung starten",
      "14-Tage-Kopf-oben-Startplan + Wandmontage-Checkliste direkt per E-Mail",
    ],
    namePlaceholder: "Ihr Vorname",
    emailPlaceholder: "E-Mail für Gratis-Kit & Preisgarantie *",
    phonePlaceholder: "WhatsApp / Telefon (optional)",
    optLmn: "Ärztliche LMN-Vorlage (HSA/FSA) beifügen",
    optNewYear: "VIP-Info: Zuerst benachrichtigen bei Express- & Kartenstart",
    ctaSubmit: "Gratis-Kit senden & Preis sichern →",
    ctaSending: "Wird gesendet…",
    ctaWhatsApp: "Oder per WhatsApp fragen",
    successTitle: "Ihr Evminov VIP-Kit ist unterwegs!",
    successBody:
      "Prüfen Sie Ihr Postfach für den Startplan und die LMN-Checkliste. Für schnelle Direktberatung schreiben Sie uns auf WhatsApp.",
    privacyNote: "Kein Spam. Sofortiger E-Mail-Versand.",
  },
  pl: {
    badge: "Bezpłatny Zestaw • Gwarancja Ceny 2026 & Priorytet Wysyłki",
    heading: "Jeszcze Wybierasz? Zablokuj Cenę i Odbierz",
    headingHighlight: "Bezpłatny Zestaw Doboru (26 vs 30 cm) + Plan 14 Dni",
    subtitle:
      "Wysyłka Direct do Polski i UE trwa już 1–2 tygodnie ($0 dopłaty, 0% cła UE dla HS 9506.91). Podaj swój e-mail, aby otrzymać gotowy 14-dniowy plan ćwiczeń głową w górę, przewodnik doboru szerokości (26 vs 30 cm) oraz szablon zaświadczenia LMN.",
    perks: [
      "Gotowy szablon zaświadczenia dla lekarza / fizjoterapeuty oraz faktura HS 9506.91",
      "Gwarancja ceny 2026 + powiadomienie VIP o starcie nowych płatności kartą online",
      "Spersonalizowany 14-dniowy plan łagodnego startu + lista kontrolna montażu na e-mail",
    ],
    namePlaceholder: "Twoje Imię",
    emailPlaceholder: "E-mail do odbioru darmowego zestawu *",
    phonePlaceholder: "WhatsApp / Telefon (opcjonalnie — szybszy dobór)",
    optLmn: "Dołącz szablon zaświadczenia medycznego (LMN / dokumentacja)",
    optNewYear: "Alert VIP: powiadom mnie jako pierwszego o nowych opcjach płatności",
    ctaSubmit: "Wyślij Zestaw Gratis i Zablokuj Cenę →",
    ctaSending: "Wysyłanie Zestawu…",
    ctaWhatsApp: "Lub Zapytaj na WhatsApp",
    successTitle: "Twój Zestaw VIP Evminov jest już w drodze!",
    successBody:
      "Sprawdź skrzynkę odbiorczą, aby pobrać plan 14 dni i listę kontrolną. Chcesz zamówić od razu z dostawą do Polski w 1–2 tygodnie? Napisz do nas na WhatsApp.",
    privacyNote: "Zero spamu. Natychmiastowa wysyłka na e-mail.",
  },
  nl: {
    badge: "Gratis Direct Pakket • Prijsgarantie 2026 & Prioriteitsmelding",
    heading: "Nog aan het Vergelijken? Zet Uw Prijs Vast & Ontvang het",
    headingHighlight: "Gratis Maatadvies (26 vs 30 cm) + 14-Daags Startpakket",
    subtitle:
      "Rechtstreekse EU-levering naar Nederland en België duurt slechts 1–2 weken ($0 extra verzendkosten, 0% EU-invoerrechten HS 9506.91). Vul uw e-mail in voor het gratis 14-daagse startplan, breedte-advies en LMN-sjabloon.",
    perks: [
      "Kant-en-klaar LMN-sjabloon voor arts / fysiotherapeut en gespecificeerde HS 9506.91 factuur",
      "2026 Prijsgarantie & VIP-melding zodra online kaartbetaling en lokale voorraad uitbreiden",
      "Persoonlijk 14-daags startprotocol met hoofd omhoog + montagechecklist per e-mail",
    ],
    namePlaceholder: "Uw Voornaam",
    emailPlaceholder: "E-mail voor Gratis Pakket & Prijsgarantie *",
    phonePlaceholder: "WhatsApp / Telefoon (optioneel — sneller advies)",
    optLmn: "Inclusief artsen-sjabloon (LMN / vergoeding)",
    optNewYear: "VIP-melding: houd mij als eerste op de hoogte van lokale updates",
    ctaSubmit: "Stuur Gratis Pakket & Zet Prijs Vast →",
    ctaSending: "Pakket Verzenden…",
    ctaWhatsApp: "Of Vraag Live via WhatsApp",
    successTitle: "Uw Evminov VIP-Pakket is Onderweg!",
    successBody:
      "Controleer uw inbox voor het persoonlijke startplan en de checklist. Vandaag nog direct bestellen naar NL/BE (1–2 weken)? Stuur ons een bericht op WhatsApp.",
    privacyNote: "Geen spam. Direct per e-mail verzonden.",
  },
  uk: {
    badge: "Безкоштовний набір • Фіксація ціни + шаблон LMN (HSA/FSA)",
    heading: "Ще обираєте? Зафіксуйте ціну 2026 та отримайте",
    headingHighlight: "Гайд підбору + готовий шаблон LMN для лікаря",
    subtitle:
      "Онлайн-оплата карткою та швидка локальна доставка по США й Канаді (2–5 днів) запускаються з Нового року. Залиште пошту — за 30 секунд отримаєте 14-денний план занять, шаблон LMN (економія ~30% через HSA/FSA до 31 грудня) та першочергове VIP-сповіщення!",
    perks: [
      "Готовий текст Letter of Medical Necessity (LMN) для повернення ~30% через US HSA/FSA або канадську страховку",
      "Фіксація поточної ціни та першочергове сповіщення в день запуску локальної експрес-доставки й оплати карткою",
      "14-денний план м’якого старту головою вгору + інструкція монтажу на американські балки 16\" на вашу пошту",
    ],
    namePlaceholder: "Ваше ім’я",
    emailPlaceholder: "Email для безкоштовного набору матеріалів *",
    phonePlaceholder: "WhatsApp / Телефон (необов’язково — для швидкої підказки)",
    optLmn: "Додати шаблон LMN для лікаря (HSA / FSA ~30%)",
    optNewYear: "Повідомити першим про запуск локальної експрес-доставки й оплати карткою",
    ctaSubmit: "Отримати набір і зафіксувати ціну →",
    ctaSending: "Надсилаємо матеріали…",
    ctaWhatsApp: "Або запитати у WhatsApp",
    successTitle: "Ваш VIP-набір та фіксація ціни вже на пошті!",
    successBody:
      "Перевірте пошту — туди надіслано персональний протокол і чеклист LMN. Якщо хочете оформити відправку вже зараз (~2 тижні), напишіть нам у WhatsApp.",
    privacyNote: "Жодного спаму. Миттєва доставка на пошту + жива підтримка у WhatsApp.",
  },
  ru: {
    badge: "Бесплатный набор • Фиксация цены + шаблон LMN",
    heading: "Ещё выбираете? Зафиксируйте цену 2026 и получите",
    headingHighlight: "Гид подбора + готовый шаблон LMN для врача",
    subtitle:
      "Онлайн-оплата картой и быстрая локальная доставка по США и Канаде (2–5 дней) запускаются с Нового года. Оставьте почту — через 30 секунд получите 14-дневный стартовый план, шаблон LMN (экономия ~30% по HSA/FSA до 31 декабря) и приоритетное уведомление первыми!",
    perks: [
      "Готовый шаблон Letter of Medical Necessity (LMN) для возврата ~30% через US HSA/FSA или страховку в Канаде",
      "Фиксация текущей цены и приоритетное уведомление в день запуска локальной экспресс-доставки и оплаты картой",
      "14-дневный план мягкого старта головой вверх + чек-лист крепления на стену на вашу почту",
    ],
    namePlaceholder: "Ваше имя",
    emailPlaceholder: "Email для бесплатного набора материалов *",
    phonePlaceholder: "WhatsApp / Телефон (необязательно)",
    optLmn: "Включить шаблон LMN для врача (HSA / FSA ~30%)",
    optNewYear: "Сообщить первым о запуске экспресс-доставки и оплаты картой",
    ctaSubmit: "Получить набор и зафиксировать цену →",
    ctaSending: "Отправляем материалы…",
    ctaWhatsApp: "Или спросить в WhatsApp",
    successTitle: "Ваш VIP-набор и фиксация цены уже на почте!",
    successBody:
      "Проверьте почту — мы отправили персональный протокол и чек-лист LMN. Хотите заказать доставку уже сейчас (~2 недели)? Напишите нам в WhatsApp.",
    privacyNote: "Без спама. Мгновенная отправка на почту + живая поддержка в WhatsApp.",
  },
};

const UA_LEAD_MAGNET_COPY: Record<"uk" | "ru", LeadMagnetCopy> = {
  uk: {
    badge: "Безкоштовний гайд • Ціна виробника від 9 550 ₴",
    heading: "Ще вагаєтесь із моделлю? Зафіксуйте ціну та отримайте",
    headingHighlight: "Гід «Цільний (9 550 ₴) vs Розбірний» + План на 14 Днів",
    subtitle:
      "Залиште email — за 30 секунд надішлемо таблицю вибору ширини (26 чи 30 см), порівняння цільного та розбірного Профілактора, схему кріплення на цеглу/бетон або підлогову стійку 5 000 ₴.",
    perks: [
      "Чітке порівняння: коли вигідніше взяти цільний 1-частинний (9 550 ₴), а коли розбірний (від 11 100 ₴)",
      "Таблиця безпечних стартових кутів 8°–35° для грижі L4–L5, сідничного нерва та шийної Петлі Гліссона",
      "Інструкція монтажу на цеглу/бетон і чеклист для Нової Пошти з оплатою при отриманні або на рахунок ФОП",
    ],
    namePlaceholder: "Ваше ім’я",
    emailPlaceholder: "Email для безкоштовного гайду підбору *",
    phonePlaceholder: "Телефон / Telegram / Viber (для швидкої підказки)",
    optLmn: "Надіслати таблицю підбору ширини (26 чи 30 см) і кутів нахилу",
    optNewYear: "Хочу консультацію: цільна дошка (9 550 ₴) чи розбірна + Нова Пошта",
    ctaSubmit: "Отримати гайд і зафіксувати ціну →",
    ctaSending: "Надсилаємо гайд…",
    ctaWhatsApp: "Написати у WhatsApp",
    successTitle: "Гід підбору та прайс-фіксація вже на пошті!",
    successBody:
      "Перевірте вашу пошту — там вже є таблиця кутів і підбір моделі. Потрібна швидка консультація зараз? Напишіть у Telegram, Viber або WhatsApp (+380 98 900 92 93).",
    privacyNote: "Без спаму. Доставка по Україні Новою Поштою 3–5 робочих днів або самовивіз у Києві.",
  },
  ru: {
    badge: "Бесплатный гайд • Цена производителя от 9 550 ₴",
    heading: "Ещё выбираете модель? Зафиксируйте цену и получите",
    headingHighlight: "Гид «Цельный (9 550 ₴) vs Разборный» + План на 14 Дней",
    subtitle:
      "Оставьте email — за 30 секунд отправим таблицу выбора ширины (26 или 30 см), сравнение цельного и разборного Профилактора, схему монтажа на кирпич/бетон или напольную стойку 5 000 ₴.",
    perks: [
      "Понятное сравнение: когда выгоднее цельный из 1 части (9 550 ₴), а когда разборный (от 11 100 ₴)",
      "Таблица безопасных углов 8°–35° для грыжи L4–L5, седалищного нерва и шейной Петли Глиссона",
      "Инструкция монтажа на кирпич/бетон и условия Новой Почты (наложенный платёж или ФОП IBAN)",
    ],
    namePlaceholder: "Ваше имя",
    emailPlaceholder: "Email для бесплатного гида подбора *",
    phonePlaceholder: "Телефон / Telegram / Viber (для быстрой подсказки)",
    optLmn: "Прислать таблицу подбора ширины (26 или 30 см) и углов наклона",
    optNewYear: "Нужна подсказка: цельная доска (9 550 ₴) или разборная + Новая Почта",
    ctaSubmit: "Получить гид и зафиксировать цену →",
    ctaSending: "Отправляем гид…",
    ctaWhatsApp: "Написать в WhatsApp",
    successTitle: "Гид подбора и фиксация цены уже на почте!",
    successBody:
      "Проверьте почту — там уже есть таблица углов и подбор модели. Хотите уточнить детали прямо сейчас? Напишите в Telegram, Viber или WhatsApp (+380 98 900 92 93).",
    privacyNote: "Без спама. Доставка по Украине Новой Почтой 3–5 рабочих дней или самовывоз в Киеве.",
  },
};

const EU_LEAD_MAGNET_COPY: Record<Locale, LeadMagnetCopy> = {
  en: {
    badge: "Free European Kit • EUR Pricing (€195–€250) & 0% EU Duty",
    heading: "Not Ready to Order Today? Lock Your EUR Price & Get the",
    headingHighlight: "Free EU Sizing + Brick/Concrete Mounting Kit",
    subtitle:
      "Receive our 26 vs 30 cm sizing chart, brick/concrete wall & freestanding €100 stand checklist, itemized EUR commercial invoice guide (0% EU duty HS 9506.91), and 1–2 week delivery routing.",
    perks: [
      "Clear breakdown of EU courier models (€225–€250, 1–2 weeks, €0 extra) vs 1-piece solid (€195–€205 private carrier)",
      "Masonry & concrete apartment mounting checklist + zero-drill €100 stand specs for renters",
      "14-day head-up decompression starter routine & itemized EUR invoice template",
    ],
    namePlaceholder: "Your First Name",
    emailPlaceholder: "Email for Free EU Sizing Kit *",
    phonePlaceholder: "WhatsApp / Phone (optional — EU support)",
    optLmn: "Include itemized EUR invoice & 0% EU duty (HS 9506.91) guide",
    optNewYear: "Send EU delivery & private-carrier flat-pack details for my country",
    ctaSubmit: "Send Me the Free EU Kit →",
    ctaSending: "Sending Your Kit…",
    ctaWhatsApp: "Ask on WhatsApp (+380 98 900 92 93)",
    successTitle: "Your Evminov Europe Kit Is on the Way!",
    successBody:
      "Check your inbox for your sizing chart, mounting checklist, and EUR order details. Message us on WhatsApp or Telegram anytime for 1–2 week EU dispatch advice.",
    privacyNote: "Zero spam. GDPR-compliant email delivery + direct EU support.",
  },
  es: {
    badge: "Kit Europeo Gratis • Precios en EUR (€195–€250) & 0% Arancel UE",
    heading: "¿Aún Decidiendo? Asegura Tu Precio en EUR y Recibe el",
    headingHighlight: "Kit Europeo de Talla + Guía de Montaje y Factura EUR",
    subtitle:
      "Recibe gratis nuestra guía de ancho (26 vs 30 cm), montaje en pared de ladrillo/hormigón o soporte de €100 sin taladrar, y detalles de envío UE (1–2 semanas, 0% arancel HS 9506.91).",
    perks: [
      "Comparativa modelos plegables (€225–€250, envío 1–2 sem.) vs tablero 1 pieza (€195–€205 transportista privado)",
      "Guía de fijación en ladrillo/hormigón y soporte autoportante de €100 para pisos de alquiler",
      "Rutina inicial de 14 días cabeza arriba + plantilla de factura EUR detallada",
    ],
    namePlaceholder: "Tu Nombre",
    emailPlaceholder: "Correo para recibir el Kit Europeo *",
    phonePlaceholder: "WhatsApp / Teléfono (opcional)",
    optLmn: "Incluir guía de factura EUR y 0% arancel UE (HS 9506.91)",
    optNewYear: "Enviar detalles de entrega a España / UE (1–2 semanas)",
    ctaSubmit: "Enviar Kit Europeo Gratis →",
    ctaSending: "Enviando Kit…",
    ctaWhatsApp: "Consultar en WhatsApp",
    successTitle: "¡Tu Kit Europeo Evminov Fue Enviado!",
    successBody:
      "Revisa tu correo para ver tu guía de talla y factura EUR. Escríbenos por WhatsApp si necesitas ayuda inmediata.",
    privacyNote: "Cero spam. Entrega conforme al RGPD.",
  },
  fr: {
    badge: "Kit Européen Gratuit • Prix en EUR (195–250 €) & 0 % Douane UE",
    heading: "Pas Encore Prêt ? Bloquez Votre Tarif EUR et Recevez le",
    headingHighlight: "Guide de Taille UE + Fiche Montage Béton/Brique",
    subtitle:
      "Recevez gratuitement le tableau de largeur (26 vs 30 cm), la notice de fixation brique/béton ou support 100 € sans perçage, et les infos livraison UE (1–2 semaines, 0 % douane).",
    perks: [
      "Comparatif modèles pliables (225–250 €, livraison 1–2 sem.) vs monobloc 1 pièce (195–205 € transporteur privé)",
      "Guide de fixation brique/béton et support sans perçage à 100 € pour locataires",
      "Programme de démarrage 14 jours tête haute + modèle de facture EUR",
    ],
    namePlaceholder: "Votre Prénom",
    emailPlaceholder: "E-mail pour recevoir le Kit UE Gratuit *",
    phonePlaceholder: "WhatsApp / Téléphone (optionnel)",
    optLmn: "Inclure le guide facture EUR & 0 % droits UE (SH 9506.91)",
    optNewYear: "Recevoir les options de livraison UE (France / Belgique / Suisse)",
    ctaSubmit: "Recevoir le Kit Européen →",
    ctaSending: "Envoi en cours…",
    ctaWhatsApp: "Écrire sur WhatsApp",
    successTitle: "Votre Kit Evminov Europe Est Envoyé !",
    successBody:
      "Consultez votre messagerie pour la fiche taille et la facture EUR. Besoin d'un conseil ? Contactez-nous sur WhatsApp.",
    privacyNote: "Zéro spam. Conforme RGPD.",
  },
  de: {
    badge: "Gratis Europa-Kit • EUR-Preise (€195–€250) & 0 % EU-Zoll",
    heading: "Noch am Vergleichen? EUR-Preis sichern &",
    headingHighlight: "Gratis Größen- & Altbau-/Beton-Montagekit erhalten",
    subtitle:
      "Erhalten Sie sofort unsere Breitenempfehlung (26 vs. 30 cm), Ziegel-/Betonwand-Checkliste & Leiterständer-Infos (€100 ohne Bohren) sowie Hinweise zur EUR-Rechnung (0 % EU-Zoll HS 9506.91).",
    perks: [
      "Vergleich: EU-Kuriermodelle (€225–€250, 1–2 Wo.) vs. 1-teilig Massiv (€195–€205 per Privattransport)",
      "Checkliste für Beton, Ziegel, Altbau und bohrungsfreien €100-Leiterständer für Mietwohnungen",
      "14-Tage-Kopf-oben-Startplan + EUR-Handelsrechnungs-Leitfaden per E-Mail",
    ],
    namePlaceholder: "Ihr Vorname",
    emailPlaceholder: "E-Mail für Gratis Europa-Kit *",
    phonePlaceholder: "WhatsApp / Telefon (optional)",
    optLmn: "Infos zu EUR-Rechnung & 0 % EU-Zoll (HS 9506.91) beifügen",
    optNewYear: "Versanddetails für DE / AT / CH / EU (1–2 Wochen) zusenden",
    ctaSubmit: "Gratis Europa-Kit senden →",
    ctaSending: "Wird gesendet…",
    ctaWhatsApp: "Per WhatsApp fragen",
    successTitle: "Ihr Evminov Europa-Kit ist unterwegs!",
    successBody:
      "Prüfen Sie Ihr Postfach für Ihren Startplan und die Montage-Checkliste. Bei Fragen schreiben Sie uns einfach auf WhatsApp.",
    privacyNote: "Kein Spam. DSGVO-konformer E-Mail-Versand.",
  },
  pl: {
    badge: "Darmowy Zestaw UE • Ceny w EUR (€195–€250) & 0% Cła",
    heading: "Jeszcze Wybierasz? Zablokuj Cenę w EUR i Odbierz",
    headingHighlight: "Zestaw Doboru (26 vs 30 cm) + Instrukcję Montażu w Polsce",
    subtitle:
      "Wysyłka modeli składanych (€225–€250) do Polski i UE trwa 1–2 tygodnie (€0 dopłaty, 0% cła UE HS 9506.91). Odbierz bezpłatnie plan 14 dni, dobór szerokości oraz checklistę montażu w cegle/betonie.",
    perks: [
      "Porównanie: modele składane kurierem (€225–€250) vs deska 1-częściowa (€195–€205 prywatny przewoźnik)",
      "Instrukcja kotwienia w cegle/betonie oraz bezwiertowy stojak €100 do mieszkań na wynajem",
      "Spersonalizowany 14-dniowy plan startowy głową w górę + wzór faktury EUR",
    ],
    namePlaceholder: "Twoje Imię",
    emailPlaceholder: "E-mail do odbioru darmowego zestawu UE *",
    phonePlaceholder: "WhatsApp / Telefon (opcjonalnie)",
    optLmn: "Dołącz informacje o fakturze EUR i 0% cła UE (HS 9506.91)",
    optNewYear: "Wyślij szczegóły dostawy 1–2 tyg. do Polski / UE",
    ctaSubmit: "Wyślij Zestaw UE Gratis →",
    ctaSending: "Wysyłanie Zestawu…",
    ctaWhatsApp: "Zapytaj na WhatsApp",
    successTitle: "Twój Zestaw Evminov Europa jest w drodze!",
    successBody:
      "Sprawdź skrzynkę odbiorczą — wysłaliśmy plan 14 dni i wskazówki montażu. Chcesz zamówić od razu z dostawą w 1–2 tygodnie? Napisz na WhatsApp.",
    privacyNote: "Zero spamu. Zgodnie z RODO.",
  },
  nl: {
    badge: "Gratis Europa-Pakket • EUR-prijzen (€195–€250) & 0% EU-recht",
    heading: "Nog aan het Vergelijken? Zet Uw EUR-prijs Vast & Ontvang het",
    headingHighlight: "Gratis Maatadvies (26 vs 30 cm) + Montagechecklist",
    subtitle:
      "Levering van opvouwbare modellen (€225–€250) in NL & BE duurt 1–2 weken (€0 extra, 0% EU-invoerrechten HS 9506.91). Ontvang gratis het 14-daags startplan, breedte-advies en muur-/standaardchecklist.",
    perks: [
      "Vergelijking: opvouwbare EU-koeriersmodellen (€225–€250) vs 1-delig (€195–€205 privévervoer)",
      "Montagehandleiding voor baksteen/beton + €100 vrijstaande standaard voor huurwoningen",
      "14-daags hoofd-omhoog startprotocol + EUR-factuurvoorbeeld (HS 9506.91)",
    ],
    namePlaceholder: "Uw Voornaam",
    emailPlaceholder: "E-mail voor Gratis Europa-Pakket *",
    phonePlaceholder: "WhatsApp / Telefoon (optioneel)",
    optLmn: "Inclusief info over EUR-factuur & 0% EU-invoerrecht",
    optNewYear: "Stuur leveringsinformatie voor Nederland / België (1–2 weken)",
    ctaSubmit: "Stuur Gratis EU-Pakket →",
    ctaSending: "Pakket Verzenden…",
    ctaWhatsApp: "Vraag live via WhatsApp",
    successTitle: "Uw Evminov Europa-Pakket is Onderweg!",
    successBody:
      "Controleer uw inbox voor het maatadvies en startprotocol. Vragen over levering naar NL/BE? App ons op WhatsApp.",
    privacyNote: "Geen spam. AVG/GDPR-conform.",
  },
  uk: {
    badge: "Безкоштовний Гід для Європи • Ціни в EUR (€195–€250) • 0% Мита ЄС",
    heading: "Ще обираєте модель для Європи? Отримайте безкоштовно",
    headingHighlight: "Гід підбору (26 vs 30 см) + Чеклист доставки по ЄС за 1–2 тижні",
    subtitle:
      "Надішлемо порівняння розбірних моделей (€225–€250, кур'єр по ЄС) та цільної дошки (€195–€205, приватний перевізник), схему кріплення у цеглу/бетон або стійку €100 та 14-денний план старту.",
    perks: [
      "Чітке порівняння всіх 4 моделей у євро та умов 0% мита ЄС (код HS 9506.91)",
      "Інструкція монтажу на цеглу/бетон і підлогової стійки €100 для орендованих квартир у ЄС",
      "14-денний план вправ головою вгору + зразок іменного інвойсу в EUR",
    ],
    namePlaceholder: "Ваше ім’я",
    emailPlaceholder: "Email для безкоштовного гіду по Європі *",
    phonePlaceholder: "WhatsApp / Telegram / Телефон (необов’язково)",
    optLmn: "Додати деталі іменного інвойсу EUR та 0% мита ЄС",
    optNewYear: "Надіслати умови доставки у мою країну Європи (1–2 тижні)",
    ctaSubmit: "Отримати гід по Європі →",
    ctaSending: "Надсилаємо матеріали…",
    ctaWhatsApp: "Запитати у WhatsApp",
    successTitle: "Ваш європейський гід вже на пошті!",
    successBody:
      "Перевірте пошту — туди надіслано таблицю підбору й умови доставки по ЄС. За потреби напишіть у WhatsApp або Telegram (+380 98 900 92 93).",
    privacyNote: "Жодного спаму. Захист даних за GDPR.",
  },
  ru: {
    badge: "Бесплатный Гид для Европы • Цены в EUR (€195–€250) • 0% Пошлины ЕС",
    heading: "Ещё выбираете модель для Европы? Получите бесплатно",
    headingHighlight: "Гид подбора (26 vs 30 см) + Чеклист доставки по ЕС 1–2 недели",
    subtitle:
      "Отправим сравнение разборных моделей (€225–€250, курьер по ЕС) и цельной доски (€195–€205, частный перевозчик), схему монтажа в кирпич/бетон или стойку €100 и 14-дневный план старта.",
    perks: [
      "Понятное сравнение всех 4 моделей в евро и условий 0% пошлины ЕС (код HS 9506.91)",
      "Инструкция монтажа на кирпич/бетон и напольной стойки €100 для съёмных квартир в ЕС",
      "14-дневный план упражнений головой вверх + образец именного счёта в EUR",
    ],
    namePlaceholder: "Ваше имя",
    emailPlaceholder: "Email для бесплатного гида по Европе *",
    phonePlaceholder: "WhatsApp / Telegram / Телефон (необязательно)",
    optLmn: "Добавить детали именного инвойса EUR и 0% пошлины ЕС",
    optNewYear: "Отправить условия доставки в мою страну Европы (1–2 недели)",
    ctaSubmit: "Получить гид по Европе →",
    ctaSending: "Отправляем материалы…",
    ctaWhatsApp: "Спросить в WhatsApp",
    successTitle: "Ваш европейский гид уже на почте!",
    successBody:
      "Проверьте почту — мы отправили таблицу подбора и условия доставки по ЕС. Напишите в WhatsApp или Telegram (+380 98 900 92 93), если хотите уточнить детали.",
    privacyNote: "Без спама. Защита данных по GDPR.",
  },
};

export function YearEndLeadMagnetSection({ lang }: { lang: Locale }) {
  const c = IS_UKRAINE
    ? UA_LEAD_MAGNET_COPY[lang === "ru" ? "ru" : "uk"]
    : IS_EUROPE
    ? EU_LEAD_MAGNET_COPY[lang]
    : LEAD_MAGNET_COPY[lang];
  const minDirect = Math.min(...PRODUCTS.map((p) => p.directPriceUsd));
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [wantLmn, setWantLmn] = useState(true);
  const [wantNewYearVip, setWantNewYearVip] = useState(true);
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileResetKey, setTurnstileResetKey] = useState(0);
  const formStartedRef = useRef(false);
  const mountedAtRef = useRef<number>(0);

  useEffect(() => {
    mountedAtRef.current = Date.now();
  }, []);

  const trackFormStart = () => {
    if (formStartedRef.current) return;
    formStartedRef.current = true;
    sendGTMEvent("lead_form_start", {
      form_name: "vip_lead_magnet",
      locale: lang,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || busy) return;
    setBusy(true);
    const attr = getAttributionSummary();
    try {
      const res = await fetch("/api/submit-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "protocol_lead",
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          product: IS_UKRAINE ? "1-piece-solid-board" : "3-piece-travel-board",
          productName: IS_UKRAINE
            ? "UA Sizing Guide + Price Lock (1-Piece Solid & Folding)"
            : IS_EUROPE
            ? "EU Sizing Kit + Itemized EUR Invoice Guide"
            : "VIP Price Lock + LMN & 14-Day Sizing Kit",
          totalUsd: minDirect,
          notes: [
            IS_UKRAINE
              ? "Lead Source: Homepage UA Sizing Guide & Price Lock"
              : IS_EUROPE
              ? "Lead Source: Homepage EU Sizing & Duty Kit"
              : "Lead Source: Homepage Pre-Stripe VIP Lead Magnet",
            wantLmn
              ? IS_UKRAINE
                ? "Requested: Width (26/30 cm) & Angle Chart"
                : IS_EUROPE
                ? "Requested: EUR Commercial Invoice & 0% Duty Guide"
                : "Requested: Doctor LMN / HSA-FSA Kit"
              : "",
            wantNewYearVip
              ? IS_UKRAINE
                ? "Requested: 1-Piece vs Folding Consultation + Nova Poshta"
                : IS_EUROPE
                ? "Requested: Country EU Delivery & Flat-Pack Routing"
                : "Requested: New Year Local Express & Card Checkout VIP Alert"
              : "",
            phone.trim() ? `WhatsApp/Phone: ${phone.trim()}` : "",
            attr ? `Attribution: ${attr}` : "",
          ]
            .filter(Boolean)
            .join(" | "),
          lang,
          website: honeypot,
          dwellMs: mountedAtRef.current > 0 ? Date.now() - mountedAtRef.current : 1500,
          ...(turnstileToken ? { turnstileToken } : {}),
        }),
      });
      if (!res.ok) {
        sendGTMEvent("lead_form_error", {
          form_name: "vip_lead_magnet",
          status: res.status,
          locale: lang,
        });
      } else {
        trackLeadEvent({
          specificEvent: "vip_lead_magnet_submit",
          leadChannel: "vip_kit",
          leadTier: "high",
          value: minDirect,
          productSlug: "3-piece-travel-board",
          locale: lang,
          meta: {
            want_lmn: wantLmn,
            want_new_year_vip: wantNewYearVip,
            has_phone: Boolean(phone.trim()),
          },
        });
      }
      setSent(true);
    } catch {
      sendGTMEvent("lead_form_error", {
        form_name: "vip_lead_magnet",
        locale: lang,
      });
      setSent(true);
    } finally {
      setBusy(false);
      setTurnstileResetKey((prev) => prev + 1);
    }
  };

  return (
    <section
      id="vip-kit"
      aria-labelledby="vip-kit-heading"
      className="border-y border-emerald-200/80 bg-gradient-to-b from-emerald-50/50 via-white to-slate-50 py-12 md:py-16"
    >
      <div className="mx-auto max-w-7xl px-4">
        <div className="relative overflow-hidden rounded-[28px] border border-emerald-500/30 bg-gradient-to-br from-[#071529] via-[#0B1F3A] to-[#0D3840] p-5 text-white shadow-2xl sm:p-8 lg:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-emerald-500/20 blur-3xl"
          />

          <div className="relative z-10 grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-emerald-300">
                <Sparkles className="h-3.5 w-3.5 shrink-0" />
                <span>{c.badge}</span>
              </span>

              <h2
                id="vip-kit-heading"
                className="mt-3 font-display text-2xl font-black leading-tight tracking-tight text-white sm:text-3xl lg:text-4xl"
              >
                {c.heading}{" "}
                <span className="text-emerald-400">{c.headingHighlight}</span>
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                {c.subtitle}
              </p>

              <ul className="mt-5 space-y-2.5 text-xs text-slate-200 sm:text-sm">
                <li className="flex items-start gap-2.5">
                  <FileText className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{c.perks[0]}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                  <span>
                    {c.perks[1]} ({formatUSD(minDirect)}+)
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-sky-300" />
                  <span>{c.perks[2]}</span>
                </li>
              </ul>
            </div>

            <div className="rounded-3xl border border-white/15 bg-white p-5 text-slate-900 shadow-2xl sm:p-6 lg:col-span-5">
              {sent ? (
                <div className="py-4 text-center">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
                  <h3 className="mt-3 font-display text-lg font-black text-slate-950">
                    {c.successTitle}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    {c.successBody}
                  </p>
                  <div className="mt-4 grid grid-cols-2 gap-2">
                    <a
                      href={SITE_CONFIG.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-track-location="vip_kit_success"
                      className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl bg-[#16A34A] px-3 py-3 text-xs font-extrabold text-white shadow transition hover:bg-emerald-600"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" />
                      <span>WhatsApp</span>
                    </a>
                    <a
                      href={SITE_CONFIG.telegramHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-track-location="vip_kit_success_telegram"
                      className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl bg-[#229ED9] px-3 py-3 text-xs font-extrabold text-white shadow transition hover:bg-[#1b8cc2]"
                    >
                      <TelegramIcon className="h-4 w-4 shrink-0" />
                      <span>Telegram</span>
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="relative space-y-3">
                  <input
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    className="pointer-events-none absolute -left-[9999px] h-0 w-0 opacity-0"
                  />
                  <div>
                    <input
                      type="text"
                      value={name}
                      onFocus={trackFormStart}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={c.namePlaceholder}
                      aria-label={c.namePlaceholder}
                      className="min-h-[44px] w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-950 focus:border-teal-600 focus:outline-none"
                    />
                  </div>
                  <div>
                    <input
                      type="email"
                      required
                      value={email}
                      onFocus={trackFormStart}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={c.emailPlaceholder}
                      aria-label={c.emailPlaceholder}
                      className="min-h-[44px] w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-950 focus:border-teal-600 focus:outline-none"
                    />
                  </div>
                  <div>
                    <input
                      type="tel"
                      value={phone}
                      onFocus={trackFormStart}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={c.phonePlaceholder}
                      aria-label={c.phonePlaceholder}
                      className="min-h-[44px] w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-950 focus:border-teal-600 focus:outline-none"
                    />
                  </div>

                  <div className="space-y-2 rounded-xl bg-slate-50 p-3 text-xs text-slate-700">
                    <label className="flex cursor-pointer items-start gap-2">
                      <input
                        type="checkbox"
                        checked={wantLmn}
                        onChange={(e) => setWantLmn(e.target.checked)}
                        className="mt-0.5 h-4 w-4 shrink-0 accent-teal-700"
                      />
                      <span className="font-semibold">{c.optLmn}</span>
                    </label>
                    <label className="flex cursor-pointer items-start gap-2">
                      <input
                        type="checkbox"
                        checked={wantNewYearVip}
                        onChange={(e) => setWantNewYearVip(e.target.checked)}
                        className="mt-0.5 h-4 w-4 shrink-0 accent-teal-700"
                      />
                      <span className="font-semibold">{c.optNewYear}</span>
                    </label>
                  </div>

                  <TurnstileWidget
                    action="protocol_lead"
                    onToken={setTurnstileToken}
                    resetKey={turnstileResetKey}
                  />

                  <button
                    type="submit"
                    disabled={busy}
                    className="min-h-[48px] w-full cursor-pointer rounded-xl bg-teal-700 px-4 py-3 text-sm font-black text-white shadow-lg transition hover:bg-teal-800 disabled:opacity-60"
                  >
                    {busy ? c.ctaSending : c.ctaSubmit}
                  </button>

                  <div className="grid grid-cols-2 gap-2">
                    <a
                      href={SITE_CONFIG.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-track-location="vip_kit_card"
                      className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-emerald-300 bg-emerald-50 px-3 py-2.5 text-xs font-extrabold text-emerald-900 transition hover:bg-[#16A34A] hover:text-white"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" />
                      <span>WhatsApp</span>
                    </a>
                    <a
                      href={SITE_CONFIG.telegramHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-track-location="vip_kit_card_telegram"
                      className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-sky-300 bg-sky-50 px-3 py-2.5 text-xs font-extrabold text-sky-900 transition hover:bg-[#229ED9] hover:text-white"
                    >
                      <TelegramIcon className="h-4 w-4 shrink-0" />
                      <span>Telegram</span>
                    </a>
                  </div>

                  <p className="flex items-center justify-center gap-1.5 text-center text-[11px] text-slate-500">
                    <Lock className="h-3 w-3 shrink-0 text-emerald-600" />
                    <span>{c.privacyNote}</span>
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
