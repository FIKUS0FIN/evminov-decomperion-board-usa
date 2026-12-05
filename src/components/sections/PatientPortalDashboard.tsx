"use client";

import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  Activity,
  Award,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  FileText,
  LogOut,
  Mail,
  Package,
  Pause,
  Phone,
  Play,
  Printer,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Sliders,
  Sparkles,
  User,
} from "lucide-react";
import { Locale } from "@/i18n/types";
import { AUTH_UI_COPY } from "@/i18n/locales/auth";
import { AuthCard } from "@/components/auth/AuthCard";
import { OrderEvent, OrderRecord, useAuth } from "@/components/auth/useAuth";
import { MarketplaceOrderHub } from "@/components/portal/MarketplaceOrderHub";
import { TelegramIcon } from "@/components/ui/TelegramIcon";
import {
  getPortalUiCopy,
  LOCALIZED_CONTRAINDICATIONS,
} from "@/i18n/locales/portal";
import {
  CALCULATOR_COPY,
  getLocalizedProduct,
} from "@/i18n/locales/catalog";
import { getLocalizedExercises } from "@/i18n/locales/faq-and-exercises";
import { IS_CANADA, IS_EUROPE, IS_UKRAINE } from "@/lib/region-config";
import { SITE_CONFIG } from "@/lib/site-config";
import { getLocalizedHref } from "@/lib/url";
import { ConditionGoal, recommendIncline } from "@/lib/physics";
import { PRODUCTS } from "@/data/products";
import { EvminovBrandLockup } from "@/components/brand/EvminovLogo";
import { TurnstileWidget } from "@/components/ui/TurnstileWidget";
import { LiteYouTube } from "@/components/ui/LiteYouTube";
import { sendGTMEvent, trackLeadEvent } from "@/lib/gtm";

type PortalTab = "orders" | "routine" | "documents" | "warranty" | "profile";

interface ComfortEntry {
  id: string;
  dateLabel: string;
  angle: number;
  minutes: number;
  beforeScore: number;
  afterScore: number;
  note: string;
}

interface PortalTrainingState {
  completedDays: number[];
  mountChecklist: string[];
  comfortLog: ComfortEntry[];
}

const STORAGE_KEY = "evminov_portal_state_v1";
const STORAGE_EVENT = "evminov-portal-storage-update";

const DEFAULT_TRAINING_STATE: PortalTrainingState = {
  completedDays: [],
  mountChecklist: [],
  comfortLog: [],
};

function subscribePortalStore(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const onStorage = (e: StorageEvent) => {
    if (!e.key || e.key === STORAGE_KEY) callback();
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(STORAGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(STORAGE_EVENT, callback);
  };
}

function getPortalSnapshot(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function getServerPortalSnapshot(): string | null {
  return null;
}

function writeTrainingState(next: PortalTrainingState) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(STORAGE_EVENT));
  } catch {
    // ignore private browsing quota limits
  }
}

interface PortalCopy {
  badge: string;
  h1: string;
  subtitle: string;
  ordersCountLabel: string;
  warrantyActiveLabel: string;
  warrantyPendingLabel: string;
  activeWarrantiesTitle: string;
  activeWarrantiesEmpty: string;
  lmnBuilderCta: string;
  tabs: Record<PortalTab, string>;
}

