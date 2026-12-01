# Звіт Cloudflare Analytics — Evminov USA (`evminovusa.com`)

**Період даних:** `2026-11-27` – `2026-12-01` (UTC; станом на момент вивантаження `2026-12-01T22:28:00Z`)  
**Zone ID:** `a02a0a51aeab9a60c3e5f3eacf8d38ce` (тариф Cloudflare Free)  
**Cloudflare Pages проєкт:** `evminov-decompression-board-usa`  
**Канонічний домен:** `https://evminovusa.com/`

---

## 1. Загальний обсяг HTTP-трафіку та кешування

### Денна динаміка (`http_daily.csv`)
| Дата (UTC) | Запити (`1d`) | PageViews | Uniques | Адаптивні візити | Трафік (GB) | Cached Requests | Cache Hit Ratio (%) | Загрози (Threats) |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| `2026-11-27` | 22,409 | 6,226 | 781 | 4,271 | 0.57 | 2,089 | 9.32% | 31 |
| `2026-11-28` | 43,647 | 19,266 | 1,368 | 16,378 | 1.21 | 2,878 | 6.59% | 45 |
| `2026-11-29` | 48,389 | 13,421 | 2,409 | 9,319 | 2.34 | 13,155 | 27.19% | 39 |
| `2026-11-30` | 46,319 | 11,722 | 1,061 | 6,323 | 1.33 | 2,167 | 4.68% | 46 |
| `2026-12-01` | 33,205 | 8,447 | 2,378 | 6,399 | 0.98 | 2,545 | 7.66% | 86 |
| **Разом (`1d`)** | **193,969** | **59,082** | **7,997** (сума денних) | **42,690** | **6.44** (6.91 млрд байт) | **22,834** | **11.77%** | **247** |

> **Примітка щодо Adaptive vs 1d:** У датасеті `httpRequestsAdaptiveGroups` (який також включає неповну поточну годину/розширену вибірку) зафіксовано **209,773** запитів, **42,690** візитів і **10.64 млрд байт** (~9.91 GiB).

### Структура статусів кешу (`http_cache_hosts_methods.csv`)
- `dynamic`: **157,088** запитів (74.9%) — 8.93 млрд байт
- `hit`: **23,680** запитів (11.3%) — 886.26 млн байт
- `miss`: **13,909** запитів
- `none`: **7,388** запитів
- `bypass`: **6,653** запитів
- `revalidated`: **728**, `expired`: **327**

**Критичне спостереження для продуктивності:** Cache Hit Ratio лише **11.77%** (`1d`), а `browser_cache_ttl = 0` (налаштування за замовчуванням). Близько **75%** усіх запитів проходять як `dynamic` (зокрема Next.js static export HTML/RSC `.txt` та 404-сторінки).

---

## 2. Географія, пристрої та хости

### Топ країн за HTTP-запитами та візитами (`http_countries.csv`)
| Країна | Запити (Adaptive) | Візити (Adaptive) | Запити (`1d`) | Загрози (`1d`) | Роль у трафіку |
|---|---:|---:|---:|---:|---|
| `US` (США) | 117,318 | 34,665 | 110,148 | 2 | Основний ринок + боти/перевірки (вкл. `node`, OpenAI, Google, Meta) |
| `TH` (Таїланд) | 34,223 | 3,548 | 33,132 | 65 | Робочий трафік команди / адміністрування / тестування |
| `BE` (Бельгія) | 8,731 | 20 | 8,507 | 77 | Краулери/сканери |
| `FR` (Франція) | 6,711 | 256 | 6,642 | 12 | Пошукові/SEO боти та європейський трафік |
| `PL` (Польща) | 6,281 | 188 | 5,720 | 3 | Трафік / краулери |
| `DE` (Німеччина) | 5,571 | 1,084 | 4,915 | 7 | Трафік / краулери |
| `SG` (Сінгапур) | 4,657 | 138 | 2,390 | 1 | Боти / хмарні запити |
| `NL` (Нідерланди) | 2,994 | 578 | 2,749 | 9 | Трафік / краулери |
| `JP` (Японія) | 2,755 | 117 | 2,586 | 16 | Боти / сканери |
| `RU` | 2,381 | 1,161 | 1,513 | 1 | YandexBot + користувачі |
| `GB` (Велика Британія) | 2,309 | 163 | 2,046 | 2 | Боти / користувачі |
| `CA` (Канада) | 2,171 | 183 | 2,123 | 0 | Суміжний трафік із Канади |

