import { Locale } from "@/i18n/types";
import { IS_CANADA, IS_EUROPE, IS_UKRAINE } from "@/lib/region-config";

export interface PediatricFamilyCopy {
  badge: string;
  heading: string;
  intro: string;
  card1Title: string;
  card1Body: string;
  card1Line1: string;
  card1Line2: string;
  card2Title: string;
  card2BodyPre: string;
  card2BodyBold: string;
  card2BodyPost: string;
  card2Stat1Label: string;
  card2Stat2Value: string;
  card2Stat2Label: string;
  card3Title: string;
  card3Body: string;
  card3Cta: string;
  photo1Label: string;
  photo2Label: string;
  planEyebrow: string;
  planHeading: string;
  checklist: string[];
  disclaimer: string;
  ctaEquip: string;
}

const BASE_PEDIATRIC_FAMILY_COPY: Record<Locale, PediatricFamilyCopy> = {
  en: {
    badge: "Multi-Generational Family Station • Ages 4 to 85+",
    heading: "The “Spine Toothbrush” Method: Kids Posture, Symmetry & Lifelong Family Care",
    intro: "Everyone learns to brush 32 teeth for two minutes a day — yet almost nobody teaches children how to care for their 32–34 vertebrae after heavy backpacks and hours on tablets. One Evminov board turns daily posture hygiene into an easy, joyful family habit.",
    card1Title: "Why Your Spine Needs a “Toothbrush” Every Single Day",
    card1Body: "Damaged teeth can be fixed with crowns or implants — your spine and nervous system are irreplaceable. Just 5–10 minutes of gentle unloaded elongation reverses daily seated gravity before poor posture becomes permanent stiffness.",
    card1Line1: "32 teeth → 2 min daily brushing",
    card1Line2: "32–34 vertebrae → 5–10 min daily Evminov hygiene",
    card2Title: "Under 3 Cents a Day for the Whole Family",
    card2BodyPre: `A family of three spends $120–$180 every year on toothpaste and brushes alone. A handcrafted Carpathian pine Evminov board (${IS_CANADA ? "$620 CAD" : "$455"}) built to last 20+ years costs roughly `,
    card2BodyBold: "$7.50 per person per year",
    card2BodyPost: " — and fits children, parents, and grandparents in 5 seconds.",
    card2Stat1Label: "Per Person / Year",
    card2Stat2Value: "5 sec",
    card2Stat2Label: "Height Adjustment",
    card3Title: "“Lying-Down Dancing” to Rhythmic Music (Ages 4–15)",
    card3Body: "Boring lectures never fix teen posture. Turning on favorite upbeat music for 6 minutes of supervised symmetrical reaches and soft-ball passes on a low 8°–12° incline builds balanced posture habits kids genuinely look forward to.",
    card3Cta: "Read Youth & Family Posture Guide",
    photo1Label: "Youth Backpack & Screen Posture Reset (8°–12°)",
    photo2Label: "One Adjustable Board for Every Generation",
    planEyebrow: "Practical Household Blueprint",
    planHeading: "13-Point Daily Spine Plan for Children & Parents",
    checklist: [
      "Start kids (ages 4–15) on an ultra-gentle 6°–12° incline under adult supervision.",
      "Keep sessions playful and short: 5–8 minutes daily to rhythmic music ('Lying-Down Dancing').",
      "Move the alloy carriage pin in 5 seconds so kids, parents, and grandparents share one board.",
      "Always align shoulders, pelvis, and heels symmetrically along the center line of the pine beam.",
      "Use calm nasal breathing during overhead reaches to open backpack-rounded shoulders.",
      "Avoid sudden bouncing, jerky swings, or steep angles for growing youth spines.",
      "Pair screen-time breaks with 5 minutes of gentle posture reset after homework.",
      "Use a light soft ball for parent-child symmetrical overhead coordination games.",
      "Adjust adults to 15°–22° for lumbar decompression after work or heavy lifting.",
      "Adjust seniors to mild 8°–14° angles with relaxed breathing and calm side-roll exits.",
      "Rest calmly for 1–2 minutes after unloading before standing upright.",
      "Fold the board flat to 2.4\" against the wall after use so living spaces stay open.",
      "Make daily spine hygiene as automatic as brushing teeth every morning and evening.",
    ],
    disclaimer: "Always consult a pediatrician for diagnosed structural scoliosis curves.",
    ctaEquip: IS_CANADA ? "Equip Your Home ($620 CAD)" : "Equip Your Home ($455)",
  },
  es: {
    badge: "Estación Familiar Multigeneracional • Edades 4 a 85+",
    heading: "El Método «Cepillo de la Columna»: Postura Infantil, Simetría y Cuidado Familiar",
    intro: "Todos aprenden a cepillarse 32 dientes al día, pero casi nadie enseña a cuidar 32–34 vértebras tras mochilas pesadas y pantallas. Una tabla Evminov convierte la higiene postural en un hábito familiar alegre.",
    card1Title: "Por Qué Su Columna Necesita un «Cepillo» Cada Día",
    card1Body: "Los dientes pueden repararse con implantes — su columna es irreemplazable. Solo 5–10 minutos de elongación suave revierten la gravedad diaria antes de que la rigidez se vuelva crónica.",
    card1Line1: "32 dientes → 2 min de cepillado diario",
    card1Line2: "32–34 vértebras → 5–10 min de higiene Evminov",
    card2Title: "Menos de 3 Centavos al Día para Toda la Familia",
    card2BodyPre: `Una familia de tres gasta $120–$180 al año en pasta dental. Una tabla artesanal Evminov (${IS_CANADA ? "$620 CAD" : "$455"}) para 20+ años cuesta apenas `,
    card2BodyBold: "$7.50 por persona al año",
    card2BodyPost: " — y se ajusta a niños, padres y abuelos en 5 segundos.",
    card2Stat1Label: "Por Persona / Año",
    card2Stat2Value: "5 seg",
    card2Stat2Label: "Ajuste de Altura",
    card3Title: "«Baile Acostado» con Música Rítmica (4–15 Años)",
    card3Body: "Los sermones no corrigen la postura juvenil. 6 minutos con su música favorita, alcances simétricos y pelota blanda a 8°–12° crean hábitos saludables que disfrutan.",
    card3Cta: "Leer Guía de Postura Juvenil",
    photo1Label: "Reinicio Postural Juvenil (8°–12°)",
    photo2Label: "Una Tabla Ajustable para Cada Generación",
    planEyebrow: "Plan Práctico del Hogar",
    planHeading: "Plan Espinal Diario de 13 Puntos para Niños y Padres",
    checklist: [
      "Inicie a niños (4–15 años) en un ángulo muy suave de 6°–12° bajo supervisión adulta.",
      "Mantenga sesiones breves y lúdicas: 5–8 minutos diarios con música rítmica.",
      "Mueva el pasador en 5 segundos para que niños, padres y abuelos compartan la tabla.",
      "Alinee hombros, pelvis y talones simétricamente sobre el centro del pino.",
      "Use respiración nasal tranquila para abrir hombros cerrados por mochilas.",
      "Evite rebotes bruscos o ángulos pronunciados en columnas en crecimiento.",
      "Combine pausas de pantalla con 5 minutos de reinicio postural tras la tarea.",
      "Use una pelota blanda para juegos simétricos entre padres e hijos.",
      "Ajuste a adultos a 15°–22° para descompresión lumbar tras el trabajo.",
      "Ajuste a mayores a 8°–14° con respiración calma y salida lateral suave.",
      "Descanse 1–2 minutos tras la descarga antes de ponerse de pie.",
      "Pliegue la tabla a 6 cm contra la pared para mantener libre la habitación.",
      "Haga la higiene espinal tan automática como cepillarse los dientes.",
    ],
    disclaimer: "Consulte siempre a un pediatra ante escoliosis estructural diagnosticada.",
    ctaEquip: IS_CANADA ? "Equipa Tu Hogar ($620 CAD)" : "Equipa Tu Hogar ($455)",
  },
  fr: {
    badge: "Station Familiale Multi-Générations • 4 à 85+ Ans",
    heading: "La Méthode « Brosse à Dents du Dos » : Posture Enfants, Symétrie & Famille",
    intro: "Chacun brosse ses 32 dents chaque jour, mais presque personne n'apprend à entretenir 32–34 vertèbres face aux cartables et écrans. Une seule planche Evminov crée une habitude familiale simple et joyeuse.",
    card1Title: "Pourquoi Votre Colonne a Besoin d'une « Brosse » Chaque Jour",
    card1Body: "Les dents se remplacent, pas votre colonne vertébrale. 5 à 10 minutes d'élongation douce inversent la gravité quotidienne avant l'installation des raideurs.",
    card1Line1: "32 dents → 2 min de brossage quotidien",
    card1Line2: "32–34 vertèbres → 5–10 min d'hygiène Evminov",
    card2Title: "Moins de 3 Centimes par Jour pour Toute la Famille",
    card2BodyPre: `Une famille de trois dépense 120–180 $/an en dentifrice. Une planche Evminov artisanale (${IS_CANADA ? "620 $ CAD" : "455 $"}) durable 20+ ans revient à `,
    card2BodyBold: "7,50 $ par personne et par an",
    card2BodyPost: " — réglable en 5 secondes des enfants aux grands-parents.",
    card2Stat1Label: "Par Personne / An",
    card2Stat2Value: "5 sec",
    card2Stat2Label: "Réglage Hauteur",
    card3Title: "« Danse Allongée » en Musique Rythmée (4–15 Ans)",
    card3Body: "Les sermons ne corrigent pas la posture des ados. 6 minutes en musique avec mouvements symétriques et balle souple à 8°–12° transforment l'exercice en jeu.",
    card3Cta: "Lire le Guide Posture Famille",
    photo1Label: "Reset Posture Cartable & Écrans (8°–12°)",
    photo2Label: "Une Planche Réglable pour Chaque Génération",
    planEyebrow: "Guide Pratique Familial",
    planHeading: "Plan Vertébral Quotidien en 13 Points pour Enfants & Parents",
    checklist: [
      "Débutez chez les enfants (4–15 ans) à 6°–12° sous surveillance d'un adulte.",
      "Séances courtes et ludiques : 5–8 minutes par jour en musique rythmée.",
      "Déplacez la goupille en 5 secondes pour partager la planche en famille.",
      "Alignez toujours épaules, bassin et talons au centre du panneau en pin.",
      "Respirez calmement par le nez pour ouvrir les épaules voûtées.",
      "Évitez tout rebond brusque ou angle raide chez les jeunes en croissance.",
      "Associez les pauses écrans à 5 minutes de posture après les devoirs.",
      "Utilisez une balle souple pour des jeux symétriques parent-enfant.",
      "Réglez les adultes à 15°–22° pour décompresser après le bureau ou le sport.",
      "Réglez les seniors à 8°–14° avec respiration calme et sortie latérale.",
      "Reposez-vous 1–2 minutes après la décharge avant de vous relever.",
      "Repliez la planche à 6 cm du mur après usage pour libérer l'espace.",
      "Rendez l'hygiène vertébrale aussi naturelle que le brossage des dents.",
    ],
    disclaimer: "Consultez toujours un pédiatre en cas de scoliose structurale diagnostiquée.",
    ctaEquip: IS_CANADA ? "Équiper Votre Foyer (620 $ CAD)" : "Équiper Votre Foyer (455 $)",
  },
  uk: {
    badge: "Сімейна Станція Поколінь • Вік від 4 до 85+",
    heading: "Метод «Зубної Щітки для Хребта»: Дитяча Постава, Симетрія та Турбота про Родину",
    intro: "Кожен чистить 32 зуби двічі на день — але майже ніхто не вчить дітей доглядати за 32–34 хребцями після важких рюкзаків і планшетів. Одна дошка Євмінова перетворює гігієну спини на легку сімейну звичку.",
    card1Title: "Чому Хребту Потрібна «Зубна Щітка» Щодня",
    card1Body: "Зуби можна замінити імплантами, а хребет і нервову систему — ні. Лише 5–10 хвилин м'якого розвантаження щодня знімають накопичену гравітацію до появи хронічної скутості.",
    card1Line1: "32 зуби → 2 хв щоденного чищення",
    card1Line2: "32–34 хребці → 5–10 хв гігієни на дошці Євмінова",
    card2Title: "Менше 3 Центів на День для Всієї Родини",
    card2BodyPre: `Родина з трьох осіб витрачає $120–$180 на рік лише на зубну пасту. Дошка з карпатської сосни (${IS_CANADA ? "$620 CAD" : "$455"}) на 20+ років коштує близько `,
    card2BodyBold: "$7.50 на людину на рік",
    card2BodyPost: " — і підлаштовується під дітей, батьків та дідусів за 5 секунд.",
    card2Stat1Label: "На Людину / Рік",
    card2Stat2Value: "5 сек",
    card2Stat2Label: "Зміна Зросту",
    card3Title: "«Танці Лежачи» під Ритмічну Музику (4–15 Років)",
    card3Body: "Нудні настанови не виправляють дитячу сутулість. 6 хвилин під улюблену музику з симетричними потягуваннями та м'яким м'ячем під 8°–12° перетворюють заняття на гру.",
    card3Cta: "Читати гайд із дитячої постави",
    photo1Label: "Вирівнювання постави після рюкзака й екранів (8°–12°)",
    photo2Label: "Одна регульована дошка для всіх поколінь",
    planEyebrow: "Практичний Сімейний План",
    planHeading: "13-Пунктовий Щоденний План для Дітей та Батьків",
    checklist: [
      "Починайте з дітьми (4–15 років) на ультрам'якому нахилі 6°–12° під наглядом дорослих.",
      "Тримайте сеанси короткими й веселими: 5–8 хв щодня під музику («Танці лежачи»).",
      "Переставляйте штифт каретки за 5 секунд для дітей, батьків і бабусь.",
      "Завжди вирівнюйте плечі, таз і п'яти симетрично по центральній осі дошки.",
      "Використовуйте спокійне носове дихання, щоб розкрити зсутулені плечі.",
      "Уникайте різких ривків або великих кутів для хребта, що росте.",
      "Поєднуйте перерви від екранів із 5-хвилинним ресетом постави після уроків.",
      "Використовуйте легкий м'яч для симетричних ігор батьків із дітьми.",
      "Для дорослих встановлюйте 15°–22° після роботи або силових тренувань.",
      "Для старшого покоління обирайте 8°–14° зі спокійним диханням і м'яким виходом.",
      "Відпочиньте 1–2 хвилини після розвантаження перед тим, як вставати.",
      "Складайте дошку впритул до стіни (6 см), щоб простір залишався вільним.",
      "Зробіть щоденну гігієну хребта такою ж звичкою, як чищення зубів.",
    ],
    disclaimer: "При діагностованому структурному сколіозі обов'язково консультуйтеся з дитячим ортопедом.",
    ctaEquip: IS_CANADA ? "Замовити для Дому ($620 CAD)" : "Замовити для Дому ($455)",
  },
  ru: {
    badge: "Семейная Станция Поколений • Возраст от 4 до 85+",
    heading: "Метод «Зубной Щётки для Позвоночника»: Детская Осанка, Симметрия и Забота о Семье",
    intro: "Каждый чистит 32 зуба дважды в день — но почти никто не учит детей ухаживать за 32–34 позвонками после тяжёлых рюкзаков и планшетов. Одна доска Евминова превращает гигиену спины в лёгкую семейную привычку.",
    card1Title: "Почему Позвоночнику Нужна «Зубная Щётка» Каждый День",
    card1Body: "Зубы можно заменить имплантами, а позвоночник и нервную систему — нет. Всего 5–10 минут мягкой разгрузки ежедневно снимают накопленную гравитацию до появления скованности.",
    card1Line1: "32 зуба → 2 мин ежедневной чистки",
    card1Line2: "32–34 позвонка → 5–10 мин гигиены на доске Евминова",
    card2Title: "Меньше 3 Центов в День для Всей Семьи",
    card2BodyPre: `Семья из трёх человек тратит $120–$180 в год только на зубную пасту. Доска из карпатской сосны (${IS_CANADA ? "$620 CAD" : "$455"}) на 20+ лет обходится примерно в `,
    card2BodyBold: "$7.50 на человека в год",
    card2BodyPost: " — и настраивается под детей, родителей и бабушек за 5 секунд.",
    card2Stat1Label: "На Человека / Год",
    card2Stat2Value: "5 сек",
    card2Stat2Label: "Смена Роста",
    card3Title: "«Танцы Лёжа» под Ритмичную Музыку (4–15 Лет)",
    card3Body: "Скучные нотации не исправляют детскую сутулость. 6 минут под любимую музыку с симметричными потягиваниями и мягким мячом под 8°–12° превращают занятие в игру.",
    card3Cta: "Читать Гайд по Детской Осанке",
    photo1Label: "Ресет Осанки после Рюкзака и Экранов (8°–12°)",
    photo2Label: "Одна Регулируемая Доска для Всех Поколений",
    planEyebrow: "Практичный Семейный План",
    planHeading: "13-Пунктовый Ежедневный План для Детей и Родителей",
    checklist: [
      "Начинайте с детьми (4–15 лет) на ультрамягком наклоне 6°–12° под присмотром взрослых.",
      "Держите сеансы короткими и весёлыми: 5–8 мин ежедневно под музыку («Танцы лёжа»).",
      "Переставляйте штифт каретки за 5 секунд для детей, родителей и бабушек.",
      "Всегда выравнивайте плечи, таз и пятки симметрично по центру доски.",
      "Используйте спокойное носовое дыхание, чтобы раскрыть сутулые плечи.",
      "Избегайте резких рывков и больших углов для растущего позвоночника.",
      "Сочетайте перерывы от экранов с 5-минутным ресетом осанки после уроков.",
      "Используйте лёгкий мяч для симметричных игр родителей с детьми.",
      "Для взрослых ставьте 15°–22° после работы или силовых тренировок.",
      "Для старшего поколения выбирайте 8°–14° со спокойным дыханием и плавным выходом.",
      "Отдохните 1–2 минуты после разгрузки перед тем, как вставать.",
      "Складывайте доску вплотную к стене (6 см), чтобы комната оставалась свободной.",
      "Сделайте ежедневную гигиену позвоночника такой же привычкой, как чистка зубов.",
    ],
    disclaimer: "При диагностированном структурном сколиозе обязательно консультируйтесь с детским ортопедом.",
    ctaEquip: IS_CANADA ? "Заказать для Дома ($620 CAD)" : "Заказать для Дома ($455)",
  },
  de: {
    badge: "Mehrgenerationen-Familienstation • Alter 4 bis 85+",
    heading: "Die „Wirbelsäulen-Zahnbürste“: Kinderhaltung, Symmetrie & lebenslange Familienpflege",
    intro: "Jeder lernt, 32 Zähne zwei Minuten am Tag zu putzen — aber kaum jemand bringt Kindern bei, ihre 32–34 Wirbel nach schweren Schulranzen und Stunden am Tablet zu pflegen. Ein Evminov Board macht tägliche Haltungshygiene zu einer leichten, freudigen Familiengewohnheit.",
    card1Title: "Warum Ihre Wirbelsäule jeden Tag eine „Zahnbürste“ braucht",
    card1Body: "Beschädigte Zähne lassen sich mit Kronen oder Implantaten ersetzen — Ihre Wirbelsäule und Ihr Nervensystem sind unersetzlich. Nur 5–10 Minuten sanfte entlastete Streckung gleichen tägliches Sitzen aus, bevor Fehlhaltung zu dauerhafter Steifheit wird.",
    card1Line1: "32 Zähne → 2 Min. tägliches Putzen",
    card1Line2: "32–34 Wirbel → 5–10 Min. tägliche Evminov-Hygiene",
    card2Title: "Unter 3 Cent pro Tag für die ganze Familie",
    card2BodyPre: `Eine dreiköpfige Familie gibt jedes Jahr $120–$180 allein für Zahnpasta und Zahnbürsten aus. Ein handgefertigtes Evminov Board aus Karpaten-Kiefer (${IS_CANADA ? "$620 CAD" : "$455"}) für 20+ Jahre kostet etwa `,
    card2BodyBold: "$7.50 pro Person und Jahr",
    card2BodyPost: " — und passt sich in 5 Sekunden an Kinder, Eltern und Großeltern an.",
    card2Stat1Label: "Pro Person / Jahr",
    card2Stat2Value: "5 Sek.",
    card2Stat2Label: "Höhenverstellung",
    card3Title: "„Tanzen im Liegen“ zu rhythmischer Musik (4–15 Jahre)",
    card3Body: "Langweilige Vorträge korrigieren keine Jugendhaltung. 6 Minuten Lieblingsmusik mit beaufsichtigtem symmetrischem Strecken und Softball-Übungen bei sanften 8°–12° schaffen gesunde Gewohnheiten, auf die sich Kinder wirklich freuen.",
    card3Cta: "Jugend- & Familien-Haltungsratgeber lesen",
    photo1Label: "Jugend-Haltungsreset nach Ranzen & Bildschirm (8°–12°)",
    photo2Label: "Ein verstellbares Board für jede Generation",
    planEyebrow: "Praktischer Haushaltsplan",
    planHeading: "13-Punkte-Tagesplan für Kinder & Eltern",
    checklist: [
      "Starten Sie mit Kindern (4–15 Jahre) bei besonders sanften 6°–12° unter Aufsicht Erwachsener.",
      "Halten Sie Einheiten spielerisch und kurz: 5–8 Minuten täglich zu rhythmischer Musik („Tanzen im Liegen“).",
      "Versetzen Sie den Aluminium-Schlittenbolzen in 5 Sekunden, damit Kinder, Eltern und Großeltern ein Board teilen.",
      "Richten Sie Schultern, Becken und Fersen stets symmetrisch zur Mittellinie des Kiefernbalkens aus.",
      "Nutzen Sie ruhige Nasenatmung beim Strecken über Kopf, um runde Schultern zu öffnen.",
      "Vermeiden Sie ruckartiges Federn, Schwungbewegungen oder steile Winkel bei wachsenden Wirbelsäulen.",
      "Kombinieren Sie Bildschirmpausen nach den Hausaufgaben mit 5 Minuten sanftem Haltungsreset.",
      "Verwenden Sie einen leichten Softball für symmetrische Eltern-Kind-Koordinationsspiele.",
      "Stellen Sie Erwachsene für Lendenentlastung nach Arbeit oder Krafttraining auf 15°–22° ein.",
      "Stellen Sie Senioren auf sanfte 8°–14° mit ruhiger Atmung und gemächlichem seitlichem Absteigen ein.",
      "Ruhen Sie nach der Entlastung 1–2 Minuten ruhig, bevor Sie aufstehen.",
      "Klappen Sie das Board nach der Nutzung flach auf 6 cm an die Wand, damit der Wohnraum frei bleibt.",
      "Machen Sie tägliche Wirbelsäulenhygiene morgens und abends so selbstverständlich wie Zähneputzen.",
    ],
    disclaimer: "Konsultieren Sie bei diagnostizierter struktureller Skoliose stets einen Kinderarzt oder Orthopäden.",
    ctaEquip: IS_CANADA ? "Ihr Zuhause ausstatten ($620 CAD)" : "Ihr Zuhause ausstatten ($455)",
  },
  pl: {
    badge: "Wielopokoleniowa Stacja Rodzinna • Wiek od 4 do 85+ lat",
    heading: "Metoda „Szczoteczki do Kręgosłupa”: Postawa Dzieci, Symetria i Opieka Rodzinna",
    intro: "Każdy uczy się myć 32 zęby przez dwie minuty dziennie — lecz prawie nikt nie uczy dzieci dbania o 32–34 kręgi po ciężkim plecaku i godzinach przed tabletem. Jedna Deska Jewminowa zamienia higienę postawy w prosty, radosny nawyk całej rodziny.",
    card1Title: "Dlaczego Kręgosłup Potrzebuje „Szczoteczki” Każdego Dnia",
    card1Body: "Zniszczone zęby można zastąpić implantem — kręgosłupa i układu nerwowego nie da się wymienić. Już 5–10 minut łagodnego odciążenia równoważy całodzienne siedzenie zanim zła postawa utrwali sztywność.",
    card1Line1: "32 zęby → 2 min mycia dziennie",
    card1Line2: "32–34 kręgi → 5–10 min higieny Jewminowa",
    card2Title: "Mniej niż 3 Centy Dziennie dla Całej Rodziny",
    card2BodyPre: `Trzyosobowa rodzina wydaje $120–$180 rocznie na pastę i szczoteczki. Ręcznie wykonana Deska Jewminowa z sosny karpackiej (${IS_CANADA ? "$620 CAD" : "$455"}) na ponad 20 lat kosztuje zaledwie `,
    card2BodyBold: "$7.50 na osobę rocznie",
    card2BodyPost: " — i dopasowuje się do dzieci, rodziców oraz dziadków w 5 sekund.",
    card2Stat1Label: "Na Osobę / Rok",
    card2Stat2Value: "5 sek",
    card2Stat2Label: "Regulacja Wzrostu",
    card3Title: "„Taniec na Leżąco” przy Rytmicznej Muzyce (4–15 lat)",
    card3Body: "Nudne kazania nie poprawiają postawy nastolatków. 6 minut ulubionej muzyki z nadzorowanym symetrycznym wyciąganiem rąk i podawaniem miękkiej piłki pod kątem 8°–12° buduje zdrowe nawyki, na które dzieci naprawdę czekają.",
    card3Cta: "Czytaj Poradnik Postawy Młodzieży",
    photo1Label: "Reset Postawy po Plecaku i Ekranie (8°–12°)",
    photo2Label: "Jedna Regulowana Deska dla Każdego Pokolenia",
    planEyebrow: "Praktyczny Plan Domowy",
    planHeading: "13-Punktowy Plan Dnia dla Dzieci i Rodziców",
    checklist: [
      "Zacznij z dziećmi (4–15 lat) od bardzo łagodnego kąta 6°–12° pod nadzorem dorosłych.",
      "Utrzymuj sesje krótkie i zabawne: 5–8 minut dziennie przy rytmicznej muzyce („Taniec na Leżąco”).",
      "Przestaw trzpień karetki w 5 sekund, aby dzieci, rodzice i dziadkowie dzielili jedną deskę.",
      "Zawsze ustawiaj barki, miednicę i pięty symetrycznie wzdłuż osi sosnowej belki.",
      "Oddychaj spokojnie przez nos podczas sięgania nad głowę, by otworzyć barki po plecaku.",
      "Unikaj gwałtownego podskakiwania, szarpnięć i dużych kątów u rosnących kręgosłupów.",
      "Połącz przerwy od ekranu po lekcjach z 5 minutami spokojnego resetu postawy.",
      "Wykorzystaj miękką piłkę do symetrycznych gier koordynacyjnych rodzic–dziecko.",
      "Dla dorosłych po pracy lub siłowni ustaw kąt 15°–22° dla odciążenia lędźwi.",
      "Dla seniorów wybieraj łagodny kąt 8°–14° ze spokojnym oddechem i wstawaniem przez bok.",
      "Po sesji odpocznij spokojnie 1–2 minuty przed wstaniem.",
      "Po użyciu złóż deskę płasko do 6 cm przy ścianie, by zachować przestrzeń w pokoju.",
      "Niech codzienna higiena kręgosłupa stanie się tak naturalna jak mycie zębów.",
    ],
    disclaimer: "Przy zdiagnozowanej skoliozie strukturalnej zawsze skonsultuj się z pediatrą lub ortopedą.",
    ctaEquip: IS_CANADA ? "Wyposaż Swój Dom ($620 CAD)" : "Wyposaż Swój Dom ($455)",
  },
  nl: {
    badge: "Meergeneratie-Gezinsstation • Leeftijd 4 tot 85+",
    heading: "De “Tandenborstel voor de Wervelkolom”-Methode: Jeugdhouding, Symmetrie & Gezinszorg",
    intro: "Iedereen leert elke dag 2 minuten 32 tanden te poetsen — maar bijna niemand leert kinderen hoe ze hun 32–34 wervels verzorgen na zware schooltassen en uren op een tablet. Eén Evminov-bord maakt dagelijkse houdingshygiëne een vrolijke gezinsgewoonte.",
    card1Title: "Waarom Uw Wervelkolom Elke Dag Een “Tandenborstel” Nodig Heeft",
    card1Body: "Beschadigde tanden zijn te vervangen — uw wervelkolom en zenuwstelsel niet. Slechts 5–10 minuten zachte ontlaste verlenging compenseert dagelijks zitten voordat stijfheid blijvend wordt.",
    card1Line1: "32 tanden → 2 min dagelijks poetsen",
    card1Line2: "32–34 wervels → 5–10 min Evminov-hygiëne",
    card2Title: "Minder Dan 3 Cent per Dag voor Het Hele Gezin",
    card2BodyPre: `Een gezin van drie geeft jaarlijks $120–$180 uit aan tandpasta en borstels. Een handgemaakt Evminov-bord van Karpatisch grenen (${IS_CANADA ? "$620 CAD" : "$455"}) voor 20+ jaar kost ongeveer `,
    card2BodyBold: "$7.50 per persoon per jaar",
    card2BodyPost: " — en past in 5 seconden voor kinderen, ouders en grootouders.",
    card2Stat1Label: "Per Persoon / Jaar",
    card2Stat2Value: "5 sec",
    card2Stat2Label: "Hoogteverstelling",
    card3Title: "“Liggend Dansen” op Ritmische Muziek (4–15 Jaar)",
    card3Body: "Saaie preken corrigeren geen jeugdhouding. 6 minuten vrolijke muziek met begeleide symmetrische strekkingen en een zachte bal onder 8°–12° vormt houdingsgewoonten waar kinderen echt naar uitkijken.",
    card3Cta: "Lees Jeugd- & Gezinshoudingsgids",
    photo1Label: "Jeugd-Houdingsreset na Schooltas & Scherm (8°–12°)",
    photo2Label: "Eén Verstelbaar Bord voor Elke Generatie",
    planEyebrow: "Praktisch Gezinsplan",
    planHeading: "13-Punten Dagplan voor Kinderen & Ouders",
    checklist: [
      "Begin bij kinderen (4–15 jaar) onder toezicht van een volwassene op een milde hoek van 6°–12°.",
      "Houd sessies speels en kort: 5–8 minuten per dag op ritmische muziek ('Liggend Dansen').",
      "Verplaats de lichtmetalen borgpin in 5 seconden zodat kinderen, ouders en grootouders één bord delen.",
      "Lijn schouders, bekken en hielen altijd symmetrisch uit met het midden van het houten bord.",
      "Adem rustig door de neus tijdens het reiken boven het hoofd om ronde schouders te openen.",
      "Vermijd schokkerig veren, zwaaien of steile hoeken bij groeiende kinderruggen.",
      "Combineer schermpauzes na huiswerk met 5 minuten zachte houdingsreset.",
      "Gebruik een lichte zachte bal voor symmetrische ouder-kind coördinatiespelletjes.",
      "Stel volwassenen in op 15°–22° voor onderrugontlasting na werk of sport.",
      "Stel senioren in op een milde 8°–14° met rustige ademhaling en voorzichtig zijwaarts afstappen.",
      "Rust 1–2 minuten kalm uit na de decompressie voordat u opstaat.",
      "Klap het bord na gebruik plat tot 6 cm tegen de muur zodat de kamer ruim blijft.",
      "Maak dagelijkse rughygiëne net zo vanzelfsprekend als tandenpoetsen.",
    ],
    disclaimer: "Raadpleeg bij gediagnosticeerde structurele scoliose altijd een kinderarts of orthopeed.",
    ctaEquip: IS_CANADA ? "Rust Uw Huis Uit ($620 CAD)" : "Rust Uw Huis Uit ($455)",
  },
};

