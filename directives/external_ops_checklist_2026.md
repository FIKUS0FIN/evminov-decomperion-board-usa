# ✅ Evminov Growth Master Status & External Ops Checklist (2026)

Цей файл розділяє **все, що вже реалізовано в коді/репозиторії**, та **6 зовнішніх операційних кроків**, які виконуються у сторонніх кабінетах (Cloudflare, Google, Meta, Amazon, зйомка відео).

---

## 1. Повністю реалізовано у коді та плейбуках (100% Done)
- **Мультирегіональна вітрина (4 домени + Ізраїль RTL):**
  - US (`https://evminovusa.com/`), CA (`https://evminovcanada.com/`), EU (`https://evminov.shop/`), UA (`https://evminovsboard.kyiv.ua/`) + нова RTL-вітрина Ізраїлю (`https://evminov.shop/he/`) і посадкова `/shipping/israel/`.
- **Передноворічний режим оплати на прямі реквізити (`IS_ONLINE_PAYMENT_LIVE = false`):**
  - Прибрані згадки активних Stripe/Klarna розстрочок на вітринах; клієнт бачить прозорий шлях *«0 передоплати на сайті → прямі реквізити після підтвердження»*.
  - В Адмін-кабінеті додано кнопку **«💳 Вставити шаблон прямих реквізитів»** (8 мов із підстановкою суми, номера замовлення та моделі).
  - Коли ви переводите замовлення в Адмінці у статус `paid`, бекенд автоматично відправляє реальні серверні `purchase` (GA4 MP) та `Purchase` (Meta CAPI) без дублів.
  - Готовий `functions/api/stripe-webhook.ts` та прапорець `NEXT_PUBLIC_STRIPE_LIVE=true` для запуску Stripe + Klarna після Нового року.
- **CRO та збільшення AOV:**
  - 1-Click Setup Kits у `OrderWizard` (Zero-Drill Kit / Wall-Safe Kit / Travel Kit).
  - 5-пунктовий блок зняття заперечень під відео (`VideoSpotlightSection`).
  - 15% PT Clinic & Creator Partner Program на `/clinics/` + промокоди (`CLINIC10`, `EV-PT-*`, `EV-CR-*`).
  - Автоматичний дожим незавершених заявок (`abandoned_checkout`) та 14-денний запит відгуків із кнопкою Google Review (`growth-followups-cron.yml` + кнопки Batch Recovery в Адмінці).
- **Комплаєнс 2026 та CSP:**
  - Meta CAPI + GTM `meta_safe_url` очищують `/conditions/*` URL та передають категорію `Home Fitness & Stretching Equipment`.
  - Оновлено `public/_headers` (CSP дозволяє Meta Pixel, Google Ads і TikTok Pixel + довгий кеш `/fonts/*`).
- **Готові інструкції та матеріали:**
  - [global_growth_playbook_2026.md](file:///Users/dimasymonenko/Desktop/Apex_Root_LLC_Consultant/Apex_Root_Projects/Evminov-Board/directives/global_growth_playbook_2026.md)
  - [paid_media_launch_pack_2026.md](file:///Users/dimasymonenko/Desktop/Apex_Root_LLC_Consultant/Apex_Root_Projects/Evminov-Board/directives/paid_media_launch_pack_2026.md)
  - [b2b_and_creator_seeding_kit.md](file:///Users/dimasymonenko/Desktop/Apex_Root_LLC_Consultant/Apex_Root_Projects/Evminov-Board/directives/b2b_and_creator_seeding_kit.md)
  - 4 готові GTM-контейнери (`US`, `CA`, `EU`, `UA`).

---

## 2. Зовнішні дії у ваших кабінетах (6 кроків, по 10–30 хв кожен)

1. **Cloudflare Dashboard (`evminovcanada.com` та `evminovusa.com`):**
   - На зоні `evminovcanada.com` у розділі **Speed → Optimization** вимкнути **Early Hints** (усуває 11,379 відповідей `504` із аналітики Cloudflare).
   - На обох зонах у **Web Analytics** вимкнути автоматичну ін’єкцію (Auto-install), щоб працював лише наш чистий регіональний токен із коду (`GoogleTagManager.tsx`).
   - Прописати `CRON_SECRET` однаковим у **Cloudflare Pages Environment Variables** (усі 4 проєкти) та в **GitHub Repository Secrets**, щоб `growth-followups-cron.yml` сам працював кожні 4 години.
2. **GTM + GA4 + Meta Events Manager:**
   - Імпортувати 4 JSON-файли з `directives/gtm-container-evminov-leadgen*.json` за інструкцією [gtm_import_guide.md](file:///Users/dimasymonenko/Desktop/Apex_Root_LLC_Consultant/Apex_Root_Projects/Evminov-Board/directives/gtm_import_guide.md).
   - Додати `GA4_API_SECRET*`, `META_PIXEL_ID` і `META_CAPI_ACCESS_TOKEN` у Cloudflare Pages.
   - У Meta Events Manager перевірити, що категорія датасету не заблокована як медична (за потреби натиснути *Request Review*).
3. **YouTube-контент (Пріоритет №1 для довіри):**
   - Зняти 15 коротких/оглядових відео за сценаріями з [global_growth_playbook_2026.md](file:///Users/dimasymonenko/Desktop/Apex_Root_LLC_Consultant/Apex_Root_Projects/Evminov-Board/directives/global_growth_playbook_2026.md) (монтаж 16" / Zero-Drill, порівняння з інверсійним столом, тест 330 lbs).
   - Після публікації додати нові YouTube ID у `src/data/videos.ts`.
4. **Google Business Profile + Trustpilot:**
   - Створити/верифікувати профіль Trustpilot і збирати перші 20+ англомовних відгуків і відео через авто-листи + бонус із [b2b_and_creator_seeding_kit.md](file:///Users/dimasymonenko/Desktop/Apex_Root_LLC_Consultant/Apex_Root_Projects/Evminov-Board/directives/b2b_and_creator_seeding_kit.md).
5. **B2B Клініки + Product Seeding + Amazon (коли будете готові до масштабу):**
   - Розіслати шаблони з [b2b_and_creator_seeding_kit.md](file:///Users/dimasymonenko/Desktop/Apex_Root_LLC_Consultant/Apex_Root_Projects/Evminov-Board/directives/b2b_and_creator_seeding_kit.md) 50 клінікам і 15 мікро-креаторам.
   - Підключити `merchant-feed.xml` у Google Merchant Center та відкрити FBM-лістинг на Amazon за [paid_media_launch_pack_2026.md](file:///Users/dimasymonenko/Desktop/Apex_Root_LLC_Consultant/Apex_Root_Projects/Evminov-Board/directives/paid_media_launch_pack_2026.md).
6. **Після Нового року — запуск Stripe + Klarna:**
   - Додати `STRIPE_SECRET_KEY` і `STRIPE_WEBHOOK_SECRET` у Cloudflare Pages + зареєструвати `/api/stripe-webhook` у Stripe Dashboard + увімкнути `NEXT_PUBLIC_STRIPE_LIVE=true` під час збірки.
