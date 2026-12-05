"use client";

import { useState } from "react";
import { Building2, Clock3, MapPin, ShieldCheck, Truck } from "lucide-react";
import { Locale } from "@/i18n/types";
import { type EuWave1Locale, SITE_REGION } from "@/lib/region-config";
import {
  type FullExperienceLocale,
  resolveVisualRegion,
  type VisualRegion,
} from "@/lib/regional-experience";
import { RegionalHubStatusPill } from "@/components/ui/RegionalHubStatusPill";

interface TrustPillar {
  title: string;
  detail: string;
}

interface HubLocaleCard {
  id: string;
  label: string;
  deliveryWindow: string;
  typicalHome: string;
  topModel: string;
}

interface RegionMirrorConfig {
  badge: string;
  heading: string;
  subtitle: string;
  selectorTitle: string;
  deliveryLabel: string;
  homeLabel: string;
  popularLabel: string;
  pillars: [TrustPillar, TrustPillar, TrustPillar, TrustPillar];
  hubs: HubLocaleCard[];
}

const EU_LOCALIZED_HEADERS: Partial<
  Record<
    FullExperienceLocale,
    { badge: string; heading: string; subtitle: string; selectorTitle: string; deliveryLabel: string; homeLabel: string; popularLabel: string }
  >
> = {
  de: {
    badge: "EUROPA DIREKT • 0 % EU-ZOLL",
    heading: "Für europäische Wohnungen & 0 % EU-Zoll gebaut",
    subtitle: "Direktversand in alle 27 EU-Länder & die Schweiz in 1–2 Wochen zu transparenten EUR-Preisen.",
    selectorTitle: "Aktive Lieferkorridore in Europa:",
    deliveryLabel: "Lieferzeit",
    homeLabel: "Typische Wand",
    popularLabel: "Beliebtes Modell",
  },
  pl: {
    badge: "EUROPA DIRECT • 0% CŁA UE",
    heading: "Dopasowana do europejskich mieszkań • 0% cła UE",
    subtitle: "Bezpośrednia wysyłka do 27 krajów UE i Polski w 1–2 tygodnie w przejrzystych cenach EUR.",
    selectorTitle: "Główne kierunki dostaw w UE:",
    deliveryLabel: "Dostawa",
    homeLabel: "Typowy montaż",
    popularLabel: "Najczęstszy wybór",
  },
  nl: {
    badge: "EUROPA DIRECT • 0% EU-RECHT",
    heading: "Gemaakt voor Europese Woningen & 0% EU-Recht",
    subtitle: "Directe verzending naar alle 27 EU-landen in 1–2 weken met transparante EUR-prijzen.",
    selectorTitle: "Actieve Europese bezorgroutes:",
    deliveryLabel: "Levertijd",
    homeLabel: "Typische muur",
    popularLabel: "Meest gekozen",
  },
  fr: {
    badge: "EUROPE DIRECT • 0 % DOUANE UE",
    heading: "Pensée pour les intérieurs européens • 0 % douane UE",
    subtitle: "Expédition directe dans les 27 pays de l'UE et au Royaume-Uni en 1–2 semaines en EUR.",
    selectorTitle: "Corridors de livraison européens :",
    deliveryLabel: "Expédition",
    homeLabel: "Installation",
    popularLabel: "Modèle favori",
  },
  es: {
    badge: "EUROPA DIRECTA • 0% ARANCEL UE",
    heading: "Adaptada a Hogares Europeos con 0% Arancel UE",
    subtitle: "Envío directo a los 27 países de la UE y Reino Unido en 1–2 semanas con factura EUR.",
    selectorTitle: "Corredores activos en Europa:",
    deliveryLabel: "Entrega",
    homeLabel: "Pared habitual",
    popularLabel: "Más elegido",
  },
  uk: {
    badge: "ЄВРОПА DIRECT • 0% МИТА ЄС",
    heading: "Створено для європейських домівок • 0% мита ЄС",
    subtitle: "Пряма доставка по 27 країнах ЄС та Великій Британії за 1–2 тижні з прозорими цінами в EUR.",
    selectorTitle: "Головні напрямки доставки в ЄС:",
    deliveryLabel: "Доставка",
    homeLabel: "Типова стіна",
    popularLabel: "Популярний вибір",
  },
  ru: {
    badge: "ЕВРОПА DIRECT • 0% ПОШЛИНЫ ЕС",
    heading: "Адаптировано для европейских квартир • 0% пошлины ЕС",
    subtitle: "Прямая доставка по 27 странам ЕС и Великобритании за 1–2 недели с прозрачными ценами в EUR.",
    selectorTitle: "Ключевые направления доставки в ЕС:",
    deliveryLabel: "Доставка",
    homeLabel: "Типичная стена",
    popularLabel: "Популярная модель",
  },
  it: {
    badge: "EUROPA DIRETTA • 0% DAZI UE",
    heading: "Progettata per Case Europee • 0% Dazi UE",
    subtitle: "Spedizione diretta in tutti i 27 paesi UE in 1–2 settimane con prezzi trasparenti in EUR.",
    selectorTitle: "Rotte di consegna attive in Europa:",
    deliveryLabel: "Consegna",
    homeLabel: "Parete tipica",
    popularLabel: "Più scelta",
  },
  cs: {
    badge: "EVROPA PŘÍMO • 0% CLO EU",
    heading: "Navrženo pro evropské byty • 0 % clo EU",
    subtitle: "Přímé dodání do 27 zemí EU za 1–2 týdny za transparentní ceny v EUR.",
    selectorTitle: "Aktivní doručovací koridory v EU:",
    deliveryLabel: "Doručení",
    homeLabel: "Typická zeď",
    popularLabel: "Nejčastější volba",
  },
  sk: {
    badge: "EURÓPA PRIAMO • 0% CLO EÚ",
    heading: "Prispôsobené pre európske byty • 0 % clo EÚ",
    subtitle: "Priame doručenie do 27 krajín EÚ za 1–2 týždne v prehľadných cenách EUR.",
    selectorTitle: "Aktívne doručovacie trasy v EÚ:",
    deliveryLabel: "Doručenie",
    homeLabel: "Typická stena",
    popularLabel: "Najobľúbenejšie",
  },
  ro: {
    badge: "EUROPA DIRECT • 0% TAXE VAMALE UE",
    heading: "Creat pentru locuințe europene • 0% taxe UE",
    subtitle: "Livrare directă în toate cele 27 de țări UE în 1–2 săptămâni, cu prețuri clare în EUR.",
    selectorTitle: "Coridoare active de livrare în UE:",
    deliveryLabel: "Livrare",
    homeLabel: "Perete tipic",
    popularLabel: "Cel mai ales model",
  },
  pt: {
    badge: "EUROPA DIRETA • 0% DIREITOS UE",
    heading: "Pensada para Casas Europeias • 0% Direitos UE",
    subtitle: "Envio direto para todos os 27 países da UE em 1–2 semanas com preços claros em EUR.",
    selectorTitle: "Rotas ativas de entrega na Europa:",
    deliveryLabel: "Entrega",
    homeLabel: "Parede típica",
    popularLabel: "Mais escolhido",
  },
  sv: {
    badge: "EUROPA DIREKT • 0 % EU-TULL",
    heading: "Anpassad för Europeiska Hem • 0 % EU-tull",
    subtitle: "Direktleverans till alla 27 EU-länder på 1–2 veckor med tydliga EUR-priser.",
    selectorTitle: "Aktiva leveransrutter i Europa:",
    deliveryLabel: "Leverans",
    homeLabel: "Typisk vägg",
    popularLabel: "Mest vald",
  },
  hu: {
    badge: "EURÓPA KÖZVETLEN • 0% EU-VÁM",
    heading: "Európai otthonokra tervezve • 0% EU-vám",
    subtitle: "Közvetlen kiszállítás mind a 27 EU-országba 1–2 hét alatt, átlátható EUR-árakkal.",
    selectorTitle: "Aktív európai szállítási útvonalak:",
    deliveryLabel: "Szállítás",
    homeLabel: "Tipikus fal",
    popularLabel: "Legnépszerűbb",
  },
};

