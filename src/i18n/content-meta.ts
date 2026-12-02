import { Locale } from "@/i18n/types";
import { IS_CANADA } from "@/lib/region-config";

export interface LocalizedMeta {
  title: string;
  description: string;
}

const COMPARISON_META: Record<string, Record<Locale, LocalizedMeta>> = {
  "evminov-vs-inversion-table": {
    en: {
      title: "Inversion Table Alternative: Evminov Board vs. Hanging",
      description:
        "Compare the Evminov inclined spine board (8°–35° upright) vs. 90° upside-down inversion tables: zero head rush, zero ankle clamping, and active core support.",
    },
    es: {
      title: "Alternativa a la Tabla de Inversión: Evminov vs. Colgarse",
      description:
        "Compara la tabla inclinada Evminov (8°–35° cabeza arriba) frente a mesas de inversión 90°: sin presión ocular ni dolor de tobillos y con activación del core.",
    },
    fr: {
      title: "Alternative Table d'Inversion Pliable Québec : Evminov vs. 90°",
      description:
        "Comparez la planche d'inversion inclinée Evminov (8°–35° tête haute) aux tables d'inversion 90° au Québec : zéro pression crânienne, zéro pincement des chevilles.",
    },
    uk: {
      title: "Дошка Євмінова чи Інверсійний Стіл: Безпечна Альтернатива",
      description:
        "Порівняйте похилий Профілактор Євмінова (8°–35° головою вгору) з інверсійними столами 90°: без тиску в очах і голові, без болю в щиколотках, до 150 кг.",
    },
    ru: {
      title: "Доска Евминова или Инверсионный Стол: Безопасная Альтернатива",
      description:
        "Сравните наклонную Доску Евминова (8°–35° головой вверх) с инверсионными столами 90°: без прилива крови к голове и нагрузки на голеностоп, до 150 кг.",
    },
    de: {
      title: "Alternative zur Inversionsbank: Evminov Board vs. Kopfüber-Hängen",
      description:
        "Vergleichen Sie das schräge Evminov Wirbelsäulen-Board (8°–35° Kopf oben) mit 90°-Inversionsbänken: kein Blutandrang im Kopf, kein Knöcheldruck, aktive Rumpfstabilisierung.",
    },
    pl: {
      title: "Alternatywa dla Stołu Inwersyjnego: Deska Evminova vs. Wiszenie",
      description:
        "Porównaj skośną Deską Evminova (8°–35° głową w górę) ze stołami inwersyjnymi 90°: bez skoku ciśnienia w głowie, bez ucisku kostek i z aktywnym wsparciem core.",
    },
    nl: {
      title: "Alternatief voor Inversietafel: Evminov Board vs. Ondersteboven",
      description:
        "Vergelijk het schuine Evminov Board (8°–35° hoofd omhoog) met 90°-inversietafels: geen bloeddruk naar het hoofd, geen enkelklemmen en actieve rompstabiliteit.",
    },
  },
  "evminov-vs-teeter": {
    en: {
      title: "Teeter Inversion Table Alternative: Evminov Board Review",
      description:
        "Side-by-side comparison of Evminov Carpathian pine boards vs. Teeter inversion tables: space footprint (2.4\" flat), gentle angles, HSA/FSA receipt, and 60-day trial.",
    },
    es: {
      title: "Alternativa a Teeter: Tabla Evminov vs. Mesa Teeter",
      description:
        "Comparativa directa entre la tabla Evminov de pino y las mesas de inversión Teeter: perfil plegable de 2.4 pulgadas, ángulos suaves 8°–35° y recibo HSA/FSA.",
    },
    fr: {
      title: "Alternative Teeter : Planche Evminov vs. Table Teeter",
      description:
        "Comparaison directe entre la planche Evminov en pin et la table d'inversion Teeter : pliage 6 cm au mur, angles doux 8°–35°, essai 60 jours.",
    },
    uk: {
      title: "Альтернатива Teeter: Профілактор Євмінова проти Teeter",
      description:
        "Детальне порівняння дошки Євмінова з інверсійним столом Teeter: складається до 6 см біля стіни, безпечні кути 8°–35° та 60 днів домашнього тесту.",
    },
    ru: {
      title: "Альтернатива Teeter: Доска Евминова против стола Teeter",
      description:
        "Сравнение Профилактора Евминова с инверсионным столом Teeter: складной профиль 6 см у стены, мягкие углы 8°–35°, 60 дней теста и гарантия 1 год.",
    },
    de: {
      title: "Alternative zur Teeter Inversionsbank: Evminov Board im Vergleich",
      description:
        "Direkter Vergleich zwischen Evminov Karpaten-Kiefer-Boards und Teeter Inversionsbänken: nur 6 cm Wandprofil, sanfte 8°–35°-Winkel, HSA/FSA-Beleg und 60 Tage Heimtest.",
    },
    pl: {
      title: "Alternatywa dla Stołu Teeter: Recenzja i Porównanie Deski Evminova",
      description:
        "Bezpośrednie porównanie deski Evminova z sosny karpackiej ze stołami Teeter: profil 6 cm przy ścianie, łagodne kąty 8°–35°, faktura HSA/FSA i 60 dni testu w domu.",
    },
    nl: {
      title: "Teeter Inversietafel Alternatief: Evminov Board Vergelijking",
      description:
        "Directe vergelijking tussen het Karpaten-grenen Evminov Board en Teeter-inversietafels: slechts 6 cm wandprofiel, milde hoeken (8°–35°), HSA/FSA-bon en 60 dagen thuisproef.",
    },
  },
  "evminov-vs-back-stretcher": {
    en: {
      title: "Evminov Board vs. Plastic Back Stretchers & Foam Rollers",
      description:
        "Why passive plastic back arches and foam rollers only press one spot while the Evminov inclined board creates true longitudinal spinal unloading and core strength.",
    },
    es: {
      title: "Tabla Evminov vs. Estiradores de Espalda y Foam Rollers",
      description:
        "Descubre por qué los arcos plásticos pasivos solo presionan un punto mientras la tabla Evminov ofrece tracción longitudinal suave y fortalecimiento lumbar.",
    },
    fr: {
      title: "Planche Evminov vs. Arches Lombaires & Rouleaux Mousse",
      description:
        "Pourquoi les arches en plastique restent passives alors que la planche Evminov combine décompression vertébrale longitudinale et gainage profond.",
    },
    uk: {
      title: "Дошка Євмінова проти Пластикових Містків і Ролерів",
      description:
        "Чому пластикові містки для спини та фоам-ролери дають лише короткий ефект, а похилий Профілактор Євмінова забезпечує м'яку осьову тракцію.",
    },
    ru: {
      title: "Доска Евминова против Пластиковых Мостиков и Роллеров",
      description:
        "Почему пассивные мостики для спины и роллеры не заменят осевую тракцию: сравнение с наклонной доской Евминова из карпатской сосны.",
    },
    de: {
      title: "Evminov Board vs. Kunststoff-Rückenstrecker & Faszienrollen",
      description:
        "Warum passive Rückenstrecker und Faszienrollen nur punktuell drücken, während das schräge Evminov Board echte axiale Wirbelsäulenentlastung und Rumpfkraft bietet.",
    },
    pl: {
      title: "Deska Evminova vs. Plastikowe Mostki do Pleców i Walki Piankowe",
      description:
        "Dlaczego pasywne plastikowe łuki i rollery uciskają tylko jeden punkt, podczas gdy skośna Deska Evminova zapewnia osiowe odciążenie kręgosłupa i wzmacnia mięśnie głębokie.",
    },
    nl: {
      title: "Evminov Board vs. Plastic Rugstrekkers & Foam Rollers",
      description:
        "Waarom passieve plastic rugbogen en foam rollers slechts op één punt drukken, terwijl het schuine Evminov Board echte axiale wervelkolomontlasting en rompkracht biedt.",
    },
  },
  "evminov-vs-decompression-clinic": {
    en: {
      title: "Home Decompression Board vs. Clinic Traction Cost & ROI",
      description:
        `Compare $3,500+/year in recurring clinic decompression visits against a one-time ${IS_CANADA ? "$620+ CAD" : "$455+"} Evminov board with 1-year frame warranty and 10-minute home sessions.`,
    },
    es: {
      title: "Tabla Evminov en Casa vs. Costo de Clínicas de Tracción",
      description:
        `Compara $3,500+ al año en citas clínicas de descompresión frente a una inversión única desde ${IS_CANADA ? "$620 CAD" : "$455"} en la tabla Evminov con garantía estructural de 1 año.`,
    },
    fr: {
      title: "Planche Evminov à Domicile vs. Coût des Cliniques",
      description:
        `Comparez 3 500 $/an de séances en clinique à un investissement unique dès ${IS_CANADA ? "620 $ CAD" : "455 $"} pour la planche Evminov garantie 1 an pour toute la famille.`,
    },
    uk: {
      title: "Дошка Євмінова Вдома проти Ціни Клінічних Сеансів",
      description:
        `Порівняйте $3,500+/рік витрат на клінічну тракцію з разовою інвестицією від ${IS_CANADA ? "$620 CAD" : "$455"} у Профілактор Євмінова з 1-річною гарантією для всієї родини.`,
    },
    ru: {
      title: "Доска Евминова Дома против Цены Клинической Тракции",
      description:
        `Сравните $3,500+ в год на визиты в клиники с разовой покупкой доски Евминова от ${IS_CANADA ? "$620 CAD" : "$455"}, 1-летней гарантией и 10 минутами занятий дома.`,
    },
    de: {
      title: "Heim-Dekompressionsboard vs. Klinik-Traktion: Kosten & Nutzen",
      description:
        `Vergleichen Sie $3,500+/Jahr für Klinik-Traktionssitzungen mit einer einmaligen Investition ab ${IS_CANADA ? "$620 CAD" : "$455"} in das Evminov Board samt 1-Jahres-Garantie und 10-Minuten-Heimroutine.`,
    },
    pl: {
      title: "Domowa Deska Dekompresyjna vs. Koszty Trakcji w Klinice (ROI)",
      description:
        `Porównaj ponad $3,500 rocznie za zabiegi w klinice z jednorazowym zakupem Deski Evminova od ${IS_CANADA ? "$620 CAD" : "$455"} z roczną gwarancją i 10-minutową rutyną w domu.`,
    },
    nl: {
      title: "Thuis-Decompressiebord vs. Kliniekkosten & Rendement (ROI)",
      description:
        `Vergelijk $3.500+/jaar aan klinieksessies voor tractie met een eenmalige investering vanaf ${IS_CANADA ? "$620 CAD" : "$455"} in het Evminov Board met 1 jaar garantie en 10-minuten thuisroutine.`,
    },
  },
  "evminov-vs-back-surgery": {
    en: {
      title: "Conservative Home Spine Care vs. Invasive Back Surgery",
      description:
        "Explore gentle low-angle inclined unloading and daily core conditioning as a conservative wellness routine alongside physician guidance before invasive options.",
    },
    es: {
      title: "Cuidado Espinal Conservador en Casa vs. Cirugía Lumbar",
      description:
        "Conoce la descompresión suave en plano inclinado y el fortalecimiento profundo como rutina conservadora diaria junto con la orientación de tu médico.",
    },
    fr: {
      title: "Soins Vertébraux Conservateurs vs. Chirurgie du Dos",
      description:
        "Découvrez la décompression douce sur plan incliné Evminov comme routine de bien-être conservatrice quotidienne avec l'avis de votre spécialiste.",
    },
    uk: {
      title: "Консервативний Догляд за Спиною проти Операції на Хребті",
      description:
        "Дізнайтеся про м'яке похиле розвантаження хребта та зміцнення глибоких м'язів за методикою Євмінова як щоденну консервативну практику.",
    },
    ru: {
      title: "Консервативный Уход за Спиной против Операции на Позвоночнике",
      description:
        "Узнайте о мягкой наклонной разгрузке позвоночника и укреплении глубоких мышц по методике Евминова как ежедневной консервативной практике.",
    },
    de: {
      title: "Konservative Rückenpflege zu Hause vs. Invasive Rücken-OP",
      description:
        "Entdecken Sie sanfte Schrägentlastung und tägliche Tiefenmuskel-Kräftigung als konservative Wellness-Routine begleitend zur ärztlichen Beratung vor invasiven Schritten.",
    },
    pl: {
      title: "Zachowawcza Pielęgnacja Kręgosłupa w Domu vs. Inwazyjna Operacja",
      description:
        "Poznaj łagodne skośne odciążenie pod niskim kątem i codzienne wzmacnianie mięśni głębokich jako bezpieczną rutynę wellness w porozumieniu z lekarzem przed decyzją o zabiegu.",
    },
    nl: {
      title: "Conservatieve Thuiszorg voor de Rug vs. Invasieve Rugoperatie",
      description:
        "Ontdek milde schuine ontlasting onder lage hoek en dagelijkse diepe spierversterking als conservatieve wellnessroutine naast medisch advies vóór invasieve opties.",
    },
  },
  "evminov-vs-chirp-contour-posture-pump": {
    en: {
      title: "Evminov vs. Chirp Contour & Posture Pump (2026 Comparison)",
      description:
        "Compare non-inverted home spinal decompression: Evminov inclined wood board vs. Chirp Contour motorized bed, Posture Pump air cells, and lumbar traction belts.",
    },
    es: {
      title: "Evminov vs. Chirp Contour y Posture Pump (Comparativa 2026)",
      description:
        "Compara descompresión espinal sin inversión: tabla Evminov inclinada frente a Chirp Contour motorizado, Posture Pump neumático y cinturones de tracción lumbar.",
    },
    fr: {
      title: "Evminov vs. Chirp Contour & Posture Pump (Comparatif 2026)",
      description:
        "Comparez la décompression vertébrale tête haute : planche inclinée Evminov vs. Chirp Contour motorisé, Posture Pump pneumatique et ceintures lombaires.",
    },
    uk: {
      title: "Evminov проти Chirp Contour і Posture Pump (Порівняння 2026)",
      description:
        "Порівняйте домашню декомпресію без інверсії: похилий Профілактор Євмінова проти Chirp Contour, Posture Pump та надувних поясів для спини.",
    },
    ru: {
      title: "Evminov против Chirp Contour и Posture Pump (Сравнение 2026)",
      description:
        "Сравните домашнюю декомпрессию без инверсии: наклонный Профилактор Евминова против Chirp Contour, Posture Pump и надувных поясов для спины.",
    },
    de: {
      title: "Evminov vs. Chirp Contour & Posture Pump (Vergleich 2026)",
      description:
        "Vergleichen Sie kopf-oben Wirbelsäulen-Dekompression: schräges Evminov Holzboard vs. motorisiertes Chirp Contour, Posture Pump Luftkissen und Traktionsgurte.",
    },
    pl: {
      title: "Evminov vs. Chirp Contour i Posture Pump (Porównanie 2026)",
      description:
        "Porównaj domową dekompresję kręgosłupa bez inwersji: skośna drewniana Deska Evminova kontra zmotoryzowane łóżko Chirp Contour, poduszki powietrzne Posture Pump i pasy trakcyjne.",
    },
    nl: {
      title: "Evminov vs. Chirp Contour & Posture Pump (Vergelijking 2026)",
      description:
        "Vergelijk thuis-decompressie zonder inversie: het schuine houten Evminov Board vs. het gemotoriseerde Chirp Contour-bed, Posture Pump-luchtkussens en tractieriemen.",
    },
  },
  "evminov-vs-nubax-saunders-traction": {
    en: {
      title: "Evminov vs. Nubax Trio, Saunders & ComforTrac Traction",
      description:
        "Compare non-inversion home spinal decompression: Evminov inclined wood board vs. Nubax kneeling frame vs. Saunders & ComforTrac pneumatic lumbar traction.",
    },
    es: {
      title: "Evminov vs. Nubax Trio, Saunders y ComforTrac (2026)",
      description:
        "Compara descompresión sin inversión: tabla inclinada Evminov vs. Nubax de rodillas vs. tracción neumática lumbar Saunders y ComforTrac.",
    },
    fr: {
      title: "Evminov vs. Nubax Trio & Saunders (Comparatif 2026)",
      description:
        "Comparez la décompression sans inversion : planche inclinée Evminov vs. Nubax à genoux vs. traction pneumatique Saunders et ComforTrac.",
    },
    uk: {
      title: "Євмінов проти Nubax Trio, Saunders та ComforTrac (2026)",
      description:
        "Порівняння систем декомпресії без інверсії: похилий Профілактор Євмінова проти рамки Nubax на колінах та пневмо-тракції Saunders і ComforTrac.",
    },
    ru: {
      title: "Евминов против Nubax Trio, Saunders и ComforTrac (2026)",
      description:
        "Сравнение систем декомпрессии без инверсии: наклонная Доска Евминова против рамки Nubax на коленях и пневмо-тракции Saunders и ComforTrac.",
    },
    de: {
      title: "Evminov vs. Nubax Trio & Saunders (Vergleich 2026)",
      description:
        "Vergleich nicht-invertierter Dekompression: schräges Evminov Holzboard vs. kniender Nubax Trio vs. pneumatische Saunders & ComforTrac Traktion.",
    },
    pl: {
      title: "Evminov vs. Nubax Trio, Saunders i ComforTrac (Porównanie 2026)",
      description:
        "Porównaj domową dekompresję bez odwracania głową w dół: drewniana Deska Evminova kontra klęcząca rama Nubax oraz pneumatyczna trakcja lędźwiowa Saunders i ComforTrac.",
    },
    nl: {
      title: "Evminov vs. Nubax Trio, Saunders & ComforTrac Tractie (2026)",
      description:
        "Vergelijk niet-geïnverteerde thuisdecompressie: schuin houten Evminov Board vs. knielend Nubax-frame vs. pneumatische Saunders & ComforTrac lumbale tractie.",
    },
  },
  "evminov-vs-pull-up-bar-dead-hang-and-mckenzie": {
    en: {
      title: "Evminov Board vs. Pull-Up Bar Dead Hangs & McKenzie Method",
      description:
        "Compare supported 8°–35° Evminov inclined unloading against pull-up bar dead hangs (grip fatigue, muscle guarding) and McKenzie extension press-ups.",
    },
    es: {
      title: "Tabla Evminov vs. Colgarse de Barra Fija y Método McKenzie",
      description:
        "Compara la descarga inclinada Evminov (8°–35°) frente a colgarse de barra de dominadas (fatiga de agarre, espasmo) y extensiones McKenzie.",
    },
    fr: {
      title: "Planche Evminov vs. Barre de Traction et Méthode McKenzie",
      description:
        "Comparez la décharge inclinée Evminov (8°–35°) à la suspension à une barre fixe (fatigue des mains, contracture) et aux extensions McKenzie.",
    },
    uk: {
      title: "Профілактор Євмінова проти Вису на Турніку та Методу Маккензі",
      description:
        "Порівняйте похилу декомпресію Євмінова (8°–35°) з висом на турніку (втома хвату, спазм) та вправами Маккензі для попереку.",
    },
    ru: {
      title: "Доска Евминова против Виса на Турнике и Метода Маккензи",
      description:
        "Сравните наклонную разгрузку Евминова (8°–35°) с висом на турнике (усталость хвата, защитный спазм) и разгибаниями по Маккензи.",
    },
    de: {
      title: "Evminov Board vs. Aushängen an Klimmzugstange & McKenzie-Methode",
      description:
        "Vergleichen Sie gestützte 8°–35°-Schrägentlastung am Evminov Board mit Dead Hangs an der Klimmzugstange und McKenzie-Übungen.",
    },
    pl: {
      title: "Deska Evminova vs. Zwis na Drążku (Dead Hang) i Metoda McKenziego",
      description:
        "Porównaj podparte odciążenie skośne 8°–35° na Desce Evminova ze zwisem na drążku do podciągania (zmęczenie chwytu, odruch obronny mięśni) i wyprostami McKenziego.",
    },
    nl: {
      title: "Evminov Board vs. Hangen aan Optrekstang & McKenzie-Methode",
      description:
        "Vergelijk ondersteunde 8°–35° schuine ontlasting op het Evminov Board met dead hangs aan een optrekstang (gripvermoeidheid, spierspasme) en McKenzie-extensies.",
    },
  },
  "evminov-vs-over-the-door-neck-traction-and-inflatable-collars": {
    en: {
      title: "Evminov + Glisson Loop vs. Over-Door Neck Traction & Collars",
      description:
        "Compare 8°–12° supine cervical unloading with the free Evminov Glisson Loop against upright over-the-door water-bag pulleys and inflatable air neck stretchers.",
    },
    es: {
      title: "Evminov + Lazo Glisson vs. Tracción de Puerta y Collarines",
      description:
        "Compara la descarga cervical supina a 8°–12° con Lazo de Glisson gratis frente a poleas de puerta con bolsa de agua y collarines inflables.",
    },
    fr: {
      title: "Evminov + Boucle Glisson vs. Traction de Porte & Colliers Air",
      description:
        "Comparez la traction cervicale allongée à 8°–12° (Boucle de Glisson offerte) aux poulies à eau de porte et colliers cervicaux gonflables.",
    },
    uk: {
      title: "Євмінов + Петля Гліссона проти дверних витяжок шиї та комірців",
      description:
        "Порівняйте похилу розгрузку шиї 8°–12° із безкоштовною Петлею Гліссона проти дверних тренажерів із водою та надувних комірців.",
    },
    ru: {
      title: "Евминов + Петля Глиссона против дверных петель и воротников",
      description:
        "Сравните наклонную разгрузку шеи 8°–12° с бесплатной Петлёй Глиссона против дверных петель с грузом и надувных воротников.",
    },
    de: {
      title: "Evminov + Glisson vs. Tür-Nackentraktion & Luftkragen",
      description:
        "Vergleichen Sie liegende 8°–12°-HWS-Entlastung mit kostenloser Glisson-Schlaufe gegen Tür-Zugsysteme und aufblasbare Nackenstrecker.",
    },
    pl: {
      title: "Evminov + Pętla Glissona vs. Wyciągi Drzwiowe Szyi i Kołnierze",
      description:
        "Porównaj leżące odciążenie szyi pod kątem 8°–12° z bezpłatną Pętlą Glissona ze stojącymi wyciągami drzwiowymi z obciążnikiem wodnym oraz nadmuchiwanymi kołnierzami.",
    },
    nl: {
      title: "Evminov + Glisson-Lus vs. Deurtractie voor Nek & Luchtkraag",
      description:
        "Vergelijk liggende 8°–12° nektractie met de gratis Evminov Glisson-lus tegen zittende deurtractie met waterzakken en opblaasbare nekstretchers.",
    },
  },
  "evminov-vs-reverse-hyper-machine": {
    en: {
      title: "Evminov Board vs. Reverse Hyperextension Machine (2026)",
      description:
        "Compare the 2.4\" folding Carpathian pine Evminov Board vs. bulky 200+ lb Reverse Hyper benches: neck-to-sacrum decompression, acute comfort, and home space.",
    },
    es: {
      title: "Tabla Evminov vs. Máquina Reverse Hyperextension (2026)",
      description:
        "Compara la tabla Evminov plegable de 6 cm frente a máquinas Reverse Hyper de 100 kg: alivio cervical + lumbar, suavidad y ahorro de espacio.",
    },
    fr: {
      title: "Planche Evminov vs. Machine Reverse Hyper (Comparatif 2026)",
      description:
        "Comparez la planche Evminov pliable (6 cm) aux machines Reverse Hyper de 100 kg : nuque + lombaires, douceur dès 8°, encombrement réduit et coût.",
    },
    uk: {
      title: "Дошка Євмінова проти тренажера Reverse Hyper (Порівняння 2026)",
      description:
        "Порівняйте складний Профілактор Євмінова (6 см біля стіни) з громіздким Reverse Hyper 100+ кг: розвантаження всього хребта, безпека й ціна.",
    },
    ru: {
      title: "Доска Евминова против тренажёра Reverse Hyper (Сравнение 2026)",
      description:
        "Сравните складную Доску Евминова (6 см у стены) с громоздким Reverse Hyper 100+ кг: разгрузка всего позвоночника, безопасность и цена.",
    },
    de: {
      title: "Evminov Board vs. Reverse Hyperextension Maschine (2026)",
      description:
        "Vergleich 2026: Flaches 6-cm-Evminov Holzboard vs. 100-kg Reverse Hyper Maschine — Ganzwirbelsäulen-Entlastung, Startwinkel ab 8° & Platzersparnis.",
    },
    pl: {
      title: "Deska Evminova vs. Maszyna Reverse Hyperextension (2026)",
      description:
        "Porównaj składaną do 6 cm sosnową Deską Evminova z masywną ławką Reverse Hyper ponad 100 kg: dekompresja od szyi po kość krzyżową, łagodny start i oszczędność miejsca.",
    },
    nl: {
      title: "Evminov-bord vs. Reverse Hyperextension Toestel (2026)",
      description:
        "Vergelijk het 6 cm inklapbare Karpaten-grenen Evminov Board met logge 100+ kg Reverse Hyper-banken: nek-tot-heiligbeen ontlasting, mild comfort en ruimtebesparing.",
    },
  },
  "evminov-vs-y-strap-ring-dinger-and-lumbar-belts": {
    en: {
      title: "Evminov vs. 'Y-Strap', 'Ring Dinger' & Decompression Belts (2026)",
      description:
        "Compare calm 8°–12° Glisson Loop & inclined spine unloading against high-velocity 'Y-Strap'/'Ring Dinger' neck yanks and temporary air waist belts.",
    },
    es: {
      title: "Evminov vs. 'Y-Strap', 'Ring Dinger' y Fajas de Aire (2026)",
      description:
        "Compara la tracción cervical suave Evminov (8°–12°) con Lazo de Glisson frente a tirones bruscos Y-Strap / Ring Dinger y fajas lumbares inflables.",
    },
    fr: {
      title: "Evminov vs. 'Y-Strap', 'Ring Dinger' & Ceintures Air (2026)",
      description:
        "Comparez la boucle de Glisson douce Evminov (8°–12°) aux à-coups manuels 'Y-Strap' / 'Ring Dinger' et aux ceintures lombaires gonflables.",
    },
    uk: {
      title: "Євмінов + Гліссон проти 'Y-Strap', 'Ring Dinger' і Надувних Поясів",
      description:
        "Порівняння спокійної Петлі Гліссона (8°–12°) на Дошці Євмінова з різкими ривками 'Y-Strap' / 'Ring Dinger' та надувними поясами для попереку.",
    },
    ru: {
      title: "Евминов + Глиссон против 'Y-Strap', 'Ring Dinger' и Поясов (2026)",
      description:
        "Сравнение мягкой Петли Глиссона (8°–12°) на Доске Евминова с резкими рывками 'Y-Strap' / 'Ring Dinger' и надувными поясами для поясницы.",
    },
    de: {
      title: "Evminov vs. 'Y-Strap', 'Ring Dinger' & Luft-Dekompressionsgurte",
      description:
        "Vergleich 2026: Sanfte 8°–12° Glisson-Nackentraktion & Schrägbrett vs. ruckartige 'Y-Strap'/'Ring Dinger'-Züge und drückende Luftgurte.",
    },
    pl: {
      title: "Evminov vs. „Y-Strap”, „Ring Dinger” i Pasy Dekompresyjne (2026)",
      description:
        "Porównaj spokojne odciążenie szyi 8°–12° z Pętlą Glissona i skośną deską z gwałtownymi szarpnięciami „Y-Strap” / „Ring Dinger” oraz pompowanymi pasami lędźwiowymi.",
    },
    nl: {
      title: "Evminov vs. 'Y-Strap', 'Ring Dinger' & Lucht-Decompressiegordels (2026)",
      description:
        "Vergelijk rustige 8°–12° Glisson-lus nektractie en schuine rugontlasting met plotselinge 'Y-Strap'/'Ring Dinger'-rukken en tijdelijke opblaasbare heupgordels.",
    },
  },
  "evminov-vs-wall-pilates-reformer-and-back-wheels": {
    en: {
      title: "Evminov vs. Wall Pilates, Reformers & Back Wheels (2026)",
      description:
        "Compare true 8°–35° gravity-assisted spinal elongation and core toning against Wall Pilates floor routines, $2,500+ Reformers, and plastic back wheels.",
    },
    es: {
      title: "Evminov vs. Wall Pilates, Reformers y Ruedas de Espalda (2026)",
      description:
        "Compara la elongación axial real de 8°–35° en la tabla Evminov frente al Wall Pilates, Reformers de $2,500+ y ruedas plásticas dorsales.",
    },
    fr: {
      title: "Evminov vs. Wall Pilates, Reformers & Roues Dorsales (2026)",
      description:
        "Comparez la vraie décompression axiale 8°–35° sur planche Evminov au Wall Pilates au sol, aux Reformers à 2 500 $+ et aux roues dorsales rigides.",
    },
    uk: {
      title: "Євмінов проти Wall Pilates, Реформерів та Колес для Спини (2026)",
      description:
        "Порівняйте осьову декомпресію 8°–35° на Дошці Євмінова з Wall Pilates на підлозі, реформерами від $2,500 та пластиковими колесами.",
    },
    ru: {
      title: "Евминов против Wall Pilates, Реформеров и Колёс для Спины (2026)",
      description:
        "Сравните осевую декомпрессию 8°–35° на Доске Евминова с Wall Pilates на полу, реформерами от $2,500 и пластиковыми колёсами.",
    },
    de: {
      title: "Evminov vs. Wall Pilates, Reformer & Rücken-Wheels (2026)",
      description:
        "Vergleich 2026: Echte axiale 8°–35°-Streckung auf dem Evminov Board vs. Wall Pilates am Boden, 2.500-$+-Reformer und harte Rücken-Wheels.",
    },
    pl: {
      title: "Evminov vs. Wall Pilates, Reformery i Koła do Pleców (2026)",
      description:
        "Porównaj prawdziwe grawitacyjne wydłużenie kręgosłupa 8°–35° i trening core z ćwiczeniami Wall Pilates na podłodze, reformerami za $2,500+ i twardymi kołami do pleców.",
    },
    nl: {
      title: "Evminov vs. Wall Pilates, Reformers & Rugwielen (2026)",
      description:
        "Vergelijk echte 8°–35° zwaartekracht-ondersteunde wervelkolomverlenging en core-training met Wall Pilates op de vloer, Reformers van $2.500+ en plastic rugwielen.",
    },
  },
  "evminov-vs-saunders-traction": {
    en: {
      title: IS_CANADA
        ? "Evminov Board vs. Saunders Cervical Traction (CA, 2026)"
        : "Evminov Board vs. Saunders Cervical Traction (2026)",
      description: IS_CANADA
        ? "Compare Comfortrac & Saunders cervical hometrac ($395–$595 CAD) with the Evminov Board + free Glisson Loop ($620–$835 CAD) for whole-spine relief."
        : "Compare Comfortrac & Saunders cervical hometrac ($299–$450 USD) with the Evminov Board + free Glisson Loop ($455–$630 USD) for whole-spine relief.",
    },
    es: {
      title: "Tabla Evminov vs. Tracción Cervical Saunders y Comfortrac",
      description: IS_CANADA
        ? "Compara Saunders Cervical HomeTrac con la Tabla Evminov + Arnés de Glisson incluido ($620–$835 CAD) para aliviar cuello C4–C7 y zona lumbar."
        : "Compara Saunders Cervical HomeTrac con la Tabla Evminov + Arnés de Glisson incluido ($455–$630 USD) para aliviar cuello C4–C7 y zona lumbar.",
    },
    fr: {
      title: "Planche Evminov vs Traction Cervicale Saunders (2026)",
      description: IS_CANADA
        ? "Comparez Saunders Cervical HomeTrac et Comfortrac à la Planche Evminov + boucle de Glisson incluse ($620–$835 CAD) pour toute la colonne."
        : "Comparez Saunders Cervical HomeTrac et Comfortrac à la Planche Evminov + boucle de Glisson incluse ($455–$630 USD) pour toute la colonne.",
    },
    de: {
      title: "Evminov-Brett vs. Saunders HWS-Traktion & Comfortrac (2026)",
      description:
        "Vergleichen Sie Saunders Cervical HomeTrac mit dem Evminov-Brett inkl. Glisson-Schlinge für ganzheitliche HWS- und LWS-Entlastung zu Hause.",
    },
    pl: {
      title: "Deska Evminova vs. Wyciąg Szyjny Saunders i Comfortrac",
      description:
        "Porównaj domowy wyciąg szyjny Saunders z Deską Evminova + bezpłatną Pętlą Glissona dla pełnego odciążenia kręgosłupa szyjnego i lędźwiowego.",
    },
    nl: {
      title: "Evminov Plank vs. Saunders Nektractie & Comfortrac (2026)",
      description:
        "Vergelijk Saunders Cervical HomeTrac met de Evminov Plank + gratis Glisson-lus voor actieve ontlasting van zowel nek als onderrug thuis.",
    },
    uk: {
      title: "Дошка Євмінова vs. Шийний Витягувач Saunders (2026)",
      description: IS_CANADA
        ? "Порівняння Saunders HomeTrac і Дошки Євмінова з петлею Гліссона у комплекті ($620–$835 CAD) для комплексної декомпресії шиї та спини."
        : "Порівняння Saunders HomeTrac і Дошки Євмінова з петлею Гліссона у комплекті ($455–$630 USD) для комплексної декомпресії шиї та спини.",
    },
    ru: {
      title: "Доска Евминова vs. Шейный Вытягиватель Saunders (2026)",
      description: IS_CANADA
        ? "Сравнение Saunders Cervical HomeTrac и Доски Евминова с петлей Глиссона в комплекте ($620–$835 CAD) для всей спины и шеи."
        : "Сравнение Saunders Cervical HomeTrac и Доски Евминова с петлей Глиссона в комплекте ($455–$630 USD) для всей спины и шеи.",
    },
  },
  "evminov-vs-tens-unit-for-sciatica": {
    en: {
      title: "Evminov Board vs. TENS Unit for Sciatica & Back Pain",
      description: IS_CANADA
        ? "TENS masks sciatic pain signals without unloading L4–L5 discs. Compare electrotherapy vs. true 8°–35° spinal decompression from $620 CAD."
        : "TENS masks sciatic pain signals without unloading L4–L5 discs. Compare electrotherapy vs. true 8°–35° spinal decompression from $455 USD.",
    },
    es: {
      title: "Tabla Evminov vs. Electroestimulador TENS para la Ciática",
      description:
        "El TENS solo bloquea temporalmente la señal de dolor sin descomprimir L4–L5. Descubre por qué la tracción en ángulo 8°–35° ataca la causa.",
    },
    fr: {
      title: "Planche Evminov vs Appareil TENS pour la Sciatique",
      description:
        "Le TENS masque le signal nerveux sans décompresser les disques L4–L5. Comparez l'électrothérapie à l'élongation rachidienne à 8°–35°.",
    },
    de: {
      title: "Evminov-Brett vs. TENS-Gerät bei Ischias & Rückenschmerzen",
      description:
        "TENS überdeckt Schmerzsignale ohne Bandscheibenentlastung bei L4–L5. Vergleichen Sie Reizstrom mit aktiver Wirbelsäulen-Dekompression.",
    },
    pl: {
      title: "Deska Evminova vs. Elektrostymulator TENS na Rwę Kulszową",
      description:
        "TENS tylko maskuje ból bez odciążenia krążków L4–L5. Porównaj elektroterapię z aktywną dekompresją kręgosłupa pod kątem 8°–35°.",
    },
    nl: {
      title: "Evminov Plank vs. TENS-Apparaat bij Ischias & Rugpijn",
      description:
        "TENS maskeert pijnsignalen zonder L4–L5 schijven te ontlasten. Vergelijk elektrostimulatie met actieve decompressie bij 8°–35°.",
    },
    uk: {
      title: "Дошка Євмінова vs. TENS-апарат при Ішіасі та Болю в Спині",
      description:
        "TENS лише тимчасово глушить больовий сигнал без розвантаження L4–L5. Порівняйте міостимуляцію з декомпресією хребта під кутом 8°–35°.",
    },
    ru: {
      title: "Доска Евминова vs. TENS-аппарат при Ишиасе и Боли в Спине",
      description:
        "TENS лишь временно приглушает сигнал боли без разгрузки дисков L4–L5. Сравните электротерапию с декомпрессией позвоночника под углом 8°–35°.",
    },
  },
  "evminov-vs-teeter-fitspine-and-used-tables": {
    en: {
      title: "Evminov vs. Teeter FitSpine (X1/X3/LX9), EP-560 & Used",
      description: IS_CANADA
        ? "Compare Evminov Spine Boards (from $620 CAD, 150 kg Wide option, 1-Yr warranty) vs. Teeter FitSpine X1/X3/LX9, EP-560, mini & used tables."
        : "Compare Evminov Spine Boards (from $455 USD, 330 lb Wide option, 1-Yr warranty) vs. Teeter FitSpine X1/X3/LX9, EP-560, mini & used tables.",
    },
    es: {
      title: "Evminov vs. Teeter FitSpine (X1/X3/LX9), EP-560 y Usadas",
      description:
        "Compara Evminov (8°–35° cabeza arriba, versión ancha 150 kg y garantía 1 año) frente a Teeter FitSpine X1–LX9, EP-560, mini y mesas usadas.",
    },
    fr: {
      title: "Evminov vs. Teeter FitSpine (X1/X3/LX9), EP-560 & Occasion",
      description:
        "Comparez la planche Evminov (8°–35° tête haute, option 150 kg, garantie 1 an) aux tables Teeter FitSpine X1–LX9, EP-560, mini et d'occasion.",
    },
    de: {
      title: "Evminov vs. Teeter FitSpine (X1/X3/LX9), EP-560 & Gebraucht",
      description:
        "Vergleichen Sie das Evminov Board (8°–35° Kopf oben, bis 150 kg, 1 J. Garantie) mit Teeter FitSpine X1–LX9, EP-560, Mini- & Gebrauchtgeräten.",
    },
    pl: {
      title: "Deska Jewminowa vs. Teeter FitSpine (X1/X3/LX9) i Używane",
      description:
        "Porównaj Deskę Jewminowa (8°–35° głową w górę, wersja do 150 kg, 1 rok gwarancji) ze stołami Teeter FitSpine, EP-560, mini i używanymi.",
    },
    nl: {
      title: "Evminov vs. Teeter FitSpine (X1/X3/LX9), EP-560 & Gebruikt",
      description:
        "Vergelijk het Evminov Board (8°–35° hoofd omhoog, tot 150 kg, 1 jr garantie) met Teeter FitSpine X1–LX9, EP-560, mini & tweedehands tafels.",
    },
    uk: {
      title: "Профілактор Євмінова vs. Teeter FitSpine (X1/X3/LX9) і Б/В",
      description:
        "Порівняйте нову Дошку Євмінова (8°–35° головою вгору, посилена 150 кг, гарантія 1 рік) із Teeter FitSpine, EP-560, міні- та б/в столами.",
    },
    ru: {
      title: "Доска Евминова vs. Teeter FitSpine (X1/X3/LX9) и Б/У Столы",
      description:
        "Сравните новую Доску Евминова (8°–35° головой вверх, усиленная 150 кг, гарантия 1 год) с Teeter FitSpine, EP-560, мини- и б/у столами.",
    },
  },
  "evminov-vs-sportplus-inversionsbank-and-liebscher-bracht": {
    en: {
      title: "Evminov Board vs. SportPlus Inversionsbank & Liebscher & Bracht",
      description:
        "Compare the upright 8°–35° Carpathian pine Evminov Board against kopfüber SportPlus Inversionsbänke and Liebscher & Bracht routines in Europe.",
    },
    es: {
      title: "Evminov vs. SportPlus Inversionsbank y Liebscher & Bracht",
      description:
        "Compara Evminov (8°–35° sin inversión, 0% arancel UE) frente a SportPlus Inversionsbank / Schwerkrafttrainer y rutinas de estiramiento.",
    },
    fr: {
      title: "Planche Evminov vs SportPlus Inversionsbank & Liebscher & Bracht",
      description:
        "Comparez la planche Evminov (8°–35° tête haute, 0% droits UE) au banc d'inversion SportPlus et aux routines de décompression à domicile.",
    },
    de: {
      title: "Evminov vs. SportPlus Inversionsbank & Liebscher & Bracht (DACH)",
      description:
        "Evminov Board (8°–35° Kopf oben, 0 % EU-Zoll HS 9506.91) vs. SportPlus Schwerkrafttrainer Test, Übungen & Bandscheibenvorfall-Routinen.",
    },
    pl: {
      title: "Deska Jewminowa vs. SportPlus Inversionsbank i Rozciąganie",
      description:
        "Porównaj Deskę Jewminowa (8°–35° głową w górę, 0% cła UE) z ławkami inwersyjnymi SportPlus Schwerkrafttrainer w Niemczech i UE.",
    },
    nl: {
      title: "Evminov Board vs. SportPlus Inversiebank & Liebscher & Bracht",
      description:
        "Vergelijk het Evminov Board (8°–35° hoofd omhoog, 0% EU-invoerrecht) met SportPlus-inversiebanken en rekoefeningen bij lage rugpijn.",
    },
    uk: {
      title: "Дошка Євмінова vs. SportPlus Inversionsbank та Вправи ДКХ",
      description:
        "Порівняйте Профілактор Євмінова (8°–35° головою вгору, 0% мита ЄС) із інверсійною лавкою SportPlus у Німеччині, Австрії та Швейцарії.",
    },
    ru: {
      title: "Доска Евминова vs. SportPlus Inversionsbank и ЛФК",
      description:
        "Сравните Профилактор Евминова (8°–35° головой вверх, 0% пошлины ЕС) с инверсионной скамьёй SportPlus в Германии, Австрии и Швейцарии.",
    },
  },
  "evminov-vs-neck-cloud-callixe-and-neck-hammock": {
    en: {
      title: "Evminov Glisson Loop vs. Neck Cloud, Callixe & Hammock",
      description:
        "Evminov includes the cotton Glisson Loop free for smooth 8°–12° cervical unloading — compare against Neck Cloud foam wedges, Callixe & Neck Hammocks.",
    },
    es: {
      title: "Fronda de Glisson vs. Neck Cloud, Callixe y Neck Hammock",
      description:
        "La fronda cervical de Glisson incluida gratis ofrece tracción calibrada a 8°–12° frente a bloques Neck Cloud, Callixe y hamacas de puerta.",
    },
    fr: {
      title: "Sangle Glisson Evminov vs. Neck Cloud, Callixe & Hammock",
      description:
        "La sangle cervicale de Glisson offerte assure une élongation dosée à 8°–12° face aux coussins Neck Cloud, Callixe et hamacs cervicaux.",
    },
    de: {
      title: "Evminov Glisson-Schlinge vs. Neck Cloud, Callixe & Hammock",
      description:
        "Inklusive kostenloser Glisson-Schlinge bei sanften 8°–12° Neigung: Vergleich zu Neck Cloud, Callixe Kissen und Tür-Nackenhängematten.",
    },
    pl: {
      title: "Pętla Glissona Evminova vs. Neck Cloud, Callixe i Hamak",
      description:
        "Bezpłatna bawełniana pętla Glissona pod kątem 8°–12° vs. poduszki Neck Cloud, Callixe i hamaki do trakcji szyi w domu.",
    },
    nl: {
      title: "Evminov Glisson-Lus vs. Neck Cloud, Callixe & Neck Hammock",
      description:
        "Inclusief gratis Glisson-neklus op milde 8°–12° helling vergeleken met Neck Cloud-kussens, Callixe en deurlussen voor nekontspanning.",
    },
    uk: {
      title: "Петля Гліссона Євмінова vs. Neck Cloud, Callixe і Гамак",
      description:
        "Безкоштовна бавовняна Петля Гліссона під кутом 8°–12° на дошці проти подушок Neck Cloud, Callixe та дверних шийних гамаків.",
    },
    ru: {
      title: "Петля Глиссона Евминова vs. Neck Cloud, Callixe и Гамак",
      description:
        "Бесплатная хлопковая Петля Глиссона под углом 8°–12° на доске против подушек Neck Cloud, Callixe и дверных гамаков для шеи.",
    },
  },
  "evminov-vs-adjustable-back-stretchers-and-posture-correctors": {
    en: {
      title: "Evminov Pine Board vs. Back Stretchers & Posture Braces",
      description:
        "Stop bruising lumbar joints on rigid plastic back stretchers or wearing weak braces. Compare true 8°–35° active Carpathian pine conditioning.",
    },
    es: {
      title: "Tabla Evminov vs. Estiradores de Espalda y Correctores",
      description:
        "Deja los arcos de plástico rígido y fajas pasivas. Compara el estiramiento axial calibrado 8°–35° en pino de los Cárpatos con core activo.",
    },
    fr: {
      title: "Planche Evminov vs. Étireurs de Dos & Correcteurs de Posture",
      description:
        "Remplacez les arches en plastique rigide et sangles passives par une élongation axiale douce (8°–35°) en pin des Carpates avec gainage actif.",
    },
    de: {
      title: "Evminov Board vs. Rückenstrecker & Haltungskorrektoren",
      description:
        "Statt harter Plastik-Rückenstrecker oder passiver Gurte: sanfte axiale Entlastung bei 8°–35° auf federndem Karpaten-Holz mit Core-Aufbau.",
    },
    pl: {
      title: "Deska Jewminowa vs. Rozciągacze Kręgosłupa i Korektory",
      description:
        "Zamiast sztywnych plastikowych łuków i pasywnych szelek — osiowa dekompresja 8°–35° na sprężystej sośnie karpackiej ze wzmocnieniem mięśni.",
    },
    nl: {
      title: "Evminov Board vs. Verstelbare Rugstretchers & Houdinggordels",
      description:
        "Vervang harde plastic rugbruggetjes en passieve bandjes door zachte axiale decompressie (8°–35°) op veerkrachtig hout met core-opbouw.",
    },
    uk: {
      title: "Дошка Євмінова vs. Містки для Спини та Коректори Постави",
      description:
        "Чому пластикові містки та пасивні корсети програють плавному розвантаженню під кутом 8°–35° на сосновій дошці з тренуванням м'язів.",
    },
    ru: {
      title: "Доска Евминова vs. Мостики для Спины и Корректоры Осанки",
      description:
        "Почему жёсткие пластиковые мостики и пассивные корсеты уступают плавной разгрузке 8°–35° на гибкой доске с укреплением мышечного корсета.",
    },
  },
};