export interface FounderOnboardingCopy {
  founderName: string;
  founderTitle: string;
  founderQuote: string;
  heritageBadge: string;
  heritageHeading: string;
  founderSummary: string;
  timeline: Array<{ year: string; title: string; desc: string }>;
  ctaCenters: string;
  ctaPortal: string;
  mosaicLabels: string[];
  onboardingBadge: string;
  onboardingHeading: string;
  onboardingSub: string;
  onboardingCta: string;
  phases: Array<{
    phase: string;
    duration: string;
    angle: string;
    title: string;
    desc: string;
    bullets: [string, string, string];
  }>;
}

export const FOUNDER_ONBOARDING_COPY: Record<Locale, FounderOnboardingCopy> = {
  en: {
    founderName: "Vyacheslav Volodymyrovych Evminov",
    founderTitle: "Inventor of the Evminov Method • Honored Rowing Coach",
    founderQuote: "Spinal health is not achieved through violent cracking or hanging upside down. It requires gentle inclined unloading paired with small, mindful movements every day.",
    heritageBadge: "Operating Continuously Since 1996",
    heritageHeading: "30 Years of Proven Spine Craftsmanship — Born From Personal Recovery",
    founderSummary: "After decades coaching elite rowing athletes, Vyacheslav Evminov experienced severe lumbar disc trauma in the late 1980s. Refusing risky invasive fusion, he engineered an elastic inclined pine deck to gently unload his vertebrae while retraining deep stabilizing muscles. After restoring his own mobility, he patented the board internationally and opened the flagship Evminov Center in Kyiv in 1996.",
    timeline: [
      { year: "1970–1988", title: "Elite Rowing Coaching", desc: "Trained national and international academic rowing athletes in Ukraine." },
      { year: "1989–1995", title: "Personal Recovery & Prototype", desc: "Engineered the resonant laminated pine board and sliding carriage to rehabilitate his own lumbar injury." },
      { year: "1996", title: "Kyiv Flagship Center Founded", desc: "Opened the Evminov Center on Kostolna Street near Maidan Nezalezhnosti." },
      { year: "1999–2005", title: "International Patents Granted", desc: "Awarded US Patent 6,869,387 B2, European Patent EP 1 038 512 B1, and WIPO PCT protection." },
    ],
    ctaCenters: "Visit Our Centers & Full Story",
    ctaPortal: "Open Patient Portal Workspace",
    mosaicLabels: [
      "Kyiv Flagship Hall (Est. 1996)",
      "Certified Angle Calibration",
      "Guided Spine Conditioning",
      "Disc Spacing Biomechanics",
      "Daily Home Spine Care",
      "Balanced Posture Training",
      "Calm Full-Body Elongation",
      "30-Year Studio Proven",
    ],
    onboardingBadge: "Included Free With Every Board",
    onboardingHeading: "The 30-Day Guided Spine Conditioning Protocol",
    onboardingSub: "You are never left guessing. Follow our progressive 3-stage routine inside your free Patient Portal with countdown timers, angle targets, and starter video walkthroughs.",
    onboardingCta: "Preview Interactive 30-Day Tracker",
    phases: [
      {
        phase: "Phase 1 • Days 1–7",
        duration: "8–10 Min / Day",
        angle: "10°–15°",
        title: "Gentle Decompression & Acclimation",
        desc: "Low-angle inclined unloading calms tight paraspinal muscles and introduces smooth spinal elongation with zero muscle guarding.",
        bullets: [
          "Passive supine elongation (4–5 min)",
          "Gentle 8°–10° cervical release with Glisson Loop",
          "Slow diaphragmatic breathing & micro-pelvic glides",
        ],
      },
      {
        phase: "Phase 2 • Days 8–14",
        duration: "10–12 Min / Day",
        angle: "15°–20°",
        title: "Deep Stabilizer & Multifidus Activation",
        desc: "Gradual angle progression pairs gentle unloading with tiny isometric movements that awaken the deep muscles stabilizing each vertebra.",
        bullets: [
          "Unilateral heel slides & hamstring alignment",
          "Thoracic rib-cage opening for desk posture",
          "Controlled low-amplitude core engagement",
        ],
      },
      {
        phase: "Phase 3 • Days 15–30+",
        duration: "12–15 Min / Day",
        angle: "18°–28°",
        title: "Functional Posture & Lifelong Maintenance",
        desc: "Build durable core armor around your spine so everyday work, travel, and athletic training stay resilient without recurring tightness.",
        bullets: [
          "Full spinal articulation & unloaded core circuits",
          "Post-workout athletic axial unloading routines",
          "Simple 3–5× weekly lifetime maintenance habit",
        ],
      },
    ],
  },
  es: {
    founderName: "Vyacheslav Volodymyrovych Evminov",
    founderTitle: "Inventor del Método Evminov • Entrenador Emérito de Remo",
    founderQuote: "La salud espinal no se logra crujiendo violentamente ni colgando boca abajo. Requiere descarga inclinada suave combinada con movimientos pequeños y conscientes cada día.",
    heritageBadge: "Operando Continuamente Desde 1996",
    heritageHeading: "30 Años de Artesanía Espinal Comprobada — Nacida de una Recuperación Personal",
    founderSummary: "Tras décadas entrenando remeros de élite, Vyacheslav Evminov sufrió una grave lesión discal lumbar a fines de los 80. Rechazando cirugía invasiva, diseñó una tabla inclinada elástica de pino para descargar suavemente sus vértebras y reentrenar los estabilizadores profundos, inaugurando el Centro Evminov en Kyiv en 1996.",
    timeline: [
      { year: "1970–1988", title: "Entrenamiento de Remo de Élite", desc: "Formó atletas nacionales e internacionales de remo académico en Ucrania." },
      { year: "1989–1995", title: "Recuperación Personal y Prototipo", desc: "Creó la tabla laminada de pino resonante y carro deslizante para su propia rehabilitación." },
      { year: "1996", title: "Fundación del Centro de Kyiv", desc: "Abrió el Centro insignia Evminov en la calle Kostolna, Kyiv." },
      { year: "1999–2005", title: "Patentes Internacionales", desc: "Obtuvo la Patente EE. UU. 6,869,387 B2, Patente Europea EP 1 038 512 B1 y WIPO PCT." },
    ],
    ctaCenters: "Ver Nuestros Centros e Historia",
    ctaPortal: "Abrir Portal del Paciente",
    mosaicLabels: [
      "Sala Insignia de Kyiv (1996)",
      "Calibración Certificada de Ángulo",
      "Acondicionamiento Guiado",
      "Biomecánica del Espacio Discal",
      "Cuidado Espinal Diario en Casa",
      "Entrenamiento Postural Simétrico",
      "Elongación Corporal Tranquila",
      "30 Años Probados en Estudios",
    ],
    onboardingBadge: "Incluido Gratis con Cada Tabla",
    onboardingHeading: "Protocolo Guiado de Acondicionamiento Espinal de 30 Días",
    onboardingSub: "Nunca estará adivinando. Siga nuestra rutina progresiva de 3 etapas en su Portal del Paciente gratuito con temporizadores y videos paso a paso.",
    onboardingCta: "Ver Rastreador Interactivo 30 Días",
    phases: [
      {
        phase: "Fase 1 • Días 1–7",
        duration: "8–10 Min / Día",
        angle: "10°–15°",
        title: "Descompresión Suave y Aclimatación",
        desc: "La descarga inclinada suave calma los músculos paravertebrales tensos sin espasmos defensivos.",
        bullets: [
          "Elongación supina pasiva (4–5 min)",
          "Liberación cervical suave 8°–10° con Lazo de Glisson",
          "Respiración diafragmática lenta y microdeslizamientos",
        ],
      },
      {
        phase: "Fase 2 • Días 8–14",
        duration: "10–12 Min / Día",
        angle: "15°–20°",
        title: "Activación de Estabilizadores Profundos",
        desc: "Aumento gradual del ángulo combinado con pequeños movimientos isométricos que despiertan el multífido.",
        bullets: [
          "Deslizamientos unilaterales de talón e isquiotibiales",
          "Apertura torácica para postura de escritorio",
          "Activación controlada de core de baja amplitud",
        ],
      },
      {
        phase: "Fase 3 • Días 15–30+",
        duration: "12–15 Min / Día",
        angle: "18°–28°",
        title: "Postura Funcional y Mantenimiento de por Vida",
        desc: "Construya una armadura de core duradera para que el trabajo, los viajes y el deporte sean cómodos.",
        bullets: [
          "Articulación espinal completa y circuitos de core",
          "Rutinas de descarga axial post-entrenamiento",
          "Hábito sencillo de 3–5× por semana",
        ],
      },
    ],
  },
  fr: {
    founderName: "Vyacheslav Volodymyrovych Evminov",
    founderTitle: "Inventeur de la Méthode Evminov • Entraîneur Émérite d'Aviron",
    founderQuote: "La santé de la colonne ne s'obtient ni par des craquements violents ni en se pendant tête en bas. Elle exige une décharge inclinée douce associée à des micro-mouvements quotidiens.",
    heritageBadge: "En Activité Continue Depuis 1996",
    heritageHeading: "30 Ans de Savoir-Faire Vertébral — Né d'une Guérison Personnelle",
    founderSummary: "Après des décennies à entraîner des rameurs d'élite, Vyacheslav Evminov a subi un grave traumatisme lombaire à la fin des années 80. Refusant la chirurgie lourde, il a conçu une planche élastique en pin pour décompresser ses vertèbres et rééduquer ses stabilisateurs, avant d'ouvrir le Centre Evminov à Kyiv en 1996.",
    timeline: [
      { year: "1970–1988", title: "Entraînement d'Aviron d'Élite", desc: "A formé des athlètes nationaux et internationaux d'aviron en Ukraine." },
      { year: "1989–1995", title: "Récupération & Prototype", desc: "A conçu la planche en pin lamellé résonant et le chariot coulissant pour sa propre rééducation." },
      { year: "1996", title: "Fondation du Centre de Kyiv", desc: "Ouverture du Centre historique Evminov rue Kostolna à Kyiv." },
      { year: "1999–2005", title: "Brevets Internationaux", desc: "Obtention du Brevet US 6,869,387 B2, Brevet Européen EP 1 038 512 B1 et WIPO PCT." },
    ],
    ctaCenters: "Découvrir Nos Centres & Histoire",
    ctaPortal: "Ouvrir le Portail Patient",
    mosaicLabels: [
      "Salle Historique de Kyiv (1996)",
      "Calibration Certifiée d'Angle",
      "Séance Guidée du Dos",
      "Biomécanique de l'Espace Discal",
      "Soin Quotidien à Domicile",
      "Entraînement Postural Équilibré",
      "Élongation Calme Complète",
      "30 Ans Éprouvés en Studio",
    ],
    onboardingBadge: "Inclus Gratuitement Avec Chaque Planche",
    onboardingHeading: "Le Protocole Guidé de Conditionnement sur 30 Jours",
    onboardingSub: "Ne devinez jamais quoi faire. Suivez notre progression en 3 phases dans votre Portail Patient gratuit avec minuteur et vidéos.",
    onboardingCta: "Voir le Suivi Interactif 30 Jours",
    phases: [
      {
        phase: "Phase 1 • Jours 1–7",
        duration: "8–10 Min / Jour",
        angle: "10°–15°",
        title: "Décompression Douce & Acclimatation",
        desc: "La décharge à faible angle apaise les muscles paravertébraux sans contraction réflexe.",
        bullets: [
          "Élongation dorsale passive (4–5 min)",
          "Relâchement cervical doux 8°–10° avec boucle de Glisson",
          "Respiration diaphragmatique & micro-bascules pelviennes",
        ],
      },
      {
        phase: "Phase 2 • Jours 8–14",
        duration: "10–12 Min / Jour",
        angle: "15°–20°",
        title: "Activation des Stabilisateurs Profonds",
        desc: "Augmentation progressive de l'angle associée à des micro-mouvements réveillant le multifide.",
        bullets: [
          "Glissés unilatéraux et alignement des ischios",
          "Ouverture thoracique pour posture de bureau",
          "Gainage profond contrôlé à faible amplitude",
        ],
      },
      {
        phase: "Phase 3 • Jours 15–30+",
        duration: "12–15 Min / Jour",
        angle: "18°–28°",
        title: "Posture Fonctionnelle & Entretien à Vie",
        desc: "Construisez un soutien musculaire durable pour le travail, les voyages et le sport.",
        bullets: [
          "Articulation vertébrale complète & circuits gainage",
          "Routines de décharge axiale post-entraînement",
          "Habitude simple 3 à 5× par semaine",
        ],
      },
    ],
  },
  uk: {
    founderName: "В'ячеслав Володимирович Євмінов",
    founderTitle: "Винахідник Методики Євмінова • Заслужений Тренер з Веслування",
    founderQuote: "Здоров'я хребта не досягається різкими хрустами чи висом головою вниз. Потрібне м'яке похиле розвантаження у поєднанні з малими усвідомленими рухами щодня.",
    heritageBadge: "Безперервна Робота з 1996 Року",
    heritageHeading: "30 Років Перевіреної Майстерності — Народженої з Особистого Одужання",
    founderSummary: "Після десятиліть тренування елітних веслувальників В'ячеслав Євмінов отримав тяжку травму попереку наприкінці 1980-х. Відмовившись від ризикованої операції, він створив пружну похилу соснову дошку для м'якого розвантаження хребців і зміцнення глибоких стабілізаторів, запатентував винахід і відкрив Центр Євмінова у Києві у 1996 році.",
    timeline: [
      { year: "1970–1988", title: "Тренер Елітного Веслування", desc: "Готував національних та міжнародних чемпіонів з академічного веслування в Україні." },
      { year: "1989–1995", title: "Власне Відновлення та Прототип", desc: "Спроєктував пружну клеєну соснову дошку й рухому каретку для власної реабілітації." },
      { year: "1996", title: "Заснування Центру в Києві", desc: "Відкрито флагманський Центр Євмінова на вул. Костьольній біля Майдану Незалежності." },
      { year: "1999–2005", title: "Міжнародні Патенти", desc: "Отримано патент США 6,869,387 B2, Європейський патент EP 1 038 512 B1 та WIPO PCT." },
    ],
    ctaCenters: "Наші Центри та Повна Історія",
    ctaPortal: "Відкрити Кабінет Пацієнта",
    mosaicLabels: [
      "Київський Флагманський Зал (1996)",
      "Сертифіковане Налаштування Кута",
      "Кероване Відновлення Хребта",
      "Біомеханіка Міжхребцевих Дисків",
      "Щоденний Домашній Догляд",
      "Збалансована Постава",
      "Спокійне Подовження Тіла",
      "30 Років Студійної Практики",
    ],
    onboardingBadge: "Безкоштовно в Комплекті з Кожною Дошкою",
    onboardingHeading: "30-Денний Покроковий Протокол Відновлення Хребта",
    onboardingSub: "Вам не доведеться здогадуватися. Проходьте 3-етапну програму у безкоштовному Кабінеті Пацієнта з таймером, цільовими кутами та відеоінструкціями.",
    onboardingCta: "Переглянути 30-Денний Трекер",
    phases: [
      {
        phase: "Етап 1 • Дні 1–7",
        duration: "8–10 Хв / День",
        angle: "10°–15°",
        title: "М'яка Декомпресія та Адаптація",
        desc: "Розвантаження під малим кутом заспокоює спазмовані м'язи спини без захисного напруження.",
        bullets: [
          "Пасивне подовження на спині (4–5 хв)",
          "Делікатна витяжка шиї 8°–10° з Петлею Гліссона",
          "Діафрагмальне дихання та мікрорухи тазом",
        ],
      },
      {
        phase: "Етап 2 • Дні 8–14",
        duration: "10–12 Хв / День",
        angle: "15°–20°",
        title: "Активація Глибоких Стабілізаторів",
        desc: "Поступове збільшення кута з малими ізометричними рухами пробуджує глибокі м'язи хребта.",
        bullets: [
          "Почергове ковзання п'ятами та вирівнювання",
          "Розкриття грудної клітки для офісної постави",
          "Контрольоване включення глибокого кору",
        ],
      },
      {
        phase: "Етап 3 • Дні 15–30+",
        duration: "12–15 Хв / День",
        angle: "18°–28°",
        title: "Функціональна Постава та Підтримка на Все Життя",
        desc: "Формуйте міцний м'язовий корсет, щоб робота, подорожі й спорт проходили без скутості.",
        bullets: [
          "Повна артикуляція хребта та комплекси кору",
          "Спортивні протоколи розвантаження після залу",
          "Проста звичка 3–5 разів на тиждень",
        ],
      },
    ],
  },
  ru: {
    founderName: "Вячеслав Владимирович Евминов",
    founderTitle: "Изобретатель Методики Евминова • Заслуженный Тренер по Гребле",
    founderQuote: "Здоровье позвоночника не достигается резкими хрустами или висом головой вниз. Нужна мягкая наклонная разгрузка в сочетании с малыми осознанными движениями каждый день.",
    heritageBadge: "Непрерывная Работа с 1996 Года",
    heritageHeading: "30 Лет Проверенного Мастерства — Рождённого из Личного Восстановления",
    founderSummary: "После десятилетий подготовки элитных гребцов Вячеслав Евминов получил тяжёлую травму поясницы в конце 1980-х. Отказавшись от рискованной операции, он создал упругую наклонную сосновую доску для мягкой разгрузки позвонков и укрепления глубоких стабилизаторов, запатентовал изобретение и открыл Центр Евминова в Киеве в 1996 году.",
    timeline: [
      { year: "1970–1988", title: "Тренер Элитной Гребли", desc: "Готовил национальных и международных чемпионов по академической гребле в Украине." },
      { year: "1989–1995", title: "Личное Восстановление и Прототип", desc: "Спроектировал упругую клеёную сосновую доску и каретку для собственной реабилитации." },
      { year: "1996", title: "Основание Центра в Киеве", desc: "Открыт флагманский Центр Евминова на ул. Костёльной рядом с Майданом." },
      { year: "1999–2005", title: "Международные Патенты", desc: "Получены патент США 6,869,387 B2, Европейский патент EP 1 038 512 B1 и WIPO PCT." },
    ],
    ctaCenters: "Наши Центры и Полная История",
    ctaPortal: "Открыть Кабинет Пациента",
    mosaicLabels: [
      "Киевский Флагманский Зал (1996)",
      "Сертифицированная Настройка Угла",
      "Управляемое Восстановление Спины",
      "Биомеханика Межпозвонковых Дисков",
      "Ежедневный Домашний Уход",
      "Сбалансированная Осанка",
      "Спокойное Удлинение Тела",
      "30 Лет Студийной Практики",
    ],
    onboardingBadge: "Бесплатно в Комплекте с Каждой Доской",
    onboardingHeading: "30-Дневный Пошаговый Протокол Восстановления Позвоночника",
    onboardingSub: "Вам не придётся гадать. Проходите 3-этапную программу в бесплатном Кабинете Пациента с таймером, целевыми углами и видеоинструкциями.",
    onboardingCta: "Открыть 30-Дневный Трекер",
    phases: [
      {
        phase: "Этап 1 • Дни 1–7",
        duration: "8–10 Мин / День",
        angle: "10°–15°",
        title: "Мягкая Декомпрессия и Адаптация",
        desc: "Разгрузка под малым углом успокаивает спазмированные мышцы спины без защитного напряжения.",
        bullets: [
          "Пассивное удлинение на спине (4–5 мин)",
          "Деликатная вытяжка шеи 8°–10° с Петлёй Глиссона",
          "Диафрагмальное дыхание и микродвижения тазом",
        ],
      },
      {
        phase: "Этап 2 • Дни 8–14",
        duration: "10–12 Мин / День",
        angle: "15°–20°",
        title: "Активация Глубоких Стабилизаторов",
        desc: "Постепенное увеличение угла с малыми изометрическими движениями пробуждает глубокие мышцы позвоночника.",
        bullets: [
          "Поочерёдное скольжение пятками и выравнивание",
          "Раскрытие грудной клетки для офисной осанки",
          "Контролируемое включение глубокого кора",
        ],
      },
      {
        phase: "Этап 3 • Дни 15–30+",
        duration: "12–15 Мин / День",
        angle: "18°–28°",
        title: "Функциональная Осанка и Поддержка на Всю Жизнь",
        desc: "Создайте прочный мышечный корсет, чтобы работа, поездки и спорт проходили без скованности.",
        bullets: [
          "Полная артикуляция позвоночника и комплексы кора",
          "Спортивные протоколы разгрузки после зала",
          "Простая привычка 3–5 раз в неделю",
        ],
      },
    ],
  },
  de: {
    founderName: "Wjatscheslaw Wolodymyrowytsch Ewminow",
    founderTitle: "Erfinder der Evminov-Methode • Verdienter Rudertrainer",
    founderQuote: "Wirbelsäulengesundheit entsteht nicht durch heftiges Einrenken oder Kopfüberhängen. Sie erfordert sanfte geneigte Entlastung in Verbindung mit kleinen, achtsamen Bewegungen jeden Tag.",
    heritageBadge: "Kontinuierlich im Betrieb seit 1996",
    heritageHeading: "30 Jahre bewährte Wirbelsäulen-Handwerkskunst — geboren aus persönlicher Genesung",
    founderSummary: "Nach Jahrzehnten als Trainer von Spitzenruderern erlitt Wjatscheslaw Ewminow Ende der 1980er-Jahre eine schwere Lendenbandscheiben-Verletzung. Er lehnte eine riskante Versteifungsoperation ab, entwickelte ein elastisches geneigtes Kiefernboard zur sanften Entlastung seiner Wirbel und zum Training der tiefen Stabilisatoren, ließ es international patentieren und eröffnete 1996 das Evminov-Zentrum in Kyjiw.",
    timeline: [
      { year: "1970–1988", title: "Spitzen-Rudertrainer", desc: "Trainierte nationale und internationale Ruderathleten in der Ukraine." },
      { year: "1989–1995", title: "Persönliche Genesung & Prototyp", desc: "Entwickelte das resonante Schichtholz-Kiefernboard und den Gleitschlitten für seine eigene Rehabilitation." },
      { year: "1996", title: "Gründung des Zentrums in Kyjiw", desc: "Eröffnung des Flaggschiff-Evminov-Zentrums in der Kostolna-Straße nahe dem Maidan." },
      { year: "1999–2005", title: "Internationale Patente erteilt", desc: "Erteilung des US-Patents 6,869,387 B2, des Europäischen Patents EP 1 038 512 B1 und WIPO-PCT-Schutz." },
    ],
    ctaCenters: "Unsere Zentren & volle Geschichte",
    ctaPortal: "Patientenportal öffnen",
    mosaicLabels: [
      "Flaggschiff-Halle Kyjiw (seit 1996)",
      "Zertifizierte Winkelkalibrierung",
      "Geführtes Rückentraining",
      "Bandscheiben-Biomechanik",
      "Tägliche Rückenpflege zuhause",
      "Ausgewogenes Haltungstraining",
      "Ruhige Ganzkörper-Streckung",
      "30 Jahre im Studio bewährt",
    ],
    onboardingBadge: "Kostenlos bei jedem Board enthalten",
    onboardingHeading: "Das geführte 30-Tage-Wirbelsäulen-Trainingsprotokoll",
    onboardingSub: "Sie müssen nie raten. Folgen Sie unserer progressiven 3-Phasen-Routine in Ihrem kostenlosen Patientenportal mit Countdown-Timern, Zielwinkeln und Einstiegsvideos.",
    onboardingCta: "Interaktiven 30-Tage-Tracker ansehen",
    phases: [
      {
        phase: "Phase 1 • Tage 1–7",
        duration: "8–10 Min. / Tag",
        angle: "10°–15°",
        title: "Sanfte Dekompression & Eingewöhnung",
        desc: "Entlastung im flachen Winkel beruhigt verspannte Rückenmuskeln und führt sanfte Wirbelsäulenstreckung ohne Schutzspannung ein.",
        bullets: [
          "Passive Streckung in Rückenlage (4–5 Min.)",
          "Sanfte 8°–10° Nackenentlastung mit Glisson-Schlaufe",
          "Ruhige Bauchatmung & sanfte Mikro-Beckenbewegungen",
        ],
      },
      {
        phase: "Phase 2 • Tage 8–14",
        duration: "10–12 Min. / Tag",
        angle: "15°–20°",
        title: "Aktivierung tiefer Stabilisatoren & Multifidus",
        desc: "Schrittweise Winkelsteigerung verbindet sanfte Entlastung mit feinen isometrischen Bewegungen für die tiefen wirbelnahen Muskeln.",
        bullets: [
          "Einseitiges Fersengleiten & Beinrückseiten-Ausrichtung",
          "Brustkorb-Öffnung zum Ausgleich von Bürohaltung",
          "Kontrollierte Core-Aktivierung mit geringer Amplitude",
        ],
      },
      {
        phase: "Phase 3 • Tage 15–30+",
        duration: "12–15 Min. / Tag",
        angle: "18°–28°",
        title: "Funktionale Haltung & lebenslange Pflege",
        desc: "Bauen Sie einen belastbaren Muskelpanzer rund um Ihre Wirbelsäule auf — für entspannten Alltag, Reisen und Sport.",
        bullets: [
          "Vollständige Wirbelsäulen-Artikulation & entlastete Core-Zirkel",
          "Sport-Routinen zur axialen Entlastung nach dem Training",
          "Einfache lebenslange Routine 3–5× pro Woche",
        ],
      },
    ],
  },
  pl: {
    founderName: "Wiaczesław Wołodymyrowycz Jewminow",
    founderTitle: "Twórca Metody Jewminowa • Zasłużony Trener Wioślarstwa",
    founderQuote: "Zdrowia kręgosłupa nie osiąga się gwałtownym nastawianiem ani wiszeniem głową w dół. Wymaga ono łagodnego odciążenia pod kątem połączonego z małymi, świadomymi ruchami każdego dnia.",
    heritageBadge: "Nieprzerwana Działalność od 1996 Roku",
    heritageHeading: "30 Lat Sprawdzonego Rzemiosła — Zrodzonego z Własnego Powrotu do Zdrowia",
    founderSummary: "Po dekadach trenowania elitarnych wioślarzy Wiaczesław Jewminow doznał pod koniec lat 80. poważnego urazu krążków lędźwiowych. Odrzucając ryzykowną operację usztywnienia kręgosłupa, zaprojektował elastyczną, pochyloną płytę z sosny, która łagodnie odciąża kręgi i aktywuje głębokie stabilizatory. Po odzyskaniu pełnej sprawności uzyskał międzynarodowe patenty i otworzył w 1996 roku flagowe Centrum Jewminowa w Kijowie.",
    timeline: [
      { year: "1970–1988", title: "Trener Kadry Wioślarskiej", desc: "Prowadził krajowych i międzynarodowych mistrzów wioślarstwa akademickiego w Ukrainie." },
      { year: "1989–1995", title: "Powrót do Sprawności i Prototyp", desc: "Stworzył wielowarstwową rezonującą deskę sosnową i ruchomą karetkę dla własnej rehabilitacji." },
      { year: "1996", title: "Otwarcie Centrum w Kijowie", desc: "Powstanie flagowego Centrum Jewminowa przy ul. Kostolnej nieopodal Majdanu Niepodległości." },
      { year: "1999–2005", title: "Międzynarodowe Patenty", desc: "Przyznanie patentu USA 6,869,387 B2, patentu europejskiego EP 1 038 512 B1 oraz ochrony WIPO PCT." },
    ],
    ctaCenters: "Odwiedź Nasze Centra i Pełną Historię",
    ctaPortal: "Otwórz Portal Pacjenta",
    mosaicLabels: [
      "Sala Flagowa w Kijowie (od 1996)",
      "Precyzyjna Kalibracja Kąta",
      "Prowadzony Trening Kręgosłupa",
      "Biomechanika Przestrzeni Dysków",
      "Codzienna Pielęgnacja w Domu",
      "Trening Symetrycznej Postawy",
      "Spokojne Wydłużanie Ciała",
      "30 Lat Praktyki w Studiach",
    ],
    onboardingBadge: "Gratis z Każdym Zakupem Deski",
    onboardingHeading: "30-Dniowy Przewodnik Kondycjonowania Kręgosłupa",
    onboardingSub: "Nigdy nie zgadujesz, co robić. Realizuj stopniowy 3-etapowy program w darmowym Portalu Pacjenta z licznikami czasu, docelowymi kątami i filmami instruktażowymi.",
    onboardingCta: "Zobacz Interaktywny Plan 30-Dniowy",
    phases: [
      {
        phase: "Etap 1 • Dni 1–7",
        duration: "8–10 Min / Dzień",
        angle: "10°–15°",
        title: "Łagodna Dekompresja i Adaptacja",
        desc: "Odciążenie pod małym kątem wycisza napięte mięśnie przykręgosłupowe i wprowadza płynne wydłużenie bez obronnego skurczu.",
        bullets: [
          "Bierne wydłużanie na plecach (4–5 min)",
          "Łagodne odciążenie szyi 8°–10° z pętlą Glissona",
          "Spokojny oddech przeponowy i mikroślizgi miednicy",
        ],
      },
      {
        phase: "Etap 2 • Dni 8–14",
        duration: "10–12 Min / Dzień",
        angle: "15°–20°",
        title: "Aktywacja Głębokich Stabilizatorów",
        desc: "Stopniowe zwiększanie kąta łączy delikatną trakcję z drobnymi ruchami izometrycznymi pobudzającymi mięśnie stabilizujące kręgi.",
        bullets: [
          "Jednostronne ślizgi pięt i wyrównanie tyłu uda",
          "Otwarcie klatki piersiowej po pracy biurowej",
          "Kontrolowana aktywacja core o małej amplitudzie",
        ],
      },
      {
        phase: "Etap 3 • Dni 15–30+",
        duration: "12–15 Min / Dzień",
        angle: "18°–28°",
        title: "Funkcjonalna Postawa i Nawyk na Lata",
        desc: "Zbuduj trwały gorset mięśniowy wokół kręgosłupa, aby praca, podróże i sport nie powodowały nawracającej sztywności.",
        bullets: [
          "Pełna artykulacja kręgosłupa i odciążony core",
          "Programy osiowego odciążenia po treningu siłowym",
          "Prosty nawyk podtrzymujący 3–5× w tygodniu",
        ],
      },
    ],
  },
  nl: {
    founderName: "Vjatsjeslav Volodymyrovych Evminov",
    founderTitle: "Uitvinder van de Evminov-methode • Geëerd Roeicoach",
    founderQuote: "Ruggezondheid ontstaat niet door hard kraken of ondersteboven hangen. Het vraagt om milde hellende decompressie in combinatie met kleine, bewuste bewegingen elke dag.",
    heritageBadge: "Doorlopend Actief sinds 1996",
    heritageHeading: "30 Jaar Bewezen Vakmanschap — Geboren uit Persoonlijk Herstel",
    founderSummary: "Na decennia als coach van toproeiers liep Vjatsjeslav Evminov eind jaren tachtig een ernstige lendenwervelblessure op. Hij weigerde een risicovolle fusieoperatie, ontwierp een veerkrachtig hellend grenen bord om zijn wervels zacht te ontlasten en diepe stabilisatoren te hertrainen, patenteerde het internationaal en opende in 1996 het eerste Evminov Centrum in Kyiv.",
    timeline: [
      { year: "1970–1988", title: "Topsport Roeicoach", desc: "Trainde nationale en internationale academische roeiers in Oekraïne." },
      { year: "1989–1995", title: "Persoonlijk Herstel & Prototype", desc: "Ontwikkelde het veerkrachtige gelamineerde grenen bord en de glijslede voor zijn eigen revalidatie." },
      { year: "1996", title: "Evminov Centrum Kyiv Opgericht", desc: "Opening van het vlaggenschipcentrum in de Kostolna-straat nabij Maidan Nezalezhnosti." },
      { year: "1999–2005", title: "Internationale Patenten Verleend", desc: "Toekenning van VS-patent 6,869,387 B2, Europees patent EP 1 038 512 B1 en WIPO PCT-bescherming." },
    ],
    ctaCenters: "Bezoek Onze Centra & Volledige Verhaal",
    ctaPortal: "Open Patiëntenportaal",
    mosaicLabels: [
      "Vlaggenschipzaal Kyiv (sinds 1996)",
      "Gekalibreerde Hoekinstelling",
      "Begeleide Rugconditionering",
      "Biomechanica van Tussenwervelruimte",
      "Dagelijkse Rugzorg Thuis",
      "Gebalanceerde Houdingstraining",
      "Rustige Lichaamsverlenging",
      "30 Jaar Bewezen in Studio's",
    ],
    onboardingBadge: "Gratis Meegeleverd Bij Elk Bord",
    onboardingHeading: "Het 30-Daagse Begeleide Rugconditioneringsprotocol",
    onboardingSub: "U hoeft nooit te gissen. Volg onze opbouwende 3-fasenroutine in uw gratis Patiëntenportaal met timers, streefhoeken en startvideo's.",
    onboardingCta: "Bekijk Interactieve 30-Dagen Tracker",
    phases: [
      {
        phase: "Fase 1 • Dagen 1–7",
        duration: "8–10 Min / Dag",
        angle: "10°–15°",
        title: "Milde Decompressie & Gewenning",
        desc: "Ontlasting op lage hoek kalmeert gespannen rugspieren en introduceert soepele wervelkolomverlenging zonder spierverkramping.",
        bullets: [
          "Passieve verlenging in rugligging (4–5 min)",
          "Milde nekontlasting op 8°–10° met Glisson-neklus",
          "Rustige buikademhaling & micro-bekkenbewegingen",
        ],
      },
      {
        phase: "Fase 2 • Dagen 8–14",
        duration: "10–12 Min / Dag",
        angle: "15°–20°",
        title: "Activatie van Diepe Stabilisatoren",
        desc: "Geleidelijke hoekopbouw combineert zachte tractie met fijne isometrische bewegingen die diepe wervelspieren activeren.",
        bullets: [
          "Enkelzijdige hielglijbewegingen & hamstring-uitlijning",
          "Borstkasopening ter compensatie van bureauwerk",
          "Gecontroleerde core-activatie met kleine amplitude",
        ],
      },
      {
        phase: "Fase 3 • Dagen 15–30+",
        duration: "12–15 Min / Dag",
        angle: "18°–28°",
        title: "Functionele Houding & Levenslang Onderhoud",
        desc: "Bouw een sterk spiercorset rond uw wervelkolom op zodat werk, reizen en sporten soepel blijven zonder terugkerende stijfheid.",
        bullets: [
          "Volledige wervelarticulatie & onbelaste core-circuits",
          "Axiale herstelroutines na krachttraining",
          "Eenvoudige onderhoudsgewoonte 3–5× per week",
        ],
      },
    ],
  },
};

