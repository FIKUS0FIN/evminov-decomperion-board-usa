# Звіт Cloudflare Analytics — Evminov Canada (`evminovcanada.com`)

**Період даних:** `2026-11-28` – `2026-12-01` (UTC; станом на момент вивантаження `2026-12-01T22:28:00Z`)  
**Zone ID:** `81fc1164665a3caaaa2abd8f92ccd146` (тариф Cloudflare Free)  
**Cloudflare Pages проєкт:** `evminov-decompression-board-ca`  
**Канонічний домен:** `https://evminovcanada.com/`

---

## 1. Загальний обсяг HTTP-трафіку та кешування

### Денна динаміка (`http_daily.csv`)
| Дата (UTC) | Запити (`1d`) | PageViews | Uniques | Адаптивні візити | Трафік (GB) | Cached Requests | Cache Hit Ratio (%) | Загрози (Threats) |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| `2026-11-28` | 39,354 | 6,432 | 598 | 3,626 | 0.75 | 6,806 | 17.29% | 32 |
| `2026-11-29` | 16,665 | 4,302 | 1,168 | 2,991 | 0.50 | 2,315 | 13.89% | 34 |
| `2026-11-30` | 12,822 | 4,315 | 580 | 3,895 | 0.51 | 1,060 | 8.27% | 26 |
| `2026-12-01` | 20,763 | 7,683 | 1,128 | 2,821 | 0.38 | 1,017 | 4.90% | 16 |
| **Разом (`1d`)** | **89,604** | **22,732** | **3,474** (сума денних) | **13,333** | **2.13** (2.29 млрд байт) | **11,198** | **12.50%** | **108** |

> **Примітка щодо Adaptive vs 1d:** У датасеті `httpRequestsAdaptiveGroups` зафіксовано **108,057** запитів, **13,333** візитів і **4.33 млрд байт** (~4.03 GiB). Різниця у 18.4 тис. запитів між `1d` і `Adaptive` пояснюється передусім **11,379** внутрішніми Early Hints-запитами (`nginx-ssl early hints` / `fl2 early hints`), які повернули статус `504` у `Adaptive` (див. розділ 4).

### Структура статусів кешу (`http_cache_hosts_methods.csv`)
- `dynamic`: **66,691** запитів (61.7%) — 3.58 млрд байт
- `miss`: **18,071** запитів (16.7%)
- `hit`: **11,497** запитів (10.6%) — 316.51 млн байт
- `none`: **7,042** запитів (6.5%)
- `bypass`: **3,891** запитів (3.6%)
- `revalidated`: **686**, `expired`: **167**

**Спостереження:** Cache Hit Ratio становить лише **12.50%** (`1d`), причому 1 грудня впав до **4.90%**, а `browser_cache_ttl = 0`.

---

## 2. Географія, пристрої та хости

### Топ країн за HTTP-запитами та візитами (`http_countries.csv`)
| Країна | Запити (Adaptive) | Візити (Adaptive) | Запити (`1d`) | Загрози (`1d`) | Роль у трафіку |
|---|---:|---:|---:|---:|---|
| `US` (США) | 61,189 | 7,657 | 49,242 | 16 | Переважно пошукові/AI-боти та сканери (Google, OpenAI, Meta, ін.) |
| `TH` (Таїланд) | 20,291 | 2,573 | 17,572 | 0 | Команда / розробка / тестування |
| `NL` (Нідерланди) | 7,901 | 59 | 7,699 | 30 | Боти / сканери |
| `PT` (Португалія) | 4,325 | 113 | 4,070 | 0 | Сканер/аудит (див. `TLM-Audit-Scanner/2.0`) або трафік |
| `DE` (Німеччина) | 2,925 | 953 | 2,175 | 14 | Боти / користувачі |
| `BE` (Бельгія) | 1,231 | 51 | 1,198 | 0 | Сканери |
| `CA` (Канада) | 1,179 | 538 | 1,078 | 0 | Локальний канадський трафік (усього ~1.1% HTTP-запитів!) |
| `PL` (Польща) | 1,164 | 178 | 769 | 10 | Боти / користувачі |
| `HK` (Гонконг) | 905 | 20 | 899 | 0 | Боти / сканери |
| `JP` (Японія) | 854 | 93 | 720 | 16 | Боти / сканери |

> **Ключовий інсайт для просування в Канаді:** Попри канадський домен `evminovcanada.com`, трафік безпосередньо з Канади (`CA`) наразі становить лише **1,179 запитів (538 візитів)** за 4 дні — сайт поки що перебуває на стадії початкової індексації.

### Розподіл за пристроями (`http_devices_browsers_os.csv`)
- `desktop`: **80,701** запитів (**74.7%**), **10,283** візитів
- `mobile`: **27,273** запитів (**25.2%**), **3,026** візитів
- `tablet`: **71** запит, **22** візити

### Хости (`http_cache_hosts_methods.csv`)
- `evminovcanada.com`: **96,507** запитів (**13,147** візитів)
- `www.evminovcanada.com`: **8,741** запит (**72** візити)
- `gtm-mlrgfncv.fps.goog`: **1,676** запитів (**93** візити) — Google Tag Gateway (`/n871/ga/g/c`)
- Нестандартні порти (`:80`, `:443`, `:8443`, `:8080`, ін.): сумарно ~1,133 запити