function getMirrorConfig(region: VisualRegion, lang: FullExperienceLocale): RegionMirrorConfig {
  if (region === "CA") {
    if (lang === "uk") {
      return {
        badge: "КАНАДА DIRECT • CAD",
        heading: "Створено для канадських кондо, будинків і зимового ритму",
        subtitle: "Прозорі ціни в CAD, варіант монтажу без свердління для кондо та підтримка EN / FR по всіх 13 провінціях.",
        selectorTitle: "Популярні регіони замовлень у Канаді:",
        deliveryLabel: "Доставка",
        homeLabel: "Типове рішення",
        popularLabel: "Обирають найчастіше",
        pillars: [
          { title: "Чесні ціни в CAD", detail: "Від $620 до $835 CAD без прихованих митних сюрпризів; $0 передоплати на сайті." },
          { title: "Без свердління для кондо", detail: "4-секційна підлогова стійка не потребує дірок у стіні чи дозволу кондо-борду." },
          { title: "Підтримка EN / FR та UK", detail: "Гайди англійською, французькою й українською + жива консультація перед відправкою." },
          { title: "Усі 13 провінцій і територій", detail: "Доставка з трекінгом у Торонто, Монреаль, Ванкувер, Калгарі та по всій Канаді." },
        ],
        hubs: [
          { id: "on", label: "Онтаріо (Торонто / Оттава)", deliveryWindow: "7–14 днів із трекінгом", typicalHome: "Кондо + 4-секційна стійка", topModel: "Розбірна з 3-х частин 26 см" },
          { id: "bc", label: "BC (Ванкувер / Вікторія)", deliveryWindow: "8–14 днів із трекінгом", typicalHome: "Апартаменти або брус 16\"", topModel: "3-х частинна + набір сумок" },
          { id: "qc", label: "Квебек (Монреаль)", deliveryWindow: "7–14 днів із трекінгом", typicalHome: "Апартаменти без свердління", topModel: "Розбірна 3-х частинна 26 см (FR)" },
          { id: "ab", label: "Альберта (Калгарі / Едмонтон)", deliveryWindow: "9–15 днів із трекінгом", typicalHome: "Бейсмент-спортзал (брус 16\")", topModel: "Посилена широка 30 см" },
        ],
      };
    }
    if (lang === "ru") {
      return {
        badge: "КАНАДА DIRECT • CAD",
        heading: "Адаптировано для канадских кондо и частных домов",
        subtitle: "Прозрачные цены в CAD ($620–$835 CAD), стойка без сверления для кондо и доставка во все 13 провинций.",
        selectorTitle: "Ключевые провинции доставки в Канаде:",
        deliveryLabel: "Доставка",
        homeLabel: "Типовая установка",
        popularLabel: "Хит выбора",
        pillars: [
          { title: "Прозрачные цены в CAD", detail: "Без скрытых конвертаций; $0 предоплаты на сайте до подтверждения заказа." },
          { title: "Кондо без сверления", detail: "Напольная стойка из 4 частей не требует отверстий и согласования с кондо-бордом." },
          { title: "Двуязычная помощь EN / FR", detail: "Инструкции на английском, французском и русском языках." },
          { title: "Все 13 провинций Канады", detail: "Отслеживаемая доставка в Торонто, Монреаль, Ванкувер и Калгари." },
        ],
        hubs: [
          { id: "on", label: "Онтарио (Торонто / Оттава)", deliveryWindow: "7–14 дней", typicalHome: "Кондо + стойка без сверления", topModel: "3-секционная 26 см" },
          { id: "bc", label: "BC (Ванкувер)", deliveryWindow: "8–14 дней", typicalHome: "Компактная спальня или брус 16\"", topModel: "3-секционная + чехлы" },
          { id: "qc", label: "Квебек (Монреаль)", deliveryWindow: "7–14 дней", typicalHome: "Апартаменты без сверления", topModel: "3-секционная 26 см (FR)" },
          { id: "ab", label: "Альберта (Калгари)", deliveryWindow: "9–15 дней", typicalHome: "Бейсмент-зал (брус 16\")", topModel: "Усиленная широкая 30 см" },
        ],
      };
    }
    const isFr = lang === "fr";
    return {
      badge: isFr ? "SOUTIEN CANADIEN • EN / FR" : "CANADA DIRECT • CAD",
      heading: isFr
        ? "Conçu pour les Condos et Maisons du Canada"
        : "Built for Canadian Condos, Basements & Winters",
      subtitle: isFr
        ? "Prix clairs en dollars canadiens (CAD), option sans perçage pour condos et livraison dans les 13 provinces."
        : "Transparent CAD pricing, zero-drill condo options, and live support across all 13 provinces.",
      selectorTitle: isFr ? "Où pratiquent nos clients canadiens :" : "Popular Canadian Practice Hubs:",
      deliveryLabel: isFr ? "Livraison" : "Delivery",
      homeLabel: isFr ? "Installation typique" : "Typical Setup",
      popularLabel: isFr ? "Modèle favori" : "Most Chosen",
      pillars: [
        {
          title: isFr ? "Prix transparents en CAD" : "All-In CAD Pricing",
          detail: isFr
            ? "Payez en CAD sans frais de conversion surprises. 0 $ à payer en ligne avant confirmation."
            : "Clear CAD pricing ($620–$835 CAD) with $0 paid online until order confirmation.",
        },
        {
          title: isFr ? "Idéal pour Condos" : "Condo-Friendly Zero-Drill",
          detail: isFr
            ? "Support autoportant 4 pièces sans aucun trou dans le mur ni autorisation requise."
            : "4-Piece Ladder Stand installs with zero holes — no condo-board permission needed.",
        },
        {
          title: isFr ? "Soutien Bilingue EN / FR" : "Bilingual EN / FR Guidance",
          detail: isFr
            ? "Guides complets et assistance téléphonique en français et en anglais."
            : "Full English & French onboarding guides plus direct team support across Eastern & Pacific zones.",
        },
        {
          title: isFr ? "13 Provinces & Territoires" : "All 13 Provinces Served",
          detail: isFr
            ? "Livraison suivie à Toronto, Montréal, Vancouver, Calgary, Ottawa et partout au Canada."
            : "Tracked delivery to Ontario, BC, Quebec, Alberta, and every Canadian postal code.",
        },
      ],
      hubs: [
        { id: "on", label: "Ontario (Toronto / Ottawa)", deliveryWindow: "7–14 days tracked", typicalHome: "High-rise condo den + 4-Piece Stand", topModel: "3-Piece Folding 26 cm + Stand" },
        { id: "bc", label: "BC (Vancouver / Victoria)", deliveryWindow: "8–14 days tracked", typicalHome: "Compact suite or 16\" stud home office", topModel: "3-Piece Folding 26 cm + Carry Bag Set" },
        { id: "qc", label: "Québec (Montréal / Québec)", deliveryWindow: "7–14 days tracked", typicalHome: "Appartement / Plex • Support sans perçage", topModel: "Planche Pliable 3-Pièces 26 cm (FR)" },
        { id: "ab", label: "Alberta (Calgary / Edmonton)", deliveryWindow: "9–15 days tracked", typicalHome: "Finished basement home gym (16\" studs)", topModel: "3-Piece Reinforced 30 cm Wide" },
      ],
    };
  }

  if (region === "IL" || lang === "he") {
    return {
      badge: "שירות לישראל (IL) • עברית RTL",
      heading: "מותאם לבתים וקירות בטון בישראל",
      subtitle:
        "משלוח אווירי מהיר (TLV Air Courier), התאמה מלאה לקירות בטון/בלוקים או מעמד ללא קידוח, ותשלום מסודר רק לאחר אישור הזמנה.",
      selectorTitle: "מוקדי לקוחות מרכזיים בישראל:",
      deliveryLabel: "זמן הגעה",
      homeLabel: "התקנה נפוצה",
      popularLabel: "דגם מוביל",
      pillars: [
        { title: "התאמה לקירות בטון ובלוקים", detail: "התקנה יציבה עם שני עוגנים סטנדרטיים בכל קיר ישראלי (או מעמד עץ ללא קידוח)." },
        { title: "משלוח אווירי לישראל (10–16 ימים)", detail: "אריזה מוגנת של חלקי 85 ס\"מ ישירות עד הבית בתל אביב, ירושלים, חיפה והמרכז." },
        { title: "0 תשלום מקדמה באתר", detail: "משאירים הזמנה ומקבלים אישור ופרטי תשלום ישירים לפני משלוח." },
        { title: "סיווג Wellness בתקן 9506.91", detail: "ציוד עץ אורן קרפטי מקורי לחיזוק ומתיחה יומית בבית, כולל לולאת גליסון." },
      ],
      hubs: [
        { id: "tlv", label: "תל אביב והמרכז", deliveryWindow: "10–15 ימים עם שליח", typicalHome: "דירה שכורה עם מעמד ללא קידוח", topModel: "לוח 3 חלקים מתקפל 26 ס\"מ" },
        { id: "jlm", label: "ירושלים והסביבה", deliveryWindow: "11–16 ימים עד הבית", typicalHome: "קיר בטון / אבן עם מתלה קיר", topModel: "לוח 3 חלקים 26 ס\"מ + גליסון" },
        { id: "hfa", label: "חיפה והצפון", deliveryWindow: "11–16 ימים עם מעקב", typicalHome: "חדר עבודה או סלון משפחתי", topModel: "לוח 3 חלקים מחוזק 30 ס\"מ" },
      ],
    };
  }

  if (region === "EU") {
    const hdr = EU_LOCALIZED_HEADERS[lang];
    const pillars: [TrustPillar, TrustPillar, TrustPillar, TrustPillar] =
      lang === "uk"
        ? [
            { title: "0% Мита ЄС (HS 9506.91)", detail: "Без прихованих доплат на доставці в ЄС27 та Великій Британії (€0)." },
            { title: "Для цегли та бетону", detail: "Два стандартні дюбелі витримують 150 кг — або підлогова стійка без свердління." },
            { title: "Інвойс EUR • 0 € на сайті", detail: "Прямі реквізити оплати в EUR надсилаються лише після підтвердження замовлення." },
            { title: "1–2 тижні до дверей", detail: "Компактні пакунки по 85 см через Nova Post EU, DHL і DPD." },
          ]
        : lang === "ru"
        ? [
            { title: "0% Пошлины ЕС (HS 9506.91)", detail: "Прозрачная доставка по ЕС27 и Великобритании без доплат (€0)." },
            { title: "Под бетон и кирпич", detail: "Два стандартных анкера держат до 150 кг — или стойка без сверления." },
            { title: "Счёт в EUR • 0 € предоплаты", detail: "Прямые реквизиты отправляются только после подтверждения заказа." },
            { title: "1–2 недели до двери", detail: "Доставка Nova Post EU, DHL и DPD в компактных коробках 85 см." },
          ]
        : lang === "de"
        ? [
            { title: "0 % EU-Zoll (HS 9506.91)", detail: "Keine versteckten Versandzuschläge in der gesamten EU27 & UK (€0)." },
            { title: "Für Beton & Ziegel", detail: "Zwei Standarddübel tragen 150 kg – alternativ mit Standgestell ohne Bohren." },
            { title: "EUR-Rechnung • 0 € heute", detail: "Direkte Zahlungsdaten erhalten Sie erst nach Bestätigung Ihrer Bestellung." },
            { title: "1–2 Wochen bis zur Haustür", detail: "Kompakte 85-cm-Pakete per DHL, DPD oder Nova Post EU." },
          ]
        : lang === "pl"
        ? [
            { title: "0% Cła UE (HS 9506.91)", detail: "Wysyłka w całej UE i do Polski z €0 ukrytych dopłat." },
            { title: "Do cegły i betonu", detail: "Dwa standardowe kołki wytrzymują do 150 kg — albo stojak bez wiercenia." },
            { title: "Faktura EUR • 0 € z góry", detail: "Dane do płatności otrzymasz dopiero po potwierdzeniu zamówienia." },
            { title: "1–2 tygodnie pod drzwi", detail: "Kompaktowe paczki 85 cm przez Nova Post EU, DHL i DPD." },
          ]
        : lang === "nl"
        ? [
            { title: "0% EU-recht (HS 9506.91)", detail: "Geen extra verzendtoeslagen binnen EU27 & UK (€0)." },
            { title: "Beton- & Baksteen klaar", detail: "Twee standaard pluggen dragen 150 kg — of kies de vrijstaande standaard." },
            { title: "EUR-factuur • €0 vooraf", detail: "Betaalgegevens volgen pas na officiële orderbevestiging." },
            { title: "1–2 weken aan huis", detail: "Compacte 85 cm pakketten via DHL, DPD en Nova Post EU." },
          ]
        : [
            { title: "0% EU Duty (HS 9506.91)", detail: "Shipped with €0 extra shipping surcharge across EU27 + UK." },
            { title: "Concrete & Brick Ready", detail: "Two standard masonry anchors support up to 150 kg — or use the Zero-Drill Stand." },
            { title: "EUR Invoice & Direct Details", detail: "€0 paid upfront online; receive confirmed EUR payment details after verification." },
            { title: "1–2 Weeks Door-to-Door", detail: "Nova Post EU, DHL, and DPD tracked courier routes in 85 cm compact parcels." },
          ];

    return {
      badge: hdr?.badge ?? "EUROPE DIRECT • 0% EU DUTY",
      heading: hdr?.heading ?? "Tailored for European Masonry Homes & 0% EU Duty",
      subtitle: hdr?.subtitle ?? "Direct factory dispatch across all 27 EU countries & the UK in 1–2 weeks with transparent EUR pricing.",
      selectorTitle: hdr?.selectorTitle ?? "Active European Delivery Corridors:",
      deliveryLabel: hdr?.deliveryLabel ?? "Dispatch",
      homeLabel: hdr?.homeLabel ?? "Typical Wall",
      popularLabel: hdr?.popularLabel ?? "Top Choice",
      pillars,
      hubs: [
        { id: "de", label: "Deutschland / AT / CH", deliveryWindow: "7–12 Werktage (DHL/DPD)", typicalHome: "Altbau / Betonwand oder Standgestell", topModel: "3-teilig Faltbar 26 cm" },
        { id: "pl", label: "Polska (Warszawa / Kraków)", deliveryWindow: "5–10 dni roboczych", typicalHome: "Mieszkanie w bloku / dom (ciche mocowanie)", topModel: "3-częściowa 26 cm + Torba" },
        { id: "nl", label: "Nederland / België / FR", deliveryWindow: "7–14 dagen (DPD/DHL)", typicalHome: "Compacte woonkamer (Walnoot / Stand)", topModel: "3-Delig Opvouwbaar 26 cm" },
        { id: "uk-eu", label: "UK & Ireland", deliveryWindow: "10–14 days tracked", typicalHome: "Brick / stud flat + Travel Set", topModel: "3-Piece Folding 26 cm" },
      ],
    };
  }

  if (region === "UA") {
    const isRu = lang === "ru";
    return {
      badge: isRu ? "КИЕВСКАЯ ШКОЛА С 1996 ГОДА" : "КИЇВСЬКА ШКОЛА З 1996 РОКУ",
      heading: isRu
        ? "Оригинальный Профилактор из карпатской сосны напрямую от Центра"
        : "Оригінальний Профілактор із карпатської сосни напряму від Центру",
      subtitle: isRu
        ? "Собственное производство в Украине, доставка Новой Почтой за 3–5 дней и реальная поддержка методистов."
        : "Офіційне виробництво в Україні, доставка Новою Поштою за 3–5 робочих днів та жива підтримка методистів.",
      selectorTitle: isRu ? "Города доставки по Украине:" : "Популярні міста доставки в Україні:",
      deliveryLabel: isRu ? "Срок доставки" : "Доставка",
      homeLabel: isRu ? "Где ставят дома" : "Де встановлюють",
      popularLabel: isRu ? "Хит выбора" : "Найчастіше обирають",
      pillars: [
        {
          title: isRu ? "30 лет опыта в Киеве" : "30 років досвіду у Києві",
          detail: isRu
            ? "Патент 1996 года, оригинальная сосна без токсичных плит и петля Глиссона в подарок."
            : "Патент 1996 року, карпатська сосна вищого ґатунку та петля Гліссона в подарунок.",
        },
        {
          title: isRu ? "Доставка за 3–5 дней" : "Доставка за 3–5 робочих днів",
          detail: isRu
            ? "Быстрая отправка Новой Почтой по всей Украине или самовывоз в Киеве и Одессе."
            : "Швидка відправка Новою Поштою по всій Україні або самовивіз у Києві й Одесі.",
        },
        {
          title: isRu ? "Оплата без риска" : "Прозора оплата після підтвердження",
          detail: isRu
            ? "Наложенный платёж при получении или официальная оплата на счёт ФОП после звонка менеджера."
            : "Післяплата при отриманні або офіційні прямі реквізити ФОП після дзвінка менеджера.",
        },
        {
          title: isRu ? "Цельная и складная (3 ч.)" : "Цілісна і розбірна (3 ч.)",
          detail: isRu
            ? "Цельная доска 220–245 см для дома или компактная 3-секционная для переездов."
            : "Класична цілісна дошка 220–245 см для дому або компактна 3-секційна в багажник.",
        },
      ],
      hubs: [
        { id: "kyiv", label: "Київ і область", deliveryWindow: isRu ? "1–3 дня / Самовывоз" : "1–3 дні / Самовивіз", typicalHome: isRu ? "Спальня или кабинет (кирпич/газоблок)" : "Спальня або студія (гак або стійка)", topModel: isRu ? "Классическая цельная 26 см" : "Класична цілісна 26 см" },
        { id: "lviv", label: "Львів та Захід", deliveryWindow: isRu ? "3–4 рабочих дня" : "3–4 робочі дні НП", typicalHome: isRu ? "Семейная гостиная (тёмный орех)" : "Сімейна вітальня (темний горіх)", topModel: isRu ? "3-секционная разборная 26 см" : "3-секційна розбірна 26 см" },
        { id: "odesa", label: "Одеса і Південь", deliveryWindow: isRu ? "2–4 дня / Филиал" : "2–4 дні / Філія Центру", typicalHome: isRu ? "Светлая сосна у окна или лоджии" : "Світла сосна біля вікна чи лоджії", topModel: isRu ? "Классическая усиленная 30 см" : "Класична посилена 30 см" },
        { id: "dnipro", label: "Дніпро / Харків / Полтава", deliveryWindow: isRu ? "3–5 рабочих дней" : "3–5 робочих днів НП", typicalHome: isRu ? "Квартира без сверления (стойка)" : "Квартира без свердління (стійка)", topModel: isRu ? "3-секционная + Стойка" : "3-секційна + Підлогова стійка" },
      ],
    };
  }

  // Default: US (`evminovusa.com`) localized across US active languages (en, es, fr, uk, ru)
  if (lang === "uk") {
    return {
      badge: "ХАБ GLENDALE, CA • ДЛЯ ДОМІВ США",
      heading: "Локальний хаб у Glendale, Каліфорнія та кріплення під брус 16\"",
      subtitle: "Підтримка за адресою 4525 San Fernando Rd, Unit H, Glendale, CA 91204 • +1 (747) 306-0140 • $0 передоплати на сайті.",
      selectorTitle: "Ключові напрямки доставки по США:",
      deliveryLabel: "Доставка",
      homeLabel: "Типовий дім у США",
      popularLabel: "Обирають найчастіше",
      pillars: [
        { title: 'Брус 16" або без свердління', detail: 'У комплекті кронштейн під стандарт США 16"/24" або підлогова стійка для орендованих квартир.' },
        { title: "Живий хаб у Glendale, CA", detail: "4525 San Fernando Rd, Unit H, Glendale, CA 91204 • +1 (747) 306-0140." },
        { title: "Економія HSA / FSA (~25–35%)", detail: "Доступна компенсація за наявності Letter of Medical Necessity (LMN) від лікаря та погодження плану." },
        { title: "$0 сьогодні • Прямі реквізити", detail: "Спершу підтверджуємо габарити, і лише потім надсилаємо прямі реквізити на оплату." },
      ],
      hubs: [
        { id: "ca", label: "Каліфорнія (LA / SF / SD)", deliveryWindow: "2–5 днів Express • ~2 тиж. Direct", typicalHome: 'Спальня на брус 16" або куток відновлення', topModel: "3-х частинна 26 см + Стійка" },
        { id: "tx", label: "Техас (Austin / Dallas / Houston)", deliveryWindow: "4–7 днів Express • ~2 тиж. Direct", typicalHome: "Домашній зал (темний горіх)", topModel: "3-х частинна посилена 30 см" },
        { id: "ny", label: "NY / NJ / Східне узбережжя", deliveryWindow: "5–8 днів Express • ~2 тиж. Direct", typicalHome: "Оренда без свердління (стійка)", topModel: "3-х частинна 26 см + Стійка" },
        { id: "fl", label: "Флорида / Midwest / PNW", deliveryWindow: "5–8 днів Express • ~2 тиж. Direct", typicalHome: "Світла кімната або кабінет", topModel: "3-х частинна 26 см (Світла сосна)" },
      ],
    };
  }
  if (lang === "ru") {
    return {
      badge: "ХАБ GLENDALE, CA • ДЛЯ ДОМОВ США",
      heading: "Локальный хаб в Glendale, Калифорния и крепление под брус 16\"",
      subtitle: "Поддержка с 4525 San Fernando Rd, Unit H, Glendale, CA 91204 • +1 (747) 306-0140 • $0 предоплаты на сайте.",
      selectorTitle: "Ключевые направления доставки по США:",
      deliveryLabel: "Доставка",
      homeLabel: "Типичный дом в США",
      popularLabel: "Хит выбора",
      pillars: [
        { title: 'Брус 16" или без сверления', detail: 'В комплекте кронштейн под стойки 16"/24" США либо напольная стойка для съёмного жилья.' },
        { title: "Реальный хаб в Glendale, CA", detail: "4525 San Fernando Rd, Unit H, Glendale, CA 91204 • +1 (747) 306-0140." },
        { title: "Экономия HSA / FSA (~25–35%)", detail: "Компенсация возможна при наличии Letter of Medical Necessity (LMN) от врача и одобрения плана." },
        { title: "$0 сегодня • Прямые реквизиты", detail: "Сначала подтверждаем размеры, затем отправляем прямые реквизиты оплаты." },
      ],
      hubs: [
        { id: "ca", label: "Калифорния (LA / SF / SD)", deliveryWindow: "2–5 дн. Express • ~2 нед. Direct", typicalHome: 'Спальня на брус 16" или зона отдыха', topModel: "3-секционная 26 см + Стойка" },
        { id: "tx", label: "Техас (Austin / Dallas / Houston)", deliveryWindow: "4–7 дн. Express • ~2 нед. Direct", typicalHome: "Домашний зал (тёмный орех)", topModel: "3-секционная усиленная 30 см" },
        { id: "ny", label: "NY / NJ / Восточное побережье", deliveryWindow: "5–8 дн. Express • ~2 нед. Direct", typicalHome: "Аренда без сверления (стойка)", topModel: "3-секционная 26 см + Стойка" },
        { id: "fl", label: "Флорида / Midwest / PNW", deliveryWindow: "5–8 дн. Express • ~2 нед. Direct", typicalHome: "Светлая гостиная или офис", topModel: "3-секционная 26 см (Светлая сосна)" },
      ],
    };
  }
  if (lang === "fr") {
    return {
      badge: "CENTRE GLENDALE, CA • ÉTATS-UNIS",
      heading: "Expédition depuis Glendale, CA & Fixation US 16\"",
      subtitle: "4525 San Fernando Rd, Unit H, Glendale, CA 91204 • +1 (747) 306-0140 • 0 $ à payer aujourd'hui.",
      selectorTitle: "Principaux couloirs de livraison US :",
      deliveryLabel: "Livraison",
      homeLabel: "Installation US",
      popularLabel: "Modèle choisi",
      pillars: [
        { title: 'Montants 16" ou Sans Perçage', detail: 'Fixation incluse pour montants bois US 16"/24" ou support sans perçage pour appartements.' },
        { title: "Base à Glendale, CA", detail: "4525 San Fernando Rd, Unit H, Glendale, CA 91204 • +1 (747) 306-0140." },
        { title: "HSA / FSA (~25–35 % d'économie)", detail: "Remboursement soumis à une Letter of Medical Necessity (LMN) et à l'approbation du régime." },
        { title: "0 $ aujourd'hui • Paiement direct", detail: "Coordonnées directes envoyées uniquement après confirmation de la commande." },
      ],
      hubs: [
        { id: "ca", label: "Californie (LA / SF / SD)", deliveryWindow: "2–5 j Express • ~2 sem. Direct", typicalHome: 'Chambre sur montant 16" ou coin wellness', topModel: "3-Pièces 26 cm + Support" },
        { id: "tx", label: "Texas (Austin / Dallas / Houston)", deliveryWindow: "4–7 j Express • ~2 sem. Direct", typicalHome: "Home gym (Noyer foncé)", topModel: "3-Pièces Renforcée 30 cm" },
        { id: "ny", label: "NY / NJ / Côte Est", deliveryWindow: "5–8 j Express • ~2 sem. Direct", typicalHome: "Location sans perçage", topModel: "3-Pièces 26 cm + Support" },
        { id: "fl", label: "Floride / Midwest", deliveryWindow: "5–8 j Express • ~2 sem. Direct", typicalHome: "Bureau à domicile", topModel: "3-Pièces 26 cm (Pin naturel)" },
      ],
    };
  }
  const isEs = lang === "es";
  return {
    badge: isEs ? "CENTRO GLENDALE, CA • EE. UU." : "GLENDALE, CA HUB • BUILT FOR US HOMES",
    heading: isEs
      ? "Respaldo Real en EE. UU., Viga de 16\" y Soporte Directo"
      : "Why US Owners Trust Our Glendale, CA Fulfillment & Stud-Ready Design",
    subtitle: isEs
      ? "Atención desde 4525 San Fernando Rd, Glendale, CA, instalación para vigas estándar de 16\" y $0 pago inicial en línea."
      : "Supported locally from 4525 San Fernando Rd, Unit H, Glendale, CA 91204 — engineered for 16\" drywall studs and $0 paid online today.",
    selectorTitle: isEs ? "Ciudades de envío rápido en EE. UU.:" : "Top US Practice States & Transit Windows:",
    deliveryLabel: isEs ? "Entrega" : "Transit",
    homeLabel: isEs ? "Hogar típico" : "Typical US Home",
    popularLabel: isEs ? "Favorito" : "Most Ordered",
    pillars: [
      {
        title: isEs ? 'Viga de 16" o Sin Taladro' : '16" Stud & Zero-Drill Ready',
        detail: isEs
          ? 'Incluye soporte para vigas estándar de EE. UU. (16"/24") o añada la base autoportante para alquiler.'
          : "Includes US 16\"/24\" drywall stud bracket — or add the freestanding 4-Piece Stand for apartments.",
      },
      {
        title: isEs ? "Centro en Glendale, CA" : "Glendale, CA Hub Support",
        detail: "4525 San Fernando Rd, Unit H, Glendale, CA 91204 • +1 (747) 306-0140.",
      },
      {
        title: isEs ? "HSA / FSA (~25–35% de ahorro)" : "HSA / FSA (~25–35% Tax Savings)",
        detail: isEs
          ? "Elegible con Letter of Medical Necessity (LMN) de su médico y aprobación de su plan."
          : "Eligible for reimbursement with a Letter of Medical Necessity (LMN) from your healthcare provider and plan approval.",
      },
      {
        title: isEs ? "$0 Hoy • Pago Directo" : "$0 Due Today • Direct Payment",
        detail: isEs
          ? "Confirme su configuración primero; los datos de pago se envían tras confirmar el pedido."
          : "Confirm sizing first; direct payment details are sent only after order confirmation.",
      },
    ],
    hubs: [
      { id: "ca", label: "California (LA / SF / SD)", deliveryWindow: "2–5 days Express • ~2w Direct", typicalHome: '16" stud bedroom or garage wellness corner', topModel: "3-Piece Folding 26 cm + Stand" },
      { id: "tx", label: "Texas (Austin / Dallas / Houston)", deliveryWindow: "4–7 days Express • ~2w Direct", typicalHome: "Home gym wall mount (Dark Walnut)", topModel: "3-Piece Reinforced Wide 30 cm" },
      { id: "ny", label: "NY / NJ / East Coast", deliveryWindow: "5–8 days Express • ~2w Direct", typicalHome: "Rental apartment Zero-Drill Ladder Stand", topModel: "3-Piece Folding 26 cm + Ladder Stand" },
      { id: "fl", label: "Florida / Midwest / PNW", deliveryWindow: "5–8 days Express • ~2w Direct", typicalHome: "Airy sunlit spare room or WFH office", topModel: "3-Piece Folding 26 cm (Natural Pine)" },
    ],
  };
}

