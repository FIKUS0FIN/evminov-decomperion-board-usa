import { IS_EUROPE, IS_UKRAINE, REGION_CONFIG } from "@/lib/region-config";

const IS_EU_OR_UA = IS_EUROPE || IS_UKRAINE;
const EU_UA_PHONE_DISPLAY = "+380 98 900 92 93";
const EU_UA_PHONE_RAW = "380989009293";

export const SITE_CONFIG = {
  brandName: "Evminov Spine Systems",
  shortName: REGION_CONFIG.shortName,
  legalName: REGION_CONFIG.legalName,
  canonicalOrigin: REGION_CONFIG.origin,
  hostname: REGION_CONFIG.hostname,
  currency: REGION_CONFIG.currency,
  foundingYear: 1996,
  yearsHeritage: 30,
  phoneDisplay: IS_EU_OR_UA ? EU_UA_PHONE_DISPLAY : "+1 (747) 306-0140",
  phoneHref: IS_EU_OR_UA ? `tel:+${EU_UA_PHONE_RAW}` : "tel:+17473060140",
  whatsappNumber: IS_EU_OR_UA ? EU_UA_PHONE_RAW : "17473060140",
  whatsappHref: IS_UKRAINE
    ? `https://wa.me/${EU_UA_PHONE_RAW}?text=${encodeURIComponent("Вітаю! Хочу проконсультуватися щодо Профілактора Євмінова.")}`
    : IS_EUROPE
    ? `https://wa.me/${EU_UA_PHONE_RAW}?text=${encodeURIComponent("Hello Evminov Europe! I have a question about the Evminov Board.")}`
    : "https://wa.me/17473060140?text=Hello%20Evminov%20Spine%20Systems!%20I%20have%20a%20question%20about%20the%20Evminov%20Board.",
  telegramHandle: IS_EU_OR_UA ? EU_UA_PHONE_DISPLAY : "@evminovusa",
  telegramHref: IS_EU_OR_UA
    ? `https://t.me/+${EU_UA_PHONE_RAW}`
    : "https://t.me/evminovusa",
  telegramPrefillHref: IS_EU_OR_UA
    ? `https://t.me/+${EU_UA_PHONE_RAW}`
    : "https://t.me/evminovusa?text=Hello%20Evminov%20Spine%20Systems!%20I%20have%20a%20question%20about%20the%20Evminov%20Board.",
  viberHref: IS_UKRAINE
    ? `viber://chat?number=%2B${EU_UA_PHONE_RAW}`
    : (null as string | null),
  supportEmail: REGION_CONFIG.supportEmail,
  ordersEmail: REGION_CONFIG.ordersEmail,
  address: IS_UKRAINE
    ? {
        street: "вул. Костьольна, 9",
        city: "Київ",
        state: "Київська обл.",
        postalCode: "01001",
        country: "UA",
        full: "вул. Костьольна, 9, Київ, 01001, Україна",
      }
    : IS_EUROPE
    ? {
        street: "9 Kostolna Street (EU Direct Dispatch)",
        city: "Kyiv",
        state: "Ukraine — EU Direct",
        postalCode: "01001",
        country: "UA",
        full: "9 Kostolna Street, Kyiv, 01001, Ukraine (EU Direct • 0% EU Duty)",
      }
    : {
        street: "4525 San Fernando Rd, Unit H",
        city: "Glendale",
        state: "CA",
        postalCode: "91204",
        country: "US",
        full: "4525 San Fernando Rd, Unit H, Glendale, CA 91204, USA",
      },
  hours: IS_UKRAINE
    ? "Пн–Сб 9:00–19:00 EET (Київ)"
    : IS_EUROPE
    ? "Monday – Friday, 9:00 – 18:00 CET"
    : "Monday – Friday, 9:00 AM – 6:00 PM PST",
  youtubeChannelUrl: "https://www.youtube.com/channel/UCwsC2K28uWYijzAKnZljzsw",
  youtubeHandle: "@evminoviusa",
  instagramUrl: "https://www.instagram.com/evminovusa",
  instagramHandle: "@evminovusa",
  videos: {
    methodDemo: {
      id: "GDLVNWynWF0",
      title: "Evminov Method Official Spine Decompression & Exercise Demonstration",
      duration: "PT4M15S",
      durationSeconds: 255,
      uploadDate: "2025-09-01T12:00:00+00:00",
      thumbnail: "/images/products/board-studio-incline.jpg",
    },
    wallMounting: {
      id: "fP-biAHusGs",
      title: IS_EUROPE
        ? "Evminov Board Brick, Concrete & Wood Stud Wall Mounting Guide"
        : "Evminov Board 16-Inch US Wood Stud Wall Mounting & Setup Guide",
      duration: "PT3M40S",
      durationSeconds: 220,
      uploadDate: "2025-09-01T12:00:00+00:00",
      thumbnail: "/images/authentic/home-3piece-ladder-stand.jpg",
    },
  },
  compliance: {
    classification: "General Wellness & Spine Conditioning Equipment (HTS 9506.91.0030)",
    hsaFsaNote: REGION_CONFIG.hsaFsaNote,
    hsaEstimatedSavingsRate: 0.3,
    trialDays: 60,
    warrantyYears: 1,
    patentsSummary: "US Patent 6,869,387 B2 • European Patent EP 1 038 512 B1 • WIPO WO 1999/043288 • UA Patent 27976 / 28849A",
  },
  socialProfiles: [
    "https://www.youtube.com/channel/UCwsC2K28uWYijzAKnZljzsw",
    "https://www.instagram.com/evminovusa",
    "https://t.me/evminovusa",
    "https://evminov.com/",
    "https://evminov.od.ua/",
    "https://evminovusa.com/",
    "https://evminovcanada.com/",
    "https://evminov.shop/",
    "https://evminovsboard.kyiv.ua/",
  ],
  indexNowKey: "e7f4b29c1a8345d0b6e9c2f1a8d7304b",
} as const;
