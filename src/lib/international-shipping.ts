import { Locale } from "@/i18n/types";
import {
  IS_EUROPE,
  IS_UKRAINE,
  REGION_CONFIG,
  type SiteRegion,
  toRegionalPrice,
} from "@/lib/region-config";

export type ShippingDestinationZone =
  | "north_america"
  | "europe"
  | "ukraine"
  | "worldwide_long_haul";

export interface DestinationCountryOption {
  value: string;
  countryCode: string;
  zone: Exclude<ShippingDestinationZone, "north_america">;
  transitDays: string;
}

export const WORLDWIDE_AIR_FREIGHT_SURCHARGE_USD = 65;

export function getLongHaulAirSurchargeAmount(): number {
  return toRegionalPrice(WORLDWIDE_AIR_FREIGHT_SURCHARGE_USD);
}

export const EUROPE_COUNTRY_OPTIONS: DestinationCountryOption[] = [
  { value: "Poland (EU)", countryCode: "PL", zone: "europe", transitDays: "1–2 weeks" },
  { value: "Netherlands (EU)", countryCode: "NL", zone: "europe", transitDays: "1–2 weeks" },
  { value: "Germany (EU)", countryCode: "DE", zone: "europe", transitDays: "1–2 weeks" },
  { value: "Belgium (EU)", countryCode: "BE", zone: "europe", transitDays: "1–2 weeks" },
  { value: "France (EU)", countryCode: "FR", zone: "europe", transitDays: "1–2 weeks" },
  { value: "Spain (EU)", countryCode: "ES", zone: "europe", transitDays: "1–2 weeks" },
  { value: "Italy (EU)", countryCode: "IT", zone: "europe", transitDays: "1–2 weeks" },
  { value: "Austria / Czechia / Slovakia (EU)", countryCode: "AT", zone: "europe", transitDays: "1–2 weeks" },
  { value: "Ireland / Portugal / Sweden / Nordic (EU)", countryCode: "IE", zone: "europe", transitDays: "1–2 weeks" },
  { value: "Rest of European Union (27 Countries)", countryCode: "EU", zone: "europe", transitDays: "1–2 weeks" },
  { value: "United Kingdom (UK)", countryCode: "GB", zone: "europe", transitDays: "1–2 weeks" },
  { value: "Switzerland / Norway", countryCode: "CH", zone: "europe", transitDays: "1–2 weeks" },
  { value: "Ukraine", countryCode: "UA", zone: "europe", transitDays: "3–5 business days" },
];

export const WORLDWIDE_LONG_HAUL_OPTIONS: DestinationCountryOption[] = [
  { value: "Australia (Long-Haul Air)", countryCode: "AU", zone: "worldwide_long_haul", transitDays: "12–18 business days" },
  { value: "New Zealand (Long-Haul Air)", countryCode: "NZ", zone: "worldwide_long_haul", transitDays: "12–18 business days" },
  { value: "United Arab Emirates / Gulf (UAE)", countryCode: "AE", zone: "worldwide_long_haul", transitDays: "10–15 business days" },
  { value: "Israel (Long-Haul Air)", countryCode: "IL", zone: "worldwide_long_haul", transitDays: "9–14 business days" },
  { value: "Japan / South Korea / Singapore (Asia)", countryCode: "JP", zone: "worldwide_long_haul", transitDays: "10–16 business days" },
  { value: "Mexico / Brazil / Latin America", countryCode: "MX", zone: "worldwide_long_haul", transitDays: "12–18 business days" },
  { value: "Other Worldwide Country (Air Courier)", countryCode: "WW", zone: "worldwide_long_haul", transitDays: "10–18 business days" },
];

const WORLDWIDE_EXACT_VALUES = new Set(WORLDWIDE_LONG_HAUL_OPTIONS.map((o) => o.value));
const EUROPE_EXACT_VALUES = new Set([
  ...EUROPE_COUNTRY_OPTIONS.map((o) => o.value),
  "European Union",
  "United Kingdom",
]);