const PORTAL_COPY: Record<Locale, PortalCopy> = {
  en: {
    badge: "ESTABLISHED 1996 • CUSTOMER & PATIENT PORTAL",
    h1: IS_EUROPE
      ? "Evminov Europe Customer & Patient Portal"
      : IS_CANADA
      ? "Evminov Canada Customer & Patient Portal"
      : "Evminov Customer & Patient Portal",
    subtitle: IS_EUROPE
      ? "Track your EU order, chat with our specialist, link EV-... references, time your daily sessions, download itemized EUR invoices (HS 9506.91), and manage your 1-year warranty."
      : IS_CANADA
      ? "Track your order, chat with our specialist, link EV-... references, time your daily sessions, download Extended Health / CRA Line 33099 receipts, and manage your 1-year warranty."
      : "Track your order, chat with our specialist, link EV-... references, time your daily sessions, download HSA/FSA tax documentation, and manage your 1-year warranty.",
    ordersCountLabel: "Orders",
    warrantyActiveLabel: "Warranty Covered",
    warrantyPendingLabel: "Warranty Ready",
    activeWarrantiesTitle: "Registered Warranties & Eligible Orders",
    activeWarrantiesEmpty: "Register your 1-year structural warranty below using your order reference or serial number.",
    lmnBuilderCta: IS_EUROPE
      ? "Open EUR Invoice & Doctor Note Helper →"
      : IS_CANADA
      ? "Open CRA / Benefits Guide →"
      : "Open Interactive LMN Tax Builder →",
    tabs: {
      orders: "Orders & Chat",
      routine: "Training & Timer",
      documents: IS_EUROPE
        ? "Mounting & EUR Invoice"
        : IS_CANADA
        ? "Mounting & CRA Kit"
        : "Mounting & HSA Kit",
      warranty: "Warranty & Support",
      profile: "Profile & Address",
    },
  },
  es: {
    badge: "DESDE 1996 • PORTAL DE CLIENTE Y PACIENTE",
    h1: IS_EUROPE
      ? "Portal Evminov Europa"
      : IS_CANADA
      ? "Portal Evminov Canadá"
      : "Portal de Cliente y Paciente Evminov",
    subtitle: IS_EUROPE
      ? "Sigue tu pedido en Europa, chatea con un especialista, vincula tu código EV-..., usa el temporizador diario, descarga tu factura EUR y gestiona tu garantía."
      : IS_CANADA
      ? "Sigue tu pedido en vivo, chatea con un especialista, vincula tu código EV-..., usa el temporizador diario, imprime recibos Extended Health / CRA y registra tu garantía."
      : "Sigue tu pedido en vivo, chatea con un especialista, vincula tu código EV-..., usa el temporizador diario, imprime documentos HSA/FSA y registra tu garantía.",
    ordersCountLabel: "Pedidos",
    warrantyActiveLabel: "Garantía Activa",
    warrantyPendingLabel: "Garantía Lista",
    activeWarrantiesTitle: "Garantías Registradas y Pedidos Cubiertos",
    activeWarrantiesEmpty: "Registra tu garantía estructural de 1 año abajo con tu número de pedido.",
    lmnBuilderCta: "Abrir Constructor de LMN →",
    tabs: {
      orders: "Pedidos y Chat",
      routine: "Entrenamiento y Timer",
      documents: IS_EUROPE
        ? "Montaje y Factura EUR"
        : IS_CANADA
        ? "Montaje y Kit CRA"
        : "Montaje y Kit HSA",
      warranty: "Garantía y Soporte",
      profile: "Perfil y Dirección",
    },
  },
  fr: {
    badge: "FONDÉ EN 1996 • PORTAIL CLIENT & PATIENT",
    h1: IS_EUROPE
      ? "Portail Client & Patient Evminov Europe"
      : IS_CANADA
      ? "Portail Client & Patient Evminov Canada"
      : "Portail Client & Patient Evminov",
    subtitle: IS_EUROPE
      ? "Suivez vos commandes en Europe, échangez avec notre spécialiste, liez une référence EV-..., chronométrez vos séances, téléchargez vos factures EUR et activez votre garantie 1 an."
      : IS_CANADA
      ? "Suivez vos commandes, discutez avec votre spécialiste, liez une référence EV-..., chronométrez vos séances, imprimez vos reçus Assurance / ARC et activez votre garantie 1 an."
      : "Suivez vos commandes, discutez avec votre spécialiste, liez une référence EV-..., chronométrez vos séances, imprimez vos justificatifs HSA/FSA et activez votre garantie 1 an.",
    ordersCountLabel: "Commandes",
    warrantyActiveLabel: "Garantie Active",
    warrantyPendingLabel: "Garantie Prête",
    activeWarrantiesTitle: "Garanties Enregistrées & Commandes Couvertes",
    activeWarrantiesEmpty: "Enregistrez votre garantie structurelle de 1 an ci-dessous avec votre référence.",
    lmnBuilderCta: IS_EUROPE
      ? "Préparer Facture EUR / Mutuelle →"
      : IS_CANADA
      ? "Ouvrir le Guide Assurance / ARC →"
      : "Ouvrir l'Assistant LMN →",
    tabs: {
      orders: "Commandes & Chat",
      routine: "Séances & Minuteur",
      documents: IS_EUROPE
        ? "Montage & Facture EUR"
        : IS_CANADA
        ? "Montage & Kit ARC"
        : "Montage & Kit HSA",
      warranty: "Garantie & Support",
      profile: "Profil & Adresse",
    },
  },
  de: {
    badge: "GEGRÜNDET 1996 • KUNDEN- & PATIENTENPORTAL",
    h1: IS_EUROPE
      ? "Evminov Europa Kunden- & Patientenportal"
      : IS_CANADA
      ? "Evminov Kanada Kunden- & Patientenportal"
      : "Evminov Kunden- & Patientenportal",
    subtitle: IS_EUROPE
      ? "EU-Bestellungen verfolgen, mit Beratern chatten, EV-... verknüpfen, Training timen, EUR-Rechnung drucken und 1-Jahres-Garantie aktivieren."
      : IS_CANADA
      ? "Bestellungen verfolgen, mit Beratern chatten, EV-... verknüpfen, Training timen, Extended-Health-/CRA-Belege drucken und 1-Jahres-Garantie aktivieren."
      : "Bestellungen verfolgen, mit Beratern chatten, EV-... verknüpfen, Training timen, HSA/FSA-Unterlagen drucken und 1-Jahres-Garantie aktivieren.",
    ordersCountLabel: "Bestellungen",
    warrantyActiveLabel: "Garantie Aktiv",
    warrantyPendingLabel: "Garantie Bereit",
    activeWarrantiesTitle: "Registrierte Garantien & Abgedeckte Bestellungen",
    activeWarrantiesEmpty: "Registrieren Sie unten Ihre 1-Jahres-Garantie mit Ihrer Bestellreferenz.",
    lmnBuilderCta: "Interaktiven LMN-Generator öffnen →",
    tabs: {
      orders: "Bestellungen & Chat",
      routine: "Training & Timer",
      documents: IS_EUROPE
        ? "Montage & EUR-Rechnung"
        : IS_CANADA
        ? "Montage & CRA-Kit"
        : "Montage & HSA-Kit",
      warranty: "Garantie & Support",
      profile: "Profil & Adresse",
    },
  },
  pl: {
    badge: "OD 1996 ROKU • PORTAL KLIENTA I PACJENTA",
    h1: IS_EUROPE
      ? "Portal Klienta Evminov Europa"
      : IS_CANADA
      ? "Portal Klienta Evminov Kanada"
      : "Portal Klienta i Pacjenta Evminov",
    subtitle: IS_EUROPE
      ? "Śledź przesyłkę w Polsce i UE, rozmawiaj ze specjalistą, powiąż kod EV-..., mierz czas sesji, pobieraj faktury imienne EUR i zarządzaj 1-roczną gwarancją."
      : IS_CANADA
      ? "Śledź zamówienie, pisz ze specjalistą, powiąż kod EV-..., mierz czas sesji, pobieraj rachunki Extended Health / CRA i zarządzaj 1-roczną gwarancją."
      : "Śledź zamówienie, pisz ze specjalistą, powiąż kod EV-..., mierz czas sesji, pobieraj dokumenty HSA/FSA i zarządzaj 1-roczną gwarancją.",
    ordersCountLabel: "Zamówienia",
    warrantyActiveLabel: "Gwarancja Aktywna",
    warrantyPendingLabel: "Gwarancja Gotowa",
    activeWarrantiesTitle: "Zarejestrowane Gwarancje i Objęte Zamówienia",
    activeWarrantiesEmpty: "Zarejestruj poniżej 1-roczną gwarancję konstrukcyjną za pomocą numeru zamówienia lub numeru seryjnego.",
    lmnBuilderCta: IS_EUROPE
      ? "Otwórz Generator Faktury / Zaświadczenia →"
      : IS_CANADA
      ? "Otwórz Przewodnik CRA / Ubezpieczenie →"
      : "Otwórz Generator Podatkowy LMN →",
    tabs: {
      orders: "Zamówienia i Czat",
      routine: "Trening i Timer",
      documents: IS_EUROPE
        ? "Montaż i Faktura EUR"
        : IS_CANADA
        ? "Montaż i CRA"
        : "Montaż i HSA/FSA",
      warranty: "Gwarancja i Pomoc",
      profile: "Profil i Adres",
    },
  },
  nl: {
    badge: "SINDS 1996 • KLANTEN- & PATIËNTENPORTAAL",
    h1: IS_EUROPE
      ? "Evminov Europa Klanten- & Patiëntenportaal"
      : IS_CANADA
      ? "Evminov Canada Klanten- & Patiëntenportaal"
      : "Evminov Klanten- & Patiëntenportaal",
    subtitle: IS_EUROPE
      ? "Volg uw EU-bestelling, chat met onze specialist, koppel EV-..., time uw sessies, download gespecificeerde EUR-facturen en beheer uw 1-jaar garantie."
      : IS_CANADA
      ? "Volg uw bestelling, chat met onze specialist, koppel EV-..., time uw dagelijkse sessies, download Extended Health / CRA-bonnen en beheer uw 1-jaar garantie."
      : "Volg uw bestelling, chat met onze specialist, koppel EV-..., time uw dagelijkse sessies, download HSA/FSA-documentatie en beheer uw 1-jaar garantie.",
    ordersCountLabel: "Bestellingen",
    warrantyActiveLabel: "Garantie Actief",
    warrantyPendingLabel: "Garantie Gereed",
    activeWarrantiesTitle: "Geregistreerde Garanties & Gedekte Bestellingen",
    activeWarrantiesEmpty: "Registreer hieronder uw structurele garantie van 1 jaar met uw bestelreferentie of serienummer.",
    lmnBuilderCta: IS_EUROPE
      ? "Open EUR-Factuur & Vitaliteitshulp →"
      : IS_CANADA
      ? "Open CRA / Verzekeringsgids →"
      : "Open Interactieve LMN-Bouwer →",
    tabs: {
      orders: "Bestellingen & Chat",
      routine: "Training & Timer",
      documents: IS_EUROPE
        ? "Montage & EUR-Factuur"
        : IS_CANADA
        ? "Montage & CRA-Kit"
        : "Montage & HSA-Kit",
      warranty: "Garantie & Support",
      profile: "Profiel & Adres",
    },
  },
  uk: {
    badge: "ЗАСНОВАНО 1996 • КАБІНЕТ КЛІЄНТА ТА ПАЦІЄНТА",
    h1: IS_UKRAINE
      ? "Кабінет Клієнта Evminov Україна"
      : IS_EUROPE
      ? "Кабінет Клієнта Evminov Європа"
      : IS_CANADA
      ? "Кабінет Клієнта Evminov Канада"
      : "Кабінет Клієнта та Пацієнта Євмінова",
    subtitle: IS_UKRAINE
      ? "Відстежуйте доставку Новою Поштою, спілкуйтеся з менеджером, прив'язуйте код EV-..., запускайте таймер занять, завантажуйте квитанцію (UAH) та керуйте гарантією."
      : IS_EUROPE
      ? "Відстежуйте доставку по ЄС, спілкуйтеся з оператором, прив'язуйте код EV-..., запускайте таймер занять, завантажуйте інвойс EUR та керуйте гарантією."
      : IS_CANADA
      ? "Відстежуйте замовлення, переписуйтеся з оператором, прив'язуйте код EV-..., запускайте таймер занять, друкуйте чеки Extended Health / CRA та керуйте гарантією."
      : "Відстежуйте замовлення, переписуйтеся з оператором, прив'язуйте код EV-..., запускайте таймер занять, друкуйте пакет HSA/FSA та керуйте гарантією.",
    ordersCountLabel: "Замовлення",
    warrantyActiveLabel: "Гарантія активна",
    warrantyPendingLabel: "Гарантія 1 рік",
    activeWarrantiesTitle: "Зареєстровані гарантії та покриті замовлення",
    activeWarrantiesEmpty: "Активуйте офіційну 1-річну гарантію нижче за номером вашого замовлення або серійним номером.",
    lmnBuilderCta: IS_UKRAINE
      ? "Оформити нове замовлення →"
      : IS_EUROPE
      ? "Створити іменний інвойс EUR →"
      : IS_CANADA
      ? "Гід для CRA / страховки →"
      : "Відкрити конструктор довідки LMN →",
    tabs: {
      orders: "Замовлення та Чат",
      routine: "Тренування і Таймер",
      documents: IS_UKRAINE
        ? "Монтаж та Гарантія"
        : IS_EUROPE
        ? "Монтаж та Інвойс EUR"
        : IS_CANADA
        ? "Монтаж і CRA"
        : "Монтаж і HSA/FSA",
      warranty: "Гарантія та Підтримка",
      profile: "Профіль та Адреса",
    },
  },
  ru: {
    badge: "ОСНОВАНО В 1996 • КАБИНЕТ КЛИЕНТА И ПАЦИЕНТА",
    h1: IS_UKRAINE
      ? "Кабинет Клиента Evminov Украина"
      : IS_EUROPE
      ? "Кабинет Клиента Evminov Европа"
      : IS_CANADA
      ? "Кабинет Клиента Evminov Канада"
      : "Кабинет Клиента и Пациента Евминова",
    subtitle: IS_UKRAINE
      ? "Отслеживайте доставку Новой Почтой, общайтесь со специалистом, привязывайте код EV-..., запускайте таймер тренировок, печатайте квитанцию (UAH) и управляйте гарантией."
      : IS_EUROPE
      ? "Отслеживайте доставку по ЕС, общайтесь со специалистом, привязывайте код EV-..., запускайте таймер тренировок, печатайте инвойс EUR и управляйте гарантией."
      : IS_CANADA
      ? "Отслеживайте заказ, общайтесь с оператором, привязывайте код EV-..., запускайте таймер тренировок, печатайте чеки Extended Health / CRA и управляйте гарантией."
      : "Отслеживайте заказ, общайтесь с оператором, привязывайте код EV-..., запускайте таймер тренировок, печатайте пакет HSA/FSA и управляйте гарантией.",
    ordersCountLabel: "Заказы",
    warrantyActiveLabel: "Гарантия активна",
    warrantyPendingLabel: "Гарантия 1 год",
    activeWarrantiesTitle: "Зарегистрированные гарантии и покрытые заказы",
    activeWarrantiesEmpty: "Активируйте официальную 1-летнюю гарантию ниже по номеру заказа или серийному номеру.",
    lmnBuilderCta: IS_UKRAINE
      ? "Оформить новый заказ →"
      : IS_EUROPE
      ? "Создать именной инвойс EUR →"
      : IS_CANADA
      ? "Гид для CRA / страховки →"
      : "Открыть конструктор справки LMN →",
    tabs: {
      orders: "Заказы и Чат",
      routine: "Тренировки и Таймер",
      documents: IS_UKRAINE
        ? "Монтаж и Гарантия"
        : IS_EUROPE
        ? "Монтаж и Инвойс EUR"
        : IS_CANADA
        ? "Монтаж и CRA"
        : "Монтаж и HSA/FSA",
      warranty: "Гарантия и Поддержка",
      profile: "Профиль и Адрес",
    },
  },
};