export interface MountingCraftCopy {
  badge: string;
  heading: string;
  subtitle: string;
  opt1Badge: string;
  opt1Tag: string;
  opt1Title: string;
  opt1Desc: string;
  opt1Bullets: [string, string, string];
  opt2Badge: string;
  opt2Tag: string;
  opt2Title: string;
  opt2Desc: string;
  opt2Bullets: [string, string, string];
  opt2Cta: string;
  hwEyebrow: string;
  hwHeading: string;
  hwPortalLink: string;
  gallery: Array<{ badge: string; title: string; desc: string }>;
}

const BASE_MOUNTING_CRAFTSMANSHIP_COPY: Record<Locale, MountingCraftCopy> = {
  en: {
    badge: "Engineered for US & Canadian Homes",
    heading: "15-Minute Mounting on 16\" US Wall Studs — Or Zero-Drill Apartment Stand",
    subtitle: "Whether you own a house with drywall studs or rent an apartment where drilling isn't allowed, setting up your Evminov station takes minutes and folds flat to just 2.4 inches.",
    opt1Badge: "Option 1 • Included Free",
    opt1Tag: "Folds to 2.4\" Flat",
    opt1Title: "Single 16-Inch Wood Stud Wall Mount",
    opt1Desc: "Every US order includes our heavy-duty steel wall anchor kit engineered specifically for standard North American 16\" on-center drywall wood studs (plus masonry anchors for brick/concrete).",
    opt1Bullets: [
      "Only one solid 2×4 wood stud required (78\"–86\" anchor height)",
      "Installs in ~15 minutes with a stud finder and basic power drill",
      "Rated 400+ lbs pull strength — folds upright behind a bedroom or office door",
    ],
    opt2Badge: IS_CANADA
      ? "Option 2 • Renters & Condos ($395 CAD)"
      : "Option 2 • Renters & Apartments ($275)",
    opt2Tag: "Zero Wall Holes",
    opt2Title: "Demountable Free-Standing Ladder Stand",
    opt2Desc: "Protect your security deposit with our freestanding kiln-dried beech & steel ladder frame. Supports full 8°–90° board angles with zero screws in your wall.",
    opt2Bullets: [
      "Assembles & disassembles in 3 minutes with tool-free safety pins",
      "Non-marking rubberized pads protect hardwood, tile, and carpet",
      "Compact <3.5 sq ft floor footprint rated up to 350 lbs",
    ],
    opt2Cta: "Inspect No-Drill Stand Specs",
    hwEyebrow: "Inside the Hardware",
    hwHeading: "Patented Multi-Layer Carpathian Pine & Aircraft-Alloy Construction",
    hwPortalLink: "Open Interactive 16\" Mounting Checklist in Patient Portal",
    gallery: [
      { badge: "Timber Selection", title: "Kiln-Dried Carpathian Pine", desc: "Sustainably harvested, multi-layer laminated Carpathian pine in Light Natural Pine or Dark Walnut finish engineered to flex smoothly without warping." },
      { badge: "Dual Safety Lock", title: "Aircraft-Alloy Carriage & Steel Pin", desc: "Zero-slip steel pin lock adjusts height in 5 seconds and holds firmly up to 330 lbs on Wide models." },
      { badge: "2.4\" Slim Fold", title: "Water-Based Satin Interior Finish", desc: "Odor-free hypoallergenic wood finish blends cleanly into bedrooms, offices, and rehab studios." },
      { badge: "Ergonomic Grip", title: "Cushioned Multi-Position Grips", desc: "Two grip height levels let users relax shoulders completely during gentle supine elongation." },
      { badge: "Quick Attachment", title: "Tool-Free Foot Sleeve Mounting", desc: "Slide soft cushioned foot sleeves onto the lower carriage bars in seconds without wrenches." },
      { badge: "Athletic Option", title: "Controlled -25° Reverse Unloading", desc: "Supports mild controlled reverse stretches for conditioned athletes without extreme 90° hanging." },
      { badge: "Zero Pinch", title: "Zero-Pinch High-Density Padding", desc: "Soft foam-wrapped contact points protect ankles and insteps during core and mobility drills." },
      { badge: "400+ lb Rated", title: "US 16\" Wood Stud Wall Bracket", desc: "Included lag-bolt kit anchors securely into a single standard US drywall wood stud in ~15 minutes." },
    ],
  },
  es: {
    badge: "Diseñado para Hogares de EE. UU. y Canadá",
    heading: "Montaje en 15 Minutos en Vigas de 16\" — O Soporte Sin Taladro para Departamentos",
    subtitle: "Sea propietario con tablaroca o inquilino sin permiso para perforar, su estación Evminov se instala en minutos y se pliega a solo 6 cm.",
    opt1Badge: "Opción 1 • Incluida Gratis",
    opt1Tag: "Se Pliega a 6 cm",
    opt1Title: "Montaje en Una Viga de Madera de 16\"",
    opt1Desc: "Cada pedido incluye nuestro kit de anclaje de acero para vigas estándar norteamericanas de 16\" (más tacos para ladrillo u hormigón).",
    opt1Bullets: [
      "Solo requiere una viga sólida de madera 2×4 (altura 2,0–2,2 m)",
      "Se instala en ~15 minutos con detector de vigas y taladro básico",
      "Resistencia >180 kg — se pliega detrás de la puerta del dormitorio u oficina",
    ],
    opt2Badge: IS_CANADA
      ? "Opción 2 • Inquilinos ($395 CAD)"
      : "Opción 2 • Inquilinos ($275)",
    opt2Tag: "Cero Agujeros",
    opt2Title: "Soporte Independiente Desmontable",
    opt2Desc: "Proteja su depósito de alquiler con nuestra estructura independiente de haya y acero para ángulos de 8°–90° sin un solo tornillo en la pared.",
    opt2Bullets: [
      "Se arma y desarma en 3 minutos con pasadores sin herramientas",
      "Almohadillas antideslizantes protegen madera, cerámica y alfombra",
      "Compacto (<0,33 m²) con capacidad de hasta 160 kg (350 lb)",
    ],
    opt2Cta: "Ver Especificaciones del Soporte",
    hwEyebrow: "Dentro del Equipo",
    hwHeading: "Pino de los Cárpatos Multicapa Patentado y Aleación Aeronáutica",
    hwPortalLink: "Abrir Lista de Montaje 16\" en el Portal",
    gallery: [
      { badge: "Madera Selecta", title: "Pino de los Cárpatos Secado al Horno", desc: "Madera laminada multicapa en Pino Claro u Oscuro diseñada para flexionar suavemente sin deformarse." },
      { badge: "Bloqueo Doble", title: "Carro de Aleación y Pasador de Acero", desc: "Ajuste en 5 segundos con soporte firme hasta 150 kg en modelos Wide." },
      { badge: "Perfil 6 cm", title: "Acabado Satinado al Agua", desc: "Acabado hipoalergénico sin olor que combina con cualquier dormitorio u oficina." },
      { badge: "Agarre Suave", title: "Empuñaduras Acolchadas Multinivel", desc: "Dos niveles de agarre relajan completamente los hombros." },
      { badge: "Montaje Rápido", title: "Fundas de Pie Sin Herramientas", desc: "Deslice las fundas acolchadas en segundos sin llaves." },
      { badge: "Opción Atlética", title: "Descarga Inversa Controlada -25°", desc: "Estiramiento inverso suave para atletas sin colgar a 90°." },
      { badge: "Sin Pellizcos", title: "Espuma de Alta Densidad", desc: "Protege tobillos y empeines durante rutinas de core y movilidad." },
      { badge: "+180 kg", title: "Soporte de Pared para Viga 16\"", desc: "Incluye pernos de anclaje para instalación segura en ~15 minutos." },
    ],
  },
  fr: {
    badge: "Conçu pour les Maisons US, Canada & Europe",
    heading: "Fixation en 15 Minutes sur Montant 16\" — Ou Support Sans Perçage",
    subtitle: "Propriétaire ou locataire sans droit de percer, votre station Evminov s'installe en quelques minutes et se replie à 6 cm.",
    opt1Badge: "Option 1 • Incluse Gratuitement",
    opt1Tag: "Pliage Plat 6 cm",
    opt1Title: "Fixation Murale sur Un Montant Bois 16\"",
    opt1Desc: "Chaque commande inclut notre kit acier haute résistance pour montants bois 16\" (plus chevilles béton/brique).",
    opt1Bullets: [
      "Un seul montant bois 2×4 requis (hauteur 2,0–2,2 m)",
      "Installation en ~15 minutes avec détecteur et perceuse simple",
      "Résistance >180 kg — se replie derrière une porte",
    ],
    opt2Badge: IS_CANADA
      ? "Option 2 • Locataires (395 $ CAD)"
      : "Option 2 • Locataires (275 $)",
    opt2Tag: "Zéro Perçage",
    opt2Title: "Support Autoportant Démontable",
    opt2Desc: "Préservez votre caution avec notre cadre autoportant hêtre & acier couvrant 8°–90° sans aucun trou au mur.",
    opt2Bullets: [
      "Montage et démontage en 3 minutes sans outil",
      "Patins antidérapants protégeant parquet, carrelage et moquette",
      "Emprise compacte (<0,33 m²) jusqu'à 160 kg",
    ],
    opt2Cta: "Voir la Fiche du Support Sans Perçage",
    hwEyebrow: "Conception Artisanale",
    hwHeading: "Pin des Carpates Multicouche Breveté & Alliage Aéronautique",
    hwPortalLink: "Ouvrir la Check-list de Montage dans le Portail",
    gallery: [
      { badge: "Bois Sélectionné", title: "Pin des Carpates Séché au Four", desc: "Pin lamellé multicouche en finition Claire ou Foncée offrant une flexion souple et durable." },
      { badge: "Double Sécurité", title: "Chariot Alliage & Goupille Acier", desc: "Réglage en 5 secondes, résistant jusqu'à 150 kg en version Wide." },
      { badge: "Profil 6 cm", title: "Finition Satinée à l'Eau", desc: "Finition hypoallergénique sans odeur adaptée aux intérieurs." },
      { badge: "Prise Ergonomique", title: "Poignées Matelassées Multi-Positions", desc: "Deux hauteurs de prise pour relâcher totalement les épaules." },
      { badge: "Fixation Rapide", title: "Manchons de Pied Sans Outil", desc: "Glissez les manchons doux en quelques secondes." },
      { badge: "Option Sport", title: "Décharge Inversée Douce -25°", desc: "Étirement inversé modéré pour sportifs sans suspension à 90°." },
      { badge: "Zéro Pincement", title: "Mousse Haute Densité", desc: "Protège chevilles et coups-de-pied pendant le gainage." },
      { badge: "180+ kg", title: "Équerre Murale Montant 16\"", desc: "Kit de tire-fonds inclus pour montage en ~15 minutes." },
    ],
  },
  uk: {
    badge: "Спроєктовано для Будинків США, Канади та ЄС",
    heading: "Монтаж за 15 Хвилин у Стійку 16\" — Або Підлогова Стійка без Свердління",
    subtitle: "Власний будинок із гіпсокартоном чи орендована квартира без свердління стін — встановлення займає лічені хвилини, а в складеному вигляді дошка має товщину всього 6 см.",
    opt1Badge: "Варіант 1 • Входить Безкоштовно",
    opt1Tag: "Складається до 6 см",
    opt1Title: "Кріплення в Одну Дерев'яну Стійку 16\"",
    opt1Desc: "Кожне замовлення включає посилений сталевий кронштейн для стандартних американських стійок 16\" (та анкери для цегли/бетону).",
    opt1Bullets: [
      "Потрібна лише одна дерев'яна стійка 2×4 (висота 200–220 см)",
      "Монтаж за ~15 хвилин звичайним дрилем і детектором стійок",
      "Запас міцності 180+ кг — складається за дверима спальні чи офісу",
    ],
    opt2Badge: IS_CANADA
      ? "Варіант 2 • Для Орендарів ($395 CAD)"
      : "Варіант 2 • Для Орендарів ($275)",
    opt2Tag: "Нуль Отворів",
    opt2Title: "Розбірна Підлогова Стійка-Драбинка",
    opt2Desc: "Збережіть депозит за оренду з окремою стійкою з бука та сталі: повний діапазон 8°–90° без жодного шурупа в стіні.",
    opt2Bullets: [
      "Збирається та розбирається за 3 хвилини без інструментів",
      "Гумові накладки захищають паркет, плитку та килим",
      "Компактна площа <0,33 м², навантаження до 160 кг (350 lb)",
    ],
    opt2Cta: "Переглянути Характеристики Стійки",
    hwEyebrow: "Усередині Конструкції",
    hwHeading: "Запатентована Багатошарова Карпатська Сосна та Авіасплав",
    hwPortalLink: "Відкрити Чек-лист Монтажу 16\" у Кабінеті",
    gallery: [
      { badge: "Відбір Деревини", title: "Карпатська Сосна Камерної Сушки", desc: "Багатошарова клеєна сосна у світлому та темному лаку для плавної амортизації без деформації." },
      { badge: "Подвійний Замок", title: "Каретка з Авіасплаву та Сталевий Штифт", desc: "Фіксація висоти за 5 секунд, витримує до 150 кг на Широкій моделі." },
      { badge: "Профіль 6 см", title: "Сатинове Покриття на Водній Основі", desc: "Гіпоалергенний лак без запаху гармонійно пасує до спальні чи кабінету." },
      { badge: "Ергономіка", title: "М'які Дворівневі Ручки Каретки", desc: "Два рівні хвату дозволяють повністю розслабити плечі під час витяжки." },
      { badge: "Швидкий Монтаж", title: "М'які Фіксатори Ніг без Інструментів", desc: "Одягаються на нижні перекладини каретки за секунди без ключів." },
      { badge: "Спорт-Опція", title: "Контрольована Зворотна Витяжка -25°", desc: "Делікатне зворотне розвантаження для підготовлених атлетів без 90° вису." },
      { badge: "Без Тиску", title: "Піна Високої Щільності", desc: "М'які накладки захищають щиколотки під час вправ на кор та мобільність." },
      { badge: "180+ кг", title: "Сталевий Кронштейн для Стійки 16\"", desc: "Гвинти-глухарі в комплекті забезпечують надійний монтаж за ~15 хвилин." },
    ],
  },
  ru: {
    badge: "Спроектировано для Домов США, Канады и ЕС",
    heading: "Монтаж за 15 Минут в Стойку 16\" — Или Напольная Стойка без Сверления",
    subtitle: "Собственный дом с гипсокартоном или арендованная квартира без сверления стен — установка занимает минуты, а в сложенном виде доска занимает всего 6 см.",
    opt1Badge: "Вариант 1 • Входит Бесплатно",
    opt1Tag: "Складывается до 6 см",
    opt1Title: "Крепление в Одну Деревянную Стойку 16\"",
    opt1Desc: "Каждый заказ включает усиленный стальной кронштейн для стандартных американских стоек 16\" (и анкеры для кирпича/бетона).",
    opt1Bullets: [
      "Нужна всего одна деревянная стойка 2×4 (высота 200–220 см)",
      "Монтаж за ~15 минут обычной дрелью и детектором стоек",
      "Запас прочности 180+ кг — складывается за дверью спальни или офиса",
    ],
    opt2Badge: IS_CANADA
      ? "Вариант 2 • Для Арендаторов ($395 CAD)"
      : "Вариант 2 • Для Арендаторов ($275)",
    opt2Tag: "Ноль Отверстий",
    opt2Title: "Разборная Напольная Стойка-Лестница",
    opt2Desc: "Сохраните депозит за аренду с отдельной стойкой из бука и стали: полный диапазон 8°–90° без единого шурупа в стене.",
    opt2Bullets: [
      "Собирается и разбирается за 3 минуты без инструментов",
      "Резиновые накладки защищают паркет, плитку и ковёр",
      "Компактная площадь <0,33 м², нагрузка до 160 кг (350 lb)",
    ],
    opt2Cta: "Посмотреть Характеристики Стойки",
    hwEyebrow: "Внутри Конструкции",
    hwHeading: "Запатентованная Многослойная Карпатская Сосна и Авиасплав",
    hwPortalLink: "Открыть Чек-лист Монтажа 16\" в Кабинете",
    gallery: [
      { badge: "Отбор Древесины", title: "Карпатская Сосна Камерной Сушки", desc: "Многослойная клеёная сосна в светлом и тёмном лаке для плавной амортизации без деформации." },
      { badge: "Двойной Замок", title: "Каретка из Авиасплава и Стальной Штифт", desc: "Фиксация высоты за 5 секунд, выдерживает до 150 кг на Широкой модели." },
      { badge: "Профиль 6 см", title: "Сатиновое Покрытие на Водной Основе", desc: "Гипоаллергенный лак без запаха гармонично вписывается в спальню или кабинет." },
      { badge: "Эргономика", title: "Мягкие Двухуровневые Рукояти", desc: "Два уровня хвата позволяют полностью расслабить плечи при вытяжке." },
      { badge: "Быстрый Монтаж", title: "Мягкие Фиксаторы Ног без Инструментов", desc: "Надеваются на нижние перекладины каретки за секунды без ключей." },
      { badge: "Спорт-Опция", title: "Контролируемая Обратная Вытяжка -25°", desc: "Деликатная обратная разгрузка для подготовленных атлетов без 90° виса." },
      { badge: "Без Давления", title: "Пена Высокой Плотности", desc: "Мягкие накладки защищают лодыжки при упражнениях на кор и подвижность." },
      { badge: "180+ кг", title: "Стальной Кронштейн для Стойки 16\"", desc: "Винты-глухари в комплекте обеспечивают надёжный монтаж за ~15 минут." },
    ],
  },
  de: {
    badge: "Entwickelt für US- & europäische Wohnungen",
    heading: "15-Minuten-Montage an 16\"-US-Holzständern — oder bohrfreier Wohnungsständer",
    subtitle: "Ob Eigenheim mit Trockenbau-Holzständern oder Mietwohnung ohne Bohrerlaubnis: Ihre Evminov-Station ist in Minuten einsatzbereit und klappt auf nur 6 cm flach zusammen.",
    opt1Badge: "Option 1 • Kostenlos enthalten",
    opt1Tag: "Klappt auf 6 cm",
    opt1Title: "Wandmontage an einem 16\"-Holzständer",
    opt1Desc: "Jede US-Bestellung enthält unser hochfestes Stahl-Wandanker-Set für nordamerikanische 16\"-Trockenbau-Holzständer (sowie Dübel für Ziegel/Beton).",
    opt1Bullets: [
      "Nur ein massiver 2×4-Holzständer nötig (Ankerhöhe 2,0–2,2 m)",
      "Montage in ~15 Minuten mit Balkensucher und normalem Akkuschrauber",
      "Geprüft für >180 kg Zugkraft — klappt aufrecht hinter eine Schlafzimmer- oder Bürotür",
    ],
    opt2Badge: IS_CANADA
      ? "Option 2 • Mieter & Condos ($395 CAD)"
      : "Option 2 • Mieter & Wohnungen ($275)",
    opt2Tag: "Null Bohrlöcher",
    opt2Title: "Zerlegbarer freistehender Leiterständer",
    opt2Desc: "Schützen Sie Ihre Mietkaution mit unserem freistehenden Buchen- & Stahl-Leiterrahmen. Unterstützt volle 8°–90°-Winkel ganz ohne Schrauben in der Wand.",
    opt2Bullets: [
      "Auf- und Abbau in 3 Minuten dank werkzeugloser Sicherungsbolzen",
      "Rutschfeste, nicht abfärbende Gummipads schützen Parkett, Fliesen und Teppich",
      "Kompakte Stellfläche <0,33 m², belastbar bis 350 lbs (160 kg)",
    ],
    opt2Cta: "Daten des bohrfreien Ständers ansehen",
    hwEyebrow: "Im Inneren der Konstruktion",
    hwHeading: "Patentierte Mehrschicht-Karpaten-Kiefer & Luftfahrt-Aluminium",
    hwPortalLink: "Interaktive 16\"-Montage-Checkliste im Patientenportal öffnen",
    gallery: [
      { badge: "Holzauswahl", title: "Kammergetrocknete Karpaten-Kiefer", desc: "Nachhaltig geerntetes Schichtholz in Naturkiefer Hell oder Nussbaum Dunkel, konstruiert für sanfte Federung ohne Verziehen." },
      { badge: "Doppelsicherung", title: "Aluminium-Schlitten & Stahlbolzen", desc: "Rutschfester Stahlstift verstellt die Höhe in 5 Sekunden und trägt bis 330 lbs bei Wide-Modellen." },
      { badge: "6 cm flach", title: "Seidenmatte Wasserlack-Oberfläche", desc: "Geruchsfreie, hypoallergene Holzveredelung passt dezent in Schlafzimmer, Büro und Studio." },
      { badge: "Ergonomie", title: "Gepolsterte Mehrpositions-Griffe", desc: "Zwei Griffhöhen lassen die Schultern bei sanfter Rückenlage-Streckung vollständig entspannen." },
      { badge: "Schnellmontage", title: "Werkzeuglose Fußpolster-Montage", desc: "Weiche Fußpolster lassen sich in Sekunden ohne Werkzeug auf die unteren Holme schieben." },
      { badge: "Sport-Option", title: "Kontrollierte -25° Umkehr-Entlastung", desc: "Ermöglicht moderate kontrollierte Umkehrdehnungen für trainierte Sportler ohne extremes 90°-Hängen." },
      { badge: "Kein Drücken", title: "Hochdichte Komfort-Polsterung", desc: "Weich ummantelte Kontaktpunkte schützen Knöchel und Spann bei Core- und Mobilitätsübungen." },
      { badge: "180+ kg", title: "US-16\"-Holzständer-Wandhalterung", desc: "Inklusive Schwerlast-Schrauben-Set für sichere Verankerung in ~15 Minuten." },
    ],
  },
  pl: {
    badge: "Zaprojektowana do Domów w UE, USA i Kanadzie",
    heading: "15-Minutowy Montaż na Ścianie — lub Stojak Wolnostojący Bez Wiercenia",
    subtitle: "Niezależnie od tego, czy masz ściany murowane w Polsce, płyty g-k na belkach 16\" w USA, czy wynajmujesz mieszkanie bez zgody na wiercenie — montaż zajmuje minuty, a deska składa się do zaledwie 6 cm.",
    opt1Badge: "Opcja 1 • Gratis w Zestawie",
    opt1Tag: "Składa się do 6 cm",
    opt1Title: "Uchwyt Ścienny (Beton / Cegła / Belki 16\")",
    opt1Desc: "Każdy zestaw zawiera wytrzymały stalowy uchwyt ścienny dopasowany zarówno do europejskich ścian murowanych (z kołkami), jak i amerykańskich belek 16\".",
    opt1Bullets: [
      "Wystarczy pojedyncza solidna belka 2×4 lub ściana z cegły/betonu (wysokość 2,0–2,2 m)",
      "Montaż w ok. 15 minut standardową wiertarką",
      "Wytrzymałość >180 kg — składa się pionowo za drzwiami sypialni lub gabinetu",
    ],
    opt2Badge: IS_CANADA
      ? "Opcja 2 • Najemcy i Condo ($395 CAD)"
      : "Opcja 2 • Najemcy i Mieszkania ($275)",
    opt2Tag: "Zero Dziur w Ścianie",
    opt2Title: "Rozkładany Stojak Wolnostojący (Drabinka)",
    opt2Desc: "Chroń swoją kaucję i ściany dzięki wolnostojącej ramie ze suszonego drewna bukowego i stali. Obsługuje pełny zakres kątów 8°–90° bez ani jednego wkrętu w ścianie.",
    opt2Bullets: [
      "Składa i rozkłada się w 3 minuty dzięki beznarzędziowym bolcom blokującym",
      "Niebrudzące gumowe stopki chronią parkiet, płytki i wykładzinę",
      "Kompaktowa podstawa (<0,33 m²) o nośności do 160 kg (350 lbs)",
    ],
    opt2Cta: "Zobacz Specyfikację Stojaka Bez Wiercenia",
    hwEyebrow: "Konstrukcja od Środka",
    hwHeading: "Opatentowana Wielowarstwowa Sosna Karpacka i Stop Lotniczy",
    hwPortalLink: "Otwórz Interaktywną Listę Montażową w Portalu Pacjenta",
    gallery: [
      { badge: "Dobór Drewna", title: "Sezonowana Sosna Karpacka", desc: "Pozyskiwane w zrównoważony sposób klejone drewno sosnowe w kolorze Jasnej Sosny i Ciemnego Orzecha bez paczenia." },
      { badge: "Podwójna Blokada", title: "Karetka Lotnicza i Stalowy Trzpień", desc: "Bezpoślizgowy trzpień zmienia wysokość w 5 sekund i pewnie utrzymuje do 150 kg w wersji Wide." },
      { badge: "6 cm na Płasko", title: "Matowy Wodorozcieńczalny Lakier", desc: "Bezzapachowe, hipoalergiczne wykończenie pasuje dyskretnie do sypialni, biura i gabinetu." },
      { badge: "Ergonomiczny Chwyt", title: "Miękkie Uchwyty Dwupoziomowe", desc: "Dwa poziomy chwytu pozwalają całkowicie rozluźnić barki podczas wydłużania na plecach." },
      { badge: "Szybki Montaż", title: "Beznarzędziowe Nakładki na Stopy", desc: "Miękkie piankowe nakładki wsuwają się na dolne drążki w kilka sekund bez kluczy." },
      { badge: "Opcja Sportowa", title: "Kontrolowane Odciążenie -25°", desc: "Umożliwia łagodne ćwiczenia w lekkim ujemnym nachyleniu bez ekstremalnego wiszenia 90°." },
      { badge: "Zero Ucisku", title: "Pianka Wysokiej Gęstości", desc: "Miękko wyściełane punkty podparcia chronią kostki i podbicie podczas ćwiczeń core." },
      { badge: "Wytrzymałość 180+ kg", title: "Stalowy Uchwyt Ścienny 16\" / Murowany", desc: "W komplecie śruby i kotwy gwarantujące pewny montaż ścienny w ok. 15 minut." },
    ],
  },
  nl: {
    badge: "Ontworpen voor Europese & Amerikaanse Woningen",
    heading: "15-Minuten Wandmontage — of Boorvrije Vrijstaande Standaard",
    subtitle: "Of u nu bakstenen/betonnen muren in Nederland en België heeft, 16\" houten stijlen in de VS, of huurt zonder boorvergunning: installatie duurt minuten en het bord klapt plat tot slechts 6 cm.",
    opt1Badge: "Optie 1 • Gratis Meegeleverd",
    opt1Tag: "Klapt op tot 6 cm",
    opt1Title: "Muurbeugel (Steen / Beton / 16\" Houten Stijl)",
    opt1Desc: "Elke bestelling bevat onze zware stalen muuranker-set, geschikt voor zowel Europese stenen/betonnen muren als Amerikaanse 16\" stijlen.",
    opt1Bullets: [
      "Slechts één stevige muur of 2×4 stijl nodig (montagehoogte 2,0–2,2 m)",
      "Geïnstalleerd in ca. 15 minuten met een standaard boormachine",
      "Getest tot >180 kg trekkracht — klapt rechtop weg achter een deur",
    ],
    opt2Badge: IS_CANADA
      ? "Optie 2 • Huurders & Condos ($395 CAD)"
      : "Optie 2 • Huurders & Appartementen ($275)",
    opt2Tag: "Geen Gaten in Muur",
    opt2Title: "Demonteerbare Vrijstaande Ladderstandaard",
    opt2Desc: "Bescherm uw borg en muren met ons vrijstaande beuken- en stalen ladderframe. Ondersteunt hoeken van 8°–90° zonder één schroef in de muur.",
    opt2Bullets: [
      "Op- en afbouw in 3 minuten dankzij gereedschapsloze borgpinnen",
      "Krasvrije rubberen voetjes beschermen parket, tegels en tapijt",
      "Compact vloeroppervlak (<0,33 m²), belastbaar tot 160 kg (350 lbs)",
    ],
    opt2Cta: "Bekijk Specificaties Vrijstaande Standaard",
    hwEyebrow: "Binnenin het Ontwerp",
    hwHeading: "Gepatenteerd Meerlaags Karpatisch Grenen & Luchtvaart-Aluminium",
    hwPortalLink: "Open Interactieve Montagechecklist in Patiëntenportaal",
    gallery: [
      { badge: "Houtselectie", title: "Ovengedroogd Karpatisch Grenen", desc: "Duurzaam geoogst meerlaags laminaathout in Licht Grenen of Donker Walnoot dat soepel meevert zonder kromtrekken." },
      { badge: "Dubbele Vergrendeling", title: "Lichtmetalen Slede & Stalen Pin", desc: "Slipvrije stalen pin verstelt de hoogte in 5 seconden en houdt tot 150 kg bij Breed-modellen." },
      { badge: "6 cm Slank", title: "Zijdematte Lak op Waterbasis", desc: "Geurvrije, hypoallergene houtafwerking past stijlvol in slaapkamer, kantoor en praktijk." },
      { badge: "Ergonomische Greep", title: "Gevoerde Meerpositie-Handgrepen", desc: "Twee greephoogtes laten schouders volledig ontspannen tijdens verlenging op de rug." },
      { badge: "Snelle Montage", title: "Gereedschapsloze Voethoezen", desc: "Schuif zachte voethoezen in enkele seconden zonder sleutels op de onderste stangen." },
      { badge: "Sportoptie", title: "Gecontroleerde -25° Omgekeerde Ontlasting", desc: "Ondersteunt milde omgekeerde strekkingen voor getrainde sporters zonder extreem 90° hangen." },
      { badge: "Geen Knelpunten", title: "Hoge-Dichtheid Comfortpadding", desc: "Zacht beklede contactpunten beschermen enkels en wreef tijdens core-oefeningen." },
      { badge: "180+ kg Getest", title: "Stalen Muurbeugel voor Steen & 16\" Stijl", desc: "Inclusief zware schroeven en pluggen voor veilige verankering in ~15 minuten." },
    ],
  },
};