### Розподіл за пристроями (`http_devices_browsers_os.csv`)
- `desktop`: **165,918** запитів (**79.1%**), **37,318** візитів
- `mobile`: **43,830** запитів (**20.9%**), **5,368** візитів
- `tablet`: **25** запитів, **4** візити

### Хости (`http_cache_hosts_methods.csv`)
- `evminovusa.com`: **201,575** запитів (**42,625** візитів)
- `www.evminovusa.com`: **4,673** запити (301/редирект або сканування)
- `gtm-tw7j3ztq.fps.goog`: **2,984** запити (**35** візитів) — Google Tag Gateway / First-Party Serving (`/ctin/ga/g/c`)
- Сканування нестандартних портів (`:443`, `:80`, `:8443`, `:8080`): сумарно ~538 запитів

---

## 3. Боти, пошукові та AI-краулери (`http_bots_and_crawlers.csv`, `http_ai_and_search_crawler_paths.csv`)

### Розподіл за категоріями верифікованих ботів
| Категорія | Запити | Візити | Трафік (MB) |
|---|---:|---:|---:|
| `Human_or_Unverified` (люди + неверифіковані скрипти, зокрема `node`, `curl`) | 149,686 | 37,299 | 8,803.5 |
| `Search Engine Crawler` | 26,284 | 2,386 | 387.0 |
| `AI Crawler` | 24,153 | 1,768 | 399.2 |
| `Security` (`Google-InspectionTool`, сканери) | 3,529 | 73 | 332.5 |
| `Page Preview` | 3,121 | 17 | 73.1 |
| `Search Engine Optimization` (`AhrefsBot`, ін.) | 1,293 | 884 | 65.2 |
| `Monitoring & Analytics` | 668 | 67 | 39.9 |
| `AI Search` | 606 | 166 | 30.1 |
| `AI Assistant` | 329 | 23 | 10.6 |
| `Advertising & Marketing` | 63 | 1 | 1.0 |
| `Accessibility` | 37 | 4 | 1.4 |
| `Academic Research` | 4 | 2 | 0.3 |

### Топ пошукових та AI-ботів (за User-Agent)
- **OAI-SearchBot/1.4** (`Search Engine Crawler`, OpenAI Search): **19,142** запити
- **meta-externalagent/1.1** (`AI Crawler`, Meta): **8,172** (Win) + **3,466** (Mac) = **11,638+** запитів
- **GoogleOther** (`AI Crawler`): **7,249** запитів
- **Googlebot/2.1 (Mobile)** (`Search Engine Crawler`): **3,706** запитів
- **Google-InspectionTool/1.0** (`Security`): **3,060** запитів
- **GPTBot/1.4** (`AI Crawler`, OpenAI): **1,994** запити
- **YandexBot/3.0**: **1,173** запити
- **ClaudeBot/1.0** (`AI Crawler`, Anthropic): **1,115** запитів
- **AhrefsBot/7.0** (`Search Engine Optimization`): **957** запитів
- **SofyaBot/1.0**: **453** запити
- **Неверифіковані автоматизовані клієнти:** `node` (**30,070** запитів, **29,482** візити — варто перевірити: власний моніторинг/перевірка лінків або зовнішній скрапер), `curl/8.7.1` (**5,559** запитів).

### Що саме сканують Search і AI краулери
- Активно індексуються `/order/`, `/`, `/products/`, `/portal/`, `/calculator/`, `/centers/`, `/conditions/`, `/compare/evminov-vs-inversion-table/`, `/guides/`, `/shipping/` та мовні версії (`/uk/`, `/es/`, `/ru/`, `/fr/`, `/de/`).
- Помітний високий інтерес до `/.webmcp/bridge.js` (**250** запитів від Search Engine Crawler) та Next.js App Router payload-файлів (`/__next._tree.txt`, `/order/__next._tree.txt`).