const GOAL_KEYS: ConditionGoal[] = [
  "hernia",
  "sciatica",
  "posture",
  "athlete",
  "pediatric",
];

export function PatientPortalDashboard({ lang }: { lang: Locale }) {
  const copy = PORTAL_COPY[lang];
  const ui = getPortalUiCopy(lang);
  const authCopy = AUTH_UI_COPY[lang];
  const calcCopy = CALCULATOR_COPY[lang];
  const contra = LOCALIZED_CONTRAINDICATIONS[lang];

  const { user, setUser, loading: authLoading, googleOAuthEnabled, logout } = useAuth();
  const [myOrders, setMyOrders] = useState<OrderRecord[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(false);

  const loadMyOrders = useCallback(async () => {
    if (!user) {
      setMyOrders([]);
      return;
    }
    setOrdersLoading(true);
    try {
      const res = await fetch("/api/orders/my", { credentials: "include" });
      if (res.ok) {
        const data = (await res.json()) as { orders?: OrderRecord[] };
        setMyOrders(data.orders || []);
      }
    } catch {
      // keep prior state on transient failure
    } finally {
      setOrdersLoading(false);
    }
  }, [user]);

  useEffect(() => {
    void loadMyOrders();
  }, [loadMyOrders]);

  const purchaseOrders = useMemo(
    () => myOrders.filter((o) => o.mode !== "warranty_registration"),
    [myOrders]
  );
  const warrantyRecords = useMemo(
    () => myOrders.filter((o) => o.mode === "warranty_registration"),
    [myOrders]
  );

  const primaryOrder = purchaseOrders[0] || null;
  const hasActiveWarrantyCoverage =
    warrantyRecords.length > 0 ||
    purchaseOrders.some((o) =>
      ["paid", "in_production", "shipped", "delivered"].includes(o.status)
    );

  const rawStored = useSyncExternalStore(
    subscribePortalStore,
    getPortalSnapshot,
    getServerPortalSnapshot
  );

  const trainingState: PortalTrainingState = useMemo(() => {
    if (!rawStored) return DEFAULT_TRAINING_STATE;
    try {
      const parsed = JSON.parse(rawStored) as Partial<PortalTrainingState>;
      return {
        completedDays: Array.isArray(parsed.completedDays) ? parsed.completedDays : [],
        mountChecklist: Array.isArray(parsed.mountChecklist) ? parsed.mountChecklist : [],
        comfortLog: Array.isArray(parsed.comfortLog) ? parsed.comfortLog : [],
      };
    } catch {
      return DEFAULT_TRAINING_STATE;
    }
  }, [rawStored]);

  const [activeTab, setActiveTab] = useState<PortalTab>("orders");

  useEffect(() => {
    const tabParam = new URLSearchParams(window.location.search).get("tab");
    if (
      tabParam === "orders" ||
      tabParam === "routine" ||
      tabParam === "documents" ||
      tabParam === "warranty" ||
      tabParam === "profile"
    ) {
      setActiveTab(tabParam);
    }
  }, []);

  // Training & Timer state
  const [presetMinutes, setPresetMinutes] = useState(10);
  const [secondsLeft, setSecondsLeft] = useState(600);
  const [timerRunning, setTimerRunning] = useState(false);
  const [sessionCompletedBanner, setSessionCompletedBanner] = useState(false);
  const [goal, setGoal] = useState<ConditionGoal>("hernia");
  const [angle, setAngle] = useState(15);
  const [beforeScore, setBeforeScore] = useState(6);
  const [afterScore, setAfterScore] = useState(3);
  const [comfortNote, setComfortNote] = useState("");

  // Optional custom print overrides if user hasn't linked an order yet
  const [customDocOrderRef, setCustomDocOrderRef] = useState("");

  // Warranty form state
  const [warrantyModel, setWarrantyModel] = useState(PRODUCTS[0].slug);
  const [warrantyFinish, setWarrantyFinish] = useState("Light Natural Pine");
  const [warrantyName, setWarrantyName] = useState("");
  const [warrantyEmail, setWarrantyEmail] = useState("");
  const [warrantyOrderRef, setWarrantyOrderRef] = useState("");
  const [warrantyState, setWarrantyState] = useState("");
  const [warrantyBusy, setWarrantyBusy] = useState(false);
  const [warrantyRefResult, setWarrantyRefResult] = useState<string | null>(null);
  const [warrantyError, setWarrantyError] = useState<string | null>(null);
  const [warrantyHoneypot, setWarrantyHoneypot] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileResetKey, setTurnstileResetKey] = useState(0);
  const mountedAtRef = useRef<number>(0);

  useEffect(() => {
    mountedAtRef.current = Date.now();
  }, []);

  const inclineRec = recommendIncline(goal);
  const completedCount = trainingState.completedDays.length;
  const progressPct = Math.min(100, Math.round((completedCount / 30) * 100));

  useEffect(() => {
    if (!timerRunning) return;
    const interval = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          setSessionCompletedBanner(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [timerRunning]);

  const selectTimerPreset = (minutes: number) => {
    setTimerRunning(false);
    setSessionCompletedBanner(false);
    setPresetMinutes(minutes);
    setSecondsLeft(minutes * 60);
  };

  const toggleDay = (day: number) => {
    const exists = trainingState.completedDays.includes(day);
    const nextDays = exists
      ? trainingState.completedDays.filter((d) => d !== day)
      : [...trainingState.completedDays, day].sort((a, b) => a - b);
    writeTrainingState({ ...trainingState, completedDays: nextDays });
  };

  const markNextDayComplete = () => {
    for (let d = 1; d <= 30; d++) {
      if (!trainingState.completedDays.includes(d)) {
        writeTrainingState({
          ...trainingState,
          completedDays: [...trainingState.completedDays, d].sort((a, b) => a - b),
        });
        setSessionCompletedBanner(false);
        return;
      }
    }
  };

  const toggleMountStep = (id: string) => {
    const exists = trainingState.mountChecklist.includes(id);
    const next = exists
      ? trainingState.mountChecklist.filter((item) => item !== id)
      : [...trainingState.mountChecklist, id];
    writeTrainingState({ ...trainingState, mountChecklist: next });
  };

  const handleAddComfortLog = (e: React.FormEvent) => {
    e.preventDefault();
    const dateLabel = new Date().toLocaleDateString(lang, {
      month: "short",
      day: "numeric",
    });
    const entry: ComfortEntry = {
      id: `log-${trainingState.comfortLog.length + 1}-${angle}`,
      dateLabel,
      angle,
      minutes: presetMinutes,
      beforeScore,
      afterScore,
      note: comfortNote.trim() || ui.defaultLogNote(presetMinutes, angle),
    };
    writeTrainingState({
      ...trainingState,
      comfortLog: [entry, ...trainingState.comfortLog].slice(0, 12),
    });
    setComfortNote("");
    sendGTMEvent("portal_comfort_logged", { angle, delta: beforeScore - afterScore });
  };

  const effectiveWarrantyModel =
    warrantyModel || primaryOrder?.product_slug || PRODUCTS[0].slug;
  const effectiveWarrantyName = (warrantyName || user?.name || "").trim();
  const effectiveWarrantyEmail = (warrantyEmail || user?.email || "").trim();
  const effectiveWarrantyOrderRef = (
    warrantyOrderRef ||
    primaryOrder?.order_ref ||
    ""
  ).trim();
  const effectiveWarrantyState = (
    warrantyState ||
    primaryOrder?.state_or_country ||
    user?.shippingState ||
    (IS_UKRAINE
      ? "Київ, Україна"
      : IS_EUROPE
      ? "Berlin, Germany"
      : IS_CANADA
      ? "Ontario, Canada"
      : "California, USA")
  ).trim();

  const handleRegisterWarranty = async (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !effectiveWarrantyEmail ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(effectiveWarrantyEmail)
    ) {
      setWarrantyError(ui.warrantyInvalidEmail);
      return;
    }

    setWarrantyBusy(true);
    setWarrantyError(null);
    const selectedProduct =
      PRODUCTS.find((p) => p.slug === effectiveWarrantyModel) || PRODUCTS[0];

    try {
      const res = await fetch("/api/submit-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "warranty_registration",
          name: effectiveWarrantyName || ui.defaultOwnerName,
          email: effectiveWarrantyEmail,
          product: selectedProduct.slug,
          productName: selectedProduct.name,
          finish: warrantyFinish,
          stateOrCountry: effectiveWarrantyState,
          notes: `1-Year Structural Frame Warranty Registration | Order/Serial Ref: ${
            effectiveWarrantyOrderRef || "Pending Verification"
          }`,
          lang,
          website: warrantyHoneypot,
          dwellMs: mountedAtRef.current > 0 ? Date.now() - mountedAtRef.current : 1500,
          ...(turnstileToken ? { turnstileToken } : {}),
        }),
      });
      const json = (await res.json()) as {
        ok?: boolean;
        orderRef?: string;
        error?: string;
      };
      if (!res.ok || !json.ok) {
        throw new Error(json.error || ui.warrantyErrorFallback);
      }
      setWarrantyRefResult(json.orderRef || "EV-WARRANTY-OK");
      trackLeadEvent({
        specificEvent: "warranty_registered",
        leadChannel: "warranty",
        leadTier: "medium",
        productSlug: selectedProduct.slug,
        locale: lang,
      });
      void loadMyOrders();
    } catch (err) {
      setWarrantyError(err instanceof Error ? err.message : ui.warrantyNetError);
    } finally {
      setWarrantyBusy(false);
      setTurnstileResetKey((prev) => prev + 1);
    }
  };

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const ss = String(secondsLeft % 60).padStart(2, "0");
  const featuredExercises = getLocalizedExercises(lang).slice(0, 6);

  // UNAUTHENTICATED GATE
  if (authLoading || !user) {
    return (
      <div className="bg-slate-50/70 pb-20">
        <section className="no-print border-b border-slate-200 bg-gradient-to-br from-[#0B1628] via-[#0B1F3A] to-[#0E2949] text-white">
          <div className="mx-auto max-w-7xl px-4 py-10 md:py-14">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-emerald-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>{copy.badge}</span>
                </div>
                <h1 className="mt-4 font-display text-3xl font-black tracking-tight text-white sm:text-4xl md:text-5xl">
                  {copy.h1}
                </h1>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                  {copy.subtitle}
                </p>
                <div className="mt-6 flex flex-wrap gap-3 text-xs font-semibold text-slate-200">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                    {ui.heroPills[0]}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-sky-400" />
                    {ui.heroPills[1]}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-amber-300" />
                    {ui.heroPills[2]}
                  </span>
                </div>
              </div>
              <div className="lg:col-span-5">
                {authLoading ? (
                  <div className="flex min-h-[420px] items-center justify-center rounded-3xl border border-white/15 bg-white/10 p-10 text-center text-sm font-semibold text-slate-200 backdrop-blur-md">
                    {authCopy.loadingSession}
                  </div>
                ) : (
                  <AuthCard
                    lang={lang}
                    context="portal"
                    returnTo={getLocalizedHref("/portal/", lang)}
                    googleOAuthEnabled={googleOAuthEnabled}
                    onAuthenticated={(authedUser) => setUser(authedUser)}
                  />
                )}
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  const tabItems: Array<{
    id: PortalTab;
    label: string;
    icon: typeof Activity;
    badge?: number;
  }> = [
    {
      id: "orders",
      label: copy.tabs.orders,
      icon: Package,
      badge: purchaseOrders.length > 0 ? purchaseOrders.length : undefined,
    },
    { id: "routine", label: copy.tabs.routine, icon: Clock },
    { id: "documents", label: copy.tabs.documents, icon: FileText },
    { id: "warranty", label: copy.tabs.warranty, icon: ShieldCheck },
    { id: "profile", label: copy.tabs.profile, icon: User },
  ];

  const documentOrderRef =
    primaryOrder?.order_ref ||
    customDocOrderRef.trim().toUpperCase() ||
    "____________________________";

  return (
    <div className="bg-slate-50/70 pb-20">
      {/* Unified Slim Workspace Header (Zero duplicate forms) */}
      <section className="no-print border-b border-slate-200 bg-gradient-to-r from-[#0B1628] via-[#0B1F3A] to-[#0E2949] text-white">
        <div className="mx-auto max-w-7xl px-4 py-6 md:py-7">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-wider text-emerald-300">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                <span>{copy.badge}</span>
              </div>
              <h1 className="mt-1 font-display text-2xl font-black tracking-tight sm:text-3xl">
                {user.name || user.email}
              </h1>
              <p className="mt-0.5 text-xs text-slate-300">{user.email}</p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 text-xs">
              <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/[0.06] px-4 py-2">
                <div>
                  <span className="block text-[10px] uppercase text-slate-400">
                    {copy.ordersCountLabel}
                  </span>
                  <strong className="text-sm font-black text-white">
                    {purchaseOrders.length}
                  </strong>
                </div>
                <div className="h-6 w-px bg-white/15" />
                <div>
                  <span className="block text-[10px] uppercase text-slate-400">
                    30-Day
                  </span>
                  <strong className="text-sm font-black text-emerald-400">
                    {completedCount}/30
                  </strong>
                </div>
                <div className="h-6 w-px bg-white/15" />
                <div>
                  <span className="block text-[10px] uppercase text-slate-400">
                    1-Yr Frame
                  </span>
                  <strong className="text-xs font-extrabold text-sky-300">
                    {hasActiveWarrantyCoverage
                      ? copy.warrantyActiveLabel
                      : copy.warrantyPendingLabel}
                  </strong>
                </div>
              </div>

              {user.role === "admin" && (
                <Link
                  href="/admin/"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-amber-300 px-3.5 py-2.5 font-extrabold text-slate-950 transition hover:bg-amber-200"
                >
                  <ShieldCheck className="h-4 w-4" />
                  <span>{authCopy.adminPanelBtn}</span>
                </Link>
              )}
              <button
                type="button"
                onClick={() => void logout()}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2.5 font-bold text-white transition hover:bg-white/20"
              >
                <LogOut className="h-4 w-4" />
                <span>{authCopy.signOut}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky 5-Tab Navigation Bar */}
      <div className="no-print sticky top-[62px] z-30 border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4">
          <div
            role="tablist"
            aria-label={ui.tablistAria}
            className="no-scrollbar flex items-center gap-1.5 overflow-x-auto py-3"
          >
            {tabItems.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition sm:text-sm ${
                    active
                      ? "bg-[#0B1F3A] text-white shadow-sm"
                      : "bg-slate-100/80 text-slate-600 hover:bg-slate-200/70 hover:text-slate-950"
                  }`}
                >
                  <Icon
                    className={`h-4 w-4 ${active ? "text-emerald-400" : "text-slate-500"}`}
                  />
                  <span>{tab.label}</span>
                  {tab.badge !== undefined && (
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[10px] font-black ${
                        active
                          ? "bg-emerald-400 text-slate-950"
                          : "bg-slate-200 text-slate-800"
                      }`}
                    >
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Unified Workspace Body */}
      <div className="mx-auto max-w-7xl px-4 pt-6">
        {/* TAB 1: ORDERS, LINKING & LIVE CHAT */}
        {activeTab === "orders" && (
          <MarketplaceOrderHub
            lang={lang}
            user={user}
            view="orders"
            onUserUpdated={(nextUser) => setUser(nextUser)}
            orders={purchaseOrders}
            ordersLoading={ordersLoading}
            onRefreshOrders={() => void loadMyOrders()}
            onOrderClaimed={(claimedOrder) => {
              setMyOrders((prev) => {
                const exists = prev.some((o) => o.id === claimedOrder.id);
                return exists
                  ? prev.map((o) => (o.id === claimedOrder.id ? claimedOrder : o))
                  : [claimedOrder, ...prev];
              });
            }}
            onOrderEventAdded={(orderId: string, ev: OrderEvent) => {
              setMyOrders((prev) =>
                prev.map((ord) =>
                  ord.id === orderId
                    ? { ...ord, events: [...(ord.events || []), ev] }
                    : ord
                )
              );
            }}
          />
        )}

        {/* TAB 2: TRAINING, TIMER, COMFORT LOG & 30-DAY TRACKER */}
        {activeTab === "routine" && (
          <div className="space-y-8">
            <div className="grid gap-6 lg:grid-cols-12">
              {/* Session Timer */}
              <div className="rounded-3xl border border-slate-200 bg-[#0B1F3A] p-6 text-white shadow-lg md:p-8 lg:col-span-5">
                <p className="text-xs font-extrabold uppercase tracking-wider text-emerald-400">
                  {ui.timerEyebrow}
                </p>
                <h2 className="mt-1 font-display text-2xl font-black">{ui.timerHeading}</h2>
                <p className="mt-1 text-xs text-slate-300">
                  {ui.timerSubPre} {angle}°, {ui.timerSubPost}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {[8, 10, 12, 15].map((min) => (
                    <button
                      key={min}
                      type="button"
                      onClick={() => selectTimerPreset(min)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                        presetMinutes === min
                          ? "bg-emerald-500 text-slate-950"
                          : "bg-white/10 text-slate-200 hover:bg-white/20"
                      }`}
                    >
                      {min} {ui.minUnit}
                    </button>
                  ))}
                </div>

                <div className="my-7 flex items-center justify-center rounded-3xl border border-white/10 bg-black/30 py-8">
                  <span className="font-mono text-6xl font-black tracking-tight text-white">
                    {mm}:{ss}
                  </span>
                </div>

                {sessionCompletedBanner && (
                  <div className="mb-4 rounded-2xl border border-emerald-400/40 bg-emerald-500/20 p-3.5 text-xs text-emerald-100">
                    <p className="font-bold">{ui.sessionCompleteMsg}</p>
                    <button
                      type="button"
                      onClick={markNextDayComplete}
                      className="mt-2 rounded-lg bg-emerald-400 px-3 py-1.5 text-xs font-extrabold text-slate-950 hover:bg-emerald-300"
                    >
                      {ui.logNextDayBtn}
                    </button>
                  </div>
                )}

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      const nextRunning = !timerRunning;
                      setTimerRunning(nextRunning);
                      if (nextRunning) {
                        sendGTMEvent("portal_timer_start", {
                          minutes: presetMinutes,
                          angle,
                          locale: lang,
                        });
                      }
                    }}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-emerald-500 px-5 py-3 text-sm font-extrabold text-slate-950 transition hover:bg-emerald-400"
                  >
                    {timerRunning ? (
                      <>
                        <Pause className="h-4 w-4" /> {ui.pauseBtn}
                      </>
                    ) : (
                      <>
                        <Play className="h-4 w-4 fill-current" />{" "}
                        {secondsLeft === presetMinutes * 60
                          ? ui.startSessionBtn
                          : ui.resumeBtn}
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => selectTimerPreset(presetMinutes)}
                    aria-label={ui.resetAria}
                    className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-white transition hover:bg-white/20"
                  >
                    <RotateCcw className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Angle Calibration (Goal + Slider) & Comfort Log */}
              <div className="space-y-6 lg:col-span-7">
                <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-7">
                  <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-teal-700">
                    <Sliders className="h-4 w-4" />
                    <span>{ui.bioHeading}</span>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {GOAL_KEYS.map((goalKey) => (
                      <button
                        key={goalKey}
                        type="button"
                        onClick={() => {
                          setGoal(goalKey);
                          setAngle(recommendIncline(goalKey).startAngle);
                        }}
                        className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                          goal === goalKey
                            ? "bg-[#0B1F3A] text-white"
                            : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                        }`}
                      >
                        {calcCopy.goals[goalKey]}
                      </button>
                    ))}
                  </div>

                  <div className="mt-5">
                    <div className="flex justify-between text-xs font-bold text-slate-700">
                      <span>{ui.angleLabel}</span>
                      <span className="text-emerald-700">
                        {angle}° ({ui.recommendedWord}: {inclineRec.startAngle}°–
                        {inclineRec.maxAngle}°)
                      </span>
                    </div>
                    <input
                      type="range"
                      min={8}
                      max={30}
                      value={angle}
                      onChange={(e) => setAngle(Number(e.target.value))}
                      aria-label={ui.angleLabel}
                      className="mt-2 w-full accent-emerald-600"
                    />
                  </div>
                </div>

                {/* Before / After Comfort Log */}
                <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-7">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-teal-700">
                    {ui.logEyebrow}
                  </p>
                  <h2 className="mt-1 font-display text-xl font-black text-slate-950">
                    {ui.logHeading}
                  </h2>

                  <form onSubmit={handleAddComfortLog} className="mt-4 space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="rounded-2xl border border-slate-200 p-3.5">
                        <div className="flex justify-between text-xs font-bold text-slate-700">
                          <span>{ui.beforeLabel}</span>
                          <span className="text-amber-600">{beforeScore} / 10</span>
                        </div>
                        <input
                          type="range"
                          min={1}
                          max={10}
                          value={beforeScore}
                          onChange={(e) => setBeforeScore(Number(e.target.value))}
                          aria-label={ui.beforeLabel}
                          className="mt-2 w-full accent-amber-500"
                        />
                      </div>
                      <div className="rounded-2xl border border-slate-200 p-3.5">
                        <div className="flex justify-between text-xs font-bold text-slate-700">
                          <span>{ui.afterLabel}</span>
                          <span className="text-emerald-600">{afterScore} / 10</span>
                        </div>
                        <input
                          type="range"
                          min={1}
                          max={10}
                          value={afterScore}
                          onChange={(e) => setAfterScore(Number(e.target.value))}
                          aria-label={ui.afterLabel}
                          className="mt-2 w-full accent-emerald-600"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-2 sm:flex-row">
                      <input
                        type="text"
                        value={comfortNote}
                        onChange={(e) => setComfortNote(e.target.value)}
                        placeholder={ui.notePlaceholder}
                        aria-label={ui.notePlaceholder}
                        className="flex-1 rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-teal-600 focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#0B1F3A] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-teal-800"
                      >
                        <Activity className="h-4 w-4 text-emerald-400" />
                        {ui.saveEntryBtn}
                      </button>
                    </div>
                  </form>

                  {trainingState.comfortLog.length > 0 && (
                    <div className="mt-4 space-y-2">
                      {trainingState.comfortLog.slice(0, 4).map((entry) => (
                        <div
                          key={entry.id}
                          className="rounded-2xl border border-slate-200 bg-slate-50/80 p-3 text-xs"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2 font-bold text-slate-900">
                            <span>
                              {entry.dateLabel} • {entry.angle}° • {entry.minutes}{" "}
                              {ui.minUnit}
                            </span>
                            <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-emerald-800">
                              {ui.tensionWord}: {entry.beforeScore} → {entry.afterScore}
                            </span>
                          </div>
                          <p className="mt-1 text-slate-600">{entry.note}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* 30-Day Habit Tracker */}
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-teal-700">
                    {ui.trackerEyebrow}
                  </span>
                  <h2 className="mt-1 font-display text-2xl font-black text-slate-950">
                    {ui.trackerHeading}
                  </h2>
                  <p className="mt-1 text-sm text-slate-600">{ui.trackerSub}</p>
                </div>
                <div className="text-right">
                  <span className="font-display text-2xl font-black text-emerald-700">
                    {completedCount} / 30
                  </span>
                  <div className="mt-1 h-2 w-32 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-emerald-500 transition-all"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-5 gap-2.5 sm:grid-cols-6 md:grid-cols-10">
                {Array.from({ length: 30 }, (_, idx) => idx + 1).map((day) => {
                  const done = trainingState.completedDays.includes(day);
                  return (
                    <button
                      key={day}
                      type="button"
                      onClick={() => toggleDay(day)}
                      aria-pressed={done}
                      className={`flex flex-col items-center justify-center rounded-2xl border py-2.5 text-xs font-bold transition ${
                        done
                          ? "border-emerald-600 bg-emerald-600 text-white shadow-sm"
                          : "border-slate-200 bg-slate-50 text-slate-700 hover:border-teal-500 hover:bg-white"
                      }`}
                    >
                      <span className="text-[10px] opacity-80">{ui.dayWord}</span>
                      <span className="text-base font-black">{day}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Method Video + Starter Exercises */}
            <div className="grid gap-6 lg:grid-cols-12">
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-5">
                <h3 className="mb-3 font-display text-lg font-extrabold text-slate-950">
                  {ui.video1Heading}
                </h3>
                <LiteYouTube
                  videoId={SITE_CONFIG.videos.methodDemo.id}
                  title={ui.video1Heading}
                  thumbnail={SITE_CONFIG.videos.methodDemo.thumbnail}
                />
                <div className="mt-5 space-y-3">
                  {ui.flowSteps.map((st, idx) => (
                    <div
                      key={st.title}
                      className="flex gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5"
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#0B1F3A] text-xs font-black text-white">
                        {idx + 1}
                      </span>
                      <div>
                        <p className="text-xs font-extrabold text-slate-950">{st.title}</p>
                        <p className="mt-0.5 text-[11px] leading-relaxed text-slate-600">
                          {st.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-7">
                <h2 className="font-display text-xl font-black text-slate-950">
                  {ui.libraryHeading}
                </h2>
                <div className="mt-4 grid gap-4 md:grid-cols-2">
                  {featuredExercises.map((ex) => (
                    <article
                      key={ex.id}
                      className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
                    >
                      <div className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase text-teal-700">
                        <span>{ex.categoryLabel}</span>
                        <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-emerald-800">
                          {ex.angle} • {ex.duration}
                        </span>
                      </div>
                      <h3 className="mt-2 font-display text-base font-extrabold text-slate-950">
                        {ex.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                        {ex.description}
                      </p>
                      <ol className="mt-3 space-y-1 border-t border-slate-100 pt-3 text-xs text-slate-700">
                        {ex.steps.map((step, i) => (
                          <li key={step} className="flex gap-2">
                            <span className="font-bold text-teal-700">{i + 1}.</span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ol>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: MOUNTING CHECKLIST, TAX / BENEFITS SHEET & SAFETY */}
        {activeTab === "documents" && (
          <div className="space-y-8">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-6">
                <div>
                  <EvminovBrandLockup size={34} />
                  <p className="mt-2 text-xs font-semibold text-slate-500">
                    {SITE_CONFIG.address.full} • {SITE_CONFIG.phoneDisplay} •{" "}
                    {SITE_CONFIG.supportEmail}
                  </p>
                </div>
                <div className="no-print flex flex-wrap gap-2">
                  <Link
                    href={getLocalizedHref(
                      "/guides/hsa-fsa-spinal-decompression-lmn-guide/#lmn-builder",
                      lang
                    )}
                    className="inline-flex items-center gap-2 rounded-full border border-teal-300 bg-teal-50 px-4 py-2 text-xs font-bold text-teal-900 transition hover:bg-teal-100"
                  >
                    <span>{copy.lmnBuilderCta}</span>
                  </Link>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-2 rounded-full bg-[#0B1F3A] px-5 py-2 text-xs font-bold text-white transition hover:bg-teal-800"
                  >
                    <Printer className="h-4 w-4 text-emerald-400" />
                    <span>{ui.printBtn}</span>
                  </button>
                </div>
              </div>

              <div className="mt-6">
                <h2 className="font-display text-xl font-black text-slate-950">
                  {ui.hsaHeading}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {ui.hsaNote}
                </p>

                {!primaryOrder && (
                  <div className="no-print mt-4 max-w-sm">
                    <input
                      type="text"
                      value={customDocOrderRef}
                      onChange={(e) => setCustomDocOrderRef(e.target.value)}
                      placeholder="Optional EV-... reference for printout"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2 font-mono text-xs text-slate-950 focus:border-teal-600 focus:outline-none"
                    />
                  </div>
                )}

                <div className="mt-5 grid gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-5 text-xs sm:grid-cols-2">
                  <div>
                    <p className="font-bold uppercase text-slate-500">
                      {ui.ownerFieldLabel}
                    </p>
                    <p className="mt-0.5 text-sm font-extrabold text-slate-950">
                      {user.name || user.email}
                    </p>
                  </div>
                  <div>
                    <p className="font-bold uppercase text-slate-500">
                      {ui.orderFieldLabel}
                    </p>
                    <p className="mt-0.5 font-mono text-sm font-extrabold text-slate-950">
                      {documentOrderRef}
                    </p>
                  </div>
                  <div>
                    <p className="font-bold uppercase text-slate-500">
                      {ui.classFieldLabel}
                    </p>
                    <p className="mt-0.5 font-semibold text-slate-900">
                      {SITE_CONFIG.compliance.classification}
                    </p>
                  </div>
                  <div>
                    <p className="font-bold uppercase text-slate-500">
                      {ui.patentFieldLabel}
                    </p>
                    <p className="mt-0.5 font-semibold text-slate-900">
                      {SITE_CONFIG.compliance.patentsSummary}
                    </p>
                  </div>
                </div>

                <div className="mt-5 rounded-2xl border border-sky-200 bg-sky-50/70 p-4 text-xs leading-relaxed text-slate-700">
                  <p className="font-extrabold text-sky-950">{ui.hsaStepsTitle}</p>
                  <ol className="mt-2 list-decimal space-y-1 pl-4">
                    {ui.hsaSteps.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>

            <div className="no-print grid gap-6 lg:grid-cols-12">
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8 lg:col-span-7">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-teal-700">
                  <ClipboardCheck className="h-4 w-4" />
                  <span>{ui.mountEyebrow}</span>
                </div>
                <h2 className="mt-1 font-display text-2xl font-black text-slate-950">
                  {ui.mountHeading}
                </h2>

                <div className="mt-5 space-y-3">
                  {ui.mountSteps.map((step) => {
                    const checked = trainingState.mountChecklist.includes(step.id);
                    return (
                      <label
                        key={step.id}
                        className={`flex cursor-pointer items-start gap-3.5 rounded-2xl border p-4 transition ${
                          checked
                            ? "border-emerald-300 bg-emerald-50/60"
                            : "border-slate-200 bg-white hover:border-slate-300"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleMountStep(step.id)}
                          className="mt-1 h-4 w-4 rounded accent-emerald-600"
                        />
                        <div>
                          <p className="text-sm font-extrabold text-slate-950">
                            {step.title}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-slate-600">
                            {step.detail}
                          </p>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-5">
                <h3 className="mb-3 font-display text-lg font-extrabold text-slate-950">
                  {ui.video2Heading}
                </h3>
                <LiteYouTube
                  videoId={SITE_CONFIG.videos.wallMounting.id}
                  title={ui.video2Heading}
                  thumbnail={SITE_CONFIG.videos.wallMounting.thumbnail}
                />
              </div>
            </div>

            <div className="rounded-3xl border border-amber-200 bg-amber-50/60 p-6 md:p-8">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-800">
                <ShieldAlert className="h-4 w-4" />
                <span>{ui.safetyEyebrow}</span>
              </div>
              <h2 className="mt-1 font-display text-xl font-black text-slate-950">
                {ui.safetyHeading}
              </h2>

              <div className="mt-4 grid gap-6 text-xs text-slate-700 md:grid-cols-2">
                <div>
                  <p className="font-extrabold text-slate-950">{ui.doNotUseLabel}</p>
                  <ul className="mt-2 list-disc space-y-1.5 pl-4">
                    {contra.absolute.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="font-extrabold text-slate-950">{ui.clearanceLabel}</p>
                  <ul className="mt-2 list-disc space-y-1.5 pl-4">
                    {contra.precautions.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <p className="mt-4 font-extrabold text-slate-950">{ui.dailyChecksLabel}</p>
                  <ul className="mt-2 list-disc space-y-1.5 pl-4">
                    {contra.safetyRules.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: WARRANTY STATUS, REGISTRATION & SUPPORT */}
        {activeTab === "warranty" && (
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              {/* Active / Registered Warranties Panel */}
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="font-display text-lg font-black text-slate-950">
                  {copy.activeWarrantiesTitle}
                </h2>
                {warrantyRecords.length === 0 &&
                !purchaseOrders.some((o) =>
                  ["paid", "in_production", "shipped", "delivered"].includes(o.status)
                ) ? (
                  <p className="mt-2 text-xs text-slate-600">{copy.activeWarrantiesEmpty}</p>
                ) : (
                  <div className="mt-3 space-y-2.5">
                    {warrantyRecords.map((w) => (
                      <div
                        key={w.id}
                        className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-emerald-200 bg-emerald-50/70 px-4 py-3 text-xs"
                      >
                        <div>
                          <span className="font-mono font-black text-emerald-950">
                            {w.order_ref}
                          </span>
                          <p className="font-bold text-slate-900">
                            {w.product_name} {w.finish ? `• ${w.finish}` : ""}
                          </p>
                        </div>
                        <span className="rounded-full bg-emerald-600 px-3 py-1 text-[11px] font-extrabold text-white">
                          {copy.warrantyActiveLabel}
                        </span>
                      </div>
                    ))}
                    {purchaseOrders
                      .filter((o) =>
                        ["paid", "in_production", "shipped", "delivered"].includes(o.status)
                      )
                      .map((o) => (
                        <div
                          key={o.id}
                          className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-teal-200 bg-teal-50/50 px-4 py-3 text-xs"
                        >
                          <div>
                            <span className="font-mono font-black text-slate-950">
                              {o.order_ref}
                            </span>
                            <p className="font-bold text-slate-800">{o.product_name}</p>
                          </div>
                          <span className="rounded-full bg-teal-700 px-3 py-1 text-[11px] font-extrabold text-white">
                            {copy.warrantyActiveLabel}
                          </span>
                        </div>
                      ))}
                  </div>
                )}
              </div>

              {/* Registration Form */}
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
                <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-extrabold text-emerald-800">
                  <Award className="h-3.5 w-3.5" />
                  <span>{ui.warrantyBadge}</span>
                </div>
                <h2 className="mt-3 font-display text-2xl font-black text-slate-950">
                  {ui.warrantyHeading}
                </h2>
                <p className="mt-1 text-sm text-slate-600">{ui.warrantySub}</p>

                {warrantyRefResult ? (
                  <div className="mt-6 rounded-2xl border border-emerald-300 bg-emerald-50 p-6">
                    <CheckCircle2 className="h-8 w-8 text-emerald-600" />
                    <h3 className="mt-3 font-display text-lg font-black text-emerald-950">
                      {ui.warrantySuccessTitle}
                    </h3>
                    <p className="mt-1 text-sm text-emerald-900">
                      {ui.warrantySuccessRef}{" "}
                      <strong className="font-mono">{warrantyRefResult}</strong>
                    </p>
                    <p className="mt-2 text-xs text-emerald-800">{ui.warrantySuccessNote}</p>
                  </div>
                ) : (
                  <form onSubmit={handleRegisterWarranty} className="relative mt-6 space-y-4">
                    <input
                      type="text"
                      name="website"
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      value={warrantyHoneypot}
                      onChange={(e) => setWarrantyHoneypot(e.target.value)}
                      className="pointer-events-none absolute -left-[9999px] h-0 w-0 opacity-0"
                    />
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-bold text-slate-700">
                          {ui.modelLabel}
                        </label>
                        <select
                          value={effectiveWarrantyModel}
                          onChange={(e) => setWarrantyModel(e.target.value)}
                          className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-teal-600 focus:outline-none"
                        >
                          {PRODUCTS.map((p) => (
                            <option key={p.slug} value={p.slug}>
                              {getLocalizedProduct(p, lang).name}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700">
                          {ui.finishLabel}
                        </label>
                        <select
                          value={warrantyFinish}
                          onChange={(e) => setWarrantyFinish(e.target.value)}
                          className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-teal-600 focus:outline-none"
                        >
                          {ui.finishOptions.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-bold text-slate-700">
                          {ui.fullNameLabel}
                        </label>
                        <input
                          type="text"
                          required
                          value={effectiveWarrantyName}
                          onChange={(e) => setWarrantyName(e.target.value)}
                          placeholder={ui.namePlaceholder}
                          className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-teal-600 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700">
                          {ui.emailFieldLabel}
                        </label>
                        <input
                          type="email"
                          required
                          value={effectiveWarrantyEmail}
                          onChange={(e) => setWarrantyEmail(e.target.value)}
                          placeholder={ui.emailPlaceholder}
                          className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-teal-600 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-bold text-slate-700">
                          {ui.orderSerialLabel}
                        </label>
                        <input
                          type="text"
                          value={effectiveWarrantyOrderRef}
                          onChange={(e) => setWarrantyOrderRef(e.target.value)}
                          placeholder={ui.orderPlaceholder}
                          className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-teal-600 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700">
                          {ui.stateCountryLabel}
                        </label>
                        <input
                          type="text"
                          value={effectiveWarrantyState}
                          onChange={(e) => setWarrantyState(e.target.value)}
                          placeholder={
                            IS_UKRAINE
                              ? "Київ, Україна"
                              : IS_EUROPE
                              ? "Berlin, Germany"
                              : IS_CANADA
                              ? "Ontario, Canada"
                              : "California, USA"
                          }
                          className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-teal-600 focus:outline-none"
                        />
                      </div>
                    </div>

                    {warrantyError && (
                      <p className="rounded-xl bg-red-50 px-3.5 py-2 text-xs font-semibold text-red-700">
                        {warrantyError}
                      </p>
                    )}

                    <TurnstileWidget
                      action="warranty_registration"
                      onToken={setTurnstileToken}
                      resetKey={turnstileResetKey}
                    />

                    <button
                      type="submit"
                      disabled={warrantyBusy}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-extrabold text-white transition hover:bg-emerald-700 disabled:opacity-60"
                    >
                      <ShieldCheck className="h-4 w-4" />
                      {warrantyBusy ? ui.registeringBtn : ui.activateWarrantyBtn}
                    </button>
                  </form>
                )}
              </div>
            </div>

            <div className="space-y-4 lg:col-span-5">
              <div className="rounded-3xl border border-slate-200 bg-[#0B1F3A] p-6 text-white shadow-sm md:p-8">
                <p className="text-xs font-extrabold uppercase tracking-wider text-emerald-400">
                  {ui.supportEyebrow}
                </p>
                <h3 className="mt-2 font-display text-xl font-black">{ui.supportHeading}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">{ui.supportSub}</p>

                <div className="mt-5 space-y-3 text-sm">
                  <a
                    href={SITE_CONFIG.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-track-location="patient_portal"
                    className="flex items-center gap-3 rounded-2xl border border-emerald-400/40 bg-[#16A34A] px-4 py-3 font-extrabold text-white shadow-sm transition hover:bg-emerald-500"
                  >
                    <Phone className="h-4 w-4 text-white" />
                    <span>WhatsApp • {SITE_CONFIG.phoneDisplay}</span>
                  </a>
                  <a
                    href={SITE_CONFIG.telegramHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-track-location="patient_portal_telegram"
                    className="flex items-center gap-3 rounded-2xl border border-sky-400/40 bg-[#229ED9] px-4 py-3 font-extrabold text-white shadow-sm transition hover:bg-[#1b8cc2]"
                  >
                    <TelegramIcon className="h-4 w-4 text-white" />
                    <span>Telegram • {SITE_CONFIG.telegramHandle}</span>
                  </a>
                  <a
                    href={`mailto:${SITE_CONFIG.supportEmail}`}
                    className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 font-semibold text-white transition hover:bg-white/15"
                  >
                    <Mail className="h-4 w-4 text-sky-400" />
                    <span>{SITE_CONFIG.supportEmail}</span>
                  </a>
                </div>

                <div className="mt-5 space-y-1 border-t border-white/10 pt-4 text-xs text-slate-300">
                  <p>
                    <strong className="text-white">{ui.addressWord}</strong>{" "}
                    {SITE_CONFIG.address.full}
                  </p>
                  <p>
                    <strong className="text-white">{ui.hoursWord}</strong>{" "}
                    {SITE_CONFIG.hours}
                  </p>
                  <p>
                    <strong className="text-white">{ui.languagesWord}</strong>{" "}
                    English, Español, Français, Deutsch, Polski, Nederlands, Українська, Русский
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 text-xs leading-relaxed text-slate-600">
                <strong className="text-slate-900">{ui.wellnessNoticeBold}</strong>{" "}
                {SITE_CONFIG.compliance.classification}. {ui.wellnessNoticeText}
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: PROFILE & SAVED ADDRESS */}
        {activeTab === "profile" && (
          <MarketplaceOrderHub
            lang={lang}
            user={user}
            view="profile"
            onUserUpdated={(nextUser) => setUser(nextUser)}
            orders={purchaseOrders}
            ordersLoading={ordersLoading}
            onOrderEventAdded={() => {}}
          />
        )}
      </div>
    </div>
  );
}
