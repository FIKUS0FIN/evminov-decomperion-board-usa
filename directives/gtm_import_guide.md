# 1-Click GTM Import & Server-Side Conversion Tracking SOP (`evminovusa.com` & `evminovcanada.com`)

## 1. Імпорт GTM-контейнера в 1 клік
Готові файли (вже містять ваші GA4 Measurement ID):
- **US (`GTM-TW7J3ZTQ`, `G-9SCC22BSS9`):** `directives/gtm-container-evminov-leadgen.json`
- **Canada (`GTM-MLRGFNCV`, `G-C5BKFLJSWK`):** `directives/gtm-container-evminov-leadgen-ca.json`

Виконайте імпорт для **обидвох** контейнерів:

1. Відкрийте [Google Tag Manager](https://tagmanager.google.com/) та оберіть контейнер (`GTM-TW7J3ZTQ` або `GTM-MLRGFNCV`).
2. Перейдіть у **Admin → Import Container**.
3. Оберіть відповідний файл (`gtm-container-evminov-leadgen.json` для US або `gtm-container-evminov-leadgen-ca.json` для CA).
4. Оберіть **Existing Workspace** (або створіть новий, наприклад `Evminov LeadGen Analytics`).
5. Режим злиття: **Merge → Overwrite conflicting tags, triggers, and variables** (щоб не видалити ваш базовий Google Tag / Google Ads Conversion Linker).
6. Перевірте змінну **Variables → Evminov - GA4 Measurement ID** (`G-9SCC22BSS9` для US або `G-C5BKFLJSWK` для CA).
7. Натисніть **Preview**, перевірте спрацювання подій у Tag Assistant, а потім **Submit / Publish**.

---

## 2. Налаштування Key Events (Конверсій) у GA4
Перейдіть у **GA4 → Admin → Events / Key events** і позначте ключовими конверсіями:
- `generate_lead` *(уніфікований лід із будь-якого каналу)*
- `order_reservation_submit` *(оформлення замовлення в Order Wizard)*
- `purchase` *(оплата / повернення зі Stripe на `/welcome/`)*
- `begin_checkout` *(початок оформлення — для оптимізації мікроконверсій)*

Також рекомендується зареєструвати Custom Dimensions (Event-scoped) у **GA4 → Admin → Custom definitions**:
`lead_channel`, `lead_tier`, `lead_event`, `product_slug`, `board_width`, `shipping_mode`, `location`, `step`, `traffic_channel`, `site_region`, `form_name`.

---

## 3. Серверний трекінг (GA4 Measurement Protocol + Meta CAPI) у Cloudflare Pages
Навіть якщо користувач має AdBlock або iOS Safari ITP, ендпоінт `POST /api/submit-order` автоматично дублює конверсії напряму з edge-сервера.

Додайте ці секрети у **Cloudflare Pages → Settings → Environment variables** (Production):

### GA4 Measurement Protocol (US + CA)
- `GA4_MEASUREMENT_ID` — `G-9SCC22BSS9` (вже заданий як дефолт у коді для US)
- `GA4_API_SECRET` — секрет з **GA4 (G-9SCC22BSS9) → Admin → Data Streams → Web stream → Measurement Protocol API secrets → Create**
- `GA4_MEASUREMENT_ID_CA` — `G-C5BKFLJSWK` (вже заданий як дефолт у коді для Canada)
- `GA4_API_SECRET_CA` — секрет з **GA4 (G-C5BKFLJSWK) → Admin → Data Streams → Web stream → Measurement Protocol API secrets → Create**

### Meta Conversions API (CAPI)
- `META_PIXEL_ID` — ID вашого Meta Pixel (Dataset ID)
- `META_CAPI_ACCESS_TOKEN` — System User Access Token із Meta Events Manager (**Settings → Generate access token**)
- `META_TEST_EVENT_CODE` — *(опціонально)* код з вкладки **Test Events** у Meta Events Manager під час перевірки; видаліть після тесту.

> Примітка: усі клієнтські дані (`email`, `phone`, `name`) перед відправкою в Meta CAPI хешуються через `SHA-256` згідно вимог Meta. У GA4 Measurement Protocol жодні персональні дані (PII) не передаються — передаються лише анонімні атрибути (`order_ref`, `lead_channel`, `product_slug`, `value`, `currency`, UTM-канал).