const CONDITION_META: Record<string, Record<Locale, LocalizedMeta>> = {
  "herniated-disc-l4-l5": {
    en: {
      title: "Spinal Decompression for Herniated & Bulging Disc (L4–L5 / L5–S1)",
      description:
        "Gentle 10°–18° home spinal decompression & slip disc traction for L4–L5 & L5–S1 on Carpathian pine — zero upside-down inversion or ankle clamps.",
    },
    es: {
      title: "Ejercicios y Descompresión para Hernia Discal L4–L5 y L5–S1",
      description:
        "Protocolo suave a 10°–18° en tabla inclinada Evminov para hernia o protrusión discal L4–L5 y L5–S1 en casa sin colgarte boca abajo ni cirugía.",
    },
    fr: {
      title: "Hernie Discale L4–L5 & L5–S1 : Exercices et Décompression Douce",
      description:
        "Exercices sécurisés à 10°–18° sur planche inclinée Evminov pour hernie ou protrusion discale L4–L5 et L5–S1 à domicile, tête haute sans inversion.",
    },
    uk: {
      title: "Міжхребцева Грижа та Протрузія L4–L5, L5–S1: Вправи Вдома",
      description:
        "М'яка методика похилого витяжіння 10°–18° на Профілакторі Євмінова при протрузіях і грижі L4–L5, L5–S1 без операції та висіння догори ногами.",
    },
    ru: {
      title: "Межпозвоночная Грыжа и Протрузия L4–L5, L5–S1: Разгрузка Дома",
      description:
        "Мягкое наклонное вытяжение 10°–18° на Доске Евминова при протрузиях и грыже L4–L5, L5–S1 без переворота вниз головой и резких нагрузок.",
    },
    de: {
      title: "Bandscheibenvorfall L4–L5 & L5–S1: Übungen & Entlastung Zuhause",
      description:
        "Sanfte 10°–18°-Schrägentlastung für Bandscheibenvorfall und Vorwölbung bei L4–L5 und L5–S1 auf federnder Karpaten-Kiefer — ganz ohne Kopfüber-Inversion.",
    },
    pl: {
      title: "Przepuklina i Wypuklina Krążka L4–L5 i L5–S1: Odciążenie w Domu",
      description:
        "Bezpieczna rutyna odciążająca pod kątem 10°–18° przy przepuklinie i wypuklinie dysków lędźwiowych (L4–L5, L5–S1) na sprężystej sośnie karpackiej — bez zwisu głową w dół.",
    },
    nl: {
      title: "Hernia & Bulging Disc (L4–L5 & L5–S1): Thuisontlasting",
      description:
        "Veilige 10°–18° schuine ontlastingsroutine voor lumbale hernia en tussenwervelschijf-uitstulping (L4–L5 & L5–S1) op verend Karpaten-grenen — zonder inversie.",
    },
  },
  "sciatica-relief": {
    en: {
      title: "Sciatica & Pinched Nerve Relief at Home — Safe Spine Decompression",
      description:
        "Ease lower-back pinched nerve & sciatic leg tension with non-inverted 10°–18° home lumbar traction, single-leg glides, and gentle core conditioning.",
    },
    es: {
      title: "Ejercicios para la Ciática y Nervio Ciático en Casa (10°–18°)",
      description:
        "Alivia la ciática y el nervio ciático inflamado en casa con descompresión inclinada a 10°–18°, deslizamientos suaves y sin colgarte de los tobillos.",
    },
    fr: {
      title: "Sciatique & Nerf Sciatique Coincé : Étirement et Décompression",
      description:
        "Soulagez le nerf sciatique coincé avec des étirements sécurisés à 10°–18° sur planche Evminov à domicile : zéro inversion, zéro pince aux chevilles.",
    },
    uk: {
      title: "Защемлення Сідничного Нерва та Ішіас: М'яке Витяжіння Вдома",
      description:
        "Знімайте дискомфорт при защемленні сідничного нерва та ішіасі вдома завдяки плавному витяжінню під кутом 10°–18° на Профілакторі Євмінова.",
    },
    ru: {
      title: "Защемление Седалищного Нерва и Ишиас: Мягкая Разгрузка Дома",
      description:
        "Снимайте напряжение при защемлении седалищного нерва и ишиасе дома с помощью спокойного вытяжения под углом 10°–18° на Доске Евминова.",
    },
    de: {
      title: "Ischias & Eingeklemmter Nerv: Sanfte Entlastung Zuhause",
      description:
        "Lösen Sie Ischias- und Nervenreizungen im unteren Rücken zu Hause durch ruhige 10°–18°-Schrägentlastung, sanfte Beingleitübungen und Rumpfstabilisierung.",
    },
    pl: {
      title: "Rwa Kulszowa i Ucisk Nerwu w Domu — Trakcja pod Niskim Kątem",
      description:
        "Łagodź napięcie nerwu kulszowego i ucisk w dole pleców spokojnym odciążeniem skośnym 10°–18°, ślizgami nóg i delikatną stabilizacją głęboką w domu.",
    },
    nl: {
      title: "Ischias & Beknelde Zenuw Verlichten Thuis — Lage-Hoek Tractie",
      description:
        "Verlicht druk op de heupzenuw en onderrugspanning thuis met rustige 10°–18° schuine ontlasting, been-glijoefeningen en milde rompstabilisatie.",
    },
  },
  "degenerative-disc-disease": {
    en: {
      title: "Degenerative Disc Stiffness & Daily Spine Hydration at Home",
      description:
        "Support daily degenerative disc hydration comfort and gentle spinal mobility with 10-minute low-angle Carpathian pine or Alder unloading.",
    },
    es: {
      title: "Desgaste de Discos Lumbares y Discopatía: Movilidad en Casa",
      description:
        "Apoya la hidratación y movilidad diaria ante desgaste de discos lumbares con 10 minutos de descarga inclinada suave y micromovimientos controlados.",
    },
    fr: {
      title: "Discopathie Dégénérative & Arthrose Lombaire : Mobilité Douce",
      description:
        "Entretenez la souplesse face à la discopathie et l'arthrose lombaire avec 10 minutes par jour sur la planche inclinée Evminov en bois léger.",
    },
    uk: {
      title: "Остеохондроз та Вікова Скутість Дисків: Розвантаження Вдома",
      description:
        "Щоденна профілактика остеохондрозу та протрузій: 10 хвилин м'якого похилого розвантаження хребта на карпатській сосні чи вільсі без тиску.",
    },
    ru: {
      title: "Остеохондроз и Возрастная Скованность Дисков: Разгрузка Дома",
      description:
        "Ежедневная поддержка при остеохондрозе и протрузиях: 10 минут мягкой наклонной разгрузки позвоночника на карпатской сосне или ольхе дома.",
    },
    de: {
      title: "Bandscheibenverschleiß & Osteochondrose: Sanfte Mobilität",
      description:
        "Unterstützen Sie Bandscheibendurchsaftung und Beweglichkeit bei Osteochondrose mit 10 Minuten flacher 8°–15°-Entlastung auf Karpaten-Kiefer oder Erle.",
    },
    pl: {
      title: "Dyskopatia Zwyrodnieniowa i Nawodnienie Krążków w Domu",
      description:
        "Wspieraj codzienny komfort odżywiania krążków międzykręgowych i łagodną ruchomość kręgosłupa podczas 10-minutowego odciążenia na sośnie karpackiej lub olchy.",
    },
    nl: {
      title: "Degeneratieve Discopathie & Dagelijkse Tussenwervel-Hydratatie",
      description:
        "Ondersteun dagelijks comfort voor slijtage van tussenwervelschijven en soepele mobiliteit met 10 minuten lage-hoek ontlasting op Karpaten-grenen of elzenhout.",
    },
  },
  "lower-back-pain": {
    en: {
      title: "Home Lower Back Unloading & Daily Tension Relief",
      description:
        "10-minute daily lower-back decompression routine on the patented Evminov board: eases sitting stiffness, standing fatigue, and lumbar tightness.",
    },
    es: {
      title: "Alivio Diario del Dolor Lumbar en Casa — Tabla Evminov",
      description:
        "Rutina diaria de 10 minutos para descargar la espalda baja en la tabla patentada Evminov: alivia la rigidez de oficina y fatiga lumbar.",
    },
    fr: {
      title: "Soulagement Lombaire Quotidien à Domicile — Evminov",
      description:
        "Routine quotidienne de 10 minutes sur la planche brevetée Evminov pour relâcher les raideurs lombaires dues au bureau ou à la station debout.",
    },
    uk: {
      title: "Щоденне Розвантаження Попереку Вдома — Дошка Євмінова",
      description:
        "10-хвилинна щоденна рутина на запатентованому Профілакторі Євмінова для зняття напруги в попереку після офісу чи фізичної праці.",
    },
    ru: {
      title: "Ежедневная Разгрузка Поясницы Дома — Доска Евминова",
      description:
        "10-минутная ежедневная практика на запатентованной Доске Евминова для снятия напряжения в пояснице после сидячей работы или нагрузок.",
    },
    de: {
      title: "Tägliche Lendenwirbel-Entlastung zu Hause — Evminov Board",
      description:
        "10-minütige tägliche Dekompressionsroutine auf dem patentierten Evminov Board: löst Steifheit vom Sitzen, Ermüdung vom Stehen und Lendenverspannungen.",
    },
    pl: {
      title: "Codzienne Odciążenie Dolnego Odcinka Pleców w Domu — Evminov",
      description:
        "10-minutowa codzienna rutyna dekompresji lędźwi na opatentowanej Desce Evminova: łagodzi sztywność po siedzeniu, zmęczenie staniem i napięcie lędźwiowe.",
    },
    nl: {
      title: "Dagelijkse Onderrug-Ontlasting Thuis — Evminov Board",
      description:
        "10-minuten dagelijkse decompressieroutine op het gepatenteerde Evminov Board: vermindert stijfheid door zitten, vermoeidheid door staan en onderrugspanning.",
    },
  },
  "scoliosis-posture": {
    en: {
      title: "Kids & Family Posture Symmetry Station (Ages 4–85+)",
      description:
        "The 'Spine Toothbrush' method for youth backpack slump, symmetrical alignment, and multi-generational posture habits on one adjustable board.",
    },
    es: {
      title: "Postura Infantil y Familiar — Estación Evminov (4–85+ Años)",
      description:
        "El método 'Cepillo Dental de la Columna' para postura escolar, simetría juvenil y cuidado familiar en una sola tabla ajustable en 5 segundos.",
    },
    fr: {
      title: "Posture Enfants & Famille — Station Evminov (4–85+ Ans)",
      description:
        "La méthode 'Brosse à Dents de la Colonne' pour la posture des jeunes, la symétrie dorsale et le bien-être familial sur une seule planche.",
    },
    uk: {
      title: "Постава Дітей та Сімейний Тренажер (Від 4 до 85+ Років)",
      description:
        "Методика «Зубна щітка для хребта»: профілактика сутулості від рюкзаків і гаджетів, симетрія постави та щоденна звичка для всієї родини.",
    },
    ru: {
      title: "Осанка Детей и Семейный Тренажёр (От 4 до 85+ Лет)",
      description:
        "Методика «Зубная щётка для позвоночника»: профилактика сутулости от рюкзаков и экранов, симметрия осанки и забота о спине всей семьи.",
    },
    de: {
      title: "Haltungsstation für Kinder & Familie (Alter 4–85+ Jahre)",
      description:
        "Die Methode „Zahnbürste für die Wirbelsäule“ gegen Schulrucksack-Rundrücken, für symmetrische Ausrichtung und gesunde Familien-Haltung auf einem Board.",
    },
    pl: {
      title: "Stacja Symetrii Postawy dla Dzieci i Rodziny (Wiek 4–85+ lat)",
      description:
        "Metoda „Szczoteczki do kręgosłupa” przeciw garbieniu się od plecaka, wspierająca symetryczne ustawienie i zdrowe nawyki postawy całej rodziny na jednej desce.",
    },
    nl: {
      title: "Houding & Symmetriestation voor Kinderen & Gezin (4–85+ Jaar)",
      description:
        "De 'Tandenborstel voor de wervelkolom'-methode tegen schoolrugzak-bolling, voor symmetrische uitlijning en gezonde houdingsgewoonten op één verstelbaar bord.",
    },
  },
  "cervical-neck-traction": {
    en: {
      title: "Cervical Neck Traction & Tech-Neck Relief (Glisson Loop)",
      description:
        "Gentle 8°–12° cervical unloading using the padded Glisson Loop included FREE with every Evminov board — eases laptop hunch and neck tension.",
    },
    es: {
      title: "Rectificación Cervical y Tracción Suave (Lazo de Glisson)",
      description:
        "Descarga cervical suave a 8°–12° con el Lazo de Glisson acolchado incluido GRATIS en cada tabla Evminov para rectificación cervical y tensión.",
    },
    fr: {
      title: "Traction Cervicale & Nuque avec Boucle de Glisson Gratuite",
      description:
        "Décompression cervicale douce à 8°–12° grâce à la boucle rembourrée de Glisson offerte avec chaque planche Evminov contre les tensions d'écran.",
    },
    uk: {
      title: "Шийний Остеохондроз і Витяжіння Шиї (Петля Гліссона)",
      description:
        "Делікатне розвантаження при шийному остеохондрозі під кутом 8°–12° із м'якою Петлею Гліссона, що входить БЕЗКОШТОВНО до кожної дошки.",
    },
    ru: {
      title: "Шейный Остеохондроз и Вытяжение Шеи (Петля Глиссона)",
      description:
        "Деликатная разгрузка при шейном остеохондрозе под углом 8°–12° с мягкой Петлёй Глиссона, входящей БЕСПЛАТНО в каждый комплект Доски Евминова.",
    },
    de: {
      title: "HWS-Syndrom, Nackentraktion & Handynacken (Glisson-Schlinge)",
      description:
        "Sanfte 8°–12°-HWS-Entlastung mit der gepolsterten Glisson-Schlinge — GRATIS bei jedem Evminov Board enthalten, ideal bei HWS-Spannungen.",
    },
    pl: {
      title: "Trakcja Szyjna i Ulga dla Szyi od Ekranów (Pętla Glissona)",
      description:
        "Łagodne odciążenie odcinka szyjnego pod kątem 8°–12° za pomocą miękkiej Pętli Glissona dodawanej GRATIS do każdej Deski Evminova — idealne przy napięciu karku.",
    },
    nl: {
      title: "Cervicale Nektractie & Tech-Neck Verlichting (Glisson-Lus)",
      description:
        "Milde 8°–12° nek-ontlasting met de gevoerde Glisson-lus die GRATIS bij elk Evminov Board wordt geleverd — verzacht schermnek en spanning in de nek.",
    },
  },
  "athlete-spine-recovery": {
    en: {
      title: "Athlete Spine Recovery After Deadlifts, Squats & Running",
      description:
        "Unload heavy barbell axial compression in 15 minutes on the 330 lb Wide Evminov board — deeper lumbar relaxation than pull-up bar hanging.",
    },
    es: {
      title: "Recuperación Espinal para Atletas, Powerlifters y CrossFit",
      description:
        "Descarga la compresión axial tras peso muerto y sentadillas en 15 minutos con la tabla ancha Evminov (hasta 330 lbs y 6'9\").",
    },
    fr: {
      title: "Récupération Vertébrale Athlètes, Musculation & CrossFit",
      description:
        "Décompressez votre colonne après le soulevé de terre et les squats en 15 minutes sur la planche large Evminov renforcée (jusqu'à 150 kg).",
    },
    uk: {
      title: "Відновлення Спини Атлетів після Станової Тяги та Присідань",
      description:
        "Знімайте осьове навантаження після штанги за 15 хвилин на посиленому широкому Профілакторі Євмінова (витримує до 150 кг / 330 lbs).",
    },
    ru: {
      title: "Восстановление Спины Атлетов после Становой Тяги и Приседаний",
      description:
        "Снимайте осевую компрессию после тяжёлой штанги за 15 минут на усиленной широкой Доске Евминова (нагрузка до 150 кг / 330 lbs).",
    },
    de: {
      title: "Rücken-Regeneration für Athleten nach Kreuzheben & Kniebeugen",
      description:
        "Entlasten Sie axiale Langhantel-Kompression in 15 Minuten auf dem 330-lb Wide Evminov Board — tiefere Lendenentspannung als Aushängen an der Klimmzugstange.",
    },
    pl: {
      title: "Regeneracja Kręgosłupa Sportowca po Martwym Ciągu i Przysiadach",
      description:
        "Rozładuj osiową kompresję po sztandze w 15 minut na wzmocnionej szerokiej Desce Evminova (do 150 kg / 330 lbs) — głębszy relaks lędźwi niż zwis na drążku.",
    },
    nl: {
      title: "Herstel van de Wervelkolom voor Sporters na Deadlifts & Squats",
      description:
        "Verlicht axiale compressie door halters in 15 minuten op het 330 lb Wide Evminov Board — diepere onderrug-ontspanning dan hangen aan een optrekstang.",
    },
  },
  "desk-worker-posture": {
    en: {
      title: "Desk Worker Spine Reset & Standing-Shift Back Relief",
      description:
        "Reverse 8+ hours of seated compression, tight hip flexors, and laptop slump in 10 evening minutes on a compact 2.4\" folding pine board.",
    },
    es: {
      title: "Alivio de Espalda para Trabajo de Oficina y Turnos de Pie",
      description:
        "Revierte 8+ horas sentado, flexores tensos y mala postura en solo 10 minutos diarios en una tabla compacta plegable de 2.4 pulgadas.",
    },
    fr: {
      title: "Posture Télétravail & Soulagement Dos Debout (10 Min)",
      description:
        "Inversez 8 heures de position assise et les épaules voûtées en 10 minutes le soir sur une planche pliable ultra-fine (6 cm au mur).",
    },
    uk: {
      title: "Розвантаження Спини для Офісних Працівників і IT",
      description:
        "Компенсуйте 8+ годин сидіння за ноутбуком за 10 хвилин ввечері на компактному Профілакторі Євмінова, що складається до 6 см біля стіни.",
    },
    ru: {
      title: "Разгрузка Спины для Офисных Работников, IT и Работы Стоя",
      description:
        "Компенсируйте 8+ часов за компьютером за 10 минут вечером на компактной Доске Евминова, складывающейся до 6 см у стены.",
    },
    de: {
      title: "Rücken-Reset für Büroarbeit & Stehberufe (10-Minuten-Routine)",
      description:
        "Gleichen Sie 8+ Stunden Sitzen, verkürzte Hüftbeuger und Laptop-Haltung in 10 Minuten abends aus — auf einem flachen 6-cm-Kiefernholzboard.",
    },
    pl: {
      title: "Reset Kręgosłupa dla Pracowników Biurowych i Stojących (10 Min)",
      description:
        "Zniweluj ponad 8 godzin siedzenia, napięte zginacze bioder i garbienie się przy laptopie w 10 wieczornych minut na składanej do 6 cm sosnowej desce.",
    },
    nl: {
      title: "Rug-Reset voor Kantoorwerk & Staand Werk (10-Minuten Routine)",
      description:
        "Herstel 8+ uur zitten, strakke heupbuigers en laptop-houding in 10 minuten 's avonds op een compact 6 cm inklapbaar grenen bord.",
    },
  },
  "cdl-truck-drivers-spine-decompression": {
    en: {
      title: "CDL Truck Driver Spine Decompression & Back Relief",
      description:
        "Reverse 11 hours of whole-body cab vibration and L4–S1 seated load. The 3-Piece Evminov Board packs under 120 cm in two bags for truck or home recovery.",
    },
    es: {
      title: "Descompresión Espinal para Conductores CDL y Transporte",
      description:
        "Alivia 11 horas de vibración vial en cabina. El modelo Evminov de 3 piezas empaca bajo 120 cm en dos bolsas para descomprimir L4–S1 en casa o en ruta.",
    },
    fr: {
      title: "Décompression Dos pour Chauffeurs Lourds (CDL / Classe 1)",
      description:
        "Effacez 11h de vibrations autoroutières : notre planche 3 pièces démontable passe sous 120 cm dans 2 housses pour soulager L4–S1 tête en haut.",
    },
    uk: {
      title: "Профілактор Євмінова для Далекобійників (CDL): Розбірна 3-х Частин",
      description:
        "Знімайте навантаження після 11 годин за кермом: модель з 3-х частин у двох сумках має довжину до 120 см і розвантажує поперек L4–S1 за 12 хвилин.",
    },
    ru: {
      title: "Доска Евминова для Дальнобойщиков (CDL): Компактная 3-х Частей",
      description:
        "Снимайте напряжение после 11 часов за рулём: разборная модель из 3 частей в двух чехлах длиной до 120 см мягко разгружает поясницу за 12 минут.",
    },
    de: {
      title: "Wirbelsäulen-Entlastung für Lkw-Fahrer (CDL) | Evminov",
      description:
        "Lösen Sie 11 Stunden Fahrbahnvibration und L4–S1 Sitzdruck: Das 3-teilige Evminov Board misst unter 120 cm im 2-Taschen-Set für Tour oder Zuhause.",
    },
    pl: {
      title: "Odciążenie Kręgosłupa dla Kierowców Ciężarówek (CDL) | Evminov",
      description:
        "Odwróć 11 godzin drgań w kabinie i siedzącego nacisku na L4–S1. 3-częściowa Deska Evminova mieści się poniżej 120 cm w dwóch pokrowcach — do domu i w trasę.",
    },
    nl: {
      title: "Wervelkolom-Ontlasting voor Vrachtwagenchauffeurs (CDL) | Evminov",
      description:
        "Keer 11 uur cabine-trillingen en zittende L4–S1 druk om. Het 3-delige Evminov Board past onder 120 cm in twee draagtassen voor onderweg of thuis.",
    },
  },
  "software-engineers-it-neck-back-protocol": {
    en: {
      title: "Software Engineer & IT Neck, Posture & Back Protocol",
      description:
        "Undo 9+ hours of multi-monitor coding strain in 8 minutes between meetings with the included Glisson Loop and drill-free 4-Piece Ladder Stand option.",
    },
    es: {
      title: "Protocolo de Cuello y Espalda para Programadores y IT",
      description:
        "Compensa 9+ horas frente a monitores en 8 minutos con el Lazo de Glisson incluido y opción de soporte de escalera sin taladrar paredes.",
    },
    fr: {
      title: "Posture Développeur IT & Nuque : Protocole 8 Minutes",
      description:
        "Libérez la nuque C5–C7 et le bas du dos après 9h de code en 8 minutes grâce à la Boucle de Glisson incluse et l'option support sans perçage.",
    },
    uk: {
      title: "Спина та Шия для ІТ-Спеціалістів і Розробників (8 Хвилин)",
      description:
        "Знімайте втому від 9 годин перед моніторами за 8 хвилин із петлею Гліссона та розбірною стійкою-драбинкою без свердління стін.",
    },
    ru: {
      title: "Спина и Шея для ИТ-Специалистов и Программистов (8 Минут)",
      description:
        "Снимайте напряжение после 9 часов за мониторами за 8 минут с петлёй Глиссона и разборной стойкой-лесенкой без сверления стен.",
    },
    de: {
      title: "Nacken- & Rücken-Reset für Software-Ingenieure & IT",
      description:
        "Gleichen Sie 9+ Stunden Bildschirmarbeit in 8 Minuten mit Glisson-Schlaufe und dem bohrungsfreien 4-teiligen Leiterständer aus.",
    },
    pl: {
      title: "Protokół Karku, Postawy i Pleców dla Programistów i IT (8 Min)",
      description:
        "Zredukuj ponad 9 godzin pracy przy wielu monitorach w 8 minut między spotkaniami dzięki dołączonej Pętli Glissona i bezinwazyjnemu 4-częściowemu stojakowi.",
    },
    nl: {
      title: "Nek-, Houding- & Rugprotocol voor Software Engineers & IT",
      description:
        "Herstel 9+ uur werk achter meerdere schermen in 8 minuten tussen meetings met de inbegrepen Glisson-lus en boorvrije 4-delige standaard.",
    },
  },
  "dentists-surgeons-loupe-neck-posture": {
    en: {
      title: "Dentist & Surgeon Loupe Neck & Upper-Back Relief",
      description:
        "Protect career longevity from 30°–45° optical loupe flexion and chairside rotation with calibrated 8°–14° Glisson cervical and thoracic unwinding.",
    },
    es: {
      title: "Alivio de Cuello con Lupas para Dentistas y Cirujanos",
      description:
        "Contrarresta horas de flexión bajo lupas ópticas y rotación unilateral con 10 minutos nocturnos de descarga cervical suave a 8°–14°.",
    },
    fr: {
      title: "Soulagement Nuque & Dos pour Dentistes et Chirurgiens",
      description:
        "Compensez la flexion prolongée sous loupes optiques avec 10 minutes le soir sur bois symétrique et décharge cervicale douce à 8°–14°.",
    },
    uk: {
      title: "Розвантаження Шиї для Стоматологів і Хірургів (Бінокуляри)",
      description:
        "Захистіть професійне довголіття при нахилі в бінокулярах 30°–45° за допомогою вечірнього витяжіння з петлею Гліссона під кутом 8°–14°.",
    },
    ru: {
      title: "Разгрузка Шеи для Стоматологов и Хирургов (Бинокуляры)",
      description:
        "Защитите здоровье позвоночника при работе в оптических лупах с помощью деликатной вечерней разгрузки петлёй Глиссона под углом 8°–14°.",
    },
    de: {
      title: "Nacken- & Rücken-Ausgleich für Zahnärzte & Chirurgen",
      description:
        "Gleichen Sie stundenlange Lupenbrillen-Beugung mit 10 Minuten abends auf ebenem Karpatenholz und sanfter 8°–14° Glisson-Entlastung aus.",
    },
    pl: {
      title: "Ulga dla Szyi i Górnych Pleców Stomatologów i Chirurgów (Lupy)",
      description:
        "Chroń kręgosłup przed zgięciem 30°–45° w lupach zabiegowych i rotacją przy fotelu dzięki wieczornemu odciążeniu szyi i klatki piersiowej pod kątem 8°–14°.",
    },
    nl: {
      title: "Nek- & Bovenrugverlichting voor Tandartsen & Chirurgen (Loepen)",
      description:
        "Compenseer langdurige 30°–45° buiging onder loepbrillen en stoelrotatie met gekalibreerde 8°–14° Glisson nek- en bovenrugontlasting.",
    },
  },
  "veterans-first-responders-tactical-spine": {
    en: {
      title: "Veterans, Firefighters & Tactical Spine Recovery (330 lbs)",
      description:
        "Reinforced Wide 30 cm Evminov Board (330 lbs) for tactical operators, police, firefighters, and veterans recovering from plate carriers—zero ankle clamp pain.",
    },
    es: {
      title: "Recuperación Espinal para Veteranos, Bomberos y Policía",
      description:
        "Modelo Reforzado 30 cm (hasta 330 lbs) diseñado para veteranos, bomberos y policías que cargan equipo pesado, sin presión en tobillos ni cabeza.",
    },
    fr: {
      title: "Récupération Dos Vétérans, Pompiers & Police (330 lbs)",
      description:
        "Planche Large Renforcée 30 cm (jusqu'à 330 lbs) adaptée aux secouristes, pompiers et vétérans pour décompresser tête en haut sans pince aux chevilles.",
    },
    uk: {
      title: "Відновлення Хребта для Ветеранів, Пожежників і Поліції (150 кг)",
      description:
        "Посилений Профілактор Євмінова 30 см (до 150 кг) для військових ветеранів і рятувальників після навантажень — без болю в щиколотках чи колінах.",
    },
    ru: {
      title: "Восстановление Спины для Ветеранов, Пожарных и Полиции (150 кг)",
      description:
        "Усиленная широкая Доска Евминова 30 см (до 150 кг) для ветеранов и спасателей после тяжёлого снаряжения — без зажима лодыжек и давления в голове.",
    },
    de: {
      title: "Rücken-Regeneration für Veteranen, Feuerwehr & Polizei (150 kg)",
      description:
        "Verstärktes 30 cm Wide Evminov Board (bis 150 kg) für Einsatzkräfte & Veteranen nach schwerer Schutzausrüstung — komplett ohne Fußklemmen.",
    },
    pl: {
      title: "Regeneracja Kręgosłupa dla Weteranów, Strażaków i Służb (150 kg)",
      description:
        "Wzmocniona szeroka Deska Evminova 30 cm (do 150 kg / 330 lbs) dla służb mundurowych, strażaków i weteranów po ciężkim oporządzeniu — bez ucisku kostek.",
    },
    nl: {
      title: "Rug-Herstel voor Veteranen, Brandweer & Hulpdiensten (150 kg)",
      description:
        "Versterkt Wide 30 cm Evminov Board (150 kg / 330 lbs) voor tactische eenheden, politie, brandweer en veteranen na zware uitrusting — zonder enkelklemmen.",
    },
  },
};