export interface PatentLocalizedItem {
  badge: string;
  office: string;
  title: string;
  caption: string;
}

export interface PatentsSectionCopy {
  eyebrow: string;
  ctaHeritage: string;
  kpis: Array<{ value: string; label: string }>;
  inspectScan: string;
  verified: string;
  zoomScan: string;
  registry: string;
  openPublicRegistry: string;
  closeBtn: string;
  closeAria: string;
  docs: Record<string, PatentLocalizedItem>;
}

export const PATENTS_SECTION_COPY: Record<Locale, PatentsSectionCopy> = {
  en: {
    eyebrow: "Intellectual Property & Registry Scans",
    ctaHeritage: "Explore Full Heritage & Centers",
    kpis: [
      { value: "US 6,869,387", label: "USPTO Patent Grant" },
      { value: "EP 1 038 512", label: "European Patent (EPO)" },
      { value: "1996–2026", label: "30-Year Continuity" },
      { value: "1-Year", label: "Frame Warranty" },
      { value: "60-Day", label: "Home Evaluation Trial" },
    ],
    inspectScan: "Inspect Scan",
    verified: "Verified",
    zoomScan: "Zoom Scan",
    registry: "Registry",
    openPublicRegistry: "Open Public Registry Record",
    closeBtn: "Close",
    closeAria: "Close document preview",
    docs: {
      "uspto-cert": { badge: "United States (USPTO)", office: "USPTO (Alexandria, VA)", title: "United States Patent & Trademark Office", caption: "Official US Patent covering the inclined resilient decompression board and mobile carriage." },
      "epo-cert": { badge: "European Union (EPO)", office: "European Patent Office", title: "European Patent Office (Munich)", caption: "Granted European Patent covering inclined spinal unloading and kinetic conditioning." },
      "wipo-pct": { badge: "WIPO International", office: "World Intellectual Property Organization", title: "WIPO / PCT International Filing", caption: "International PCT filing protecting the Evminov inclined traction method across 18 member states." },
      "ua-patent": { badge: "Ukraine (Original Patent)", office: "Ukrpatent / UKRNOVI", title: "Ukrainian State Patent Agency", caption: "Primary inventor patent awarded to Vyacheslav V. Evminov for multi-layer flex-board traction." },
      "moh-ukraine": { badge: "Ukraine MOH Heritage", office: "Ministry of Health of Ukraine", title: "Ministry of Health of Ukraine Registration", caption: "Historical Ukrainian Ministry of Health approval for rehabilitation center deployment." },
      "ua-sanitary-cert": { badge: "Ukraine Product Safety", office: "State Consumer & Sanitary Authority (Kyiv)", title: "Sanitary-Epidemiological Conclusion № 12.2-18-1/21373", caption: "Official Ukrainian State Sanitary-Epidemiological Conclusion verifying wood, finish, and home conditioning safety." },
      "cn-patent": { badge: "Asia / CNIPA Patent", office: "CNIPA / SIPO", title: "National Intellectual Property Administration", caption: "Granted national patent specification in Asia for the inclined spinal traction apparatus." },
    },
  },
  es: {
    eyebrow: "Propiedad Intelectual y Registros Oficiales",
    ctaHeritage: "Ver Historia Completa y Centros",
    kpis: [
      { value: "US 6,869,387", label: "Patente EE. UU. (USPTO)" },
      { value: "EP 1 038 512", label: "Patente Europea (EPO)" },
      { value: "1996–2026", label: "30 Años de Trayectoria" },
      { value: "1 Año", label: "Garantía de Marco" },
      { value: "60 Días", label: "Prueba en Casa" },
    ],
    inspectScan: "Ver Escaneo",
    verified: "Verificado",
    zoomScan: "Ampliar",
    registry: "Registro",
    openPublicRegistry: "Abrir Registro Público Oficial",
    closeBtn: "Cerrar",
    closeAria: "Cerrar vista previa",
    docs: {
      "uspto-cert": { badge: "Estados Unidos (USPTO)", office: "USPTO (Alexandria, VA)", title: "Oficina de Patentes de EE. UU.", caption: "Patente oficial de EE. UU. para la tabla inclinada elástica y el carro móvil." },
      "epo-cert": { badge: "Unión Europea (EPO)", office: "Oficina Europea de Patentes", title: "Oficina Europea de Patentes (Múnich)", caption: "Patente Europea concedida para descarga espinal inclinada y acondicionamiento cinético." },
      "wipo-pct": { badge: "OMPI Internacional", office: "Organización Mundial de la Propiedad Intelectual", title: "Registro Internacional WIPO / PCT", caption: "Protección internacional PCT del método Evminov en 18 estados miembros." },
      "ua-patent": { badge: "Ucrania (Patente Original)", office: "Ukrpatent / UKRNOVI", title: "Agencia Estatal de Patentes de Ucrania", caption: "Patente primaria otorgada a Vyacheslav V. Evminov por la tabla flexible multicapa." },
      "moh-ukraine": { badge: "Ministerio de Salud UA", office: "Ministerio de Salud de Ucrania", title: "Registro del Ministerio de Salud de Ucrania", caption: "Aprobación histórica del Ministerio de Salud para centros de rehabilitación." },
      "ua-sanitary-cert": { badge: "Seguridad Sanitaria UA", office: "Servicio Estatal Sanitario de Ucrania (Kiev)", title: "Conclusión Sanitario-Epidemiológica № 12.2-18-1/21373", caption: "Certificado sanitario oficial que verifica la seguridad de la madera de pino y acabados para uso doméstico." },
      "cn-patent": { badge: "Asia / Patente CNIPA", office: "CNIPA / SIPO", title: "Administración Nacional de Propiedad Intelectual", caption: "Patente nacional concedida en Asia para el aparato de tracción inclinada." },
    },
  },
  fr: {
    eyebrow: "Propriété Intellectuelle & Scans Officiels",
    ctaHeritage: "Explorer l'Histoire & les Centres",
    kpis: [
      { value: "US 6,869,387", label: "Brevet US (USPTO)" },
      { value: "EP 1 038 512", label: "Brevet Européen (OEB)" },
      { value: "1996–2026", label: "30 Ans de Continuité" },
      { value: "1 An", label: "Garantie Cadre" },
      { value: "60 Jours", label: "Essai à Domicile" },
    ],
    inspectScan: "Voir le Scan",
    verified: "Vérifié",
    zoomScan: "Agrandir",
    registry: "Registre",
    openPublicRegistry: "Ouvrir le Registre Public",
    closeBtn: "Fermer",
    closeAria: "Fermer l'aperçu",
    docs: {
      "uspto-cert": { badge: "États-Unis (USPTO)", office: "USPTO (Alexandria, VA)", title: "Office Américain des Brevets", caption: "Brevet officiel US couvrant la planche inclinée souple et le chariot mobile." },
      "epo-cert": { badge: "Union Européenne (OEB)", office: "Office Européen des Brevets", title: "Office Européen des Brevets (Munich)", caption: "Brevet Européen délivré pour la décharge vertébrale inclinée." },
      "wipo-pct": { badge: "OMPI International", office: "Organisation Mondiale de la Propriété Intellectuelle", title: "Dépôt International WIPO / PCT", caption: "Protection internationale PCT dans 18 États membres." },
      "ua-patent": { badge: "Ukraine (Brevet Original)", office: "Ukrpatent / UKRNOVI", title: "Office Ukrainien des Brevets", caption: "Brevet d'inventeur décerné à Vyacheslav V. Evminov pour la planche multicouche." },
      "moh-ukraine": { badge: "Ministère de la Santé UA", office: "Ministère de la Santé d'Ukraine", title: "Homologation Ministère de la Santé", caption: "Agrément historique pour le déploiement en centres de rééducation." },
      "ua-sanitary-cert": { badge: "Conformité Sanitaire UA", office: "Service Sanitaire d'État d'Ukraine (Kiev)", title: "Conclusion Sanitaire № 12.2-18-1/21373", caption: "Certificat sanitaire officiel confirmant la conformité du bois et des matériaux pour usage domestique." },
      "cn-patent": { badge: "Asie / Brevet CNIPA", office: "CNIPA / SIPO", title: "Administration Nationale de Propriété Intellectuelle", caption: "Brevet national délivré en Asie pour l'appareil de traction inclinée." },
    },
  },
  uk: {
    eyebrow: "Інтелектуальна Власність та Скан-Копії Реєстрів",
    ctaHeritage: "Повна Історія та Наші Центри",
    kpis: [
      { value: "US 6,869,387", label: "Патент США (USPTO)" },
      { value: "EP 1 038 512", label: "Європатент (EPO)" },
      { value: "1996–2026", label: "30 Років Спадщини" },
      { value: "1 Рік", label: "Гарантія на Раму" },
      { value: "60 Днів", label: "Тест-Період Вдома" },
    ],
    inspectScan: "Переглянути Скан",
    verified: "Підтверджено",
    zoomScan: "Збільшити",
    registry: "Реєстр",
    openPublicRegistry: "Відкрити Офіційний Реєстр",
    closeBtn: "Закрити",
    closeAria: "Закрити перегляд документа",
    docs: {
      "uspto-cert": { badge: "США (USPTO)", office: "USPTO (Александрія, Вірджинія)", title: "Патентне Відомство США", caption: "Офіційний патент США на похилу пружну декомпресійну дошку та рухому каретку." },
      "epo-cert": { badge: "Європейський Союз (EPO)", office: "Європейське Патентне Відомство", title: "Європейське Патентне Відомство (Мюнхен)", caption: "Чинний Європейський патент на похиле розвантаження хребта та кінезіотерапію." },
      "wipo-pct": { badge: "WIPO Міжнародний", office: "Всесвітня Організація Інтелектуальної Власності", title: "Міжнародна Заявка WIPO / PCT", caption: "Міжнародний захист методики Євмінова у 18 країнах-учасницях." },
      "ua-patent": { badge: "Україна (Первинний Патент)", office: "Укрпатент / УКРНОІВІ", title: "Державне Патентне Відомство України", caption: "Первинний патент винахідника В'ячеслава Євмінова на багатошарову пружну дошку." },
      "moh-ukraine": { badge: "МОЗ України", office: "Міністерство Охорони Здоров'я України", title: "Реєстрація МОЗ України", caption: "Історичне схвалення МОЗ України для застосування в реабілітаційних центрах." },
      "ua-sanitary-cert": { badge: "Санітарний Висновок UA", office: "Держпродспоживслужба України (Київ)", title: "Санітарно-епідеміологічний висновок № 12.2-18-1/21373", caption: "Офіційний державний санітарно-епідеміологічний висновок України щодо безпеки матеріалів та виготовлення Профілактора." },
      "cn-patent": { badge: "Азія / Патент CNIPA", office: "CNIPA / SIPO", title: "Національне Патентне Відомство", caption: "Національний патент в Азії на пристрій похилого витягування хребта." },
    },
  },
  ru: {
    eyebrow: "Интеллектуальная Собственность и Сканы Реестров",
    ctaHeritage: "Полная История и Наши Центры",
    kpis: [
      { value: "US 6,869,387", label: "Патент США (USPTO)" },
      { value: "EP 1 038 512", label: "Европатент (EPO)" },
      { value: "1996–2026", label: "30 Лет Наследия" },
      { value: "1 Год", label: "Гарантия на Раму" },
      { value: "60 Дней", label: "Тест-Период Дома" },
    ],
    inspectScan: "Открыть Скан",
    verified: "Подтверждено",
    zoomScan: "Увеличить",
    registry: "Реестр",
    openPublicRegistry: "Открыть Официальный Реестр",
    closeBtn: "Закрыть",
    closeAria: "Закрыть просмотр документа",
    docs: {
      "uspto-cert": { badge: "США (USPTO)", office: "USPTO (Александрия, Вирджиния)", title: "Патентное Ведомство США", caption: "Официальный патент США на наклонную упругую декомпрессионную доску и подвижную каретку." },
      "epo-cert": { badge: "Европейский Союз (EPO)", office: "Европейское Патентное Ведомство", title: "Европейское Патентное Ведомство (Мюнхен)", caption: "Европейский патент на наклонную разгрузку позвоночника и кинезиотерапию." },
      "wipo-pct": { badge: "WIPO Международный", office: "Всемирная Организация Интеллектуальной Собственности", title: "Международная Заявка WIPO / PCT", caption: "Международная защита методики Евминова в 18 странах-участницах." },
      "ua-patent": { badge: "Украина (Первичный Патент)", office: "Укрпатент / УКРНОИВИ", title: "Государственное Патентное Ведомство Украины", caption: "Первичный патент изобретателя Вячеслава Евминова на многослойную упругую доску." },
      "moh-ukraine": { badge: "Минздрав Украины", office: "Министерство Здравоохранения Украины", title: "Регистрация Минздрава Украины", caption: "Историческое одобрение Минздрава Украины для реабилитационных центров." },
      "ua-sanitary-cert": { badge: "Сан.-эпид. заключение UA", office: "Госпотребслужба Украины (Киев)", title: "Санитарно-эпидемиологическое заключение № 12.2-18-1/21373", caption: "Официальное государственное заключение Украины о безопасности материалов и производства Профилактора." },
      "cn-patent": { badge: "Азия / Патент CNIPA", office: "CNIPA / SIPO", title: "Национальное Патентное Ведомство", caption: "Национальный патент в Азии на устройство наклонного вытяжения позвоночника." },
    },
  },
  de: {
    eyebrow: "Geistiges Eigentum & Offizielle Registerscans",
    ctaHeritage: "Volle Tradition & Zentren entdecken",
    kpis: [
      { value: "US 6,869,387", label: "US-Patent (USPTO)" },
      { value: "EP 1 038 512", label: "Europäisches Patent (EPA)" },
      { value: "1996–2026", label: "30 Jahre Kontinuität" },
      { value: "1 Jahr", label: "Rahmengarantie" },
      { value: "60 Tage", label: "Heimtest-Phase" },
    ],
    inspectScan: "Scan ansehen",
    verified: "Verifiziert",
    zoomScan: "Vergrößern",
    registry: "Register",
    openPublicRegistry: "Öffentlichen Registereintrag öffnen",
    closeBtn: "Schließen",
    closeAria: "Dokumentvorschau schließen",
    docs: {
      "uspto-cert": { badge: "Vereinigte Staaten (USPTO)", office: "USPTO (Alexandria, VA)", title: "US-Patent- und Markenamt", caption: "Offizielles US-Patent für das geneigte federnde Dekompressionsboard und den beweglichen Schlitten." },
      "epo-cert": { badge: "Europäische Union (EPA)", office: "Europäisches Patentamt", title: "Europäisches Patentamt (München)", caption: "Erteiltes Europäisches Patent für geneigte Wirbelsäulen-Entlastung und kinetisches Training." },
      "wipo-pct": { badge: "WIPO International", office: "Weltorganisation für geistiges Eigentum", title: "Internationale WIPO- / PCT-Anmeldung", caption: "Internationaler PCT-Schutz der geneigten Evminov-Traktionsmethode in 18 Mitgliedsstaaten." },
      "ua-patent": { badge: "Ukraine (Erstpatent)", office: "Ukrpatent / UKRNOVI", title: "Staatliches Patentamt der Ukraine", caption: "Ursprüngliches Erfinderpatent für Wjatscheslaw W. Ewminow für das mehrschichtige Flex-Board." },
      "moh-ukraine": { badge: "Gesundheitsministerium UA", office: "Gesundheitsministerium der Ukraine", title: "Registrierung Gesundheitsministerium UA", caption: "Historische Zulassung des ukrainischen Gesundheitsministeriums für Rehabilitationszentren." },
      "ua-sanitary-cert": { badge: "Hygienegutachten UA", office: "Staatlicher Verbraucherschutz der Ukraine (Kiew)", title: "Staatliches Hygienegutachten Nr. 12.2-18-1/21373", caption: "Offizielles ukrainisches Hygienegutachten zur Materialsicherheit des Holzes und der Beschichtung für den Heimgebrauch." },
      "cn-patent": { badge: "Asien / CNIPA-Patent", office: "CNIPA / SIPO", title: "Nationale Behörde für geistiges Eigentum", caption: "Erteiltes nationales Patent in Asien für das geneigte Wirbelsäulen-Traktionsgerät." },
    },
  },
  pl: {
    eyebrow: "Własność Intelektualna i Oficjalne Skany Rejestrowe",
    ctaHeritage: "Poznaj Pełną Historię i Centra",
    kpis: [
      { value: "US 6,869,387", label: "Patent USA (USPTO)" },
      { value: "EP 1 038 512", label: "Patent Europejski (EPO)" },
      { value: "1996–2026", label: "30 Lat Ciągłości" },
      { value: "1 Rok", label: "Gwarancji na Ramę" },
      { value: "60 Dni", label: "Testu w Domu" },
    ],
    inspectScan: "Zobacz Skan",
    verified: "Zweryfikowano",
    zoomScan: "Powiększ",
    registry: "Rejestr",
    openPublicRegistry: "Otwórz Publiczny Rejestr Patentowy",
    closeBtn: "Zamknij",
    closeAria: "Zamknij podgląd dokumentu",
    docs: {
      "uspto-cert": { badge: "Stany Zjednoczone (USPTO)", office: "USPTO (Alexandria, VA)", title: "Urząd Patentów i Znaków Towarowych USA", caption: "Oficjalny patent USA obejmujący pochyloną sprężystą deskę do odciążenia i ruchomą karetkę." },
      "epo-cert": { badge: "Unia Europejska (EPO)", office: "Europejski Urząd Patentowy", title: "Europejski Urząd Patentowy (Monachium)", caption: "Przyznany patent europejski dla pochylnego odciążenia kręgosłupa i ćwiczeń kinetycznych." },
      "wipo-pct": { badge: "WIPO Międzynarodowy", office: "Światowa Organizacja Własności Intelektualnej", title: "Zgłoszenie Międzynarodowe WIPO / PCT", caption: "Międzynarodowa ochrona PCT metody pochylnej trakcji Jewminowa w 18 państwach członkowskich." },
      "ua-patent": { badge: "Ukraina (Patent Pierwotny)", office: "Ukrpatent / UKRNOVI", title: "Państwowy Urząd Patentowy Ukrainy", caption: "Pierwszy patent wynalazcy przyznany Wiaczesławowi W. Jewminowowi na wielowarstwową deskę sprężystą." },
      "moh-ukraine": { badge: "Ministerstwo Zdrowia UA", office: "Ministerstwo Zdrowia Ukrainy", title: "Rejestracja Ministerstwa Zdrowia Ukrainy", caption: "Historyczne zatwierdzenie Ministerstwa Zdrowia Ukrainy dla ośrodków rehabilitacyjnych." },
      "ua-sanitary-cert": { badge: "Bezpieczeństwo Sanitarne UA", office: "Państwowa Służba Konsumencka i Sanitarna (Kijów)", title: "Orzeczenie Sanitarno-Epidemiologiczne nr 12.2-18-1/21373", caption: "Oficjalne ukraińskie świadectwo sanitarne potwierdzające bezpieczeństwo drewna sosnowego i lakierów do użytku domowego." },
      "cn-patent": { badge: "Azja / Patent CNIPA", office: "CNIPA / SIPO", title: "Krajowa Administracja Własności Intelektualnej", caption: "Przyznany patent krajowy w Azji dla pochylnego urządzenia do trakcji kręgosłupa." },
    },
  },
  nl: {
    eyebrow: "Intellectueel Eigendom & Officiële Registerscans",
    ctaHeritage: "Ontdek Volledig Erfgoed & Centra",
    kpis: [
      { value: "US 6,869,387", label: "VS-Patent (USPTO)" },
      { value: "EP 1 038 512", label: "Europees Patent (EPO)" },
      { value: "1996–2026", label: "30 Jaar Continuïteit" },
      { value: "1 Jaar", label: "Framegarantie" },
      { value: "60 Dagen", label: "Thuis Proberen" },
    ],
    inspectScan: "Bekijk Scan",
    verified: "Geverifieerd",
    zoomScan: "Vergroot Scan",
    registry: "Register",
    openPublicRegistry: "Open Openbaar Patentregister",
    closeBtn: "Sluiten",
    closeAria: "Sluit documentvoorbeeld",
    docs: {
      "uspto-cert": { badge: "Verenigde Staten (USPTO)", office: "USPTO (Alexandria, VA)", title: "United States Patent & Trademark Office", caption: "Officieel Amerikaans patent voor het hellende veerkrachtige decompressiebord en de verplaatsbare slede." },
      "epo-cert": { badge: "Europese Unie (EPO)", office: "Europees Octrooibureau", title: "Europees Octrooibureau (München)", caption: "Verleend Europees patent voor hellende wervelkolomdecompressie en kinetische training." },
      "wipo-pct": { badge: "WIPO Internationaal", office: "Wereldorganisatie voor Intellectuele Eigendom", title: "WIPO / PCT Internationale Aanvraag", caption: "Internationale PCT-bescherming voor de hellende Evminov-tractiemethode in 18 lidstaten." },
      "ua-patent": { badge: "Oekraïne (Oorspronkelijk Patent)", office: "Ukrpatent / UKRNOVI", title: "Oekraïens Staatsbureau voor Patenten", caption: "Oorspronkelijk uitvinderspatent verleend aan Vjatsjeslav V. Evminov voor het meerlaagse flex-bord." },
      "moh-ukraine": { badge: "Ministerie van Volksgezondheid UA", office: "Ministerie van Volksgezondheid van Oekraïne", title: "Registratie Ministerie van Volksgezondheid", caption: "Historische goedkeuring van het Oekraïense Ministerie van Volksgezondheid voor revalidatiecentra." },
      "ua-sanitary-cert": { badge: "Productveiligheid UA", office: "Staatsinspectie voor Consumenten & Hygiëne (Kyiv)", title: "Sanitair-Epidemiologische Verklaring nr. 12.2-18-1/21373", caption: "Officiële Oekraïense veiligheidsverklaring die de veiligheid van grenenhout en watergedragen lak voor thuisgebruik bevestigt." },
      "cn-patent": { badge: "Azië / CNIPA-Patent", office: "CNIPA / SIPO", title: "Nationale Autoriteit voor Intellectueel Eigendom", caption: "Verleend nationaal patent in Azië voor het hellende wervelkolomtractie-apparaat." },
    },
  },
};

