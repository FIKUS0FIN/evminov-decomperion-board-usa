"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import {
  AlertTriangle,
  ArrowRight,
  Camera,
  CheckCircle2,
  Loader2,
  Maximize2,
  MessageCircle,
  MessageSquare,
  Mic,
  MicOff,
  Minimize2,
  RotateCcw,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import { Locale } from "@/i18n/types";
import { getDictionary } from "@/i18n/dictionaries";
import { SITE_CONFIG } from "@/lib/site-config";
import { IS_EUROPE, IS_UKRAINE } from "@/lib/region-config";
import { TelegramIcon } from "@/components/ui/TelegramIcon";
import { ViberIcon } from "@/components/ui/ViberIcon";
import { sendGTMEvent, setClarityTag } from "@/lib/gtm";

interface QuickLink {
  label: string;
  href: string;
  external?: boolean;
}

interface ConciergeRecommendation {
  badge: string;
  modelSlug:
    | "1-piece-solid-board"
    | "2-piece-full-board"
    | "3-piece-travel-board"
    | "2-piece-folding-board";
  modelTitle: string;
  width: "standard" | "wide";
  widthLabel: string;
  angleRange: string;
  angleAndPull: string;
  priceSummary: string;
  shippingSummary: string;
  accessoriesIncluded: string[];
  orderUrl: string;
  ctaLabel: string;
}

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  imagePreview?: string;
  recommendation?: ConciergeRecommendation;
  safetyAlert?: string;
  quickLinks?: QuickLink[];
  followUps?: string[];
}

interface ChatExtras {
  starters: [string, string, string, string];
  thinking: string;
  photoReady: string;
  removePhoto: string;
  photoPromptFallback: string;
  whatsappHandoff: string;
  closeAria: string;
  resetAria: string;
  expandAria: string;
  collapseAria: string;
  micStartAria: string;
  micStopAria: string;
  micListening: string;
  liveBadge: string;
  offlineReply: string;
}

