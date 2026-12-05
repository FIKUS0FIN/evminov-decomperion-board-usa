"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Building2,
  Calculator,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  LogOut,
  Mail,
  MapPin,
  MessageCircle,
  MessageSquare,
  Package,
  Plus,
  Printer,
  RefreshCw,
  Search,
  Send,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  Truck,
  Users,
} from "lucide-react";
import { AuthCard } from "@/components/auth/AuthCard";
import { OrderRecord, useAuth } from "@/components/auth/useAuth";
import {
  getProductPrice,
  OFFICIAL_ACCESSORIES,
  OfficialAccessoryId,
  PRODUCTS,
} from "@/data/products";
import { IS_CANADA, IS_EUROPE, IS_UKRAINE } from "@/lib/region-config";
import { SITE_CONFIG } from "@/lib/site-config";

interface AdminUserRow {
  id: string;
  email: string;
  name: string;
  phone: string;
  role: "user" | "admin";
  avatar_url: string | null;
  locale: string;
  shipping_state?: string;
  shipping_city?: string;
  shipping_address?: string;
  shipping_zip?: string;
  delivery_notes?: string;
  has_google: number;
  has_password: number;
  created_at: string;
  last_login_at: string;
  order_count: number;
  total_spent_usd: number;
}

type AdminTab = "orders" | "leads" | "warranties" | "users";
type OrderQuickChip = "all" | "new" | "needs_reply" | "paid" | "shipped";
type LeadSubFilter = "all" | "b2b" | "calculator";

const ORDER_STATUSES = [
  { value: "new", label: "Нове замовлення", badge: "bg-sky-100 text-sky-900" },
  { value: "operator_review", label: "Обробка оператором", badge: "bg-cyan-100 text-cyan-900" },
  { value: "confirmed", label: "Підтверджено", badge: "bg-indigo-100 text-indigo-900" },
  { value: "paid", label: "Оплачено", badge: "bg-emerald-100 text-emerald-900" },
  { value: "in_production", label: "Підготовка / Склад", badge: "bg-amber-100 text-amber-900" },
  { value: "shipped", label: "Відправлено", badge: "bg-purple-100 text-purple-900" },
  { value: "delivered", label: "Доставлено", badge: "bg-teal-100 text-teal-900" },
  { value: "cancelled", label: "Скасовано", badge: "bg-rose-100 text-rose-900" },
];

const FINISH_PRESETS = [
  "Light Natural Pine",
  "Dark Walnut Pine",
];

function buildDirectPaymentDetailsTemplate(
  ord: OrderRecord,
  currency: string
): string {
  const ref = ord.order_ref || ord.id;
  const prod = ord.product_name || "Evminov Board";
  const total = Number(ord.total_usd || 0);
  const amountLine = total > 0 ? `${total.toLocaleString("en-US")} ${currency}` : "—";
  const loc = String(ord.locale || (IS_UKRAINE ? "uk" : "en")).toLowerCase();

  if (loc === "uk") {
    return `Вітаємо! Дякуємо за замовлення ${ref} (${prod}).\n\nСума до оплати: ${amountLine}.\nДоступні прямі реквізити для оплати (без комісії онлайн-еквайрингу):\n• [Вставте IBAN / карту / Zelle / SEPA реквізити]\n\nУ вартість включено 60 днів домашнього тесту, 1 рік гарантії виробника та офіційний інвойс. Після оплати надішліть, будь ласка, квитанцію у відповідь на цей лист або в WhatsApp/Telegram.`;
  }
  if (loc === "ru") {
    return `Здравствуйте! Благодарим за заказ ${ref} (${prod}).\n\nСумма к оплате: ${amountLine}.\nПрямые реквизиты для оплаты:\n• [Вставьте IBAN / карту / Zelle / SEPA реквизиты]\n\nВ комплект входит 60 дней домашнего теста, гарантия 1 год и официальный инвойс. После перевода отправьте, пожалуйста, чек в ответ на это письмо или в WhatsApp/Telegram.`;
  }
  if (loc === "de") {
    return `Hallo! Vielen Dank für Ihre Bestellung ${ref} (${prod}).\n\nGesamtbetrag: ${amountLine}.\nHier sind unsere offiziellen direkten Zahlungsdaten (inkl. Rechnung & 60 Tage Heimtest):\n• [IBAN / SEPA-Daten oder Zahlungslink einfügen]\n\nBitte senden Sie uns nach der Überweisung kurz den Beleg als Antwort auf diese E-Mail oder per WhatsApp.`;
  }
  if (loc === "es") {
    return `¡Hola! Gracias por tu pedido ${ref} (${prod}).\n\nImporte total: ${amountLine}.\nAquí tienes nuestros datos oficiales de pago directo (incluye prueba de 60 días y factura):\n• [Insertar IBAN / Zelle / transferencia bancaria]\n\nPor favor responde a este correo o escríbenos por WhatsApp con el comprobante para confirmar el envío.`;
  }
  if (loc === "fr") {
    return `Bonjour ! Merci pour votre commande ${ref} (${prod}).\n\nMontant total : ${amountLine}.\nVoici nos coordonnées officielles de paiement direct (essai 60 jours et facture détaillée inclus) :\n• [Insérer IBAN / SEPA / coordonnées bancaires]\n\nMerci de nous répondre avec la preuve de virement pour lancer l'expédition.`;
  }
  if (loc === "pl") {
    return `Dzień dobry! Dziękujemy za zamówienie ${ref} (${prod}).\n\nKwota do zapłaty: ${amountLine}.\nOficjalne dane do płatności bezpośredniej (z fakturą i 60-dniowym testem):\n• [Wstaw numer konta / IBAN / SEPA]\n\nPo wykonaniu przelewu prosimy o przesłanie potwierdzenia w odpowiedzi na tego maila lub przez WhatsApp.`;
  }
  if (loc === "nl") {
    return `Hallo! Bedankt voor uw bestelling ${ref} (${prod}).\n\nTotaalbedrag: ${amountLine}.\nHier zijn onze officiële directe betaalgegevens (inclusief factuur & 60 dagen thuisproef):\n• [IBAN / SEPA of bankgegevens invullen]\n\nStuur na betaling gerust een bevestiging als antwoord op deze e-mail of via WhatsApp.`;
  }
  return `Hello! Thank you for confirming your Evminov order ${ref} (${prod}).\n\nTotal amount: ${amountLine}.\nHere are our official direct payment details (includes 60-day home trial, 1-year warranty, and itemized invoice / HSA-FSA LMN receipt):\n• [Insert Zelle / ACH / Wire / SEPA direct payment details]\n\nOnce submitted, simply reply to this email or message us on WhatsApp with your confirmation screenshot so we can release dispatch immediately.`;
}

const QUICK_TEMPLATES = [
  {
    label: "США (лінійка + WhatsApp)",
    text: `Hello!

My name is Kostiantyn, and I will help you finalize your Evminov Board order, shipping, and customs paperwork.

Because international carriers enforce a 120 cm parcel limit, our US lineup ships exclusively in demountable folding sections (delivery by international couriers takes approximately 2 weeks, backed by a 1-Year Warranty):

1. 3-Piece Folding Evminov Board (230–245 cm):
https://evminovusa.com/products/3-piece-travel-board/
• Standard Width (26 cm, up to 100 kg / 220 lbs) — $480 Direct (from Ukraine) / $595 Express USD
• Reinforced Wide (30 cm, for >100 kg / up to 330 lbs) — $510 Direct / $630 Express USD
• Light or Dark wood finish

2. 2-Piece Folding Evminov Board ("Spine Toothbrush" — 2 sections only):
https://evminovusa.com/products/2-piece-folding-board/
• Standard Width (26 cm) — $455 Direct (from Ukraine) / $565 Express USD
• Reinforced Wide (30 cm) — $495 Direct / $595 Express USD
• Light or Dark wood finish

Every board includes the Glisson Cervical Loop, wall mounting hardware, illustrated manual, official product passport, and a 1-Year Warranty.

Optional official accessories (USD):
• 4-Piece Demountable Ladder Stand (max height 123 cm, fits 26 cm & 30 cm boards) — $275
• Mounting Hooks for Ladder Stand or Swedish Wall — $35
• 2-Bag Protective Carry Case Set (3-Piece Board) — $105 / Single Carry Bag (2-Piece Board) — $105
• 2-Piece Wall Protection Panel: Standard 26 cm ($155) or Reinforced Wide 30 cm ($175)

For the fastest confirmation of all shipping, customs, and payment details, please message our operator directly on WhatsApp:
https://wa.me/17473060140 (+1 747 306-0140)

Warm regards,
Kostiantyn
Evminov Spine Systems Operations Team`,
  },
  {
    label: "Канада (CAD + WhatsApp)",
    text: `Hello!

My name is Kostiantyn, and I will help you finalize your Evminov Board delivery to Canada and customs paperwork.

Because international carriers enforce a 120 cm parcel limit, orders to Canada ship exclusively in demountable folding sections (~2 weeks tracked international courier delivery, 1-Year Warranty):

1. 3-Piece Folding Evminov Board (230–245 cm):
https://evminovcanada.com/products/3-piece-travel-board/
• Standard Width (26 cm, up to 100 kg / 220 lbs) — $635 Direct (from Ukraine) / $777 Express CAD
• Reinforced Wide (30 cm, >100 kg / up to 330 lbs) — $735 Direct / $835 Express CAD
• Light or Dark wood finish

2. 2-Piece Folding Evminov Board ("Spine Toothbrush" — 2 sections only):
https://evminovcanada.com/products/2-piece-folding-board/
• Standard Width (26 cm) — $620 Direct (from Ukraine) / $770 Express CAD
• Reinforced Wide (30 cm) — $705 Direct / $830 Express CAD
• Light or Dark wood finish

Every board includes the Glisson Cervical Loop, wall mounting kit, illustrated manual, official product passport, and a 1-Year Warranty.

Optional official accessories (CAD):
• 4-Piece Demountable Ladder Stand (max height 123 cm, fits 26 cm & 30 cm boards) — $395 CAD
• Mounting Hooks for Ladder Stand or Swedish Wall — $50 CAD
• 2-Bag Protective Carry Case Set (3-Piece Board) — $150 CAD / Single Carry Bag (2-Piece Board) — $150 CAD
• 2-Piece Wall Protection Panel: Standard 26 cm ($220 CAD) or Reinforced Wide 30 cm ($250 CAD)

For fastest confirmation, message us on WhatsApp:
https://wa.me/17473060140 (+1 747 306-0140)

Warm regards,
Kostiantyn
Evminov Spine Systems Canada Operations`,
  },
  {
    label: "Запросити адресу і тел.",
    text: "Hello! Thank you for your Evminov Board order. Could you please confirm your full street shipping address, postal/ZIP code, and phone number for the courier so we can finalize your shipment?",
  },
  {
    label: "Реквізити / оплата",
    text: "Hello! Your order has been confirmed by our Evminov Spine Med operator. Please reply to confirm your preferred payment method (Card / Zelle / Wire) and we will send your itemized wellness invoice right away.",
  },
  {
    label: "Відправлено + трекінг",
    text: "Great news! Your Evminov Board has shipped and is on its way. You can track delivery using the tracking number above or anytime in your Evminov Patient Portal.",
  },
];