export interface UsDeliverySectionCopy {
  hubBadge: string;
  allStatesLink: string;
  lookupEyebrow: string;
  lookupHeading: string;
  selectLabel: string;
  caExpressLabel: string;
  directLabel: string;
  directDays: string;
  directSub: string;
  dispatchedFrom: string;
  openStatePre: string;
  openStatePost: string;
  pillars: Array<{ title: string; desc: string }>;
}

export const US_DELIVERY_COPY: Record<Locale, UsDeliverySectionCopy> = {
  en: {
    hubBadge: "Glendale, California US Operations Hub",
    allStatesLink: "All 50 US States & Global Rates",
    lookupEyebrow: "Instant 50-State Transit Lookup",
    lookupHeading: "Check Delivery Time to Your State",
    selectLabel: "Select Your US State (All 50 States Covered)",
    caExpressLabel: "CA Express Delivery",
    directLabel: "Direct Workshop Delivery",
    directDays: "10–16 days",
    directSub: "Lowest Direct Price ($455+)",
    dispatchedFrom: "Dispatched insured from",
    openStatePre: "Open",
    openStatePost: "Shipping Page",
    pillars: [
      { title: "1–4 Day CA Express Freight", desc: "In-stock boards dispatch from Glendale, CA via insured UPS Ground & FedEx with door-to-door tracking." },
      { title: "HSA / FSA Itemized Receipt", desc: "Receive an itemized General Wellness Equipment invoice & LMN reference guide immediately after ordering." },
      { title: "16\" US Stud Hardware Included", desc: "Engineered for standard North American drywall wood studs — or add the No-Drill Stand for apartments." },
      { title: "60-Day Home Trial & 1-Yr Frame", desc: "Evaluate calmly at home for 60 days backed by our Glendale support line (+1 747-306-0140)." },
    ],
  },
  es: {
    hubBadge: "Centro de Operaciones en Glendale, California",
    allStatesLink: "Los 50 Estados y Tarifas Globales",
    lookupEyebrow: "Consulta Instantánea 50 Estados",
    lookupHeading: "Verifique el Tiempo de Entrega a Su Estado",
    selectLabel: "Seleccione Su Estado de EE. UU. (50 Estados)",
    caExpressLabel: "Envío Express desde CA",
    directLabel: "Envío Directo de Taller",
    directDays: "10–16 días",
    directSub: "Mejor Precio Directo ($455+)",
    dispatchedFrom: "Despachado asegurado desde",
    openStatePre: "Ver Envío a",
    openStatePost: "",
    pillars: [
      { title: "Envío Express CA en 1–4 Días", desc: "Tablas en stock enviadas desde Glendale, CA por UPS/FedEx asegurado con rastreo puerta a puerta." },
      { title: "Recibo Detallado HSA / FSA", desc: "Reciba factura detallada de equipo de bienestar y guía LMN inmediatamente tras pedir." },
      { title: "Kit para Vigas de 16\" Incluido", desc: "Listo para tablaroca estadounidense — o añada el Soporte Sin Taladro para departamentos." },
      { title: "Prueba 60 Días y Garantía 1 Año", desc: "Pruebe con calma en casa por 60 días con soporte en Glendale (+1 747-306-0140)." },
    ],
  },
  fr: {
    hubBadge: "Centre Logistique de Glendale, Californie",
    allStatesLink: "50 États US & Tarifs Mondiaux",
    lookupEyebrow: "Estimation Instantanée 50 États",
    lookupHeading: "Vérifiez le Délai vers Votre État",
    selectLabel: "Sélectionnez Votre État US (50 États Couverts)",
    caExpressLabel: "Livraison Express CA",
    directLabel: "Livraison Directe Atelier",
    directDays: "10–16 jours",
    directSub: "Meilleur Tarif Direct (455 $+)",
    dispatchedFrom: "Expédié assuré depuis",
    openStatePre: "Voir la Livraison",
    openStatePost: "",
    pillars: [
      { title: "Express CA en 1–4 Jours", desc: "Planches en stock expédiées depuis Glendale, CA par UPS/FedEx assuré avec suivi complet." },
      { title: "Facture Détaillée HSA / FSA", desc: "Recevez votre facture équipement bien-être et guide LMN dès la commande." },
      { title: "Kit Montant Bois 16\" Inclus", desc: "Conçu pour cloisons nord-américaines — ou support sans perçage en appartement." },
      { title: "Essai 60 Jours & Garantie 1 An", desc: "Évaluez chez vous pendant 60 jours avec notre support à Glendale (+1 747-306-0140)." },
    ],
  },
  uk: {
    hubBadge: "Операційний Хаб у Глендейлі, Каліфорнія",
    allStatesLink: "Усі 50 Штатів США та Міжнародні Тарифи",
    lookupEyebrow: "Миттєвий Розрахунок по 50 Штатах",
    lookupHeading: "Перевірте Термін Доставки у Ваш Штат",
    selectLabel: "Оберіть Ваш Штат США (Покриваємо всі 50)",
    caExpressLabel: "Експрес-Доставка з CA",
    directLabel: "Пряма Доставка з Майстерні",
    directDays: "10–16 днів",
    directSub: "Найнижча Пряма Ціна ($455+)",
    dispatchedFrom: "Застрахована відправка з",
    openStatePre: "Доставка в штат",
    openStatePost: "",
    pillars: [
      { title: "Експрес із Каліфорнії за 1–4 Дні", desc: "Дошки зі складу в Глендейлі відправляються застрахованим UPS/FedEx із трекінгом до дверей." },
      { title: "Деталізований Чек HSA / FSA", desc: "Отримайте інвойс оздоровчого обладнання та гайд LMN одразу після замовлення." },
      { title: "Кріплення під Стійку 16\" у Комплекті", desc: "Створено для американського гіпсокартону — або додайте Стійку без Свердління." },
      { title: "60 Днів Тесту та 1 Рік Гарантії", desc: "Спокійно тестуйте вдома 60 днів із підтримкою у Глендейлі (+1 747-306-0140)." },
    ],
  },
  ru: {
    hubBadge: "Операционный Хаб в Глендейле, Калифорния",
    allStatesLink: "Все 50 Штатов США и Международные Тарифы",
    lookupEyebrow: "Мгновенный Расчёт по 50 Штатам",
    lookupHeading: "Проверьте Срок Доставки в Ваш Штат",
    selectLabel: "Выберите Ваш Штат США (Покрываем все 50)",
    caExpressLabel: "Экспресс-Доставка из CA",
    directLabel: "Прямая Доставка из Мастерской",
    directDays: "10–16 дней",
    directSub: "Лучшая Прямая Цена ($455+)",
    dispatchedFrom: "Застрахованная отправка из",
    openStatePre: "Доставка в штат",
    openStatePost: "",
    pillars: [
      { title: "Экспресс из Калифорнии за 1–4 Дня", desc: "Доски со склада в Глендейле отправляются застрахованным UPS/FedEx с трекингом до двери." },
      { title: "Детализированный Чек HSA / FSA", desc: "Получите инвойс оздоровительного оборудования и гайд LMN сразу после заказа." },
      { title: "Крепление под Стойку 16\" в Комплекте", desc: "Создано для американского гипсокартона — или добавьте Стойку без Сверления." },
      { title: "60 Дней Теста и 1 Год Гарантии", desc: "Спокойно тестируйте дома 60 дней с поддержкой в Глендейле (+1 747-306-0140)." },
    ],
  },
  de: {
    hubBadge: "US-Logistikzentrum Glendale, Kalifornien",
    allStatesLink: "Alle 50 US-Staaten & weltweite Tarife",
    lookupEyebrow: "Sofort-Laufzeitprüfung 50 US-Staaten",
    lookupHeading: "Lieferzeit in Ihren Bundesstaat prüfen",
    selectLabel: "Wählen Sie Ihren US-Bundesstaat (alle 50 abgedeckt)",
    caExpressLabel: "CA Express-Lieferung",
    directLabel: "Werkstatt-Direktlieferung",
    directDays: "10–16 Tage",
    directSub: "Günstigster Direktpreis ($455+)",
    dispatchedFrom: "Versichert versendet ab",
    openStatePre: "Versandseite für",
    openStatePost: "öffnen",
    pillars: [
      { title: "1–4 Tage CA Express-Versand", desc: "Lagernde Boards werden ab Glendale, CA versichert per UPS Ground & FedEx mit Sendungsverfolgung verschickt." },
      { title: "Aufgeschlüsselte HSA-/FSA-Rechnung", desc: "Erhalten Sie direkt nach der Bestellung eine detaillierte Rechnung für Wellness-Equipment samt LMN-Leitfaden." },
      { title: "16\"-US-Holzständer-Set enthalten", desc: "Passend für nordamerikanische Trockenbauwände — oder wählen Sie den bohrfreien Ständer für Mietwohnungen." },
      { title: "60 Tage Test & 1 Jahr Garantie", desc: "Testen Sie 60 Tage entspannt zuhause mit direktem Support aus Glendale (+1 (747) 306-0140)." },
    ],
  },
  pl: {
    hubBadge: "Centrum Operacyjne USA (Glendale, CA) i Wysyłka EU Direct",
    allStatesLink: "50 Stanów USA, UE (1–2 tyg.) i Świat",
    lookupEyebrow: "Natychmiastowe Sprawdzenie Czasu Dostawy",
    lookupHeading: "Sprawdź Czas Dostawy do Swojego Stanu lub Kraju",
    selectLabel: "Wybierz Stan USA (Wszystkie 50 Obsługiwanych)",
    caExpressLabel: "Ekspres CA (USA) / Kurier Lotniczy",
    directLabel: "Wysyłka Bezpośrednia (EU Direct / Warsztat)",
    directDays: "1–2 tyg. UE / 10–16 dni USA",
    directSub: "Najniższa Cena Bezpośrednia ($455+) • $0 dopłaty w UE",
    dispatchedFrom: "Ubezpieczona wysyłka z",
    openStatePre: "Otwórz stronę dostawy dla",
    openStatePost: "",
    pillars: [
      { title: "EU Direct (1–2 tyg.) i Ekspres CA (1–4 dni)", desc: "Wysyłka do UE bez ceł (HS 9506.91, $0 dopłaty), Ekspres UPS/FedEx z Glendale w USA oraz kurier lotniczy na świat (+$65 USD / +$90 CAD)." },
      { title: "Szczegółowa Faktura HSA / FSA", desc: "Natychmiast po zamówieniu otrzymujesz fakturę na sprzęt wellness i instrukcję LMN." },
      { title: "Zestaw Montażowy 16\" i Kołki w Komplecie", desc: "Gotowe na amerykańskie belki 16\" i ściany murowane — lub dodaj Stojak bez wiercenia." },
      { title: "60 Dni Testu i 1 Rok Gwarancji", desc: "Testuj spokojnie przez 60 dni w domu ze wsparciem naszego zespołu (+1 747-306-0140)." },
    ],
  },
  nl: {
    hubBadge: "VS Logistiek Hub (Glendale, CA) & EU Direct Verzending",
    allStatesLink: "Alle 50 VS-staten, EU (1–2 wkn) & Wereldwijd",
    lookupEyebrow: "Directe Levertijdcheck",
    lookupHeading: "Controleer de Levertijd naar Uw Staat of Regio",
    selectLabel: "Selecteer Uw VS-Staat (Alle 50 Staten)",
    caExpressLabel: "CA Express (VS) / Luchtkoerier",
    directLabel: "EU Direct / Werkplaatsverzending",
    directDays: "1–2 wkn EU / 10–16 dgn VS",
    directSub: "Laagste Directe Prijs ($455+) • $0 toeslag in EU",
    dispatchedFrom: "Verzekerd verzonden vanuit",
    openStatePre: "Open verzendpagina voor",
    openStatePost: "",
    pillars: [
      { title: "EU Direct (1–2 wkn) & CA Express (1–4 dgn)", desc: "Invoerrechtvrije EU-Oekraïne-verzending (HS 9506.91, $0 toeslag), VS Express UPS/FedEx of wereldwijde luchtkoerier (+$65 USD / +$90 CAD)." },
      { title: "Gespecificeerde HSA / FSA-Factuur", desc: "Ontvang direct na bestelling een gespecificeerde wellness-factuur en LMN-referentiegids." },
      { title: "16\" & Muurbevestiging Inbegrepen", desc: "Geschikt voor zowel 16\" Amerikaanse stijlen als Europese muren — of kies de boorvrije standaard." },
      { title: "60 Dagen Proef & 1 Jaar Garantie", desc: "Test 60 dagen rustig thuis met ondersteuning via +1 (747) 306-0140." },
    ],
  },
};

