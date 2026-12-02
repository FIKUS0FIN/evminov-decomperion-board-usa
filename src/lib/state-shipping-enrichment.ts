import { UsStateShippingData } from "@/data/us-states";
import { GlobalShippingData } from "@/data/global-shipping";
import { CaProvinceShippingData } from "@/data/ca-provinces";
import { EuCountryShippingData } from "@/data/eu-countries";
import { UaCityShippingData } from "@/data/ua-cities";
import type { SiteRegion } from "@/lib/region-config";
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

const EU_COUNTRY_TAX: Record<string, { label: string; detail: string; customsHub: string }> = {
  DE: {
    label: "0% EU Customs Duty (HS 9506.91) • 19% German Import VAT",
    detail:
      "German buyers receive 0% EU customs duty under the EU–Ukraine FTA plus an itemized EUR invoice suitable for private Zusatzversicherung / PKV or employer Betriebliches Gesundheitsbudget review.",
    customsHub: "Frankfurt / Berlin DHL & Nova Post Hub",
  },
  PL: {
    label: "0% EU Customs Duty (HS 9506.91) • 23% Polish VAT",
    detail:
      "Polish orders enter via direct Ukraine–Poland corridor with 0% customs duty and an itemized EUR invoice (faktura imienna) for private health packages or employer wellness allowances.",
    customsHub: "Warsaw / Rzeszów Nova Post & DPD Hub",
  },
  NL: {
    label: "0% EU Customs Duty (HS 9506.91) • 21% Dutch BTW",
    detail:
      "Netherlands residents receive an itemized EUR invoice on name (factuur op naam) suitable for employer vitaliteitsbudget / Arbo ergonomics or supplementary insurance review.",
    customsHub: "Rotterdam / Utrecht DHL & DPD Gateway",
  },
  FR: {
    label: "0% EU Customs Duty (HS 9506.91) • 20% French TVA",
    detail:
      "French orders clear customs at 0% EU duty under HS 9506.91 and include a detailed EUR invoice usable for mutuelle wellness stipends or CSE employer reimbursements.",
    customsHub: "Paris / Lyon Chronopost & DPD Gateway",
  },
  ES: {
    label: "0% EU Customs Duty (HS 9506.91) • 21% Spanish IVA",
    detail:
      "Spanish households enjoy €0 extra EU shipping, 0% customs duty under HS 9506.91, and a full EUR invoice for private health insurance or corporate wellness reimbursement.",
    customsHub: "Madrid / Barcelona DHL & SEUR Hub",
  },
  IT: {
    label: "0% EU Customs Duty (HS 9506.91) • 22% Italian IVA",
    detail:
      "Italian buyers receive 0% EU customs duty under the EU–Ukraine agreement, tracked EUR pricing, and itemized paperwork ready for private health funds or welfare aziendale.",
    customsHub: "Milan / Bologna DHL & BRT Hub",
  },
  GB: {
    label: "HS 9506.91 Conditioning Equipment • 20% UK VAT",
    detail:
      "UK orders ship tracked in <=120 cm cartons with full HS 9506.91 commercial documentation and itemized EUR invoice for private health cash plans or employer desk-wellness budgets.",
    customsHub: "London / Midlands DHL & Nova Post UK Hub",
  },
  BE: {
    label: "0% EU Customs Duty (HS 9506.91) • 21% Belgian BTW/TVA",
    detail:
      "Belgian buyers get bilingual FR/NL support, 0% EU customs duty, and an itemized EUR invoice suitable for supplementary health funds or employer ergonomics budgets.",
    customsHub: "Brussels / Antwerp DPD & DHL Hub",
  },
  AT: {
    label: "0% EU Customs Duty (HS 9506.91) • 20% Austrian USt",
    detail:
      "Austrian orders arrive duty-free under EU–Ukraine HS 9506.91 rules with German onboarding guides and an itemized EUR receipt for Zusatzversicherung or SVS wellness programs.",
    customsHub: "Vienna / Linz DPD & DHL Gateway",
  },
  CZ: {
    label: "0% EU Customs Duty (HS 9506.91) • 21% Czech DPH",
    detail:
      "Czech customers benefit from rapid Central European delivery, 0% EU customs duty, and an itemized EUR invoice usable for employer benefit/FKSP wellness programs.",
    customsHub: "Prague / Brno Nova Post & DPD Hub",
  },
  SK: {
    label: "0% EU Customs Duty (HS 9506.91) • 23% Slovak DPH",
    detail:
      "Slovak orders travel along the direct Ukraine–Slovakia corridor at 0% EU customs duty with full itemized EUR documentation.",
    customsHub: "Bratislava / Košice Nova Post & DPD Hub",
  },
  CH: {
    label: "HS 9506.91 Conditioning Equipment • 8.1% Swiss MWST",
    detail:
      "Swiss buyers benefit from low 8.1% MWST import VAT, complete HS 9506.91 customs paperwork, and an itemized EUR receipt for Zusatzversicherung / Gesundheitsförderung review.",
    customsHub: "Zürich / Basel DHL & Swiss Post Gateway",
  },
  IE: {
    label: "0% EU Customs Duty (HS 9506.91) • 23% Irish VAT",
    detail:
      "Irish buyers receive 0% EU customs duty inside the EU single market plus an itemized EUR invoice for Vhi/Laya/Irish Life wellness allowances or employer ergonomics.",
    customsHub: "Dublin DPD & DHL Gateway",
  },
  PT: {
    label: "0% EU Customs Duty (HS 9506.91) • 23% Portuguese IVA",
    detail:
      "Portuguese residents receive tracked EU courier delivery at €0 extra shipping, 0% EU customs duty under HS 9506.91, and a 60-day home trial.",
    customsHub: "Lisbon / Porto DPD & DHL Gateway",
  },
  SE: {
    label: "0% EU Customs Duty (HS 9506.91) • 25% Swedish Moms",
    detail:
      "Swedish buyers can pair the itemized EUR invoice with employer friskvårdsbidrag (wellness allowance) review where applicable, plus 0% EU customs duty under HS 9506.91.",
    customsHub: "Stockholm / Malmö DHL & PostNord Hub",
  },
  RO: {
    label: "0% EU Customs Duty (HS 9506.91) • 19% Romanian TVA",
    detail:
      "Romanian buyers receive fast neighboring-corridor dispatch from Ukraine at 0% EU customs duty under HS 9506.91 plus an itemized EUR commercial invoice.",
    customsHub: "Bucharest / Cluj-Napoca Nova Post & Fan Courier Hub",
  },
  HU: {
    label: "0% EU Customs Duty (HS 9506.91) • 27% Hungarian ÁFA",
    detail:
      "Hungarian orders arrive via neighboring EU freight corridor under HS 9506.91 with 0% EU customs duty, €0 extra shipping, and itemized EUR documentation.",
    customsHub: "Budapest / Debrecen Nova Post & GLS Hub",
  },
  NO: {
    label: "HS 9506.91 Conditioning Equipment • 25% Norwegian MVA",
    detail:
      "Norwegian buyers receive full HS 9506.91 commercial invoice paperwork for VOEC / Norwegian Toll clearance and an itemized EUR invoice for employer wellness programs.",
    customsHub: "Oslo / Bergen DHL & Bring Gateway",
  },
  DK: {
    label: "0% EU Customs Duty (HS 9506.91) • 25% Danish Moms",
    detail:
      "Danish customers enjoy 0% EU customs duty under HS 9506.91, €0 extra shipping fee, and compact <=120 cm residential parcel delivery across Denmark.",
    customsHub: "Copenhagen / Aarhus DPD & PostNord Hub",
  },
};

