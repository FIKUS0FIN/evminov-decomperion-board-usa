# Порівняльний звіт Cloudflare Analytics: Evminov USA vs Canada (для стратегії просування)

**Дата вивантаження:** `2026-12-01T22:28:00Z` (`2026-12-02 05:28 +07:00`)  
**Охоплення даних:**  
- **Evminov USA (`https://evminovusa.com/`):** `2026-11-27` – `2026-12-01` (5 днів)  
- **Evminov Canada (`https://evminovcanada.com/`):** `2026-11-28` – `2026-12-01` (4 дні)

Детальні сирі дані та таблиці знаходяться у:
- [usa/cloudflare/summary.md](file:///Users/dimasymonenko/Desktop/Apex_Root_LLC_Consultant/Apex_Root_Projects/Evminov-Board/analiticsv1/usa/cloudflare/summary.md)
- [canada/cloudflare/summary.md](file:///Users/dimasymonenko/Desktop/Apex_Root_LLC_Consultant/Apex_Root_Projects/Evminov-Board/analiticsv1/canada/cloudflare/summary.md)

---

## 1. Порівняльна таблиця ключових метрик (USA vs Canada)

| Метрика | Evminov USA (`evminovusa.com`) | Evminov Canada (`evminovcanada.com`) | Коментар |
|---|---:|---:|---|
| **HTTP Запити (`1d` сума)** | 193,969 | 89,604 | USA ~2.16× більше за обсягом (і на 1 день довша історія) |
| **HTTP Запити (Adaptive)** | 209,773 | 108,057 | Включає поточну вибірку та ранні підказки |
| **PageViews (`1d`)** | 59,082 | 22,732 | — |
| **Сума денних Uniques (`1d`)** | 7,997 | 3,474 | — |
| **Трафік (`1d`, GB)** | 6.44 GB (6.91 млрд Б) | 2.13 GB (2.29 млрд Б) | — |
| **Cache Hit Ratio (`1d`)** | 11.77% | 12.50% | Низький рівень для обох сайтів (статичний експорт) |
| **Загрози (`1d`)** | 247 | 108 | — |
| **DNS-запити** | 41,300 | 25,140 | — |
| **Search Engine Crawlers (запити)** | 26,284 | 18,464 | Дуже висока індексаційна активність на старті |
| **AI Crawlers + AI Search + AI Assistant** | 25,088 | 13,440 | Потужне сканування OpenAI, Meta, GoogleOther, Anthropic |
| **Відповіді `404` (`html`, Adaptive)** | 30,972 (2.44 млрд Б) | 12,218 (802.8 млн Б) | Понад 80–90% топ-404 — відсутні `-opt-10.WEBP` |
| **Відповіді `504` (Adaptive)** | 0 | 11,379 | Внутрішні `early hints` subrequests на Канаді |
| **Частка трафіку з цільової країни** | `US`: 117,318 (55.9% усіх запитів) | `CA`: 1,179 (1.09% усіх запитів) | На Канаді ще майже немає локального органічного попиту |
| **Mobile vs Desktop (запити)** | 20.9% / 79.1% | 25.2% / 74.7% | Переважають десктоп-боти; у людей частка mobile вища |
| **RUM (головний Pages тег, pageloads / visits)** | 410 / 200 (`262ed68...`) | 210 / 100 (`aa809b4...`) | Частка `TH` (команда) висока; чистих `US` RUM: 110 pageloads |
| **Microsoft Clarity (основні файли у `clarity/`)** | 185 сесій (126 унік. користувачів, 97 бот-сесій) | 25 сесій (18 унік. користувачів, 29 бот-сесій) | Період Clarity: `11/03/2026 – 12/02/2026` |

---

## 2. Головні висновки для просування та зростання популярності (SEO / GEO / CRO)

### 2.1. Дуже високий інтерес AI-пошуковиків (GEO) — головна точка росту
- На обох сайтах **AI-краулери та пошукові боти генерують величезну частку сканування**:
  - **OAI-SearchBot/1.4** (пошук ChatGPT): **19,142** запити на USA і **13,517** на Canada.
  - **GPTBot/1.4**: **1,994** (USA) + **1,325** (Canada).
  - **ClaudeBot/1.0**: **1,115** (USA) + **811** (Canada).
  - **GoogleOther / Googlebot / InspectionTool**: разом понад **14,000** на USA та **15,000+** на Canada.
  - **meta-externalagent/1.1**: **11,638+** на USA.
- **Що це означає:** Обидва сайти вже мають відкритий `robots.txt` (`ai-train: yes`, `search: yes`, `ai-input: yes`), `llms.txt`, `openapi.json`, `/.webmcp/bridge.js`, і AI-агенти активно індексують сторінки `/order/`, `/products/`, `/calculator/`, `/compare/evminov-vs-inversion-table/`. Просування у відповідях ChatGPT/Perplexity/Google AI Overviews є пріоритетним каналом на найближчі тижні.

### 2.2. Канадський сайт потребує локального SEO-штовху та сепарації контенту від USA
- На `evminovcanada.com` за 4 дні зафіксовано лише **1,179 HTTP-запитів із Канади** (`538` візитів), **0** зафіксованих RUM-візитів із `CA` (усі RUM-візити на Канаді з `TH`, `US`, `IE`, `PT`, `DE`), і **20** RUM-переходів прийшли як реферал з `evminovusa.com`, плюс **10** із `www.facebook.com`.
- На `evminovcanada.com` краулери активно сканують неіснуючі/неканонічні локалі на кшталт `/nl/order/` та `/pl/order/`, а також `/guides/hsa-fsa-spinal-decompression-lmn-guide/` (де HSA/FSA — суто американські податкові програми). Для Канади варто просувати локальні канадські сигнали (CAD-ціни, доставка по Канаді, французька локаль `/fr/` для Квебеку, місцеві клініки та канадські медичні/страхові терміни на кшталт Extended Health Benefits / physiotherapist referral замість HSA/FSA).

### 2.3. Органіка Google тільки починає з'являтися
- За даними Cloudflare RUM, прямі переходи з `www.google.com` на `evminovusa.com` зафіксовано на рівні ~20–30 pageloads (`20` на тезі `e44734d...` і `10` на `262ed68...`), що узгоджується з ранньою стадією після запуску та активним перескануванням `Googlebot` і `Google-InspectionTool`.
- Водночас краулери активно тестують сторінки високого наміру: `/order/`, `/compare/evminov-vs-inversion-table/`, `/guides/hsa-fsa-spinal-decompression-lmn-guide/`, `/calculator/`, `/centers/`.

---

## 3. Технічні проблеми, які гальмують SEO, Crawl Budget і аналітику

1. **Масові `404` на `-opt-10.WEBP` (критичний витік crawl budget і трафіку):**
   - **30,972** відповідей `404` на USA (2.44 млрд Б) і **12,218** на Canada (802.8 млн Б).
   - Понад **81.8%** (USA) і **92.7%** (Canada) із топ-200 помилок — це запити до `/images/*/nextImageExportOptimizer/*-opt-10.WEBP`. Боти та клієнти масово отримують повноцінну HTML-сторінку 404 (~70–80 КБ кожна) замість картинки або швидкого 404/правильного асета.
   - **Дія:** перевірити, чому генеруються/посилаються `-opt-10.WEBP` URL або чи варто віддавати статичний fallback / прибрати посилання та оптимізувати обробку `/images/*/nextImageExportOptimizer/`.

2. **`11,379` відповідей `504` на `evminovcanada.com` (`Early Hints`):**
   - Кількість `504` (`11,379`) майже 1-в-1 дорівнює запитам `nginx-ssl early hints` (`8,454`) + `fl2 early hints` (`2,923`) = `11,377`. Це технічний конфлікт/таймаут під час роботи `early_hints: on` на канадській зоні. Варто перевірити конфіг Early Hints (або вимкнути/протестувати на `evminovcanada.com`).

3. **Подвійні RUM-скрипти та витік USA-тегу на Канаду:**
   - На **обом** доменах встановлено по два Cloudflare Web Analytics `siteTag` (зональний auto-install + ручний/Pages regex). Це дублює навантаження на клієнта й спотворює загальні суми, якщо дивитися на дашборд без фільтрації.
   - Більше того, американський тег `262ed68a71da47ffaef9a28055e46f71` спрацьовував і на `evminovcanada.com` / `www.evminovcanada.com` (40 pageloads). Потрібно залишити **один** канонічний Web Analytics тег на кожен сайт.

4. **Низький Cache Hit Ratio (~11.8% – 12.5%) і `browser_cache_ttl = 0`:**
   - Для статично експортованих Next.js сайтів більшість HTML-сторінок і `/_next/static/*` або `__next._tree.txt` можуть кешуватися значно агресивніше через Cache Rules на Cloudflare (з обережним виключенням `/api/*` та `/admin/*`), що різко знизить `TTFB` (зараз `TTFB p75` сягає `491–806 ms` на USA і `582–740 ms` на Canada).

5. **Mobile CLS на `evminovusa.com` (`p75 = 0.255`) + поведінка з Microsoft Clarity:**
   - У Cloudflare RUM на мобільних пристроях США (`262ed68...`, 112 семплів) зафіксовано **`CLS p75 = 0.255`** (вище порога `0.1`).
   - Це перетинається з даними **Microsoft Clarity**:
     - `usa/clarity/Clarity_evminovusa.com_Dashboard_12-02-2026 05 18.csv`: **20.54% Dead clicks** (38 із 185 сесій), **14.59% Quick back clicks** (27 сесій), середня глибина скролу **35.69%**.
     - `canada/clarity/Clarity_evminovcanada.com_Dashboard_12-02-2026 05 19.csv`: **40% Dead clicks** (10 із 25 сесій), **16% Rage clicks** (4 сесії), **28% Quick back clicks** (7 сесій).
   - Поєднання високого Mobile CLS + високого відсотка Dead/Rage clicks вказує на зміщення елементів при завантаженні та неінтерактивні елементи, по яких користувачі намагаються клікати.

6. **Невідомий масовий трафік `node` та `TLM-Audit-Scanner/2.0`:**
   - `node` зробив **30,070** запитів на USA і **2,498** на Canada; `TLM-Audit-Scanner/2.0` зробив **6,013** запитів на Canada (переважно з `PT` або `US`). Якщо це внутрішні аудит-скрипти чи моніторинг, їх треба відокремлювати при аналізі реальної популярності ресурсів.

---

## 4. Як поєднувати ці файли з Clarity для подальшого аналізу

1. **Реальна поведінка vs Боти:** Використовуйте `usa/clarity/` і `canada/clarity/` для UX-метрик (Dead clicks, Rage clicks, Scroll depth, Outbound clicks) та `rum_referrers.csv` / `rum_countries_devices_browsers.csv` (фільтруючи `countryName != "TH"`, щоб відсікти внутрішній трафік команди).
2. **SEO та AI-видимість:** Використовуйте `http_ai_and_search_crawler_paths.csv` + `http_bots_and_crawlers.csv` — вони показують, які саме URL реально бачать Google, Bing, ChatGPT (`OAI-SearchBot`, `GPTBot`) і Claude (`ClaudeBot`).
3. **Технічний аудит втрат:** Почніть із `http_404_and_errors.csv` та `rum_core_web_vitals.csv` — усунення `-opt-10.WEBP` 404-помилок, `504` Early Hints на Канаді та Mobile CLS на США дасть миттєвий приріст якості індексації та конверсії.