export const CA_DELIVERY_COPY: Record<Locale, UsDeliverySectionCopy> = {
  en: {
    hubBadge: "Canada Customs-Cleared CAD Fulfillment",
    allStatesLink: "All 13 Provinces & Territories in CAD",
    lookupEyebrow: "Instant 13-Province Transit Check",
    lookupHeading: "Check CAD Delivery Time to Your Province or Territory",
    selectLabel: "Select Your Canadian Province / Territory (All 13 Covered)",
    caExpressLabel: "Express Air Dispatch",
    directLabel: "Workshop Direct (CAD)",
    directDays: "10–16 days",
    directSub: "Lowest CAD Direct Price ($620+ CAD)",
    dispatchedFrom: "Insured courier dispatch via",
    openStatePre: "Open",
    openStatePost: "shipping guide (CAD)",
    pillars: [
      { title: "CAD Pricing & Customs HS 9506.91 Clarity", desc: "Every Canadian order is billed in CAD with commercial invoice and HS 9506.91.0030 fitness equipment classification." },
      { title: "Extended Health & CRA Line 33099 Receipts", desc: "Receive an itemized general wellness receipt structured for Sun Life, Manulife, Canada Life, or CRA Line 33099 claims (with practitioner prescription)." },
      { title: "Steel-Stud, Concrete & No-Drill Stand Options", desc: "Built for Canadian condos and 16\" framing — choose wall hardware or the 4-piece Free-Standing Frame." },
      { title: "60-Day Home Trial & 1-Year Warranty", desc: "Test gently at home for 60 days backed by dedicated North American support (+1 747-306-0140)." },
    ],
  },
  es: {
    hubBadge: "Envíos a Canadá en CAD con Aduana HS 9506.91",
    allStatesLink: "Las 13 Provincias y Territorios en CAD",
    lookupEyebrow: "Consulta Inmediata en 13 Provincias",
    lookupHeading: "Verifica el Tiempo de Entrega en CAD para Tu Provincia",
    selectLabel: "Selecciona Tu Provincia o Territorio Canadiense (13 Cubiertos)",
    caExpressLabel: "Envío Aéreo Express",
    directLabel: "Directo del Taller (CAD)",
    directDays: "10–16 días",
    directSub: "Mejor Precio Directo ($620+ CAD)",
    dispatchedFrom: "Envío asegurado mediante",
    openStatePre: "Abrir guía de envío para",
    openStatePost: "(CAD)",
    pillars: [
      { title: "Precios en CAD y Clasificación HS 9506.91", desc: "Pedidos para Canadá facturados en CAD con documentación clara de equipo de acondicionamiento físico HS 9506.91.0030." },
      { title: "Recibos Extended Health y CRA Línea 33099", desc: "Recibo detallado para planes como Sun Life, Manulife o crédito fiscal CRA Línea 33099 (con receta médica)." },
      { title: "Apto para Condos, Acero y Soporte Sin Taladro", desc: "Compatible con montantes de 16\" o el Soporte Autoportante ideal para apartamentos en Toronto, Vancouver y Montreal." },
      { title: "Prueba de 60 Días y Garantía de 1 Año", desc: "Pruébalo 60 días en casa con soporte directo (+1 747-306-0140)." },
    ],
  },
  fr: {
    hubBadge: "Expédition Canada en CAD • Code SH 9506.91",
    allStatesLink: "Toutes les 13 Provinces et Territoires (CAD)",
    lookupEyebrow: "Vérification Rapide • 13 Provinces & Territoires",
    lookupHeading: "Vérifiez le Délai de Livraison en CAD dans Votre Province",
    selectLabel: "Choisissez Votre Province ou Territoire Canadien",
    caExpressLabel: "Livraison Aérienne Express",
    directLabel: "Direct Atelier (CAD)",
    directDays: "10–16 jours",
    directSub: "Meilleur Prix Direct ($620+ CAD)",
    dispatchedFrom: "Envoi assuré avec suivi via",
    openStatePre: "Voir les délais pour",
    openStatePost: "(CAD)",
    pillars: [
      { title: "Tarifs en CAD et Documentation SH 9506.91", desc: "Chaque commande canadienne inclut facture détaillée en CAD et classification d'appareil d'entraînement SH 9506.91.0030." },
      { title: "Reçus Assurance Collective & ARC Ligne 33099", desc: "Facture détaillée adaptée aux demandes Sun Life, Manulife, Desjardins ou ARC Ligne 33099 / Revenu Québec (avec ordonnance)." },
      { title: "Adapté aux Condos (Montants Acier / Support Autoportant)", desc: "Fixation murale 16\" ou Support Autoportant sans perçage pour tours à condos à Montréal, Toronto et Vancouver." },
      { title: "Essai à Domicile 60 Jours & Garantie 1 An", desc: "Testez à la maison pendant 60 jours avec soutien dédié (+1 747-306-0140)." },
    ],
  },
  uk: {
    hubBadge: "Доставка по Канаді в CAD • Код HS 9506.91",
    allStatesLink: "Усі 13 Провінцій і Територій (CAD)",
    lookupEyebrow: "Миттєвий Розрахунок по 13 Провінціях",
    lookupHeading: "Перевірте Термін Доставки в CAD до Вашої Провінції",
    selectLabel: "Оберіть Провінцію або Територію Канади (усі 13)",
    caExpressLabel: "Авіа-Експрес у Канаду",
    directLabel: "Пряма Відправка з Майстерні (CAD)",
    directDays: "10–16 днів",
    directSub: "Найкраща Пряма Ціна ($620+ CAD)",
    dispatchedFrom: "Застрахована відправка через",
    openStatePre: "Доставка у провінцію",
    openStatePost: "(CAD)",
    pillars: [
      { title: "Ціни в CAD і Прозорий Код HS 9506.91", desc: "Замовлення по Канаді оформлюються в CAD з коректною класифікацією тренажера HS 9506.91.0030." },
      { title: "Квитанції для Extended Health та CRA Line 33099", desc: "Деталізований рахунок для подачі в Sun Life, Manulife, Canada Life або на податковий кредит CRA (за призначенням лікаря)." },
      { title: "Рішення для Кондо: Сталевий Профіль або Стійка", desc: "Кріплення на крок 16\" або автономна Стійка без свердління для висоток Торонто, Ванкувера й Монреаля." },
      { title: "60 Днів Тесту та 1 Рік Гарантії", desc: "Тестуйте вдома 60 днів з прямою підтримкою в Північній Америці (+1 747-306-0140)." },
    ],
  },
  ru: {
    hubBadge: "Доставка по Канаде в CAD • Код HS 9506.91",
    allStatesLink: "Все 13 Провинций и Территорий (CAD)",
    lookupEyebrow: "Быстрый Расчёт по 13 Провинциям",
    lookupHeading: "Проверьте Срок Доставки в CAD для Вашей Провинции",
    selectLabel: "Выберите Провинцию или Территорию Канады",
    caExpressLabel: "Авиа-Экспресс в Канаду",
    directLabel: "Прямая Отправка из Мастерской (CAD)",
    directDays: "10–16 дней",
    directSub: "Лучшая Прямая Цена ($620+ CAD)",
    dispatchedFrom: "Застрахованная отправка через",
    openStatePre: "Доставка в провинцию",
    openStatePost: "(CAD)",
    pillars: [
      { title: "Цены в CAD и Классификация HS 9506.91", desc: "Заказы для Канады выставляются в CAD с полной таможенной документацией тренажёра HS 9506.91.0030." },
      { title: "Квитанции Extended Health и CRA Line 33099", desc: "Детализированный счёт для подачи в Sun Life, Manulife, Canada Life или вычета CRA Line 33099 (при наличии рецепта врача)." },
      { title: "Подходит для Кондо и Стойки без Сверления", desc: "Крепление на шаг 16\" или отдельно стоящая Стойка для кондоминиумов в Торонто, Ванкувере и Монреале." },
      { title: "60 Дней Теста и 1 Год Гарантии", desc: "Спокойно тестируйте дома 60 дней с поддержкой (+1 747-306-0140)." },
    ],
  },
  de: {
    hubBadge: "Kanada-Versand in CAD • Zolltarif HS 9506.91",
    allStatesLink: "Alle 13 Provinzen & Territorien in CAD",
    lookupEyebrow: "Sofort-Laufzeitprüfung 13 Provinzen",
    lookupHeading: "CAD-Lieferzeit für Ihre Provinz prüfen",
    selectLabel: "Wählen Sie Ihre kanadische Provinz / Ihr Territorium",
    caExpressLabel: "Express-Luftversand",
    directLabel: "Werkstatt-Direktlieferung (CAD)",
    directDays: "10–16 Tage",
    directSub: "Günstigster Direktpreis ($620+ CAD)",
    dispatchedFrom: "Versichert versendet über",
    openStatePre: "Versandseite für",
    openStatePost: "(CAD)",
    pillars: [
      { title: "CAD-Preise & klare HS-9506.91-Dokumente", desc: "Alle Kanada-Bestellungen erfolgen in CAD inklusive Handelsrechnung für Trainingsgeräte nach HS 9506.91.0030." },
      { title: "Belege für Extended Health & CRA Line 33099", desc: "Aufgeschlüsselter Kaufbeleg für Sun Life, Manulife, Canada Life oder den Steuerausgleich CRA Line 33099 (mit ärztlichem Attest)." },
      { title: "Ideal für Condos & bohrfreie Aufstellung", desc: "Passend für 16\"-Ständerbauweise oder den 4-teiligen Standfuß für Eigentumswohnungen in Toronto, Vancouver und Montréal." },
      { title: "60 Tage Test & 1 Jahr Garantie", desc: "Testen Sie 60 Tage entspannt zuhause mit nordamerikanischem Support (+1 (747) 306-0140)." },
    ],
  },
  pl: {
    hubBadge: "Wysyłka do Kanady w CAD • Kod Celny HS 9506.91",
    allStatesLink: "Wszystkie 13 Prowincji i Terytoriów w CAD",
    lookupEyebrow: "Szybkie Sprawdzenie Czasu Dostawy",
    lookupHeading: "Sprawdź Czas Dostawy w CAD do Swojej Prowincji",
    selectLabel: "Wybierz Kanadyjską Prowincję / Terytorium",
    caExpressLabel: "Ekspresowy Kurier Lotniczy (+$90 CAD)",
    directLabel: "Wysyłka Bezpośrednia z Warsztatu (CAD)",
    directDays: "10–16 dni",
    directSub: "Najniższa Cena w CAD ($620+ CAD)",
    dispatchedFrom: "Ubezpieczona przesyłka kurierska przez",
    openStatePre: "Otwórz poradnik wysyłki dla",
    openStatePost: "(CAD)",
    pillars: [
      { title: "Ceny w CAD i Jasna Klasyfikacja HS 9506.91", desc: "Wszystkie zamówienia do Kanady rozliczane są w CAD z fakturą handlową dla sprzętu HS 9506.91.0030." },
      { title: "Rachunki Extended Health i CRA Line 33099", desc: "Szczegółowy rachunek wellness dla Sun Life, Manulife, Canada Life lub ulgi CRA Line 33099 (z zaleceniem lekarskim)." },
      { title: "Do Condo, Stali i bez Wiercenia", desc: "Pasuje do ścian 16\" oraz 4-częściowego stojaka wolnostojącego dla apartamentów w Toronto, Vancouver i Montrealu." },
      { title: "60 Dni Testu i 1 Rok Gwarancji", desc: "Testuj spokojnie przez 60 dni w domu ze wsparciem w Ameryce Północnej (+1 747-306-0140)." },
    ],
  },
  nl: {
    hubBadge: "Canada Verzending in CAD • Douanecode HS 9506.91",
    allStatesLink: "Alle 13 Provincies & Territoria in CAD",
    lookupEyebrow: "Directe Provinciale Levertijdcheck",
    lookupHeading: "Controleer de CAD-Levertijd voor Uw Provincie",
    selectLabel: "Selecteer Uw Canadese Provincie / Territorium",
    caExpressLabel: "Express Luchtkoerier (+$90 CAD)",
    directLabel: "Directe Werkplaatslevering (CAD)",
    directDays: "10–16 dagen",
    directSub: "Laagste CAD-Prijs ($620+ CAD)",
    dispatchedFrom: "Verzekerde koerierverzending via",
    openStatePre: "Open verzendgids voor",
    openStatePost: "(CAD)",
    pillars: [
      { title: "CAD-Prijzen & Duidelijke HS 9506.91 Documentatie", desc: "Elke Canadese bestelling wordt gefactureerd in CAD met handelsfactuur voor trainingsapparatuur onder HS 9506.91.0030." },
      { title: "Facturen voor Extended Health & CRA Line 33099", desc: "Gespecificeerde wellness-factuur voor Sun Life, Manulife, Canada Life of CRA Line 33099 (met medisch voorschrift)." },
      { title: "Geschikt voor Condos, Staal & Boorvrij", desc: "Past op 16\" stijlen of de 4-delige vrijstaande standaard voor appartementen in Toronto, Vancouver en Montréal." },
      { title: "60 Dagen Proef & 1 Jaar Garantie", desc: "Test 60 dagen thuis met directe Noord-Amerikaanse ondersteuning (+1 747-306-0140)." },
    ],
  },
};