const UA_CITY_LOGISTICS: Record<string, { badge: string; detail: string; hub: string }> = {
  KYIV: {
    badge: "Офіційна ціна в гривнях (₴ UAH) • Самовивіз у Києві",
    detail:
      "У Києві доступний самовивіз, кур'єрська доставка по місту за 1–3 роб. дні та консультація щодо встановлення Профілактора на цеглу чи бетон (цільна панель 9 550 ₴ / 10 000 ₴, розбірні з 2 або 3 частин 11 100–12 200 ₴).",
    hub: "Київ • Головний пункт видачі",
  },
  ODESA: {
    badge: "4 філії Центру Євмінова в Одесі • Офіційна гарантія",
    detail:
      "Мешканці Одеси та Чорноморська можуть скористатися супроводом чотирьох філій Центру Євмінова (Приморський, Таїрова, Черемушки, Котовського) або отримати замовлення Новою Поштою за 3–5 роб. днів.",
    hub: "Одеса • 4 одеські філії та Нова Пошта",
  },
  LVIV: {
    badge: "Нова Пошта 3–5 роб. днів • Цільна та розбірні моделі",
    detail:
      "До Львова та області доставляємо як цільний Профілактор з 1 частини (9 550 ₴), так і розбірні моделі до 120 см (11 100–11 750 ₴), які зручно проходять у вузькі під'їзди; у комплекті Петля Гліссона, техпаспорт і гарантія 1 рік.",
    hub: "Львів • Вантажні відділення НП",
  },
  DNIPRO: {
    badge: "Пряме замовлення з виробництва • 100% захист від підробок",
    detail:
      "Для Дніпра, Кам'янського й Павлограда доступна оплата при отриманні (накладений платіж) на Новій Пошті або оплата на рахунок ФОП із наданням офіційного чека та техпаспорта.",
    hub: "Дніпро • Логістичний хаб НП",
  },
  KHARKIV: {
    badge: "Відправка за 3–5 роб. днів • 60 днів домашнього тесту",
    detail:
      "Харків та область отримують повну комплектацію: дошка 26 см або 30 см, каретка, настінне кріплення, Петля Гліссона у подарунок та підтримка у Telegram/Viber/WhatsApp.",
    hub: "Харків • Нова Пошта",
  },
  ZAPORIZHZHIA: {
    badge: "Доставка 3–5 роб. днів • Опція підлогової стійки",
    detail:
      "У Запоріжжі клієнти часто обирають Профілактор разом із 4-секційною стійкою-драбинкою (5 000 ₴) та гачками (755 ₴), щоб не свердлити стіни у квартирі.",
    hub: "Запоріжжя • Нова Пошта",
  },
  VINNYTSIA: {
    badge: "Офіційна ціна в ₴ • Санаторно-домашній формат",
    detail:
      "Доставка у Вінницю та Хмільник займає 3–5 робочих днів: зручно продовжувати лікувальну фізкультуру вдома за методикою Євмінова під кутом 8°–35°.",
    hub: "Вінниця • Нова Пошта",
  },
  POLTAVA: {
    badge: "3–5 робочих днів • Гарантійний талон 1 рік",
    detail:
      "Для Полтави, Миргорода й Лубен доступні цільна (9 550 / 10 000 ₴) та розбірні моделі у світлому або темному дереві зі стандартною (26 см) і посиленою (30 см) панеллю.",
    hub: "Полтава • Нова Пошта",
  },
  CHERNIHIV: {
    badge: "Швидкий маршрут із Києва • Нова Пошта",
    detail:
      "Замовлення до Чернігова, Ніжина й Прилук проходять перевірку комплектації перед відправкою та страхуються на повну вартість (від 9 550 ₴).",
    hub: "Чернігів • Київський коридор",
  },
  CHERKASY: {
    badge: "Вибір ширини 26 см або 30 см • 3–5 роб. днів",
    detail:
      "У Черкаси, Умань та Смілу замовлення прибуває на обране відділення Нової Пошти; за потреби додаємо сумки-чохли (2 450 ₴) та гачки (755 ₴).",
    hub: "Черкаси • Нова Пошта",
  },
  ZHYTOMYR: {
    badge: "Траса Київ–Чоп • Повна комплектація",
    detail:
      "Житомир, Бердичів та Коростень отримують цільні (від 9 550 ₴) та розбірні моделі (від 11 100 ₴) за 3–5 робочих днів напряму з виробництва.",
    hub: "Житомир • Нова Пошта",
  },
  SUMY: {
    badge: "Надійне пакування • Огляд у відділенні",
    detail:
      "У Суми, Конотоп та Шостку доставляємо у багатошаровому захисному картоні: перед оплатою ви можете оглянути деревину та наявність Петлі Гліссона.",
    hub: "Суми • Нова Пошта",
  },
  RIVNE: {
    badge: "Техпаспорт із голограмою • 0% посередників",
    detail:
      "Мешканці Рівного, Вараша та Дубна замовляють оригінальний Профілактор напряму з гарантією виробника 12 місяців і детальною інструкцією вправ.",
    hub: "Рівне • Нова Пошта",
  },
  IVANO_FRANKIVSK: {
    badge: "Карпатська деревина • Стійкість до вологості",
    detail:
      "Для Івано-Франківська, Калуша та Коломиї важлива якість багатошарового лаку: панелі не деформуються та забезпечують плавний хід каретки.",
    hub: "Івано-Франківськ • Нова Пошта",
  },
  TERNOPIL: {
    badge: "Доставка 3–5 роб. днів • Нова Пошта",
    detail:
      "До Тернополя, Чорткова та Кременця доставляємо як цільний Профілактор (9 550 ₴), так і компактні розбірні моделі до 120 см.",
    hub: "Тернопіль • Нова Пошта",
  },
  LUTSK: {
    badge: "Квартира або приватний будинок • Монтаж за 15 хв",
    detail:
      "У Луцьк та Ковель поставляємо настінний комплект або розбірну стійку-драбинку (5 000 ₴) для тих, хто орендує житло чи має стіни з гіпсокартону.",
    hub: "Луцьк • Нова Пошта",
  },
  UZHHOROD: {
    badge: "Доставка по Закарпаттю 3–5 роб. днів • Повна гарантія",
    detail:
      "Ужгород та Мукачево отримують як цільну модель (9 550 ₴), так і розбірні моделі 2 або 3 частини (11 100–12 200 ₴) для дому та клінік.",
    hub: "Ужгород • Нова Пошта",
  },
  CHERNIVTSI: {
    badge: "Ідеально для квартир • Складається до 6 см від стіни",
    detail:
      "У Чернівцях обидва формати зберігаються компактно: цільна панель кріпиться вертикально до стіни, а розбірні 2- або 3-секційні дошки ховаються у шафу.",
    hub: "Чернівці • Нова Пошта",
  },
  KHMELNYTSKYI: {
    badge: "Офіційний прайс без прихованих доплат • 60 днів тест",
    detail:
      "Хмельницький та Кам'янець-Подільський замовляють за фіксованою ціною виробника (від 9 550 ₴), з комплексом вправ при грижах L4–L5 / L5–S1 і підтримкою фахівця.",
    hub: "Хмельницький • Нова Пошта",
  },
  KROPYVNYTSKYI: {
    badge: "Регулярні відправлення • Стандарт 26 см / Широка 30 см",
    detail:
      "Для Кропивницького та Олександрії доступна посилена панель 30 см (10 000 ₴ цільна / 11 550–12 200 ₴ розбірні) для користувачів понад 100 кг до 150 кг навантаження.",
    hub: "Кропивницький • Нова Пошта",
  },
  MYKOLAIV: {
    badge: "Південний маршрут • 3–5 роб. днів до відділення",
    detail:
      "Мешканці Миколаєва та Первомайська отримують посилку за 3–5 робочих днів із можливістю відеоконсультації щодо кута нахилу та Петлі Гліссона.",
    hub: "Миколаїв • Нова Пошта",
  },
  KRYVYI_RIH: {
    badge: "Усі 8 аксесуарів в наявності • Захисна панель на стіну",
    detail:
      "До Кривого Рогу часто замовляють Профілактор разом із захисною панеллю на стіну (3 600–4 250 ₴), щоб зберегти шпалери та фарбу.",
    hub: "Кривий Ріг • Нова Пошта",
  },
  BILA_TSERKVA: {
    badge: "Експрес-маршрут із Києва • Біла Церква та Київщина",
    detail:
      "Для Білої Церкви, Фастова й Василькова доставка займає мінімальний час (Новою Поштою або самовивіз у Києві).",
    hub: "Біла Церква • Київщина",
  },
  KREMENCHUK: {
    badge: "Повне страхування • 1 рік офіційної гарантії",
    detail:
      "Кременчук та Горішні Плавні отримують цільний або розбірний Профілактор, перевірений перед відправкою та застрахований на 100% вартості.",
    hub: "Кременчук • Нова Пошта",
  },
};