export function classifyDestinationZone(stateOrCountry: string): ShippingDestinationZone {
  const clean = (stateOrCountry || "").trim();
  if (!clean) return "north_america";
  if (WORLDWIDE_EXACT_VALUES.has(clean)) return "worldwide_long_haul";
  if (EUROPE_EXACT_VALUES.has(clean)) return "europe";

  const lower = clean.toLowerCase();
  if (
    /(нова пошта|україн|украин|область|київ|киев|одес|львів|львов|дніпр|днепр|харків|харьков|запоріж|запорож|вінниц|винниц|полтав|черніг|черниг|черкас|житомир|суми|сумськ|рівне|ровн|івано-франків|ивано-франков|тернопіл|тернопол|луцьк|луцк|ужгород|чернівц|черновц|хмельниц|кропивниц|миколаїв|николаев|кривий ріг|кривой рог|біла церква|белая церковь|кременчук)/i.test(
      clean
    )
  ) {
    return "ukraine";
  }
  if (
    /\b(australia|new zealand|uae|emirates|dubai|israel|japan|korea|singapore|mexico|brazil|latam|worldwide|asia|other international|long-haul)\b/.test(
      lower
    )
  ) {
    return "worldwide_long_haul";
  }
  if (
    /\b(poland|polska|netherlands|holland|nederland|belgium|belgi|germany|france|spain|italy|austria|czech|slovakia|ireland|portugal|sweden|nordic|europe|european union|\beu\b|united kingdom|\buk\b|switzerland|norway|ukraine)\b/.test(
      lower
    )
  ) {
    return "europe";
  }
  return "north_america";
}

export function getLongHaulSurcharge(stateOrCountry: string): number {
  return classifyDestinationZone(stateOrCountry) === "worldwide_long_haul"
    ? getLongHaulAirSurchargeAmount()
    : 0;
}

export function getDefaultDestinationForLocale(
  lang: Locale,
  isCanadaOrRegion: boolean | SiteRegion
): string {
  const region: SiteRegion =
    typeof isCanadaOrRegion === "boolean"
      ? isCanadaOrRegion
        ? "CA"
        : "US"
      : isCanadaOrRegion;

  if (region === "UA") {
    return "Київ та Київська область (Нова Пошта)";
  }

  if (region === "EU") {
    if (lang === "de") return "Germany (EU)";
    if (lang === "pl") return "Poland (EU)";
    if (lang === "nl") return "Netherlands (EU)";
    if (lang === "fr") return "France (EU)";
    if (lang === "es") return "Spain (EU)";
    if (lang === "uk") return "Poland (EU)";
    if (lang === "ru") return "Germany (EU)";
    return "Germany (EU)";
  }

  if (lang === "pl") return "Poland (EU)";
  if (lang === "nl") return "Netherlands (EU)";
  if (lang === "de") return "Germany (EU)";
  if (region === "CA") return "Ontario (ON)";
  return "California (CA)";
}

export interface IntlShippingCopy {
  destLabel: string;
  euOptgroup: string;
  worldwideOptgroup: string;
  surchargeLine: string;
  euFreeDirectNote: string;
  euCustomsNote: string;
  worldwideSurchargeNote: string;
  worldwideManagerNote: string;
  europeCardTitle: string;
  europeCardTime: string;
  europeCardDesc: string;
  worldwideCardTitle: string;
  worldwideCardTime: string;
  worldwideCardDesc: string;
}

const SURCHARGE_STR = IS_UKRAINE
  ? "0 ₴"
  : IS_EUROPE
  ? `€${getLongHaulAirSurchargeAmount()}`
  : `$${getLongHaulAirSurchargeAmount()} ${REGION_CONFIG.currency}`;

const EXTRA_ZERO_STR = IS_UKRAINE ? "0 ₴" : IS_EUROPE ? "€0" : "$0";

