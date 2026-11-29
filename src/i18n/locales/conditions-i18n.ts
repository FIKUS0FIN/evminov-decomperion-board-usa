import { Locale } from "@/i18n/types";
import { ConditionPageData } from "@/data/conditions";
import { OCCUPATION_CONDITION_TRANSLATIONS } from "@/i18n/locales/occupations-i18n";

type ConditionPatch = Pick<
  ConditionPageData,
  | "shortTitle"
  | "title"
  | "eyebrow"
  | "summary"
  | "recommendedAngle"
  | "dailyDuration"
  | "targetZone"
  | "mechanisms"
  | "routineSteps"
  | "safetyNote"
  | "faqs"
>;

const CONDITION_TRANSLATIONS: Record<
  string,
  Record<Exclude<Locale, "en">, ConditionPatch>
> = {
  "herniated-disc-l4-l5": {
    es: {
      shortTitle: "Hernia Discal L4–L5 y L5–S1",
      title: "Descarga Espinal en Casa para Hernia y Protrusión Discal L4–L5 y L5–S1",
      eyebrow: "Bienestar Lumbar • Enfoque L4–S1",
      summary:
        "Los discos lumbares inferiores (L4–L5 y L5–S1) absorben más del 60% de la carga axial del tren superior y concentran la mayoría de hernias y protrusiones discales. La tracción inclinada controlada a ángulo bajo alivia la compresión gravitatoria mientras micromovimientos suaves activan los músculos estabilizadores profundos.",
      recommendedAngle: "10° – 18° Inclinación Baja",
      dailyDuration: "10–12 min, 1–2× al día",
      targetZone: "Lumbar L4–L5 y L5–S1",
      mechanisms: [
        {
          title: "Descarga Fraccionada del Peso Corporal",
          detail:
            "Recostarse boca arriba a 10°–18° reduce la compresión lumbar axial con suavidad, sin tirones motorizados bruscos ni congestión cefálica.",
        },
        {
          title: "Amortiguación en Pino de los Cárpatos",
          detail:
            "A diferencia de los bancos rígidos de acero, el pino laminado cede microscópicamente con cada respiración, relajando la musculatura paravertebral tensa.",
        },
        {
          title: "Acondicionamiento del Multífido Profundo",
          detail:
            "Cuando disminuye la rigidez, pequeñas inclinaciones pélvicas bajo tracción entrenan los estabilizadores profundos que sostienen la alineación vertical.",
        },
      ],
      routineSteps: [
        {
          phase: "Semana 1–2 (Descarga Suave)",
          angle: "8° – 12°",
          action:
            "Tracción supina relajada + respiración diafragmática lenta y bombeo de tobillos (8 min).",
        },
        {
          phase: "Semana 3–4 (Movilidad)",
          angle: "12° – 18°",
          action:
            "Añadir basculaciones pélvicas suaves y deslizamientos alternos de rodilla sin dolor.",
        },
        {
          phase: "Mes 2+ (Estabilización)",
          angle: "18° – 25°",
          action:
            "Sostenimientos de core de microamplitud progresiva para mantener el confort discal diario.",
        },
      ],
      safetyNote:
        "Consulte siempre a su médico antes de iniciar tracción si presenta extrusión discal aguda, debilidad progresiva en las piernas o entumecimiento.",
      faqs: [
        {
          q: "¿Qué ángulo inicial es mejor para discos L4–L5 sensibles?",
          a: "Comience suavemente entre 8° y 12° durante 6–8 minutos para que la musculatura lumbar se relaje sin espasmo defensivo. Aumente el ángulo solo cuando se sienta cómodo.",
        },
        {
          q: "¿Debo montar la tabla en la pared o usar el Soporte Independiente?",
          a: "Ambos ofrecen biomecánica idéntica. Elija el montaje en viga de 16\" si es propietario o el Soporte Desmontable si alquila.",
        },
      ],
    },
    fr: {
      shortTitle: "Hernie Discale L4–L5 & L5–S1",
      title: "Décompression Neurovertébrale à Domicile pour Hernie Discale L4–L5 et L5–S1",
      eyebrow: "Bien-être Lombaire • Focus L4–S1",
      summary:
        "Les disques lombaires inférieurs (L4–L5 et L5–S1) absorbent plus de 60 % de la charge axiale et concentrent la majorité des protrusions et hernies discales. La traction inclinée contrôlée à faible angle réduit la compression tout en activant les muscles stabilisateurs profonds.",
      recommendedAngle: "10° – 18° Faible Inclinaison",
      dailyDuration: "10–12 min, 1–2×/jour",
      targetZone: "Lombaire L4–L5 & L5–S1",
      mechanisms: [
        {
          title: "Décharge Fractionnée du Poids du Corps",
          detail:
            "En position dorsale à 10°–18°, la pression lombaire diminue en douceur sans à-coups motorisés ni afflux sanguin vers la tête.",
        },
        {
          title: "Souplesse du Pin des Carpates",
          detail:
            "Contrairement aux bancs en acier rigide, le pin lamellé fléchit légèrement à chaque respiration et favorise le relâchement paravertébral.",
        },
        {
          title: "Renforcement du Multifide Profond",
          detail:
            "Une fois la tension apaisée, de micro-bascules pelviennes sous traction renforcent les stabilisateurs profonds de la colonne.",
        },
      ],
      routineSteps: [
        {
          phase: "Semaines 1–2 (Décharge Douce)",
          angle: "8° – 12°",
          action:
            "Traction dorsale détendue + respiration diaphragmatique lente et flexions de chevilles (8 min).",
        },
        {
          phase: "Semaines 3–4 (Mobilité)",
          angle: "12° – 18°",
          action:
            "Ajouter des bascules pelviennes douces et des glissés de genoux alternés sans douleur.",
        },
        {
          phase: "Mois 2+ (Stabilisation)",
          angle: "18° – 25°",
          action:
            "Maintiens de gainage à micro-amplitude pour préserver durablement le confort discal.",
        },
      ],
      safetyNote:
        "Consultez toujours votre médecin avant de débuter la traction en cas d'extrusion discale aiguë, de faiblesse progressive d'une jambe ou d'engourdissement.",
      faqs: [
        {
          q: "Quel angle de départ convient aux disques L4–L5 sensibles ?",
          a: "Commencez entre 8° et 12° pendant 6 à 8 minutes afin que le bas du dos se relâche complètement sans contraction réflexe.",
        },
        {
          q: "Vaut-il mieux la fixation murale ou le support autoportant ?",
          a: "La biomécanique est identique. Choisissez la fixation murale sur montant 16\" si vous êtes propriétaire, ou le support sans perçage en location.",
        },
      ],
    },
    uk: {
      shortTitle: "Грижа та Протрузія L4–L5, L5–S1",
      title: "Домашнє Розвантаження Хребта при Протрузіях і Грижі L4–L5, L5–S1",
      eyebrow: "Поперекове Відновлення • Фокус L4–S1",
      summary:
        "Нижні поперекові диски (L4–L5 та L5–S1) приймають понад 60% осьового навантаження та найчастіше зазнають протрузій і міжхребцевих гриж. Контрольована витяжка під малим кутом знімає гравітаційне стиснення, а мікрорухи активують глибокі м'язи-стабілізатори.",
      recommendedAngle: "10° – 18° Малий Нахил",
      dailyDuration: "10–12 хв, 1–2× на день",
      targetZone: "Поперек L4–L5 та L5–S1",
      mechanisms: [
        {
          title: "Дозоване Розвантаження Власною Вагою",
          detail:
            "Положення на спині під кутом 10°–18° плавно зменшує осьовий тиск на диски без різких ривків та припливу крові до голови.",
        },
        {
          title: "Пружна Амортизація Карпатської Сосни",
          detail:
            "На відміну від жорсткої сталі, клеєна сосна мікроскопічно амортизує з кожним вдихом, допомагаючи спазмованим м'язам розслабитися.",
        },
        {
          title: "Зміцнення Глибоких М'язів-Стабілізаторів",
          detail:
            "Після зняття гострої скутості м'які нахили таза під час витяжки тренують багатороздільні м'язи, що утримують хребет.",
        },
      ],
      routineSteps: [
        {
          phase: "Тиждень 1–2 (М'яке Розвантаження)",
          angle: "8° – 12°",
          action:
            "Розслаблене лежання на спині + спокійне діафрагмальне дихання та рухи стопами (8 хв).",
        },
        {
          phase: "Тиждень 3–4 (Мобільність)",
          angle: "12° – 18°",
          action:
            "Додайте плавне притискання попереку та почергове ковзання колінами без болю.",
        },
        {
          phase: "Місяць 2+ (Стабілізація)",
          angle: "18° – 25°",
          action:
            "Малоамплітудні вправи для глибокого кору для щоденної підтримки комфорту дисків.",
        },
      ],
      safetyNote:
        "Обов'язково проконсультуйтеся з лікарем перед початком занять при гострій секвестрації диска, прогресуючій слабкості в нозі або онімінні.",
      faqs: [
        {
          q: "З якого кута краще починати при чутливих дисках L4–L5?",
          a: "Починайте з 8°–12° по 6–8 хвилин, щоб поперекові м'язи повністю розслабилися без захисного спазму. Збільшуйте кут лише коли вправи даються легко.",
        },
        {
          q: "Краще кріпити дошку на стіну чи взяти підлогову стійку?",
          a: "Біомеханіка абсолютно однакова. Обирайте кріплення в стійку 16\" для власного житла або розбірну стійку без свердління для орендованої квартири.",
        },
      ],
    },
    ru: {
      shortTitle: "Грыжа и Протрузия L4–L5, L5–S1",
      title: "Домашняя Разгрузка Позвоночника при Протрузиях и Грыже L4–L5, L5–S1",
      eyebrow: "Поясничное Восстановление • Фокус L4–S1",
      summary:
        "Нижние поясничные диски (L4–L5 и L5–S1) принимают более 60% осевой нагрузки и чаще всего испытывают протрузии и межпозвоночные грыжи. Контролируемая вытяжка под малым углом снимает компрессию, а микродвижения активируют глубокие стабилизаторы.",
      recommendedAngle: "10° – 18° Малый Наклон",
      dailyDuration: "10–12 мин, 1–2× в день",
      targetZone: "Поясница L4–L5 и L5–S1",
      mechanisms: [
        {
          title: "Дозированная Разгрузка Собственным Весом",
          detail:
            "Положение на спине под углом 10°–18° плавно снижает осевое давление без резких рывков и прилива крови к голове.",
        },
        {
          title: "Упругая Амортизация Карпатской Сосны",
          detail:
            "В отличие от жёсткой стали, клеёная сосна микроскопически пружинит при дыхании, помогая спазмированным мышцам расслабиться.",
        },
        {
          title: "Укрепление Глубоких Стабилизаторов",
          detail:
            "После снятия скованности мягкие наклоны таза в вытяжке тренируют глубокие мышцы, поддерживающие правильную ось позвоночника.",
        },
      ],
      routineSteps: [
        {
          phase: "Неделя 1–2 (Мягкая Разгрузка)",
          angle: "8° – 12°",
          action:
            "Расслабленное лежание на спине + спокойное диафрагмальное дыхание и движения стопами (8 мин).",
        },
        {
          phase: "Неделя 3–4 (Подвижность)",
          angle: "12° – 18°",
          action:
            "Добавьте мягкое прижатие поясницы и поочерёдное скольжение коленями без боли.",
        },
        {
          phase: "Месяц 2+ (Стабилизация)",
          angle: "18° – 25°",
          action:
            "Малоамплитудные упражнения для глубокого кора для ежедневного комфорта дисков.",
        },
      ],
      safetyNote:
        "Обязательно проконсультируйтесь с врачом перед началом занятий при острой экструзии диска, прогрессирующей слабости в ноге или онемении.",
      faqs: [
        {
          q: "С какого угла лучше начинать при чувствительных дисках L4–L5?",
          a: "Начинайте с 8°–12° по 6–8 минут, чтобы поясничные мышцы полностью расслабились без защитного спазма.",
        },
        {
          q: "Лучше крепить доску к стене или взять напольную стойку?",
          a: "Биомеханика полностью идентична. Выбирайте крепление в балку 16\" для своего дома или разборную стойку без сверления для аренды.",
        },
      ],
    },
    de: {
      shortTitle: "Bandscheibenvorfall L4–L5 & L5–S1",
      title: "Heim-Wirbelsäulenentlastung bei Bandscheibenvorfall & Vorwölbung L4–L5 / L5–S1",
      eyebrow: "Lenden-Wellness • Fokus L4–S1",
      summary:
        "Die unteren Lendenbandscheiben (L4–L5 und L5–S1) tragen über 60 % der axialen Oberkörperlast und sind besonders oft von Vorwölbungen und Bandscheibenvorfällen betroffen. Kontrollierte Flachwinkel-Traktion mindert die Schwerkraftkompression, während sanfte Mikrobewegungen tiefe Stabilisatoren aktivieren.",
      recommendedAngle: "10° – 18° Flache Neigung",
      dailyDuration: "10–12 Min., 1–2× täglich",
      targetZone: "Lendenwirbelsäule L4–L5 & L5–S1",
      mechanisms: [
        {
          title: "Dosierte Eigengewichts-Entlastung",
          detail:
            "In Rückenlage bei 10°–18° sinkt der axiale Lendendruck sanft — ganz ohne ruckartigen Motorzug oder Blutandrang im Kopf.",
        },
        {
          title: "Federung durch Karpaten-Kiefer",
          detail:
            "Anders als starre Stahlbänke gibt lamellierte Karpaten-Kiefer bei jedem Atemzug minimal nach und löst paravertebrale Spannungen.",
        },
        {
          title: "Training des tiefen Multifidus",
          detail:
            "Sobald die Steifheit nachlässt, trainieren feine Beckenkippungen unter Traktion die tiefen Stabilisatoren für aufrechte Ausrichtung.",
        },
      ],
      routineSteps: [
        {
          phase: "Woche 1–2 (Sanfte Entlastung)",
          angle: "8° – 12°",
          action:
            "Entspannte Rückenlage + ruhige Zwerchfellatmung und langsames Fußkreisen (8 Min.).",
        },
        {
          phase: "Woche 3–4 (Mobilität)",
          angle: "12° – 18°",
          action:
            "Sanfte Beckenkippungen und schmerzfreies, abwechselndes Kniegleiten ergänzen.",
        },
        {
          phase: "Monat 2+ (Stabilisierung)",
          angle: "18° – 25°",
          action:
            "Progressive Rumpf-Halteübungen mit kleiner Amplitude für anhaltenden Alltagskomfort.",
        },
      ],
      safetyNote:
        "Sprechen Sie vor Beginn von Traktionsübungen stets mit Ihrem Arzt, falls eine akute Bandscheibenextrusion, fortschreitende Beinschwäche oder Taubheit vorliegt.",
      faqs: [
        {
          q: "Welcher Startwinkel eignet sich für empfindliche L4–L5-Bandscheiben?",
          a: "Beginnen Sie sanft bei 8° bis 12° für 6–8 Minuten, damit die Lendenmuskulatur ohne Schutzspasmus entspannt. Steigern Sie den Winkel erst bei völligem Wohlbefinden.",
        },
        {
          q: "Soll ich das Board an der Wand montieren oder den freistehenden Ständer wählen?",
          a: "Die Biomechanik ist identisch. Wählen Sie die 16\"-Holzständer-Wandmontage im Eigenheim oder den zerlegbaren Ständer ohne Bohren in Mietwohnungen.",
        },
      ],
    },
    pl: {
      shortTitle: "Przepuklina L4–L5 i L5–S1",
      title: "Domowe Odciążenie Kręgosłupa przy Przepuklinie i Wypuklinie Dysku L4–L5 / L5–S1",
      eyebrow: "Wellness Odcinka Lędźwiowego • Strefa L4–S1",
      summary:
        "Dolne krążki lędźwiowe (L4–L5 i L5–S1) przenoszą ponad 60% osiowego obciążenia górnej części ciała i najczęściej ulegają wypuklinom oraz przepuklinom. Kontrolowana trakcja pod niskim kątem zmniejsza nacisk grawitacyjny, a delikatne mikroruchy aktywują głębokie stabilizatory.",
      recommendedAngle: "10° – 18° Niskie Nachylenie",
      dailyDuration: "10–12 min, 1–2× dziennie",
      targetZone: "Odcinek Lędźwiowy L4–L5 i L5–S1",
      mechanisms: [
        {
          title: "Dozowane Odciążenie Masą Własną",
          detail:
            "Leżenie na plecach pod kątem 10°–18° łagodnie obniża osiowy nacisk lędźwiowy — bez gwałtownych szarpnięć silnika czy napływu krwi do głowy.",
        },
        {
          title: "Amortyzacja Sosny Karpackiej",
          detail:
            "W przeciwieństwie do sztywnych ławek stalowych klejona sosna karpacka mikroskopijnie ugina się z każdym oddechem, rozluźniając spięte mięśnie przykręgosłupowe.",
        },
        {
          title: "Wzmacnianie Głębokiego Wielodzielnego",
          detail:
            "Gdy ustępuje sztywność, drobne przechyły miednicy w trakcie trakcji trenują głębokie stabilizatory odpowiadające za wyprostowaną postawę.",
        },
      ],
      routineSteps: [
        {
          phase: "Tydzień 1–2 (Łagodne Odciążenie)",
          angle: "8° – 12°",
          action:
            "Spokojne leżenie na plecach + oddychanie przeponowe i powolne krążenia stopami (8 min).",
        },
        {
          phase: "Tydzień 3–4 (Mobilność)",
          angle: "12° – 18°",
          action:
            "Dodaj łagodne przechyły miednicy oraz bezbolesne, naprzemienne ślizgi kolan.",
        },
        {
          phase: "Miesiąc 2+ (Stabilizacja)",
          angle: "18° – 25°",
          action:
            "Progresywne utrzymania mięśni głębokich o małej amplitudzie dla trwałego komfortu w ciągu dnia.",
        },
      ],
      safetyNote:
        "Zawsze skonsultuj się z lekarzem przed rozpoczęciem trakcji, jeśli występuje ostra ekstruzja krążka, postępujące osłabienie nogi lub drętwienie.",
      faqs: [
        {
          q: "Jaki kąt startowy jest odpowiedni przy wrażliwych krążkach L4–L5?",
          a: "Zacznij łagodnie od 8° do 12° przez 6–8 minut, aby mięśnie lędźwiowe rozluźniły się bez odruchowego skurczu. Zwiększaj kąt dopiero przy pełnym komforcie.",
        },
        {
          q: "Wybrać montaż ścienny czy wolnostojący stojak?",
          a: "Biomechanika jest identyczna. Wybierz montaż na ścianie (rozstaw słupków 16\") we własnym domu lub składany stojak bez wiercenia w wynajmowanym mieszkaniu.",
        },
      ],
    },
    nl: {
      shortTitle: "Hernia L4–L5 & L5–S1",
      title: "Thuis-Wervelkolomontlasting bij Hernia & Uitpuiling L4–L5 / L5–S1",
      eyebrow: "Lumbale Wellness • Focus L4–S1",
      summary:
        "De onderste lumbale schijven (L4–L5 en L5–S1) dragen ruim 60% van de axiale bovenlichaamsbelasting en zijn het vaakst gevoelig voor uitpuilingen en hernia's. Gecontroleerde lage-hoek tractie vermindert zwaartekrachtdruk terwijl zachte microbewegingen diepe stabilisatoren activeren.",
      recommendedAngle: "10° – 18° Lage Helling",
      dailyDuration: "10–12 min, 1–2× per dag",
      targetZone: "Onderrug L4–L5 & L5–S1",
      mechanisms: [
        {
          title: "Gedoseerde Eigengewicht-Ontlasting",
          detail:
            "In rugligging bij 10°–18° daalt de axiale onderrugdruk geleidelijk — zonder abrupte motorkracht of bloeddrukstijging in het hoofd.",
        },
        {
          title: "Vering door Karpaten-Grenen",
          detail:
            "Anders dan starre stalen banken veert gelamineerd Karpaten-grenen microscopisch mee op elke ademhaling en ontspant het gespannen rugspieren.",
        },
        {
          title: "Training van de Diepe Multifidus",
          detail:
            "Zodra stijfheid afneemt, trainen kleine bekkenkantelingen onder tractie de diepe stabilisatoren voor een rechte lichaamshouding.",
        },
      ],
      routineSteps: [
        {
          phase: "Week 1–2 (Milde Ontlasting)",
          angle: "8° – 12°",
          action:
            "Ontspannen rugligging + rustige buikademhaling en langzame enkelcirkels (8 min).",
        },
        {
          phase: "Week 3–4 (Mobiliteit)",
          angle: "12° – 18°",
          action:
            "Voeg milde bekkenkantelingen en pijnvrije, afwisselende knieglijders toe.",
        },
        {
          phase: "Maand 2+ (Stabilisatie)",
          angle: "18° – 25°",
          action:
            "Progressieve core-stabilisatie met kleine uitslag voor blijvend dagelijks comfort.",
        },
      ],
      safetyNote:
        "Overleg altijd eerst met uw arts vóór het starten met tractieoefeningen bij acute schijfextrusie, toenemende beenzwakte of gevoelloosheid.",
      faqs: [
        {
          q: "Welke starthoek is geschikt voor gevoelige L4–L5-tussenwervelschijven?",
          a: "Begin mild op 8° tot 12° gedurende 6–8 minuten, zodat de onderrugspieren zonder beschermingsspasme ontspannen. Verhoog de hoek pas bij volledig comfort.",
        },
        {
          q: "Kies ik voor wandmontage of de vrijstaande standaard?",
          a: "De biomechanica is identiek. Kies wandmontage (16\" balkafstand) in een eigen woning of de demonteerbare boorvrije standaard in een huurwoning.",
        },
      ],
    },
  },
  "sciatica-relief": {
    es: {
      shortTitle: "Ciática y Nervio Ciático",
      title: "Tracción Inclinada Controlada para Nervio Ciático Inflamado y Zona Lumbar",
      eyebrow: "Tensión Lumbar y de Pierna • Confort Ciático",
      summary:
        "Las molestias irradiadas del nervio ciático inflamado hacia el glúteo y la pierna suelen agravarse al estar sentado mucho tiempo. La descarga suave en ángulo bajo con rodillas ligeramente flexionadas libera la tensión lumbar y piriforme sin estrés en los tobillos.",
      recommendedAngle: "10° – 18° Inclinación",
      dailyDuration: "10–12 min diarios",
      targetZone: "L4–S1 y Trayecto Ciático",
      mechanisms: [
        {
          title: "Cero Torsión en Tobillos",
          detail:
            "Los agarres de tobillo de las mesas de inversión giran la pelvis e irritan el nervio ciático. Las empuñaduras superiores dejan piernas y caderas relajadas.",
        },
        {
          title: "Deslizamientos Unilaterales Suaves",
          detail:
            "Flexionar una rodilla suavemente sobre el pino liso reduce la tensión isquiotibial mientras apoya la descompresión lumbar.",
        },
      ],
      routineSteps: [
        {
          phase: "Paso 1 (Asentamiento)",
          angle: "10° – 12°",
          action:
            "Recuéstese con las rodillas ligeramente dobladas; relaje los hombros y respire profundo 4 minutos.",
        },
        {
          phase: "Paso 2 (Deslizamiento Suave)",
          angle: "12° – 16°",
          action:
            "Realice flexiones lentas de tobillo y deslizamientos alternos de una pierna sin dolor.",
        },
        {
          phase: "Paso 3 (Reposo y Salida)",
          angle: "10°",
          action:
            "Descanse 2 minutos pasivamente y luego gire suavemente de costado antes de levantarse.",
        },
      ],
      safetyNote:
        "Deténgase de inmediato si algún movimiento aumenta el dolor irradiado agudo debajo de la rodilla y consulte a un médico.",
      faqs: [
        {
          q: "¿Por qué una tabla inclinada supera a los estiramientos en el suelo para la ciática?",
          a: "Los estiramientos en el suelo pueden comprimir los discos lumbares al flexionarse. La tabla Evminov descarga primero la gravedad axial para estirar con baja presión discal.",
        },
      ],
    },
    fr: {
      shortTitle: "Nerf Sciatique Coincé",
      title: "Décompression Douce à Domicile pour Nerf Sciatique Coincé et Lombaires",
      eyebrow: "Tension Lombaire & Jambe • Confort Sciatique",
      summary:
        "Les gênes d'un nerf sciatique coincé irradiant dans la fesse et la jambe sont souvent aggravées par la position assise prolongée. Une décharge douce à faible angle avec genoux fléchis relâche les tissus lombaires et piriformes.",
      recommendedAngle: "10° – 18° Inclinaison",
      dailyDuration: "10–12 min/jour",
      targetZone: "L4–S1 & Trajet Sciatique",
      mechanisms: [
        {
          title: "Aucune Torsion des Chevilles",
          detail:
            "Les pinces de cheville des tables d'inversion tordent souvent le bassin. Les poignées hautes laissent vos jambes et hanches totalement détendues.",
        },
        {
          title: "Glissés Unilatéraux en Douceur",
          detail:
            "Plier doucement un genou le long du pin lisse relâche les ischio-jambiers tout en favorisant la décompression lombaire.",
        },
      ],
      routineSteps: [
        {
          phase: "Étape 1 (Relâchement)",
          angle: "10° – 12°",
          action:
            "Allongez-vous genoux légèrement fléchis ; détendez les épaules et respirez profondément 4 min.",
        },
        {
          phase: "Étape 2 (Glissé Doux)",
          angle: "12° – 16°",
          action:
            "Effectuez des flexions de chevilles lentes et des glissés d'une jambe sans douleur.",
        },
        {
          phase: "Étape 3 (Repos & Sortie)",
          angle: "10°",
          action:
            "Reposez-vous 2 minutes puis roulez doucement sur le côté avant de vous lever.",
        },
      ],
      safetyNote:
        "Arrêtez immédiatement si un mouvement accentue une douleur vive sous le genou et consultez un médecin.",
      faqs: [
        {
          q: "Pourquoi la planche inclinée est-elle plus douce que les étirements au sol ?",
          a: "Elle supprime d'abord la gravité axiale afin que les muscles s'allongent pendant que la pression discale reste faible.",
        },
      ],
    },
    uk: {
      shortTitle: "Защемлення Сідничного Нерва",
      title: "Контрольована Похила Витяжка при Защемленні Сідничного Нерва та Ішіасі",
      eyebrow: "Поперек та Нога • Комфорт при Ішіасі",
      summary:
        "Дискомфорт від защемлення сідничного нерва, що віддає у сідницю чи ногу, часто посилюється від тривалого сидіння. М'яке розвантаження під малим кутом із злегка зігнутими колінами плавно знімає напругу попереку та грушоподібного м'яза.",
      recommendedAngle: "10° – 18° Нахил",
      dailyDuration: "10–12 хв щодня",
      targetZone: "L4–S1 та Сідничний Нерв",
      mechanisms: [
        {
          title: "Нульовий Тиск на Щиколотки",
          detail:
            "Фіксатори щиколоток інверсійних столів часто скручують таз і подразнюють нерв. Верхні ручки каретки залишають ноги та таз повністю вільними.",
        },
        {
          title: "М'яке Почергове Ковзання Ніг",
          detail:
            "Легке згинання одного коліна по гладкій сосні знімає натяг задньої поверхні стегна під час поперекової декомпресії.",
        },
      ],
      routineSteps: [
        {
          phase: "Крок 1 (Розслаблення)",
          angle: "10° – 12°",
          action:
            "Ляжте на спину із злегка зігнутими колінами; розслабте плечі й глибоко дихайте 4 хвилини.",
        },
        {
          phase: "Крок 2 (Плавне Ковзання)",
          angle: "12° – 16°",
          action:
            "Виконуйте повільні рухи стопами та безболісне почергове ковзання ногами.",
        },
        {
          phase: "Крок 3 (Спокійний Вихід)",
          angle: "10°",
          action:
            "Відпочиньте 2 хвилини, потім обережно переверніться на бік перед підйомом.",
        },
      ],
      safetyNote:
        "Негайно припиніть заняття, якщо рух посилює різкий біль нижче коліна, і зверніться до лікаря при сильному онімінні чи слабкості.",
      faqs: [
        {
          q: "Чому похила дошка краща за звичайну розтяжку на підлозі при ішіасі?",
          a: "Розтяжка на підлозі часто стискає диски при нахилах. Дошка Євмінова спершу знімає осьове навантаження, дозволяючи м'язам подовжуватися без тиску на диски.",
        },
      ],
    },
    ru: {
      shortTitle: "Защемление Седалищного Нерва",
      title: "Контролируемая Наклонная Разгрузка при Защемлении Седалищного Нерва и Ишиасе",
      eyebrow: "Поясница и Нога • Снятие Напряжения Ишиаса",
      summary:
        "Дискомфорт от защемления седалищного нерва, отдающий в ягодицу или ногу, часто усиливается от длительного сидения. Мягкая разгрузка под малым углом со слегка согнутыми коленями плавно снимает напряжение поясницы и грушевидной мышцы.",
      recommendedAngle: "10° – 18° Наклон",
      dailyDuration: "10–12 мин ежедневно",
      targetZone: "L4–S1 и Седалищный Нерв",
      mechanisms: [
        {
          title: "Нулевая Нагрузка на Лодыжки",
          detail:
            "Зажимы лодыжек инверсионных столов часто скручивают таз и раздражают нерв. Верхние рукояти каретки оставляют ноги и таз свободными.",
        },
        {
          title: "Мягкое Поочерёдное Скольжение Ног",
          detail:
            "Лёгкое сгибание одного колена по гладкой сосне снижает натяжение бицепса бедра во время поясничной декомпрессии.",
        },
      ],
      routineSteps: [
        {
          phase: "Шаг 1 (Расслабление)",
          angle: "10° – 12°",
          action:
            "Лягте на спину со слегка согнутыми коленями; расслабьте плечи и глубоко дышите 4 минуты.",
        },
        {
          phase: "Шаг 2 (Плавное Скольжение)",
          angle: "12° – 16°",
          action:
            "Выполняйте медленные движения стопами и безболезненное поочерёдное скольжение ногами.",
        },
        {
          phase: "Шаг 3 (Спокойный Выход)",
          angle: "10°",
          action:
            "Отдохните 2 минуты, затем аккуратно перевернитесь на бок перед подъёмом.",
        },
      ],
      safetyNote:
        "Немедленно остановитесь, если движение усиливает резкую боль ниже колена, и обратитесь к врачу при сильном онемении или слабости.",
      faqs: [
        {
          q: "Почему наклонная доска лучше обычной растяжки на полу при ишиасе?",
          a: "Растяжка на полу часто сжимает диски при наклонах. Доска Евминова сначала снимает осевую нагрузку, позволяя мышцам удлиняться без давления на диски.",
        },
      ],
    },
    de: {
      shortTitle: "Ischias & Nervenreizung",
      title: "Kontrollierte Schrägtraktion für Ischias-Komfort & Lendenentlastung",
      eyebrow: "Lenden- & Beinspannung • Ischias-Komfort",
      summary:
        "Ausstrahlende Spannungen in Gesäß und Bein verstärken sich oft durch langes Sitzen. Sanfte Flachwinkel-Entlastung mit leicht gebeugten Knien beruhigt Lenden- und Piriformis-Gewebe ohne Knöchelstress.",
      recommendedAngle: "10° – 18° Neigung",
      dailyDuration: "10–12 Min. täglich",
      targetZone: "L4–S1 & Ischiasverlauf",
      mechanisms: [
        {
          title: "Keine Torsion an den Knöcheln",
          detail:
            "Knöchelklammern von Inversionsbänken verdrehen oft das Becken und reizen den Nerv. Die oberen Handgriffe lassen Beine und Hüften frei und entspannt.",
        },
        {
          title: "Sanftes einseitiges Beingleiten",
          detail:
            "Das leichte Beugen eines Knies auf der glatten Kiefer reduziert Zug auf die Oberschenkelrückseite während der Lendenentlastung.",
        },
      ],
      routineSteps: [
        {
          phase: "Schritt 1 (Ankommen)",
          angle: "10° – 12°",
          action:
            "Mit leicht gebeugten Knien zurücklegen; Schultern lösen und 4 Minuten tief durchatmen.",
        },
        {
          phase: "Schritt 2 (Sanftes Gleiten)",
          angle: "12° – 16°",
          action:
            "Langsames Fußwippen und schmerzfreies, abwechselndes Gleiten eines Beins ausführen.",
        },
        {
          phase: "Schritt 3 (Ruhen & Absteigen)",
          angle: "10°",
          action:
            "2 Minuten passiv nachruhen, dann vor dem Aufstehen behutsam über die Seite abrollen.",
        },
      ],
      safetyNote:
        "Beenden Sie die Einheit sofort, falls eine Bewegung stechenden Schmerz unterhalb des Knies verstärkt, und lassen Sie starke Taubheit oder Schwäche ärztlich abklären.",
      faqs: [
        {
          q: "Warum ist ein Schrägbrett bei Ischias angenehmer als Bodendehnung?",
          a: "Bodendehnungen stauchen beim Vorbeugen oft die Lendenbandscheiben. Das Evminov Board nimmt zuerst die axiale Schwerkraft heraus, damit Muskeln bei geringem Bandscheibendruck entspannen.",
        },
      ],
    },
    pl: {
      shortTitle: "Rwa Kulszowa i Ucisk Nerwu",
      title: "Kontrolowana Trakcja Skośna dla Ulgi przy Rwie Kulszowej i Odciążenia Lędźwi",
      eyebrow: "Napięcie Lędźwi i Nogi • Komfort Rwy Kulszowej",
      summary:
        "Promieniujące napięcie w pośladku i nodze często nasila się po długim siedzeniu. Łagodne odciążenie pod niskim kątem ze lekko ugiętymi kolanami wycisza tkanki lędźwiowe i mięsień gruszkowaty bez obciążania kostek.",
      recommendedAngle: "10° – 18° Nachylenie",
      dailyDuration: "10–12 min dziennie",
      targetZone: "L4–S1 i Przebieg Nerwu Kulszowego",
      mechanisms: [
        {
          title: "Zero Skręcania przy Kostkach",
          detail:
            "Klamry na kostkach w stołach inwersyjnych często skręcają miednicę i drażnią nerw. Górne uchwyty pozostawiają nogi i biodra całkowicie swobodne.",
        },
        {
          title: "Delikatne Jednostronne Ślizgi Nogi",
          detail:
            "Lekkie ugięcie jednego kolana na gładkiej sośnie zmniejsza ciągnięcie tylnej taśmy uda podczas odciążania dolnych pleców.",
        },
      ],
      routineSteps: [
        {
          phase: "Krok 1 (Wyciszenie)",
          angle: "10° – 12°",
          action:
            "Połóż się ze lekko ugiętymi kolanami; rozluźnij barki i oddychaj głęboko przez 4 minuty.",
        },
        {
          phase: "Krok 2 (Łagodne Ślizgi)",
          angle: "12° – 16°",
          action:
            "Wykonaj powolne ruchy stopami oraz bezbolesne, naprzemienne ślizgi jednej nogi.",
        },
        {
          phase: "Krok 3 (Odpoczynek i Zejście)",
          angle: "10°",
          action:
            "Odpocznij biernie przez 2 minuty, a przed wstaniem powoli przetocz się na bok.",
        },
      ],
      safetyNote:
        "Przerwij sesję natychmiast, jeśli jakikolwiek ruch nasila ostry ból poniżej kolana, i skonsultuj z lekarzem silne drętwienie lub osłabienie.",
      faqs: [
        {
          q: "Dlaczego skośna deska jest przyjemniejsza przy rwie kulszowej niż rozciąganie na podłodze?",
          a: "Skłony na podłodze często ściskają krążki lędźwiowe. Deska Evminova najpierw zdejmuje grawitację osiową, pozwalając mięśniom rozluźnić się przy niskim ciśnieniu w dyskach.",
        },
      ],
    },
    nl: {
      shortTitle: "Ischias & Zenuwirritatie",
      title: "Gecontroleerde Schuine Tractie voor Ischias-Comfort & Onderrugontlasting",
      eyebrow: "Onderrug- & Beenspanning • Ischias Comfort",
      summary:
        "Uitstralende spanning in bil en been verergert vaak door lang zitten. Milde lage-hoek ontlasting met licht gebogen knieën kalmeert onderrug- en piriformisweefsel zonder enkelbelasting.",
      recommendedAngle: "10° – 18° Helling",
      dailyDuration: "10–12 min per dag",
      targetZone: "L4–S1 & Ischiasbaan",
      mechanisms: [
        {
          title: "Geen Torsie bij de Enkels",
          detail:
            "Enkelklemmen van inversietafels verdraaien vaak het bekken en prikkelen de zenuw. De bovenste handgrepen laten benen en heupen vrij en ontspannen.",
        },
        {
          title: "Milde Eenzijdige Beenglijder",
          detail:
            "Het licht buigen van één knie op het gladde grenen vermindert trekspanning op de hamstrings tijdens onderrugontlasting.",
        },
      ],
      routineSteps: [
        {
          phase: "Stap 1 (Tot Rust Komen)",
          angle: "10° – 12°",
          action:
            "Ga liggen met licht gebogen knieën; ontspan schouders en adem 4 minuten diep door.",
        },
        {
          phase: "Stap 2 (Zacht Glijden)",
          angle: "12° – 16°",
          action:
            "Voer langzame voetbewegingen en pijnvrij, afwisselend glijden met één been uit.",
        },
        {
          phase: "Stap 3 (Rusten & Afstappen)",
          angle: "10°",
          action:
            "Rust 2 minuten passief na en rol daarna behoedzaam via de zijkant af voordat u opstaat.",
        },
      ],
      safetyNote:
        "Stop de sessie direct als een beweging scherpe pijn onder de knie verergert en laat ernstige gevoelloosheid of krachtverlies medisch beoordelen.",
      faqs: [
        {
          q: "Waarom is een schuine plank bij ischias prettiger dan vloerstrekkingen?",
          a: "Vloeroefeningen comprimeren bij vooroverbuigen vaak de lumbale schijven. Het Evminov Board haalt eerst de axiale zwaartekracht weg, zodat spieren ontspannen bij lage schijfdruk.",
        },
      ],
    },
  },
  "degenerative-disc-disease": {
    es: {
      shortTitle: "Desgaste Discal y Discopatía",
      title: "Movilidad y Descarga Diaria ante Desgaste de Discos Lumbares",
      eyebrow: "Longevidad Activa • Alivio de Rigidez Matutina",
      summary:
        "Los discos intervertebrales adultos carecen de vasos sanguíneos directos y con los años sufren desgaste y pérdida de hidratación. De 5 a 10 minutos diarios de descarga inclinada y micromovimientos suaves restauran la fluidez al moverse.",
      recommendedAngle: "8° – 15° Inclinación Suave",
      dailyDuration: "8–10 min diarios",
      targetZone: "Columna Lumbar y Torácica",
      mechanisms: [
        {
          title: "Opción Ultra Suave de Bajo Ángulo",
          detail:
            "Los ángulos de 8°–12° ofrecen descarga axial reconfortante sin esfuerzo cardiovascular, muy popular entre mayores de 55 años con el modelo Aliso ligero.",
        },
        {
          title: "Micromovimientos de Bombeo Rítmico",
          detail:
            "La respiración lenta y pequeñas flexiones de pies estimulan la movilidad espinal sin impacto articular.",
        },
      ],
      routineSteps: [
        {
          phase: "Reinicio Matutino",
          angle: "8° – 12°",
          action:
            "5 minutos de elongación supina relajada para aliviar la rigidez al despertar.",
        },
        {
          phase: "Descanso Nocturno",
          angle: "10° – 15°",
          action:
            "5 minutos de inclinaciones pélvicas suaves y reposo tranquilo antes de dormir.",
        },
      ],
      safetyNote:
        "Adultos con osteoporosis avanzada o fracturas vertebrales deben contar con autorización médica antes de usar equipos de tracción.",
      faqs: [
        {
          q: "¿Qué modelo Evminov es más ligero y fácil de ajustar para mayores?",
          a: "La tabla de Aliso Selecto pesa solo 19–21 lb (~15% menos que el pino), facilitando el cambio de ángulo sin esfuerzo.",
        },
      ],
    },
    fr: {
      shortTitle: "Discopathie & Arthrose Lombaire",
      title: "Mobilité et Hydratation Discale face à la Discopathie Dégénérative",
      eyebrow: "Longévité Active • Soulagement Matinal",
      summary:
        "Les disques intervertébraux adultes n'ont pas de vaisseaux sanguins directs et s'adaptent mieux avec des cycles réguliers de décharge et de micro-mouvements doux en cas de discopathie ou d'arthrose lombaire. 5 à 10 minutes par jour redonnent de l'aisance.",
      recommendedAngle: "8° – 15° Inclinaison Douce",
      dailyDuration: "8–10 min/jour",
      targetZone: "Colonne Lombaire & Thoracique",
      mechanisms: [
        {
          title: "Angle Ultra-Doux Sans Effort Cardiaque",
          detail:
            "Une inclinaison de 8° à 12° soulage la colonne en douceur — très appréciée des 55+ avec la planche légère en Aulne.",
        },
        {
          title: "Micro-Mouvements Rythmés",
          detail:
            "Respiration lente et flexions des pieds stimulent la mobilité vertébrale sans choc articulaire.",
        },
      ],
      routineSteps: [
        {
          phase: "Réveil Matinal",
          angle: "8° – 12°",
          action:
            "5 minutes d'élongation dorsale détendue pour dissiper la raideur nocturne.",
        },
        {
          phase: "Détente du Soir",
          angle: "10° – 15°",
          action:
            "5 minutes de bascules pelviennes douces avant le coucher.",
        },
      ],
      safetyNote:
        "En cas d'ostéoporose avancée ou de fracture vertébrale, demandez l'avis de votre médecin avant toute traction.",
      faqs: [
        {
          q: "Quel modèle Evminov est le plus léger à manipuler pour les seniors ?",
          a: "La planche en Aulne Sélectionné ne pèse que 8,6 à 9,5 kg (~15 % plus légère que le pin).",
        },
      ],
    },
    uk: {
      shortTitle: "Остеохондроз та Живлення Дисків",
      title: "Щоденне Розвантаження та Рухливість при Остеохондрозі й Скутості Спини",
      eyebrow: "Активне Довголіття • Профілактика Остеохондрозу",
      summary:
        "Міжхребцеві диски дорослих не мають власних кровоносних судин і при остеохондрозі чи віковому стисненні потребують циклів м'якого розвантаження й живлення. 5–10 хвилин щодня повертають легкість рухів.",
      recommendedAngle: "8° – 15° М'який Нахил",
      dailyDuration: "8–10 хв щодня",
      targetZone: "Поперековий та Грудний Відділи",
      mechanisms: [
        {
          title: "Ультрам'який Кут без Навантаження на Серце",
          detail:
            "Нахил 8°–12° забезпечує делікатне розвантаження без стрибків тиску — особливо популярний серед людей 55+ із легкою дошкою з вільхи.",
        },
        {
          title: "Ритмічні Насосні Мікрорухи",
          detail:
            "Спокійне дихання та легкі рухи стопами стимулюють рухливість хребта без навантаження на суглоби.",
        },
      ],
      routineSteps: [
        {
          phase: "Ранкове Перезавантаження",
          angle: "8° – 12°",
          action:
            "5 хвилин розслабленої витяжки на спині для зняття ранкової скутості.",
        },
        {
          phase: "Вечірнє Розслаблення",
          angle: "10° – 15°",
          action:
            "5 хвилин м'яких нахилів таза та спокійного відпочинку перед сном.",
        },
      ],
      safetyNote:
        "Людям із вираженим остеопорозом або переломами хребців необхідний дозвіл лікаря перед використанням тренажера.",
      faqs: [
        {
          q: "Яка модель Євмінова найлегша для старших користувачів?",
          a: "Дошка з Добірної Вільхи важить лише 8,6–9,5 кг (~15% легша за сосну), тому її дуже легко переставляти.",
        },
      ],
    },
    ru: {
      shortTitle: "Остеохондроз и Питание Дисков",
      title: "Ежедневная Разгрузка и Подвижность при Остеохондрозе и Скованности",
      eyebrow: "Активное Долголетие • Профилактика Остеохондроза",
      summary:
        "Межпозвоночные диски взрослых не имеют прямого кровоснабжения и при остеохондрозе или возрастном сжатии нуждаются в регулярных циклах разгрузки и мягкого движения. 5–10 минут в день возвращают лёгкость спине.",
      recommendedAngle: "8° – 15° Мягкий Наклон",
      dailyDuration: "8–10 мин ежедневно",
      targetZone: "Поясничный и Грудной Отделы",
      mechanisms: [
        {
          title: "Ультрамягкий Угол без Нагрузки на Сердце",
          detail:
            "Наклон 8°–12° даёт деликатную разгрузку без скачков давления — популярен среди пользователей 55+ с лёгкой доской из ольхи.",
        },
        {
          title: "Ритмичные Насосные Микродвижения",
          detail:
            "Спокойное дыхание и лёгкие движения стопами стимулируют подвижность позвоночника без ударной нагрузки.",
        },
      ],
      routineSteps: [
        {
          phase: "Утренняя Разминка",
          angle: "8° – 12°",
          action:
            "5 минут расслабленной вытяжки на спине для снятия утренней скованности.",
        },
        {
          phase: "Вечернее Расслабление",
          angle: "10° – 15°",
          action:
            "5 минут мягких наклонов таза и спокойного отдыха перед сном.",
        },
      ],
      safetyNote:
        "При выраженном остеопорозе или переломах позвонков необходимо получить разрешение врача перед занятиями.",
      faqs: [
        {
          q: "Какая модель Евминова самая лёгкая для пожилых пользователей?",
          a: "Доска из Отборной Ольхи весит всего 8,6–9,5 кг (~15% легче сосны), поэтому угол наклона меняется без усилий.",
        },
      ],
    },
    de: {
      shortTitle: "Osteochondrose & Bandscheiben",
      title: "Tägliche Versorgung & Beweglichkeit bei Osteochondrose & Steifheit",
      eyebrow: "Aktive Langlebigkeit • Gegen Morgensteifheit",
      summary:
        "Bandscheiben Erwachsener besitzen keine direkten Blutgefäße und profitieren bei Osteochondrose und altersbedingter Steifheit von regelmäßiger Entlastung und sanfter Bewegung. 5 bis 10 Minuten täglich geben geschmeidige Mobilität zurück.",
      recommendedAngle: "8° – 15° Sanfte Neigung",
      dailyDuration: "8–10 Min. täglich",
      targetZone: "Lenden- & Brustwirbelsäule",
      mechanisms: [
        {
          title: "Besonders sanfter Winkel ohne Kreislaufbelastung",
          detail:
            "Winkel von 8°–12° entlasten wohltuend ohne Blutdruckspitzen — besonders beliebt ab 55+ mit dem leichten Erlenholz-Modell.",
        },
        {
          title: "Rhythmische Pump-Mikrobewegungen",
          detail:
            "Ruhige Atmung und kleine Fußbewegungen fördern die Wirbelsäulenmobilität ganz ohne Gelenkstöße.",
        },
      ],
      routineSteps: [
        {
          phase: "Morgen-Reset",
          angle: "8° – 12°",
          action:
            "5 Minuten entspannte Streckung in Rückenlage zum Lösen nächtlicher Steifheit.",
        },
        {
          phase: "Abend-Entspannung",
          angle: "10° – 15°",
          action:
            "5 Minuten sanfte Beckenkippungen und ruhiges Nachruhen vor dem Schlafengehen.",
        },
      ],
      safetyNote:
        "Personen mit fortgeschrittener Osteoporose oder Wirbelfrakturen benötigen vor der Nutzung von Traktionsgeräten eine ärztliche Freigabe.",
      faqs: [
        {
          q: "Welches Evminov-Modell ist für Senioren am leichtesten zu handhaben?",
          a: "Das Select Erlenholz-Board wiegt nur 8,6–9,5 kg (19–21 lbs, rund 15 % leichter als Kiefer) und lässt sich mühelos verstellen.",
        },
      ],
    },
    pl: {
      shortTitle: "Dyskopatia i Krążki",
      title: "Codzienne Nawodnienie Krążków i Ruchomość przy Dyskopatii oraz Sztywności",
      eyebrow: "Aktywna Długowieczność • Przeciw Porannej Sztywności",
      summary:
        "Krążki międzykręgowe dorosłych nie mają bezpośrednich naczyń krwionośnych i zyskują na regularnym odciążeniu oraz łagodnym ruchu przy dyskopatii i sztywności związanej z wiekiem. 5–10 minut dziennie przywraca płynną ruchomość.",
      recommendedAngle: "8° – 15° Łagodne Nachylenie",
      dailyDuration: "8–10 min dziennie",
      targetZone: "Kręgosłup Lędźwiowy i Piersiowy",
      mechanisms: [
        {
          title: "Wyjątkowo Łagodny Kąt bez Obciążania Krążenia",
          detail:
            "Kąty 8°–12° kojąco odciążają bez skoków ciśnienia krwi — szczególnie cenione po 55. roku życia w połączeniu z lekkim modelem z olchy.",
        },
        {
          title: "Rytmiczne Mikroruchy Pompujące",
          detail:
            "Spokojny oddech i drobne ruchy stopami wspierają ruchomość kręgosłupa bez żadnych wstrząsów stawowych.",
        },
      ],
      routineSteps: [
        {
          phase: "Poranny Reset",
          angle: "8° – 12°",
          action:
            "5 minut odprężonego wydłużania na plecach, aby rozluźnić poranną sztywność.",
        },
        {
          phase: "Wieczorny Relaks",
          angle: "10° – 15°",
          action:
            "5 minut łagodnych przechyłów miednicy i spokojnego wyciszenia przed snem.",
        },
      ],
      safetyNote:
        "Osoby z zaawansowaną osteoporozą lub złamaniami kręgów potrzebują przed użyciem sprzętu trakcyjnego zgody lekarza.",
      faqs: [
        {
          q: "Który model Evminova jest najlżejszy w obsłudze dla seniorów?",
          a: "Model Select z drewna olchowego waży zaledwie 8,6–9,5 kg (19–21 lbs, ok. 15% lżejszy od sosny) i bardzo łatwo go regulować.",
        },
      ],
    },
    nl: {
      shortTitle: "Discopathie & Slijtage",
      title: "Dagelijkse Verzorging & Mobiliteit bij Discopathie & Stijfheid",
      eyebrow: "Actieve Levenskwaliteit • Tegen Ochtendstijfheid",
      summary:
        "Tussenwervelschijven bij volwassenen hebben geen directe bloedvaten en profiteren bij degeneratieve discopathie en leeftijdsgerelateerde stijfheid van regelmatige ontlasting en zachte beweging. 5 tot 10 minuten per dag brengt soepele mobiliteit terug.",
      recommendedAngle: "8° – 15° Milde Helling",
      dailyDuration: "8–10 min per dag",
      targetZone: "Lumbale & Thoracale Wervelkolom",
      mechanisms: [
        {
          title: "Extra Milde Hoek Zonder Circulatiebelasting",
          detail:
            "Hoeken van 8°–12° ontlasten weldadig zonder bloeddrukpieken — bijzonder geliefd bij 55+ gebruikers met het lichte elzenhouten model.",
        },
        {
          title: "Ritmische Pomp-Microbewegingen",
          detail:
            "Rustige ademhaling en kleine voetbewegingen stimuleren wervelkolommobiliteit zonder gewrichtsschokken.",
        },
      ],
      routineSteps: [
        {
          phase: "Ochtend-Reset",
          angle: "8° – 12°",
          action:
            "5 minuten ontspannen verlenging in rugligging om nachtelijke stijfheid los te maken.",
        },
        {
          phase: "Avond-Ontspanning",
          angle: "10° – 15°",
          action:
            "5 minuten milde bekkenkantelingen en rustig narusten voor het slapengaan.",
        },
      ],
      safetyNote:
        "Personen met gevorderde osteoporose of wervelfracturen hebben eerst medische goedkeuring nodig voordat zij tractieapparatuur gebruiken.",
      faqs: [
        {
          q: "Welk Evminov-model is voor senioren het lichtst te hanteren?",
          a: "Het Select Elzenhouten bord weegt slechts 8,6–9,5 kg (19–21 lbs, ca. 15% lichter dan grenen) en laat zich moeiteloos verstellen.",
        },
      ],
    },
  },
  "lower-back-pain": {
    es: {
      shortTitle: "Alivio Lumbar Diario",
      title: "Rutina Casera de 10 Minutos para la Tensión Lumbar Crónica",
      eyebrow: "Higiene Espinal Diaria • Solución Universal",
      summary:
        "Ya sea que pase 9 horas sentado o de pie todo el turno, la gravedad comprime su espalda baja. Diez minutos diarios en la tabla Evminov restauran el confort lumbar cada noche.",
      recommendedAngle: "12° – 20° Inclinación",
      dailyDuration: "10 min diarios",
      targetZone: "Espalda Baja y Caderas",
      mechanisms: [
        {
          title: "Descompresión Inmediata al Final del Día",
          detail:
            "Recostarse boca arriba revierte horas de compresión en minutos sin salir de casa.",
        },
        {
          title: "Liberación de Psoas y Flexores de Cadera",
          detail:
            "Los deslizamientos suaves alargan los flexores de cadera tensos que tiran de la curvatura lumbar.",
        },
      ],
      routineSteps: [
        {
          phase: "Liberar",
          angle: "12° – 15°",
          action: "4 minutos de tracción supina sujetando el carro suavemente.",
        },
        {
          phase: "Activar",
          angle: "15° – 20°",
          action: "4 minutos de puentes de glúteo suaves y pedaleos alternos.",
        },
        {
          phase: "Asentar",
          angle: "12°",
          action: "2 minutos de respiración tranquila antes de incorporarse.",
        },
      ],
      safetyNote:
        "Mantenga movimientos fluidos y sin dolor; nunca salte de la tabla al terminar la descarga.",
      faqs: [
        {
          q: "¿Qué tan rápido suelen sentir alivio de la rigidez lumbar diaria?",
          a: "La mayoría nota la espalda más ligera tras su primera sesión de 10 minutos, consolidando estabilidad en 3–4 semanas.",
        },
      ],
    },
    fr: {
      shortTitle: "Soulagement Lombaire Quotidien",
      title: "Routine Maison de 10 Minutes contre la Tension Lombaire Quotidienne",
      eyebrow: "Hygiène Vertébrale • Solution Universelle",
      summary:
        "Assis 9 heures au bureau ou debout toute la journée, la gravité comprime vos lombaires. Dix minutes par soir sur la planche Evminov réinitialisent le confort dorsal.",
      recommendedAngle: "12° – 20° Inclinaison",
      dailyDuration: "10 min/jour",
      targetZone: "Bas du Dos & Hanches",
      mechanisms: [
        {
          title: "Décompression Immédiate en Fin de Journée",
          detail:
            "S'allonger sur le dos inverse des heures de compression en quelques minutes chez vous.",
        },
        {
          title: "Relâchement du Psoas et des Hanches",
          detail:
            "Les glissés de jambes détendent les fléchisseurs de hanche qui tirent sur les lombaires.",
        },
      ],
      routineSteps: [
        {
          phase: "Relâcher",
          angle: "12° – 15°",
          action: "4 minutes de traction dorsale en tenant doucement le chariot.",
        },
        {
          phase: "Activer",
          angle: "15° – 20°",
          action: "4 minutes de ponts fessiers doux et pédalages lents.",
        },
        {
          phase: "Stabiliser",
          angle: "12°",
          action: "2 minutes de respiration calme avant de vous relever.",
        },
      ],
      safetyNote:
        "Gardez des mouvements fluides et sans douleur ; ne sautez jamais de la planche après la décharge.",
      faqs: [
        {
          q: "Au bout de combien de temps ressent-on un soulagement ?",
          a: "La plupart des utilisateurs sentent un dos plus léger dès la première séance de 10 minutes, avec une stabilité accrue en 3 à 4 semaines.",
        },
      ],
    },
    uk: {
      shortTitle: "Щоденне Зняття Болю в Попереку",
      title: "10-Хвилинна Домашня Програма при Щоденній Напрузі в Попереку",
      eyebrow: "Щоденна Гігієна Хребта • Універсальне Рішення",
      summary:
        "Сидите за комп'ютером по 9 годин або цілий день на ногах? Гравітація постійно стискає поперек. Десять хвилин на дошці Євмінова щовечора повертають легкість і комфорт.",
      recommendedAngle: "12° – 20° Нахил",
      dailyDuration: "10 хв щодня",
      targetZone: "Поперек та Стегна",
      mechanisms: [
        {
          title: "Миттєва Декомпресія Наприкінці Дня",
          detail:
            "Лежання на спині під кутом за лічені хвилини компенсує години сидячого або стоячого навантаження.",
        },
        {
          title: "Розслаблення Попереково-Клубового М'яза",
          detail:
            "М'яке ковзання ногами подовжує затиснуті згиначі стегна, які тягнуть поперек.",
        },
      ],
      routineSteps: [
        {
          phase: "Зняття Напруги",
          angle: "12° – 15°",
          action: "4 хвилини спокійної витяжки на спині, тримаючись за каретку.",
        },
        {
          phase: "Активація",
          angle: "15° – 20°",
          action: "4 хвилини м'яких підйомів таза та почергового «велосипеда».",
        },
        {
          phase: "Завершення",
          angle: "12°",
          action: "2 хвилини спокійного дихання перед плавним підйомом.",
        },
      ],
      safetyNote:
        "Виконуйте рухи плавно і без болю; ніколи не зістрибуйте різко з дошки після розвантаження.",
      faqs: [
        {
          q: "Як швидко відчувається полегшення при щоденній скутості попереку?",
          a: "Більшість користувачів відчувають легкість уже після першого 10-хвилинного сеансу, а стійка стабільність формується за 3–4 тижні.",
        },
      ],
    },
    ru: {
      shortTitle: "Ежедневное Снятие Боли в Пояснице",
      title: "10-Минутная Домашняя Программа при Хроническом Напряжении Поясницы",
      eyebrow: "Ежедневная Гигиена Позвоночника • Универсальное Решение",
      summary:
        "Сидите за компьютером по 9 часов или весь день на ногах? Гравитация сжимает поясницу. Десять минут на доске Евминова каждый вечер возвращают лёгкость и комфорт.",
      recommendedAngle: "12° – 20° Наклон",
      dailyDuration: "10 мин ежедневно",
      targetZone: "Поясница и Бёдра",
      mechanisms: [
        {
          title: "Мгновенная Декомпрессия в Конце Дня",
          detail:
            "Лежание на спине под углом за несколько минут компенсирует часы сидячей или стоячей нагрузки.",
        },
        {
          title: "Расслабление Пояснично-Подвздошной Мышцы",
          detail:
            "Плавное скольжение ногами удлиняет зажатые сгибатели бедра, тянущие поясничный отдел.",
        },
      ],
      routineSteps: [
        {
          phase: "Снятие Напряжения",
          angle: "12° – 15°",
          action: "4 минуты спокойной вытяжки на спине, держась за каретку.",
        },
        {
          phase: "Активация",
          angle: "15° – 20°",
          action: "4 минуты мягких ягодичных мостиков и плавных движений ногами.",
        },
        {
          phase: "Завершение",
          angle: "12°",
          action: "2 минуты спокойного дыхания перед плавным подъёмом.",
        },
      ],
      safetyNote:
        "Выполняйте движения плавно и без боли; никогда не спрыгивайте резко с доски после разгрузки.",
      faqs: [
        {
          q: "Как быстро ощущается облегчение при ежедневной скованности поясницы?",
          a: "Большинство пользователей чувствуют лёгкость уже после первого 10-минутного сеанса, а устойчивая стабильность формируется за 3–4 недели.",
        },
      ],
    },
    de: {
      shortTitle: "Tägliche Lendenentlastung",
      title: "10-Minuten-Heimroutine gegen tägliche Verspannungen im unteren Rücken",
      eyebrow: "Tägliche Wirbelsäulen-Hygiene • Universallösung",
      summary:
        "Ob 9 Stunden am Schreibtisch oder eine ganze Schicht im Stehen: Die Schwerkraft staucht Ihren unteren Rücken. Zehn Minuten abends auf dem Evminov Board stellen spürbare Leichtigkeit wieder her.",
      recommendedAngle: "12° – 20° Neigung",
      dailyDuration: "10 Min. täglich",
      targetZone: "Unterer Rücken & Hüften",
      mechanisms: [
        {
          title: "Sofortige Entlastung am Feierabend",
          detail:
            "In schräger Rückenlage kehren Sie stundenlange Kompression in wenigen Minuten zu Hause um.",
        },
        {
          title: "Psoas- & Hüftbeuger-Entspannung",
          detail:
            "Sanftes Beingleiten dehnt verkürzte Hüftbeuger, die sonst permanent an der Lendenkurve ziehen.",
        },
      ],
      routineSteps: [
        {
          phase: "Lösen",
          angle: "12° – 15°",
          action: "4 Minuten entspannte Traktion in Rückenlage mit lockerem Griff am Schlitten.",
        },
        {
          phase: "Aktivieren",
          angle: "15° – 20°",
          action: "4 Minuten sanfte Gesäßbrücken und langsames Luft-Radfahren.",
        },
        {
          phase: "Beruhigen",
          angle: "12°",
          action: "2 Minuten ruhige Atmung vor dem langsamen Aufstehen.",
        },
      ],
      safetyNote:
        "Führen Sie alle Bewegungen fließend und schmerzfrei aus; springen Sie nach der Entlastung niemals ruckartig vom Board.",
      faqs: [
        {
          q: "Wie schnell spürt man Erleichterung bei täglicher Lendensteifheit?",
          a: "Die meisten Nutzer fühlen schon nach der ersten 10-Minuten-Einheit einen spürbar leichteren Rücken; nachhaltige Stabilität baut sich in 3–4 Wochen auf.",
        },
      ],
    },
    pl: {
      shortTitle: "Codzienne Odciążenie Lędźwi",
      title: "10-Minutowa Domowa Rutyna na Codzienne Napięcie Dolnego Odcinka Pleców",
      eyebrow: "Codzienna Higiena Kręgosłupa • Rozwiązanie Uniwersalne",
      summary:
        "Niezależnie od tego, czy siedzisz 9 godzin przy biurku, czy pracujesz na stojąco: grawitacja ściska dolną część pleców. Dziesięć minut wieczorem na Desce Evminova przywraca zauważalną lekkość.",
      recommendedAngle: "12° – 20° Nachylenie",
      dailyDuration: "10 min dziennie",
      targetZone: "Dolne Plecy i Biodra",
      mechanisms: [
        {
          title: "Natychmiastowa Ulga po Pracy",
          detail:
            "W skośnym leżeniu na plecach w kilka minut odwracasz wielogodzinną kompresję bez wychodzenia z domu.",
        },
        {
          title: "Rozluźnienie Psoas i Zginaczy Bioder",
          detail:
            "Łagodne ślizgi nóg wydłużają skrócone zginacze biodra, które na co dzień ciągną krzywiznę lędźwiową.",
        },
      ],
      routineSteps: [
        {
          phase: "Rozluźnienie",
          angle: "12° – 15°",
          action: "4 minuty spokojnej trakcji na plecach ze swobodnym chwytem za wózek.",
        },
        {
          phase: "Aktywacja",
          angle: "15° – 20°",
          action: "4 minuty łagodnych mostków pośladkowych i powolnego rowerka w powietrzu.",
        },
        {
          phase: "Wyciszenie",
          angle: "12°",
          action: "2 minuty spokojnego oddechu przed powolnym wstaniem.",
        },
      ],
      safetyNote:
        "Wykonuj wszystkie ruchy płynnie i bez bólu; nigdy nie zeskakuj gwałtownie z deski po odciążeniu.",
      faqs: [
        {
          q: "Jak szybko odczuwa się ulgę przy codziennej sztywności lędźwi?",
          a: "Większość użytkowników czuje wyraźnie lżejsze plecy już po pierwszej 10-minutowej sesji; trwała stabilność buduje się w 3–4 tygodnie.",
        },
      ],
    },
    nl: {
      shortTitle: "Dagelijkse Onderrug-Ontlasting",
      title: "10-Minuten Thuisroutine tegen Dagelijkse Spanning in de Onderrug",
      eyebrow: "Dagelijkse Wervelkolomhygiëne • Universele Oplossing",
      summary:
        "Of u nu 9 uur achter een bureau zit of een hele dienst staat: zwaartekracht drukt de onderrug samen. Tien minuten 's avonds op het Evminov Board herstelt merkbaar het comfort.",
      recommendedAngle: "12° – 20° Helling",
      dailyDuration: "10 min per dag",
      targetZone: "Onderrug & Heupen",
      mechanisms: [
        {
          title: "Directe Ontlasting na Werkdag",
          detail:
            "In schuine rugligging keert u urenlange compressie binnen enkele minuten thuis om.",
        },
        {
          title: "Psoas- & Heupbuiger-Ontspanning",
          detail:
            "Zacht beenglijden verlengt strakke heupbuigers die anders blijvend aan de lumbale kromming trekken.",
        },
      ],
      routineSteps: [
        {
          phase: "Loslaten",
          angle: "12° – 15°",
          action: "4 minuten ontspannen tractie in rugligging met losse greep aan de wagen.",
        },
        {
          phase: "Activeren",
          angle: "15° – 20°",
          action: "4 minuten milde bilbruggen en langzaam fietsen in de lucht.",
        },
        {
          phase: "Kalmeren",
          angle: "12°",
          action: "2 minuten rustige ademhaling voordat u langzaam opstaat.",
        },
      ],
      safetyNote:
        "Voer alle bewegingen vloeiend en pijnvrij uit; spring na ontlasting nooit abrupt van het bord af.",
      faqs: [
        {
          q: "Hoe snel merkt u verlichting bij dagelijkse onderrugstijfheid?",
          a: "De meeste gebruikers voelen al na de eerste 10-minutensessie een merkbaar lichtere rug; blijvende stabiliteit ontwikkelt zich in 3–4 weken.",
        },
      ],
    },
  },
  "scoliosis-posture": {
    es: {
      shortTitle: "Postura Juvenil y Familiar",
      title: "Estación de Postura Simétrica y Alineación Juvenil (De 6 Años a Adultos)",
      eyebrow: "Alineación Familiar • Edades 6–85+",
      summary:
        "Las mochilas escolares pesadas y las pantallas generan encorvamiento temprano. En un plano de pino simétrico a 8°–14°, niños y adolescentes reentrenan una postura equilibrada en 5–8 minutos divertidos.",
      recommendedAngle: "8° – 14° Inclinación Baja",
      dailyDuration: "5–8 min diarios (supervisado)",
      targetZone: "Simetría Espinal Completa",
      mechanisms: [
        {
          title: "Retroalimentación Táctil de Simetría",
          detail:
            "Recostarse centrado sobre el pino plano ofrece guía propioceptiva inmediata para alinear hombros y caderas.",
        },
        {
          title: "Crece con Toda la Familia",
          detail:
            "El carro de bloqueo rápido se ajusta en 5 segundos de 1,22 m a 1,93 m (2,06 m en Wide) para niños, padres y abuelos.",
        },
      ],
      routineSteps: [
        {
          phase: "Calentamiento Divertido",
          angle: "8° – 10°",
          action:
            "Con música animada, realizar estiramientos simétricos de brazos y deslizamientos de rodilla.",
        },
        {
          phase: "Extensión Postural Boca Abajo",
          angle: "10° – 14°",
          action:
            "Suaves elevaciones tipo Superman (3–5 s) sin compresión espinal.",
        },
      ],
      safetyNote:
        "Las rutinas juveniles deben ser supervisadas por un adulto y la escoliosis estructural debe evaluarla un ortopedista pediátrico.",
      faqs: [
        {
          q: "¿A qué edad pueden empezar los niños ejercicios supervisados en la tabla Evminov?",
          a: "La aclimatación lúdica supervisada comienza desde los 5–6 años a ángulos ultra suaves de 6°–10°.",
        },
      ],
    },
    fr: {
      shortTitle: "Posture Jeunes & Famille",
      title: "Station de Posture Symétrique pour Enfants et Famille (6 à 85+ ans)",
      eyebrow: "Alignement Familial • Âges 6–85+",
      summary:
        "Cartables lourds et écrans favorisent le dos voûté. Sur un plan en pin symétrique à 8°–14°, enfants et adolescents rééduquent leur posture en 5 à 8 minutes ludiques par jour.",
      recommendedAngle: "8° – 14° Faible Inclinaison",
      dailyDuration: "5–8 min/jour (supervisé)",
      targetZone: "Symétrie Vertébrale Totale",
      mechanisms: [
        {
          title: "Repère Tactile de Symétrie",
          detail:
            "S'allonger au centre du pin plat aide immédiatement à réaligner épaules et hanches.",
        },
        {
          title: "Évolue Avec Toute la Famille",
          detail:
            "Le chariot réglable en 5 secondes convient de 1,22 m à 1,93 m (2,06 m en Wide), des enfants aux grands-parents.",
        },
      ],
      routineSteps: [
        {
          phase: "Échauffement Ludique",
          angle: "8° – 10°",
          action:
            "En musique, étirements symétriques des bras et glissés de genoux.",
        },
        {
          phase: "Extension Posturale Ventrale",
          angle: "10° – 14°",
          action:
            "Maintiens doux « Superman » (3–5 s) sans compression vertébrale.",
        },
      ],
      safetyNote:
        "Les séances enfants doivent être encadrées par un adulte et toute scoliose structurale suivie par un orthopédiste pédiatrique.",
      faqs: [
        {
          q: "À quel âge un enfant peut-il débuter sous surveillance ?",
          a: "Dès 5–6 ans à des angles très doux de 6°–10°, en gardant des mouvements symétriques et ludiques.",
        },
      ],
    },
    uk: {
      shortTitle: "Дитяча та Сімейна Постава",
      title: "Станція Симетричної Постави для Дітей та Всієї Родини (від 6 років)",
      eyebrow: "Сімейна Постава • Вік 6–85+",
      summary:
        "Важкі шкільні рюкзаки та смартфони швидко формують сутулість. На рівній симетричній площині сосни під кутом 8°–14° діти й підлітки за 5–8 хвилин на день формують здорову поставу.",
      recommendedAngle: "8° – 14° Малий Нахил",
      dailyDuration: "5–8 хв щодня (під наглядом)",
      targetZone: "Повна Симетрія Хребта",
      mechanisms: [
        {
          title: "Тактильний Контроль Симетрії",
          detail:
            "Рівна дерев'яна площина дає миттєвий пропріоцептивний орієнтир для вирівнювання плечей і таза.",
        },
        {
          title: "Росте Разом із Родиною",
          detail:
            "Каретка пересувається за 5 секунд під зріст від 122 до 193 см (206 см у Wide) — для дітей, батьків та бабусь.",
        },
      ],
      routineSteps: [
        {
          phase: "Ігрова Розминка",
          angle: "8° – 10°",
          action:
            "Під ритмічну музику: симетричні потягування руками та плавне ковзання колінами.",
        },
        {
          phase: "Розгинання на Животі",
          angle: "10° – 14°",
          action:
            "М'які утримання «Супермен» (3–5 сек) без жодного стиснення хребта.",
        },
      ],
      safetyNote:
        "Дитячі заняття завжди проводяться під наглядом батьків, а структурний сколіоз має контролювати дитячий ортопед.",
      faqs: [
        {
          q: "З якого віку діти можуть займатися на профілакторі під наглядом?",
          a: "Ігрова адаптація під прямим наглядом дорослих починається з 5–6 років під ультрам'яким кутом 6°–10°.",
        },
      ],
    },
    ru: {
      shortTitle: "Детская и Семейная Осанка",
      title: "Станция Симметричной Осанки для Детей и Всей Семьи (от 6 лет)",
      eyebrow: "Семейная Осанка • Возраст 6–85+",
      summary:
        "Тяжёлые школьные рюкзаки и смартфоны быстро формируют сутулость. На ровной симметричной плоскости сосны под углом 8°–14° дети и подростки за 5–8 минут в день формируют здоровую осанку.",
      recommendedAngle: "8° – 14° Малый Наклон",
      dailyDuration: "5–8 мин ежедневно (под присмотром)",
      targetZone: "Полная Симметрия Позвоночника",
      mechanisms: [
        {
          title: "Тактильный Контроль Симметрии",
          detail:
            "Ровная деревянная плоскость даёт мгновенный ориентир для выравнивания плеч и таза.",
        },
        {
          title: "Растёт Вместе с Семьёй",
          detail:
            "Каретка переставляется за 5 секунд под рост от 122 до 193 см (206 см в Wide) — для детей, родителей и бабушек.",
        },
      ],
      routineSteps: [
        {
          phase: "Игровая Разминка",
          angle: "8° – 10°",
          action:
            "Под ритмичную музыку: симметричные потягивания руками и плавное скольжение коленями.",
        },
        {
          phase: "Разгибание на Животе",
          angle: "10° – 14°",
          action:
            "Мягкие удержания «Супермен» (3–5 сек) без компрессии позвоночника.",
        },
      ],
      safetyNote:
        "Детские занятия всегда проходят под присмотром родителей, а структурный сколиоз должен наблюдать детский ортопед.",
      faqs: [
        {
          q: "С какого возраста дети могут заниматься на профилакторе под присмотром?",
          a: "Игровая адаптация под прямым присмотром взрослых начинается с 5–6 лет под ультрамягким углом 6°–10°.",
        },
      ],
    },
    de: {
      shortTitle: "Kinder- & Familienhaltung",
      title: "Symmetrische Haltungsstation für Kinder, Jugendliche & Familie (ab 6 Jahren)",
      eyebrow: "Familien-Ausrichtung • Alter 6–85+",
      summary:
        "Schwere Schulrucksäcke und Bildschirme fördern früh einen Rundrücken. Auf einer symmetrischen Kiefernfläche bei 8°–14° trainieren Kinder und Jugendliche in 5–8 spielerischen Minuten täglich eine aufrechte Haltung.",
      recommendedAngle: "8° – 14° Flache Neigung",
      dailyDuration: "5–8 Min. täglich (betreut)",
      targetZone: "Gesamte Wirbelsäulen-Symmetrie",
      mechanisms: [
        {
          title: "Taktiles Symmetrie-Feedback",
          detail:
            "Das mittige Liegen auf der ebenen Holzfläche gibt unmittelbare propriozeptive Orientierung für gerade Schultern und Hüften.",
        },
        {
          title: "Wächst mit der ganzen Familie mit",
          detail:
            "Der Schnellverschluss-Schlitten passt sich in 5 Sekunden von 1,22 m bis 1,93 m (2,06 m beim Wide-Modell) an — für Kinder, Eltern und Großeltern.",
        },
      ],
      routineSteps: [
        {
          phase: "Spielerisches Aufwärmen",
          angle: "8° – 10°",
          action:
            "Mit Lieblingsmusik symmetrisches Armstrecken und ruhiges Kniegleiten.",
        },
        {
          phase: "Haltungsstreckung in Bauchlage",
          angle: "10° – 14°",
          action:
            "Sanfte „Superman“-Halteübungen (3–5 Sek.) ohne Wirbelsäulenkompression.",
        },
      ],
      safetyNote:
        "Kindereinheiten sollten stets unter Aufsicht Erwachsener stattfinden; strukturelle Skoliose gehört in kinderorthopädische Betreuung.",
      faqs: [
        {
          q: "Ab welchem Alter können Kinder betreute Übungen auf dem Evminov Board beginnen?",
          a: "Spielerische Gewöhnung unter direkter Aufsicht Erwachsener beginnt ab 5–6 Jahren bei sehr flachen 6°–10°.",
        },
      ],
    },
    pl: {
      shortTitle: "Postawa Dzieci i Rodziny",
      title: "Symetryczna Stacja Postawy dla Dzieci, Młodzieży i Rodziny (od 6 lat)",
      eyebrow: "Wyrównanie Rodzinne • Wiek 6–85+",
      summary:
        "Ciężkie plecaki szkolne i ekrany wcześnie sprzyjają garbieniu. Na symetrycznej powierzchni sosnowej pod kątem 8°–14° dzieci i nastolatkowie trenują prostą postawę w 5–8 przyjemnych minut dziennie.",
      recommendedAngle: "8° – 14° Niskie Nachylenie",
      dailyDuration: "5–8 min dziennie (pod opieką)",
      targetZone: "Symetria Całego Kręgosłupa",
      mechanisms: [
        {
          title: "Dotykowe Sprzężenie Symetrii",
          detail:
            "Leżenie pośrodku na równej drewnianej powierzchni daje natychmiastową informację czuciową dla równych barków i bioder.",
        },
        {
          title: "Rośnie Wraz z Całą Rodziną",
          detail:
            "Wózek z szybkim zatrzaskiem reguluje się w 5 sekund od 122 cm do 193 cm (206 cm w wersji Wide) — dla dzieci, rodziców i dziadków.",
        },
      ],
      routineSteps: [
        {
          phase: "Zabawowa Rozgrzewka",
          angle: "8° – 10°",
          action:
            "Przy ulubionej muzyce symetryczne wyciąganie ramion i spokojne ślizgi kolan.",
        },
        {
          phase: "Wydłużenie Posturalne na Brzuchu",
          angle: "10° – 14°",
          action:
            "Łagodne utrzymania „superman” (3–5 sek.) bez kompresji kręgosłupa.",
        },
      ],
      safetyNote:
        "Sesje dziecięce powinny odbywać się zawsze pod nadzorem dorosłych; skolioza strukturalna wymaga opieki ortopedy dziecięcego.",
      faqs: [
        {
          q: "Od jakiego wieku dzieci mogą zaczynać nadzorowane ćwiczenia na Desce Evminova?",
          a: "Zabawowe oswajanie pod bezpośrednią opieką dorosłych zaczyna się od 5–6 lat przy bardzo płaskim kącie 6°–10°.",
        },
      ],
    },
    nl: {
      shortTitle: "Kinder- & Gezinshouding",
      title: "Symmetrisch Houdingsstation voor Kinderen, Tieners & Gezin (vanaf 6 Jaar)",
      eyebrow: "Gezinsuitlijning • Leeftijd 6–85+",
      summary:
        "Zware schooltassen en schermen werken vroeg een ronde rug in de hand. Op een symmetrisch grenen vlak bij 8°–14° trainen kinderen en tieners in 5–8 speelse minuten per dag een rechte houding.",
      recommendedAngle: "8° – 14° Lage Helling",
      dailyDuration: "5–8 min per dag (onder toezicht)",
      targetZone: "Volledige Wervelkolomsymmetrie",
      mechanisms: [
        {
          title: "Tactiele Symmetrie-Feedback",
          detail:
            "Centraal liggen op het egale houtoppervlak geeft directe proprioceptieve oriëntatie voor rechte schouders en heupen.",
        },
        {
          title: "Groeit Mee met het Hele Gezin",
          detail:
            "De snelverstelbare wagen past zich in 5 seconden aan van 1,22 m tot 1,93 m (2,06 m bij het Wide-model) — voor kinderen, ouders en grootouders.",
        },
      ],
      routineSteps: [
        {
          phase: "Speelse Warming-Up",
          angle: "8° – 10°",
          action:
            "Op favoriete muziek symmetrisch armen strekken en rustig met de knieën glijden.",
        },
        {
          phase: "Houdingsstrekking in Buikligging",
          angle: "10° – 14°",
          action:
            "Milde 'superman'-houdingen (3–5 sec.) zonder wervelkolomcompressie.",
        },
      ],
      safetyNote:
        "Kindersessies moeten altijd onder toezicht van volwassenen plaatsvinden; structurele scoliose hoort onder kinderorthopedische zorg.",
      faqs: [
        {
          q: "Vanaf welke leeftijd mogen kinderen begeleide oefeningen op het Evminov Board doen?",
          a: "Speels wennen onder direct toezicht van volwassenen begint vanaf 5–6 jaar op een zeer vlakke hoek van 6°–10°.",
        },
      ],
    },
  },
  "cervical-neck-traction": {
    es: {
      shortTitle: "Cuello y Lazo de Glisson",
      title: "Tracción Cervical Suave y Alivio del Cuello Tecnológico con Lazo de Glisson",
      eyebrow: "Columna Cervical • Lazo de Glisson Incluido",
      summary:
        "Inclinar la cabeza 45° sobre una pantalla multiplica la carga cervical hasta 22 kg. Cada tabla Evminov incluye nuestro Lazo de Glisson acolchado para descarga cervical calibrada.",
      recommendedAngle: "8° – 12° Ultra Suave",
      dailyDuration: "5–8 min diarios",
      targetZone: "Cervical C1–C7 y Trapecio",
      mechanisms: [
        {
          title: "Soporte Acolchado Occipital y de Mentón",
          detail:
            "El arnés de algodón distribuye una tracción ligera de 3–5 kg de forma uniforme sin molestias mandibulares.",
        },
        {
          title: "Apertura Torácica Complementaria",
          detail:
            "Combine la descarga cervical con estiramientos dorsales elevados para abrir los hombros redondeados.",
        },
      ],
      routineSteps: [
        {
          phase: "Ajustar el Arnés",
          angle: "8° – 10°",
          action:
            "Enganche el Lazo de Glisson acolchado al anclaje superior y acomode mentón y nuca cómodamente.",
        },
        {
          phase: "Elongación Suave",
          angle: "8° – 12°",
          action:
            "Relaje completamente los hombros 5 minutos con respiración nasal lenta; evite giros bruscos.",
        },
      ],
      safetyNote:
        "Nunca exceda ángulos bajos (8°–12°) con el Lazo de Glisson y evite la tracción cervical ante inestabilidad, trauma reciente o mareos vasculares.",
      faqs: [
        {
          q: "¿El Lazo de Glisson viene incluido con cada tabla Evminov?",
          a: "Sí, se incluye GRATIS con todos los modelos de tabla Evminov (Estándar, Plegable, Viaje, Ancha y Aliso).",
        },
      ],
    },
    fr: {
      shortTitle: "Nuque & Boucle de Glisson",
      title: "Traction Cervicale Douce et Soulagement du Tech-Neck avec la Boucle de Glisson",
      eyebrow: "Colonne Cervicale • Boucle de Glisson Incluse",
      summary:
        "Pencher la tête à 45° sur un écran multiplie la charge cervicale jusqu'à 22 kg. Chaque planche Evminov inclut notre boucle de Glisson matelassée pour une décharge cervicale précise.",
      recommendedAngle: "8° – 12° Ultra-Doux",
      dailyDuration: "5–8 min/jour",
      targetZone: "Cervicales C1–C7 & Trapèzes",
      mechanisms: [
        {
          title: "Maintien Occipital & Menton Matelassé",
          detail:
            "Le harnais en coton répartit une traction légère de 3 à 5 kg sans gêne à la mâchoire.",
        },
        {
          title: "Ouverture Thoracique",
          detail:
            "Associez la décharge cervicale aux étirements bras levés pour ouvrir les épaules voûtées.",
        },
      ],
      routineSteps: [
        {
          phase: "Installer le Harnais",
          angle: "8° – 10°",
          action:
            "Fixez la boucle de Glisson au crochet supérieur et positionnez confortablement nuque et menton.",
        },
        {
          phase: "Élongation Douce",
          angle: "8° – 12°",
          action:
            "Relâchez totalement les omoplates 5 minutes avec respiration nasale lente.",
        },
      ],
      safetyNote:
        "Ne dépassez jamais 8°–12° avec la boucle de Glisson et évitez la traction cervicale en cas d'instabilité ou de vertiges.",
      faqs: [
        {
          q: "La boucle de Glisson est-elle incluse avec chaque planche Evminov ?",
          a: "Oui, elle est offerte gratuitement avec les 5 modèles de planches Evminov.",
        },
      ],
    },
    uk: {
      shortTitle: "Шия та Петля Гліссона",
      title: "Делікатне Витягування Шиї та Зняття «Комп'ютерної Шиї» з Петлею Гліссона",
      eyebrow: "Шийний Відділ • Петля Гліссона в Комплекті",
      summary:
        "Нахил голови на 45° над ноутбуком чи телефоном збільшує навантаження на шию до 22 кг. Кожна дошка Євмінова комплектується м'якою Петлею Гліссона для дозованого шийного розвантаження.",
      recommendedAngle: "8° – 12° Ультрам'який Нахил",
      dailyDuration: "5–8 хв щодня",
      targetZone: "Шийний Відділ C1–C7 та Трапеції",
      mechanisms: [
        {
          title: "М'яка Фіксація Потилиці та Підборіддя",
          detail:
            "Бавовняна петля рівномірно розподіляє легку тягу 3–5 кг без тиску на щелепу.",
        },
        {
          title: "Розкриття Грудного Відділу",
          detail:
            "Поєднання з потягуванням рук за голову допомагає розправити зсутулені плечі.",
        },
      ],
      routineSteps: [
        {
          phase: "Налаштування Петлі",
          angle: "8° – 10°",
          action:
            "Закріпіть м'яку Петлю Гліссона на верхній опорі та комфортно розмістіть потилицю й підборіддя.",
        },
        {
          phase: "М'яке Подовження",
          angle: "8° – 12°",
          action:
            "Повністю розслабте плечі на 5 хвилин зі спокійним носовим диханням без різких поворотів шиї.",
        },
      ],
      safetyNote:
        "Ніколи не перевищуйте кут 8°–12° з Петлею Гліссона та уникайте шийної тракції при нестабільності, травмах або судинному запамороченні.",
      faqs: [
        {
          q: "Чи входить Петля Гліссона в комплект чи продається окремо?",
          a: "Вона входить БЕЗКОШТОВНО в комплект кожної моделі дошки Євмінова.",
        },
      ],
    },
    ru: {
      shortTitle: "Шея и Петля Глиссона",
      title: "Деликатное Вытяжение Шеи и Снятие «Компьютерной Шеи» с Петлёй Глиссона",
      eyebrow: "Шейный Отдел • Петля Глиссона в Комплекте",
      summary:
        "Наклон головы на 45° над ноутбуком увеличивает нагрузку на шею до 22 кг. Каждая доска Евминова комплектуется мягкой Петлёй Глиссона для дозированной шейной разгрузки.",
      recommendedAngle: "8° – 12° Ультрамягкий Наклон",
      dailyDuration: "5–8 мин ежедневно",
      targetZone: "Шейный Отдел C1–C7 и Трапеции",
      mechanisms: [
        {
          title: "Мягкая Фиксация Затылка и Подбородка",
          detail:
            "Хлопковая петля равномерно распределяет лёгкую тягу 3–5 кг без дискомфорта для челюсти.",
        },
        {
          title: "Раскрытие Грудного Отдела",
          detail:
            "Сочетание с вытягиванием рук за голову помогает расправить сутулые плечи.",
        },
      ],
      routineSteps: [
        {
          phase: "Настройка Петли",
          angle: "8° – 10°",
          action:
            "Закрепите мягкую Петлю Глиссона на верхней опоре и удобно расположите затылок и подбородок.",
        },
        {
          phase: "Мягкое Удлинение",
          angle: "8° – 12°",
          action:
            "Полностью расслабьте плечи на 5 минут со спокойным носовым дыханием без резких поворотов шеи.",
        },
      ],
      safetyNote:
        "Никогда не превышайте угол 8°–12° с Петлёй Глиссона и избегайте шейной тракции при нестабильности, травмах или головокружении.",
      faqs: [
        {
          q: "Входит ли Петля Глиссона в комплект или продаётся отдельно?",
          a: "Она входит БЕСПЛАТНО в комплект каждой модели доски Евминова.",
        },
      ],
    },
    de: {
      shortTitle: "Nacken & Glisson-Schlinge",
      title: "Sanfte Halswirbel-Traktion & Handynacken-Entlastung mit der Glisson-Schlinge",
      eyebrow: "Halswirbelsäule • Glisson-Schlinge inklusive",
      summary:
        "Ein 45°-Blick auf Laptop oder Smartphone erhöht die Last auf die Halswirbelsäule auf bis zu 22 kg. Jedes Evminov Board enthält unsere gepolsterte Glisson-Schlinge für dosierte Nackenentlastung.",
      recommendedAngle: "8° – 12° Ultrasanft",
      dailyDuration: "5–8 Min. täglich",
      targetZone: "Halswirbelsäule C1–C7 & Nacken",
      mechanisms: [
        {
          title: "Gepolsterter Hinterkopf- & Kinnhalt",
          detail:
            "Die Baumwollschlinge verteilt einen sanften Zug von 3–5 kg gleichmäßig ohne Druck auf den Kiefer.",
        },
        {
          title: "Ergänzende Brustkorb-Öffnung",
          detail:
            "Kombinieren Sie die Nackenentlastung mit gestreckten Armen über Kopf, um vorgefallene Schultern zu öffnen.",
        },
      ],
      routineSteps: [
        {
          phase: "Schlinge anlegen",
          angle: "8° – 10°",
          action:
            "Gepolsterte Glisson-Schlinge am oberen Anker befestigen und Hinterkopf sowie Kinn bequem positionieren.",
        },
        {
          phase: "Sanfte Streckung",
          angle: "8° – 12°",
          action:
            "Schultern 5 Minuten bei ruhiger Nasenatmung komplett loslassen; keine ruckartigen Kopfdrehungen.",
        },
      ],
      safetyNote:
        "Überschreiten Sie mit der Glisson-Schlinge niemals flache Winkel (8°–12°) und verzichten Sie bei Instabilität, frischen Verletzungen oder gefäßbedingtem Schwindel auf Nackentraktion.",
      faqs: [
        {
          q: "Ist die Glisson-Schlinge bei jedem Evminov Board dabei oder separat erhältlich?",
          a: "Sie ist bei allen 5 Evminov Board-Modellen (Standard, 2-teilig Klappbar, 3-teilig Reise, Wide und Erle) GRATIS enthalten.",
        },
      ],
    },
    pl: {
      shortTitle: "Szyja i Pętla Glissona",
      title: "Łagodna Trakcja Szyjna i Ulga przy Szyi od Ekranów z Pętlą Glissona",
      eyebrow: "Odcinek Szyjny • Pętla Glissona w Zestawie",
      summary:
        "Pochylenie głowy pod kątem 45° nad laptopem lub smartfonem zwiększa obciążenie odcinka szyjnego nawet do 22 kg. Każda Deska Evminova zawiera naszą wyściełaną Pętlę Glissona do precyzyjnego odciążenia karku.",
      recommendedAngle: "8° – 12° Ultradelikatnie",
      dailyDuration: "5–8 min dziennie",
      targetZone: "Odcinek Szyjny C1–C7 i Kark",
      mechanisms: [
        {
          title: "Wyściełane Podparcie Potylicy i Brody",
          detail:
            "Bawełniana uprząż równomiernie rozkłada łagodną siłę ciągu 3–5 kg bez ucisku na staw żuchwy.",
        },
        {
          title: "Uzupełniające Otwarcie Klatki Piersiowej",
          detail:
            "Połącz odciążenie szyi z wyciągnięciem ramion nad głowę, aby otworzyć wysunięte do przodu barki.",
        },
      ],
      routineSteps: [
        {
          phase: "Założenie Pętli",
          angle: "8° – 10°",
          action:
            "Przymocuj wyściełaną Pętlę Glissona do górnego zaczepu i wygodnie ułóż potylicę oraz podbródek.",
        },
        {
          phase: "Spokojne Wydłużenie",
          angle: "8° – 12°",
          action:
            "Całkowicie rozluźnij barki na 5 minut przy spokojnym oddechu przez nos; bez gwałtownych skrętów głowy.",
        },
      ],
      safetyNote:
        "Z Pętlą Glissona nigdy nie przekraczaj niskich kątów (8°–12°) i zrezygnuj z trakcji szyjnej przy niestabilności, świeżych urazach lub zawrotach naczyniowych.",
      faqs: [
        {
          q: "Czy Pętla Glissona jest w zestawie z każdą Deską Evminova, czy kupuje się ją osobno?",
          a: "Jest dodawana GRATIS do wszystkich 5 modeli Deski Evminova (Standard, Składana 2-częściowa, Podróżna 3-częściowa, Wide i Olcha).",
        },
      ],
    },
    nl: {
      shortTitle: "Nek & Glisson-Lus",
      title: "Milde Cervicale Tractie & Tech-Neck Verlichting met de Glisson-Lus",
      eyebrow: "Cervicale Wervelkolom • Glisson-Lus Inbegrepen",
      summary:
        "Een kijkhoek van 45° op laptop of smartphone verhoogt de belasting op de nekwervels tot wel 22 kg. Elk Evminov Board bevat onze gevoerde Glisson-lus voor gedoseerde nekontlasting.",
      recommendedAngle: "8° – 12° Ultramild",
      dailyDuration: "5–8 min per dag",
      targetZone: "Nekwervels C1–C7 & Schouders",
      mechanisms: [
        {
          title: "Gevoerde Achterhoofd- & Kinondersteuning",
          detail:
            "De katoenen lus verdeelt een zachte trekkracht van 3–5 kg gelijkmatig zonder druk op de kaak.",
        },
        {
          title: "Aanvullende Borstkas-Opening",
          detail:
            "Combineer nekontlasting met gestrekte armen boven het hoofd om naar voren geronde schouders te openen.",
        },
      ],
      routineSteps: [
        {
          phase: "Lus Aanbrengen",
          angle: "8° – 10°",
          action:
            "Bevestig de gevoerde Glisson-lus aan het bovenste anker en plaats achterhoofd en kin comfortabel.",
        },
        {
          phase: "Milde Verlenging",
          angle: "8° – 12°",
          action:
            "Laat de schouders 5 minuten volledig zakken bij rustige neusademhaling; geen abrupte hoofdbewegingen.",
        },
      ],
      safetyNote:
        "Overschrijd met de Glisson-lus nooit lage hoeken (8°–12°) en zie af van nektractie bij instabiliteit, recent letsel of vasculaire duizeligheid.",
      faqs: [
        {
          q: "Zit de Glisson-lus bij elk Evminov Board of is hij apart verkrijgbaar?",
          a: "Hij wordt GRATIS meegeleverd bij alle 5 Evminov Board-modellen (Standaard, 2-delig Inklapbaar, 3-delig Reismodel, Wide en Elzenhout).",
        },
      ],
    },
  },
  "athlete-spine-recovery": {
    es: {
      shortTitle: "Atletas y Levantadores",
      title: "Descompresión Post-Peso Muerto y Sentadilla para Atletas y Gimnasios en Casa",
      eyebrow: "Fuerza y Rendimiento • Hasta 150 kg (330 lb)",
      summary:
        "Las sentadillas pesadas, el peso muerto, el running y el BJJ comprimen los discos lumbares. A diferencia de colgarse en barra fija — que tensa los dorsales — la tabla Wide permite relajar totalmente los erectores espinales.",
      recommendedAngle: "20° – 32° Inclinación Atlética",
      dailyDuration: "10–15 min post-entreno",
      targetZone: "Cadena Posterior y L4–S1",
      mechanisms: [
        {
          title: "Cero Fatiga de Agarre y Dorsales",
          detail:
            "Al apoyar el torso en la tabla ancha reforzada (+30% anchura), el sistema nervioso suelta de inmediato la tensión protectora lumbar.",
        },
        {
          title: "Core Sin Compresión Espinal",
          detail:
            "Realice crunches inversos, pedaleos y puentes de glúteo inclinados para blindar el core sin cizalla lumbar.",
        },
      ],
      routineSteps: [
        {
          phase: "Descarga Post-Levantamiento",
          angle: "20° – 25°",
          action:
            "4 minutos de descarga supina pasiva justo después de sentadillas o peso muerto.",
        },
        {
          phase: "Isquiotibiales y Caderas",
          angle: "22° – 28°",
          action:
            "5 minutos de extensiones de cadera boca abajo y estiramiento posterior.",
        },
        {
          phase: "Sellado de Core",
          angle: "20° – 30°",
          action: "3 minutos de abdominales controlados sin compresión.",
        },
      ],
      safetyNote:
        "Atletas de más de 95 kg (210 lb) o 1,93 m deben elegir la tabla Wide Heavy-Duty (hasta 150 kg / 2,06 m).",
      faqs: [
        {
          q: "¿Por qué la tabla Evminov supera a colgarse de una barra de dominadas?",
          a: "Colgarse obliga a contraer antebrazos y dorsales, que se insertan en la fascia lumbar e impiden la relajación total.",
        },
      ],
    },
    fr: {
      shortTitle: "Athlètes & Force",
      title: "Décompression Post-Squat et Soulevé de Terre pour Athlètes",
      eyebrow: "Force & Performance • Jusqu'à 150 kg",
      summary:
        "Squats lourds, soulevés de terre, course à pied et BJJ compriment intensément les disques. Contrairement à la suspension à une barre fixe qui contracte les dorsaux, la planche Wide relâche totalement vos lombaires.",
      recommendedAngle: "20° – 32° Inclinaison Athlétique",
      dailyDuration: "10–15 min post-séance",
      targetZone: "Chaîne Postérieure & L4–S1",
      mechanisms: [
        {
          title: "Zéro Tension de Poigne ou des Dorsaux",
          detail:
            "Le buste reposant sur le panneau large renforcé (+30 %), votre système nerveux relâche instantanément les contractures lombaires.",
        },
        {
          title: "Gainage Sans Compression",
          detail:
            "Enchaînez relevés de bassin et gainage incliné pour bâtir un tronc solide sans cisaillement lombaire.",
        },
      ],
      routineSteps: [
        {
          phase: "Décharge Post-Effort",
          angle: "20° – 25°",
          action:
            "4 minutes de décharge dorsale passive immédiatement après les charges lourdes.",
        },
        {
          phase: "Ischios & Hanches",
          angle: "22° – 28°",
          action:
            "5 minutes d'extensions de hanche et étirements des ischio-jambiers.",
        },
        {
          phase: "Verrouillage Gainage",
          angle: "20° – 30°",
          action: "3 minutes d'abdominaux contrôlés sans compression.",
        },
      ],
      safetyNote:
        "Au-delà de 95 kg ou 1,93 m, choisissez la planche Wide Heavy-Duty (jusqu'à 150 kg et 2,06 m).",
      faqs: [
        {
          q: "Pourquoi est-ce plus efficace que se suspendre à une barre de traction ?",
          a: "La suspension active fortement les grands dorsaux reliés au fascia lombaire, empêchant le relâchement complet du bas du dos.",
        },
      ],
    },
    uk: {
      shortTitle: "Спортсмени та Силовий Тренінг",
      title: "Декомпресія Хребта після Станової Тяги та Присідань для Атлетів",
      eyebrow: "Сила та Відновлення • До 150 кг (330 lb)",
      summary:
        "Важкі присідання, станова тяга, біг та боротьба створюють колосальне осьове стиснення дисків. На відміну від вису на турніку, де напружуються найширші м'язи, Широка дошка Євмінова дозволяє повністю розслабити спину.",
      recommendedAngle: "20° – 32° Спортивний Нахил",
      dailyDuration: "10–15 хв після тренування",
      targetZone: "Задній Ланцюг та L4–S1",
      mechanisms: [
        {
          title: "Нульова Втома Хвату та Найширших М'язів",
          detail:
            "Тулуб лежить на посиленій на 30% ширшій дошці, тому нервова система миттєво знімає захисний спазм попереку.",
        },
        {
          title: "Тренування Кору без Компресії",
          detail:
            "Виконуйте зворотні скручування, «велосипед» та сідничні містки під нахилом без зсувного навантаження на диски.",
        },
      ],
      routineSteps: [
        {
          phase: "Розвантаження після Штанги",
          angle: "20° – 25°",
          action:
            "4 хвилини пасивної витяжки на спині одразу після присідань чи тяги.",
        },
        {
          phase: "Розслаблення Стегон",
          angle: "22° – 28°",
          action:
            "5 хвилин розгинання стегна на животі та м'якої розтяжки задньої поверхні стегна.",
        },
        {
          phase: "Фіксація Кору",
          angle: "20° – 30°",
          action: "3 хвилини контрольованого преса без компресії.",
        },
      ],
      safetyNote:
        "Атлетам понад 95 кг (210 lb) або вище 193 см варто обирати Широку Посилену Дошку (до 150 кг / 206 см).",
      faqs: [
        {
          q: "Чому дошка Євмінова краща за вис на турніку?",
          a: "Вис на турніку змушує сильно напружувати передпліччя й найширші м'язи, які кріпляться до поперекової фасції та не дають попереку розслабитися.",
        },
      ],
    },
    ru: {
      shortTitle: "Спортсмены и Силовой Тренинг",
      title: "Декомпрессия Позвоночника после Становой Тяги и Приседаний для Атлетов",
      eyebrow: "Сила и Восстановление • До 150 кг (330 lb)",
      summary:
        "Тяжёлые приседания, становая тяга, бег и борьба создают колоссальную компрессию дисков. В отличие от виса на турнике, где напрягаются широчайшие мышцы, Широкая доска Евминова позволяет полностью расслабить спину.",
      recommendedAngle: "20° – 32° Спортивный Наклон",
      dailyDuration: "10–15 мин после тренировки",
      targetZone: "Задняя Цепь и L4–S1",
      mechanisms: [
        {
          title: "Нулевая Усталость Хвата и Широчайших",
          detail:
            "Корпус опирается на усиленную на 30% более широкую доску, поэтому нервная система мгновенно снимает защитный спазм поясницы.",
        },
        {
          title: "Тренировка Кора без Компрессии",
          detail:
            "Выполняйте обратные скручивания и ягодичные мостики под наклоном без сдвиговой нагрузки на диски.",
        },
      ],
      routineSteps: [
        {
          phase: "Разгрузка после Штанги",
          angle: "20° – 25°",
          action:
            "4 минуты пассивной вытяжки на спине сразу после приседаний или тяги.",
        },
        {
          phase: "Расслабление Бёдер",
          angle: "22° – 28°",
          action:
            "5 минут разгибания бедра на животе и мягкой растяжки бицепса бедра.",
        },
        {
          phase: "Фиксация Кора",
          angle: "20° – 30°",
          action: "3 минуты контролируемого пресса без компрессии.",
        },
      ],
      safetyNote:
        "Атлетам тяжелее 95 кг (210 lb) или выше 193 см рекомендуется Широкая Усиленная Доска (до 150 кг / 206 см).",
      faqs: [
        {
          q: "Почему доска Евминова лучше виса на турнике?",
          a: "Вис на турнике заставляет сильно напрягать предплечья и широчайшие мышцы, которые крепятся к поясничной фасции и мешают полному расслаблению.",
        },
      ],
    },
    de: {
      shortTitle: "Athleten & Kraftsport",
      title: "Dekompression nach Kreuzheben & Kniebeugen für Athleten und Home-Gyms",
      eyebrow: "Kraft & Leistung • Bis 150 kg (330 lbs)",
      summary:
        "Schwere Kniebeugen, Kreuzheben, Laufen und BJJ komprimieren die Lendenbandscheiben stark. Anders als das Aushängen an der Klimmzugstange — das die Latissimus-Muskeln anspannt — entspannt das Wide Board Ihre Rückenstrecker komplett.",
      recommendedAngle: "20° – 32° Athleten-Neigung",
      dailyDuration: "10–15 Min. nach dem Training",
      targetZone: "Hintere Kette & L4–S1",
      mechanisms: [
        {
          title: "Keine Griffkraft- oder Latissimus-Ermüdung",
          detail:
            "Da der Oberkörper auf dem 30 % breiteren Heavy-Duty-Board ruht, löst das Nervensystem sofort Schutzspannungen im unteren Rücken.",
        },
        {
          title: "Rumpftraining ohne Wirbelsäulen-Kompression",
          detail:
            "Führen Sie Reverse Crunches, Beinheben und Hüftbrücken am Schrägbrett aus — für maximale Rumpfstabilität ohne Scherkräfte.",
        },
      ],
      routineSteps: [
        {
          phase: "Post-Workout-Entlastung",
          angle: "20° – 25°",
          action:
            "4 Minuten passive Rückenlage direkt nach Kniebeugen oder Kreuzheben.",
        },
        {
          phase: "Oberschenkel & Hüften",
          angle: "22° – 28°",
          action:
            "5 Minuten Hüftstreckung in Bauchlage und sanfte Dehnung der Beinrückseite.",
        },
        {
          phase: "Rumpf-Finish",
          angle: "20° – 30°",
          action: "3 Minuten kontrolliertes Bauchtraining ohne Kompression.",
        },
      ],
      safetyNote:
        "Athleten über 95 kg (210 lbs) oder 1,93 m sollten das Wide Heavy-Duty Board wählen (bis 150 kg / 330 lbs und 2,06 m).",
      faqs: [
        {
          q: "Warum ist das Evminov Board besser als das Aushängen an einer Klimmzugstange?",
          a: "Beim Hängen müssen Unterarme und Latissimus stark angespannt werden — und der Latissimus setzt direkt an der Lendenfaszie an, was volle Entspannung verhindert.",
        },
      ],
    },
    pl: {
      shortTitle: "Sportowcy i Siłownia",
      title: "Dekompresja po Martwym Ciągu i Przysiadach dla Sportowców i Domowych Siłowni",
      eyebrow: "Siła i Wydolność • Do 150 kg (330 lbs)",
      summary:
        "Ciężkie przysiady, martwy ciąg, bieganie i BJJ mocno ściskają krążki lędźwiowe. W przeciwieństwie do zwisu na drążku — który napina mięśnie najszersze grzbietu — szeroka deska Wide całkowicie rozluźnia prostowniki pleców.",
      recommendedAngle: "20° – 32° Nachylenie Atletyczne",
      dailyDuration: "10–15 min po treningu",
      targetZone: "Taśma Tylna i L4–S1",
      mechanisms: [
        {
          title: "Zero Zmęczenia Chwytu i Najszerszych",
          detail:
            "Ponieważ tułów spoczywa na wzmocnionej desce szerszej o 30%, układ nerwowy natychmiast odpuszcza obronne napięcie w dole pleców.",
        },
        {
          title: "Trening Core bez Kompresji Kręgosłupa",
          detail:
            "Wykonuj odwrotne brzuszki, wznosy nóg i mostki biodrowe na skośnej desce — dla maksymalnej stabilności tułowia bez sił ścinających.",
        },
      ],
      routineSteps: [
        {
          phase: "Odciążenie po Treningu",
          angle: "20° – 25°",
          action:
            "4 minuty biernego leżenia na plecach bezpośrednio po przysiadach lub martwym ciągu.",
        },
        {
          phase: "Dwugłowe Uda i Biodra",
          angle: "22° – 28°",
          action:
            "5 minut wyprostu bioder na brzuchu i łagodnego rozciągania tyłu uda.",
        },
        {
          phase: "Finisz Core",
          angle: "20° – 30°",
          action: "3 minuty kontrolowanego treningu brzucha bez kompresji.",
        },
      ],
      safetyNote:
        "Zawodnicy powyżej 95 kg (210 lbs) lub 193 cm wzrostu powinni wybrać model Wide Heavy-Duty (do 150 kg / 330 lbs i 206 cm).",
      faqs: [
        {
          q: "Dlaczego Deska Evminova jest lepsza niż zwis na drążku do podciągania?",
          a: "Podczas zwisu przedramiona i mięsień najszerszy grzbietu muszą być mocno napięte — a najszerszy przyczepia się bezpośrednio do powięzi lędźwiowej, blokując pełne rozluźnienie.",
        },
      ],
    },
    nl: {
      shortTitle: "Sporters & Krachttraining",
      title: "Decompressie na Deadlifts & Squats voor Sporters en Thuisgyms",
      eyebrow: "Kracht & Prestatie • Tot 150 kg (330 lbs)",
      summary:
        "Zware squats, deadlifts, hardlopen en BJJ drukken de lendenwervelschijven flink samen. Anders dan hangen aan een optrekstang — wat de latissimus aanspant — ontspant het Wide Board uw rugstrekkers volledig.",
      recommendedAngle: "20° – 32° Atletische Helling",
      dailyDuration: "10–15 min na de training",
      targetZone: "Achterste Keten & L4–S1",
      mechanisms: [
        {
          title: "Geen Grip- of Latissimusvermoeidheid",
          detail:
            "Doordat het bovenlichaam rust op het 30% bredere Heavy-Duty bord, laat het zenuwstelsel direct de beschermende onderrugspanning los.",
        },
        {
          title: "Core-Training Zonder Wervelkolomcompressie",
          detail:
            "Voer reverse crunches, beenheffingen en heupbruggen uit op de schuine plank — voor maximale rompstabiliteit zonder schuifkrachten.",
        },
      ],
      routineSteps: [
        {
          phase: "Post-Workout Ontlasting",
          angle: "20° – 25°",
          action:
            "4 minuten passieve rugligging direct na squats of deadlifts.",
        },
        {
          phase: "Hamstrings & Heupen",
          angle: "22° – 28°",
          action:
            "5 minuten heupstrekking in buikligging en milde rek van de achterkant bovenbeen.",
        },
        {
          phase: "Core-Afsluiting",
          angle: "20° – 30°",
          action: "3 minuten gecontroleerde buikspiertraining zonder compressie.",
        },
      ],
      safetyNote:
        "Sporters boven 95 kg (210 lbs) of 1,93 m lengte kiezen bij voorkeur het Wide Heavy-Duty Board (tot 150 kg / 330 lbs en 2,06 m).",
      faqs: [
        {
          q: "Waarom is het Evminov Board beter dan hangen aan een optrekstang?",
          a: "Bij hangen moeten onderarmen en latissimus stevig aanspannen — en de latissimus hecht direct aan op de onderrugfascie, wat volledige ontspanning verhindert.",
        },
      ],
    },
  },
  "desk-worker-posture": {
    es: {
      shortTitle: "Trabajo de Escritorio y Remoto",
      title: "Reinicio Espinal de 7 Minutos: Revierte 9 Horas Sentado y Cuello Tecnológico",
      eyebrow: "Ergonomía en Casa • Reinicio Diario de 7 Min",
      summary:
        "Trabajar encorvado frente a pantallas eleva la presión lumbar hasta un 190% frente a estar de pie. Guarde su tabla Evminov detrás de la puerta para una pausa de descompresión de 7 minutos.",
      recommendedAngle: "14° – 22° Inclinación",
      dailyDuration: "7–10 min diarios",
      targetZone: "Cuello, Espalda Alta y Lumbar",
      mechanisms: [
        {
          title: "Apertura Torácica y de Hombros",
          detail:
            "Estirarse hacia el carro superior revierte los hombros cerrados del teclado y amplía la respiración.",
        },
        {
          title: "Ideal para Departamentos y Oficinas en Casa",
          detail:
            "Se pliega a 6 cm en la pared, se separa en 2 piezas para el clóset o se instala sin taladrar con el soporte.",
        },
      ],
      routineSteps: [
        {
          phase: "Min 1–3",
          angle: "15°",
          action:
            "Estiramiento torácico supino con brazos arriba y 10 respiraciones lentas.",
        },
        {
          phase: "Min 4–5",
          angle: "10°",
          action:
            "Descompresión cervical suave con el Lazo de Glisson para rigidez por pantalla.",
        },
        {
          phase: "Min 6–7",
          angle: "16°",
          action:
            "Deslizamientos de una pierna para liberar flexores de cadera acortados.",
        },
      ],
      safetyNote:
        "Combina de forma natural con escritorios de pie y pausas activas: la constancia diaria supera a sesiones largas esporádicas.",
      faqs: [
        {
          q: "¿Puedo guardar la tabla Evminov en un departamento u oficina pequeña?",
          a: "Sí. El modelo Plegable de 2 Piezas cabe en un clóset o bajo la cama, y el Soporte Independiente ocupa menos de 0,33 m² sin agujeros.",
        },
      ],
    },
    fr: {
      shortTitle: "Télétravail & Bureau",
      title: "Reset Vertébral de 7 Minutes : Inverser 9 Heures Assis et le Tech-Neck",
      eyebrow: "Ergonomie Bureau • Reset Quotidien 7 Min",
      summary:
        "Rester voûté devant un écran augmente la pression lombaire jusqu'à 190 %. Gardez votre planche Evminov derrière la porte du bureau pour une pause décompression de 7 minutes.",
      recommendedAngle: "14° – 22° Inclinaison",
      dailyDuration: "7–10 min/jour",
      targetZone: "Nuque, Haut du Dos & Lombaires",
      mechanisms: [
        {
          title: "Ouverture Thoracique et des Épaules",
          detail:
            "Saisir le chariot au-dessus de la tête ouvre les épaules arrondies par le clavier.",
        },
        {
          title: "Adaptée aux Appartements & Bureaux",
          detail:
            "Se replie à 6 cm au mur, se range en 2 pièces dans un placard ou tient debout sans perçage.",
        },
      ],
      routineSteps: [
        {
          phase: "Min 1–3",
          angle: "15°",
          action:
            "Ouverture thoracique sur le dos avec 10 respirations profondes.",
        },
        {
          phase: "Min 4–5",
          angle: "10°",
          action:
            "Décompression cervicale douce avec la boucle de Glisson.",
        },
        {
          phase: "Min 6–7",
          angle: "16°",
          action:
            "Glissés d'une jambe pour détendre les fléchisseurs de hanche.",
        },
      ],
      safetyNote:
        "Complète idéalement un bureau assis-debout : 5 à 10 minutes quotidiennes valent mieux qu'une longue séance occasionnelle.",
      faqs: [
        {
          q: "Puis-je ranger la planche dans un petit appartement ou bureau ?",
          a: "Oui. La version Pliante en 2 Pièces se range dans un placard ou sous un lit, et le support sans perçage occupe moins de 0,33 m².",
        },
      ],
    },
    uk: {
      shortTitle: "Офісна та Віддалена Робота",
      title: "7-Хвилинне Перезавантаження Спини: Знімаємо 9 Годин Сидіння та «Офісну Шию»",
      eyebrow: "Ергономіка Домашнього Офісу • 7 Хвилин Щодня",
      summary:
        "Сидіння за ноутбуком підвищує тиск у поперекових дисках до 190% порівняно зі стоянням. Тримайте дошку Євмінова за дверима кабінету для 7-хвилинного перезавантаження в обід або після роботи.",
      recommendedAngle: "14° – 22° Нахил",
      dailyDuration: "7–10 хв щодня",
      targetZone: "Шия, Грудний Відділ та Поперек",
      mechanisms: [
        {
          title: "Розкриття Грудної Клітки та Плечей",
          detail:
            "Хват за верхню каретку розкриває зсутулені від клавіатури плечі та повертає глибоке дихання.",
        },
        {
          title: "Ідеально для Квартир та Домашніх Офісів",
          detail:
            "Складається до 6 см уздовж стіни, розбирається на 2 частини для шафи або ставиться на стійку без свердління.",
        },
      ],
      routineSteps: [
        {
          phase: "Хв 1–3",
          angle: "15°",
          action:
            "Розкриття грудного відділу лежачи на спині з 10 повільними глибокими вдихами.",
        },
        {
          phase: "Хв 4–5",
          angle: "10°",
          action:
            "М'яка шийна декомпресія з Петлею Гліссона від скутості після екрана.",
        },
        {
          phase: "Хв 6–7",
          angle: "16°",
          action:
            "Почергове ковзання ногами для розслаблення затиснутих згиначів стегна.",
        },
      ],
      safetyNote:
        "Чудово поєднується зі столом для роботи стоячи: регулярні 5–10 хвилин щодня ефективніші за рідкісні довгі тренування.",
      faqs: [
        {
          q: "Чи поміститься дошка Євмінова в невеликій квартирі чи домашньому офісі?",
          a: "Так. Складна 2-секційна модель поміщається в шафу або під ліжко, а підлогова стійка займає менше 0,33 м² без жодного отвору в стіні.",
        },
      ],
    },
    ru: {
      shortTitle: "Офисная и Удалённая Работа",
      title: "7-Минутная Перезагрузка Спины: Снимаем 9 Часов Сидения и «Офисную Шею»",
      eyebrow: "Эргономика Домашнего Офиса • 7 Минут в День",
      summary:
        "Сидение за ноутбуком повышает давление в поясничных дисках до 190% по сравнению со стоянием. Держите доску Евминова за дверью кабинета для 7-минутной разгрузки в обед или после работы.",
      recommendedAngle: "14° – 22° Наклон",
      dailyDuration: "7–10 мин ежедневно",
      targetZone: "Шея, Грудной Отдел и Поясница",
      mechanisms: [
        {
          title: "Раскрытие Грудной Клетки и Плеч",
          detail:
            "Хват за верхнюю каретку раскрывает сутулые от клавиатуры плечи и возвращает глубокое дыхание.",
        },
        {
          title: "Идеально для Квартир и Домашних Офисов",
          detail:
            "Складывается до 6 см вдоль стены, разбирается на 2 части для шкафа или ставится на стойку без сверления.",
        },
      ],
      routineSteps: [
        {
          phase: "Мин 1–3",
          angle: "15°",
          action:
            "Раскрытие грудного отдела лёжа на спине с 10 медленными глубокими вдохами.",
        },
        {
          phase: "Мин 4–5",
          angle: "10°",
          action:
            "Мягкая шейная декомпрессия с Петлёй Глиссона от скованности после экрана.",
        },
        {
          phase: "Мин 6–7",
          angle: "16°",
          action:
            "Поочерёдное скольжение ногами для расслабления зажатых сгибателей бедра.",
        },
      ],
      safetyNote:
        "Отлично сочетается со столом для работы стоя: регулярные 5–10 минут ежедневно эффективнее редких долгих тренировок.",
      faqs: [
        {
          q: "Поместится ли доска Евминова в небольшой квартире или домашнем офисе?",
          a: "Да. Складная 2-секционная модель помещается в шкаф или под кровать, а напольная стойка занимает менее 0,33 м² без отверстий в стене.",
        },
      ],
    },
    de: {
      shortTitle: "Büroarbeit & Homeoffice",
      title: "7-Minuten-Rücken-Reset: 9 Stunden Sitzen & Handynacken ausgleichen",
      eyebrow: "Homeoffice-Ergonomie • 7 Min. täglich",
      summary:
        "Vorgebeugtes Sitzen vor Bildschirmen erhöht den Bandscheibendruck im unteren Rücken um bis zu 190 % gegenüber dem Stehen. Verstauen Sie Ihr Evminov Board hinter der Bürotür für einen 7-Minuten-Reset.",
      recommendedAngle: "14° – 22° Neigung",
      dailyDuration: "7–10 Min. täglich",
      targetZone: "Nacken, oberer Rücken & Lende",
      mechanisms: [
        {
          title: "Brustkorb- & Schulteröffnung",
          detail:
            "Der Griff nach oben zum Schlitten öffnet die von der Tastatur nach vorn gerundeten Schultern und vertieft die Atmung.",
        },
        {
          title: "Ideal für Wohnungen & Homeoffices",
          detail:
            "Klappbar auf 6 cm an der Wand, 2-teilig verstaubar im Schrank oder ganz ohne Bohren auf dem freistehenden Ständer.",
        },
      ],
      routineSteps: [
        {
          phase: "Min. 1–3",
          angle: "15°",
          action:
            "Brustwirbel-Öffnung in Rückenlage mit gehobenen Armen und 10 langsamen Atemzügen.",
        },
        {
          phase: "Min. 4–5",
          angle: "10°",
          action:
            "Sanfte Nackenentlastung mit der Glisson-Schlinge gegen Bildschirm-Steifheit.",
        },
        {
          phase: "Min. 6–7",
          angle: "16°",
          action:
            "Einbeiniges Gleiten zum Lösen verkürzter Hüftbeuger.",
        },
      ],
      safetyNote:
        "Ergänzt Stehschreibtische und Bewegungspausen optimal: Tägliche 5–10 Minuten wirken nachhaltiger als seltene lange Einheiten.",
      faqs: [
        {
          q: "Passt das Evminov Board in eine kleine Wohnung oder ein Homeoffice?",
          a: "Ja. Das 2-teilige Klappmodell passt in einen Schrank oder unters Bett, und der freistehende Ständer benötigt unter 0,33 m² ganz ohne Bohrlöcher.",
        },
      ],
    },
    pl: {
      shortTitle: "Praca Biurowa i Zdalna",
      title: "7-Minutowy Reset Kręgosłupa: Odwróć 9 Godzin Siedzenia i Napięcie Karku",
      eyebrow: "Ergonomia Domowego Biura • 7 Min Codziennie",
      summary:
        "Pochylone siedzenie przed ekranami zwiększa nacisk na krążki lędźwiowe nawet o 190% względem stania. Przechowuj Deskę Evminova za drzwiami gabinetu na szybką 7-minutową przerwę regeneracyjną.",
      recommendedAngle: "14° – 22° Nachylenie",
      dailyDuration: "7–10 min dziennie",
      targetZone: "Szyja, Górne Plecy i Lędźwie",
      mechanisms: [
        {
          title: "Otwarcie Klatki Piersiowej i Barków",
          detail:
            "Sięgnięcie w górę do wózka otwiera zaokrąglone od klawiatury barki i pogłębia oddech.",
        },
        {
          title: "Idealna do Mieszkań i Domowych Biur",
          detail:
            "Składa się na 6 cm przy ścianie, 2-częściowa mieści się w szafie lub stoi na wolnostojącym stojaku bez wiercenia.",
        },
      ],
      routineSteps: [
        {
          phase: "Min. 1–3",
          angle: "15°",
          action:
            "Otwarcie odcinka piersiowego na plecach z uniesionymi ramionami i 10 powolnymi oddechami.",
        },
        {
          phase: "Min. 4–5",
          angle: "10°",
          action:
            "Łagodne odciążenie szyi z Pętlą Glissona przeciw sztywności od monitora.",
        },
        {
          phase: "Min. 6–7",
          angle: "16°",
          action:
            "Jednostronne ślizgi nóg dla rozluźnienia skróconych zginaczy biodra.",
        },
      ],
      safetyNote:
        "Doskonale uzupełnia biurka stojące i przerwy na ruch: codzienne 5–10 minut działa skuteczniej niż rzadkie długie sesje.",
      faqs: [
        {
          q: "Czy Deska Evminova zmieści się w małym mieszkaniu lub domowym biurze?",
          a: "Tak. 2-częściowy model składany mieści się w szafie lub pod łóżkiem, a wolnostojący stojak zajmuje poniżej 0,33 m² całkowicie bez wiercenia.",
        },
      ],
    },
    nl: {
      shortTitle: "Kantoorwerk & Thuiswerken",
      title: "7-Minuten Rug-Reset: Compenseer 9 Uur Zitten & Tech-Neck",
      eyebrow: "Thuiswerk Ergonomie • Dagelijks 7 Min",
      summary:
        "Voorovergebogen zitten voor schermen verhoogt de tussenwervelschijfdruk in de onderrug tot wel 190% vergeleken met staan. Berg uw Evminov Board op achter de kantoordeur voor een reset van 7 minuten.",
      recommendedAngle: "14° – 22° Helling",
      dailyDuration: "7–10 min per dag",
      targetZone: "Nek, Bovenrug & Onderrug",
      mechanisms: [
        {
          title: "Borstkas- & Schouderopening",
          detail:
            "Omhoog grijpen naar de wagen opent de door het toetsenbord naar voren geronde schouders en verdiept de ademhaling.",
        },
        {
          title: "Ideaal voor Appartementen & Thuiskantoren",
          detail:
            "Klapt 6 cm plat tegen de muur, 2-delig op te bergen in de kast of helemaal boorvrij op de vrijstaande standaard.",
        },
      ],
      routineSteps: [
        {
          phase: "Min. 1–3",
          angle: "15°",
          action:
            "Bovenrug-opening in rugligging met geheven armen en 10 langzame ademhalingen.",
        },
        {
          phase: "Min. 4–5",
          angle: "10°",
          action:
            "Milde nekontlasting met de Glisson-lus tegen beeldschermstijfheid.",
        },
        {
          phase: "Min. 6–7",
          angle: "16°",
          action:
            "Eenzijdig beenglijden om verkorte heupbuigers los te maken.",
        },
      ],
      safetyNote:
        "Vult zit-stabureaus en beweegpauzes ideaal aan: dagelijks 5–10 minuten werkt duurzamer dan zelden lange sessies.",
      faqs: [
        {
          q: "Past het Evminov Board in een klein appartement of thuiskantoor?",
          a: "Ja. Het 2-delige inklapmodel past in een kast of onder het bed, en de vrijstaande standaard neemt minder dan 0,33 m² in zonder boorgaten.",
        },
      ],
    },
  },
  ...OCCUPATION_CONDITION_TRANSLATIONS,
};

export function getLocalizedCondition(
  condition: ConditionPageData,
  lang: Locale
): ConditionPageData {
  if (lang === "en") return condition;
  const patch = CONDITION_TRANSLATIONS[condition.slug]?.[lang];
  if (!patch) return condition;
  return {
    ...condition,
    ...patch,
  };
}