const CHAT_EXTRAS: Record<Locale, ChatExtras> = {
  en: {
    starters: [
      "Which board & width (26 vs 30 cm) fits me?",
      "Safe for L4–L5 disc or high blood pressure?",
      "Wall mounting (16\" studs) vs No-Drill Stand",
      "HSA/FSA ~30% savings & shipping timeline",
    ],
    thinking: "Analyzing sizing, angle & delivery…",
    photoReady: "Wall photo attached",
    removePhoto: "Remove",
    photoPromptFallback: "Can you advise on wall mounting from this photo?",
    whatsappHandoff: "Continue with Live Specialist on WhatsApp",
    closeAria: "Close AI chat",
    resetAria: "Reset chat",
    expandAria: "Expand chat panel",
    collapseAria: "Collapse chat panel",
    micStartAria: "Dictate question by voice",
    micStopAria: "Stop voice recording",
    micListening: "Listening… tap mic to stop",
    liveBadge: "AI Concierge",
    offlineReply: `Our live specialist is ready on WhatsApp (${SITE_CONFIG.whatsappHref}, ${SITE_CONFIG.phoneDisplay}) / Telegram (${SITE_CONFIG.telegramHref}) or ${SITE_CONFIG.supportEmail}.`,
  },
  es: {
    starters: [
      "¿Qué modelo y ancho (26 vs 30 cm) me conviene?",
      "¿Es seguro con hernia L4–L5 o hipertensión?",
      "Montaje en pared vs Soporte sin taladrar",
      "Ahorro HSA/FSA (~30%) y envío",
    ],
    thinking: "Calculando talla, ángulo y envío…",
    photoReady: "Foto de pared lista",
    removePhoto: "Quitar",
    photoPromptFallback: "¿Puedes aconsejar sobre montaje con esta foto?",
    whatsappHandoff: "Hablar con especialista en WhatsApp",
    closeAria: "Cerrar chat IA",
    resetAria: "Reiniciar chat",
    expandAria: "Ampliar chat",
    collapseAria: "Reducir chat",
    micStartAria: "Dictar por voz",
    micStopAria: "Detener grabación",
    micListening: "Escuchando… pulsa para detener",
    liveBadge: "Asistente IA",
    offlineReply: `Nuestro especialista atiende en WhatsApp (${SITE_CONFIG.whatsappHref}, ${SITE_CONFIG.phoneDisplay}) / Telegram (${SITE_CONFIG.telegramHref}) o ${SITE_CONFIG.supportEmail}.`,
  },
  fr: {
    starters: [
      "Quel modèle et largeur (26 vs 30 cm) choisir ?",
      "Sûr pour hernie L4–L5 ou hypertension ?",
      "Fixation murale vs Support sans perçage",
      "Remboursement HSA/FSA et livraison",
    ],
    thinking: "Calcul de taille, angle et livraison…",
    photoReady: "Photo murale prête",
    removePhoto: "Retirer",
    photoPromptFallback: "Pouvez-vous conseiller le montage sur ce mur ?",
    whatsappHandoff: "Continuer avec un spécialiste sur WhatsApp",
    closeAria: "Fermer le chat IA",
    resetAria: "Réinitialiser le chat",
    expandAria: "Agrandir le chat",
    collapseAria: "Réduire le chat",
    micStartAria: "Dicter par la voix",
    micStopAria: "Arrêter la dictée",
    micListening: "Écoute… cliquez pour arrêter",
    liveBadge: "Concierge IA",
    offlineReply: `Notre spécialiste est disponible sur WhatsApp (${SITE_CONFIG.whatsappHref}, ${SITE_CONFIG.phoneDisplay}) / Telegram (${SITE_CONFIG.telegramHref}) ou ${SITE_CONFIG.supportEmail}.`,
  },
  de: {
    starters: [
      "Welches Board & Breite (26 vs 30 cm) passt?",
      "Sicher bei L4–L5 Bandscheibe / Bluthochdruck?",
      "Wandmontage vs Leiterständer ohne Bohren",
      "Preise, 1 Jahr Garantie & Versanddauer",
    ],
    thinking: "Berechne Größe, Winkel & Versand…",
    photoReady: "Wandfoto angehängt",
    removePhoto: "Entfernen",
    photoPromptFallback: "Können Sie eine Wandmontage anhand dieses Fotos empfehlen?",
    whatsappHandoff: "Direkt mit Berater auf WhatsApp chatten",
    closeAria: "KI-Chat schließen",
    resetAria: "Chat zurücksetzen",
    expandAria: "Chat vergrößern",
    collapseAria: "Chat verkleinern",
    micStartAria: "Frage per Sprache diktieren",
    micStopAria: "Aufnahme beenden",
    micListening: "Aufnahme läuft… tippen zum Stoppen",
    liveBadge: "KI-Berater",
    offlineReply: `Unser Berater hilft Ihnen direkt per WhatsApp (${SITE_CONFIG.whatsappHref}, ${SITE_CONFIG.phoneDisplay}) / Telegram (${SITE_CONFIG.telegramHref}) oder ${SITE_CONFIG.supportEmail}.`,
  },
  pl: {
    starters: [
      "Jaki model i szerokość (26 vs 30 cm) wybrać?",
      "Czy bezpieczne przy dysku L4–L5 lub nadciśnieniu?",
      "Montaż ścienny vs Stojak bez wiercenia",
      "Ceny i dostawa do Polski / UE (1–2 tyg.)",
    ],
    thinking: "Dobieram szerokość, kąt i wysyłkę…",
    photoReady: "Zdjęcie ściany dodane",
    removePhoto: "Usuń",
    photoPromptFallback: "Czy możesz doradzić montaż na tej ścianie na podstawie zdjęcia?",
    whatsappHandoff: "Porozmawiaj ze specjalistą na WhatsApp",
    closeAria: "Zamknij czat AI",
    resetAria: "Wyczyść rozmowę",
    expandAria: "Powiększ okno czatu",
    collapseAria: "Zmniejsz okno czatu",
    micStartAria: "Podyktuj pytanie głosowo",
    micStopAria: "Zatrzymaj nagrywanie",
    micListening: "Nagrywam… kliknij, aby zakończyć",
    liveBadge: "Asystent AI",
    offlineReply: `Nasz specjalista odpowiada bezpośrednio na WhatsApp (${SITE_CONFIG.whatsappHref}, ${SITE_CONFIG.phoneDisplay}) / Telegram (${SITE_CONFIG.telegramHref}) lub ${SITE_CONFIG.supportEmail}.`,
  },
  nl: {
    starters: [
      "Welk board & breedte (26 vs 30 cm) past bij mij?",
      "Veilig bij L4–L5 hernia of hoge bloeddruk?",
      "Wandmontage vs Standaard zonder boren",
      "Prijzen & levering naar Nederland / België (1–2 wk)",
    ],
    thinking: "Breedte, hoek & verzending berekenen…",
    photoReady: "Muurfoto bijgevoegd",
    removePhoto: "Verwijderen",
    photoPromptFallback: "Kunt u adviseren over wandmontage op basis van deze foto?",
    whatsappHandoff: "Verder met live specialist op WhatsApp",
    closeAria: "AI-chat sluiten",
    resetAria: "Gesprek wissen",
    expandAria: "Chat vergroten",
    collapseAria: "Chat verkleinen",
    micStartAria: "Spreek uw vraag in",
    micStopAria: "Opname stoppen",
    micListening: "Luisteren… tik om te stoppen",
    liveBadge: "AI-Conciërge",
    offlineReply: `Onze specialist is bereikbaar via WhatsApp (${SITE_CONFIG.whatsappHref}, ${SITE_CONFIG.phoneDisplay}) / Telegram (${SITE_CONFIG.telegramHref}) of ${SITE_CONFIG.supportEmail}.`,
  },
  uk: {
    starters: [
      "Яку модель і ширину (26 чи 30 см) обрати?",
      "Чи безпечно при грижі L4–L5 або тиску?",
      "Кріплення у стіну чи стійка без свердління?",
      "Ціни, доставка в ЄС/США/Канаду та HSA/FSA",
    ],
    thinking: "Розраховую ширину, кут, тягу і доставку…",
    photoReady: "Фото стіни прикріплено",
    removePhoto: "Прибрати",
    photoPromptFallback: "Підкажіть, як краще закріпити дошку на цій стіні?",
    whatsappHandoff: "Продовжити зі спеціалістом у WhatsApp",
    closeAria: "Закрити AI-чат",
    resetAria: "Очистити чат",
    expandAria: "Розгорнути вікно чату",
    collapseAria: "Згорнути вікно чату",
    micStartAria: "Надиктувати запитання голосом",
    micStopAria: "Зупинити запис голосу",
    micListening: "Запис голосу… натисніть для зупинки",
    liveBadge: "AI-Консьєрж",
    offlineReply: `Наш спеціаліст на зв'язку у WhatsApp (${SITE_CONFIG.whatsappHref}, ${SITE_CONFIG.phoneDisplay}), Telegram (${SITE_CONFIG.telegramHref})${SITE_CONFIG.viberHref ? `, Viber (${SITE_CONFIG.viberHref})` : ""} або ${SITE_CONFIG.supportEmail}.`,
  },
  ru: {
    starters: [
      "Какую модель и ширину (26 или 30 см) выбрать?",
      "Безопасно ли при грыже L4–L5 или давлении?",
      "Крепление в стену или стойка без сверления?",
      "Цены, доставка в ЕС/США/Канаду и HSA/FSA",
    ],
    thinking: "Рассчитываю ширину, угол, тягу и доставку…",
    photoReady: "Фото стены прикреплено",
    removePhoto: "Убрать",
    photoPromptFallback: "Подскажите, как лучше закрепить доску на этой стене?",
    whatsappHandoff: "Продолжить со специалистом в WhatsApp",
    closeAria: "Закрыть AI-чат",
    resetAria: "Очистить чат",
    expandAria: "Расширить окно чата",
    collapseAria: "Сузить окно чата",
    micStartAria: "Надиктовать вопрос голосом",
    micStopAria: "Остановить запись",
    micListening: "Идет запись… нажмите для остановки",
    liveBadge: "AI-Консьерж",
    offlineReply: `Наш специалист на связи в WhatsApp (${SITE_CONFIG.whatsappHref}, ${SITE_CONFIG.phoneDisplay}), Telegram (${SITE_CONFIG.telegramHref})${SITE_CONFIG.viberHref ? `, Viber (${SITE_CONFIG.viberHref})` : ""} или ${SITE_CONFIG.supportEmail}.`,
  },
};