export const INTL_SHIPPING_COPY: Record<Locale, IntlShippingCopy> = {
  en: {
    destLabel: "Delivery Country / State",
    euOptgroup: `Europe & UK (Direct from Ukraine • ${EXTRA_ZERO_STR} Extra Shipping)`,
    worldwideOptgroup: `Worldwide Long-Haul Air Courier (+${SURCHARGE_STR} Flat Freight)`,
    surchargeLine: "Worldwide Air Courier Freight",
    euFreeDirectNote: IS_EUROPE
      ? "European Direct Workshop Dispatch (1–2 weeks • €0 extra shipping): Folding 2-piece & 3-piece boards ship directly from Ukraine to your door; 1-piece solid boards (€195–€205) ship via private carrier."
      : "European Direct Workshop Dispatch (1–2 weeks): Same base price as US Direct ($0 extra shipping). Automatically uses Direct dispatch — no North American Express markup.",
    euCustomsNote: "0% EU customs duty on wooden spine conditioning equipment (HS 9506.91) under the EU–Ukraine Free Trade Agreement; local VAT may apply upon import.",
    worldwideSurchargeNote: `Long-Haul International Air Courier (+${SURCHARGE_STR} flat surcharge, 10–18 business days) added for Australia, UAE, Israel, Asia, LATAM & worldwide routes.`,
    worldwideManagerNote: "An Evminov logistics coordinator confirms exact air-waybill routing & customs paperwork via email/WhatsApp before dispatch.",
    europeCardTitle: "Europe, EU (27) & UK",
    europeCardTime: "1–2 Weeks (Direct)",
    europeCardDesc: `Direct from Ukraine workshop via Nova Post Europe, DHL & DPD. ${EXTRA_ZERO_STR} extra shipping fee, HS 9506.91 duty-free EU–Ukraine origin.`,
    worldwideCardTitle: "Worldwide (AU, UAE, IL, Asia, LATAM)",
    worldwideCardTime: `10–18 Business Days (+${SURCHARGE_STR})`,
    worldwideCardDesc: `Tracked international air courier with flat +${SURCHARGE_STR} long-haul freight surcharge and coordinator air-waybill confirmation.`,
  },
  es: {
    destLabel: "País / Estado de Entrega",
    euOptgroup: `Europa y Reino Unido (Directo desde Ucrania • ${EXTRA_ZERO_STR} Envío Extra)`,
    worldwideOptgroup: `Envío Aéreo Mundial de Larga Distancia (+${SURCHARGE_STR})`,
    surchargeLine: "Flete Aéreo Internacional Mundial",
    euFreeDirectNote: IS_EUROPE
      ? "Envío Directo Europeo (1–2 semanas • €0 envío extra): Los modelos plegables de 2 y 3 piezas llegan por mensajería a toda la UE; el modelo de 1 pieza (€195–€205) viaja solo por transportista privado."
      : "Envío Directo Europeo (1–2 semanas): Mismo precio base Direct ($0 envío adicional), sin recargo exprés norteamericano.",
    euCustomsNote: "0% de arancel aduanero UE bajo el acuerdo UE–Ucrania para equipos de madera HS 9506.91; puede aplicar IVA local.",
    worldwideSurchargeNote: `Suplemento fijo de flete aéreo (+${SURCHARGE_STR}, 10–18 días hábiles) para Australia, EAU, Israel, Asia y Latinoamérica.`,
    worldwideManagerNote: "Nuestro coordinador logístico confirma guía aérea exacta y documentos aduaneros por correo/WhatsApp antes del despacho.",
    europeCardTitle: "Europa, UE (27) y Reino Unido",
    europeCardTime: "1–2 Semanas (Directo)",
    europeCardDesc: `Despacho directo desde fábrica en Ucrania vía DHL/DPD/Nova Post Europe (${EXTRA_ZERO_STR} costo extra). Origen libre de arancel UE HS 9506.91.`,
    worldwideCardTitle: "Resto del Mundo (AU, EAU, IL, Asia, LATAM)",
    worldwideCardTime: `10–18 Días Hábiles (+${SURCHARGE_STR})`,
    worldwideCardDesc: `Mensajería aérea internacional con tarifa plana de +${SURCHARGE_STR} y confirmación logística previa al envío.`,
  },
  fr: {
    destLabel: "Pays / État de Livraison",
    euOptgroup: `Europe & Royaume-Uni (Direct d'Ukraine • ${EXTRA_ZERO_STR} Supplément)`,
    worldwideOptgroup: `Courrier Aérien Mondial Long-Courrier (+${SURCHARGE_STR})`,
    surchargeLine: "Fret Aérien International Mondial",
    euFreeDirectNote: IS_EUROPE
      ? "Expédition Directe Europe (1–2 semaines • 0 € de frais supplémentaires) : les modèles pliables 2 et 3 pièces sont livrés par transporteur dans toute l'UE ; le modèle monobloc 1 pièce (195–205 €) est livré uniquement par transporteur privé."
      : "Expédition Directe Europe (1–2 semaines) : même tarif de base Direct ($0 de supplément), sans majoration Express nord-américaine.",
    euCustomsNote: "0 % de droits de douane UE pour l'équipement bois HS 9506.91 (accord UE–Ukraine) ; TVA locale applicable à l'importation.",
    worldwideSurchargeNote: `Forfait fret aérien long-courrier (+${SURCHARGE_STR}, 10–18 jours ouvrés) appliqué pour l'Australie, les Émirats, Israël, l'Asie et l'Amérique latine.`,
    worldwideManagerNote: "Un coordinateur Evminov confirme l'acheminement aérien exact et les documents douaniers par e-mail/WhatsApp avant expédition.",
    europeCardTitle: "Europe, UE (27) & Royaume-Uni",
    europeCardTime: "1–2 Semaines (Direct)",
    europeCardDesc: `Envoi direct d'Ukraine via Nova Post Europe, DHL & DPD (${EXTRA_ZERO_STR} extra), origine HS 9506.91 sans droit de douane UE.`,
    worldwideCardTitle: "Monde Entier (AU, ÉAU, IL, Asie, LATAM)",
    worldwideCardTime: `10–18 Jours Ouvrés (+${SURCHARGE_STR})`,
    worldwideCardDesc: `Fret aérien international suivi avec forfait +${SURCHARGE_STR} et confirmation du bordereau avant expédition.`,
  },
  de: {
    destLabel: "Lieferland / Bundesstaat",
    euOptgroup: `Europa & UK (Direkt aus der Ukraine • ${EXTRA_ZERO_STR} Aufpreis)`,
    worldwideOptgroup: `Weltweiter Langstrecken-Luftkurier (+${SURCHARGE_STR})`,
    surchargeLine: "Weltweiter Luftfracht-Zuschlag",
    euFreeDirectNote: IS_EUROPE
      ? "EU-Direktversand ab Werk (1–2 Wochen • €0 Aufpreis): Klappbare 2- & 3-teilige Boards liefern wir direkt in die EU; das 1-teilige Massiv-Board (€195–€205) wird ausschließlich per Privattransport geliefert."
      : "EU-Direktversand ab Werk (1–2 Wochen): Gleicher Basispreis wie Direct ($0 Zusatzversand), ohne Nordamerika-Expresszuschlag.",
    euCustomsNote: "0 % EU-Zoll auf Holz-Konditionierungsgeräte (HS 9506.91) gemäß EU-Ukraine-Abkommen; ggf. lokale Einfuhrumsatzsteuer.",
    worldwideSurchargeNote: `Pauschaler Langstrecken-Luftfrachtzuschlag (+${SURCHARGE_STR}, 10–18 Werktage) für Australien, VAE, Israel, Asien & Lateinamerika.`,
    worldwideManagerNote: "Unser Logistik-Koordinator bestätigt vor Versand den genauen Luftfrachtbrief und Zollunterlagen per E-Mail/WhatsApp.",
    europeCardTitle: "Europa, EU (27) & UK",
    europeCardTime: "1–2 Wochen (Direkt)",
    europeCardDesc: `Direkt ab Werk in der Ukraine per DHL/DPD/Nova Post Europe (${EXTRA_ZERO_STR} Aufpreis), zollfreier Ursprung EU-Ukraine (HS 9506.91).`,
    worldwideCardTitle: "Weltweit (AU, VAE, IL, Asien, LATAM)",
    worldwideCardTime: `10–18 Werktage (+${SURCHARGE_STR})`,
    worldwideCardDesc: `Versicherter internationaler Luftkurier mit pauschal +${SURCHARGE_STR} Frachtzuschlag und persönlicher Versandbestätigung.`,
  },
  pl: {
    destLabel: "Kraj / Stan dostawy",
    euOptgroup: `Europa i Wielka Brytania (Bezpośrednio z Ukrainy • ${EXTRA_ZERO_STR} dopłaty)`,
    worldwideOptgroup: `Wysyłka lotnicza na cały świat (+${SURCHARGE_STR})`,
    surchargeLine: "Dopłata za fracht lotniczy (Świat)",
    euFreeDirectNote: IS_EUROPE
      ? "Bezpośrednia wysyłka do UE (1–2 tygodnie • €0 dopłaty): modele składane 2- i 3-częściowe wysyłamy kurierem; deska 1-częściowa (€195–€205) dostarczana jest wyłącznie prywatnym przewoźnikiem."
      : "Bezpośrednia wysyłka z zakładu na Ukrainie do UE (1–2 tygodnie): ta sama cena bazowa Direct ($0 dopłaty za wysyłkę).",
    euCustomsNote: "0% cła UE na drewniany sprzęt kondycyjny (kod HS 9506.91) na mocy umowy UE–Ukraina; przy imporcie obowiązuje lokalny VAT.",
    worldwideSurchargeNote: `Stała dopłata za daleki transport lotniczy (+${SURCHARGE_STR}, 10–18 dni roboczych) dla Australii, ZEA, Izraela, Azji i Ameryki Łacińskiej.`,
    worldwideManagerNote: "Koordynator logistyczny Evminov potwierdza list przewozowy i dokumenty celne e-mailem lub na WhatsApp przed nadaniem paczki.",
    europeCardTitle: "Polska, Unia Europejska (27) i UK",
    europeCardTime: "1–2 tygodnie (Direct)",
    europeCardDesc: `Bezpośrednio z Ukrainy przez Nova Post Europe, DHL i DPD (${EXTRA_ZERO_STR} dopłaty), 0% cła UE dla HS 9506.91.`,
    worldwideCardTitle: "Cały Świat (AU, ZEA, IL, Azja, LATAM)",
    worldwideCardTime: `10–18 dni roboczych (+${SURCHARGE_STR})`,
    worldwideCardDesc: `Ubezpieczony kurier lotniczy ze stałą dopłatą +${SURCHARGE_STR} i potwierdzeniem trasy przez koordynatora.`,
  },
  nl: {
    destLabel: "Land / Staat van levering",
    euOptgroup: `Europa & VK (Direct vanuit Oekraïne • ${EXTRA_ZERO_STR} toeslag)`,
    worldwideOptgroup: `Wereldwijde langeafstands-luchtkoerier (+${SURCHARGE_STR})`,
    surchargeLine: "Wereldwijde luchtvrachttoeslag",
    euFreeDirectNote: IS_EUROPE
      ? "Rechtstreekse EU-verzending vanuit de fabriek (1–2 weken • €0 toeslag): opvouwbare 2- en 3-delige borden gaan per koerier; het 1-delige bord (€195–€205) wordt uitsluitend via privévervoer geleverd."
      : "Europese rechtstreekse verzending vanuit de fabriek (1–2 weken): dezelfde directe basisprijs ($0 extra verzendkosten).",
    euCustomsNote: "0% EU-invoerrechten voor houten conditie-apparatuur (HS 9506.91) onder EU–Oekraïne-akkoord; lokale btw kan bij invoer gelden.",
    worldwideSurchargeNote: `Vaste luchtvrachttoeslag (+${SURCHARGE_STR}, 10–18 werkdagen) toegevoegd voor Australië, VAE, Israël, Azië en Latijns-Amerika.`,
    worldwideManagerNote: "Een Evminov-logistiekcoördinator bevestigt vóór verzending de exacte luchtvrachtbrief en douanepapieren via e-mail/WhatsApp.",
    europeCardTitle: "Nederland, België, EU (27) & VK",
    europeCardTime: "1–2 weken (Direct)",
    europeCardDesc: `Direct vanuit Oekraïne via Nova Post Europe, DHL & DPD (${EXTRA_ZERO_STR} extra), 0% EU-invoerrechten HS 9506.91.`,
    worldwideCardTitle: "Wereldwijd (AU, VAE, IL, Azië, LATAM)",
    worldwideCardTime: `10–18 werkdagen (+${SURCHARGE_STR})`,
    worldwideCardDesc: `Verzekerde internationale luchtkoerier met vaste +${SURCHARGE_STR}-toeslag en persoonlijke vrachtbriefbevestiging.`,
  },
  uk: {
    destLabel: IS_UKRAINE ? "Місто / Область доставки" : "Країна / Штат доставки",
    euOptgroup: `Європа та Британія (Напряму з України • ${EXTRA_ZERO_STR} доплати)`,
    worldwideOptgroup: `Світова авіадоставка (+${SURCHARGE_STR} фікс. тариф)`,
    surchargeLine: "Міжнародний авіафрахт (Світ)",
    euFreeDirectNote: IS_EUROPE
      ? "Пряма доставка по Європі (1–2 тижні • €0 доплати): розбірні моделі (2 та 3 частини) відправляємо кур'єром; цільний Профілактор з 1 частини (€195–€205) доставляється по Європі виключно приватним перевізником."
      : "Пряме відправлення з виробництва в Україні по ЄС (1–2 тижні): діє базова ціна Direct без північноамериканської націнки.",
    euCustomsNote: "0% ввізного мита в ЄС для дерев'яного обладнання (код HS 9506.91) за угодою про вільну торгівлю Україна–ЄС; може стягуватися місцевий ПДВ.",
    worldwideSurchargeNote: `Фіксована доплата за дальній авіафрахт (+${SURCHARGE_STR}, 10–18 робочих днів) для Австралії, ОАЕ, Ізраїлю, Азії та Латинської Америки.`,
    worldwideManagerNote: "Координатор логістики Evminov підтвердить точну авіанакладну та митні документи через email або WhatsApp перед відправкою.",
    europeCardTitle: "Польща, Нідерланди, ЄС (27) і Британія",
    europeCardTime: "1–2 тижні (Direct)",
    europeCardDesc: `Напряму з України через Nova Post Europe, DHL і DPD (${EXTRA_ZERO_STR} доплати), 0% мита ЄС за HS 9506.91.`,
    worldwideCardTitle: "Весь світ (AU, ОАЕ, Ізраїль, Азія, LATAM)",
    worldwideCardTime: `10–18 робочих днів (+${SURCHARGE_STR})`,
    worldwideCardDesc: `Відстежуваний міжнародний авіакур'єр із фіксованою доплатою +${SURCHARGE_STR} та підтвердженням маршруту менеджером.`,
  },
  ru: {
    destLabel: IS_UKRAINE ? "Город / Область доставки" : "Страна / Штат доставки",
    euOptgroup: `Европа и Великобритания (Напрямую с Украины • ${EXTRA_ZERO_STR} доплаты)`,
    worldwideOptgroup: `Мировая авиадоставка (+${SURCHARGE_STR} фикс. тариф)`,
    surchargeLine: "Международный авиафрахт (Мир)",
    euFreeDirectNote: IS_EUROPE
      ? "Прямая доставка по Европе (1–2 недели • €0 доплаты): разборные модели (2 и 3 части) доставляются курьером; цельный Профилактор из 1 части (€195–€205) доставляется по Европе только частным перевозчиком."
      : "Прямая отправка с производства из Украины в ЕС (1–2 недели): базовая цена Direct без североамериканской экспресс-наценки.",
    euCustomsNote: "0% ввозной пошлины в ЕС на деревянное оборудование (код HS 9506.91) по соглашению ЕС–Украина; может применяться местный НДС.",
    worldwideSurchargeNote: `Фиксированная доплата за дальний авиафрахт (+${SURCHARGE_STR}, 10–18 рабочих дней) для Австралии, ОАЭ, Израиля, Азии и Латинской Америки.`,
    worldwideManagerNote: "Координатор логистики Evminov подтвердит точную авианакладную и таможенные документы по email или WhatsApp перед отправкой.",
    europeCardTitle: "Польша, Нидерланды, ЕС (27) и Британия",
    europeCardTime: "1–2 недели (Direct)",
    europeCardDesc: `Напрямую из Украины через Nova Post Europe, DHL и DPD (${EXTRA_ZERO_STR} доплаты), 0% пошлины ЕС по HS 9506.91.`,
    worldwideCardTitle: "Весь мир (AU, ОАЭ, Израиль, Азия, LATAM)",
    worldwideCardTime: `10–18 рабочих дней (+${SURCHARGE_STR})`,
    worldwideCardDesc: `Международный авиакурьер с фиксированной доплатой +${SURCHARGE_STR} и подтверждением маршрута менеджером.`,
  },
};