const TECH_HUB_STATES = new Set(["CA", "WA", "NY", "MA", "TX", "NC", "VA", "MD", "IL", "CO", "ON", "BC", "QC", "DE", "NL", "GB", "IE", "SE", "CH", "NO", "DK", "KYIV", "LVIV"]);
const FREIGHT_CORRIDOR_STATES = new Set(["IL", "OH", "IN", "PA", "TX", "GA", "TN", "MO", "NE", "KS", "IA", "WI", "AB", "MB", "SK", "PL", "CZ", "AT", "BE", "RO", "HU", "DNIPRO", "KHARKIV", "ZAPORIZHZHIA", "VINNYTSIA", "POLTAVA", "KRYVYI_RIH"]);
const WARM_OR_COASTAL_STATES = new Set(["FL", "LA", "SC", "HI", "AZ", "NV", "NS", "NB", "NL", "PE", "ES", "IT", "PT", "FR", "ODESA", "MYKOLAIV", "CHERNIVTSI", "UZHHOROD"]);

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
  state: UsStateShippingData | GlobalShippingData | CaProvinceShippingData | EuCountryShippingData | UaCityShippingData,
  region: SiteRegion
): { arch: string; climate: string } {
  if (state.region === "Global Air Courier" && "climateCare" in state) {
    return {
      arch: `${state.housingNote} Residences across ${state.majorCities.slice(0, 2).join(" & ")} mount quickly using masonry/concrete anchors or timber-stud lag bolts included in the box — or choose the zero-drill 4-Piece Demountable Ladder Stand (+$275 USD).`,
      climate: state.climateCare,
    };
  }
  if (region === "UA") {
    return {
      arch: `${state.housingNote} У квартирах міст ${state.majorCities.slice(0, 2).join(" та ")} настінний кронштейн із комплекту надійно кріпиться на цеглу або бетон, а для стін із газоблоку чи орендованого житла рекомендуємо 4-секційну підлогову стійку-драбинку (5 000 ₴).`,
      climate:
        "Догляд за деревом в Україні: багатошаровий клеєний брус з карпатської сосни або вільхи покритий сертифікованим водним лаком, що зберігає гладкий хід каретки (mu = 0.08) у зимовий опалювальний сезон.",
    };
  }
  if (region === "EU") {
    return {
      arch: `${state.housingNote} European residences in ${state.majorCities.slice(0, 2).join(" & ")} commonly feature solid brick, concrete, or reinforced block walls—the included heavy-duty steel bracket mounts securely with masonry anchors, or renters can choose the zero-drill 4-Piece Demountable Ladder Stand (€100).`,
      climate:
        "European indoor climate care: kiln-stabilized Carpathian pine and select Ukrainian alder are sealed with multi-coat water-based lacquer to preserve smooth mu = 0.08 carriage glide across winter radiator heating and coastal humidity.",
    };
  }
  if (region === "CA") {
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
  state: UsStateShippingData | GlobalShippingData | CaProvinceShippingData | EuCountryShippingData | UaCityShippingData,
  region: SiteRegion = "US"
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
        href: region === "EU" ? "/guides/best-home-spinal-decompression-devices-2026-guide/" : "/guides/hsa-fsa-spinal-decompression-lmn-guide/",
        label: region === "EU" ? "2026 Home Spinal Decompression Buyer's Guide" : "HSA / FSA & LMN Reimbursement Checklist",
        tag: region === "EU" ? "Buyer's Guide" : "Pre-Tax Guide",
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
  state: UsStateShippingData | GlobalShippingData | CaProvinceShippingData | EuCountryShippingData | UaCityShippingData,
  isCanadaOrRegion: boolean | SiteRegion
): StateRegionalIntelligence {
  const region: SiteRegion =
    typeof isCanadaOrRegion === "boolean"
      ? isCanadaOrRegion
        ? "CA"
        : "US"
      : isCanadaOrRegion;
  const { arch, climate } = getArchitectureAndClimate(state, region);
  const { reviewIds, links } = getRelevantProtocolsAndReviews(state, region);

  if (state.region === "Global Air Courier" && "customsHub" in state) {
    return {
      corridorTitle: `${state.name} International Air-Courier Corridor (${state.customsHub})`,
      corridorSummary: `Orders to ${state.majorCities.slice(0, 3).join(", ")} fly via tracked ${state.carrier} (${state.expressDays}). Compact <=120 cm 2-piece and 3-piece folding panels pass international air parcel dimension limits without bulky freight pallets (+$65 USD flat air freight).`,
      taxAndBenefitsTitle: `${state.name} Customs Clearance (HS 9506.91.0030) & Invoice`,
      taxRateLabel: "Flat +$65 USD Global Air Courier • HS 9506.91.0030",
      taxAndBenefitsSummary: state.localTaxNote,
      architectureTitle: `${state.name} Residential Mounting & Climate Care`,
      architectureSummary: arch,
      climateTimberNote: climate,
      recommendedReviewIds: reviewIds,
      relevantProtocolLinks: [
        {
          href: "/compare/evminov-vs-teeter-fitspine-and-used-tables/",
          label: "Evminov vs. Teeter & 90° Inversion Tables",
          tag: "Comparison",
        },
        {
          href: "/compare/evminov-vs-neck-cloud-callixe-and-neck-hammock/",
          label: "Free Glisson Loop vs. Neck Traction Devices",
          tag: "Neck Relief",
        },
        {
          href: "/calculator/",
          label: "Calculate Safe Starting Angle & Width (26/30 cm)",
          tag: "Biomechanics",
        },
      ],
    };
  }

  if (region === "UA") {
    const uaInfo = UA_CITY_LOGISTICS[state.code] || UA_CITY_LOGISTICS.KYIV;
    return {
      corridorTitle: `Доставка у ${state.name} (${uaInfo.hub})`,
      corridorSummary: `Відправка у міста ${state.majorCities.slice(0, 3).join(", ")} здійснюється через ${state.carrier} (${state.expressDays}). Компактне розбірне пакування до 120 см прибуває на стандартне відділення Нової Пошти без переплат за негабаритний вантаж.`,
      taxAndBenefitsTitle: `${state.name}: ціна в гривнях (₴ UAH), оплата та гарантія`,
      taxRateLabel: uaInfo.badge,
      taxAndBenefitsSummary: uaInfo.detail,
      architectureTitle: `Кріплення на стіну чи стійка без свердління (${state.name})`,
      architectureSummary: arch,
      climateTimberNote: climate,
      recommendedReviewIds: reviewIds,
      relevantProtocolLinks: links,
    };
  }

  if (region === "EU") {
    const euTax = EU_COUNTRY_TAX[state.code] || EU_COUNTRY_TAX.DE;
    return {
      corridorTitle: `${state.name} EU Direct Courier Corridor (${euTax.customsHub})`,
      corridorSummary: `Orders to ${state.majorCities.slice(0, 3).join(", ")} dispatch directly from our Ukrainian workshop via ${state.carrier} (${state.expressDays}, €0 extra shipping). Compact <=120 cm demountable sections arrive at your doorstep without freight pallet surcharges.`,
      taxAndBenefitsTitle: `${state.name} Customs Duty, VAT & Private Insurance Invoice`,
      taxRateLabel: euTax.label,
      taxAndBenefitsSummary: euTax.detail,
      architectureTitle: `${state.name} Brick, Concrete & Timber Mounting`,
      architectureSummary: arch,
      climateTimberNote: climate,
      recommendedReviewIds: reviewIds,
      relevantProtocolLinks: links,
    };
  }

  if (region === "CA") {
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