function getRegionalDefaultStarters(
  lang: Locale,
  fallback: [string, string, string, string]
): [string, string, string, string] {
  if (IS_UKRAINE) {
    return lang === "ru"
      ? [
          "Цельная доска (9 550 ₴) или разборная — что лучше?",
          "Безопасно ли при грыже L4–L5 или давлении?",
          "Крепление на кирпич/бетон или стойка (5 000 ₴)?",
          "Доставка Новой Почтой 3–5 дней и наложенный платёж",
        ]
      : [
          "Цільна дошка (9 550 ₴) чи розбірна — що вигідніше?",
          "Чи безпечно при грижі L4–L5 або тиску?",
          "Кріплення у цеглу/бетон чи стійка без свердління (5 000 ₴)?",
          "Доставка Новою Поштою 3–5 днів та накладений платіж",
        ];
  }
  if (IS_EUROPE) {
    const euMap: Partial<Record<Locale, [string, string, string, string]>> = {
      en: [
        "Which model (€195–€250 EUR) & width (26 vs 30 cm) fits me?",
        "Safe for L4–L5 disc bulge or high blood pressure?",
        "Brick/concrete mounting vs €100 No-Drill Stand",
        "EU 1–2 week courier delivery & 0% EU customs duty",
      ],
      es: [
        "¿Qué modelo (€195–€250) y ancho (26 vs 30 cm) me conviene?",
        "¿Es seguro con hernia L4–L5 o hipertensión?",
        "Fijación en ladrillo/hormigón vs Soporte €100 sin taladrar",
        "Entrega UE en 1–2 semanas y 0% arancel (HS 9506.91)",
      ],
      fr: [
        "Quel modèle (195–250 €) et largeur (26 vs 30 cm) choisir ?",
        "Sûr pour hernie L4–L5 ou hypertension ?",
        "Fixation brique/béton vs Support 100 € sans perçage",
        "Livraison UE 1–2 semaines & 0 % droits de douane",
      ],
      uk: [
        "Яку модель (€195–€250) і ширину (26 чи 30 см) обрати в ЄС?",
        "Чи безпечно при грижі L4–L5 або тиску?",
        "Кріплення в цеглу/бетон чи підлогова стійка €100?",
        "Доставка по Європі 1–2 тижні та 0% мита ЄС",
      ],
      ru: [
        "Какую модель (€195–€250) и ширину (26 или 30 см) выбрать в ЕС?",
        "Безопасно ли при грыже L4–L5 или давлении?",
        "Крепление в кирпич/бетон или напольная стойка €100?",
        "Доставка по Европе 1–2 недели и 0% пошлины ЕС",
      ],
    };
    return euMap[lang] || fallback;
  }
  return fallback;
}