export function LocalTrustMirrorSection({
  lang,
  wave1Locale,
}: {
  lang: Locale;
  wave1Locale?: EuWave1Locale;
}) {
  const displayLang: FullExperienceLocale = wave1Locale ?? lang;
  const visualRegion = resolveVisualRegion(SITE_REGION, displayLang);
  const cfg = getMirrorConfig(visualRegion, displayLang);
  const [selectedHubIdx, setSelectedHubIdx] = useState(0);
  const activeHub = cfg.hubs[selectedHubIdx] || cfg.hubs[0];

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-14">
      <div className="regional-card min-w-0 rounded-3xl border border-stone-200 p-4 sm:p-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-600/30 bg-teal-50 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-teal-800">
                <MapPin className="h-3.5 w-3.5" />
                <span>{cfg.badge}</span>
              </span>
              <RegionalHubStatusPill region={visualRegion} variant="light" />
            </div>
            <h2 className="mt-3 font-display text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">
              {cfg.heading}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {cfg.subtitle}
            </p>
          </div>
        </div>

        {/* 4 Regional Pillars */}
        <div className="mt-5 grid grid-cols-1 gap-3 sm:mt-6 sm:grid-cols-2 sm:gap-3.5 lg:grid-cols-4">
          {cfg.pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="min-w-0 rounded-2xl border border-stone-200 bg-[var(--surface-page)] p-3.5 sm:p-4"
            >
              <div className="flex items-center gap-2 text-xs font-black text-slate-950">
                <ShieldCheck className="h-4 w-4 shrink-0 text-teal-700" />
                <span>{pillar.title}</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                {pillar.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Interactive Local Hub Corridor Switcher */}
        <div className="mt-5 rounded-2xl border border-stone-200 bg-[var(--surface-tint)] p-3.5 sm:mt-6 sm:p-5">
          <div className="flex min-w-0 flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
              {cfg.selectorTitle}
            </span>
            <div className="no-scrollbar flex w-full min-w-0 max-w-full gap-2 overflow-x-auto pb-1 sm:w-auto sm:flex-wrap sm:gap-1.5 sm:overflow-visible sm:pb-0">
              {cfg.hubs.map((hub, idx) => {
                const active = idx === selectedHubIdx;
                return (
                  <button
                    key={hub.id}
                    type="button"
                    onClick={() => setSelectedHubIdx(idx)}
                    className={`min-h-[40px] shrink-0 whitespace-nowrap rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
                      active
                        ? "border-slate-950 bg-slate-950 text-white"
                        : "border-stone-300 bg-white text-slate-700 hover:border-teal-600"
                    }`}
                  >
                    {hub.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="flex min-w-0 items-start gap-2.5 rounded-xl bg-white p-3 shadow-2xs">
              <Truck className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />
              <div className="min-w-0">
                <div className="text-[11px] font-bold text-slate-500">
                  {cfg.deliveryLabel}
                </div>
                <div className="text-xs font-black text-slate-950">
                  {activeHub.deliveryWindow}
                </div>
              </div>
            </div>
            <div className="flex min-w-0 items-start gap-2.5 rounded-xl bg-white p-3 shadow-2xs">
              <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
              <div className="min-w-0">
                <div className="text-[11px] font-bold text-slate-500">
                  {cfg.homeLabel}
                </div>
                <div className="text-xs font-black text-slate-950">
                  {activeHub.typicalHome}
                </div>
              </div>
            </div>
            <div className="flex min-w-0 items-start gap-2.5 rounded-xl bg-white p-3 shadow-2xs">
              <Clock3 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
              <div className="min-w-0">
                <div className="text-[11px] font-bold text-slate-500">
                  {cfg.popularLabel}
                </div>
                <div className="text-xs font-black text-slate-950">
                  {activeHub.topModel}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