---

## 3. Боти, пошукові та AI-краулери (`http_bots_and_crawlers.csv`, `http_ai_and_search_crawler_paths.csv`)

### Розподіл за категоріями верифікованих ботів
| Категорія | Запити | Візити | Трафік (MB) |
|---|---:|---:|---:|
| `Human_or_Unverified` (люди + скрипти + early hints + `TLM-Audit-Scanner`) | 72,152 | 7,650 | 3,349.1 |
| `Search Engine Crawler` | 18,464 | 2,541 | 274.2 |
| `AI Crawler` | 12,967 | 1,506 | 208.5 |
| `Security` | 1,559 | 20 | 134.2 |
| `Search Engine Optimization` (`AhrefsBot`, `SemrushBot`) | 1,045 | 703 | 54.7 |
| `Page Preview` | 884 | 791 | 65.3 |
| `Monitoring & Analytics` | 344 | 34 | 21.7 |
| `AI Search` | 301 | 76 | 13.5 |
| `AI Assistant` | 172 | 8 | 5.6 |
| `Advertising & Marketing` | 155 | 1 | 2.7 |
| `Academic Research` | 2 | 1 | 0.2 |

### Топ ботів і краулерів (за User-Agent)
- **OAI-SearchBot/1.4** (`Search Engine Crawler`, OpenAI Search): **13,517** запитів
- **GoogleOther** (`AI Crawler`): **10,407** (+ **221** інший варіант) запитів
- **Googlebot/2.1 (Mobile)** (`Search Engine Crawler`): **2,887** + **1,508** (unverified) + **226** (desktop) = **4,621+** запитів
- **GPTBot/1.4** (`AI Crawler`, OpenAI): **1,325** запитів
- **Google-InspectionTool/1.0** (`Security`): **954** запити
- **AhrefsBot/7.0** (`Search Engine Optimization`): **859** запитів
- **ClaudeBot/1.0** (`AI Crawler`, Anthropic): **811** запитів
- **bingbot/2.0** (`Search Engine Crawler`): **791** запит
- **SofyaBot/1.0**: **448** запитів
- **YandexBot/3.0**: **304** запити
- **SemrushBot/7**: **140** запитів
- **Автоматизовані клієнти:** `nginx-ssl early hints` (**8,454**), `TLM-Audit-Scanner/2.0` (**6,013**), `fl2 early hints` (**2,923**), `node` (**2,498**).

---

## 4. Топ сторінки, `504` Early Hints та `404` (`http_top_html_pages.csv`, `http_404_and_errors.csv`)

### Топ HTML-сторінки (`200 OK`, `Human_or_Unverified`)
1. `/` — 1,246 запитів (970 візитів)
2. `/order/` — 652 запити (156 візитів)
3. `/calculator/` — 221 запит (26 візитів)
4. `/products/` — 214 запитів (46 візитів)
5. `/portal/` — 189 запитів (22 візити)
6. `/fr/` — 186 (34 візити), `/uk/` — 184 (43), `/ru/` — 184 (37), `/es/` — 176 (46), `/de/` — 164 (32)
7. `/n871/a` — 185 запитів (93 візити, службовий endpoint GTM/analytics)
8. `/centers/` — 169 запитів (31 візит)
9. `/compare/evminov-vs-inversion-table/` — 164 запити (27 візитів)
10. `/conditions/` — 133 запити (25 візитів)
11. `/guides/hsa-fsa-spinal-decompression-lmn-guide/` — 118 запитів (25 візитів)

> **SEO-зауваження щодо мовних роутів:** У логах AI- та пошукових краулерів для `evminovcanada.com` активно скануються `/nl/order/` та `/pl/order/` (по 45–68 запитів), хоча канонічні мовні локалі проєкту — `en`, `es`, `fr`, `uk`, `ru`. Також варто звернути увагу на `/guides/hsa-fsa-spinal-decompression-lmn-guide/` (США-термін HSA/FSA на канадському домені — краулери його індексують).

### Критичні аномалії помилок (`http_status_and_content_types.csv`, `http_404_and_errors.csv`)
1. **Масові `504` у Adaptive-логах (11,379 запитів):**
   - Кількість `504` (`edgeResponseContentTypeName: empty`) точно збігається з сумою `nginx-ssl early hints` (`8,454`) + `fl2 early hints` (`2,923`) = **11,377**! Найчастіше фіксувалося на `/order/` (400), `/` (291), `/uk/order/` (158), `/calculator/` (127), `/portal/` (126). У налаштуваннях зони увімкнено `early_hints: on`.
2. **Масові `404` (12,218 відповідей, 802.82 млн байт):**
   - У топ-200 error-шляхів (`5,845` запитів `404`): **5,421 запит (92.7%)** припадає на відсутні **`-opt-10.WEBP`** зображення (`/images/*/nextImageExportOptimizer/*-opt-10.WEBP`), а також **268** запитів `404` (+ 305 `301`) на старий `/.well-known/acme-challenge/...`.