function getPageAwareStarters(
  lang: Locale,
  pathname: string,
  defaults: [string, string, string, string]
): [string, string, string, string] {
  const regionalDefaults = getRegionalDefaultStarters(lang, defaults);
  const clean = pathname.toLowerCase();
  if (clean.includes("/clinics")) {
    const clinicStarters: Partial<Record<Locale, [string, string, string, string]>> = {
      en: [
        "Quote 5 Reinforced 30 cm boards with partner discount",
        IS_EUROPE
          ? "Do you provide itemized EUR commercial invoices?"
          : "Does each unit include W-9 & commercial invoice?",
        "Space & wall clearance per clinic station",
        "Safety vs SpineMED / Reverse Hyper in rehab clinics",
      ],
      uk: [
        "Розрахуй квоту на 5 широких дошок 30 см для клініки",
        IS_UKRAINE
          ? "Чи можна оплатити на рахунок ФОП (IBAN) з документами?"
          : "Які знижки для партнерів та комерційний інвойс?",
        "Яка площа й кріплення потрібні для 4 станцій?",
        "Профілактор vs SpineMED / Reverse Hyper для реабілітації",
      ],
      pl: [
        "Wyceń 5 wzmocnionych desek 30 cm do gabinetu (rabat B2B)",
        "Czy wystawiacie fakturę z kodem HS 9506.91?",
        "Ile miejsca przy ścianie potrzebuje jedno stanowisko?",
        "Deska Jewminowa vs stół trakcyjny w fizjoterapii",
      ],
    };
    return clinicStarters[lang] || regionalDefaults;
  }
  if (clean.includes("/calculator") || clean.includes("/products")) {
    const sizingStarters: Partial<Record<Locale, [string, string, string, string]>> = {
      en: [
        IS_EUROPE
          ? "My weight is 95 kg, 185 cm — 26 or 30 cm wide?"
          : "My weight is 95 kg / 210 lbs, 6'1\" — 26 or 30 cm?",
        IS_EUROPE
          ? "2-Piece Full (€225) vs 3-Piece Folding (€240) vs 1-Piece (€195)"
          : "3-Piece full length vs 2-Piece compact apartment board",
        "Check wall mounting vs 4-Piece No-Drill Stand",
        "What angle is safest to start for L4–L5 disc bulge?",
      ],
      uk: [
        "Моя вага 95 кг, зріст 185 см — 26 см чи 30 см?",
        IS_UKRAINE
          ? "Різниця між цільною (9 550 ₴) та розбірними 2/3 частинами"
          : "Різниця між 3-секційною 245 см та 2-секційною дошкою",
        "Кріплення у цеглу/гіпсокартон чи стійка без свердління?",
        "З якого кута починати при протрузії L4–L5?",
      ],
    };
    return sizingStarters[lang] || regionalDefaults;
  }
  return regionalDefaults;
}

