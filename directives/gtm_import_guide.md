# 1-Click GTM Import & Server-Side Conversion Tracking SOP (All 4 Regions)

## 1. Імпорт GTM-контейнерів у 1 клік
Готові файли (вже містять ваші регіональні GA4 Measurement ID):
- **US (`GTM-TW7J3ZTQ`, `G-9SCC22BSS9`):** `directives/gtm-container-evminov-leadgen.json`
- **Canada (`GTM-MLRGFNCV`, `G-C5BKFLJSWK`):** `directives/gtm-container-evminov-leadgen-ca.json`
- **Europe & Israel (`GTM-NKCTD2XB`, `G-YW103J2P86`):** `directives/gtm-container-evminov-leadgen-eu.json`
- **Ukraine (`GTM-TQ3RZ5L8`, `G-83DKDDNTTK`):** `directives/gtm-container-evminov-leadgen-ua.json`

Виконайте імпорт для **кожного** з 4 контейнерів:

1. Відкрийте [Google Tag Manager](https://tagmanager.google.com/) та оберіть контейнер (`GTM-TW7J3ZTQ`, `GTM-MLRGFNCV`, `GTM-NKCTD2XB` або `GTM-TQ3RZ5L8`).
2. Перейдіть у **Admin → Import Container**.
3. Оберіть відповідний файл (`gtm-container-evminov-leadgen*.json`).
4. Оберіть **Existing Workspace** (або створіть новий, наприклад `Evminov LeadGen Analytics`).
5. Режим злиття: **Merge → Overwrite conflicting tags, triggers, and variables** (щоб не видалити ваш базовий Google Tag / Google Ads Conversion Linker).
6. Перевірте змінну **Variables → Evminov - GA4 Measurement ID**.
7. *(Опціонально для Meta Pixel у GTM):* Додайте DLV-змінні `meta_safe_url` та `meta_health_restricted_path` (вони вже пушаться у `dataLayer` з `GoogleTagManager.tsx`), і при `meta_health_restricted_path === true` передавайте у Meta Pixel `dl = {{meta_safe_url}}` для повного комплаєнсу Health & Wellness 2026.
8. Натисніть **Preview**, перевірте спрацювання подій у Tag Assistant, а потім **Submit / Publish**.

---

## 2. Налаштування Key Events (Конверсій) у GA4
Перейдіть у **GA4 → Admin → Events / Key events** і позначте ключовими конверсіями:
- `purchase` *(підтверджена оплата — надходить автоматично із сервера при переведенні замовлення в статус `paid` в Адмінці або через `stripe-webhook.ts`)*
- `generate_lead` *(уніфікований лід із будь-якого каналу)*
- `order_reservation_submit` *(оформлення бронювання в Order Wizard)*
- `begin_checkout` *(початок оформлення — для оптимізації мікроконверсій)*

Також рекомендується зареєструвати Custom Dimensions (Event-scoped) у **GA4 → Admin → Custom definitions**:
`lead_channel`, `lead_tier`, `lead_event`, `product_slug`, `board_width`, `shipping_mode`, `location`, `step`, `traffic_channel`, `site_region`, `form_name`.

---

## 3. Серверний трекінг (GA4 Measurement Protocol + Meta CAPI) у Cloudflare Pages
Навіть якщо користувач має AdBlock або iOS Safari ITP, ендпоінти `POST /api/submit-order`, `PATCH /api/admin/orders` (при статусі `paid`) та `POST /api/stripe-webhook` автоматично дублюють конверсії напряму з edge-сервера.

Додайте ці секрети у **Cloudflare Pages → Settings → Environment variables** (Production):

### GA4 Measurement Protocol (US + CA + EU + UA)
- `GA4_MEASUREMENT_ID` / `GA4_API_SECRET` — для US (`G-9SCC22BSS9`)
- `GA4_MEASUREMENT_ID_CA` / `GA4_API_SECRET_CA` — для Canada (`G-C5BKFLJSWK`)
- `GA4_MEASUREMENT_ID_EU` / `GA4_API_SECRET_EU` — для Europe & Israel (`G-YW103J2P86`)
- `GA4_MEASUREMENT_ID_UA` / `GA4_API_SECRET_UA` — для Ukraine (`G-83DKDDNTTK`)

### Meta Conversions API (CAPI)
- `META_PIXEL_ID` — ID вашого Meta Pixel (Dataset ID)
- `META_CAPI_ACCESS_TOKEN` — System User Access Token із Meta Events Manager (**Settings → Generate access token**)
- `META_TEST_EVENT_CODE` — *(опціонально)* код з вкладки **Test Events** у Meta Events Manager під час перевірки; видаліть після тесту.

> Примітка: усі клієнтські дані (`email`, `phone`, `name`) перед відправкою в Meta CAPI хешуються через `SHA-256`, а чутливі `/conditions/*` URL автоматично очищаються до `/order/`. У GA4 Measurement Protocol жодні персональні дані (PII) не передаються.
