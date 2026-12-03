# 🌍 Evminov Spine Systems — Global Growth, Content Factory & Paid Compliance Playbook (2026)

> **Позиціонування (Compliance First):** Усі комунікації в США, Канаді, ЄС та Ізраїлі базуються на класифікації **General Wellness & Spine Conditioning Equipment (HTS 9506.91.0030)**. Без непідтверджених медичних заяв (жодних згадок `FDA approved` чи `FDA Listed`). Для компенсації HSA/FSA у США завжди зазначаємо, що економія (~25–35%) можлива за наявності Letter of Medical Necessity (LMN) від лікаря та правил плану покупця.

---

## 1. Growth Bottleneck Audit & Зміна фокусу на 90 днів

### Діагноз на базі реальних даних (`analiticsv1/cloudflare_usa_vs_canada_summary.md`)
- **Технологічний та SEO-фундамент (9/10):** 4 регіональні домени (`https://evminovusa.com/`, `https://evminovcanada.com/`, `https://evminov.shop/`, `https://evminovsboard.kyiv.ua/`), мультимовні фіди `merchant-feed.xml`, Stripe Checkout, LMN-конструктор, B2B-портал `/clinics/`, реферальні промокоди, GA4 MP + Meta CAPI. Боти Google та AI (`OAI-SearchBot`, `GPTBot`, `ClaudeBot`) активно сканують сторінки.
- **Головне вузьке місце (2/10):** дефіцит живого комерційного трафіку (лише ~126 унікальних людей у Clarity США та 18 у Канаді за період вивантаження) + лише **2 офіційні відео на YouTube** (`GDLVNWynWF0`, `fP-biAHusGs`) для high-ticket товару \$455–\$630 / €195–€250.

### Правило 90 днів
> **Поточний режим оплати (до Нового року):** Stripe та Klarna тимчасово вимкнені (`IS_ONLINE_PAYMENT_LIVE = false`). На всіх вітринах клієнт оформлює замовлення з **$0 передоплати на сайті**, а після перевірки розмірів і доставки отримує **офіційні прямі реквізити для оплати** на Email / WhatsApp. Бекенд Stripe + `stripe-webhook.ts` готовий до увімкнення після Нового року одним прапорцем `NEXT_PUBLIC_STRIPE_LIVE=true`.

**Зупиняємо нескінченне додавання нових текстових SEO-сторінок.** Фокус команди переходить на 5 важелів виручки:
1. **CRO & Довіра на чекауті:** 1-клік набори аксесуарів (підняття AOV), 5-пунктовий блок зняття заперечень під відео, прозора модель «$0 на сайті → прямі реквізити після підтвердження», автоматизований дожим незавершених заявок (`followupType: "abandoned_checkout"`).
2. **Контент-фабрика (YouTube + UGC):** випуск 15 коротких та довших відео, що закривають страхи покупця.
3. **Захоплення попиту (коли запускаєте Google Shopping/Search + Amazon):** робота за базою з 5,008 ключів (`analiticsv1/keyword_master_database_2026-12-02.csv`).
4. **Створення попиту (Meta, TikTok, YouTube Shorts + Whitelisting):** через Quiz/Advertorial воронку із суворим комплаєнсом 2026.
5. **B2B-мережа клінік і фізіотерапевтів (15% комісія + демо-дошка).**

---

## 2. Черговість хвиль експансії та юніт-економіка по світу

| Хвиля | Ринки та домени | Роздрібна ціна | Цільовий AOV (із наборами) | Макс. допустимий CAC | Основні канали трафіку |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Хвиля 1 (Місяці 1–3)** | **США** (`https://evminovusa.com/`) + Діаспора (`RU`/`UK` у US/CA) + **Україна** (`https://evminovsboard.kyiv.ua/`) | **\$455–\$630 USD** / 9,550–12,200 ₴ | **\$560–\$720 USD** | **\$100–\$160 USD** | YouTube + Meta UGC/Quiz → Google Shopping/Search (далі) → B2B Клініки → Amazon US |
| **Хвиля 2 (Місяці 3–6)** | **Канада** (`https://evminovcanada.com/`, фокус на `/fr/` Квебек) + **ЄС Tier-1** (`https://evminov.shop/` DE, PL, NL, IT, FR, CS, SK, RO, PT, SV, HU) + **Ізраїль** (`https://evminov.shop/he/` + `/ru/` + `/uk/` + `/shipping/israel/`) | **\$620–\$835 CAD** / **€195–€250 EUR** | **\$750–\$950 CAD** / **€280–€360 EUR** | **\$110–\$170 CAD** / **€45–€75 EUR** | Діаспора (IL/DE/PL) + Google Shopping (0% мита ЄС HS 9506.91) + Amazon EU + Allegro PL + Фізіотерапевти |
| **Хвиля 3 (Місяці 6–12)** | **Global Air Hubs** (`AU`, `NZ`, `SG`, `AE` на `https://evminovusa.com/shipping/...`) | **\$455–\$630 + \$65 air USD** | **\$620–\$800 USD** | **\$110–\$170 USD** | Точковий Google Search по мегаполісах (Sydney, Melbourne, Dubai, Singapore) + локальна діаспора |

