# Google Keyword Planner — Повний індекс вивантажень та зведена база (2026-12-02)

## 1. Єдина дедуплікована база ключових слів
- **Майстер-база (UTF-8 CSV, 5,008 унікальних слів):** [keyword_master_database_2026-12-02.csv](file:///Users/dimasymonenko/Desktop/Apex_Root_LLC_Consultant/Apex_Root_Projects/Evminov-Board/analiticsv1/keyword_master_database_2026-12-02.csv)  
  Кожен рядок містить: `Market`, `Source_File`, `Keyword`, `Currency`, `Avg_Monthly_Searches_BucketMidpoint`, `Three_Month_Change`, `YoY_Change`, `Competition`, `Competition_Index`, `Bid_Low`, `Bid_High`, `Cluster`, `Intent`, `Priority_Tier` (`T1_Immediate_Gold`, `T2_Mega_Ocean`, `T3_Mid_Commercial`, `T4_LongTail`) та `Mapped_Target_URL`.

## 2. Індекс сирих вивантажень (`analiticsv1/google ad keywords planer/`)

| Файл | Сегмент | Валюта | Сирих рядків | Статус у базі |
|---|---|---|---:|---|
| [Keyword Stats 2026-12-02 at 06_00_13.csv](file:///Users/dimasymonenko/Desktop/Apex_Root_LLC_Consultant/Apex_Root_Projects/Evminov-Board/analiticsv1/google%20ad%20keywords%20planer/Keyword%20Stats%202026-12-02%20at%2006_00_13.csv) | `US_EN` (Core decompression/traction/cost) | USD | `1,182` | Включено |
| [Keyword Stats 2026-12-02 at 06_00_13 copy.csv](file:///Users/dimasymonenko/Desktop/Apex_Root_LLC_Consultant/Apex_Root_Projects/Evminov-Board/analiticsv1/google%20ad%20keywords%20planer/Keyword%20Stats%202026-12-02%20at%2006_00_13%20copy.csv) | Дубль `06_00_13.csv` | USD | `1,182` | Пропущено (ідентична копія) |
| [Keyword Stats 2026-12-02 at 06_11_38.csv](file:///Users/dimasymonenko/Desktop/Apex_Root_LLC_Consultant/Apex_Root_Projects/Evminov-Board/analiticsv1/google%20ad%20keywords%20planer/Keyword%20Stats%202026-12-02%20at%2006_11_38.csv) | `US_EN` (Mega: inversion table, Teeter, back stretcher, Chirp) | USD | `2,744` | Включено (дедупліковано до `3,905` у `US_EN`) |
| [Keyword Stats 2026-12-02 at 06_08_42.csv](file:///Users/dimasymonenko/Desktop/Apex_Root_LLC_Consultant/Apex_Root_Projects/Evminov-Board/analiticsv1/google%20ad%20keywords%20planer/Keyword%20Stats%202026-12-02%20at%2006_08_42.csv) | `US_RU_UK` (Дошка/Доска Євмінова, Профілактор) | USD | `91` | Включено (`91` унікальних) |
| [Keyword Stats 2026-12-02 at 06_09_17.csv](file:///Users/dimasymonenko/Desktop/Apex_Root_LLC_Consultant/Apex_Root_Projects/Evminov-Board/analiticsv1/google%20ad%20keywords%20planer/Keyword%20Stats%202026-12-02%20at%2006_09_17.csv) | `US_ES` (Hernia discal, estirador, L4-L5/L5-S1) | USD | `693` | Включено (`693` унікальних) |
| [Keyword Stats 2026-12-02 at 06_09_50.csv](file:///Users/dimasymonenko/Desktop/Apex_Root_LLC_Consultant/Apex_Root_Projects/Evminov-Board/analiticsv1/google%20ad%20keywords%20planer/Keyword%20Stats%202026-12-02%20at%2006_09_50.csv) | `CA_EN` (Canada English core) | USD | `9` | Включено (`9` унікальних) |
| [Keyword Stats 2026-12-02 at 06_11_13.csv](file:///Users/dimasymonenko/Desktop/Apex_Root_LLC_Consultant/Apex_Root_Projects/Evminov-Board/analiticsv1/google%20ad%20keywords%20planer/Keyword%20Stats%202026-12-02%20at%2006_11_13.csv) + [06_10_23.csv](file:///Users/dimasymonenko/Desktop/Apex_Root_LLC_Consultant/Apex_Root_Projects/Evminov-Board/analiticsv1/google%20ad%20keywords%20planer/Keyword%20Stats%202026-12-02%20at%2006_10_23.csv) | `CA_FR` (Table d'inversion, hernie discale, sciatique Québec) | USD | `309 + 11` | Об'єднано та дедупліковано (`310` унікальних) |

## 3. Зведена статистика по кластерах (`5,008` слів)

| Кластер | Унікальних слів | Сума midpoints | T1 Gold |
|---|---:|---:|---:|
| `Inversion_Table_Core` | 803 | `280,850` | 29 |
| `Competitor_Teeter_Innova_Ironman` | 760 | `477,500` | 37 |
| `Cervical_Glisson_Traction` | 726 | `182,250` | 27 |
| `Spanish_US_Exercises_Devices` | 693 | `26,850` | 141 |
| `Back_Stretcher_Mega` | 448 | `2,437,550` | 22 |
| `Competitor_Chirp_Restcloud` | 317 | `197,400` | 13 |
| `French_Canada_Quebec` | 310 | `66,750` | 116 |
| `Decompression_Home_Core` | 213 | `71,200` | 5 |
| `Competitor_Saunders_TENS` | 162 | `63,750` | 9 |
| `Other` | 156 | `11,200` | 2 |
| `Decompression_Machine_Cost` | 122 | `78,950` | 19 |
| `Conditions_Herniated_Sciatica_Stenosis` | 120 | `95,850` | 28 |
| `Brand_Diaspora_RU_UK` | 91 | `2,950` | 48 |
| `Portable_HeavyDuty_Wood` | 46 | `11,250` | 3 |
| `Inversion_Fear_Safety` | 39 | `4,550` | 6 |
| `Brand_Evminov_EN` | 2 | `100` | 0 |

## 4. Google Trends — Імпортовані дані (`analiticsv1/Google Trends/`, 36 файлів) та 3 опціональні довивантаження

**Вже імпортовано та інтегровано в мастерплан (`36` CSV-файлів):**
- **USA Category 12m** (`multiTimeline (1)`, `geoMap`, `geoMap (1..5)`, `relatedQueries`, `relatedQueries (1..4)`): `spinal decompression`, `inversion table`, `back stretcher`, `lumbar traction`, `sciatica relief`.
- **Canada Category 12m** (`multiTimeline (2)`, `geoMap (6..11)`, `relatedQueries (5..9)`): ті самі 5 термінів по провінціях і запитах Канади.
- **Québec FR 12m** (`multiTimeline (3)`, `geoMap (12..13)`, `relatedQueries (10..11)`): `hernie discale`, `table d'inversion`, `décompression vertébrale`, `sciatique`.
- **Бренд і діаспора 5y** (`multiTimeline (4)`, `geoMap (14..17)`, `relatedQueries (12)`): `evminov`, `доска евминова`, `дошка євмінова` по США та Канаді.

**3 додаткові Google Trends (опціонально, щоб закрити останні 10% питань щодо сезонності та географії конкурентів):**
1. **США: Шийна тракція (`+900%`), `Saunders`, `TENS` і `DRX9000` (12m):**  
   `https://trends.google.com/trends/explore?date=today%2012-m&geo=US&q=cervical%20traction,neck%20stretcher,saunders%20traction,tens%20unit%20sciatica,drx9000`
2. **США: Прямі конкуренти та страхи інверсії (12m):**  
   `https://trends.google.com/trends/explore?date=today%2012-m&geo=US&q=teeter%20inversion%20table,chirp%20wheel,innova%20inversion%20table,inversion%20table%20side%20effects,restcloud`
3. **США: Іспаномовний попит по штатах (CA, TX, FL, NY, IL — 12m):**  
   `https://trends.google.com/trends/explore?date=today%2012-m&geo=US&q=hernia%20discal%20ejercicios,descompresi%C3%B3n%20espinal,estirador%20de%20espalda,ciatica%20ejercicios`