const GUIDE_META: Record<string, Record<Locale, LocalizedMeta>> = {
  "inversion-table-dangers-and-safe-alternatives": {
    en: {
      title: "Inversion Table Risks & Safer Low-Angle Alternatives",
      description:
        "Why hanging at 90° spikes head and eye pressure, stresses ankles, and lacks core training — plus how 8°–35° Evminov unloading works safely.",
    },
    es: {
      title: "Riesgos de las Mesas de Inversión y Alternativas Seguras",
      description:
        "Por qué colgarse a 90° eleva la presión ocular y tensa los tobillos, y cómo la descompresión inclinada a 8°–35° ofrece una alternativa segura.",
    },
    fr: {
      title: "Risques des Tables d'Inversion & Alternatives Sûres",
      description:
        "Pourquoi la suspension à 90° augmente la pression oculaire et sollicite les chevilles, et comment l'inclinaison douce Evminov protège le dos.",
    },
    uk: {
      title: "Ризики Інверсійних Столів і Безпечна Альтернатива",
      description:
        "Чому висіння під 90° підвищує тиск у голові й очах та перевантажує щиколотки, і як працює безпечне похиле витяжіння 8°–35°.",
    },
    ru: {
      title: "Риски Инверсионных Столов и Безопасная Альтернатива",
      description:
        "Почему вис под 90° повышает давление в голове и глазах, нагружает голеностоп, и как безопасно работает наклонное вытяжение 8°–35°.",
    },
    de: {
      title: "Risiken von Inversionsbänken & sicherere Flachwinkel-Alternativen",
      description:
        "Warum 90°-Kopfüberhängen Kopf- und Augendruck erhöht, Knöchel belastet und kein Rumpftraining bietet — und wie 8°–35°-Entlastung sicher funktioniert.",
    },
    pl: {
      title: "Zagrożenia Stołów Inwersyjnych i Bezpieczne Alternatywy Skośne",
      description:
        "Dlaczego wiszenie głową w dół pod kątem 90° podnosi ciśnienie w głowie i oczach, obciąża kostki i nie wzmacnia mięśni głębokich — oraz jak działa odciążenie 8°–35°.",
    },
    nl: {
      title: "Risico's van Inversietafels & Veiligere Lage-Hoek Alternatieven",
      description:
        "Waarom 90° ondersteboven hangen hoofd- en oogdruk verhoogt, enkels belast en geen rompspieren traint — plus hoe 8°–35° Evminov-ontlasting veilig werkt.",
    },
  },
  "how-to-decompress-herniated-disc-l4-l5-at-home": {
    en: {
      title: "How to Unload Herniated Discs (L4–L5 & L5–S1) Safely at Home",
      description:
        "Step-by-step low-angle biomechanics guide: choosing 10°–18° starting inclines, calm breathing, and 3-phase home progression.",
    },
    es: {
      title: "Ejercicios para Hernia Discal L4–L5 y L5–S1 en Casa (Tabla)",
      description:
        "Guía segura paso a paso de ejercicios y descompresión inclinada para hernia discal L4–L5 y L5–S1 a 10°–18°: movimientos permitidos y progresión en 3 fases.",
    },
    fr: {
      title: "Comment Décompresser une Hernie Discale L4–L5 & L5–S1 Chez Soi",
      description:
        "Guide pratique étape par étape : choisir l'inclinaison 10°–18°, respiration calme et progression en 3 phases sur planche Evminov.",
    },
    uk: {
      title: "Грижа та Протрузія L4–L5 і L5–S1: Як Розвантажити Поперек Вдома",
      description:
        "Покроковий біомеханічний гайд: вибір стартового кута 10°–18°, вправи при протрузіях і грижі та 3-етапна домашня прогресія на Профілакторі.",
    },
    ru: {
      title: "Грыжа и Протрузия L4–L5, L5–S1: Как Разгрузить Поясницу Дома",
      description:
        "Пошаговый биомеханический гайд: выбор стартового угла 10°–18°, упражнения при протрузиях и грыже и 3-этапная программа на Доске Евминова.",
    },
    de: {
      title: "Bandscheibenvorfall L4–L5 & L5–S1 sicher zu Hause entlasten",
      description:
        "Biomechanischer Leitfaden für flache Winkel bei Bandscheibenvorfall: Startneigung 10°–18° wählen, ruhige Atmung und 3-Phasen-Heimprogression.",
    },
    pl: {
      title: "Jak Bezpiecznie Odciążyć Przepuklinę Dysku L4–L5 i L5–S1 w Domu",
      description:
        "Przewodnik biomechaniczny krok po kroku: dobór kąta startowego 10°–18°, spokojny oddech przeponowy i 3-etapowa progresja ćwiczeń na Desce Evminova.",
    },
    nl: {
      title: "Lumbale Hernia (L4–L5 & L5–S1) Veilig Thuis Ontlasten: Gids",
      description:
        "Stapsgewijze biomechanische gids: juiste starthoek 10°–18° kiezen, rustige ademhaling en veilige thuisprogressie in 3 fasen op het Evminov Board.",
    },
  },
  "the-lifters-guide-to-spinal-decompression": {
    en: {
      title: "The Lifter's Guide to Post-Deadlift Spine Decompression",
      description:
        "How strength athletes and CrossFitters unload axial barbell fatigue in 15 minutes without grip fatigue or aggressive inversion.",
    },
    es: {
      title: "Guía para Atletas: Descompresión Espinal Post-Entreno",
      description:
        "Cómo powerlifters y atletas de CrossFit descargan la fatiga axial tras peso muerto y sentadillas en 15 minutos con la tabla Evminov.",
    },
    fr: {
      title: "Guide Athlète : Décompression Vertébrale Post-Séance",
      description:
        "Comment les pratiquants de force et de CrossFit soulagent la compression axiale après les barres lourdes en 15 minutes à domicile.",
    },
    uk: {
      title: "Гайд Атлета: Декомпресія Хребта після Станової Тяги",
      description:
        "Як пауерліфтери та кросфітери знімають осьову втому після важких тренувань за 15 хвилин на широкій Дошці Євмінова.",
    },
    ru: {
      title: "Гайд Атлета: Декомпрессия Спины после Становой Тяги",
      description:
        "Как пауэрлифтеры и кроссфитеры снимают осевую усталость после тяжёлых тренировок за 15 минут на широкой Доске Евминова.",
    },
    de: {
      title: "Kraftsport-Ratgeber: Wirbelsäulen-Dekompression nach Kreuzheben",
      description:
        "Wie Kraftsportler und CrossFitter axiale Langhantel-Ermüdung in 15 Minuten abbauen — ohne Griffkraftverlust oder aggressive Inversion.",
    },
    pl: {
      title: "Poradnik Siłacza: Dekompresja Kręgosłupa po Martwym Ciągu",
      description:
        "Jak trójboiści i zawodnicy CrossFit rozładowują osiowe zmęczenie po ciężkich bojach ze sztangą w 15 minut bez zmęczenia chwytu i agresywnej inwersji.",
    },
    nl: {
      title: "Krachtsportersgids: Wervelkolomdecompressie na Deadlifts",
      description:
        "Hoe krachtsporters en CrossFitters axiale haltervermoeidheid in 15 minuten verlichten zonder gripvermoeidheid of agressieve inversie.",
    },
  },
  "sciatica-relief-exercises-home-equipment": {
    en: {
      title: "Gentle Sciatica Mobility Exercises on an Inclined Board",
      description:
        "Discover low-amplitude heel slides, supine elongation, and side-roll exits designed to keep lower-back muscles calm and relaxed.",
    },
    es: {
      title: "Ejercicios para la Ciática en Casa (Incluidos Adultos Mayores)",
      description:
        "Ejercicios suaves para el dolor de nervio ciático en casa sin colgarse boca abajo: deslizamientos de talón y descarga segura en tabla inclinada Evminov.",
    },
    fr: {
      title: "Exercices Nerf Sciatique Coincé & Étirements Doux sur Planche",
      description:
        "Étirements doux pour nerf sciatique coincé sur planche inclinée Evminov : glissés de talon, soulagement bas du dos et sortie latérale sécurisée.",
    },
    uk: {
      title: "Вправи при Защемленні Сідничного Нерва та Ішіасі Вдома",
      description:
        "Плавні ковзання п'ятами, похиле витяжіння при ішіасі й защемленні сідничного нерва та правильний вихід через бік на Профілакторі Євмінова.",
    },
    ru: {
      title: "Упражнения при Защемлении Седалищного Нерва и Ишиасе Дома",
      description:
        "Плавные скольжения пятками, мягкое наклонное вытяжение при ишиасе и защемлении седалищного нерва и безопасный выход через бок.",
    },
    de: {
      title: "Sanfte Ischias-Übungen Zuhause auf dem Schrägbrett",
      description:
        "Entdecken Sie sanfte Fersengleiter, entspannte Streckung in Rückenlage und sicheres seitliches Absteigen für eine ruhige Lendenmuskulatur.",
    },
    pl: {
      title: "Łagodne Ćwiczenia na Rwę Kulszową na Skośnej Desce w Domu",
      description:
        "Poznaj delikatne ślizgi pięt, wydłużanie kręgosłupa w leżeniu na plecach i bezpieczne schodzenie bokiem z deski, aby wyciszyć napięcie mięśni lędźwiowych.",
    },
    nl: {
      title: "Milde Ischias-Oefeningen Thuis op een Schuine Rugplank",
      description:
        "Ontdek rustige hiel-glijbewegingen, ontspannen rugligging en veilig zijwaarts afstappen voor een kalme en ontspannen onderrugmusculatuur.",
    },
  },
  "remote-worker-spine-hygiene-posture-reset": {
    en: {
      title: "Remote Worker Spine Hygiene & 10-Minute Posture Reset",
      description:
        "Counteract 8+ hours at a laptop with evening thoracic opening, psoas release, and free Glisson Loop neck unloading.",
    },
    es: {
      title: "Higiene Espinal para Teletrabajo: Reset de 10 Minutos",
      description:
        "Contrarresta 8+ horas frente al portátil con apertura torácica, estiramiento de psoas y descarga cervical con Lazo de Glisson.",
    },
    fr: {
      title: "Hygiène du Dos en Télétravail : Reset Posture 10 Minutes",
      description:
        "Compensez 8 heures sur ordinateur grâce à l'ouverture thoracique, au relâchement du psoas et à la sangle cervicale de Glisson.",
    },
    uk: {
      title: "Гігієна Хребта на Дистанційці: Перезавантаження за 10 Хв",
      description:
        "Нейтралізуйте 8+ годин за ноутбуком за допомогою розкриття грудного відділу, зняття спазму клубово-поперекового м'яза і петлі Гліссона.",
    },
    ru: {
      title: "Гигиена Спины на Удалёнке: Перезагрузка за 10 Минут",
      description:
        "Компенсируйте 8+ часов за ноутбуком раскрытием грудного отдела, расслаблением поясницы и мягкой разгрузкой шеи петлёй Глиссона.",
    },
    de: {
      title: "Wirbelsäulen-Hygiene im Homeoffice: 10-Minuten-Haltungs-Reset",
      description:
        "Gleichen Sie 8+ Stunden am Laptop abends aus — mit Brustwirbel-Öffnung, Psoas-Entspannung und kostenloser Glisson-Schlinge für den Nacken.",
    },
    pl: {
      title: "Higiena Kręgosłupa w Pracy Zdalnej: 10-Minutowy Reset Postawy",
      description:
        "Zneutralizuj ponad 8 godzin przy laptopie dzięki wieczornemu otwarciu klatki piersiowej, rozluźnieniu mięśnia lędźwiowego i bezpłatnej Pętli Glissona na kark.",
    },
    nl: {
      title: "Wervelkolomhygiëne voor Thuiswerkers: 10-Minuten Houdingsreset",
      description:
        "Compenseer 8+ uur achter een laptop met 's avonds borstkas-opening, psoas-ontspanning en gratis Glisson-lus nek-ontlasting.",
    },
  },
  "toothbrush-for-the-spine-daily-disc-hygiene": {
    en: {
      title: "A 'Toothbrush for Your Spine': Daily 10-Minute Hygiene",
      description:
        "Why daily low-angle unloading for your 32–34 vertebrae costs under 3 cents a day per family member and protects long-term mobility.",
    },
    es: {
      title: "Un 'Cepillo Dental para la Columna': Higiene en 10 Minutos",
      description:
        "Por qué dedicar 10 minutos diarios a tus 32–34 vértebras cuesta menos de 3 centavos al día por persona y cuida a toda la familia.",
    },
    fr: {
      title: "La 'Brosse à Dents de la Colonne' : Hygiène en 10 Minutes",
      description:
        "Pourquoi 10 minutes quotidiennes pour vos 32–34 vertèbres coûtent moins de 3 centimes par jour et par membre de la famille.",
    },
    uk: {
      title: "«Зубна Щітка для Хребта»: Щоденна Гігієна за 10 Хвилин",
      description:
        "Чому 10 хвилин щоденного догляду за 32–34 хребцями коштують менше 3 центів на день для члена родини і зберігають гнучкість спини.",
    },
    ru: {
      title: "«Зубная Щётка для Позвоночника»: Гигиена за 10 Минут",
      description:
        "Почему 10 минут ежедневной заботы о 32–34 позвонках обходятся меньше 3 центов в день на члена семьи и берегут спину годами.",
    },
    de: {
      title: "„Zahnbürste für die Wirbelsäule“: Tägliche 10-Minuten-Hygiene",
      description:
        "Warum tägliche Flachwinkel-Entlastung für Ihre 32–34 Wirbel unter 3 Cent pro Tag und Familienmitglied kostet und langfristige Beweglichkeit schützt.",
    },
    pl: {
      title: "„Szczoteczka do Kręgosłupa”: Codzienna Higiena Dysków w 10 Minut",
      description:
        "Dlaczego codzienne odciążenie pod niskim kątem dla 32–34 kręgów kosztuje mniej niż 3 centy dziennie na członka rodziny i chroni sprawność na lata.",
    },
    nl: {
      title: "Een 'Tandenborstel voor de Wervelkolom': Dagelijks 10 Minuten",
      description:
        "Waarom dagelijkse lage-hoek ontlasting voor uw 32–34 wervels minder dan 3 cent per dag per gezinslid kost en langdurige mobiliteit beschermt.",
    },
  },
  "spine-decompression-at-home-complete-clinical-guide": {
    en: {
      title: "Complete Guide to Safe At-Home Spine Decompression",
      description:
        "Everything to know before buying home traction gear: angle physics, Carpathian pine vs. alder wood, 16\" US stud mounting, and HSA/FSA.",
    },
    es: {
      title: "Guía Completa de Descompresión Espinal Segura en Casa",
      description:
        "Todo lo que debes saber antes de comprar equipo de tracción: física de ángulos, pino vs. aliso, montaje en vigas 16\" y recibo HSA/FSA.",
    },
    fr: {
      title: "Guide Complet de la Décompression Vertébrale à Domicile",
      description:
        "Tout savoir avant d'acheter une planche de traction : angles, pin vs. aulne, fixation murale 16 pouces et garantie 1 an.",
    },
    uk: {
      title: "Повний Гайд з Домашньої Декомпресії Хребта",
      description:
        "Усе перед покупкою дошки для спини: фізика кутів, карпатська сосна проти вільхи, монтаж на американські стійки 16\" і HSA/FSA.",
    },
    ru: {
      title: "Полный Гайд по Безопасной Домашней Декомпрессии Спины",
      description:
        "Всё перед покупкой тренажёра: физика углов, карпатская сосна против ольхи, монтаж на стойки 16 дюймов в США и чек HSA/FSA.",
    },
    de: {
      title: "Komplett-Ratgeber für sichere Heim-Wirbelsäulendekompression",
      description:
        "Alles vor dem Kauf eines Traktionsgeräts: Winkelphysik, Karpaten-Kiefer vs. Erlenholz, 16\"-US-Ständermontage und HSA/FSA-Erstattung.",
    },
    pl: {
      title: "Kompletny Przewodnik Bezpiecznej Dekompresji Kręgosłupa w Domu",
      description:
        "Wszystko, co warto wiedzieć przed zakupem sprzętu trakcyjnego: fizyka kątów, sosna karpacka kontra olcha, montaż na ścianie (rozstaw 16\") i rachunek HSA/FSA.",
    },
    nl: {
      title: "Complete Gids voor Veilige Thuis-Wervelkolomdecompressie",
      description:
        "Alles wat u moet weten vóór aankoop: hoekfysica, Karpaten-grenen vs. elzenhout, 16\"-wandmontage en HSA/FSA-vergoeding.",
    },
  },
  "pediatric-scoliosis-prevention-kids-posture-spine": {
    en: {
      title: "Kids & Teens Posture Habits: Backpack & Screen Care",
      description:
        "How supervised 6°–12° 'Lying-Down Dancing' sessions help school-age kids build symmetrical posture habits away from heavy backpacks and tablets.",
    },
    es: {
      title: "Postura para Niños y Adolescentes: Mochilas y Pantallas",
      description:
        "Cómo las sesiones supervisadas de 6°–12° con música ayudan a niños y jóvenes a construir hábitos de postura simétrica y saludable.",
    },
    fr: {
      title: "Posture Enfants & Ados : Cartables Lourds et Écrans",
      description:
        "Comment 6 à 8 minutes supervisées à 6°–12° en musique aident les jeunes à développer une posture symétrique au quotidien.",
    },
    uk: {
      title: "Постава Дітей і Підлітків: Захист від Рюкзаків та Екранів",
      description:
        "Як веселі 6-хвилинні заняття під музику під кутом 6°–12° формують у дітей звичку тримати рівну спину без нудних нотацій.",
    },
    ru: {
      title: "Осанка Детей и Подростков: Рюкзаки и Гаджеты",
      description:
        "Как весёлые 6-минутные занятия под музыку под углом 6°–12° формируют у детей привычку к симметричной осанке.",
    },
    de: {
      title: "Haltungsgewohnheiten für Kinder & Jugendliche: Rucksack & Bildschirm",
      description:
        "Wie betreute 6°–12°-Einheiten mit Musik Schulkindern helfen, symmetrische Haltungsgewohnheiten abseits schwerer Rucksäcke und Tablets aufzubauen.",
    },
    pl: {
      title: "Nawyki Postawy u Dzieci i Młodzieży: Plecak Szkolny i Ekrany",
      description:
        "Jak nadzorowane 6°–12° sesje „tańca na leżąco” przy muzyce pomagają dzieciom w wieku szkolnym budować symetryczną postawę z dala od ciężkich plecaków i tabletów.",
    },
    nl: {
      title: "Houdingsgewoonten voor Kinderen & Tieners: Rugzak & Schermen",
      description:
        "Hoe begeleide 6°–12° sessies met muziek schoolkinderen helpen symmetrische houdingsgewoonten op te bouwen naast zware rugzakken en tablets.",
    },
  },
  "hsa-fsa-spinal-decompression-lmn-guide": {
    en: {
      title: IS_CANADA
        ? "Canada Extended Health & CRA Guide for Evminov Board (2026)"
        : "HSA & FSA Reimbursement Guide for Evminov Board (LMN 2026)",
      description: IS_CANADA
        ? "Submit itemized Evminov wellness receipts ($620–$835 CAD) to Sun Life, Manulife, Canada Life, or CRA Line 33099 with a healthcare practitioner's written order."
        : "Save ~25%–35% pre-tax with US HSA/FSA funds (Dec 31 FSA deadline) using a doctor's Letter of Medical Necessity (LMN) and itemized Evminov wellness receipt.",
    },
    es: {
      title: "Guía HSA, FSA y Beneficios de Salud para Tabla Evminov (LMN)",
      description:
        "Ahorra ~25%–35% antes de impuestos con HSA/FSA en EE. UU. o beneficios extendidos en Canadá con Carta de Necesidad Médica (LMN) y factura detallada.",
    },
    fr: {
      title: "Guide HSA, FSA et Assurances Canadiennes pour Planche Evminov",
      description:
        "Économisez ~25 %–35 % via HSA/FSA aux USA ou assurances collectives / crédit d'impôt ARC au Canada avec ordonnance et reçu détaillé Evminov.",
    },
    uk: {
      title: "Як Оплатити Профілактор Євмінова через HSA/FSA (США) та Страховку в Канаді",
      description:
        "Економте ~25–35% за рахунок HSA/FSA (до 31 грудня!) у США або Extended Health / CRA у Канаді з листом LMN і деталізованим інвойсом Evminov.",
    },
    ru: {
      title: "Как Оплатить Доску Евминова через HSA/FSA (США) и Страховку в Канаде",
      description:
        "Экономьте ~25–35% с помощью HSA/FSA (до 31 декабря!) в США или Extended Health / CRA в Канаде с письмом LMN и детализированным инвойсом Evminov.",
    },
    de: {
      title: "HSA, FSA & Kanadische Gesundheitsleistungen für Evminov Board (LMN)",
      description:
        "Sparen Sie ca. 25 %–35 % vor Steuern mit US-HSA/FSA (Frist 31. Dezember) oder kanadischen Extended Health Benefits samt LMN-Checkliste.",
    },
    pl: {
      title: "Przewodnik HSA, FSA i Świadczeń w Kanadzie dla Deski Evminova (LMN)",
      description:
        "Zaoszczędź ok. 25%–35% przed opodatkowaniem dzięki funduszom HSA/FSA w USA (termin FSA 31 grudnia) lub kanadyjskim ubezpieczeniom Extended Health z zaświadczeniem LMN.",
    },
    nl: {
      title: "HSA, FSA & Canadese Zorgvergoeding Gids voor Evminov Board (LMN)",
      description:
        "Bespaar ca. 25%–35% vóór belasting via Amerikaanse HSA/FSA (deadline 31 dec.) of Canadese Extended Health-polissen met een Letter of Medical Necessity (LMN).",
    },
  },
  "buy-evminov-board-usa-canada-shipping-guide": {
    en: {
      title: "Buy Original Evminov Board in USA & Canada (3-Piece & 2-Piece)",
      description:
        "Official US & Canada buyer's guide: 3-piece (230–245 cm) & 2-piece folding panels, 26 cm vs 30 cm width, 6 accessories, ~2-week courier shipping, and 1-year warranty.",
    },
    es: {
      title: "Comprar Tabla Evminov Original en EE. UU. y Canadá (3 y 2 Piezas)",
      description:
        "Guía oficial EE. UU. y Canadá: modelos plegables de 3 piezas (230–245 cm) y 2 piezas, ancho 26 cm vs 30 cm, 6 accesorios, envío ~2 semanas y garantía 1 año.",
    },
    fr: {
      title: "Acheter une Planche Evminov Originale aux USA & Canada (3 et 2 Pièces)",
      description:
        "Guide officiel USA & Canada : modèles démontables 3 pièces (230–245 cm) et 2 pièces, largeur 26 ou 30 cm, 6 accessoires, livraison ~2 semaines et garantie 1 an.",
    },
    uk: {
      title: IS_CANADA
        ? "Дошка Євмінова Купити в Канаді — Офіційний Сайт (Ціни в CAD)"
        : "Дошка Євмінова Купити в США — Офіційний Сайт (Glendale, CA)",
      description: IS_CANADA
        ? "Оригінальний Профілактор Євмінова з доставкою по Канаді ($620–$835 CAD): 2- та 3-секційні моделі, 26 і 30 см, 6 аксесуарів, гарантія 1 рік."
        : "Оригінальний Профілактор Євмінова у США ($455–$630 USD): Express із Каліфорнії або напряму з України, 2 і 3 секції, 26/30 см, гарантія 1 рік.",
    },
    ru: {
      title: IS_CANADA
        ? "Доска Евминова Купить в Канаде — Официальный Сайт (Цены в CAD)"
        : "Доска Евминова Купить в США — Официальный Сайт (Glendale, CA)",
      description: IS_CANADA
        ? "Оригинальный Профилактор Евминова с доставкой по Канаде ($620–$835 CAD): 2- и 3-секционные модели, 26 и 30 см, 6 аксессуаров, гарантия 1 год."
        : "Оригинальная Доска Евминова в США ($455–$630 USD): Express из Калифорнии или напрямую из Украины, 2 и 3 секции, оплата HSA/FSA (с LMN).",
    },
    de: {
      title: "Original Evminov Board in den USA & Kanada kaufen (3- & 2-teilig)",
      description:
        "Offizieller Ratgeber USA & Kanada: 3-teiliges (230–245 cm) & 2-teiliges Klappboard, 26 cm vs. 30 cm Breite, 6 Zubehörteile, ~2 Wochen Versand, 1 Jahr Garantie.",
    },
    pl: {
      title: "Kup Oryginalną Deskę Evminova w USA i Kanadzie (3- i 2-Częściowa)",
      description:
        "Oficjalny poradnik USA i Kanada: modele składane 3-częściowe (230–245 cm) i 2-częściowe, szerokość 26 vs 30 cm, 6 akcesoriów, dostawa kurierem ~2 tygodnie, 1 rok gwarancji.",
    },
    nl: {
      title: "Origineel Evminov Board Kopen in VS & Canada (3- & 2-Delig)",
      description:
        "Officiële kopersgids VS & Canada: 3-delige (230–245 cm) & 2-delige inklapbare panelen, 26 cm vs. 30 cm breedte, 6 accessoires, ~2 weken verzending en 1 jaar garantie.",
    },
  },
  "glisson-loop-cervical-traction-neck-relief-guide": {
    en: {
      title: "Glisson Loop Cervical Traction Guide: Safe 8°–12° Neck Relief",
      description:
        "Safe low-angle neck unloading with the cotton-padded Glisson Loop included free with every Evminov Board — gentle tech-neck & C5–C6 comfort without jaw strain.",
    },
    es: {
      title: "Guía del Lazo de Glisson: Tracción Cervical Segura a 8°–12°",
      description:
        "Descarga cervical suave a bajo ángulo con el Lazo de Glisson incluido gratis en cada tabla Evminov — alivio del cuello de pantalla sin tensión mandibular.",
    },
    fr: {
      title: "Guide Boucle de Glisson : Traction Cervicale Douce à 8°–12°",
      description:
        "Décompression cervicale contrôlée à faible angle avec la Boucle de Glisson offerte sur chaque planche Evminov — soulagement nuque et C5–C6 en douceur.",
    },
    uk: {
      title: "Петля Гліссона для Шиї: Безпечне Витяжіння під Кутом 8°–12°",
      description:
        "Як безпечно використовувати м'яку Петлю Гліссона (у подарунок до кожної дошки Євмінова) для зняття напруги шиї, tech-neck і комфорту C5–C6.",
    },
    ru: {
      title: "Петля Глиссона для Шеи: Безопасное Вытяжение под Углом 8°–12°",
      description:
        "Как безопасно использовать мягкую Петлю Глиссона (бесплатно с каждой доской Евминова) для разгрузки шеи, tech-neck и комфорта C5–C6.",
    },
    de: {
      title: "Glisson-Schlaufe Ratgeber: Sanfte HWS-Traktion bei 8°–12°",
      description:
        "Sichere Nackenentlastung mit der gepolsterten Glisson-Schlaufe (kostenlos bei jedem Evminov Board) — sanfte Hilfe bei Handy-Nacken & C5–C6.",
    },
    pl: {
      title: "Pętla Glissona do Trakcji Szyjnej: Bezpieczna Ulga pod Kątem 8°–12°",
      description:
        "Bezpieczne odciążenie szyi pod niskim kątem z bawełnianą Pętlą Glissona dołączaną gratis do każdej Deski Evminova — łagodne wsparcie przy C5–C6 bez ucisku żuchwy.",
    },
    nl: {
      title: "Glisson-Lus Cervicale Tractie Gids: Veilige 8°–12° Nekverlichting",
      description:
        "Veilige nek-ontlasting onder lage hoek met de gevoerde katoenen Glisson-lus gratis bij elk Evminov Board — milde verlichting bij tech-neck & C5–C6 zonder kaakdruk.",
    },
  },
  "best-home-spinal-decompression-devices-2026-guide": {
    en: {
      title: "Best Home Spinal Decompression Devices (2026 Guide)",
      description:
        "Compare the 5 types of home spinal decompression equipment in 2026: inversion tables, Saunders/ComforTrac pneumatic traction, Nubax, air belts & Evminov Boards.",
    },
    es: {
      title: "Mejores Equipos de Descompresión Espinal en Casa (2026)",
      description:
        "Compara las 5 categorías de descompresión espinal en casa en 2026: inversión, Saunders/ComforTrac, Nubax, cinturones de aire y Tabla Evminov.",
    },
    fr: {
      title: "Meilleurs Appareils de Décompression Vertébrale (2026)",
      description:
        "Comparez les 5 catégories d'appareils de décompression à domicile en 2026 : tables d'inversion, Saunders/ComforTrac, Nubax et Planche Evminov.",
    },
    uk: {
      title: "Найкращі Домашні Тренажери для Декомпресії Хребта (2026)",
      description:
        "Порівняння 5 типів домашньої декомпресії у 2026 році: інверсійні столи, пневмо-тракція Saunders/ComforTrac, Nubax та Профілактор Євмінова.",
    },
    ru: {
      title: "Лучшие Домашние Тренажёры для Декомпрессии Позвоночника (2026)",
      description:
        "Сравнение 5 типов домашней декомпрессии в 2026 году: инверсионные столы, пневмо-тракция Saunders/ComforTrac, Nubax и Доска Евминова.",
    },
    de: {
      title: "Beste Wirbelsäulen-Dekompressionsgeräte für Zuhause (2026)",
      description:
        "Vergleich der 5 Heimgeräte-Kategorien 2026: Inversionsbänke, Saunders/ComforTrac Pneumatik, Nubax, Luftgurte und das schräge Evminov Board.",
    },
    pl: {
      title: "Najlepsze Domowe Urządzenia do Dekompresji Kręgosłupa (2026)",
      description:
        "Porównanie 5 kategorii domowego sprzętu do dekompresji w 2026 roku: stoły inwersyjne, trakcja pneumatyczna Saunders/ComforTrac, Nubax, pasy powietrzne i Deska Evminova.",
    },
    nl: {
      title: "Beste Thuisapparaten voor Wervelkolomdecompressie (Gids 2026)",
      description:
        "Vergelijk de 5 typen thuisapparatuur voor rugdecompressie in 2026: inversietafels, Saunders/ComforTrac pneumatische tractie, Nubax, luchtriemen & Evminov Board.",
    },
  },
  "inversion-table-alternative-high-blood-pressure-seniors": {
    en: {
      title: "Inversion Table Alternative for High Blood Pressure & Seniors",
      description:
        "Have high blood pressure, glaucoma, vertigo, or are over 55? Learn why 90° inversion tables are risky and how gentle 8°–18° head-up unloading works safely.",
    },
    es: {
      title: "Alternativa a Inversión para Hipertensión, Glaucoma y 55+",
      description:
        "¿Hipertensión, glaucoma o mayor de 55 años? Descubre por qué evitar colgar boca abajo y cómo descomprimir la columna suavemente cabeza arriba a 8°–18°.",
    },
    fr: {
      title: "Alternative à l'Inversion : Hypertension, Glaucome & Seniors 55+",
      description:
        "Hypertension, glaucome ou 55+ ans ? Découvrez pourquoi éviter l'inversion à 90° et comment décompresser le dos en douceur tête en haut à 8°–18°.",
    },
    uk: {
      title: "Декомпресія Хребта при Гіпертонії, Глаукомі та 55+ Без Інверсії",
      description:
        "Чому інверсійні столи небезпечні при тиску та глаукомі, і як м'яке розвантаження головою вгору під кутом 8°–18° береже судини, очі та суглоби.",
    },
    ru: {
      title: "Декомпрессия Позвоночника при Гипертонии, Глаукоме и 55+",
      description:
        "Почему инверсионные столы опасны при давлении и глаукоме, и как мягкая разгрузка головой вверх под углом 8°–18° бережёт сосуды и глаза.",
    },
    de: {
      title: "Inversionsbank-Alternative bei Bluthochdruck, Glaukom & 55+",
      description:
        "Bluthochdruck, Glaukom oder über 55? Warum 90°-Inversion riskant ist und wie sanfte 8°–18° Kopf-oben-Entlastung Kreislauf und Augen schont.",
    },
    pl: {
      title: "Alternatywa Stołu Inwersyjnego przy Nadciśnieniu, Jaskrze i 55+",
      description:
        "Masz nadciśnienie, jaskrę, zawroty głowy lub ponad 55 lat? Zobacz, dlaczego stoły 90° są ryzykowne i jak bezpiecznie działa odciążenie 8°–18° głową w górę.",
    },
    nl: {
      title: "Inversietafel Alternatief bij Hoge Bloeddruk, Glaucoom & 55+",
      description:
        "Hoge bloeddruk, glaucoom, duizeligheid of 55+? Lees waarom 90°-inversietafels risicovol zijn en hoe milde 8°–18° hoofd-omhoog ontlasting veilig werkt.",
    },
  },
  "spinal-stenosis-and-l5-s1-morning-decompression-guide": {
    en: {
      title: "Spinal Stenosis & L5–S1 Bulging Disc Home Guide",
      description:
        "Learn why lumbar spinal stenosis and L5–S1 bulges react poorly to forced back-arching, how to protect morning discs, and safe bent-knee unloading.",
    },
    es: {
      title: "Estenosis Espinal y L5–S1: Sueño, Mañana y Descarga Suave",
      description:
        "Por qué la estenosis lumbar empeora con arcos forzados, cómo proteger L5–S1 al despertar (regla de 30 min) y descarga segura con rodillas flexionadas.",
    },
    fr: {
      title: "Sténose Spinale & L5–S1 : Sommeil, Matin et Décharge Douce",
      description:
        "Pourquoi la sténose redoute l'hyperextension, comment protéger un disque L5–S1 le matin (règle des 30 min) et décompresser genoux fléchis à 8°–12°.",
    },
    uk: {
      title: "Стеноз Хребта та L5–S1: Сон, Ранок і Безпечна Розгрузка",
      description:
        "Чому при стенозі попереку шкідливі прогини назад, як захистити диск L5–S1 у перші 30 хв ранку та безпечно розвантажувати спину зі зігнутими колінами.",
    },
    ru: {
      title: "Стеноз Позвоночника и L5–S1: Сон, Утро и Мягкая Разгрузка",
      description:
        "Почему при стенозе поясницы вредны прогибы назад, как защитить диск L5–S1 в первые 30 мин утра и безопасно разгружать спину с согнутыми коленями.",
    },
    de: {
      title: "Spinalkanalstenose & L5–S1: Schlaf, Morgenregel & Entlastung",
      description:
        "Warum Überstreckung bei Stenose schadet, wie die 30-Minuten-Morgenregel L5–S1 schützt und wie sanfte 8°–12°-Entlastung mit gebeugten Knien klappt.",
    },
    pl: {
      title: "Stenoza Kanału Kręgowego i Wypuklina L5–S1: Poranny Poradnik",
      description:
        "Dlaczego stenoza lędźwiowa i dysk L5–S1 źle reagują na mocne wygięcia w tył, jak chronić krążki rano (reguła 30 min) i bezpiecznie odciążać ze zgiętymi kolanami.",
    },
    nl: {
      title: "Spinale Stenose & L5–S1 Uitpuilende Schijf: Ochtendgids Thuis",
      description:
        "Waarom lumbale stenose en L5–S1 slecht reageren op geforceerd achteroverbuigen, hoe u ochtend-schijven beschermt en veilig ontlast met gebogen knieën.",
    },
  },
  "piriformis-syndrome-vs-sciatica-self-test-and-relief-guide": {
    en: {
      title: "Piriformis Syndrome vs. Sciatica: Differences & Home Relief",
      description:
        "How to tell deep gluteal piriformis tension from L4–S1 disc sciatica, simple self-checks, and why gentle 10°–16° head-up unloading calms both safely.",
    },
    es: {
      title: "Síndrome Piramidal vs. Ciática Lumbar: Test y Alivio en Casa",
      description:
        "Diferencia entre tensión del músculo piriforme y ciática discal L4–S1, autoevaluaciones sencillas y descarga inclinada suave de 10°–16°.",
    },
    fr: {
      title: "Syndrome du Piriforme vs. Sciatique : Auto-Tests et Soulagement",
      description:
        "Distinguez le syndrome du piriforme d'une sciatique L4–S1 (ou sciatique jambe droite), auto-tests simples et décharge douce 10°–16° sans inversion.",
    },
    uk: {
      title: "Синдром Грушоподібного М'яза чи Ішіас: Тест і Полегшення Вдома",
      description:
        "Як відрізнити спазм грушоподібного м'яза від корінцевого ішіасу L4–S1, прості самоперевірки та м'яке розвантаження 10°–16° без інверсії.",
    },
    ru: {
      title: "Синдром Грушевидной Мышцы или Ишиас: Тест и Облегчение Дома",
      description:
        "Как отличить спазм грушевидной мышцы от дискового ишиаса L4–S1, простые самопроверки и мягкая наклонная разгрузка 10°–16°.",
    },
    de: {
      title: "Piriformis-Syndrom vs. Ischias: Selbsttest & Sanfte Hilfe (2026)",
      description:
        "Unterschied zwischen Piriformis-Verspannung und L4–S1-Bandscheiben-Ischias, einfache Selbsttests und sanfte 10°–16° Schrägentlastung.",
    },
    pl: {
      title: "Zespół Mięśnia Gruszkowatego vs. Rwa Kulszowa: Test i Ulga (2026)",
      description:
        "Jak odróżnić napięcie mięśnia gruszkowatego w pośladku od rwy dyskowej L4–S1, proste autotesty i dlaczego łagodne odciążenie 10°–16° głową w górę koi oba stany.",
    },
    nl: {
      title: "Piriformissyndroom vs. Ischias: Verschillen & Verlichting Thuis",
      description:
        "Zo onderscheidt u diepe bilspierspanning (piriformis) van L4–S1 hernia-ischias, eenvoudige zelftests en waarom milde 10°–16° hoofd-omhoog ontlasting beide kalmeert.",
    },
  },
  "sciatic-nerve-flossing-and-sleeping-positions-guide": {
    en: {
      title: "Sciatic Nerve Flossing & Sleeping Positions Guide (2026)",
      description:
        "How gentle sciatic nerve glides, evening 10°–15° inclined unloading, and pillow-supported sleep postures reduce morning lower-back stiffness.",
    },
    es: {
      title: "Deslizamiento del Nervio Ciático y Posturas para Dormir (2026)",
      description:
        "Combina movilización suave del nervio ciático, descarga nocturna a 10°–15° y posturas con almohada para despertar sin rigidez lumbar.",
    },
    fr: {
      title: "Sciatique : Positions à Éviter, Glissement du Nerf et Sommeil",
      description:
        "Positions à éviter en cas de sciatique, glissement doux du nerf sciatique, décharge du soir 10°–15° sur planche Evminov et postures de sommeil.",
    },
    uk: {
      title: "Нейрофлосінг Сідничного Нерва та Найкращі Пози для Сну (2026)",
      description:
        "Як м'яке ковзання сідничного нерва, вечірнє розвантаження 10°–15° і правильні подушки для сну зменшують ранкову скутість попереку.",
    },
    ru: {
      title: "Нейрофлоссинг Седалищного Нерва и Лучшие Позы для Сна (2026)",
      description:
        "Как мягкое скольжение седалищного нерва, вечерняя разгрузка 10°–15° и правильные подушки для сна снижают утреннюю скованность.",
    },
    de: {
      title: "Ischias-Nervenmobilisation (Flossing) & Beste Schlafpositionen",
      description:
        "Wie sanftes Nerven-Gleiten, 10°–15° Abend-Entlastung am Evminov Board und richtige Kissenlagerung morgendliche Rückenschmerzen lindern.",
    },
    pl: {
      title: "Neuromobilizacja Nerwu Kulszowego (Flossing) i Pozycje do Snu",
      description:
        "Jak łagodne ślizgi nerwu kulszowego, wieczorne odciążenie 10°–15° na desce i podparcie poduszką w trakcie snu zmniejszają poranną sztywność dolnych pleców.",
    },
    nl: {
      title: "Ischias Zenuw-Flossing & Beste Slaapposities Gids (2026)",
      description:
        "Hoe milde heupzenuw-glijbewegingen, avondlijke 10°–15° schuine ontlasting en kussen-ondersteunde slaaphoudingen ochtendstijfheid verminderen.",
    },
  },
  "spondylolisthesis-and-facet-joint-safe-decompression-guide": {
    en: {
      title: "Spondylolisthesis & Facet Pain: Safe Spine Conditioning",
      description:
        "Why forced back-arching aggravates facet joints and Grade 1 spondylolisthesis, and how bent-knee neutral 8°–14° unloading protects posterior joints.",
    },
    es: {
      title: "Espondilolistesis y Dolor Facetario: Descompresión Segura",
      description:
        "Por qué arquear la espalda empeora las articulaciones facetarias y cómo la descarga neutra con rodillas flexionadas a 8°–14° protege la lumbar.",
    },
    fr: {
      title: "Spondylolisthésis et Douleur Facettaire : Décharge Neutre Sûre",
      description:
        "Pourquoi l'hyperextension irrite les facettes articulaires et comment la décharge douce genoux fléchis à 8°–14° préserve l'alignement neutre.",
    },
    uk: {
      title: "Спондилолістез і Фасеткові Суглоби: Безпечне Розвантаження",
      description:
        "Чому прогини назад погіршують фасетковий біль і спондилолістез 1 ст., та як нейтральне розвантаження зі зігнутими колінами 8°–14° знімає тиск.",
    },
    ru: {
      title: "Спондилолистез и Фасеточные Суставы: Безопасная Разгрузка",
      description:
        "Почему прогибы назад усиливают фасеточную боль и спондилолистез 1 ст., и как нейтральная разгрузка с согнутыми коленями 8°–14° бережёт спину.",
    },
    de: {
      title: "Wirbelgleiten (Spondylolisthesis) & Facettensyndrom: Sicher Entlasten",
      description:
        "Warum Hohlkreuz-Überstreckung Facettengelenke reizt und wie neutrale 8°–14°-Schrägentlastung mit angewinkelten Knien sanft entlastet.",
    },
    pl: {
      title: "Kręgozmyk (Spondylolisteza) i Stawy Międzywyrostkowe: Bezpiecznie",
      description:
        "Dlaczego mocne przeprosty zaostrzają ból stawów międzywyrostkowych i kręgozmyk I stopnia oraz jak neutralne odciążenie 8°–14° ze zgiętymi kolanami chroni plecy.",
    },
    nl: {
      title: "Spondylolisthesis & Facetpijn: Veilige Rugconditionering",
      description:
        "Waarom geforceerd hol trekken facetgewrichten en graad-1 spondylolisthesis verergert, en hoe neutrale 8°–14° ontlasting met gebogen knieën beschermt.",
    },
  },
  "neck-hump-dowagers-hump-and-forward-head-posture-guide": {
    en: {
      title: "Fix Neck Hump & Forward Head Posture Safely at Home | Evminov",
      description:
        "Why laptop posture causes a stiff C7–T1 neck hump, how to screen for bone health first, and a 10-minute 8°–12° supine Glisson Loop alignment reset.",
    },
    es: {
      title: "Joroba Cervical ('Neck Hump') y Cabeza Adelantada: Guía en Casa",
      description:
        "Por qué la postura frente a pantallas carga C7–T1 y cómo usar 8°–12° en la tabla Evminov con Lazo de Glisson gratis para abrir hombros y cuello.",
    },
    fr: {
      title: "Bosse du Cou ('Neck Hump') & Tête en Avant : Routine Douce",
      description:
        "Pourquoi les écrans surchargent C7–T1 et comment décompresser en douceur à 8°–12° sur la planche Evminov avec la Boucle de Glisson offerte.",
    },
    uk: {
      title: "«Холка» на шиї та сутулість від екранів: безпечна програма вдома",
      description:
        "Чому висунута вперед голова перевантажує C7–T1, як перевірити безпечність і як 8°–12° з Петлею Гліссона м’яко вирівнюють верх спини.",
    },
    ru: {
      title: "«Холка» на шее и сутулость от экрана: безопасная программа дома",
      description:
        "Почему выдвинутая вперед голова перегружает C7–T1, проверка противопоказаний и мягкое вытяжение 8°–12° с бесплатной Петлёй Глиссона.",
    },
    de: {
      title: "Nackenbuckel (Witwenbuckel) & Handynacken sicher lösen | Evminov",
      description:
        "Warum Bildschirmhaltung C7–T1 belastet, wann ärztliche Abklärung wichtig ist und wie 8°–12° mit kostenloser Glisson-Schlaufe den Nacken entlastet.",
    },
    pl: {
      title: "Wdowi Garb i Protrakcja Głowy: Bezpieczna Korekcja w Domu",
      description:
        "Dlaczego praca przy laptopie tworzy sztywne zgrubienie C7–T1, jak najpierw sprawdzić gęstość kości oraz 10-minutowy reset leżący 8°–12° z Pętlą Glissona.",
    },
    nl: {
      title: "Nekbult ('Dowager's Hump') & Voorwaartse Hoofdhouding Gids",
      description:
        "Waarom laptophouding een stijve C7–T1 nekbult veroorzaakt, botgezondheid eerst controleren en een 10-minuten 8°–12° rugligging-reset met Glisson-lus.",
    },
  },
  "l4-l5-vs-l5-s1-herniated-disc-symptoms-and-decompression-guide": {
    en: {
      title: "L4–L5 vs. L5–S1 Disc Symptoms & Safe Home Relief | Evminov",
      description:
        "Compare L4–L5 (shin & top-of-foot tingling) vs. L5–S1 (calf, heel & outer-foot tension) patterns, movements to pause, and gentle 10°–16° unloading.",
    },
    es: {
      title: "Síntomas Disco L4–L5 vs. L5–S1: Mapa de Pierna y Descarga Segura",
      description:
        "Diferencia entre L4–L5 (espinilla y dedo gordo) y L5–S1 (pantorrilla y talón), qué movimientos evitar y protocolo suave a 10°–16°.",
    },
    fr: {
      title: "Symptômes Disque L4–L5 vs. L5–S1 : Trajets et Décharge Sûre",
      description:
        "Comparez L4–L5 (tibia / gros orteil) et L5–S1 (mollet / talon), mouvements à éviter et décompression douce à 10°–16° sans inversion.",
    },
    uk: {
      title: "Грижа L4–L5 проти L5–S1: карта симптомів у нозі та м’яка розгрузка",
      description:
        "Чим відрізняються прояви L4–L5 (гомілка/великий палець) і L5–S1 (литка/п’ята), чого уникати при загостренні та безпечний кут 10°–16°.",
    },
    ru: {
      title: "Грыжа L4–L5 против L5–S1: симптомы в ноге и безопасная разгрузка",
      description:
        "Отличия L4–L5 (голень и большой палец) от L5–S1 (икра и пятка), запрещённые движения в острой фазе и мягкое вытяжение под углом 10°–16°.",
    },
    de: {
      title: "L4–L5 vs. L5–S1 Bandscheibe: Beinsymptome & sanfte Entlastung",
      description:
        "Unterschied zwischen L4–L5 (Schienbein/Großzeh) und L5–S1 (Wade/Ferse), welche Übungen pausieren und wie 10°–16° sanft entlasten.",
    },
    pl: {
      title: "Objawy Dysku L4–L5 vs. L5–S1: Mapa Nogi i Bezpieczna Ulga",
      description:
        "Porównaj wzorce L4–L5 (piszczel i grzbiet stopy) z L5–S1 (łydka, pięta i zewnętrzna krawędź stopy), ruchy do wstrzymania oraz łagodne odciążenie 10°–16°.",
    },
    nl: {
      title: "L4–L5 vs. L5–S1 Hernia Symptomen & Veilige Thuisverlichting",
      description:
        "Vergelijk L4–L5 (scheenbeen & grote teen) vs. L5–S1 (kuit, hiel & buitenkant voet) patronen, welke bewegingen te pauzeren en milde 10°–16° ontlasting.",
    },
  },
  "drx9000-spinal-decompression-therapy-cost-vs-home-board-guide": {
    en: {
      title: "Spinal Decompression Cost (DRX9000 vs. Home Evminov Board) 2026",
      description:
        `Compare $2,400–$5,000+ clinic DRX9000 packages across North America against owning a patented Evminov Board (${IS_CANADA ? "$620–$735 CAD" : "$455–$510 USD"}) with ${IS_CANADA ? "Extended Health / LMN" : "HSA/FSA"}.`,
    },
    es: {
      title: "DRX9000 Precio vs. Descompresión Espinal en Casa (2026)",
      description:
        `Compara el precio de DRX9000 en clínica ($2,400–$5,000+) frente a la tabla Evminov propia (${IS_CANADA ? "$620–$735 CAD" : "$455–$510 USD"}) para casa y con ${IS_CANADA ? "Seguro Extendido" : "HSA/FSA"}.`,
    },
    fr: {
      title: "Prix Décompression Neurovertébrale Québec (SpineMED/DRX9000 vs. Maison)",
      description:
        `Comparez 2 400 $–5 000 $+ (100 $–160 $/séance SpineMED/DRX9000) à l'achat unique d'une planche Evminov pliable (${IS_CANADA ? "620 $–735 $ CAD" : "455 $–510 $ USD"}).`,
    },
    uk: {
      title: "Ціна декомпресії спини: клініки DRX9000 проти Дошки Євмінова (2026)",
      description:
        `Порівняйте $2,400–$5,000+ за курс клінічної терапії DRX9000 у США й Канаді з разовою купівлею Профілактора Євмінова (${IS_CANADA ? "$620–$735 CAD" : "$455–$510 USD"}).`,
    },
    ru: {
      title: "Цена декомпрессии спины: клиники DRX9000 vs. Доска Евминова (2026)",
      description:
        `Сравните $2,400–$5,000+ за курс в клиниках США и Канады с разовой покупкой оригинальной Доски Евминова (${IS_CANADA ? "$620–$735 CAD" : "$455–$510 USD"}).`,
    },
    de: {
      title: "Kosten Wirbelsäulendekompression: DRX9000 vs. Heim-Board (2026)",
      description:
        `Vergleichen Sie $2,400–$5,000+ für DRX9000-Klinikpakete mit dem einmaligen Kauf eines Evminov Boards (${IS_CANADA ? "$620–$735 CAD" : "$455–$510 USD"}).`,
    },
    pl: {
      title: "Koszt Dekompresji Kręgosłupa: Klinika DRX9000 vs. Deska w Domu (2026)",
      description:
        `Porównaj $2,400–$5,000+ za pakiety zabiegów DRX9000 w klinikach z zakupem opatentowanej Deski Evminova (${IS_CANADA ? "$620–$735 CAD" : "$455–$510 USD"}) z opcją ${IS_CANADA ? "Extended Health / LMN" : "HSA/FSA"}.`,
    },
    nl: {
      title: "Kosten Wervelkolomdecompressie: DRX9000 Kliniek vs. Thuisbord (2026)",
      description:
        `Vergelijk $2.400–$5.000+ kliniekpakketten voor DRX9000 met het bezitten van een gepatenteerd Evminov Board (${IS_CANADA ? "$620–$735 CAD" : "$455–$510 USD"}) met ${IS_CANADA ? "Extended Health / LMN" : "HSA/FSA"}.`,
    },
  },
  "si-joint-pain-vs-sciatica-self-check-and-unloading": {
    en: {
      title: "SI Joint Pain vs. Sciatica: Self-Check & Safe Home Unloading",
      description:
        "Learn how sacroiliac (SI) joint dysfunction mimics L4–S1 sciatica, key positional checks, why 90° ankle clamps torque the pelvis, and safe 8°–14° unloading.",
    },
    es: {
      title: "Dolor Sacroilíaco (SI) vs. Ciática: Autoevaluación y Descarga",
      description:
        "Diferencia el dolor de articulación sacroilíaca (sacroileítis) de la ciática L4–S1, por qué evitar torsión de tobillos y protocolo simétrico a 8°–14°.",
    },
    fr: {
      title: "Douleur Sacro-Iliaque (SI) vs. Sciatique : Auto-Tests et Décharge",
      description:
        "Distinguez une douleur sacro-iliaque d'une sciatique L4–S1, comprenez pourquoi les pinces de cheville tordent le bassin et décompressez à 8°–14°.",
    },
    uk: {
      title: "Біль у Крижово-Клубовому Суглобі (ККС) чи Ішіас: Тест і Допомога",
      description:
        "Як відрізнити біль у крижово-клубовому суглобі (SI joint) від корінцевого ішіасу L4–S1 та безпечно розвантажити таз під кутом 8°–14°.",
    },
    ru: {
      title: "Боль в Крестцово-Подвздошном Суставе (КПС) или Ишиас: Тест и Помощь",
      description:
        "Как отличить дисфункцию КПС (SI joint) от корешкового ишиаса L4–S1 и бережно разгрузить таз на Доске Евминова под углом 8°–14°.",
    },
    de: {
      title: "ISG-Blockade lösen vs. Ischias: Selbsttest & Symmetrie-Guide",
      description:
        "Unterscheiden Sie eine ISG-Blockade von L4–S1-Ischias, vermeiden Sie Becken-Torsion durch Knöchelklemmen und entlasten Sie symmetrisch bei 8°–14°.",
    },
    pl: {
      title: "Ból Stawu Krzyżowo-Biodrowego (SI) vs. Rwa Kulszowa: Test i Ulga",
      description:
        "Dowiedz się, jak dysfunkcja stawu SI imituje rwę L4–S1, poznaj testy pozycyjne, dlaczego klamry 90° skręcają miednicę i jak odciążać symetrycznie pod kątem 8°–14°.",
    },
    nl: {
      title: "SI-Gewrichtspijn vs. Ischias: Zelfcheck & Veilig Thuis Ontlasten",
      description:
        "Leer hoe SI-gewrichtsdisfunctie lijkt op L4–S1 ischias, belangrijke positietests, waarom 90° enkelklemmen het bekken torderen en veilige 8°–14° ontlasting.",
    },
  },
  "bulging-disc-vs-herniated-disc-mri-guide": {
    en: {
      title: "Bulging Disc vs. Herniated Disc: MRI Terms & Safe Angles",
      description:
        "Plain-English guide to MRI lumbar disc terms: broad-based disc bulge vs. focal protrusion/extrusion, neurological red flags, and gentle 8°–16° unloading.",
    },
    es: {
      title: "Protrusión vs. Hernia Discal en Resonancia (IRM) y Ángulos Seguros",
      description:
        "Guía clara sobre abombamiento, protrusión y extrusión discal en tu resonancia magnética, señales de alerta y descarga inclinada suave de 8°–16°.",
    },
    fr: {
      title: "Protrusion vs. Hernie Discale sur IRM : Termes & Angles Doux",
      description:
        "Décodage simple du compte rendu IRM : bombement diffus, protrusion focale ou extrusion, signes d'alerte et décompression douce 8°–16°.",
    },
    uk: {
      title: "Протрузія чи Грижа Диска на МРТ: Розшифровка та Безпечні Кути",
      description:
        "Зрозуміле пояснення висновку МРТ: дифузне випинання, локальна протрузія чи екструзія, тривожні симптоми та м'яке витяжіння 8°–16°.",
    },
    ru: {
      title: "Протрузия или Грыжа Диска на МРТ: Расшифровка и Безопасные Углы",
      description:
        "Понятный разбор заключения МРТ: диффузное выпячивание, локальная протрузия или экструзия, тревожные симптомы и мягкая разгрузка 8°–16°.",
    },
    de: {
      title: "Bandscheibenvorwölbung vs. Bandscheibenvorfall: MRT-Guide (2026)",
      description:
        "Klare Erklärung von MRT-Begriffen (Bulge, Protrusion, Extrusion), neurologische Warnzeichen und sanfte 8°–16°-Schrägentlastung auf Kiefernholz.",
    },
    pl: {
      title: "Wypuklina vs. Przepuklina Dysku na MRI: Terminy i Bezpieczne Kąty",
      description:
        "Przystępny przewodnik po opisie rezonansu MRI kręgosłupa: uwypuklenie pierścienia (bulge) vs. protruzja/ekstruzja, objawy alarmowe i łagodne odciążenie 8°–16°.",
    },
    nl: {
      title: "Bulging Disc vs. Hernia: MRI-Termen & Veilige Hoeken (2026)",
      description:
        "Duidelijke uitleg van MRI-termen voor de onderrug: brede uitpuiling vs. focale protrusie/extrusie, neurologische alarmsignalen en milde 8°–16° ontlasting.",
    },
  },
  "anterior-pelvic-tilt-tight-hip-flexors-psoas-reset-guide": {
    en: {
      title: "Anterior Pelvic Tilt & Tight Psoas: 10-Min Lower Back Reset",
      description:
        "Why tight hip flexors (psoas T12–L5) pull lumbar segments into a painful arch after sitting, and a 10-minute 10°–18° inclined supine reset routine.",
    },
    es: {
      title: "Inclinación Pélvica Anterior y Psoas Tenso: Reset 10 Minutos",
      description:
        "Por qué un psoas acortado arquea tu zona lumbar tras horas sentado y cómo soltar la pelvis con suavidad a 10°–18° en la tabla Evminov.",
    },
    fr: {
      title: "Antéversion du Bassin & Psoas Raide : Reset Dos 10 Minutes",
      description:
        "Pourquoi un psoas raccourci (T12–L5) creuse les lombaires au bureau et comment réaligner le bassin en douceur à 10°–18° sur planche Evminov.",
    },
    uk: {
      title: "Гіперлордоз (Нахил Таза Вперед) і Спазм Psoas: Програма 10 Хв",
      description:
        "Чому скорочений попереково-клубовий м'яз після офісу прогинає поперек і як м'яко розслабити таз під кутом 10°–18° без затиску суглобів.",
    },
    ru: {
      title: "Гиперлордоз (Наклон Таза Вперёд) и Спазм Псоаса: Сброс за 10 Мин",
      description:
        "Почему укороченный псоас (T12–L5) усиливает прогиб поясницы после офиса и как мягко выровнять таз на Доске Евминова под углом 10°–18°.",
    },
    de: {
      title: "Hohlkreuz (Beckenvorkippung) & Psoas: 10-Minuten-Rücken-Reset",
      description:
        "Warum ein verkürzter Hüftbeuger (Psoas T12–L5) die Lende ins Hohlkreuz zieht und wie 10 Minuten bei 10°–18° Becken und Rücken sanft entlasten.",
    },
    pl: {
      title: "Przodopochylenie Miednicy i Napięty Mięsień Lędźwiowy (Psoas): 10 Min",
      description:
        "Dlaczego skrócone zginacze bioder (psoas T12–L5) pogłębiają bolesną lordozę po siedzeniu oraz 10-minutowy reset w leżeniu pod kątem 10°–18°.",
    },
    nl: {
      title: "Bekkenkanteling (Anterior Pelvic Tilt) & Strakke Psoas: 10-Min Reset",
      description:
        "Waarom verkorte heupbuigers (psoas T12–L5) de onderrug hol trekken na het zitten, en een 10-minuten 10°–18° schuine rugligging-resetroutine.",
    },
  },
  "thoracic-spine-stiffness-upper-back-knots-mobility-guide": {
    en: {
      title: "Thoracic Spine Stiffness & Upper Back Knots Mobility Guide",
      description:
        "Ease stiff upper-back knots between the shoulder blades (T1–T12) caused by rounded shoulders — full-length pine elongation + free Glisson Loop.",
    },
    es: {
      title: "Rigidez Dorsal y Nudos Entre Omóplatos (T1–T12): Guía Segura",
      description:
        "Alivia nudos persistentes entre los omóplatos por postura cerrada con elongación axial sobre madera de 10°–18° y Lazo de Glisson incluido.",
    },
    fr: {
      title: "Raideur Thoracique & Nœuds Entre Omoplates (T1–T12) : Routine",
      description:
        "Libérez les tensions tenaces entre les omoplates grâce à l'ouverture thoracique sur pin à 10°–18° et à la Boucle de Glisson offerte.",
    },
    uk: {
      title: "Скутість Грудного Відділу (T1–T12) та Біль Між Лопатками",
      description:
        "Як зняти затиски між лопатками від сутулості за допомогою осьового розкриття на сосні 10°–18° та безкоштовної Петлі Гліссона.",
    },
    ru: {
      title: "Скованность Грудного Отдела (T1–T12) и Боль Между Лопатками",
      description:
        "Как убрать зажимы между лопатками от сутулости с помощью осевого раскрытия на сосне 10°–18° и бесплатной Петли Глиссона.",
    },
    de: {
      title: "BWS-Steifheit & Schulterblatt-Knoten lösen: Mobilitäts-Guide",
      description:
        "Lösen Sie hartnäckige Spannungen zwischen den Schulterblättern (T1–T12) durch axiale Streckung bei 10°–18° und kostenlose Glisson-Schlaufe.",
    },
    pl: {
      title: "Sztywność Odcinka Piersiowego (T1–T12) i Ból Między Łopatkami",
      description:
        "Rozluźnij uporczywe napięcia między łopatkami spowodowane zaokrąglonymi barkami — pełne wydłużenie na sośnie 10°–18° plus bezpłatna Pętla Glissona.",
    },
    nl: {
      title: "Thoracale Stijfheid & Bovenrugknopen (T1–T12) Mobiliteitsgids",
      description:
        "Verlicht hardnekkige knopen tussen de schouderbladen (T1–T12) door ronde schouders — volledige verlenging op grenen bij 10°–18° + gratis Glisson-lus.",
    },
  },
  "wooden-thoracic-back-stretcher-vs-plastic-arches": {
    en: {
      title: "Wooden Thoracic Stretcher vs. Chirp Wheel & Plastic Arches",
      description: IS_CANADA
        ? "Why passive plastic spine arches & Chirp wheels hyperextend the lower back vs. active muscle-engaged traction on the Evminov Pine Board ($620–$835 CAD)."
        : "Why passive plastic spine arches & Chirp wheels hyperextend the lower back vs. active muscle-engaged traction on the Evminov Pine Board ($455–$630 USD).",
    },
    es: {
      title: "Estirador Torácico de Madera vs. Arcos Plásticos y Chirp Wheel",
      description:
        "Por qué los arcos de plástico pasivos hiperextienden la zona lumbar vs. la tracción activa en pino calibrado de la Tabla Evminov.",
    },
    fr: {
      title: "Étireur Thoracique en Bois vs Arches Plastiques & Roue Chirp",
      description:
        "Pourquoi les arches passives en plastique et roues Chirp créent une hyperextension lombaire face à la traction active sur bois de pin calibré.",
    },
    de: {
      title: "Holz-Thoraxstrecker vs. Chirp Wheel & Plastik-Rückentrainer",
      description:
        "Warum starre Plastikbögen die LWS überstrecken und wie aktive Wirbelsäulen-Traktion auf kalibriertem Kiefernholz die Brustwirbelsäule befreit.",
    },
    pl: {
      title: "Drewniany Przyrząd do Rozciągania Pleców vs. Łuki Plastikowe",
      description:
        "Dlaczego plastikowe łuki i koła Chirp przeprostowują lędźwia, a aktywna trakcja na sośnie kalibrowanej bezpiecznie rozluźnia odcinek piersiowy.",
    },
    nl: {
      title: "Houten Borstrugstrekker vs. Chirp Wheel & Plastic Rugbogen",
      description:
        "Waarom passieve plastic rugbogen de onderrug overstrekken tegenover actieve tractie op gekalibreerd grenenhout voor veilige thoracale mobiliteit.",
    },
    uk: {
      title: "Дерев’яний Тренажер для Грудного Відділу vs. Пластикові Дуги",
      description:
        "Чому пасивні пластикові містки та Chirp Wheel перерозгинають поперек, а активна тракція на сосні Євмінова безпечно розкриває грудний відділ.",
    },
    ru: {
      title: "Деревянный Тренажер для Грудного Отдела vs. Пластиковые Дуги",
      description:
        "Почему пассивные пластиковые мостики и Chirp Wheel переразгибают поясницу, а активная тракция на сосне Евминова безопасно раскрывает грудной отдел.",
    },
  },
  "evminov-board-dimensions-weight-limit-16-inch-stud-mounting": {
    en: {
      title: "Evminov Dimensions, Weight Limit & 16-Inch Stud Mounting",
      description:
        "Complete US & Canada specs: 26 cm Standard vs. 30 cm Wide (>100 kg / 330 lbs), 230–245 cm length, ceiling height, and 16-inch stud installation.",
    },
    es: {
      title: "Dimensiones, Límite de Peso e Instalación en Postes de 16\"",
      description:
        "Especificaciones completas en EE. UU. y Canadá: ancho 26 cm vs. 30 cm reforzado (hasta 150 kg / 330 lb), largo 230–245 cm y montaje en pared.",
    },
    fr: {
      title: "Dimensions, Limite de Poids et Fixation sur Montants 16 po",
      description:
        "Spécifications complètes Amérique du Nord : 26 cm Standard vs 30 cm Renforcée (330 lb), longueur 230–245 cm et installation sur montants 16 po.",
    },
    de: {
      title: "Evminov Maße, Belastbarkeit & US/CA-Wandmontage (Studs)",
      description:
        "Alle technischen Daten: 26 cm Standard vs. 30 cm Breit (>100 kg / 150 kg Limit), 230–245 cm Länge, Deckenhöhe und sichere Wandbefestigung.",
    },
    pl: {
      title: "Wymiary Deski Evminova, Nośność i Montaż Ścienny",
      description:
        "Pełna specyfikacja: wersja Standard 26 cm vs. Wzmocniona 30 cm (do 150 kg / 330 lbs), długość 230–245 cm oraz montaż do ściany i słupków.",
    },
    nl: {
      title: "Evminov Afmetingen, Draagvermogen & Wandmontage Gids",
      description:
        "Complete specificaties: 26 cm Standaard vs. 30 cm Breed (tot 150 kg / 330 lbs), 230–245 cm lengte, plafondhoogte en veilige wandbevestiging.",
    },
    uk: {
      title: "Розміри Дошки Євмінова, Вага до 150 кг та Кріплення (16\" Stud)",
      description:
        "Точні характеристики: 26 см Стандарт vs. 30 см Посилена (>100 кг / 330 lbs), довжина 230–245 см, висота стелі та монтаж у США й Канаді.",
    },
    ru: {
      title: "Размеры Доски Евминова, Вес до 150 кг и Крепление (16\" Stud)",
      description:
        "Полные характеристики: 26 см Стандарт vs. 30 см Усиленная (>100 кг / 330 lbs), длина 230–245 см, высота потолка и монтаж на стену в США и Канаде.",
    },
  },
  "forbidden-vs-safe-exercises-herniated-disc-l4-l5-l5-s1": {
    en: {
      title: "Forbidden vs. Safe Exercises for L4–L5 & L5–S1 Herniated Disc",
      description:
        "Avoid flexion & twisting mistakes that worsen L4–L5/L5–S1 herniations. Learn safe unloaded Evminov Board angles (8°–15°) & deep stabilizer drills.",
    },
    es: {
      title: "Ejercicios Prohibidos vs. Seguros para Hernia Discal L4–L5 / L5–S1",
      description:
        "Evita flexiones y rotaciones que empeoran la ciática por hernia L4–L5 y L5–S1. Protocolo seguro en ángulo suave de 8°–15° con Tabla Evminov.",
    },
    fr: {
      title: "Exercices Interdits vs Sûrs : Hernie Discale L4–L5 et L5–S1",
      description:
        "Évitez les flexions et torsions risquées avec une hernie L4–L5 ou L5–S1. Mouvements décompressifs sécurisés à 8°–15° sur Planche Evminov.",
    },
    de: {
      title: "Verbotene vs. Sichere Übungen bei Bandscheibenvorfall L4–L5",
      description:
        "Vermeiden Sie Beuge- und Rotationsfehler bei L4–L5 und L5–S1. Sichere Entlastungswinkel (8°–15°) und Tiefenmuskel-Aktivierung.",
    },
    pl: {
      title: "Zakazane vs. Bezpieczne Ćwiczenia przy Przepuklinie L4–L5 i L5–S1",
      description:
        "Unikaj błędów zgięcia i skrętów przy przepuklinie krążka L4–L5/L5–S1. Bezpieczne kąty odciążenia 8°–15° na Desce Evminova.",
    },
    nl: {
      title: "Verboden vs. Veilige Oefeningen bij Hernia L4–L5 & L5–S1",
      description:
        "Vermijd buig- en draaifouten die L4–L5 of L5–S1 ischias verergeren. Veilige ontlastingshoeken (8°–15°) op de Evminov Plank.",
    },
    uk: {
      title: "Заборонені та Безпечні Вправи при Грижі Диска L4–L5 і L5–S1",
      description:
        "Чому скручування і глибокі згинання погіршують грижу L4–L5 / L5–S1. Безпечні кути 8°–15° та мікродвиження на Дошці Євмінова.",
    },
    ru: {
      title: "Запрещённые и Безопасные Упражнения при Грыже L4–L5 и L5–S1",
      description:
        "Почему скручивания и резкие наклоны ухудшают грыжу L4–L5 / L5–S1. Безопасные углы 8°–15° и микродвижения на Доске Евминова.",
    },
  },
  "original-evminov-board-vs-diy-and-used-copies": {
    en: {
      title: "Original Evminov Board vs. DIY & Used Copies (Buyer Alert)",
      description:
        "Why DIY pine planks & used knockoffs fail: calibrated wood flex, dual-bearing carriage safety, serial verification, and 5-year Glendale Hub warranty.",
    },
    es: {
      title: "Tabla Evminov Original vs. Imitaciones DIY y Usadas (Guía)",
      description:
        "Diferencias críticas entre el panel calibrado original de Kiev y copias caseras: flexión amortiguada, carro con rodamientos y garantía de 5 años.",
    },
    fr: {
      title: "Planche Evminov Originale vs Copies Maison (DIY) et Usagées",
      description:
        "Pourquoi les copies en bois brut échouent : flexibilité calibrée, sécurité du chariot à double roulement et garantie de 5 ans en Amérique du Nord.",
    },
    de: {
      title: "Original Evminov-Brett vs. Eigenbau (DIY) & Gebrauchte Kopien",
      description:
        "Warum Heimwerker-Bretter riskant sind: kalibrierte Holz-Dämpfung, kugelgelagerter Schlitten, Seriennummernprüfung und 5 Jahre Garantie.",
    },
    pl: {
      title: "Oryginalna Deska Evminova vs. Podróbki DIY i Używane Kopie",
      description:
        "Dlaczego domowe deski zawodzą: kalibrowana sprężystość drewna, podwójne łożyska wózka, weryfikacja numeru seryjnego i 5-letnia gwarancja.",
    },
    nl: {
      title: "Originele Evminov Plank vs. Doe-Het-Zelf & Gebruikte Kopieën",
      description:
        "Waarom zelfgemaakte planken falen: gekalibreerde houtflexibiliteit, dubbel gelagerde wagen, serienummercontrole en 5 jaar garantie.",
    },
    uk: {
      title: "Оригінальний Профілактор Євмінова vs. Саморобки (DIY) та Копії",
      description:
        "Чому саморобні дошки небезпечні для спини: калібрована амортизація сосни, підшипникова каретка, перевірка серійного номера й гарантія 5 років.",
    },
    ru: {
      title: "Оригинальный Профилактор Евминова vs. Самоделки (DIY) и Копии",
      description:
        "Почему самодельные доски опасны для спины: калиброванная амортизация сосны, каретка на подшипниках, серийный номер и гарантия 5 лет.",
    },
  },
  "canada-extended-health-benefits-cra-line-33099-spine-decompression": {
    en: {
      title: "Canada Extended Health & CRA Line 33099 Spine Guide (CAD)",
      description:
        "Claim home spine decompression in Canada via Sun Life, Manulife, Canada Life, Desjardins & CRA Line 33099 (requires written Rx) with CAD receipts.",
    },
    es: {
      title: "Beneficios Extended Health y Crédito CRA Línea 33099 (Canadá)",
      description:
        "Cómo reclamar equipos Evminov en Canadá mediante Sun Life, Manulife, Desjardins o CRA Línea 33099 (con orden médica escrita) en CAD.",
    },
    fr: {
      title: "Assurances Collectives Canada et ARC Ligne 33099 (Prix CAD)",
      description:
        "Demandez un remboursement via Desjardins, Sun Life, Manuvie ou l'ARC (ligne 33099 avec ordonnance écrite) grâce à nos factures en CAD.",
    },
    de: {
      title: "Kanada Extended Health & CRA Line 33099 Leitfaden (CAD)",
      description:
        "Erstattung in Kanada über Sun Life, Manulife, Canada Life oder CRA Line 33099 (mit ärztlichem Rezept) anhand detaillierter CAD-Quittungen.",
    },
    pl: {
      title: "Kanada Extended Health i Ulga CRA Line 33099 (Faktura CAD)",
      description:
        "Rozlicz Deskę Evminova w Kanadzie przez Sun Life, Manulife, Desjardins lub ulgę CRA Line 33099 (z pisemnym zaleceniem) i fakturą w CAD.",
    },
    nl: {
      title: "Canada Extended Health & CRA Line 33099 Vergoedingsgids (CAD)",
      description:
        "Vraag vergoeding aan in Canada via Sun Life, Manulife, Canada Life of CRA Line 33099 (met schriftelijk voorschrift) op basis van CAD-facturen.",
    },
    uk: {
      title: "Канада: Extended Health і податкова знижка CRA Line 33099 (CAD)",
      description:
        "Як оформити відшкодування через Sun Life, Manulife, Canada Life або CRA Line 33099 (за приписом лікаря) із прозорими цінами в CAD.",
    },
    ru: {
      title: "Канада: Extended Health и налоговый вычет CRA Line 33099 (CAD)",
      description:
        "Как оформить компенсацию через Sun Life, Manulife, Desjardins или вычет CRA Line 33099 (по назначению врача) с официальным счётом в CAD.",
    },
  },
  "foldable-inversion-table-alternative-quebec-canada": {
    en: {
      title: "Foldable & Mini Inversion Table Alternative (Canada & Quebec)",
      description:
        "Save space in Toronto, Montreal, Winnipeg & Vancouver condos. Compare foldable or mini inversion tables with the 2-Piece & 3-Piece Evminov Board.",
    },
    es: {
      title: "Alternativa Plegable y Compacta a la Mesa de Inversión (Canadá)",
      description:
        "Ahorra espacio en apartamentos de Canadá y Quebec frente a mesas de inversión plegables o mini: tablero Evminov sin colgarse boca abajo.",
    },
    fr: {
      title: "Alternative Table d'Inversion Pliable au Québec (Sans Risque)",
      description:
        "Alternative compacte à la table à inversion pliable au Québec : exercices hernie discale et nerf sciatique à 8°–35°, zéro pince aux chevilles (CAD).",
    },
    de: {
      title: "Faltbare & Mini-Inversionsbank Alternative für Kanada (CAD)",
      description:
        "Platzsparend für Wohnungen in Toronto und Montréal: Vergleichen Sie faltbare Inversionsgeräte mit dem zerlegbaren Evminov Board (8°–35°).",
    },
    pl: {
      title: "Alternatywa dla Składanego Stołu Inwersyjnego w Kanadzie (CAD)",
      description:
        "Oszczędź miejsce w mieszkaniach w Toronto i Montrealu. Porównaj składane stoły inwersyjne z 2- i 3-częściową Deską Evminova w CAD.",
    },
    nl: {
      title: "Opvouwbaar & Mini Inversietafel Alternatief voor Canada (CAD)",
      description:
        "Bespaar ruimte in Canadese appartementen. Vergelijk opvouwbare of mini-inversietafels met het compacte 2- en 3-delige Evminov-bord.",
    },
    uk: {
      title: "Складна Альтернатива Інверсійному Столу в Канаді й Квебеку",
      description:
        "Економте простір у кондо Торонто, Монреаля й Вінніпега: порівняйте складні та міні-інверсійні столи з 2- і 3-секційною Дошкою Євмінова.",
    },
    ru: {
      title: "Складная Альтернатива Инверсионному Столу в Канаде и Квебеке",
      description:
        "Экономьте место в кондо Торонто, Монреаля и Виннипега: сравните складные и мини-инверсионные столы с компактной Доской Евминова.",
    },
  },
};

export function getLocalizedComparisonMeta(
  slug: string,
  lang: Locale,
  fallback: LocalizedMeta
): LocalizedMeta {
  return COMPARISON_META[slug]?.[lang] || fallback;
}

export function getLocalizedConditionMeta(
  slug: string,
  lang: Locale,
  fallback: LocalizedMeta
): LocalizedMeta {
  return CONDITION_META[slug]?.[lang] || fallback;
}

export function getLocalizedGuideMeta(
  slug: string,
  lang: Locale,
  fallback: LocalizedMeta
): LocalizedMeta {
  return GUIDE_META[slug]?.[lang] || fallback;
}