---

## 4. Топ сторінки та критичні помилки (`http_top_html_pages.csv`, `http_404_and_errors.csv`)

### Топ HTML-сторінки (`200 OK`, `Human_or_Unverified`)
1. `/` — 2,389 запитів (1,653 візити)
2. `/order/` — 1,500 запитів (344 візити)
3. `/products/` — 799 запитів (183 візити)
4. `/portal/` — 707 запитів (94 візити)
5. `/centers/` — 597 запитів (130 візитів)
6. `/compare/evminov-vs-inversion-table/` — 566 запитів (105 візитів)
7. `/uk/` — 557 (166 візитів), `/ru/` — 540 (143), `/fr/` — 502 (132), `/de/` — 493 (125), `/es/` — 491 (131)
8. `/calculator/` — 474 запити (110 візитів)
9. `/guides/hsa-fsa-spinal-decompression-lmn-guide/` — 429 запитів (72 візити)
10. `/conditions/` — 415 запитів (109 візитів)
11. `/products/3-piece-travel-board/` — 403 запити (117 візитів)

### Помилки `404` та `5xx`
- Загалом зафіксовано **30,972** відповідей `404` (`html`, **2.44 млрд байт** ~2.27 GiB паразитного трафіку!).
- У топ-200 error-шляхів (`17,097` запитів `404`):
  - **13,985 запитів (81.8%)** — це `404` на **`-opt-10.WEBP`** плейсхолдерні зображення у `/images/*/nextImageExportOptimizer/*-opt-10.WEBP` (приклади: `lordosis-passive-traction-opt-10.WEBP` — 278, `lumbar-single-leg-lift-opt-10.WEBP` — 269, `clinic-rehab-center-1-opt-10.WEBP` — 266).
  - **1,040 запитів** — типові сканери вразливостей (`/wp-includes/`, `.php`, `.env`).
- Також у топ-200 помилок зафіксовано `403` (115), `522` на `/` (61 у топ-200; у `1d` — 377 `522` на `2026-11-27` під час запуску/конфігурації), `401` (31), `405` (25), `499` (20).

---

## 5. Cloudflare Web Analytics (RUM), джерела трафіку та Core Web Vitals

### ⚠️ Важливе застереження щодо даних RUM (подвійний трекінг)
На `evminovusa.com` активні **два** окремі RUM `siteTag` одночасно:
1. `262ed68a71da47ffaef9a28055e46f71` (Pages/regex-тег) — **410 pageloads / 200 visits** на `evminovusa.com`.
2. `e44734d0aac3422ab621b003aa9453a3` (зональний auto-install, `lite: true`) — **180 pageloads / 120 visits** (`10` bot pageloads) на `evminovusa.com`.

**Не підсумовуйте** цифри обох тегів між собою! Крім того, тег `262ed68a71da47ffaef9a28055e46f71` також зафіксував перегляди канадського домену (`evminovcanada.com` / `www.evminovcanada.com` — 40 pageloads), які у нашому експорті відфільтровані до папки `canada/cloudflare/`.

### Реальна географія RUM-користувачів (`rum_countries_devices_browsers.csv`, сума подій по тегах)
- `TH`: 410 pageloads (команда/тестування)
- `US`: **110 pageloads** (реальні користувачі США)
- `PL`: 20, `CA`: 20, `SE`: 10, `BR`: 10, `DE`: 10

### Топ зовнішніх реферерів (`rum_referrers.csv`)
- `(direct / none)`: `262ed68...` — 180 pageloads (180 visits); `e44734d...` — 50 pageloads (50 visits)
- `accounts.google.com` (OAuth вхід в адмін/портал): 40 pageloads / 40 visits (`e44734d...`)
- `www.google.com` (органіка Google): **20** pageloads / **20** visits (`e44734d...`) + **10** pageloads / **10** visits (`262ed68...`)