export const EU_DELIVERY_COPY: Record<Locale, UsDeliverySectionCopy> = {
  en: {
    hubBadge: "EU Direct Workshop Fulfillment • 0% EU Customs Duty",
    allStatesLink: "All 19 European Destinations in EUR",
    lookupEyebrow: "Instant European Transit Check",
    lookupHeading: "Check EU Direct Delivery Time to Your Country",
    selectLabel: "Select Your European Country (EU, UK, Switzerland & Ukraine)",
    caExpressLabel: "EU Direct Courier (€0 Extra)",
    directLabel: "Base Price (EUR)",
    directDays: "€195–€240",
    directSub: "0% EU Duty (HS 9506.91)",
    dispatchedFrom: "Direct workshop dispatch via",
    openStatePre: "Open",
    openStatePost: "shipping guide (EUR)",
    pillars: [
      { title: "0% EU Customs Duty (HS 9506.91)", desc: "Dispatched under the EU–Ukraine Free Trade Agreement with 0% customs duty on wooden conditioning equipment." },
      { title: "Itemized EUR Invoice on Name", desc: "Every order includes an itemized EUR invoice ready for private supplemental insurance or employer wellness budgets." },
      { title: "Brick, Concrete & No-Drill Stand Options", desc: "Includes heavy-duty masonry wall anchors (>180 kg) plus optional 4-Piece Ladder Stand (€100) for rental flats." },
      { title: "60-Day Home Trial & 1-Year Warranty", desc: "Try calmly at home for 60 days backed by dedicated support (+380 98 900 92 93 • support@evminov.shop)." },
    ],
  },
  de: {
    hubBadge: "EU-Direktversand ab Werk • 0 % EU-Zoll (HS 9506.91)",
    allStatesLink: "Alle 19 europäischen Länder in EUR",
    lookupEyebrow: "Sofort-Laufzeitprüfung Europa",
    lookupHeading: "EU-Direktlieferzeit für Ihr Land prüfen",
    selectLabel: "Wählen Sie Ihr Land in Europa (DE, AT, CH, EU & UK)",
    caExpressLabel: "EU-Direktkurier (€0 Aufpreis)",
    directLabel: "Basispreis (EUR)",
    directDays: "€195–€240",
    directSub: "0 % EU-Zoll (HS 9506.91)",
    dispatchedFrom: "Direktversand ab Werk über",
    openStatePre: "Versandseite für",
    openStatePost: "(EUR)",
    pillars: [
      { title: "0 % EU-Zoll (HS 9506.91)", desc: "Direktversand ab Werk unter dem EU-Ukraine-Handelsabkommen ohne EU-Zollaufschlag auf Holz-Trainingsgeräte." },
      { title: "Aufgeschlüsselte EUR-Rechnung auf Namen", desc: "Ideal zur Vorlage bei Zusatzkassen (PKV) oder betrieblichen Gesundheitsbudgets (mit ärztlicher Empfehlung)." },
      { title: "Altbau, Beton, Ziegel & bohrfreier Ständer", desc: "Inklusive massiver Wandhalterung (>180 kg) mit Schwerlastdübeln oder bohrfreiem Standfuß (€100) für Mietwohnungen." },
      { title: "60 Tage Heimtest & 1 Jahr Garantie", desc: "Testen Sie 60 Tage risikofrei zuhause mit Support über support@evminov.shop und +380 98 900 92 93." },
    ],
  },
  pl: {
    hubBadge: "Wysyłka Direct do Polski i UE • 0% Cła UE (HS 9506.91)",
    allStatesLink: "Wszystkie 19 krajów Europy w EUR",
    lookupEyebrow: "Szybkie sprawdzenie czasu dostawy",
    lookupHeading: "Sprawdź czas dostawy Direct do Twojego kraju",
    selectLabel: "Wybierz kraj dostawy w Europie (Polska, UE, UK)",
    caExpressLabel: "Kurier EU Direct (€0 dopłaty)",
    directLabel: "Cena bazowa (EUR)",
    directDays: "€195–€240",
    directSub: "0% cła UE (HS 9506.91)",
    dispatchedFrom: "Bezpośrednia wysyłka z zakładu przez",
    openStatePre: "Poradnik dostawy:",
    openStatePost: "(EUR)",
    pillars: [
      { title: "0% Cła UE (HS 9506.91)", desc: "Drewniany sprzęt kondycyjny jest objęty stawką 0% cła UE na podstawie umowy handlowej UE–Ukraina." },
      { title: "Faktura imienna EUR", desc: "Każde zamówienie zawiera szczegółową fakturę imienną w EUR dla prywatnych ubezpieczeń lub benefitów pracowniczych." },
      { title: "Cegła, beton lub stojak bez wiercenia", desc: "Stalowy uchwyt (>180 kg) z kołkami w zestawie oraz opcjonalny 4-częściowy stojak wolnostojący (€100)." },
      { title: "60 dni testu i 1 rok gwarancji", desc: "Testuj przez 60 dni w domu ze wsparciem technicznym (support@evminov.shop • +380 98 900 92 93)." },
    ],
  },
  nl: {
    hubBadge: "EU Direct vanuit fabriek • 0% EU-Invoerrechten",
    allStatesLink: "Alle 19 Europese landen in EUR",
    lookupEyebrow: "Directe Europese levertijdcheck",
    lookupHeading: "Bekijk de EU Direct-levertijd voor uw land",
    selectLabel: "Kies uw Europese land (NL, BE, EU & VK)",
    caExpressLabel: "EU Direct-koerier (€0 toeslag)",
    directLabel: "Basisprijs (EUR)",
    directDays: "€195–€240",
    directSub: "0% EU-rechten (HS 9506.91)",
    dispatchedFrom: "Rechtstreekse verzending via",
    openStatePre: "Open verzendgids voor",
    openStatePost: "(EUR)",
    pillars: [
      { title: "0% EU-Invoerrechten (HS 9506.91)", desc: "Verzonden onder het EU–Oekraïne-akkoord met 0% EU-invoerrechten op houten trainingsapparatuur." },
      { title: "Gespecificeerde EUR-factuur op naam", desc: "Geschikt voor werkgevers-vitaliteitsbudgetten, Arbo-regelingen of aanvullende zorgverzekeringen." },
      { title: "Baksteen, beton & boorvrije standaard", desc: "Inclusief stalen muurbeugel (>180 kg) met pluggen of optioneel de 4-delige standaard (€100) zonder boren." },
      { title: "60 Dagen Proef & 1 Jaar Garantie", desc: "Probeer 60 dagen thuis met directe ondersteuning via support@evminov.shop." },
    ],
  },
  fr: {
    hubBadge: "Expédition Directe Europe • 0 % Droits de Douane UE",
    allStatesLink: "Les 19 destinations d'Europe en EUR",
    lookupEyebrow: "Vérification rapide des délais Europe",
    lookupHeading: "Vérifiez le délai de livraison Direct vers votre pays",
    selectLabel: "Sélectionnez votre pays européen (FR, BE, CH, UE & UK)",
    caExpressLabel: "Courrier EU Direct (0 € extra)",
    directLabel: "Tarif de base (EUR)",
    directDays: "195–240 €",
    directSub: "0 % Douane UE (SH 9506.91)",
    dispatchedFrom: "Expédition directe atelier via",
    openStatePre: "Voir la fiche livraison",
    openStatePost: "(EUR)",
    pillars: [
      { title: "0 % Droits de Douane UE (SH 9506.91)", desc: "Expédié sous l'accord de libre-échange UE–Ukraine sans droits de douane sur les équipements bois." },
      { title: "Facture nominative EUR incluse", desc: "Facture détaillée en euros prête pour votre mutuelle ou budget bien-être CSE employeur." },
      { title: "Brique, béton ou support sans perçage", desc: "Ferrure acier (>180 kg) avec chevilles maçonnerie incluse, ou Support-Échelle 4 Pièces (100 €) sans percer." },
      { title: "Essai 60 Jours & Garantie 1 An", desc: "Testez 60 jours chez vous avec accompagnement dédié (support@evminov.shop • +380 98 900 92 93)." },
    ],
  },
  es: {
    hubBadge: "Envío Directo Europa • 0 % Arancel Aduanero UE",
    allStatesLink: "Los 19 países de Europa en EUR",
    lookupEyebrow: "Consulta rápida de tránsito Europa",
    lookupHeading: "Consulta el plazo de envío directo a tu país",
    selectLabel: "Selecciona tu país europeo (España, UE, UK y Suiza)",
    caExpressLabel: "Mensajería EU Direct (0 € extra)",
    directLabel: "Precio base (EUR)",
    directDays: "195–240 €",
    directSub: "0 % Arancel UE (HS 9506.91)",
    dispatchedFrom: "Despacho directo desde taller vía",
    openStatePre: "Abrir guía de envío",
    openStatePost: "(EUR)",
    pillars: [
      { title: "0 % Arancel UE (HS 9506.91)", desc: "Enviado bajo el acuerdo comercial UE–Ucrania con 0 % de aranceles en equipos de madera." },
      { title: "Factura detallada en EUR", desc: "Incluye factura nominal en euros válida para seguros privados o programas corporativos de bienestar." },
      { title: "Ladrillo, hormigón o soporte sin taladro", desc: "Anclajes de muro incluidos (>180 kg) o Soporte-Escalera de 4 Piezas (100 €) para pisos de alquiler." },
      { title: "Prueba de 60 Días y Garantía de 1 Año", desc: "Pruébalo en casa 60 días con soporte directo en support@evminov.shop." },
    ],
  },
  uk: {
    hubBadge: "Пряма Доставка по Європі • 0% Мита ЄС (HS 9506.91)",
    allStatesLink: "Усі 19 країн Європи в EUR",
    lookupEyebrow: "Швидка перевірка доставки в Європі",
    lookupHeading: "Перевірте термін прямої доставки до Вашої країни",
    selectLabel: "Оберіть країну Європи (Польща, Німеччина, ЄС, Британія)",
    caExpressLabel: "Кур'єр EU Direct (0 € доплати)",
    directLabel: "Базова ціна (EUR)",
    directDays: "195–240 €",
    directSub: "0% мита ЄС (HS 9506.91)",
    dispatchedFrom: "Пряме відправлення з майстерні через",
    openStatePre: "Доставка у країну",
    openStatePost: "(EUR)",
    pillars: [
      { title: "0% Ввізного мита в ЄС (HS 9506.91)", desc: "Постачання з України за угодою про вільну торгівлю ЄС–Україна без митних націнок на дерев'яні тренажери." },
      { title: "Іменний інвойс у EUR", desc: "Офіційний деталізований рахунок у євро для приватного страхування чи роботодавця в ЄС." },
      { title: "Цегла, бетон або підлогова стійка", desc: "Сталевий кронштейн (>180 кг) із дюбелями в комплекті або стійка без свердління (100 €) для оренди." },
      { title: "60 днів тесту та 1 рік гарантії", desc: "Спокійно тестуйте вдома 60 днів з підтримкою на support@evminov.shop." },
    ],
  },
  ru: {
    hubBadge: "Прямая Доставка по Европе • 0% Пошлины ЕС (HS 9506.91)",
    allStatesLink: "Все 19 стран Европы в EUR",
    lookupEyebrow: "Быстрая проверка доставки по Европе",
    lookupHeading: "Проверьте срок прямой доставки в Вашу страну",
    selectLabel: "Выберите страну Европы (Германия, Польша, ЕС, UK)",
    caExpressLabel: "Курьер EU Direct (0 € доплаты)",
    directLabel: "Базовая цена (EUR)",
    directDays: "195–240 €",
    directSub: "0% пошлины ЕС (HS 9506.91)",
    dispatchedFrom: "Прямая отправка с производства через",
    openStatePre: "Доставка в страну",
    openStatePost: "(EUR)",
    pillars: [
      { title: "0% Ввозной пошлины ЕС (HS 9506.91)", desc: "Поставка из Украины по соглашению о свободной торговле ЕС–Украина без пошлин на деревянные тренажёры." },
      { title: "Именной инвойс в EUR", desc: "Детализированный счёт в евро для частного страхования или программ здоровья от работодателя в ЕС." },
      { title: "Кирпич, бетон или стойка без сверления", desc: "Стальной кронштейн (>180 кг) с дюбелями в комплекте или напольная стойка (100 €) для съёмного жилья." },
      { title: "60 дней теста и 1 год гарантии", desc: "Спокойно тестируйте дома 60 дней с поддержкой на support@evminov.shop." },
    ],
  },
};

export const UA_DELIVERY_COPY: Record<Locale, UsDeliverySectionCopy> = {
  uk: {
    hubBadge: "Виробництво в Україні • Доставка 3–5 робочих днів",
    allStatesLink: "Усі 24 міста та області України (UAH)",
    lookupEyebrow: "Миттєва перевірка доставки по Україні",
    lookupHeading: "Перевірте термін доставки Профілактора Євмінова у Ваше місто",
    selectLabel: "Оберіть місто або область України",
    caExpressLabel: "Доставка / Самовивіз",
    directLabel: "Ціни в гривнях (UAH)",
    directDays: "9 550–12 200 ₴",
    directSub: "Цільна від 9 550 ₴",
    dispatchedFrom: "Відправлення безпосередньо з виробництва:",
    openStatePre: "Доставка у місто",
    openStatePost: "(UAH)",
    pillars: [
      { title: "Самовивіз у Києві та Одесі", desc: "Забирайте готовий Профілактор особисто в Києві або в одній із 4 філій Центру Євмінова в Одесі." },
      { title: "Доставка по Україні за 3–5 робочих днів", desc: "Відправка цільної (1 частина, від 9 550 ₴) та розбірних моделей у вантажне відділення або кур'єром до дверей." },
      { title: "Кріплення на будь-які стіни або стійка", desc: "У комплекті сталевий кронштейн (>180 кг) під цеглу/бетон, або розбірна стійка на 4 частини (5 000 ₴)." },
      { title: "60 днів тесту та гарантія 1 рік", desc: "Оригінальний паспорт виробу, методичка занять та пряма підтримка виробника." },
    ],
  },
  ru: {
    hubBadge: "Производство в Украине • Доставка 3–5 рабочих дней",
    allStatesLink: "Все 24 города и области Украины (UAH)",
    lookupEyebrow: "Мгновенная проверка доставки по Украине",
    lookupHeading: "Проверьте срок доставки Профилактора Евминова в Ваш город",
    selectLabel: "Выберите город или область Украины",
    caExpressLabel: "Доставка / Самовывоз",
    directLabel: "Цены в гривнах (UAH)",
    directDays: "9 550–12 200 ₴",
    directSub: "Цельная от 9 550 ₴",
    dispatchedFrom: "Отправка напрямую с производства:",
    openStatePre: "Доставка в город",
    openStatePost: "(UAH)",
    pillars: [
      { title: "Самовывоз в Киеве и Одессе", desc: "Забирайте готовый Профилактор лично в Киеве или в одном из 4 филиалов Центра Евминова в Одессе." },
      { title: "Доставка по Украине за 3–5 рабочих дней", desc: "Отправка цельной (1 часть, от 9 550 ₴) и разборных моделей на отделение или курьером до двери." },
      { title: "Крепление на любые стены или стойка", desc: "В комплекте стальной кронштейн (>180 кг) под кирпич/бетон, или разборная стойка из 4 частей (5 000 ₴)." },
      { title: "60 дней теста и гарантия 1 год", desc: "Оригинальный паспорт изделия, методичка и прямая поддержка производителя." },
    ],
  },
  en: {
    hubBadge: "Made in Ukraine • 3–5 Business Days Delivery",
    allStatesLink: "All 24 Ukraine Cities & Oblasts (UAH)",
    lookupEyebrow: "Instant Ukraine Transit Check",
    lookupHeading: "Check Delivery Time to Your City in Ukraine",
    selectLabel: "Select Your City or Oblast in Ukraine",
    caExpressLabel: "Delivery / Pickup",
    directLabel: "Base Price (UAH)",
    directDays: "9 550–12 200 ₴",
    directSub: "Solid from 9 550 ₴",
    dispatchedFrom: "Direct factory dispatch via",
    openStatePre: "Open",
    openStatePost: "shipping guide (UAH)",
    pillars: [
      { title: "Kyiv & Odesa Local Pickup", desc: "Collect in person in Kyiv or at any of our 4 verified Evminov branches in Odesa." },
      { title: "3–5 Business Days Across Ukraine", desc: "Solid 1-piece (from 9 550 ₴) and demountable boards delivered across 24 Ukrainian regions." },
      { title: "Brick, Concrete or No-Drill Stand", desc: "Heavy-duty steel wall bracket (>180 kg) included, or optional 4-Piece Stand (5 000 ₴)." },
      { title: "60-Day Home Trial & 1-Year Warranty", desc: "Official factory passport, exercise methodology guide, and direct support." },
    ],
  },
  de: {
    hubBadge: "Hergestellt in der Ukraine • Versand 3–5 Werktage",
    allStatesLink: "Alle 24 Städte der Ukraine (UAH)",
    lookupEyebrow: "Sofort-Laufzeitprüfung Ukraine",
    lookupHeading: "Lieferzeit für Ihre Stadt in der Ukraine prüfen",
    selectLabel: "Wählen Sie Ihre Stadt in der Ukraine",
    caExpressLabel: "Lieferung / Abholung",
    directLabel: "Basispreis (UAH)",
    directDays: "9 550–12 200 ₴",
    directSub: "Massiv ab 9 550 ₴",
    dispatchedFrom: "Direktversand ab Werk über",
    openStatePre: "Versandseite für",
    openStatePost: "(UAH)",
    pillars: [
      { title: "Abholung in Kiew & Odessa", desc: "Persönliche Abholung in Kiew oder in 4 Evminov-Zentren in Odessa möglich." },
      { title: "3–5 Werktage in der Ukraine", desc: "Einteiliges Massivmodell (ab 9 550 ₴) und zerlegbare Varianten bis Filiale oder Haustür." },
      { title: "Wandmontage oder Ständer (5 000 ₴)", desc: "Stahlhalterung (>180 kg) inklusive oder bohrfreier 4-teiliger Standfuß." },
      { title: "60 Tage Test & 1 Jahr Garantie", desc: "Offizieller Herstellerpass und Trainingsanleitung inklusive." },
    ],
  },
  pl: {
    hubBadge: "Produkcja na Ukrainie • Dostawa 3–5 dni roboczych",
    allStatesLink: "Wszystkie 24 miasta Ukrainy (UAH)",
    lookupEyebrow: "Szybkie sprawdzenie dostawy",
    lookupHeading: "Sprawdź czas dostawy na Ukrainie",
    selectLabel: "Wybierz miasto na Ukrainie",
    caExpressLabel: "Dostawa / Odbiór",
    directLabel: "Cena bazowa (UAH)",
    directDays: "9 550–12 200 ₴",
    directSub: "Jednoczęściowa od 9 550 ₴",
    dispatchedFrom: "Bezpośrednia wysyłka z zakładu przez",
    openStatePre: "Dostawa:",
    openStatePost: "(UAH)",
    pillars: [
      { title: "Odbiór w Kijowie i Odessie", desc: "Odbiór osobisty w Kijowie lub w 4 oddziałach w Odessie." },
      { title: "3–5 dni roboczych na Ukrainie", desc: "Deska jednoczęściowa (od 9 550 ₴) oraz warianty składane do oddziału lub pod drzwi." },
      { title: "Uchwyt ścienny lub stojak (5 000 ₴)", desc: "Stalowy uchwyt (>180 kg) w zestawie lub stojak bez wiercenia." },
      { title: "60 dni testu i 1 rok gwarancji", desc: "Oficjalny paszport produktu i instrukcja ćwiczeń." },
    ],
  },
  fr: {
    hubBadge: "Fabriqué en Ukraine • Livraison 3–5 jours ouvrés",
    allStatesLink: "Les 24 villes d'Ukraine (UAH)",
    lookupEyebrow: "Vérification rapide en Ukraine",
    lookupHeading: "Vérifiez le délai de livraison en Ukraine",
    selectLabel: "Sélectionnez votre ville en Ukraine",
    caExpressLabel: "Livraison / Retrait",
    directLabel: "Tarif de base (UAH)",
    directDays: "9 550–12 200 ₴",
    directSub: "Monobloc dès 9 550 ₴",
    dispatchedFrom: "Expédition directe atelier via",
    openStatePre: "Livraison",
    openStatePost: "(UAH)",
    pillars: [
      { title: "Retrait à Kyiv et Odesa", desc: "Retrait sur place à Kyiv ou dans l'une de nos 4 agences d'Odesa." },
      { title: "3–5 jours ouvrés en Ukraine", desc: "Modèle monobloc (dès 9 550 ₴) et versions pliantes livrés en point relais ou à domicile." },
      { title: "Fixation murale ou support (5 000 ₴)", desc: "Ferrure acier (>180 kg) incluse ou support 4 pièces sans perçage." },
      { title: "Essai 60 jours & Garantie 1 an", desc: "Passeport fabricant et guide de protocole inclus." },
    ],
  },
  es: {
    hubBadge: "Fabricado en Ucrania • Entrega 3–5 días hábiles",
    allStatesLink: "Las 24 ciudades de Ucrania (UAH)",
    lookupEyebrow: "Consulta rápida en Ucrania",
    lookupHeading: "Consulta el plazo de envío en Ucrania",
    selectLabel: "Selecciona tu ciudad en Ucrania",
    caExpressLabel: "Entrega / Recogida",
    directLabel: "Precio base (UAH)",
    directDays: "9 550–12 200 ₴",
    directSub: "Maciza desde 9 550 ₴",
    dispatchedFrom: "Despacho directo desde taller vía",
    openStatePre: "Envío a",
    openStatePost: "(UAH)",
    pillars: [
      { title: "Recogida en Kyiv y Odesa", desc: "Recogida personal en Kyiv o en nuestras 4 sucursales en Odesa." },
      { title: "3–5 días hábiles en Ucrania", desc: "Modelo macizo de 1 pieza (desde 9 550 ₴) y modelos plegables a domicilio o punto de entrega." },
      { title: "Anclaje de pared o soporte (5 000 ₴)", desc: "Soporte metálico (>180 kg) incluido o pedestal sin taladro." },
      { title: "Prueba de 60 días y garantía 1 año", desc: "Pasaporte oficial del fabricante y guía incluidos." },
    ],
  },
  nl: {
    hubBadge: "Gemaakt in Oekraïne • Levering 3–5 werkdagen",
    allStatesLink: "Alle 24 steden in Oekraïne (UAH)",
    lookupEyebrow: "Snelle levertijdcheck Oekraïne",
    lookupHeading: "Controleer de levertijd in Oekraïne",
    selectLabel: "Kies uw stad in Oekraïne",
    caExpressLabel: "Bezorging / Afhalen",
    directLabel: "Basisprijs (UAH)",
    directDays: "9 550–12 200 ₴",
    directSub: "Massief vanaf 9 550 ₴",
    dispatchedFrom: "Rechtstreekse verzending via",
    openStatePre: "Bezorging in",
    openStatePost: "(UAH)",
    pillars: [
      { title: "Afhalen in Kyiv en Odesa", desc: "Persoonlijk afhalen in Kyiv of bij 4 vestigingen in Odesa." },
      { title: "3–5 werkdagen in Oekraïne", desc: "1-delig massief model (vanaf 9 550 ₴) en deelbare modellen aan huis of afhaalpunt." },
      { title: "Muurbeugel of standaard (5 000 ₴)", desc: "Stalen beugel (>180 kg) inbegrepen of 4-delige standaard." },
      { title: "60 dagen proef & 1 jaar garantie", desc: "Officieel fabriekspaspoort en trainingsgids inbegrepen." },
    ],
  },
};

export interface OwnerScenariosCopy {
  badge: string;
  heading: string;
  subtitle: string;
  youtubeCtaPre: string;
  shareCta: string;
  cardCta: string;
  scenarios: Array<{
    profile: string;
    angle: string;
    model: string;
    summary: string;
    linkPath: string;
  }>;
}