function getStatusBadge(status: string): string {
  return (
    ORDER_STATUSES.find((s) => s.value === status)?.badge ||
    "bg-slate-100 text-slate-800"
  );
}

function getStatusLabel(status: string): string {
  return ORDER_STATUSES.find((s) => s.value === status)?.label || status;
}

function formatDateShort(iso: string): string {
  if (!iso) return "—";
  try {
    return new Date(iso).toLocaleString("uk-UA", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return iso.slice(0, 16);
  }
}

function needsOperatorReply(ord: OrderRecord): boolean {
  if (ord.status === "cancelled") return false;
  const events = ord.events || [];
  if (events.length === 0) return false;
  return events[events.length - 1]?.author_role === "customer";
}

function isB2bLead(ord: OrderRecord): boolean {
  const hay = `${ord.product_name} ${ord.customer_notes} ${ord.product_slug}`.toLowerCase();
  return /station|clinic|studio|b2b|wholesale|клінік|студі|partner/.test(hay);
}

function getWhatsAppUrl(phone: string): string | null {
  const digits = String(phone || "").replace(/\D/g, "");
  if (digits.length < 7) return null;
  const normalized = digits.length === 10 ? `1${digits}` : digits;
  return `https://wa.me/${normalized}`;
}

const REGIONAL_BOARD_PRICING: Record<
  "USD" | "CAD" | "EUR" | "UAH",
  Record<string, { stdDirect: number; stdExpress: number; wideDirect: number; wideExpress: number }>
> = {
  USD: {
    "3-piece-travel-board": { stdDirect: 480, stdExpress: 595, wideDirect: 510, wideExpress: 630 },
    "2-piece-folding-board": { stdDirect: 455, stdExpress: 565, wideDirect: 495, wideExpress: 595 },
  },
  CAD: {
    "3-piece-travel-board": { stdDirect: 635, stdExpress: 777, wideDirect: 735, wideExpress: 835 },
    "2-piece-folding-board": { stdDirect: 620, stdExpress: 770, wideDirect: 705, wideExpress: 830 },
  },
  EUR: {
    "1-piece-solid-board": { stdDirect: 195, stdExpress: 195, wideDirect: 205, wideExpress: 205 },
    "2-piece-full-board": { stdDirect: 225, stdExpress: 225, wideDirect: 235, wideExpress: 235 },
    "3-piece-travel-board": { stdDirect: 240, stdExpress: 240, wideDirect: 250, wideExpress: 250 },
    "2-piece-folding-board": { stdDirect: 240, stdExpress: 240, wideDirect: 250, wideExpress: 250 },
  },
  UAH: {
    "1-piece-solid-board": { stdDirect: 9550, stdExpress: 9550, wideDirect: 10000, wideExpress: 10000 },
    "2-piece-full-board": { stdDirect: 11100, stdExpress: 11100, wideDirect: 11550, wideExpress: 11550 },
    "3-piece-travel-board": { stdDirect: 11750, stdExpress: 11750, wideDirect: 12200, wideExpress: 12200 },
    "2-piece-folding-board": { stdDirect: 11750, stdExpress: 11750, wideDirect: 12200, wideExpress: 12200 },
  },
};

function computeBundlePricing(
  productSlug: string,
  width: "standard" | "wide",
  shipping: "express" | "direct",
  accessories: OfficialAccessoryId[],
  currency: "USD" | "CAD" | "EUR" | "UAH" = SITE_CONFIG.currency
): { total: number; productLabel: string; notesLabel: string } {
  const prod = PRODUCTS.find((p) => p.slug === productSlug) || PRODUCTS[0];
  const tier = REGIONAL_BOARD_PRICING[currency][prod.slug];
  const basePrice = tier
    ? width === "wide"
      ? shipping === "express"
        ? tier.wideExpress
        : tier.wideDirect
      : shipping === "express"
      ? tier.stdExpress
      : tier.stdDirect
    : getProductPrice(prod, width, shipping);
  const accItems = OFFICIAL_ACCESSORIES.filter((a) => accessories.includes(a.id));
  const getAccPrice = (a: (typeof OFFICIAL_ACCESSORIES)[number]) =>
    currency === "UAH"
      ? a.priceUah
      : currency === "CAD"
      ? a.priceCad
      : currency === "EUR"
      ? a.priceEur
      : a.priceUsdBase;
  const curSym = currency === "UAH" ? "₴" : currency === "EUR" ? "€" : "$";
  const accTotal = accItems.reduce((sum, a) => sum + getAccPrice(a), 0);
  const widthLabel = width === "wide" ? "Reinforced Wide 30 cm" : "Standard 26 cm";
  return {
    total: basePrice + accTotal,
    productLabel: `${prod.name} (${widthLabel})`,
    notesLabel:
      accItems.length > 0
        ? `Accessories (${currency}): ${accItems.map((a) => `${a.name.en} (${curSym}${getAccPrice(a)})`).join(", ")}`
        : "",
  };
}

function isLikelySpamOrder(ord: OrderRecord): boolean {
  return (
    ord.mode === "order_reservation" &&
    Number(ord.total_usd || 0) <= 0 &&
    (!ord.product_name || ord.product_name === ord.product_slug)
  );
}

export function AdminDashboard() {
  const { user, setUser, loading, googleOAuthEnabled, logout } = useAuth();
  const [tab, setTab] = useState<AdminTab>("orders");

  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [users, setUsers] = useState<AdminUserRow[]>([]);
  const [busy, setBusy] = useState(false);

  const [orderSearch, setOrderSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [orderChip, setOrderChip] = useState<OrderQuickChip>("all");
  const [leadSubFilter, setLeadSubFilter] = useState<LeadSubFilter>("all");
  const [userSearch, setUserSearch] = useState("");
  const [selectedUser, setSelectedUser] = useState<AdminUserRow | null>(null);

  // Selected order editor
  const [selectedOrder, setSelectedOrder] = useState<OrderRecord | null>(null);
  const [editStatus, setEditStatus] = useState("new");
  const [editTracking, setEditTracking] = useState("");
  const [editNotes, setEditNotes] = useState("");
  const [editCustomerMessage, setEditCustomerMessage] = useState("");
  const [editCustomerName, setEditCustomerName] = useState("");
  const [editCustomerPhone, setEditCustomerPhone] = useState("");
  const [editStateOrCountry, setEditStateOrCountry] = useState("");
  const [editAddress, setEditAddress] = useState("");
  const [editTotalUsd, setEditTotalUsd] = useState("0");
  const [editProductSlug, setEditProductSlug] = useState<string>(PRODUCTS[0].slug);
  const [editProductName, setEditProductName] = useState("");
  const [editWidth, setEditWidth] = useState<"standard" | "wide">("standard");
  const [editFinish, setEditFinish] = useState("Light Natural Pine");
  const [editShippingMethod, setEditShippingMethod] = useState<"express" | "direct">("express");
  const [editAccessories, setEditAccessories] = useState<OfficialAccessoryId[]>([]);
  const [editCurrency, setEditCurrency] = useState<"USD" | "CAD" | "EUR" | "UAH">(SITE_CONFIG.currency);
  const [editCustomerNotes, setEditCustomerNotes] = useState("");
  const [notifyCustomer, setNotifyCustomer] = useState(true);
  const [savingOrder, setSavingOrder] = useState(false);
  const [sendingFollowup, setSendingFollowup] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [deletingOrder, setDeletingOrder] = useState(false);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [bulkDeleting, setBulkDeleting] = useState(false);
  const [confirmBulkSpam, setConfirmBulkSpam] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // Manual / Convert Order modal
  const [showManualModal, setShowManualModal] = useState(false);
  const [mName, setMName] = useState("");
  const [mEmail, setMEmail] = useState("");
  const [mPhone, setMPhone] = useState("");
  const [mProduct, setMProduct] = useState(PRODUCTS[0].slug);
  const [mWidth, setMWidth] = useState<"standard" | "wide">("standard");
  const [mFinish, setMFinish] = useState("Light Natural Pine");
  const [mShipping, setMShipping] = useState<"express" | "direct">("express");
  const [mAccessories, setMAccessories] = useState<OfficialAccessoryId[]>([]);
  const [mCurrency, setMCurrency] = useState<"USD" | "CAD" | "EUR" | "UAH">(SITE_CONFIG.currency);
  const [mState, setMState] = useState(
    IS_UKRAINE
      ? "Київ та Київська область (Нова Пошта)"
      : IS_EUROPE
      ? "Germany (EU)"
      : IS_CANADA
      ? "Ontario (ON)"
      : "California (CA)"
  );
  const [mAddress, setMAddress] = useState("");
  const [mNotes, setMNotes] = useState("");
  const [mTotal, setMTotal] = useState(String(PRODUCTS[0].expressPriceUsd));
  const [mNotify, setMNotify] = useState(true);
  const [creatingManual, setCreatingManual] = useState(false);

  const loadOrders = useCallback(async () => {
    setBusy(true);
    try {
      const qs = new URLSearchParams();
      if (statusFilter) qs.set("status", statusFilter);
      if (orderSearch.trim()) qs.set("q", orderSearch.trim());
      const res = await fetch(`/api/admin/orders?${qs.toString()}`, {
        credentials: "include",
      });
      if (res.ok) {
        const data = (await res.json()) as { orders?: OrderRecord[] };
        setOrders(data.orders || []);
      }
    } finally {
      setBusy(false);
    }
  }, [statusFilter, orderSearch]);

  const loadUsers = useCallback(async () => {
    setBusy(true);
    try {
      const qs = new URLSearchParams();
      if (userSearch.trim()) qs.set("q", userSearch.trim());
      const res = await fetch(`/api/admin/users?${qs.toString()}`, {
        credentials: "include",
      });
      if (res.ok) {
        const data = (await res.json()) as { users?: AdminUserRow[] };
        setUsers(data.users || []);
      }
    } finally {
      setBusy(false);
    }
  }, [userSearch]);

  useEffect(() => {
    if (user?.role === "admin") {
      if (tab === "users") void loadUsers();
      else void loadOrders();
    }
  }, [user, tab, loadOrders, loadUsers]);

  const realOrders = useMemo(
    () => orders.filter((o) => o.mode === "order_reservation"),
    [orders]
  );
  const spamOrders = useMemo(
    () => realOrders.filter(isLikelySpamOrder),
    [realOrders]
  );
  const planLeads = useMemo(
    () => orders.filter((o) => o.mode === "protocol_lead"),
    [orders]
  );
  const warrantyRegs = useMemo(
    () => orders.filter((o) => o.mode === "warranty_registration"),
    [orders]
  );

  const needsReplyCount = useMemo(
    () => realOrders.filter(needsOperatorReply).length,
    [realOrders]
  );

  const visibleOrders = useMemo(() => {
    if (tab === "warranties") return warrantyRegs;
    if (tab === "leads") {
      if (leadSubFilter === "b2b") return planLeads.filter(isB2bLead);
      if (leadSubFilter === "calculator") return planLeads.filter((l) => !isB2bLead(l));
      return planLeads;
    }
    if (orderChip === "new") {
      return realOrders.filter((o) => o.status === "new" || o.status === "operator_review");
    }
    if (orderChip === "needs_reply") {
      return realOrders.filter(needsOperatorReply);
    }
    if (orderChip === "paid") {
      return realOrders.filter((o) =>
        ["confirmed", "paid", "in_production"].includes(o.status)
      );
    }
    if (orderChip === "shipped") {
      return realOrders.filter((o) => ["shipped", "delivered"].includes(o.status));
    }
    return realOrders;
  }, [tab, warrantyRegs, planLeads, realOrders, leadSubFilter, orderChip]);

  const kpis = useMemo(() => {
    const totalCount = realOrders.length;
    const newCount = realOrders.filter(
      (o) => o.status === "new" || o.status === "operator_review"
    ).length;
    const shippedCount = realOrders.filter(
      (o) => o.status === "shipped" || o.status === "delivered"
    ).length;
    const activeRevenue = realOrders
      .filter((o) => o.status !== "cancelled")
      .reduce((acc, o) => acc + Number(o.total_usd || 0), 0);
    return { totalCount, newCount, shippedCount, activeRevenue };
  }, [realOrders]);

  const growthKpis = useMemo(() => {
    const paidConfirmedOrders = realOrders.filter((o) =>
      ["paid", "in_production", "shipped", "delivered"].includes(o.status)
    );
    const paidRevenue = paidConfirmedOrders.reduce(
      (acc, o) => acc + Number(o.total_usd || 0),
      0
    );
    const aov =
      paidConfirmedOrders.length > 0
        ? Math.round(paidRevenue / paidConfirmedOrders.length)
        : 0;
    const leadToPaidCr =
      realOrders.length > 0
        ? Math.round((paidConfirmedOrders.length / realOrders.length) * 100)
        : 0;
    const nowMs = Date.now();
    const abandonedPendingCount = realOrders.filter((o) => {
      if (o.status !== "new" && o.status !== "operator_review") return false;
      const ts = Date.parse(o.updated_at || o.created_at || "");
      return Number.isFinite(ts) && nowMs - ts > 2 * 3_600_000;
    }).length;
    const b2bPartnerCount = planLeads.filter((o) =>
      /\[B2B CLINIC|\[PARTNER AFFILIATE/i.test(String(o.customer_notes || ""))
    ).length;
    return {
      paidCount: paidConfirmedOrders.length,
      paidRevenue,
      aov,
      leadToPaidCr,
      abandonedPendingCount,
      b2bPartnerCount,
    };
  }, [realOrders, planLeads]);

  const openOrderEditor = (ord: OrderRecord) => {
    setSelectedOrder(ord);
    setEditStatus(ord.status || "new");
    setEditTracking(ord.tracking_number || "");
    setEditNotes(ord.admin_notes || "");
    setEditCustomerMessage("");
    setEditCustomerName(ord.customer_name || "");
    setEditCustomerPhone(ord.customer_phone || "");
    setEditStateOrCountry(ord.state_or_country || "");
    setEditAddress(ord.address || "");
    setEditTotalUsd(String(ord.total_usd ?? 0));
    setEditProductSlug(
      PRODUCTS.some((p) => p.slug === ord.product_slug)
        ? ord.product_slug
        : PRODUCTS[0].slug
    );
    setEditProductName(ord.product_name || "");
    setEditWidth(/wide|30\s*cm/i.test(ord.product_name || "") ? "wide" : "standard");
    setEditFinish(ord.finish || "Light Natural Pine");
    setEditShippingMethod(ord.shipping_method === "direct" ? "direct" : "express");
    const parsedAcc: OfficialAccessoryId[] = [];
    if (ord.include_stand) parsedAcc.push("ladder-stand-4pc");
    for (const acc of OFFICIAL_ACCESSORIES) {
      if (
        acc.id !== "ladder-stand-4pc" &&
        (ord.customer_notes || "").toLowerCase().includes(acc.name.en.toLowerCase().slice(0, 12))
      ) {
        parsedAcc.push(acc.id);
      }
    }
    setEditAccessories(parsedAcc);
    setEditCustomerNotes(ord.customer_notes || "");
    setConfirmDeleteId(null);
    setNotifyCustomer(true);
    setToast(null);
  };

  const openManualModalFromPrefill = (prefill?: {
    name?: string;
    email?: string;
    phone?: string;
    state?: string;
    address?: string;
    productSlug?: string;
    width?: "standard" | "wide";
    shipping?: "express" | "direct";
    notes?: string;
  }) => {
    const slug =
      prefill?.productSlug && PRODUCTS.some((p) => p.slug === prefill.productSlug)
        ? prefill.productSlug
        : PRODUCTS[0].slug;
    const width = prefill?.width || "standard";
    const shipping = prefill?.shipping || "express";
    const calc = computeBundlePricing(slug, width, shipping, []);

    setMName(prefill?.name || "");
    setMEmail(prefill?.email || "");
    setMPhone(prefill?.phone || "");
    setMState(
      prefill?.state ||
        (IS_UKRAINE
          ? "Київ та Київська область (Нова Пошта)"
          : IS_EUROPE
          ? "Germany (EU)"
          : IS_CANADA
          ? "Ontario (ON)"
          : "California (CA)")
    );
    setMAddress(prefill?.address || "");
    setMProduct(slug);
    setMWidth(width);
    setMFinish("Light Natural Pine");
    setMShipping(shipping);
    setMAccessories([]);
    setMNotes(prefill?.notes || "Created by operator (Phone/WhatsApp)");
    setMTotal(String(calc.total));
    setMNotify(true);
    setShowManualModal(true);
  };

  const handleRecalcSelectedOrder = () => {
    const calc = computeBundlePricing(
      editProductSlug,
      editWidth,
      editShippingMethod,
      editAccessories,
      editCurrency
    );
    setEditProductName(calc.productLabel);
    setEditTotalUsd(String(calc.total));
    if (calc.notesLabel) {
      setEditCustomerNotes((prev) => {
        const cleaned = prev.replace(/Accessories(?:\s*\([^)]+\))?:[^\n]*/gi, "").trim();
        return cleaned ? `${cleaned}\n${calc.notesLabel}` : calc.notesLabel;
      });
    }
    setToast(`Перераховано: $${calc.total} ${editCurrency}`);
  };

  const submitOrderPatch = async (overrideMessage?: string) => {
    if (!selectedOrder) return;
    const msgToSend =
      overrideMessage !== undefined ? overrideMessage : editCustomerMessage;
    const res = await fetch("/api/admin/orders", {
      method: "PATCH",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: selectedOrder.id,
        status: editStatus,
        tracking_number: editTracking,
        admin_notes: editNotes,
        customer_message: msgToSend,
        customer_name: editCustomerName,
        customer_phone: editCustomerPhone,
        state_or_country: editStateOrCountry,
        address: editAddress,
        total_usd: Number(editTotalUsd || 0),
        product_slug: editProductSlug,
        product_name: editProductName,
        finish: editFinish,
        shipping_method: editShippingMethod,
        include_stand: editAccessories.includes("ladder-stand-4pc"),
        customer_notes: editCustomerNotes,
        notifyCustomer: overrideMessage ? true : notifyCustomer,
      }),
    });
    const data = (await res.json()) as {
      ok?: boolean;
      order?: OrderRecord;
      emailSent?: boolean;
      error?: string;
    };
    if (!res.ok || !data.ok) {
      throw new Error(data.error || "Помилка збереження");
    }
    if (data.order) {
      setSelectedOrder(data.order);
    }
    if (msgToSend) {
      setEditCustomerMessage("");
    }
    setToast(
      data.emailSent
        ? "Збережено та надіслано клієнту в Портал і Email-тред!"
        : "Зміни замовлення збережено."
    );
    void loadOrders();
  };

  const handleSaveOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingOrder(true);
    setToast(null);
    try {
      await submitOrderPatch();
    } catch (err) {
      setToast(err instanceof Error ? err.message : "Помилка збереження");
    } finally {
      setSavingOrder(false);
    }
  };

  const handleSendQuickMessage = async () => {
    if (!editCustomerMessage.trim()) return;
    setSavingOrder(true);
    setToast(null);
    try {
      await submitOrderPatch(editCustomerMessage.trim());
    } catch (err) {
      setToast(err instanceof Error ? err.message : "Помилка відправки");
    } finally {
      setSavingOrder(false);
    }
  };

  const handleSendReviewRequest = async (orderId: string) => {
    setSendingFollowup(true);
    setToast(null);
    try {
      const res = await fetch("/api/admin/followups", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ orderId }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        sentCount?: number;
        results?: Array<{ status?: string }>;
        error?: string;
      };
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Не вдалося надіслати запит на відгук");
      }
      const firstStatus = data.results?.[0]?.status;
      if (firstStatus === "already_sent") {
        setToast("Запит на відгук для цього замовлення вже надсилався раніше.");
      } else if (data.sentCount && data.sentCount > 0) {
        setToast("⭐ Запит на відгук, фото та персональний промокод 5% надіслано клієнту!");
      } else {
        setToast("Лист не надіслано (перевірте налаштування Resend або email клієнта).");
      }
      void loadOrders();
    } catch (err) {
      setToast(err instanceof Error ? err.message : "Помилка надсилання запиту");
    } finally {
      setSendingFollowup(false);
    }
  };

  const handleSendRecoveryEmail = async (orderId: string) => {
    setSendingFollowup(true);
    setToast(null);
    try {
      const res = await fetch("/api/admin/followups", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ orderId, followupType: "abandoned_checkout" }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        sentCount?: number;
        results?: Array<{ status?: string }>;
        error?: string;
      };
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Не вдалося надіслати лист-повернення");
      }
      const firstStatus = data.results?.[0]?.status;
      if (firstStatus === "already_sent") {
        setToast("Лист-повернення для цього замовлення вже надсилався раніше.");
      } else if (data.sentCount && data.sentCount > 0) {
        setToast("📩 Лист-повернення з відповідями на часті запитання та підтвердженням бронювання надіслано!");
      } else {
        setToast("Лист не надіслано (перевірте налаштування Resend або email клієнта).");
      }
      void loadOrders();
    } catch (err) {
      setToast(err instanceof Error ? err.message : "Помилка надсилання листа-повернення");
    } finally {
      setSendingFollowup(false);
    }
  };

  const handleRunBatchFollowup = async (
    followupType: "abandoned_checkout" | "review_request"
  ) => {
    setSendingFollowup(true);
    setToast(null);
    try {
      const res = await fetch("/api/admin/followups", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(
          followupType === "abandoned_checkout"
            ? { batch: true, followupType: "abandoned_checkout", minHoursPending: 2 }
            : { batch: true, followupType: "review_request", minDaysDelivered: 14 }
        ),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        sentCount?: number;
        skippedCount?: number;
        error?: string;
      };
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Помилка масової відправки");
      }
      const label =
        followupType === "abandoned_checkout"
          ? "листів повернення (2+ год)"
          : "запитів відгуку (14+ дн.)";
      setToast(
        `✅ Надіслано ${data.sentCount || 0} ${label} (пропущено: ${data.skippedCount || 0}).`
      );
      void loadOrders();
    } catch (err) {
      setToast(err instanceof Error ? err.message : "Помилка масової відправки");
    } finally {
      setSendingFollowup(false);
    }
  };

  const handleDeleteOrder = async (orderId: string) => {
    setDeletingOrder(true);
    setToast(null);
    try {
      const res = await fetch(`/api/admin/orders?id=${encodeURIComponent(orderId)}`, {
        method: "DELETE",
        credentials: "include",
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Не вдалося видалити");
      }
      setSelectedOrder(null);
      setConfirmDeleteId(null);
      setSelectedIds((prev) => prev.filter((id) => id !== orderId));
      setToast("Запис видалено.");
      void loadOrders();
    } catch (err) {
      setToast(err instanceof Error ? err.message : "Помилка видалення");
    } finally {
      setDeletingOrder(false);
    }
  };

  const handleBulkDelete = async (idsToDelete: string[]) => {
    if (idsToDelete.length === 0) return;
    setBulkDeleting(true);
    setToast(null);
    try {
      const res = await fetch("/api/admin/orders", {
        method: "DELETE",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids: idsToDelete }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        deletedCount?: number;
        error?: string;
      };
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Не вдалося видалити записи");
      }
      if (selectedOrder && idsToDelete.includes(selectedOrder.id)) {
        setSelectedOrder(null);
      }
      setSelectedIds((prev) => prev.filter((id) => !idsToDelete.includes(id)));
      setConfirmBulkSpam(false);
      setToast(`Видалено записів: ${data.deletedCount ?? idsToDelete.length}.`);
      void loadOrders();
    } catch (err) {
      setToast(err instanceof Error ? err.message : "Помилка масового видалення");
    } finally {
      setBulkDeleting(false);
    }
  };

  const handleCreateManualOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreatingManual(true);
    try {
      const calc = computeBundlePricing(mProduct, mWidth, mShipping, mAccessories, mCurrency);
      const combinedNotes = [mNotes.trim(), calc.notesLabel]
        .filter(Boolean)
        .join(" | ");
      const res = await fetch("/api/admin/orders", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: mName,
          customer_email: mEmail,
          customer_phone: mPhone,
          product_slug: mProduct,
          product_name: calc.productLabel,
          finish: mFinish,
          shipping_method: mShipping,
          include_stand: mAccessories.includes("ladder-stand-4pc"),
          state_or_country: mState,
          address: mAddress,
          customer_notes: combinedNotes || "Created by operator (Phone/WhatsApp)",
          total_usd: Number(mTotal || 0),
          status: "confirmed",
          notifyCustomer: mNotify,
        }),
      });
      if (res.ok) {
        setShowManualModal(false);
        setTab("orders");
        void loadOrders();
      }
    } finally {
      setCreatingManual(false);
    }
  };

  const handlePrintAdminInvoice = (ord: OrderRecord) => {
    const w = window.open("", "_blank", "width=760,height=840");
    if (!w) return;
    w.document.write(`
      <html><head><title>Packing Slip / Invoice ${ord.order_ref}</title>
      <style>body{font-family:-apple-system,Segoe UI,Roboto,sans-serif;padding:36px;color:#0f172a;max-width:680px;margin:0 auto;}
      .hdr{border-bottom:2px solid #0b1f3a;padding-bottom:14px;margin-bottom:20px;}
      table{width:100%;border-collapse:collapse;margin:16px 0;}td{padding:8px;border-bottom:1px solid #e2e8f0;font-size:13px;}
      </style></head><body>
      <div class="hdr"><h1 style="margin:0;font-size:20px;">${SITE_CONFIG.legalName.toUpperCase()} — COMMERCIAL PACKING SLIP</h1>
      <p style="margin:4px 0 0;font-size:12px;color:#475569;">Ref: ${ord.order_ref} • HS/HTS 9506.91.0030 (General Wellness Equipment)</p></div>
      <table>
        <tr><td><strong>Customer</strong></td><td>${editCustomerName || ord.customer_name} (${ord.customer_email})</td></tr>
        <tr><td><strong>Phone</strong></td><td>${editCustomerPhone || ord.customer_phone || "—"}</td></tr>
        <tr><td><strong>Shipping Address</strong></td><td>${editStateOrCountry || ord.state_or_country} • ${editAddress || ord.address}</td></tr>
        <tr><td><strong>Equipment</strong></td><td>${editProductName || ord.product_name} (${editFinish || ord.finish})</td></tr>
        ${editCustomerNotes ? `<tr><td><strong>Notes / Accessories</strong></td><td>${editCustomerNotes}</td></tr>` : ""}
        <tr><td><strong>Shipping Method</strong></td><td>${editShippingMethod}</td></tr>
        ${editTracking ? `<tr><td><strong>Tracking</strong></td><td>${editTracking}</td></tr>` : ""}
        <tr><td><strong>Total (${SITE_CONFIG.currency})</strong></td><td><strong>$${editTotalUsd} ${SITE_CONFIG.currency}</strong></td></tr>
      </table>
      <p style="font-size:11px;color:#64748b;margin-top:24px;">${SITE_CONFIG.legalName} • ${SITE_CONFIG.address.full} • ${SITE_CONFIG.phoneDisplay}</p>
      <script>window.print();</script></body></html>
    `);
    w.document.close();
  };

  const handleCopyAddress = async () => {
    const text = [
      editCustomerName,
      editAddress,
      editStateOrCountry,
      editCustomerPhone ? `Tel: ${editCustomerPhone}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setToast("Адресу скопійовано в буфер!");
    } catch {
      setToast("Не вдалося скопіювати адресу.");
    }
  };

  const handleExportCsv = () => {
    const header = [
      "Order Ref",
      "Mode",
      "Created At",
      "Status",
      "Customer Name",
      "Email",
      "Phone",
      "Product",
      "Finish",
      "Shipping",
      `Total ${SITE_CONFIG.currency}`,
      "State/Country",
      "Address",
      "Tracking",
      "Customer Notes",
      "Admin Notes",
    ];
    const esc = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const rows = orders.map((o) =>
      [
        o.order_ref,
        o.mode,
        o.created_at,
        o.status,
        o.customer_name,
        o.customer_email,
        o.customer_phone,
        o.product_name,
        o.finish,
        o.shipping_method,
        o.total_usd,
        o.state_or_country,
        o.address,
        o.tracking_number,
        o.customer_notes || "",
        o.admin_notes || "",
      ]
        .map(esc)
        .join(",")
    );
    const csv = [header.map(esc).join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `evminov-orders-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleToggleUserRole = async (target: AdminUserRow) => {
    const nextRole = target.role === "admin" ? "user" : "admin";
    const res = await fetch("/api/admin/users", {
      method: "PATCH",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: target.id, role: nextRole }),
    });
    if (res.ok) {
      void loadUsers();
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-slate-50 px-4 py-14 text-center text-sm font-semibold text-slate-600">
        Перевіряємо сесію адміністратора...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-[70vh] bg-slate-50 px-4 py-14">
        <AuthCard
          lang="uk"
          context="admin"
          returnTo="/admin/"
          googleOAuthEnabled={googleOAuthEnabled}
          onAuthenticated={(authed) => setUser(authed)}
        />
      </div>
    );
  }

  if (user.role !== "admin") {
    return (
      <div className="mx-auto max-w-lg px-4 py-16">
        <div className="rounded-3xl border border-rose-200 bg-white p-8 text-center shadow-sm">
          <ShieldAlert className="mx-auto h-12 w-12 text-rose-600" />
          <h1 className="mt-4 font-display text-2xl font-black text-slate-950">
            Немає прав адміністратора
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Ви увійшли як <strong>{user.email}</strong>, але цей акаунт не має ролі
            адміністратора. Додайте цю пошту у змінну{" "}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">
              ADMIN_EMAILS
            </code>{" "}
            у Cloudflare Pages Secrets.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link
              href="/portal/"
              className="rounded-xl border border-slate-300 px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              У Портал Пацієнта
            </Link>
            <button
              type="button"
              onClick={() => void logout()}
              className="rounded-xl bg-slate-950 px-4 py-2.5 text-xs font-bold text-white hover:bg-slate-800"
            >
              Вийти
            </button>
          </div>
        </div>
      </div>
    );
  }

  const customerWaUrl = getWhatsAppUrl(editCustomerPhone);

  return (
    <div className="min-h-screen bg-slate-50 pb-16">
      {/* Top Admin Header */}
      <div className="border-b border-slate-200 bg-[#0B1628] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-5">
          <div>
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-emerald-400">
              <ShieldCheck className="h-4 w-4" />
              <span>
                Evminov Operations CRM (
                  {IS_UKRAINE
                    ? "Ukraine UAH"
                    : IS_EUROPE
                    ? "Europe EUR"
                    : IS_CANADA
                    ? "Canada CAD"
                    : "USA USD"}
                )
              </span>
            </div>
            <h1 className="mt-1 font-display text-2xl font-black">
              Адмін-кабінет замовлень, лідів і гарантій
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <Link
              href="/portal/"
              className="rounded-xl border border-white/15 bg-white/5 px-3 py-2 font-bold text-slate-200 transition hover:bg-white/15"
            >
              Портал клієнта
            </Link>
            <Link
              href="/"
              className="rounded-xl border border-white/15 bg-white/5 px-3 py-2 font-bold text-slate-200 transition hover:bg-white/15"
            >
              На сайт
            </Link>
            <span className="rounded-xl bg-white/10 px-3 py-2 font-semibold text-slate-200">
              {user.name || user.email}
            </span>
            <button
              type="button"
              onClick={() => void logout()}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 px-3 py-2 font-bold text-white transition hover:bg-white/10"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Вийти</span>
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 pt-6">
        {/* KPI Strip (Strict Real Purchase Orders Only) */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-xs font-bold uppercase text-slate-500">Замовлень (покупки)</p>
            <p className="mt-1 text-3xl font-black text-slate-950">{kpis.totalCount}</p>
          </div>
          <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-5 shadow-sm">
            <p className="text-xs font-bold uppercase text-amber-900">Нові / Чекають відповіді</p>
            <p className="mt-1 text-3xl font-black text-amber-950">
              {kpis.newCount}{" "}
              {needsReplyCount > 0 && (
                <span className="text-sm font-extrabold text-amber-700">
                  ({needsReplyCount} у чаті)
                </span>
              )}
            </p>
          </div>
          <div className="rounded-2xl border border-teal-200 bg-teal-50/50 p-5 shadow-sm">
            <p className="text-xs font-bold uppercase text-teal-800">Відправлено / Доставлено</p>
            <p className="mt-1 text-3xl font-black text-teal-950">{kpis.shippedCount}</p>
          </div>
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-5 shadow-sm">
            <p className="text-xs font-bold uppercase text-emerald-800">
              Активна виручка ({SITE_CONFIG.currency})
            </p>
            <p className="mt-1 text-3xl font-black text-emerald-950">
              ${kpis.activeRevenue.toLocaleString("en-US")}
            </p>
          </div>
        </div>

        {/* Growth KPI Scorecard Strip + Batch Follow-ups */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-xs shadow-xs">
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <div>
              <span className="block text-[10px] font-bold uppercase text-slate-500">
                Підтв. / Оплачено ({growthKpis.paidCount})
              </span>
              <span className="text-sm font-black text-emerald-800">
                {growthKpis.paidRevenue.toLocaleString("en-US")} {SITE_CONFIG.currency}
              </span>
            </div>
            <div>
              <span className="block text-[10px] font-bold uppercase text-slate-500">
                AOV (Сер. чек)
              </span>
              <span className="text-sm font-black text-slate-900">
                {growthKpis.aov.toLocaleString("en-US")} {SITE_CONFIG.currency}
              </span>
            </div>
            <div>
              <span className="block text-[10px] font-bold uppercase text-slate-500">
                Lead → Paid CR
              </span>
              <span className="text-sm font-black text-teal-800">
                {growthKpis.leadToPaidCr}%
              </span>
            </div>
            <div>
              <span className="block text-[10px] font-bold uppercase text-slate-500">
                Зависли &gt; 2 год
              </span>
              <span className="text-sm font-black text-amber-800">
                {growthKpis.abandonedPendingCount}
              </span>
            </div>
            <div>
              <span className="block text-[10px] font-bold uppercase text-slate-500">
                B2B / Партнери
              </span>
              <span className="text-sm font-black text-indigo-800">
                {growthKpis.b2bPartnerCount}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={sendingFollowup}
              onClick={() => void handleRunBatchFollowup("abandoned_checkout")}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-teal-300 bg-teal-50 px-3 py-1.5 text-[11px] font-extrabold text-teal-950 transition hover:bg-teal-100 disabled:opacity-50"
            >
              <span>📩 Запустити масове повернення (Batch Recovery)</span>
            </button>
            <button
              type="button"
              disabled={sendingFollowup}
              onClick={() => void handleRunBatchFollowup("review_request")}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-3 py-1.5 text-[11px] font-extrabold text-amber-950 transition hover:bg-amber-100 disabled:opacity-50"
            >
              <span>⭐ Масовий запит відгуків (14+ дн.)</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs & Action Buttons */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex flex-wrap rounded-2xl border border-slate-200 bg-white p-1 shadow-sm">
            <button
              type="button"
              onClick={() => {
                setTab("orders");
                setSelectedOrder(null);
              }}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2 text-xs font-extrabold transition ${
                tab === "orders"
                  ? "bg-slate-950 text-white"
                  : "text-slate-600 hover:text-slate-950"
              }`}
            >
              <Package className="h-4 w-4" />
              <span>Замовлення ({realOrders.length})</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setTab("leads");
                setSelectedOrder(null);
              }}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2 text-xs font-extrabold transition ${
                tab === "leads"
                  ? "bg-teal-700 text-white"
                  : "text-slate-600 hover:text-slate-950"
              }`}
            >
              <Mail className="h-4 w-4" />
              <span>Ліди та B2B ({planLeads.length})</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setTab("warranties");
                setSelectedOrder(null);
              }}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2 text-xs font-extrabold transition ${
                tab === "warranties"
                  ? "bg-emerald-700 text-white"
                  : "text-slate-600 hover:text-slate-950"
              }`}
            >
              <ShieldCheck className="h-4 w-4" />
              <span>Гарантії ({warrantyRegs.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setTab("users")}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2 text-xs font-extrabold transition ${
                tab === "users"
                  ? "bg-slate-950 text-white"
                  : "text-slate-600 hover:text-slate-950"
              }`}
            >
              <Users className="h-4 w-4" />
              <span>Клієнти ({users.length})</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => openManualModalFromPrefill()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-teal-700 px-3.5 py-2 text-xs font-extrabold text-white shadow-sm hover:bg-teal-800"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Нове замовлення (WhatsApp/Тел.)</span>
            </button>
            {tab !== "users" && orders.length > 0 && (
              <button
                type="button"
                onClick={handleExportCsv}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 shadow-sm hover:bg-slate-50"
              >
                <Download className="h-3.5 w-3.5" />
                <span>CSV</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => (tab === "users" ? void loadUsers() : void loadOrders())}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 shadow-sm hover:bg-slate-50"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${busy ? "animate-spin" : ""}`} />
              <span>Оновити</span>
            </button>
          </div>
        </div>

        {/* ORDERS, LEADS & WARRANTIES TABS */}
        {tab !== "users" && (
          <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className={selectedOrder ? "min-w-0 lg:col-span-7" : "min-w-0 lg:col-span-12"}>
              {/* Quick Sub-filters */}
              {tab === "orders" && (
                <div className="mb-3 flex flex-wrap gap-1.5 text-xs">
                  {(
                    [
                      { id: "all", label: `Усі (${realOrders.length})` },
                      { id: "new", label: `Нові (${kpis.newCount})` },
                      {
                        id: "needs_reply",
                        label: `💬 Чекають відповіді (${needsReplyCount})`,
                      },
                      { id: "paid", label: "Оплачені / В роботі" },
                      { id: "shipped", label: "Відправлені / Доставлені" },
                    ] as const
                  ).map((chip) => (
                    <button
                      key={chip.id}
                      type="button"
                      onClick={() => setOrderChip(chip.id)}
                      className={`rounded-full px-3 py-1 font-bold transition ${
                        orderChip === chip.id
                          ? "bg-slate-950 text-white"
                          : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
                      }`}
                    >
                      {chip.label}
                    </button>
                  ))}
                </div>
              )}

              {tab === "leads" && (
                <div className="mb-3 flex flex-wrap gap-1.5 text-xs">
                  {(
                    [
                      { id: "all", label: `Усі ліди (${planLeads.length})` },
                      {
                        id: "b2b",
                        label: `🏢 B2B Клініки (${planLeads.filter(isB2bLead).length})`,
                      },
                      {
                        id: "calculator",
                        label: `📐 Калькулятор / LMN (${planLeads.filter((l) => !isB2bLead(l)).length})`,
                      },
                    ] as const
                  ).map((chip) => (
                    <button
                      key={chip.id}
                      type="button"
                      onClick={() => setLeadSubFilter(chip.id)}
                      className={`rounded-full px-3 py-1 font-bold transition ${
                        leadSubFilter === chip.id
                          ? "bg-teal-700 text-white"
                          : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
                      }`}
                    >
                      {chip.label}
                    </button>
                  ))}
                </div>
              )}

              {/* Search & Status Dropdown */}
              <div className="mb-4 flex flex-wrap gap-3">
                <div className="relative min-w-[220px] flex-1">
                  <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    value={orderSearch}
                    onChange={(e) => setOrderSearch(e.target.value)}
                    placeholder="Пошук: EV-..., email, ім'я, телефон, трекінг..."
                    className="w-full rounded-xl border border-slate-300 bg-white py-2 pl-9 pr-3 text-xs text-slate-900 focus:border-teal-600 focus:outline-none"
                  />
                </div>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800"
                >
                  <option value="">Усі статуси</option>
                  {ORDER_STATUSES.map((s) => (
                    <option key={s.value} value={s.value}>
                      {s.label}
                    </option>
                  ))}
                </select>
                {selectedIds.length > 0 && (
                  <button
                    type="button"
                    disabled={bulkDeleting}
                    onClick={() => void handleBulkDelete(selectedIds)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-3 py-2 text-xs font-extrabold text-white transition hover:bg-rose-700 disabled:opacity-60"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Видалити вибрані ({selectedIds.length})</span>
                  </button>
                )}
                {tab === "orders" && spamOrders.length > 0 && (
                  confirmBulkSpam ? (
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        disabled={bulkDeleting}
                        onClick={() => void handleBulkDelete(spamOrders.map((o) => o.id))}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-rose-700 px-3 py-2 text-xs font-extrabold text-white transition hover:bg-rose-800 disabled:opacity-60"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>Підтвердити видалення {spamOrders.length} спам-записів</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmBulkSpam(false)}
                        className="rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100"
                      >
                        Скасувати
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmBulkSpam(true)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-rose-300 bg-rose-50 px-3 py-2 text-xs font-extrabold text-rose-800 transition hover:bg-rose-100"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Очистити спам ({spamOrders.length})</span>
                    </button>
                  )
                )}
              </div>

              {/* Orders Table */}
              <div className="overflow-x-auto rounded-3xl border border-slate-200 bg-white shadow-sm">
                <table className="w-full min-w-[680px] border-collapse text-left text-xs">
                  <thead className="border-b border-slate-200 bg-slate-50 text-[11px] uppercase text-slate-500">
                    <tr>
                      <th className="w-9 p-3.5">
                        <input
                          type="checkbox"
                          aria-label="Вибрати всі"
                          checked={
                            visibleOrders.length > 0 &&
                            visibleOrders.every((o) => selectedIds.includes(o.id))
                          }
                          onChange={(e) => {
                            if (e.target.checked) {
                              setSelectedIds(visibleOrders.map((o) => o.id));
                            } else {
                              setSelectedIds([]);
                            }
                          }}
                          className="h-3.5 w-3.5 accent-teal-700"
                        />
                      </th>
                      <th className="p-3.5 font-bold">Номер / Дата</th>
                      <th className="p-3.5 font-bold">Клієнт</th>
                      <th className="p-3.5 font-bold">
                        {tab === "leads"
                          ? "Джерело / Параметри"
                          : tab === "warranties"
                            ? "Модель / Регіон"
                            : "Склад / Сума"}
                      </th>
                      <th className="p-3.5 font-bold">Статус</th>
                      <th className="p-3.5 text-right font-bold">Дія</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {visibleOrders.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="p-8 text-center text-slate-500">
                          Записів за цим фільтром поки немає.
                        </td>
                      </tr>
                    ) : (
                      visibleOrders.map((ord) => {
                        const active = selectedOrder?.id === ord.id;
                        const replyWaiting = needsOperatorReply(ord);
                        const b2b = tab === "leads" && isB2bLead(ord);
                        const likelySpam = isLikelySpamOrder(ord);
                        const checked = selectedIds.includes(ord.id);
                        return (
                          <tr
                            key={ord.id}
                            onClick={() => openOrderEditor(ord)}
                            className={`cursor-pointer transition hover:bg-slate-50 ${
                              active ? "bg-teal-50/60" : ""
                            }`}
                          >
                            <td
                              className="p-3.5"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <input
                                type="checkbox"
                                aria-label={`Вибрати ${ord.order_ref}`}
                                checked={checked}
                                onChange={(e) => {
                                  if (e.target.checked) {
                                    setSelectedIds((prev) =>
                                      prev.includes(ord.id) ? prev : [...prev, ord.id]
                                    );
                                  } else {
                                    setSelectedIds((prev) =>
                                      prev.filter((id) => id !== ord.id)
                                    );
                                  }
                                }}
                                className="h-3.5 w-3.5 accent-teal-700"
                              />
                            </td>
                            <td className="p-3.5">
                              <div className="flex items-center gap-1.5 font-mono font-extrabold text-slate-950">
                                <span>{ord.order_ref}</span>
                                {likelySpam && (
                                  <span className="rounded bg-rose-100 px-1.5 py-0.5 font-sans text-[10px] font-extrabold text-rose-700">
                                    СПАМ?
                                  </span>
                                )}
                              </div>
                              <div className="mt-0.5 text-[11px] text-slate-500">
                                {formatDateShort(ord.created_at)}
                              </div>
                            </td>
                            <td className="p-3.5">
                              <div className="font-bold text-slate-900">
                                {ord.customer_name || "—"}
                              </div>
                              <div className="text-slate-600">{ord.customer_email}</div>
                              {ord.customer_phone && (
                                <div className="text-[11px] text-slate-500">
                                  {ord.customer_phone}
                                </div>
                              )}
                            </td>
                            <td className="p-3.5">
                              {b2b && (
                                <span className="mb-1 inline-flex items-center gap-1 rounded-md bg-indigo-100 px-2 py-0.5 text-[10px] font-extrabold text-indigo-900">
                                  <Building2 className="h-3 w-3" />
                                  B2B Клініка
                                </span>
                              )}
                              <div className="font-bold text-slate-900">
                                {ord.product_name || ord.mode}
                              </div>
                              {ord.mode === "protocol_lead" || ord.mode === "warranty_registration" ? (
                                <div className="mt-0.5 line-clamp-2 text-[11px] text-teal-800">
                                  {ord.customer_notes || ord.state_or_country || "—"}
                                </div>
                              ) : (
                                <>
                                  <div className="text-[11px] text-slate-500">
                                    {ord.finish} • {ord.shipping_method}
                                    {ord.include_stand ? " + Stand" : ""}
                                  </div>
                                  {ord.total_usd > 0 && (
                                    <div className="mt-0.5 font-extrabold text-teal-800">
                                      ${ord.total_usd} {SITE_CONFIG.currency}
                                    </div>
                                  )}
                                </>
                              )}
                            </td>
                            <td className="p-3.5">
                              <span
                                className={`inline-block rounded-full px-2.5 py-1 text-[11px] font-extrabold ${getStatusBadge(
                                  ord.status
                                )}`}
                              >
                                {getStatusLabel(ord.status)}
                              </span>
                              {replyWaiting && (
                                <div className="mt-1 inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-extrabold text-amber-900">
                                  💬 Відповідь клієнта
                                </div>
                              )}
                              {ord.tracking_number && (
                                <div className="mt-1 flex items-center gap-1 font-mono text-[11px] text-slate-600">
                                  <Truck className="h-3 w-3" />
                                  <span>{ord.tracking_number}</span>
                                </div>
                              )}
                            </td>
                            <td className="p-3.5 text-right">
                              <div className="flex justify-end gap-1.5">
                                {tab === "leads" && (
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      openManualModalFromPrefill({
                                        name: ord.customer_name,
                                        email: ord.customer_email,
                                        phone: ord.customer_phone,
                                        state: ord.state_or_country,
                                        address: ord.address,
                                        productSlug: ord.product_slug,
                                        notes: `Конвертовано з ліда ${ord.order_ref}`,
                                      });
                                    }}
                                    className="rounded-lg bg-emerald-600 px-2.5 py-1.5 text-[11px] font-bold text-white hover:bg-emerald-700"
                                  >
                                    + У замовлення
                                  </button>
                                )}
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    openOrderEditor(ord);
                                  }}
                                  className="rounded-lg bg-slate-900 px-3 py-1.5 text-[11px] font-bold text-white hover:bg-teal-700"
                                >
                                  Редагувати
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Sticky Scrollable Right-Hand Order Editor */}
            {selectedOrder && (
              <div className="lg:col-span-5">
                <form
                  onSubmit={handleSaveOrder}
                  className="sticky top-4 max-h-[calc(100vh-2rem)] space-y-4 overflow-y-auto rounded-3xl border border-slate-200 bg-white p-5 shadow-md sm:p-6"
                >
                  {/* Editor Header & Quick Utility Strip */}
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-mono text-xs font-extrabold text-teal-700">
                        {selectedOrder.order_ref} • {selectedOrder.mode}
                      </p>
                      <h2 className="mt-0.5 font-display text-lg font-black text-slate-950">
                        {selectedOrder.product_name || selectedOrder.mode}
                      </h2>
                      <p className="text-xs text-slate-500">
                        {selectedOrder.customer_email} • Benefits Doc:{" "}
                        {selectedOrder.include_hsa_doc ? "Так" : "Ні"}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedOrder(null)}
                      className="rounded-lg px-2 py-1 text-xs font-bold text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                    >
                      ✕
                    </button>
                  </div>

                  {/* Quick Actions Bar */}
                  <div className="flex flex-wrap items-center gap-1.5 border-y border-slate-100 py-2.5 text-[11px] font-bold">
                    <button
                      type="button"
                      onClick={() => handlePrintAdminInvoice(selectedOrder)}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-slate-800 hover:bg-slate-100"
                    >
                      <Printer className="h-3.5 w-3.5" />
                      <span>Інвойс</span>
                    </button>
                    {customerWaUrl && (
                      <a
                        href={customerWaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1.5 text-emerald-900 hover:bg-emerald-100"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        <span>WhatsApp</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => void handleCopyAddress()}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-slate-700 hover:bg-slate-100"
                    >
                      <Copy className="h-3.5 w-3.5" />
                      <span>Копіювати адресу</span>
                    </button>
                    {selectedOrder.mode === "protocol_lead" && (
                      <button
                        type="button"
                        onClick={() =>
                          openManualModalFromPrefill({
                            name: selectedOrder.customer_name,
                            email: selectedOrder.customer_email,
                            phone: selectedOrder.customer_phone,
                            state: selectedOrder.state_or_country,
                            address: selectedOrder.address,
                            productSlug: selectedOrder.product_slug,
                            notes: `Конвертовано з ліда ${selectedOrder.order_ref}`,
                          })
                        }
                        className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2.5 py-1.5 text-white hover:bg-emerald-700"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        <span>У замовлення</span>
                      </button>
                    )}
                    <div className="ml-auto">
                      {confirmDeleteId === selectedOrder.id ? (
                        <button
                          type="button"
                          disabled={deletingOrder}
                          onClick={() => void handleDeleteOrder(selectedOrder.id)}
                          className="inline-flex items-center gap-1 rounded-lg bg-rose-600 px-2.5 py-1.5 text-white hover:bg-rose-700 disabled:opacity-50"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span>{deletingOrder ? "..." : "Підтвердити?"}</span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(selectedOrder.id)}
                          className="inline-flex items-center gap-1 rounded-lg border border-rose-200 px-2.5 py-1.5 text-rose-700 hover:bg-rose-50"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span>Видалити</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Customer Contact & Shipping */}
                  <div className="grid gap-2.5 rounded-2xl bg-slate-50 p-3.5 text-xs sm:grid-cols-2">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500">
                        Ім&apos;я клієнта
                      </label>
                      <input
                        type="text"
                        value={editCustomerName}
                        onChange={(e) => setEditCustomerName(e.target.value)}
                        className="mt-0.5 w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-900"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500">
                        Телефон
                      </label>
                      <input
                        type="text"
                        value={editCustomerPhone}
                        onChange={(e) => setEditCustomerPhone(e.target.value)}
                        placeholder="+1 ..."
                        className="mt-0.5 w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-900"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500">
                        Штат / Провінція / Країна
                      </label>
                      <input
                        type="text"
                        value={editStateOrCountry}
                        onChange={(e) => setEditStateOrCountry(e.target.value)}
                        className="mt-0.5 w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-900"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500">
                        Сума ($ {SITE_CONFIG.currency})
                      </label>
                      <input
                        type="number"
                        step="1"
                        value={editTotalUsd}
                        onChange={(e) => setEditTotalUsd(e.target.value)}
                        className="mt-0.5 w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-bold text-teal-800"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-[11px] font-bold text-slate-500">
                        Адреса доставки
                      </label>
                      <input
                        type="text"
                        value={editAddress}
                        onChange={(e) => setEditAddress(e.target.value)}
                        placeholder="Вулиця, місто, індекс..."
                        className="mt-0.5 w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-900"
                      />
                    </div>
                  </div>

                  {/* Full Order Composition Editor */}
                  <div className="space-y-2.5 rounded-2xl border border-slate-200 bg-white p-3.5 text-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-600">
                        Склад замовлення
                      </span>
                      <div className="flex items-center gap-1.5">
                        <select
                          aria-label="Валюта прайсу"
                          value={editCurrency}
                          onChange={(e) => setEditCurrency(e.target.value as "USD" | "CAD" | "EUR" | "UAH")}
                          className="rounded-lg border border-slate-200 bg-white px-2 py-1 text-[11px] font-bold text-slate-800"
                        >
                          <option value="USD">USD</option>
                          <option value="CAD">CAD</option>
                          <option value="EUR">EUR</option>
                          <option value="UAH">UAH</option>
                        </select>
                        <button
                          type="button"
                          onClick={handleRecalcSelectedOrder}
                          className="inline-flex items-center gap-1 rounded-lg bg-teal-50 px-2.5 py-1 text-[11px] font-bold text-teal-900 hover:bg-teal-100"
                        >
                          <Calculator className="h-3 w-3" />
                          <span>Перерахувати за прайсом</span>
                        </button>
                      </div>
                    </div>

                    <div className="grid gap-2 sm:grid-cols-2">
                      <div>
                        <label className="block text-[11px] font-bold text-slate-500">
                          Модель
                        </label>
                        <select
                          value={editProductSlug}
                          onChange={(e) => setEditProductSlug(e.target.value)}
                          className="mt-0.5 w-full rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs"
                        >
                          {PRODUCTS.map((p) => (
                            <option key={p.slug} value={p.slug}>
                              {p.name}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-slate-500">
                          Ширина дошки
                        </label>
                        <select
                          value={editWidth}
                          onChange={(e) =>
                            setEditWidth(e.target.value as "standard" | "wide")
                          }
                          className="mt-0.5 w-full rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs"
                        >
                          <option value="standard">Standard 26 cm (до 220 lbs)</option>
                          <option value="wide">Reinforced Wide 30 cm (до 330 lbs)</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-slate-500">
                          Колір / Порода
                        </label>
                        <select
                          value={
                            FINISH_PRESETS.includes(editFinish) ? editFinish : "__custom"
                          }
                          onChange={(e) => {
                            if (e.target.value !== "__custom") {
                              setEditFinish(e.target.value);
                            }
                          }}
                          className="mt-0.5 w-full rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs"
                        >
                          {FINISH_PRESETS.map((f) => (
                            <option key={f} value={f}>
                              {f}
                            </option>
                          ))}
                          {!FINISH_PRESETS.includes(editFinish) && (
                            <option value="__custom">{editFinish}</option>
                          )}
                        </select>
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-slate-500">
                          Спосіб доставки
                        </label>
                        <select
                          value={editShippingMethod}
                          onChange={(e) =>
                            setEditShippingMethod(e.target.value as "express" | "direct")
                          }
                          className="mt-0.5 w-full rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs"
                        >
                          <option value="express">
                            {IS_CANADA ? "Canada Express Air" : "California Express"}
                          </option>
                          <option value="direct">Direct Workshop (~2 тижні)</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-slate-500">
                        Офіційні аксесуари
                      </label>
                      <div className="mt-1 grid gap-1.5 sm:grid-cols-2">
                        {OFFICIAL_ACCESSORIES.map((acc) => {
                          const checked = editAccessories.includes(acc.id);
                          return (
                            <label
                              key={acc.id}
                              className="flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 px-2 py-1 text-[11px]"
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() =>
                                  setEditAccessories((prev) =>
                                    checked
                                      ? prev.filter((id) => id !== acc.id)
                                      : [...prev, acc.id]
                                  )
                                }
                                className="h-3.5 w-3.5 accent-teal-700"
                              />
                              <span className="truncate font-semibold text-slate-800">
                                {acc.name.uk} (${editCurrency === "CAD" ? `${acc.priceCad} CAD` : acc.priceUsdBase})
                              </span>
                            </label>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-slate-500">
                        Назва в чеку клієнта
                      </label>
                      <input
                        type="text"
                        value={editProductName}
                        onChange={(e) => setEditProductName(e.target.value)}
                        className="mt-0.5 w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs text-slate-900"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500">
                        Примітка / Деталі для клієнта
                      </label>
                      <textarea
                        rows={2}
                        value={editCustomerNotes}
                        onChange={(e) => setEditCustomerNotes(e.target.value)}
                        className="mt-0.5 w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs text-slate-700"
                      />
                    </div>
                  </div>

                  {/* Status & Tracking */}
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-bold text-slate-700">
                        Статус замовлення
                      </label>
                      <select
                        value={editStatus}
                        onChange={(e) => setEditStatus(e.target.value)}
                        className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-900"
                      >
                        {ORDER_STATUSES.map((s) => (
                          <option key={s.value} value={s.value}>
                            {s.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700">
                        Трекінг (UPS / FedEx / CA Post / Meest)
                      </label>
                      <input
                        type="text"
                        value={editTracking}
                        onChange={(e) => setEditTracking(e.target.value)}
                        placeholder="1Z999AA10123456784"
                        className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 font-mono text-xs text-slate-900"
                      />
                    </div>
                  </div>

                  {/* Admin Internal Notes */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700">
                      Внутрішні нотатки адміна (клієнт не бачить)
                    </label>
                    <textarea
                      rows={2}
                      value={editNotes}
                      onChange={(e) => setEditNotes(e.target.value)}
                      placeholder="Собівартість, перевірка оплати, коментар складу..."
                      className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-xs text-slate-900"
                    />
                  </div>

                  {/* Single Unified Customer Chat & Message Composer */}
                  <div className="rounded-2xl border border-teal-200 bg-teal-50/30 p-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-teal-900">
                        <MessageSquare className="h-3.5 w-3.5 text-teal-700" />
                        <span>
                          Переписка з клієнтом ({(selectedOrder.events || []).length})
                        </span>
                      </h3>
                      <span className="text-[10px] font-semibold text-slate-500">
                        {editCustomerMessage.length.toLocaleString("en-US")} / 20 000
                      </span>
                    </div>

                    {(selectedOrder.events || []).length > 0 && (
                      <div className="mt-2.5 max-h-44 space-y-2 overflow-y-auto pr-1">
                        {(selectedOrder.events || []).map((ev) => (
                          <div
                            key={ev.id}
                            className={`rounded-xl px-3 py-2 text-[11px] ${
                              ev.author_role === "customer"
                                ? "border border-amber-200 bg-amber-50 text-amber-950"
                                : "border border-slate-200 bg-white text-slate-800"
                            }`}
                          >
                            <div className="flex justify-between gap-2 text-[10px] text-slate-500">
                              <strong className="text-slate-700">
                                {ev.author_name || ev.author_role}
                              </strong>
                              <span>{formatDateShort(ev.created_at)}</span>
                            </div>
                            <p className="mt-0.5 whitespace-pre-line">{ev.message}</p>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          setEditCustomerMessage(
                            buildDirectPaymentDetailsTemplate(
                              selectedOrder,
                              SITE_CONFIG.currency
                            )
                          )
                        }
                        className="rounded-lg border border-emerald-300 bg-emerald-50 px-2 py-1 text-[10px] font-extrabold text-emerald-950 hover:bg-emerald-100"
                      >
                        💳 Вставити шаблон прямих реквізитів
                      </button>
                      {QUICK_TEMPLATES.map((tpl) => (
                        <button
                          key={tpl.label}
                          type="button"
                          onClick={() => setEditCustomerMessage(tpl.text)}
                          className="rounded-lg border border-teal-200 bg-white px-2 py-1 text-[10px] font-bold text-teal-900 hover:bg-teal-100"
                        >
                          + {tpl.label}
                        </button>
                      ))}
                    </div>

                    <textarea
                      rows={4}
                      value={editCustomerMessage}
                      onChange={(e) => setEditCustomerMessage(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
                          e.preventDefault();
                          void handleSendQuickMessage();
                        }
                      }}
                      placeholder="Єдине поле відповіді: текст піде в Портал клієнта та Email-тред (Cmd/Ctrl+Enter)..."
                      className="mt-2 w-full resize-y rounded-xl border border-teal-300 bg-white px-3 py-2 text-xs leading-relaxed text-slate-900 focus:border-teal-600 focus:outline-none"
                    />

                    <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                      <label className="flex cursor-pointer items-center gap-2 text-[11px] font-semibold text-teal-950">
                        <input
                          type="checkbox"
                          checked={notifyCustomer}
                          onChange={(e) => setNotifyCustomer(e.target.checked)}
                          className="h-3.5 w-3.5 accent-teal-700"
                        />
                        <span>Дублювати на Email (Resend)</span>
                      </label>
                      {editCustomerMessage.trim() && (
                        <button
                          type="button"
                          disabled={savingOrder}
                          onClick={() => void handleSendQuickMessage()}
                          className="inline-flex items-center gap-1 rounded-xl bg-teal-700 px-3 py-1.5 text-[11px] font-extrabold text-white hover:bg-teal-800 disabled:opacity-50"
                        >
                          <Send className="h-3 w-3" />
                          <span>Надіслати зараз</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {toast && (
                    <div className="flex items-center gap-2 rounded-xl bg-emerald-50 px-3.5 py-2.5 text-xs font-bold text-emerald-900">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                      <span>{toast}</span>
                    </div>
                  )}

                  {(selectedOrder.status === "new" ||
                    selectedOrder.status === "pending" ||
                    selectedOrder.status === "awaiting_payment") &&
                    selectedOrder.mode === "order_reservation" && (
                      <button
                        type="button"
                        disabled={sendingFollowup}
                        onClick={() => void handleSendRecoveryEmail(selectedOrder.id)}
                        className="w-full rounded-2xl border border-teal-300 bg-teal-50 py-2.5 text-xs font-black text-teal-950 transition hover:bg-teal-100 disabled:opacity-50"
                      >
                        {sendingFollowup
                          ? "Надсилаємо лист-повернення..."
                          : "📩 Надіслати лист-повернення (незавершене замовлення)"}
                      </button>
                    )}

                  {selectedOrder.status === "delivered" && (
                    <button
                      type="button"
                      disabled={sendingFollowup}
                      onClick={() => void handleSendReviewRequest(selectedOrder.id)}
                      className="w-full rounded-2xl border border-amber-300 bg-amber-50 py-2.5 text-xs font-black text-amber-950 transition hover:bg-amber-100 disabled:opacity-50"
                    >
                      {sendingFollowup
                        ? "Надсилаємо запит..."
                        : "⭐ Надіслати запит на відгук і фото (+5% код)"}
                    </button>
                  )}

                  <button
                    type="submit"
                    disabled={savingOrder}
                    className="w-full rounded-2xl bg-slate-950 py-3 text-sm font-black text-white shadow transition hover:bg-teal-700 disabled:opacity-50"
                  >
                    {savingOrder ? "Збереження..." : "Зберегти всі зміни"}
                  </button>
                </form>
              </div>
            )}
          </div>
        )}

        {/* USERS TAB */}
        {tab === "users" && (
          <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className={selectedUser ? "min-w-0 lg:col-span-8" : "min-w-0 lg:col-span-12"}>
              <div className="mb-4 max-w-md">
                <div className="relative">
                  <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    value={userSearch}
                    onChange={(e) => setUserSearch(e.target.value)}
                    placeholder="Пошук користувача за email, іменем, телефоном..."
                    className="w-full rounded-xl border border-slate-300 bg-white py-2 pl-9 pr-3 text-xs text-slate-900 focus:border-teal-600 focus:outline-none"
                  />
                </div>
              </div>

              <div className="overflow-x-auto rounded-3xl border border-slate-200 bg-white shadow-sm">
                <table className="w-full min-w-[700px] border-collapse text-left text-xs">
                  <thead className="border-b border-slate-200 bg-slate-50 text-[11px] uppercase text-slate-500">
                    <tr>
                      <th className="p-3.5 font-bold">Користувач</th>
                      <th className="p-3.5 font-bold">Вхід</th>
                      <th className="p-3.5 font-bold">Замовлення</th>
                      <th className="p-3.5 font-bold">Реєстрація / Вхід</th>
                      <th className="p-3.5 font-bold">Роль</th>
                      <th className="p-3.5 text-right font-bold">Дії</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {users.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="p-8 text-center text-slate-500">
                          Зареєстрованих користувачів поки немає.
                        </td>
                      </tr>
                    ) : (
                      users.map((u) => (
                        <tr
                          key={u.id}
                          onClick={() => setSelectedUser(u)}
                          className={`cursor-pointer hover:bg-slate-50 ${
                            selectedUser?.id === u.id ? "bg-teal-50/60" : ""
                          }`}
                        >
                          <td className="p-3.5">
                            <div className="font-bold text-slate-950">{u.name || "—"}</div>
                            <div className="text-slate-600">{u.email}</div>
                            {u.phone && (
                              <div className="text-[11px] text-slate-500">{u.phone}</div>
                            )}
                          </td>
                          <td className="p-3.5">
                            <div className="flex flex-wrap gap-1">
                              {u.has_google ? (
                                <span className="rounded-md bg-blue-50 px-2 py-0.5 text-[11px] font-bold text-blue-800">
                                  Google
                                </span>
                              ) : null}
                              {u.has_password ? (
                                <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-700">
                                  Email/Pass
                                </span>
                              ) : null}
                            </div>
                          </td>
                          <td className="p-3.5">
                            <div className="font-extrabold text-slate-900">
                              {u.order_count} шт.
                            </div>
                            {u.total_spent_usd > 0 && (
                              <div className="text-[11px] font-bold text-teal-700">
                                ${u.total_spent_usd} {SITE_CONFIG.currency}
                              </div>
                            )}
                          </td>
                          <td className="p-3.5 text-[11px] text-slate-600">
                            <div>{formatDateShort(u.created_at)}</div>
                            <div className="text-slate-400">
                              Вхід: {formatDateShort(u.last_login_at)}
                            </div>
                          </td>
                          <td className="p-3.5">
                            <span
                              className={`rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${
                                u.role === "admin"
                                  ? "bg-amber-100 text-amber-900"
                                  : "bg-slate-100 text-slate-700"
                              }`}
                            >
                              {u.role}
                            </span>
                          </td>
                          <td className="p-3.5 text-right">
                            <div className="flex justify-end gap-1.5">
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  openManualModalFromPrefill({
                                    name: u.name,
                                    email: u.email,
                                    phone: u.phone,
                                    state: u.shipping_state,
                                    address: [
                                      u.shipping_address,
                                      u.shipping_city,
                                      u.shipping_zip,
                                    ]
                                      .filter(Boolean)
                                      .join(", "),
                                  });
                                }}
                                className="rounded-lg bg-emerald-600 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-emerald-700"
                              >
                                + Замовлення
                              </button>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setOrderSearch(u.email);
                                  setStatusFilter("");
                                  setTab("orders");
                                }}
                                className="rounded-lg border border-slate-200 px-2.5 py-1 text-[11px] font-bold text-slate-700 hover:bg-slate-100"
                              >
                                Пошук
                              </button>
                              {u.id !== user.id && (
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    void handleToggleUserRole(u);
                                  }}
                                  className="rounded-lg bg-slate-900 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-teal-700"
                                >
                                  {u.role === "admin" ? "Зняти admin" : "Admin"}
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {selectedUser && (
              <div className="lg:col-span-4">
                <div className="sticky top-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-md">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-xs font-extrabold uppercase text-teal-700">
                        Профіль клієнта
                      </p>
                      <h2 className="mt-0.5 font-display text-lg font-black text-slate-950">
                        {selectedUser.name || "Без імені"}
                      </h2>
                      <p className="text-xs text-slate-500">{selectedUser.email}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedUser(null)}
                      className="rounded-lg px-2 py-1 text-xs font-bold text-slate-400 hover:bg-slate-100"
                    >
                      ✕
                    </button>
                  </div>

                  <div className="mt-4 space-y-2.5 rounded-2xl bg-slate-50 p-4 text-xs text-slate-700">
                    <p>
                      <strong>Телефон:</strong> {selectedUser.phone || "Не вказано"}
                    </p>
                    <p>
                      <strong>Мова:</strong> {selectedUser.locale || "en"}
                    </p>
                    <p className="flex items-start gap-1.5">
                      <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-700" />
                      <span>
                        <strong>Збережена адреса:</strong>{" "}
                        {[
                          selectedUser.shipping_address,
                          selectedUser.shipping_city,
                          selectedUser.shipping_state,
                          selectedUser.shipping_zip,
                        ]
                          .filter(Boolean)
                          .join(", ") || "Ще не заповнена"}
                      </span>
                    </p>
                    {selectedUser.delivery_notes && (
                      <p>
                        <strong>Примітка кур&apos;єру:</strong> {selectedUser.delivery_notes}
                      </p>
                    )}
                    <p>
                      <strong>Замовлень / LTV:</strong> {selectedUser.order_count} шт. •{" "}
                      <strong className="text-teal-800">
                        ${selectedUser.total_spent_usd} {SITE_CONFIG.currency}
                      </strong>
                    </p>
                  </div>

                  <div className="mt-4 grid gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        openManualModalFromPrefill({
                          name: selectedUser.name,
                          email: selectedUser.email,
                          phone: selectedUser.phone,
                          state: selectedUser.shipping_state,
                          address: [
                            selectedUser.shipping_address,
                            selectedUser.shipping_city,
                            selectedUser.shipping_zip,
                          ]
                            .filter(Boolean)
                            .join(", "),
                        })
                      }
                      className="w-full rounded-xl bg-emerald-600 py-2.5 text-xs font-extrabold text-white hover:bg-emerald-700"
                    >
                      + Створити замовлення для клієнта
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setOrderSearch(selectedUser.email);
                        setStatusFilter("");
                        setTab("orders");
                      }}
                      className="w-full rounded-xl bg-slate-950 py-2.5 text-xs font-extrabold text-white hover:bg-teal-700"
                    >
                      Переглянути замовлення клієнта
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* MANUAL / CONVERTED ORDER MODAL */}
      {showManualModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/60 p-4">
          <form
            onSubmit={handleCreateManualOrder}
            className="my-auto w-full max-w-2xl rounded-3xl bg-white p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-black text-slate-950">
                Нове замовлення ({SITE_CONFIG.currency})
              </h2>
              <button
                type="button"
                onClick={() => setShowManualModal(false)}
                className="rounded-lg px-2 py-1 text-xs font-bold text-slate-400 hover:bg-slate-100"
              >
                ✕
              </button>
            </div>

            <div className="mt-4 grid gap-3 text-xs sm:grid-cols-2">
              <div>
                <label className="block font-bold text-slate-700">Ім&apos;я клієнта *</label>
                <input
                  type="text"
                  required
                  value={mName}
                  onChange={(e) => setMName(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700">Email клієнта *</label>
                <input
                  type="email"
                  required
                  value={mEmail}
                  onChange={(e) => setMEmail(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700">Телефон</label>
                <input
                  type="tel"
                  value={mPhone}
                  onChange={(e) => setMPhone(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700">Модель</label>
                <select
                  value={mProduct}
                  onChange={(e) => {
                    const nextSlug = e.target.value;
                    setMProduct(nextSlug);
                    setMTotal(
                      String(computeBundlePricing(nextSlug, mWidth, mShipping, mAccessories, mCurrency).total)
                    );
                  }}
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2"
                >
                  {PRODUCTS.map((p) => (
                    <option key={p.slug} value={p.slug}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-bold text-slate-700">Ширина дошки</label>
                <select
                  value={mWidth}
                  onChange={(e) => {
                    const nextW = e.target.value as "standard" | "wide";
                    setMWidth(nextW);
                    setMTotal(
                      String(computeBundlePricing(mProduct, nextW, mShipping, mAccessories, mCurrency).total)
                    );
                  }}
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2"
                >
                  <option value="standard">Standard 26 cm</option>
                  <option value="wide">Reinforced Wide 30 cm</option>
                </select>
              </div>
              <div>
                <label className="block font-bold text-slate-700">Доставка</label>
                <select
                  value={mShipping}
                  onChange={(e) => {
                    const nextShip = e.target.value as "express" | "direct";
                    setMShipping(nextShip);
                    setMTotal(
                      String(computeBundlePricing(mProduct, mWidth, nextShip, mAccessories, mCurrency).total)
                    );
                  }}
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2"
                >
                  <option value="express">
                    {IS_CANADA ? "Canada Express Air" : "California Express"}
                  </option>
                  <option value="direct">Direct Workshop</option>
                </select>
              </div>
              <div>
                <label className="block font-bold text-slate-700">Колір / Дерево</label>
                <select
                  value={mFinish}
                  onChange={(e) => setMFinish(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2"
                >
                  {FINISH_PRESETS.map((f) => (
                    <option key={f} value={f}>
                      {f}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-bold text-slate-700">
                  Сума і валюта прайсу
                </label>
                <div className="mt-1 flex gap-2">
                  <select
                    aria-label="Валюта нового замовлення"
                    value={mCurrency}
                    onChange={(e) => {
                      const nextCur = e.target.value as "USD" | "CAD" | "EUR" | "UAH";
                      setMCurrency(nextCur);
                      setMTotal(
                        String(
                          computeBundlePricing(mProduct, mWidth, mShipping, mAccessories, nextCur)
                            .total
                        )
                      );
                    }}
                    className="rounded-xl border border-slate-300 bg-white px-2.5 py-2 font-bold text-slate-800"
                  >
                    <option value="USD">USD</option>
                    <option value="CAD">CAD</option>
                    <option value="EUR">EUR</option>
                    <option value="UAH">UAH</option>
                  </select>
                  <input
                    type="number"
                    value={mTotal}
                    onChange={(e) => setMTotal(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 font-bold text-teal-800"
                  />
                </div>
              </div>

              <div className="sm:col-span-2">
                <label className="block font-bold text-slate-700">Офіційні аксесуари</label>
                <div className="mt-1 grid gap-1.5 sm:grid-cols-2">
                  {OFFICIAL_ACCESSORIES.map((acc) => {
                    const checked = mAccessories.includes(acc.id);
                    return (
                      <label
                        key={acc.id}
                        className="flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 px-3 py-1.5"
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => {
                            const nextAcc = checked
                              ? mAccessories.filter((id) => id !== acc.id)
                              : [...mAccessories, acc.id];
                            setMAccessories(nextAcc);
                            setMTotal(
                              String(
                                computeBundlePricing(
                                  mProduct,
                                  mWidth,
                                  mShipping,
                                  nextAcc,
                                  mCurrency
                                ).total
                              )
                            );
                          }}
                          className="h-4 w-4 accent-teal-700"
                        />
                        <span className="font-semibold text-slate-800">
                          {acc.name.uk} (${mCurrency === "CAD" ? `${acc.priceCad} CAD` : acc.priceUsdBase})
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700">Штат / Провінція / Країна</label>
                <input
                  type="text"
                  value={mState}
                  onChange={(e) => setMState(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700">Адреса доставки</label>
                <input
                  type="text"
                  value={mAddress}
                  onChange={(e) => setMAddress(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block font-bold text-slate-700">Примітка замовлення</label>
                <input
                  type="text"
                  value={mNotes}
                  onChange={(e) => setMNotes(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2"
                />
              </div>
            </div>

            <label className="mt-4 flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-700">
              <input
                type="checkbox"
                checked={mNotify}
                onChange={(e) => setMNotify(e.target.checked)}
                className="h-4 w-4 accent-teal-700"
              />
              <span>Надіслати клієнту лист підтвердження (Resend)</span>
            </label>

            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowManualModal(false)}
                className="rounded-xl border border-slate-300 px-4 py-2 text-xs font-bold text-slate-700"
              >
                Скасувати
              </button>
              <button
                type="submit"
                disabled={creatingManual}
                className="rounded-xl bg-teal-700 px-5 py-2 text-xs font-extrabold text-white hover:bg-teal-800 disabled:opacity-50"
              >
                {creatingManual ? "Створення..." : "Створити замовлення"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