function renderInlineMarkdown(line: string) {
  const parts = line.split(/(\*\*[^*]+\*\*|https?:\/\/[^\s)]+)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={idx} className="font-extrabold">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (/^https?:\/\//.test(part)) {
      const cleanUrl = part.replace(/[.,;!?]+$/, "");
      const trailing = part.slice(cleanUrl.length);
      const isMessengerLink =
        cleanUrl.includes("wa.me") || cleanUrl.includes("t.me");
      const label = cleanUrl.includes("wa.me")
        ? `WhatsApp (${SITE_CONFIG.phoneDisplay})`
        : cleanUrl.includes("t.me")
          ? `Telegram (${IS_EUROPE || IS_UKRAINE ? SITE_CONFIG.phoneDisplay : "@evminovusa"})`
          : cleanUrl.startsWith("viber://")
            ? `Viber (${SITE_CONFIG.phoneDisplay})`
            : cleanUrl.replace(/^https?:\/\//, "").replace(/\/$/, "");
      return (
        <span key={idx}>
          <a
            href={cleanUrl}
            target={isMessengerLink ? "_blank" : undefined}
            rel={isMessengerLink ? "noopener noreferrer" : undefined}
            className="font-bold underline decoration-current/60 underline-offset-2 hover:opacity-80"
          >
            {label}
          </a>
          {trailing}
        </span>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

function renderRichText(text: string) {
  const lines = text.split("\n");
  return (
    <div className="space-y-1.5 break-words text-[13px] leading-relaxed">
      {lines.map((rawLine, idx) => {
        const line = rawLine.trim();
        if (!line) return <div key={idx} className="h-0.5" />;
        if (/^[•*-]\s+/.test(line)) {
          return (
            <div key={idx} className="flex items-start gap-1.5 pl-0.5">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-600" />
              <span className="min-w-0 flex-1">
                {renderInlineMarkdown(line.replace(/^[•*-]\s+/, ""))}
              </span>
            </div>
          );
        }
        return <p key={idx}>{renderInlineMarkdown(line)}</p>;
      })}
    </div>
  );
}

async function compressImageToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxDim = 800;
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        if (!ctx) return reject(new Error("Canvas unavailable"));
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.78));
      };
      img.onerror = reject;
      img.src = String(reader.result);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export function AIChatWidget({ lang }: { lang: Locale }) {
  const t = getDictionary(lang).chatUi;
  const ex = CHAT_EXTRAS[lang];
  const pathname = usePathname() || "/";
  const storageKey = `evminov_ai_chat_v2_${lang}`;

  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [input, setInput] = useState("");
  const [attachedImage, setAttachedImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [recording, setRecording] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "assistant", content: t.welcome },
  ]);

  const fileRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);

  // Restore saved conversation from sessionStorage
  useEffect(() => {
    try {
      const raw = window.sessionStorage.getItem(storageKey);
      if (!raw) {
        setMessages([{ role: "assistant", content: t.welcome }]);
        return;
      }
      const parsed = JSON.parse(raw) as ChatMessage[];
      if (Array.isArray(parsed) && parsed.length > 0) {
        setMessages(parsed.slice(-12));
      }
    } catch {
      // ignore storage errors
    }
  }, [storageKey, t.welcome]);

  // Persist text messages & recommendation state across page navigation
  useEffect(() => {
    if (messages.length <= 1) return;
    try {
      const serializable = messages.slice(-12).map((m) => ({
        role: m.role,
        content: m.content,
        recommendation: m.recommendation,
        safetyAlert: m.safetyAlert,
        quickLinks: m.quickLinks,
        followUps: m.followUps,
      }));
      window.sessionStorage.setItem(storageKey, JSON.stringify(serializable));
    } catch {
      // ignore quota errors
    }
  }, [messages, storageKey]);

  useEffect(() => {
    const onToggle = () => setOpen((v) => !v);
    window.addEventListener("evminov:toggle-ai-chat", onToggle);
    return () => window.removeEventListener("evminov:toggle-ai-chat", onToggle);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
    }
  }, [messages, loading, open]);

  const handleReset = () => {
    setMessages([{ role: "assistant", content: t.welcome }]);
    setInput("");
    setAttachedImage(null);
    try {
      window.sessionStorage.removeItem(storageKey);
    } catch {
      // ignore
    }
  };

  const handlePhoto = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await compressImageToDataUrl(file);
      setAttachedImage(dataUrl);
      sendGTMEvent("ai_chat_photo_upload", {
        locale: lang,
        page_path: pathname,
      });
    } catch {
      // ignore
    }
  };

  const toggleVoiceInput = async () => {
    if (recording && mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
      setRecording(false);
      return;
    }
    if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const chunks: BlobPart[] = [];
      const recorder = new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;
      recorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) chunks.push(ev.data);
      };
      recorder.onstop = async () => {
        stream.getTracks().forEach((tr) => tr.stop());
        const blob = new Blob(chunks, { type: "audio/webm" });
        const form = new FormData();
        form.append("audio", blob, "voice.webm");
        form.append("lang", lang);
        try {
          const res = await fetch("/api/transcribe", { method: "POST", body: form });
          const data = (await res.json()) as { text?: string };
          if (data.text) {
            setInput((prev) => (prev ? `${prev} ${data.text}` : data.text!));
            sendGTMEvent("ai_chat_voice_input", { locale: lang });
          }
        } catch {
          // ignore offline fallback
        }
      };
      recorder.start();
      setRecording(true);
    } catch {
      setRecording(false);
    }
  };

  const submitPrompt = async (rawText: string, imageData?: string | null) => {
    const trimmed = rawText.trim();
    if ((!trimmed && !imageData) || loading) return;

    const userText = trimmed || ex.photoPromptFallback;
    const userMsg: ChatMessage = {
      role: "user",
      content: userText,
      imagePreview: imageData || undefined,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput("");
    setAttachedImage(null);
    setLoading(true);
    setClarityTag("ai_chat_engaged", "true");
    sendGTMEvent("ai_chat_message", {
      locale: lang,
      has_image: Boolean(imageData),
      message_count: nextHistory.filter((m) => m.role === "user").length,
      page_path: pathname,
    });

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userText,
          image: imageData || undefined,
          history: messages.slice(-6).map((m) => ({ role: m.role, content: m.content })),
          lang,
          pathname,
        }),
      });
      const data = (await res.json()) as {
        reply?: string;
        recommendation?: ConciergeRecommendation;
        safetyAlert?: string;
        quickLinks?: QuickLink[];
        followUps?: string[];
      };
      if (data.recommendation) {
        sendGTMEvent("ai_chat_recommendation_shown", {
          product_title: data.recommendation.modelTitle,
          board_width: data.recommendation.width,
          locale: lang,
        });
      }
      setMessages([
        ...nextHistory,
        {
          role: "assistant",
          content: data.reply || ex.offlineReply,
          recommendation: data.recommendation,
          safetyAlert: data.safetyAlert,
          quickLinks: Array.isArray(data.quickLinks) ? data.quickLinks : undefined,
          followUps: Array.isArray(data.followUps) ? data.followUps : undefined,
        },
      ]);
    } catch {
      setMessages([
        ...nextHistory,
        {
          role: "assistant",
          content: ex.offlineReply,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    await submitPrompt(input, attachedImage);
  };

  const pageStarters = getPageAwareStarters(lang, pathname, ex.starters);
  const lastIdx = messages.length - 1;

  return (
    <>
      {!open && (
        <button
          type="button"
          onClick={() => {
            setOpen(true);
            sendGTMEvent("ai_chat_open", { source: "fab" });
          }}
          aria-label={t.buttonLabel}
          className="fixed bottom-6 right-6 z-40 hidden items-center gap-2 rounded-full bg-slate-950 px-5 py-3.5 text-sm font-bold text-white shadow-2xl ring-2 ring-teal-500/40 transition hover:bg-teal-800 md:inline-flex"
        >
          <MessageSquare className="h-4 w-4 text-emerald-400" />
          <span>{t.buttonLabel}</span>
        </button>
      )}

      {open && (
        <div
          role="dialog"
          aria-label={t.title}
          className={`fixed inset-x-3 bottom-[104px] z-[70] flex h-[min(580px,calc(100dvh-8.5rem))] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl transition-[width,height] md:inset-x-auto md:bottom-6 md:right-6 ${expanded ? "md:h-[min(680px,calc(100dvh-4rem))] md:w-[500px]" : "md:h-[580px] md:w-[410px]"
            }`}
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-2 bg-slate-950 px-4 py-3 text-white">
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                <p className="truncate text-sm font-bold">{t.title}</p>
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-500/20 px-1.5 py-0.5 text-[9px] font-extrabold uppercase text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  {ex.liveBadge}
                </span>
              </div>
              <p className="truncate text-[11px] text-slate-300">{t.subtitle}</p>
            </div>
            <div className="flex shrink-0 items-center gap-1">
              {messages.length > 1 && (
                <button
                  type="button"
                  onClick={handleReset}
                  aria-label={ex.resetAria}
                  title={ex.resetAria}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-slate-300 hover:bg-white/10 hover:text-white"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setExpanded((v) => !v)}
                aria-label={expanded ? ex.collapseAria : ex.expandAria}
                title={expanded ? ex.collapseAria : ex.expandAria}
                className="hidden h-9 w-9 items-center justify-center rounded-xl text-slate-300 hover:bg-white/10 hover:text-white md:inline-flex"
              >
                {expanded ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={ex.closeAria}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-slate-300 hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Messages Stream */}
          <div className="flex-1 space-y-3 overflow-y-auto overscroll-contain p-4 text-sm">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex flex-col ${m.role === "user" ? "items-end" : "items-start"}`}
              >
                <div
                  className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 leading-relaxed ${m.role === "user"
                      ? "bg-teal-700 text-white"
                      : "bg-slate-100 text-slate-900"
                    }`}
                >
                  {m.imagePreview && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={m.imagePreview}
                      alt="Uploaded wall preview"
                      className="mb-2 max-h-32 rounded-lg object-cover"
                    />
                  )}
                  {renderRichText(m.content)}
                </div>

                {/* Red-Flag Safety Alert Banner */}
                {m.role === "assistant" && m.safetyAlert && (
                  <div className="mt-2 flex max-w-[94%] items-start gap-2 rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-[11.5px] leading-snug text-amber-950">
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                    <span>{m.safetyAlert}</span>
                  </div>
                )}

                {/* Verified Recommendation Spec Card */}
                {m.role === "assistant" && m.recommendation && (
                  <div className="mt-2 w-full max-w-[94%] rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50/80 via-white to-sky-50/50 p-3 text-xs shadow-2xs">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 font-extrabold text-teal-800">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                        <span>{m.recommendation.badge}</span>
                      </span>
                      <span className="rounded-full bg-slate-900 px-2 py-0.5 text-[10px] font-bold text-white">
                        {m.recommendation.width === "wide" ? "30 cm" : "26 cm"}
                      </span>
                    </div>
                    <p className="mt-1 font-display text-[13px] font-black text-slate-950">
                      {m.recommendation.modelTitle}
                    </p>
                    <p className="mt-0.5 text-[11px] font-semibold text-slate-700">
                      {m.recommendation.widthLabel} • {m.recommendation.angleAndPull}
                    </p>
                    <p className="mt-1 text-[11px] text-slate-600">
                      <strong className="text-slate-900">{m.recommendation.priceSummary}</strong>{" "}
                      — {m.recommendation.shippingSummary}
                    </p>
                    <a
                      href={m.recommendation.orderUrl}
                      data-track-handled="true"
                      onClick={() =>
                        sendGTMEvent("ai_chat_order_click", {
                          model_title: m.recommendation!.modelTitle,
                          board_width: m.recommendation!.width,
                          locale: lang,
                          page_path: pathname,
                        })
                      }
                      className="mt-2.5 inline-flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-xl bg-teal-700 px-3 py-2 text-xs font-extrabold text-white shadow-xs transition hover:bg-teal-800"
                    >
                      <span>{m.recommendation.ctaLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                    </a>
                  </div>
                )}

                {/* Actionable Quick Links */}
                {m.role === "assistant" && m.quickLinks && m.quickLinks.length > 0 && (
                  <div className="mt-2 flex max-w-[94%] flex-wrap gap-1.5">
                    {m.quickLinks.map((ql) => (
                      <a
                        key={ql.label}
                        href={ql.href}
                        target={ql.external ? "_blank" : undefined}
                        rel={ql.external ? "noopener noreferrer" : undefined}
                        data-track-location={ql.external ? "ai_chat_chip" : undefined}
                        onClick={() => {
                            if (!ql.external) {
                              sendGTMEvent("ai_chat_quicklink_click", {
                                target_url: ql.href,
                                locale: lang,
                                page_path: pathname,
                              });
                            }
                          }
                        }
                        className={`inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-[11px] font-bold transition ${ql.external
                            ? ql.href.includes("t.me")
                              ? "bg-[#229ED9] text-white hover:bg-[#1b8cc2]"
                              : "bg-[#16A34A] text-white hover:bg-emerald-600"
                            : "border border-teal-200 bg-teal-50 text-teal-900 hover:bg-teal-100"
                          }`}
                      >
                        <span>{ql.label}</span>
                        {!ql.external && <ArrowRight className="h-3 w-3 shrink-0" />}
                      </a>
                    ))}
                  </div>
                )}

                {/* Proactive Follow-Up Chips (only on latest assistant message) */}
                {m.role === "assistant" &&
                  idx === lastIdx &&
                  !loading &&
                  m.followUps &&
                  m.followUps.length > 0 && (
                    <div className="mt-2 flex max-w-[94%] flex-wrap gap-1.5">
                      {m.followUps.map((prompt) => (
                        <button
                          key={prompt}
                          type="button"
                          onClick={() => {
                            sendGTMEvent("ai_chat_followup_click", {
                              prompt: prompt.slice(0, 80),
                              locale: lang,
                              page_path: pathname,
                            });
                            void submitPrompt(prompt);
                          }}
                          className="cursor-pointer rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-left text-[11px] font-semibold text-slate-700 transition hover:border-teal-500 hover:bg-teal-50/60 hover:text-teal-950"
                        >
                          {prompt}
                        </button>
                      ))}
                    </div>
                  )}
              </div>
            ))}

            {/* Initial Page-Aware Quick-Ask Starter Chips */}
            {messages.length === 1 && !loading && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {pageStarters.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => {
                      sendGTMEvent("ai_chat_starter_click", {
                        prompt: prompt.slice(0, 80),
                        locale: lang,
                        page_path: pathname,
                      });
                      void submitPrompt(prompt);
                    }}
                    className="cursor-pointer rounded-xl border border-slate-200 bg-white px-3 py-2 text-left text-[11.5px] font-semibold text-slate-800 shadow-2xs transition hover:border-teal-500 hover:bg-teal-50/50 hover:text-teal-900"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}

            {loading && (
              <div className="inline-flex items-center gap-2 rounded-xl bg-slate-100 px-3 py-2 text-xs font-medium text-slate-600">
                <Loader2 className="h-3.5 w-3.5 animate-spin text-teal-700" />
                <span>{ex.thinking}</span>
              </div>
            )}
            <div ref={endRef} />
          </div>

          {/* Composer */}
          <form onSubmit={handleSend} className="border-t border-slate-200 bg-slate-50/60 p-3">
            {attachedImage && (
              <div className="mb-2 flex items-center justify-between rounded-lg bg-emerald-50 px-2.5 py-1 text-xs text-emerald-800">
                <span>{ex.photoReady}</span>
                <button
                  type="button"
                  onClick={() => setAttachedImage(null)}
                  className="font-bold underline"
                >
                  {ex.removePhoto}
                </button>
              </div>
            )}
            {recording && (
              <div className="mb-2 flex items-center gap-2 rounded-lg bg-rose-50 px-2.5 py-1 text-xs font-semibold text-rose-700">
                <span className="h-2 w-2 animate-pulse rounded-full bg-rose-600" />
                <span>{ex.micListening}</span>
              </div>
            )}
            <div className="flex items-center gap-1.5">
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                onChange={handlePhoto}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                aria-label={t.photoHint}
                title={t.photoHint}
                className="inline-flex h-11 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-100"
              >
                <Camera className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => void toggleVoiceInput()}
                aria-label={recording ? ex.micStopAria : ex.micStartAria}
                title={recording ? ex.micStopAria : ex.micStartAria}
                className={`inline-flex h-11 w-10 shrink-0 items-center justify-center rounded-xl border transition ${recording
                    ? "border-rose-300 bg-rose-600 text-white"
                    : "border-slate-200 bg-white text-slate-600 hover:bg-slate-100"
                  }`}
              >
                {recording ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
              </button>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t.placeholder}
                className="min-h-[44px] min-w-0 flex-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-600"
              />
              <button
                type="submit"
                disabled={loading}
                aria-label={t.send}
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-700 text-white hover:bg-teal-800 disabled:opacity-50"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-2 flex items-center justify-between gap-2">
              <p className="truncate text-[10px] text-slate-500">{t.disclaimer}</p>
              <div className="flex shrink-0 items-center gap-2.5">
                <a
                  href={SITE_CONFIG.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track-location="ai_chat_footer"
                  className="inline-flex shrink-0 items-center gap-1 text-[10.5px] font-extrabold text-emerald-700 hover:underline"
                >
                  <MessageCircle className="h-3 w-3" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={SITE_CONFIG.telegramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track-location="ai_chat_footer_telegram"
                  className="inline-flex shrink-0 items-center gap-1 text-[10.5px] font-extrabold text-sky-700 hover:underline"
                >
                  <TelegramIcon className="h-3 w-3" />
                  <span>Telegram</span>
                </a>
                {SITE_CONFIG.viberHref && (
                  <a
                    href={SITE_CONFIG.viberHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-track-location="ai_chat_footer_viber"
                    className="inline-flex shrink-0 items-center gap-1 text-[10.5px] font-extrabold text-violet-700 hover:underline"
                  >
                    <ViberIcon className="h-3 w-3" />
                    <span>Viber</span>
                  </a>
                )}
              </div>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