3. **Інші коди:** `522` — 108 разів у `1d` (105 із них у день міграції `2026-11-28`, і лише 3 на `2026-12-01`).

---

## 5. Cloudflare Web Analytics (RUM), джерела трафіку та Core Web Vitals

### ⚠️ Важливе застереження щодо даних RUM (подвійний трекінг + витік тегу з USA)
На канадських хостах зафіксовано події одразу від **трьох** `siteTag`:
1. `aa809b46d8a34bae979bda612e547299` (Pages/regex для CA) — **210 pageloads / 100 visits** на `evminovcanada.com` (+ 3 на `.pages.dev`).
2. `dfc3980d0c2e4ec990e6d254cee60cff` (зональний auto-install, `lite: false`) — **100 pageloads / 60 visits** на `evminovcanada.com`.
3. **`262ed68a71da47ffaef9a28055e46f71` (американський Pages/regex тег!)** — помилково спрацював на канадському домені: **30 pageloads / 0 visits** на `evminovcanada.com` + **10 pageloads / 10 visits** на `www.evminovcanada.com`!

### Географія RUM (`rum_countries_devices_browsers.csv`)
- `TH`: 260 pageloads (команда / перевірки)
- `US`: 50 pageloads
- `IE`: 20, `PT`: 10, `DE`: 10

### Топ джерел переходів (`rum_referrers.csv`)
- `(direct / none)`: `aa809b4...` — 70 pageloads (70 visits); `dfc3980...` — 60 pageloads (60 visits); `262ed68...` (`www`) — 10 (10)
- `evminovusa.com` (перехід із сайту США): **20 pageloads / 20 visits** (`aa809b4...`)
- `www.facebook.com`: **10 pageloads / 10 visits** (`aa809b4...`)

### Core Web Vitals (`rum_core_web_vitals.csv`, у `ms`)
| Тег (`siteTag`) | Хост | Пристрій | Семпли | LCP p50 / p75 (ms) | FCP p50 / p75 (ms) | CLS p50 / p75 | INP p50 / p75 (ms) | TTFB p50 / p75 (ms) |
|---|---|---|---:|---:|---:|---:|---:|---:|
| `aa809b4...` | `evminovcanada.com` | `desktop` | 126 | 167 / 487 | 648 / 928 | 0 / 0 | 8 / 32 | 523 / 740 |
| `dfc3980...` | `evminovcanada.com` | `desktop` | 56 | 496 / 923 | 584 / 896 | 0 / 0 | 8 / 40 | 373 / 582 |
| `262ed68...` | `evminovcanada.com` | `desktop` | 34 | 88 / 288 | 292 / 1140 | 0 / 0 | 8 / 40 | 156 / 849 |
| `aa809b4...` | `evminovcanada.com` | `mobile` | 4 | 244 / 688 | 688 / 688 | 0 / 0.002 | 48 / 56 | 342 / 764 |
| `aa809b4...` | `*.pages.dev` | `desktop` | 3 | 1920 / 2892 | 748 / 2760 | 0.001 / 0.124 | — | 173 / 2659 |

- На основному домені `evminovcanada.com` показники LCP, CLS та INP у зеленій зоні (`CLS p75 = 0` на desktop, `0.002` на mobile, `LCP p75 < 1000 ms`).

---

## 6. DNS та конфігурація Cloudflare (`dns_analytics.csv`, `config_and_deployments.json`)

- **DNS-запити (за період):** **25,140** (`A`: 11,900; `DNSKEY`: 7,300; `AAAA`: 3,800; `MX`: 600; `TXT`: 400; `NS`: 300).
- **Налаштування зони:** ідентичні USA (`ssl: strict`, `min_tls_version: 1.0`, `http3: on`, `0rtt: on`, `brotli: on`, `early_hints: on`, `cache_level: aggressive`, `browser_cache_ttl: 0`).
- **AI Crawl / Robots:** дзеркальна конфігурація з `https://evminovcanada.com/sitemap.xml`, `ai-train: yes`, `search: yes`, `ai-input: yes`.
- **Останній деплой Pages:** `2cc26297` (`2026-12-01T22:13:28Z`, `main`, commit `38fc178a`).

---

## 7. Індекс файлів у папці `canada/cloudflare/`
Повний набір файлів аналогічний `usa/cloudflare/`: `http_daily.csv`, `http_hourly.csv`, `http_countries.csv`, `http_status_and_content_types.csv`, `http_top_paths_all.csv`, `http_top_html_pages.csv`, `http_404_and_errors.csv`, `http_bots_and_crawlers.csv`, `http_ai_and_search_crawler_paths.csv`, `http_devices_browsers_os.csv`, `http_cache_hosts_methods.csv`, `rum_web_analytics_daily.csv`, `rum_referrers.csv`, `rum_top_pages.csv`, `rum_countries_devices_browsers.csv`, `rum_core_web_vitals.csv`, `rum_cwv_elements.csv`, `rum_page_performance.csv`, `dns_analytics.csv`, `config_and_deployments.json`, `raw_cloudflare_export.json`.