export const OWNER_SCENARIOS_COPY: Record<Locale, OwnerScenariosCopy> = {
  en: {
    badge: "Transparent Owner Experiences — Zero Paid Fake Reviews",
    heading: "How Real Households & Athletes Use the Evminov Board Every Day",
    subtitle: "We publish honest, compliance-verified biomechanical use cases and collect real feedback directly from board owners via our unboxing QR portal — never fabricated testimonials.",
    youtubeCtaPre: "Watch Real Demos",
    shareCta: "Share Verified Owner Feedback",
    cardCta: "View Matching Routine & Sizing",
    scenarios: [
      {
        profile: "Remote Engineers & Desk Professionals",
        angle: "12°–16° Evening Reset",
        model: "Standard Solid Pine or 2-Piece Folding",
        summary: "After 8–10 hours seated at dual monitors, owners report spending 10 minutes on the flexing pine board plus 5 minutes with the free Glisson Loop to unwind tight hip flexors, open rounded shoulders, and ease end-of-day lower-back stiffness.",
        linkPath: "/conditions/desk-worker-posture/",
      },
      {
        profile: "Strength Athletes, CrossFit & Runners",
        angle: "20°–32° Post-Training",
        model: "Wide Heavy-Duty Panel (Up to 330 lbs)",
        summary: "Lifters use 12–15 minutes of relaxed inclined elongation after heavy deadlifts and squats so paraspinal muscles can actually turn off — something hanging from a pull-up bar never lets grip and lats do.",
        linkPath: "/conditions/athlete-spine-recovery/",
      },
      {
        profile: "Nurses, Teachers & Standing Shifts",
        angle: "10°–15° Supine Unload",
        model: "Compact 2-Piece Spine Toothbrush (26 cm)",
        summary: "Professionals standing 10–12 hours on hard floors use calm low-angle supine lying and gentle ankle glides to offload vertical compression and restore evening comfort without flipping upside down.",
        linkPath: "/conditions/sciatica-relief/",
      },
      {
        profile: "Multi-Generational Families & Youth",
        angle: "8°–12° Kids / 15°–22° Adults",
        model: "Standard Pine + Optional No-Drill Stand",
        summary: "With 5-second carriage height adjustments, one board serves school-age kids resetting backpack posture to upbeat music, working parents unwinding after commutes, and seniors maintaining gentle daily mobility.",
        linkPath: "/conditions/scoliosis-posture/",
      },
    ],
  },
  es: {
    badge: "Experiencias Reales — Cero Reseñas Falsas Pagadas",
    heading: "Cómo Familias y Atletas Usan la Tabla Evminov Cada Día",
    subtitle: "Publicamos escenarios biomecánicos reales y recopilamos opiniones genuinas de propietarios mediante nuestro portal QR de desempaque — nunca testimonios fabricados.",
    youtubeCtaPre: "Ver Demos Reales",
    shareCta: "Compartir Opinión de Propietario",
    cardCta: "Ver Rutina y Talla Recomendada",
    scenarios: [
      {
        profile: "Ingenieros Remotos y Trabajo de Escritorio",
        angle: "12°–16° Reinicio Nocturno",
        model: "Pino Estándar o Plegable 2 Piezas",
        summary: "Tras 8–10 horas frente a pantallas, 10 minutos en el pino flexible más 5 minutos con el Lazo de Glisson relajan flexores de cadera, hombros y rigidez lumbar.",
        linkPath: "/conditions/desk-worker-posture/",
      },
      {
        profile: "Atletas de Fuerza, CrossFit y Corredores",
        angle: "20°–32° Post-Entreno",
        model: "Panel Ancho Heavy-Duty (Hasta 150 kg)",
        summary: "12–15 minutos de elongación relajada tras peso muerto y sentadillas apagan los erectores espinales — algo imposible colgado en barra fija.",
        linkPath: "/conditions/athlete-spine-recovery/",
      },
      {
        profile: "Enfermería, Docentes y Turnos de Pie",
        angle: "10°–15° Descarga Supina",
        model: "Compacta 2 Piezas (26 cm)",
        summary: "Quienes pasan 10–12 horas de pie descargan la compresión vertical en minutos sin ponerse cabeza abajo.",
        linkPath: "/conditions/sciatica-relief/",
      },
      {
        profile: "Familias Multigeneracionales y Jóvenes",
        angle: "8°–12° Niños / 15°–22° Adultos",
        model: "Pino Estándar + Soporte Sin Taladro",
        summary: "Con ajuste en 5 segundos, una tabla sirve para escolares, padres y abuelos cada día.",
        linkPath: "/conditions/scoliosis-posture/",
      },
    ],
  },
  fr: {
    badge: "Expériences Authentiques — Zéro Faux Avis Achetés",
    heading: "Comment Foyers et Athlètes Utilisent la Planche Evminov au Quotidien",
    subtitle: "Nous publions des usages biomécaniques transparents et recueillons les retours réels via notre portail QR propriétaire — jamais de témoignages inventés.",
    youtubeCtaPre: "Voir les Démos",
    shareCta: "Partager Mon Avis Propriétaire",
    cardCta: "Voir Routine & Taille Adaptées",
    scenarios: [
      {
        profile: "Ingénieurs & Télétravailleurs",
        angle: "12°–16° Reset du Soir",
        model: "Pin Standard ou Pliante 2 Pièces",
        summary: "Après 8–10 heures assis, 10 minutes sur le pin souple + 5 minutes avec la boucle de Glisson relâchent psoas, épaules et lombaires.",
        linkPath: "/conditions/desk-worker-posture/",
      },
      {
        profile: "Athlètes de Force, CrossFit & Coureurs",
        angle: "20°–32° Post-Séance",
        model: "Panneau Large Heavy-Duty (150 kg)",
        summary: "12–15 minutes d'élongation détendue après squats et soulevés de terre relâchent vraiment les érecteurs du rachis.",
        linkPath: "/conditions/athlete-spine-recovery/",
      },
      {
        profile: "Soignants, Enseignants & Postes Debout",
        angle: "10°–15° Décharge Dorsale",
        model: "Compacte 2 Pièces (26 cm)",
        summary: "Après 10–12 heures debout, la décharge douce supprime la compression verticale sans jamais se mettre tête en bas.",
        linkPath: "/conditions/sciatica-relief/",
      },
      {
        profile: "Familles Multi-Générations & Jeunes",
        angle: "8°–12° Enfants / 15°–22° Adultes",
        model: "Pin Standard + Support Sans Perçage",
        summary: "Réglable en 5 secondes, une seule planche accompagne enfants, parents et grands-parents.",
        linkPath: "/conditions/scoliosis-posture/",
      },
    ],
  },
  uk: {
    badge: "Прозорий Досвід Власників — Нуль Куплених Фейкових Відгуків",
    heading: "Як Реальні Родини та Атлети Використовують Дошку Євмінова Щодня",
    subtitle: "Ми публікуємо чесні біомеханічні сценарії та збираємо реальні відгуки власників через QR-портал у коробці — жодних вигаданих історій.",
    youtubeCtaPre: "Дивитись Реальні Відео",
    shareCta: "Залишити Відгук Власника",
    cardCta: "Переглянути Програму та Розмір",
    scenarios: [
      {
        profile: "ІТ-спеціалісти та офісні працівники",
        angle: "12°–16° вечірнє розвантаження",
        model: "Стандартна сосна або складна 2-секційна",
        summary: "Після 8–10 годин за моніторами 10 хвилин на пружній сосні + 5 хвилин із Петлею Гліссона розслаблюють згиначі стегна, плечі та поперек.",
        linkPath: "/conditions/desk-worker-posture/",
      },
      {
        profile: "Силові Атлети, CrossFit та Бігуни",
        angle: "20°–32° Після Тренування",
        model: "Широка Посилена Панель (до 150 кг)",
        summary: "12–15 хвилин спокійного подовження після тяги та присідань повністю вимикають розгиначі спини — на відміну від вису на турніку.",
        linkPath: "/conditions/athlete-spine-recovery/",
      },
      {
        profile: "Медики, Вчителі та Робота на Ногах",
        angle: "10°–15° Розвантаження на Спині",
        model: "Компактна «Зубна щітка» (2 частини)",
        summary: "Після 10–12 годин на ногах м'яке лежання під малим кутом знімає вертикальну компресію без перевертання догори ногами.",
        linkPath: "/conditions/sciatica-relief/",
      },
      {
        profile: "Родини Трьох Поколінь та Діти",
        angle: "8°–12° Діти / 15°–22° Дорослі",
        model: "Стандартна Сосна + Стійка без Свердління",
        summary: "Завдяки перестановці каретки за 5 секунд одна дошка служить школярам, батькам і дідусям щодня.",
        linkPath: "/conditions/scoliosis-posture/",
      },
    ],
  },
  ru: {
    badge: "Прозрачный Опыт Владельцев — Ноль Купленных Фейковых Отзывов",
    heading: "Как Реальные Семьи и Атлеты Используют Доску Евминова Каждый День",
    subtitle: "Мы публикуем честные биомеханические сценарии и собираем реальные отзывы владельцев через QR-портал в коробке — никаких выдуманных историй.",
    youtubeCtaPre: "Смотреть Реальные Видео",
    shareCta: "Оставить Отзыв Владельца",
    cardCta: "Посмотреть Программу и Размер",
    scenarios: [
      {
        profile: "IT-Специалисты и Офисные Сотрудники",
        angle: "12°–16° Вечерний Ресет",
        model: "Стандартная Сосна или Складная 2-Секционная",
        summary: "После 8–10 часов за мониторами 10 минут на упругой сосне + 5 минут с Петлёй Глиссона расслабляют сгибатели бедра, плечи и поясницу.",
        linkPath: "/conditions/desk-worker-posture/",
      },
      {
        profile: "Силовые Атлеты, CrossFit и Бегуны",
        angle: "20°–32° После Тренировки",
        model: "Широкая Усиленная Панель (до 150 кг)",
        summary: "12–15 минут спокойного удлинения после тяги и приседаний полностью отключают разгибатели спины — в отличие от виса на турнике.",
        linkPath: "/conditions/athlete-spine-recovery/",
      },
      {
        profile: "Медики, Учителя и Работа на Ногах",
        angle: "10°–15° Разгрузка на Спине",
        model: "Компактная «Зубная щётка» (2 части)",
        summary: "После 10–12 часов на ногах мягкое лежание под малым углом снимает вертикальную компрессию без переворачивания вниз головой.",
        linkPath: "/conditions/sciatica-relief/",
      },
      {
        profile: "Семьи Трёх Поколений и Дети",
        angle: "8°–12° Дети / 15°–22° Взрослые",
        model: "Стандартная Сосна + Стойка без Сверления",
        summary: "Благодаря перестановке каретки за 5 секунд одна доска служит школьникам, родителям и бабушкам каждый день.",
        linkPath: "/conditions/scoliosis-posture/",
      },
    ],
  },
  de: {
    badge: "Transparente Praxiserfahrungen — Keine gekauften Fake-Bewertungen",
    heading: "Wie echte Familien & Sportler das Evminov Board täglich nutzen",
    subtitle: "Wir veröffentlichen ehrliche, biomechanisch geprüfte Einsatzszenarien und sammeln echtes Besitzer-Feedback direkt über unser QR-Portal beim Auspacken — niemals erfundene Bewertungen.",
    youtubeCtaPre: "Echte Demos ansehen",
    shareCta: "Verifiziertes Feedback teilen",
    cardCta: "Passende Routine & Größe ansehen",
    scenarios: [
      {
        profile: "Remote-Ingenieure & Büroprofis",
        angle: "12°–16° Abend-Reset",
        model: "Standard Solid Pine oder 2-Piece Folding",
        summary: "Nach 8–10 Stunden vor dem Bildschirm nutzen Besitzer 10 Minuten auf der federnden Kiefer plus 5 Minuten mit der kostenlosen Glisson-Schlaufe, um Hüftbeuger zu lösen, Schultern zu öffnen und abendliche Lendensteifheit zu lindern.",
        linkPath: "/conditions/desk-worker-posture/",
      },
      {
        profile: "Kraftsportler, CrossFit & Läufer",
        angle: "20°–32° Nach dem Training",
        model: "Wide Heavy-Duty Panel (bis 330 lbs / 150 kg)",
        summary: "Lifter nutzen 12–15 Minuten entspannte geneigte Streckung nach schwerem Kreuzheben und Kniebeugen, damit die Rückenstrecker wirklich abschalten — was beim Hängen an der Klimmzugstange nicht gelingt.",
        linkPath: "/conditions/athlete-spine-recovery/",
      },
      {
        profile: "Pflegekräfte, Lehrkräfte & Stehberufe",
        angle: "10°–15° Rückenlage-Entlastung",
        model: "Kompakt-Modell 2-teilig (26 cm)",
        summary: "Nach 10–12 Stunden auf harten Böden lösen ruhiges Liegen im flachen Winkel und sanfte Fußgelenksbewegungen vertikale Kompression — ganz ohne Kopfüberhängen.",
        linkPath: "/conditions/sciatica-relief/",
      },
      {
        profile: "Mehrgenerationen-Familien & Jugend",
        angle: "8°–12° Kinder / 15°–22° Erwachsene",
        model: "Standard Pine + Optionaler bohrfreier Ständer",
        summary: "Dank 5-Sekunden-Höhenverstellung dient ein Board Schulkindern nach schwerem Ranzen, berufstätigen Eltern nach dem Pendeln und Senioren für sanfte tägliche Mobilität.",
        linkPath: "/conditions/scoliosis-posture/",
      },
    ],
  },
  pl: {
    badge: "Przejrzyste Doświadczenia Właścicieli — Zero Kupionych Opinii",
    heading: "Jak Prawdziwe Rodziny i Sportowcy Korzystają z Deski Jewminowa Każdego Dnia",
    subtitle: "Publikujemy uczciwe, sprawdzone biomechanicznie scenariusze użycia i zbieramy autentyczne opinie bezpośrednio od właścicieli przez portal QR w opakowaniu — nigdy wymyślonych recenzji.",
    youtubeCtaPre: "Zobacz Prawdziwe Filmy",
    shareCta: "Podziel Się Opinią Właściciela",
    cardCta: "Zobacz Dopasowany Program i Rozmiar",
    scenarios: [
      {
        profile: "Programiści Zdalni i Pracownicy Biurowi",
        angle: "12°–16° Wieczorny Reset",
        model: "Standardowa Sosna lub Składana 2-Częściowa",
        summary: "Po 8–10 godzinach przed monitorami właściciele spędzają 10 minut na sprężystej sośnie karpackiej plus 5 minut z darmową pętlą Glissona, aby rozluźnić zginacze bioder, otworzyć barki i złagodzić sztywność lędźwi.",
        linkPath: "/conditions/desk-worker-posture/",
      },
      {
        profile: "Sportowcy Siłowi, CrossFit i Biegacze",
        angle: "20°–32° Po Treningu",
        model: "Szeroki Panel Heavy-Duty (do 150 kg)",
        summary: "Osoby trenujące siłowo stosują 12–15 minut spokojnego wydłużania po martwym ciągu i przysiadach, by prostowniki grzbietu mogły się wreszcie rozluźnić — czego zwis na drążku nigdy nie umożliwia.",
        linkPath: "/conditions/athlete-spine-recovery/",
      },
      {
        profile: "Pielęgniarki, Nauczyciele i Praca Stojąca",
        angle: "10°–15° Odciążenie na Plecach",
        model: "Kompaktowy Model 2-częściowy (26 cm)",
        summary: "Po 10–12 godzinach na twardych posadzkach spokojne leżenie pod małym kątem z delikatnym ruchem stóp zdejmuje osiowy ucisk bez odwracania się głową w dół.",
        linkPath: "/conditions/sciatica-relief/",
      },
      {
        profile: "Rodziny Wielopokoleniowe i Młodzież",
        angle: "8°–12° Dzieci / 15°–22° Dorośli",
        model: "Standardowa Sosna + Opcjonalny Stojak Bez Wiercenia",
        summary: "Dzięki 5-sekundowej regulacji wysokości karetki jedna deska służy uczniom korygującym postawę po plecaku przy muzyce, rodzicom po pracy i seniorom dbającym o codzienną sprawność.",
        linkPath: "/conditions/scoliosis-posture/",
      },
    ],
  },
  nl: {
    badge: "Eerlijke Ervaringen van Eigenaren — Geen Gekochte Nepreviews",
    heading: "Hoe Echte Gezinnen & Sporters Het Evminov-bord Dagelijks Gebruiken",
    subtitle: "Wij publiceren eerlijke, biomechanisch onderbouwde praktijksituaties en verzamelen echte feedback via ons QR-portaal bij levering — nooit verzonnen getuigenissen.",
    youtubeCtaPre: "Bekijk Echte Demo's",
    shareCta: "Deel Geverifieerde Ervaring",
    cardCta: "Bekijk Bijpassende Routine & Maat",
    scenarios: [
      {
        profile: "Remote Engineers & Kantoorprofessionals",
        angle: "12°–16° Avondreset",
        model: "Standaard Massief Grenen of 2-Delig Inklapbaar",
        summary: "Na 8–10 uur achter schermen besteden eigenaren 10 minuten op het veerkrachtige grenen bord plus 5 minuten met de gratis Glisson-neklus om heupbuigers te ontspannen, schouders te openen en stijfheid in de onderrug te verlichten.",
        linkPath: "/conditions/desk-worker-posture/",
      },
      {
        profile: "Krachtsporters, CrossFitters & Hardlopers",
        angle: "20°–32° Na de Training",
        model: "Versterkt Breed Paneel (tot 150 kg)",
        summary: "Lifters gebruiken 12–15 minuten ontspannen hellende verlenging na zware deadlifts en squats zodat rugstrekkers volledig kunnen loslaten — wat bij hangen aan een optrekstang niet lukt.",
        linkPath: "/conditions/athlete-spine-recovery/",
      },
      {
        profile: "Verpleegkundigen, Docenten & Staande Beroepen",
        angle: "10°–15° Ruglig-Ontlasting",
        model: "Compact 2-delig Model (26 cm)",
        summary: "Na 10–12 uur staan op harde vloeren nemen rustig liggen onder een lage hoek en zachte enkelbewegingen de verticale druk weg zonder ondersteboven te hangen.",
        linkPath: "/conditions/sciatica-relief/",
      },
      {
        profile: "Meergeneratie-Gezinnen & Jeugd",
        angle: "8°–12° Kinderen / 15°–22° Volwassenen",
        model: "Standaard Grenen + Optionele Boorvrije Standaard",
        summary: "Met 5-seconden hoogteverstelling bedient één bord schoolkinderen na een zware tas, werkende ouders na het forenzen en senioren voor milde dagelijkse mobiliteit.",
        linkPath: "/conditions/scoliosis-posture/",
      },
    ],
  },
};

export interface HomePageExtraCopy {
  exploreRoutine: string;
  allClinicalGuides: string;
  methodDemoVideoTitle: string;
  wallMountingVideoTitle: string;
}

const BASE_HOMEPAGE_EXTRA_COPY: Record<Locale, HomePageExtraCopy> = {
  en: {
    exploreRoutine: "Explore routine",
    allClinicalGuides: "All Clinical Guides",
    methodDemoVideoTitle: "Evminov Method Official Spine Decompression & Exercise Demonstration",
    wallMountingVideoTitle: "Evminov Board 16-Inch US Wood Stud Wall Mounting & Setup Guide",
  },
  es: {
    exploreRoutine: "Ver rutina",
    allClinicalGuides: "Todas las Guías Clínicas",
    methodDemoVideoTitle: "Demostración Oficial de Descompresión y Ejercicios del Método Evminov",
    wallMountingVideoTitle: "Guía de Montaje en Viga de Madera 16\" para la Tabla Evminov",
  },
  fr: {
    exploreRoutine: "Voir la routine",
    allClinicalGuides: "Tous les Guides Cliniques",
    methodDemoVideoTitle: "Démonstration Officielle de Décompression & Exercices Méthode Evminov",
    wallMountingVideoTitle: "Guide de Fixation Murale sur Montant Bois 16\" de la Planche Evminov",
  },
  uk: {
    exploreRoutine: "Переглянути програму",
    allClinicalGuides: "Усі Клінічні Гайди",
    methodDemoVideoTitle: "Офіційна Демонстрація Декомпресії та Вправ за Методикою Євмінова",
    wallMountingVideoTitle: "Інструкція Монтажу Дошки Євмінова у Стійку США 16 Дюймів",
  },
  ru: {
    exploreRoutine: "Смотреть программу",
    allClinicalGuides: "Все Клинические Гайды",
    methodDemoVideoTitle: "Официальная Демонстрация Декомпрессии и Упражнений по Методике Евминова",
    wallMountingVideoTitle: "Инструкция Монтажа Доски Евминова в Стойку США 16 Дюймов",
  },
  de: {
    exploreRoutine: "Routine ansehen",
    allClinicalGuides: "Alle klinischen Ratgeber",
    methodDemoVideoTitle: "Offizielle Evminov-Methode: Demonstration von Dekompression & Übungen",
    wallMountingVideoTitle: "Evminov Board 16-Zoll-US-Holzständer-Wandmontage & Aufbauanleitung",
  },
  pl: {
    exploreRoutine: "Zobacz program",
    allClinicalGuides: "Wszystkie Poradniki Kliniczne",
    methodDemoVideoTitle: "Oficjalna Metoda Jewminowa: Pokaz Odciążenia Kręgosłupa i Ćwiczeń",
    wallMountingVideoTitle: "Deska Jewminowa — Poradnik Montażu Ściennego (16\" i Murowane) i Konfiguracji",
  },
  nl: {
    exploreRoutine: "Bekijk routine",
    allClinicalGuides: "Alle Klinische Gidsen",
    methodDemoVideoTitle: "Officiële Evminov-methode: Demonstratie van Decompressie & Oefeningen",
    wallMountingVideoTitle: "Evminov-bord 16-inch & Muurmontage Gids",
  },
};

function regionalizeHome2Text(str: string, lang: Locale): string {
  if (!IS_EUROPE && !IS_UKRAINE) return str;
  if (IS_UKRAINE) {
    return str
      .replace(/\$120–\$180|\$120–180/g, "3 000–5 000 ₴")
      .replace(/\(від \$455\)|\(\$455\)|\(от \$455\)/g, "(від 9 550 ₴)")
      .replace(/\$455\b/g, "9 550 ₴")
      .replace(/\$7\.50|\$7,50/g, "160 ₴")
      .replace(/\$275\b|275 доларів|275 долларов/g, "5 000 ₴")
      .replace(/на американські стійки 16"|у Стійку США 16 Дюймів|в Стойку США 16 Дюймов/g, "на Цеглу, Бетон чи Підлогову Стійку")
      .replace(/16-Inch US Wood Stud|16-дюймові стійки США|16-дюймовые стойки США/gi, "цеглу або бетон")
      .replace(/будинків у США і Канаді|домов США и Канады|домівок США та Канади|US & Canadian Homes/gi, "квартир і будинків в Україні")
      .replace(/2×4 wood stud/gi, "цегли або бетону")
      .replace(/330 lbs/gi, "150 кг")
      .replace(/350 lbs/gi, "160 кг")
      .replace(/2\.4"/g, "6 см");
  }
  const standPrice = lang === "fr" ? "100 €" : "€100";
  const boardPrice = lang === "fr" ? "195 €" : "€195";
  return str
    .replace(/\$120–\$180|\$120–180/g, "€80–€140")
    .replace(/\$455\b|455\s*\$/g, boardPrice)
    .replace(/\$7\.50|\$7,50/g, "€3.25")
    .replace(/\$275\b|275\s*\$/g, standPrice)
    .replace(/US & Canadian Homes/gi, "European Brick, Concrete & Rental Homes")
    .replace(/Hogares de EE\. UU\. y Canadá/gi, "Viviendas Europeas (Ladrillo, Hormigón y Alquiler)")
    .replace(/Maisons Américaines et Canadiennes/gi, "Appartements & Maisons en Europe (Brique, Béton)")
    .replace(/US- & Kanada-Häuser|US- und kanadische Haushalte/gi, "Europäische Wohnungen (Ziegel, Beton & Altbau)")
    .replace(/Domów w USA i Kanadzie/gi, "Polskich i Europejskich Mieszkań (Cegła, Beton)")
    .replace(/Amerikaanse & Canadese Woningen|Nederlandse en Belgische Woningen/gi, "Europese Woningen (Baksteen, Beton & Huur)")
    .replace(/будинків у США і Канаді|домов США и Канады|домівок США та Канади/gi, "європейських квартир і будинків")
    .replace(/16-Inch US Wood Stud|16-Zoll-US-Holzständer/gi, "Brick, Concrete & Masonry Wall")
    .replace(/16" US Wall Studs|16" Wall Studs|16" Studs|16" Stijl|16" houten staanders|16-дюймовые стойки|16-дюймові стійки|Стійку США 16 Дюймів|в Стойку США 16 Дюймов/gi,
      lang === "de" ? "Ziegel & Beton" : lang === "pl" ? "Cegła i Beton" : lang === "fr" ? "Brique & Béton" : lang === "es" ? "Ladrillo y Hormigón" : lang === "nl" ? "Baksteen & Beton" : "цегла та бетон")
    .replace(/2×4 wood stud/gi, "solid brick or concrete")
    .replace(/2\.4"/g, "6 cm");
}

function mapHome2Deep<T>(val: T, lang: Locale): T {
  if (typeof val === "string") return regionalizeHome2Text(val, lang) as unknown as T;
  if (Array.isArray(val)) return val.map((item) => mapHome2Deep(item, lang)) as unknown as T;
  if (val && typeof val === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(val as Record<string, unknown>)) {
      out[k] = mapHome2Deep(v, lang);
    }
    return out as T;
  }
  return val;
}

export const PEDIATRIC_FAMILY_COPY: Record<Locale, PediatricFamilyCopy> =
  !IS_EUROPE && !IS_UKRAINE
    ? BASE_PEDIATRIC_FAMILY_COPY
    : (Object.fromEntries(
        (Object.keys(BASE_PEDIATRIC_FAMILY_COPY) as Locale[]).map((loc) => [
          loc,
          mapHome2Deep(BASE_PEDIATRIC_FAMILY_COPY[loc], loc),
        ])
      ) as Record<Locale, PediatricFamilyCopy>);

export const MOUNTING_CRAFTSMANSHIP_COPY: Record<Locale, MountingCraftCopy> =
  !IS_EUROPE && !IS_UKRAINE
    ? BASE_MOUNTING_CRAFTSMANSHIP_COPY
    : (Object.fromEntries(
        (Object.keys(BASE_MOUNTING_CRAFTSMANSHIP_COPY) as Locale[]).map((loc) => [
          loc,
          mapHome2Deep(BASE_MOUNTING_CRAFTSMANSHIP_COPY[loc], loc),
        ])
      ) as Record<Locale, MountingCraftCopy>);

export const HOMEPAGE_EXTRA_COPY: Record<Locale, HomePageExtraCopy> =
  !IS_EUROPE && !IS_UKRAINE
    ? BASE_HOMEPAGE_EXTRA_COPY
    : (Object.fromEntries(
        (Object.keys(BASE_HOMEPAGE_EXTRA_COPY) as Locale[]).map((loc) => [
          loc,
          mapHome2Deep(BASE_HOMEPAGE_EXTRA_COPY[loc], loc),
        ])
      ) as Record<Locale, HomePageExtraCopy>);
