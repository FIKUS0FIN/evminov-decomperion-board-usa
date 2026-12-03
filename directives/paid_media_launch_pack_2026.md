# 🚀 Evminov Paid Media & Marketplace Launch Pack (2026)

> **Джерело даних:** Дедуплікована база з 5,008 ключових слів ([keyword_master_database_2026-12-02.csv](file:///Users/dimasymonenko/Desktop/Apex_Root_LLC_Consultant/Apex_Root_Projects/Evminov-Board/analiticsv1/keyword_master_database_2026-12-02.csv)) + захищена архітектура трекінгу (`functions/api/stripe-webhook.ts`, `functions/_lib/server-analytics.ts`, `src/lib/gtm.ts`).
> **Класифікація:** General Wellness & Spine Conditioning Equipment (**HTS 9506.91.0030**). У всіх оголошеннях заборонено згадувати непідтверджені медичні сертифікації чи звертатися до особистих діагнозів аудиторії.

---

## 1. Google Ads — 4-кампанійна структура (коли запускатимете Search & Shopping)

### Бюджетна пріоритизація на старті (від найвищого ROAS до масштабу)

| Кампанія | Ринок / Мова | Цільові кластери з бази | Посадкові сторінки | Чому пріоритет |
| :--- | :--- | :--- | :--- | :--- |
| **C1: Brand & Diaspora (Instant ROI)** | US, CA, EU, IL (`RU`, `UK`, `HE`) | `Brand_Diaspora_RU_UK`, `Brand_Evminov_EN`, `לוח יבמינוב` | `/ru/`, `/uk/`, `https://evminov.shop/he/` | Покупці вже знають бренд — мінімальний CPC, миттєві оплати |
| **C2: Competitor Interception** | US, CA, UK (`EN`) | `Inversion_Table_Core`, `Competitor_Teeter_Innova_Ironman`, `Decompression_Machine_Cost`, `Competitor_Saunders_TENS` | `/compare/evminov-vs-inversion-table/`, `/compare/evminov-vs-teeter/`, `/guides/drx9000-spinal-decompression-therapy-cost-vs-home-board-guide/` | Люди вже готові купувати альтернативу за \$350–\$500 або шукають ціну DRX9000 |
| **C3: Blue Ocean Languages** | US (`ES`: FL, TX, CA, NJ, IL) + CA (`FR`: Québec) | `Spanish_US_Exercises_Devices` (141 T1 Gold), `French_Canada_Quebec` (116 T1 Gold) | `/es/`, `/fr/compare/evminov-vs-inversion-table/` | 257 високоінтентних T1-ключів із в рази дешевшим кліком, ніж в `US_EN` |
| **C4: Standard Google Shopping + Core EN** | US, CA, EU, IL | Фіди `/merchant-feed.xml`, `Decompression_Home_Core`, `Portable_HeavyDuty_Wood`, `Cervical_Glisson_Traction` | `/products/3-piece-travel-board/`, `/products/2-piece-folding-board/`, `/order/` | Контроль ставок через Standard Shopping (до накопичення 30+ `purchase` у Stripe webhook, потім тест PMax) |

### Налаштування трекінгу конверсій перед запуском
1. **Primary Conversion:** серверний GA4 MP `purchase` із `functions/api/stripe-webhook.ts` (імпорт із GA4 у Google Ads) + Enhanced Conversions.
2. **Secondary Conversion:** `order_reservation_submit`, `quiz_plan_lead_submit`, `b2b_clinic_quote_submit` (щоб не перенавчати алгоритм на непідтверджені заявки).

### Master Negative Keyword List (Копіювати в усі Search / Shopping кампанії)
```text
free
pdf
download
diy
homemade
blueprint
plans
woodworking plans
build your own
youtube
reddit
wiki
wikipedia
meaning
definition
salary
job
jobs
careers
hiring
school
degree
clinic near me
chiropractor near me
physical therapist near me
doctor near me
hospital
insurance claim form
cpt code
icd 10
cheap
dollar tree
under $20
under $50
used
craigslist
facebook marketplace
ebay
parts only
replacement strap
replacement bolt
pillow
foam roller
yoga mat
yoga wheel
massage gun
heating pad
tens unit pads
office chair
mattress
bed
surgery recovery hospital
```

---

## 2. Meta Ads & TikTok 2026 — Готові комплаєнтні оголошення (10 варіацій)

> **Правило Meta 2026:** Жодних формулювань *"Do you suffer from back pain?"*, *"Cure herniated disc"*, *"Relieve sciatica"*. Фокус на **поставі, похилому розтягуванні вдома, довголітті, компактності та альтернативі висінню вниз головою**.

### Підключення GTM Meta Pixel (Zero Health Data Leakage)
У GTM контейнері налаштувати змінну `meta_safe_url` (уже пушиться в `dataLayer` з `src/components/analytics/GoogleTagManager.tsx` через `getMetaSafePageContext`):
- Передавати в Meta Pixel `PageView` параметр `dl = {{meta_safe_url}}`, якщо `{{meta_health_restricted_path}} === true` — це гарантує, що `/conditions/*` URL ніколи не потраплять у Meta Pixel, а серверний CAPI (`functions/_lib/server-analytics.ts`) уже автоматично передає `content_category: "Home Fitness & Stretching Equipment"` та `Purchase` зі Stripe webhook.

### Варіація 1 — Zero-Drill Apartment Hook (UGC / Reels)
- **Hook (0–3s):** *"Renting an apartment? You don't need a single wall hole for daily spine unloading."*
- **Primary Text:** Meet the 100% head-up wooden stretching board from Europe — engineered for compact modern apartments. Pair it with the 4-Piece Demountable Ladder Stand for a zero-drill home corner, or mount cleanly to 16" wall studs. Includes padded Glisson neck attachment, 60-day home trial, and $0 upfront reservation (direct payment details sent after fit & shipping confirmation).
- **Headline:** Head-Up Home Spine Board • Zero-Drill Stand Option
- **CTA:** Learn More → `/#quiz` або `/compare/evminov-vs-inversion-table/`

### Варіація 2 — Inversion Table Contrast (Split Screen)
- **Hook (0–3s):** *"Why athletes are ditching upside-down inversion tables for this 15° wooden board."*
- **Primary Text:** Hanging upside down puts blood pressure in your head and strain on your ankles. The Evminov inclined board keeps your head calmly above your heart at a gentle 8°–35° angle while you do slow, controlled core-stabilizing movements. Folds flat to 6 cm against the wall when you're done.
- **Headline:** No Upside-Down Rush • 8°–35° Controlled Incline
- **CTA:** Shop Now → `/products/3-piece-travel-board/`

### Варіація 3 — Remote Desk / Software Engineer Routine
- **Hook (0–3s):** *"8 hours at a dual-monitor desk? Here is my 10-minute evening decompression reset."*
- **Primary Text:** Built from elastic laminated Carpathian pine with a smooth-gliding carriage and a complimentary Glisson neck attachment. Ten calm minutes at a gentle incline helps decompress tight desk posture without bulky steel gym frames.
- **Headline:** The 10-Minute Desk Reset • Folds Flat in Seconds
- **CTA:** Take 60-Sec Match Quiz → `/#quiz`

### Варіація 4 — Powerlifter / Heavy Athlete (330 lbs / 30 cm Wide)
- **Hook (0–3s):** *"Heavy squats and deadlifts load your spine. Here's how to unload cleanly at home."*
- **Primary Text:** Reinforced Wide 30 cm Evminov Board rated up to 330 lbs (150 kg). Gentle inclined unloading after heavy bar sessions keeps deep stabilizer muscles engaged and takes up almost zero floor space in your home gym.
- **Headline:** 330 lb Reinforced Wide Board • Built for Lifters
- **CTA:** View 30 cm Model → `/products/3-piece-travel-board/`

### Варіація 5 — Compact "Spine Toothbrush" (2-Piece Condo Edition)
- **Hook (0–3s):** *"Daily spine hygiene takes less space than a yoga mat."*
- **Primary Text:** Our compact 2-Piece Evminov Board splits into two lightweight panels you can store inside any closet. Ideal for quick 10-minute morning and evening posture routines.
- **Headline:** Compact 2-Piece Posture Board • Ships Tracked
- **CTA:** Configure Setup → `/order/?product=2-piece-folding-board`

### Варіація 6 — HSA/FSA Pre-Tax Angle (US Only)
- **Hook (0–3s):** *"PSA for US buyers: you may save ~25–35% using pre-tax HSA/FSA funds with a doctor's LMN."*
- **Primary Text:** Every Evminov US order includes an itemized wellness equipment receipt and instant access to our free LMN letter builder to share with your healthcare provider and plan administrator. Backed by a 60-day home trial and $0 upfront reservation — direct payment details are sent after we verify your fit & shipping.
- **Headline:** Itemized Receipt + Free LMN Builder • 60-Day Trial
- **CTA:** Check HSA/FSA Guide → `/guides/hsa-fsa-spinal-decompression-lmn-guide/`

### Варіація 7 — Quebec French (`CA_FR` Blue Ocean)
- **Hook (0–3s):** *"Étirez et renforcez votre dos à la maison sans vous suspendre la tête en bas."*
- **Primary Text:** La planche inclinée Evminov (8°–35°) garde votre tête au-dessus du cœur et se replie à plat contre le mur. Pin laminé des Carpates, sangle cervicale Glisson incluse, essai à domicile de 60 jours et reçu détaillé pour assurances collectives au Canada.
- **Headline:** Alternative Sûre à la Table d'Inversion • Livraison Canada
- **CTA:** Découvrir en CAD → `https://evminovcanada.com/fr/`

### Варіація 8 — US Spanish (`US_ES` Blue Ocean)
- **Hook (0–3s):** *"Descompresión suave en casa sin colgar cabeza abajo ni ocupar toda la sala."*
- **Primary Text:** La tabla inclinada Evminov trabaja a 8°–35° con la cabeza arriba, fortalece la musculatura profunda de la espalda y se guarda en solo 6 cm. Incluye lazo cervical Glisson gratis, kit para pared o soporte sin taladrar, reserva con $0 hoy (datos de pago directo al confirmar) y prueba de 60 días en EE. UU.
- **Headline:** Tabla Inclinada Evminov • Reserva Hoy $0 y Envío en EE. UU.
- **CTA:** Ver Modelos en Español → `https://evminovusa.com/es/`

### Варіація 9 — Europe `€240` Direct (DE / NL / PL / IT)
- **Hook (0–3s):** *"Original European-patented inclined spine board — €240 direct with 0% EU customs duty."*
- **Primary Text:** Manufactured in Europe from laminated Carpathian timber, delivered in compact <=120 cm boxes across the EU in 1–2 weeks with €0 extra shipping and 0% EU customs duty (HS 9506.91). Includes Glisson neck strap and 60-day home trial.
- **Headline:** Patented Since 1996 • Direct EU Delivery (€240)
- **CTA:** Shop EU Store → `https://evminov.shop/`

### Варіація 10 — Israel (`IL`: Hebrew / Russian / English)
- **Hook (0–3s):** *"לוח יבמינוב מקורי בבית — מתיחה וחיזוק הגב בלי להיתלות הפוך."*
- **Primary Text:** הלוח המתקפל ל-2 או 3 חלקים מגיע ארוז בקומפקטיות (<120 ס״מ) במשלוח אווירי לישראל (9–14 ימי עסקים), כולל דיבלים לקיר בטון/ממ״ד או מעמד עצמאי ללא קידוח, רצועת גליסון במתנה ו-60 ימי ניסיון.
- **Headline:** לוח יבמינוב בישראל • משלוח אווירי מהיר (EUR)
- **CTA:** להזמנה בישראל → `https://evminov.shop/he/`

---

## 3. Amazon US & Amazon EU (DE/PL/IT/UK) Listing Blueprint

### Amazon US — Title & Bullets (General Wellness Compliant)
- **Title (<= 200 chars):**
  `Evminov 3-Piece Folding Wooden Spine Decompression Board & Inclined Back Stretcher (230–245 cm) – Head-Up Inversion Table Alternative with Padded Glisson Neck Strap & Wall Mount Kit`
- **5 Bullet Points:**
  1. **100% HEAD-UP INCLINED UNLOADING (8°–35°):** Unlike 90° inversion tables that cause head pressure and ankle strain, the Evminov inclined board keeps your head comfortably above your heart while engaging deep stabilizer muscles.
  2. **CLINICAL 230–245 CM SPAN IN COMPACT <=120 CM BOXES:** Assembles in minutes with precision steel couplers and folds flat against any wall (6 cm depth) or stores inside a closet. Available in 26 cm Standard (220 lbs) & 30 cm Reinforced Wide (330 lbs).
  3. **LAMINATED CARPATHIAN TIMBER & GLIDE CARRIAGE:** Kiln-dried, water-lacquered laminated wood flexes gently under load while the dual-handle carriage travels smoothly along the board.
  4. **INCLUDES PADDED GLISSON NECK STRAP & 16" STUD KIT:** Every board ships with a cushioned cervical Glisson attachment, wall mounting bracket for 16" US wood studs or masonry, factory passport hologram, and bilingual guides.
  5. **60-DAY HOME TRIAL & 1-YEAR WARRANTY:** Backed by US Glendale, CA customer support, itemized wellness equipment receipts (HSA/FSA LMN compatible), and a 1-year manufacturer warranty.
- **Backend Search Terms (249 bytes max, no commas/brand spam):**
  `inclined back stretcher wooden traction board inversion table alternative glisson cervical strap home gym posture trainer lumbar stretching bench compact folding spine board desk worker athlete`

### Чеклист запуску Amazon
1. Зареєструвати **Amazon Brand Registry** (на базі ТМ Evminov) для захисту лістингу та доступу до A+ Content із 45-сек відео монтажу.
2. Старт через **FBM** зі складу в Glendale, CA (США) та прямим кур'єром для **Amazon DE/PL/IT** (`<= 120 cm` коробки проходять стандартний parcel-тариф).
3. Після перших 15–20 стабільних замовлень на місяць перевести SKU **3-Piece Folding** та **2-Piece Compact** на **FBA (Prime badge)** для ×2 конверсії.