### Чому Ізраїль (`/he/` на `evminov.shop`) — пріоритетний хаб Хвилі 2
1. **Висока впізнаваність бренду:** величезна спільнота, яка знає Профілактор Євмінова, плюс великий попит на домашнє розвантаження спини в Тель-Авіві, Хайфі, Єрусалимі та Герцлії.
2. **Охоплення 4 мовами на одному домені:** RTL-вітрина `https://evminov.shop/he/` (іврит) + `https://evminov.shop/ru/` + `https://evminov.shop/uk/` + `https://evminov.shop/` (EN) + посадкова доставки `https://evminov.shop/shipping/israel/`.
3. **Закриття головного локального страху:** у текстах одразу знято питання кріплення в бетон / стіну мамаду (ממ״ד) або орендовану квартиру (безсвердлильна стійка-драбинка).

---

## 3. Стовп 2: Контент-фабрика — 15 «Objection-Crushing» відео та UGC-сценаріїв

Після публікації на YouTube (`@evminoviusa`) кожне нове відео потрібно додавати до `src/data/videos.ts` (розширюючи бібліотеку `/watch/` та блоки карток товарів).

### Пак A: Зняття 5 головних заперечень (Must-Have у перші 30 днів)
1. **«Я живу в орендованій квартирі / гіпсокартоні (16" Drywall) — не хочу псувати стіни»**
   - *Хук (0–3 с):* Крупний план дриля перекреслено, монтаж 4-Piece Ladder Stand за 45 сек таймлапсу.
   - *Сюжет (45 с):* Показ настінного кріплення на 16" wood studs (US) / бетон (EU/IL) vs повністю автономної стійки-драбинки.
   - *CTA:* «Обирайте Zero-Drill Kit в 1 клік на сторінці замовлення».
2. **«Чим це краще за інверсійний стіл Teeter / Innova за \$350?»**
   - *Хук (0–3 с):* Спліт-екран: людина висить вниз головою (почервоніле обличчя, ремені на щиколотках) vs спокійне заняття на похилій дошці Evminov (8°–20°).
   - *Сюжет (60 с):* Пояснення: голова вище серця, активна робота глибоких м’язів, складається у 6 см до стіни або шафи.
   - *CTA:* Лінк на `/compare/evminov-vs-inversion-table/`.
3. **«Чи витримає мою вагу? Це ж дерево!»**
   - *Хук (0–3 с):* Атлет вагою 120+ кг стає / тренується на 30 cm Reinforced Wide дошці.
   - *Сюжет (40 с):* Карпатська клеєна деревина, плавний хід каретки, тест навантаження до 330 lbs / 150 kg, показ заводської голограми в паспорті.
4. **«Це складно збирати? Не приїде поламаним через океан?»**
   - *Хук (0–3 с):* Розпаковка двох компактних коробок `< 120 cm` прямо у квартирі.
   - *Сюжет (50 с):* Покрокове з’єднання 3-секційної дошки, перевірка люфту, затягування замків за 3 хвилини, фірмові чохли.
5. **«Як саме працювати з шиєю без ризику?» (Петля Гліссона)**
   - *Хук (0–3 с):* Офісний працівник за ноутбуком розминає шию → перехід на плавну тракцію з м’якою петлею Гліссона під кутом 8°–12°.
   - *Сюжет (45 с):* Безпечна фіксація, без ривків, 3–5 хвилин перед сном.

### Пак B: Сценарії «День із життя» (Для Meta Reels / TikTok / YouTube Shorts)
6. **Software Engineer / Remote Desk Worker:** 10 хвилин після 8 годин за монітором (`/conditions/software-engineers-it-neck-back-protocol/`).
7. **Powerlifter / CrossFitter:** розвантаження осьової компресії після присідань та станової тяги.
8. **CDL Truck Driver / Delivery Driver:** вечірній 10-хвилинний протокол після 10 годин за кермом (`/conditions/cdl-truck-drivers-spine-decompression/`).
9. **Стоматолог / Хірург (Loupe Neck Posture):** щоденна профілактика нахилу шиї (`/conditions/dentists-surgeons-loupe-neck-posture/`).
10. **Сімейна постава (Батьки + підлітки):** як вся сім’я користується однією дошкою з різним кутом нахилу.

### Пак C: Експертні та порівняльні відео (Для Whitelisting і YouTube SEO)
11. **Фізіотерапевт / Кінезіолог розбирає біомеханіку:** чому кут 8°–20° + мікровправи ефективніші за пасивне висіння на турніку чи столі.
12. **Огляд 2-Piece «Spine Toothbrush» vs 3-Piece Full-Length:** кому підійде компактна модель, а кому повні 230–245 см.
13. **Гід по калькулятору кута (`/calculator/`):** як підібрати кут під зріст і вагу за 30 секунд.
14. **Як оформити HSA/FSA LMN квитанцію (для США) / Extended Health (Канада):** покроковий скрінкаст `/order/` + `/portal/`.
15. **Клінічний B2B-кейс (для власників студій і клінік):** як 1 дошка в кабінеті окупається за 2 тижні та генерує пасивний дохід через QR-постер.

---

## 4. Стовп 3: Платний трафік + Критичний Комплаєнс 2026 (Meta, TikTok, YouTube, Google)

### 4.1. Матриця комплаєнсу для Meta Ads & TikTok Ads (Health & Wellness Policy 2026)

Meta автоматично обмежує оптимізацію (`Purchase`, `Lead`), якщо знаходить діагнози у тексті оголошення, URL-слагах або CAPI-параметрах.

| Елемент | ❌ ЗАБОРОНЕНО (Ризик бану / Data Restriction) | ✅ ДОЗВОЛЕНО (High-Converting General Wellness) |
| :--- | :--- | :--- |
| **Звернення до аудиторії (Personal Attributes)** | *«Страждаєте від грижі L4–L5 чи ішіасу?»*, *«Болить поперек після офісу?»* | *«Щоденна підтримка постави та гнучкості спини після роботи за столом»* |
| **Обіцянка ефекту** | *«Вилікує протрузію без операції»*, *«Зніме защемлення сідничного нерва»* | *«М’яке похиле витяжіння під кутом 8°–35° для щоденного розвантаження хребта»* |
| **Візуали** | Червоні «гарячі точки» болю на спині, рентгени зламаних дисків, люди що хапаються за поперек від болю | Натуральне дерево в інтер’єрі, плавні рухи на дошці, фокус на куті нахилу та компактному зберіганні |
| **URL та CAPI Payload** | Передача `/conditions/herniated-disc...` або `?goal=sciatica` прямо в `event_source_url` Meta Pixel / CAPI | **Автоматично захищено в коді:** `functions/_lib/server-analytics.ts` і `src/lib/gtm.ts` (`getMetaSafePageContext`) очищають чутливі слаги до `/order/` чи `/products/` і передають `content_category: "Home Fitness & Stretching Equipment"` |

### 4.2. Архітектура холодної воронки (Cold Traffic Architecture)
Не вести холодний клік із Meta/TikTok напряму на суху форму оплати за \$595. Робоча зв’язка для чеку \$450+:
1. **Креатив (UGC / Practitioner Whitelisting)** →
2. **Pre-Sell Bridge:** Інтерактивний Квіз підбору на головній (`InteractiveSpineQuizSection`) або сторінка порівняння `/compare/evminov-vs-inversion-table/` →
3. **Оформлення (`OrderWizard`) із 1-Click Setup Kits** (Zero-Drill Kit / Wall-Safe Kit / Travel Kit) + прямі реквізити після підтвердження + HSA/FSA чек →
4. **Recovery Email (`followupType: "abandoned_checkout"`):** для тих, хто заповнив крок і пішов думати (запускати батч через `POST /api/admin/followups` кожні 2–4 години або вручну з Admin Dashboard).

### 4.3. Готовий план Google Shopping & Search (коли будете запускати наступним етапом)
Використовуємо дедупліковану базу `analiticsv1/keyword_master_database_2026-12-02.csv` (5,008 ключів):
1. **Google Shopping (Standard Shopping, не сліпий PMax на старті):** фіди `/merchant-feed.xml` (US/CA/EU, з покриттям Ізраїлю `IL`), мінус-слова проти дешевих пластикових «back stretcher \$19».
2. **Search Campaign 1 — Brand & Diaspora (Миттєвий ROAS 5–10×):** `доска евминова сша`, `дошка євмінова купити`, `לוח יבמינוב`, `evminov board`.
3. **Search Campaign 2 — Competitor Interception:** `inversion table alternative`, `teeter inversion table side effects`, `drx9000 home alternative`, `saunders traction alternative`.
4. **Search Campaign 3 — Blue Ocean Languages (257 T1 Gold ключів із низьким CPC):** `US_ES` (`FL`, `TX`, `CA`, `NJ`, `IL`) + `CA_FR` (`Québec`).
5. **Search Campaign 4 — Core High-Intent EN:** `home spinal decompression board`, `wooden inclined back stretcher`, `glisson cervical loop`.

---

## 5. B2B-мережа клінік та партнерів (15% Комісія + A4 Постер)

У нас вже працює `/clinics/` (ROI-калькулятор для клінік), `/embed/calculator/` (калькулятор для вбудовування на сайти клінік), генератор A4-постерів із QR-кодом та система реферальних кодів (`EV-REF-...` / партнерські коди).

### Механіка залучення 50+ клінік (США, Канада, ЄС, Ізраїль)
- **Офер:** Клініка отримує демо-дошку для кабінету зі знижкою для партнерів + **15% партнерської комісії (~\$75–\$95 з кожної проданої дошки)** за кожним замовленням пацієнта через їхній QR-постер у приймальні або вбудований калькулятор.
- **Математика масштабу:** 50 клінік × 2 продажі/міс = **100 замовлень/міс (~55,000 USD обороту)** без залежності від аукціону Meta/Google.

### Готовий шаблон першого листа (Cold Outreach EN — для PT/Chiro/Pilates)
> **Subject:** Turn patient home recovery into passive clinic revenue (15% partner commission)
>
> Hi Dr. [Last Name],
>
> Quick question — when your lumbar or neck patients finish their session at [Clinic Name], what do you recommend for safe daily unloading at home without risking an upside-down inversion table?
>
> We manufacture the **Evminov Spine Decompression Board** (patented since 1996, 100% head-up 8°–35° incline, Carpathian laminated timber).
>
> We're onboarding select PT & chiropractic clinics in [City/State] to our **Partner Clinic Program**:
> - **15% partner payout** (~$75–$95 per board) via your clinic's custom QR poster & embeddable angle calculator
> - **Zero inventory risk** — we ship direct to your patient's home in 1–2 weeks (or express from California) with a 60-day home trial & itemized wellness receipt
> - **Preferred clinic demo pricing** if you want a station in your rehab room
>
> Worth sending over a 1-page partner brief and clinic ROI link (`https://evminovusa.com/clinics/`)?
>
> Best,
> [Name] • Evminov Spine Systems

---

## 6. Щотижневий контроль KPI (Dashboard Scorecard)

| Метрика | Ціль (Benchmark) | Дія, якщо показник нижче норми |
| :--- | :--- | :--- |
| **Checkout Conversion Rate (CR)** | **1.5–3.0%** (Search) / **0.8–1.5%** (Social) | Перевірити ясність «$0 передоплати → реквізити після підтвердження», Clarity записи (Dead Clicks), додати відео-доказ монтажу |
| **AOV (Середній чек США)** | **\$560+** | Просувати 1-Click Kits (*Zero-Drill Kit*, *Wall-Safe Kit*) у Cart & Follow-ups |
| **Abandoned Checkout Recovery Rate** | **10–18%** повернень | Запускати `POST /api/admin/followups` (`followupType: "abandoned_checkout"`) через 2 год після заявки |
| **Blended MER (Total Rev / Total Ad Spend)** | **≥ 3.5×** (ріст) / **≥ 4.5×** (стабілізація) | Вимкнути нерентабельні холодні адсети, перелити бюджет у Search + Whitelisting + B2B |
| **Meta CAPI Event Match Quality (EMQ)** | **≥ 8.0 / 10** | Перевірити, що передаються хешовані `em`, `ph`, `fbp`, `fbc` без медичних URL-слагів |
| **Refund Rate** | **< 3%** | Посилити поштовий та відео-онбординг у перші 14 днів після доставки |