### Core Web Vitals (`rum_core_web_vitals.csv`, переведено з `µs` у `ms`)
| Тег (`siteTag`) | Пристрій | Семпли | LCP p50 / p75 (ms) | FCP p50 / p75 (ms) | CLS p50 / p75 | INP p50 / p75 (ms) | TTFB p50 / p75 (ms) |
|---|---|---:|---:|---:|---:|---:|---:|
| `262ed68...` | `desktop` | 257 | 295 / 756 | 584 / 980 | 0 / 0 | 8 / 40 | 147 / 491 |
| `262ed68...` | `mobile` | 112 | 413 / 988 | 230 / 948 | **0.062 / 0.255** | 48 / 104 | 355 / 546 |
| `e44734d...` | `desktop` | 98 | 276 / 832 | 568 / 924 | 0 / **0.128** | 8 / 24 | 477 / 806 |
| `e44734d...` | `mobile` | 33 | 322 / 441 | 114 / 292 | 0 / 0 | 32 / 80 | 113 / 180 |

- **LCP / FCP / INP:** у межах "Good" (`LCP < 2500 ms`, `INP < 200 ms`). Головний LCP-елемент на `/` — `img.duration-500.object-contain.p-2.transition-transform`.
- **Проблема CLS на Mobile (`262ed68...`):** `CLS p75 = 0.255` перевищує поріг Google "Needs Improvement" (`0.1`) та "Poor" (`0.25`).
- **Повний час завантаження (`rum_page_performance.csv`):** на `262ed68...` `pageLoadTime p50 / p75` становить `3506 / 5418 ms` (desktop) та `2086 / 4662 ms` (mobile).

---

## 6. DNS та конфігурація Cloudflare (`dns_analytics.csv`, `config_and_deployments.json`)

- **DNS-запити (за період):** **41,300** (переважно `A`: 24,300; `AAAA`: 10,600; `DNSKEY`: 9,100; `TXT`: 1,000; `NS`: 800).
- **Активні DNS-записи:** `evminovusa.com` & `www.evminovusa.com` (`CNAME`, Proxied), поштові/агентські записи (`MX`, `TXT`, `HTTPS` для `_mcp._agents`, `_a2a._agents`, `_api._agents`, `_index._agents`, `resend._domainkey`, `google._domainkey`).
- **Налаштування зони:** `ssl: strict`, `min_tls_version: 1.0`, `http3: on`, `0rtt: on`, `brotli: on`, `early_hints: on`, `cache_level: aggressive`, `browser_cache_ttl: 0`, `security_level: medium`, `always_online: on`.
- **AI Crawl / Robots (`ai-audit/robots`):** дозволяє `/`, `/api/mcp`, `/api/ask`, `/api/chat`, `/llms.txt`, `/llms-full.txt`, `/openapi.json`, `/merchant-feed.xml`, `/datasets/`; сигнали `ai-train: yes`, `search: yes`, `ai-input: yes`.
- **Останній деплой Pages:** `cd326d00` (`2026-12-01T22:12:10Z`, `main`, commit `38fc178a`: Cloudflare Turnstile + bulk order deletion).

---

## 7. Індекс файлів у папці `usa/cloudflare/`
- `http_daily.csv`, `http_hourly.csv` — денна й погодинна статистика
- `http_countries.csv` — розбивка по країнах
- `http_status_and_content_types.csv` — HTTP-статуси та типи контенту
- `http_top_paths_all.csv`, `http_top_html_pages.csv` — топ URL (всі та HTML)
- `http_404_and_errors.csv` — помилки `4xx`/`5xx`
- `http_bots_and_crawlers.csv`, `http_ai_and_search_crawler_paths.csv` — боти, User-Agent, шляхи Google/OpenAI/Anthropic/Meta
- `http_devices_browsers_os.csv`, `http_cache_hosts_methods.csv` — пристрої, браузери/ОС, кеш, хости, протоколи
- `rum_web_analytics_daily.csv`, `rum_referrers.csv`, `rum_top_pages.csv`, `rum_countries_devices_browsers.csv` — Web Analytics (RUM)
- `rum_core_web_vitals.csv`, `rum_cwv_elements.csv`, `rum_page_performance.csv` — Core Web Vitals та швидкість завантаження
- `dns_analytics.csv`, `config_and_deployments.json`, `raw_cloudflare_export.json` — DNS, конфігурація зони та повний сирий дамп.
