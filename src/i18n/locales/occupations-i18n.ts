import { Locale } from "@/i18n/types";
import { ConditionPageData } from "@/data/conditions";
import { IS_CANADA } from "@/lib/region-config";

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

export const OCCUPATION_CONDITION_TRANSLATIONS: Record<
  string,
  Record<Exclude<Locale, "en">, ConditionPatch>
> = {
  "cdl-truck-drivers-spine-decompression": {
    es: {
      shortTitle: "Conductores CDL y Transporte",
      title: "Descompresión Espinal para Conductores CDL: Alivio Tras 11 Horas de Vibración Vial",
      eyebrow: "Conductores Comerciales • Modelo Plegable 3 Piezas (<120 cm)",
      summary:
        "Los operadores CDL absorben de 8 a 11 horas diarias de compresión lumbar y vibración de carretera (4–6 Hz). Nuestro modelo desmontable de 3 piezas cabe por debajo de 120 cm en dos bolsas y descomprime L4–S1 cabeza arriba en 12 minutos.",
      recommendedAngle: "12° – 20° Post-Ruta",
      dailyDuration: "10–15 min al terminar ruta",
      targetZone: "Lumbar L4–S1, Caderas y Ciático",
      mechanisms: [
        {
          title: "Empaque Menor a 120 cm para Cabina o Garaje",
          detail:
            "Se separa en 3 secciones compactas dentro de su set de 2 bolsas para viajar contigo o guardarse sin estorbar.",
        },
        {
          title: "Cero Congestión en la Cabeza Tras Turnos Largos",
          detail:
            "La descarga inclinada cabeza arriba a 12°–20° suelta el psoas y la zona lumbar sin presión en ojos ni tobillos.",
        },
      ],
      routineSteps: [
        {
          phase: "1. Descarga Post-Turno",
          angle: "12° – 15°",
          action: "4 minutos boca arriba con rodillas ligeramente flexionadas y respiración profunda.",
        },
        {
          phase: "2. Asimetría de Pedales",
          angle: "14° – 18°",
          action: "Deslizamientos suaves alternos de piernas para liberar caderas cargadas por embrague y acelerador.",
        },
        {
          phase: "3. Cuello y Hombros del Volante",
          angle: "10° – 12°",
          action: "3 minutos con el Lazo de Glisson o agarre superior para soltar trapecios.",
        },
      ],
      safetyNote:
        "Conductores de más de 100 kg (220 lbs) deben elegir el ancho Reforzado 30 cm (soporta hasta 150 kg / 330 lbs).",
      faqs: [
        {
          q: "¿Puede un conductor CDL guardar la tabla de 3 piezas fácilmente en ruta o en casa?",
          a: "Sí. Al dividirse en 3 secciones bajo 120 cm dentro de su set de 2 bolsas, cabe perfectamente en cabina, RV o clóset.",
        },
        {
          q: "¿Por qué funciona mejor que estirarse agachado en una parada de descanso?",
          a: "Inclinarse hacia adelante tras horas sentado aumenta la presión intradiscal; la tabla Evminov retira primero la carga axial.",
        },
      ],
    },
    fr: {
      shortTitle: "Chauffeurs Lourds (CDL / Classe 1)",
      title: "Décompression Vertébrale pour Chauffeurs Routiers : Effacer 11h de Vibrations",
      eyebrow: "Chauffeurs Longue Distance • Modèle 3 Pièces (<120 cm)",
      summary:
        "Les chauffeurs routiers subissent 8 à 11 heures de compression assise et de chocs routiers (4–6 Hz). Notre planche Evminov 3 pièces se démonte sous 120 cm dans 2 housses et décompresse L4–S1 tête en haut en 12 minutes.",
      recommendedAngle: "12° – 20° Après la Route",
      dailyDuration: "10–15 min après trajet",
      targetZone: "Lombaires L4–S1, Hanches & Sciatique",
      mechanisms: [
        {
          title: "Format Démontable Sous 120 cm",
          detail:
            "Trois sections robustes rangées dans deux housses sur mesure pour la cabine couchette ou le garage familial.",
        },
        {
          title: "Zéro Afflux Crânien Après de Longs Quarts",
          detail:
            "L'inclinaison douce tête en haut à 12°–20° relâche le psoas et les lombaires sans douleur aux chevilles.",
        },
      ],
      routineSteps: [
        {
          phase: "1. Décompression Post-Route",
          angle: "12° – 15°",
          action: "4 min en position dorsale genoux fléchis et respiration abdominale lente.",
        },
        {
          phase: "2. Équilibre Pédales & Hanches",
          angle: "14° – 18°",
          action: "Glissés de jambes alternés pour relâcher l'asymétrie du pied sur les pédales.",
        },
        {
          phase: "3. Nuque & Épaules au Volant",
          angle: "10° – 12°",
          action: "3 min d'étirement doux avec la Boucle de Glisson ou les poignées hautes.",
        },
      ],
      safetyNote:
        "Les conducteurs de plus de 100 kg (220 lbs) doivent choisir la largeur Renforcée 30 cm (jusqu'à 150 kg / 330 lbs).",
      faqs: [
        {
          q: "La planche 3 pièces se transporte-t-elle facilement en camion ou en VR ?",
          a: "Oui. Ses sections passent sous 120 cm dans le lot de 2 housses de transport dédiées.",
        },
        {
          q: "Pourquoi est-ce plus sûr que de se pencher en avant sur une aire d'autoroute ?",
          a: "Se pencher après des heures assis comprime davantage le disque ; la planche supprime d'abord la gravité axiale.",
        },
      ],
    },
    de: {
      shortTitle: "Lkw-Fahrer & Fernfahrer (CDL)",
      title: "Wirbelsäulen-Entlastung für Berufskraftfahrer nach 11 Stunden Straßen-Vibration",
      eyebrow: "Berufskraftfahrer • 3-teiliges Reise-Modell (<120 cm)",
      summary:
        "Fernfahrer erleben 8–11 Stunden Sitzkompression plus 4–6 Hz Fahrbahnstöße täglich. Unser 3-teiliges Evminov Board passt unter 120 cm in zwei Tragetaschen und entlastet L4–S1 in 12 Minuten mit dem Kopf oben.",
      recommendedAngle: "12° – 20° Nach der Tour",
      dailyDuration: "10–15 Min. nach Fahrtende",
      targetZone: "Lenden L4–S1, Hüftbeuger & Ischias",
      mechanisms: [
        {
          title: "Unter 120 cm Packmaß für Kabine oder Zuhause",
          detail:
            "Zerlegt sich in 3 präzise gekoppelte Teile im passenden 2-Taschen-Set für Lkw, Wohnmobil oder Garage.",
        },
        {
          title: "Kein Kopfdruck nach langen Schichten",
          detail:
            "Sanfte 12°–20° Kopf-oben-Neigung löst verkrampfte Hüftbeuger und Lendenmuskeln ohne Sprunggelenkszug.",
        },
      ],
      routineSteps: [
        {
          phase: "1. Entlastung nach Schicht",
          angle: "12° – 15°",
          action: "4 Min. Rückenlage mit leicht angewinkelten Knien und ruhiger Bauchatmung.",
        },
        {
          phase: "2. Pedal-Hüft-Ausgleich",
          angle: "14° – 18°",
          action: "Abwechselndes sanftes Beingleiten löst einseitige Pedalbelastung.",
        },
        {
          phase: "3. Nacken & Lenkrad-Schultern",
          angle: "10° – 12°",
          action: "3 Min. mit der Glisson-Schlaufe oder oberen Griffen für entspannte Schultern.",
        },
      ],
      safetyNote:
        "Fahrer über 100 kg wählen bitte die verstärkte Breite 30 cm (zugelassen bis 150 kg / 330 lbs).",
      faqs: [
        {
          q: "Lässt sich das 3-teilige Board im Lkw oder Zuhause platzsparend verstauen?",
          a: "Ja, zerlegt bleibt jedes Teil unter 120 cm und passt sauber in das 2-Taschen-Trageset.",
        },
        {
          q: "Warum ist es besser als Dehnübungen auf dem Rastplatz?",
          a: "Vorbeugen nach langem Sitzen erhöht den Bandscheibendruck — das schräge Board nimmt zuerst die Schwerkraft weg.",
        },
      ],
    },
    uk: {
      shortTitle: "Далекобійники та водії (CDL)",
      title: "Розвантаження спини для далекобійників: зняття 11-годинної вібрації та спазму попереку",
      eyebrow: "Водії та далекобійники • Розбірна модель із 3 частин (<120 см)",
      summary:
        "Водії комерційного транспорту по 8–11 годин щодня приймають ударну вібрацію дороги та сидячу компресію на диски попереку. Модель із 3-х частин складається до 120 см у дві сумки, легко перевозиться та м’яко розвантажує спину головою догори за 12 хвилин.",
      recommendedAngle: "12° – 20° після рейсу",
      dailyDuration: "10–15 хв після зміни",
      targetZone: "Поперек L4–S1, таз і сідничний нерв",
      mechanisms: [
        {
          title: "Компактність до 120 см для трака або гаража",
          detail:
            "Три секції зі сталевими з’єднаннями швидко розбираються у фірмовий комплект із 2 сумок для перевезення чи зберігання.",
        },
        {
          title: "Без припливу крові до голови після важкої зміни",
          detail:
            "М’який кут 12°–20° головою догори розслаблює згиначі стегна й поперек без затискання гомілкостопа.",
        },
      ],
      routineSteps: [
        {
          phase: "1. Розслаблення після керма",
          angle: "12° – 15°",
          action: "4 хвилини спокійно полежати на спині з трохи зігнутими колінами й рівним диханням.",
        },
        {
          phase: "2. Вирівнювання таза після педалей",
          angle: "14° – 18°",
          action: "Плавне почергове ковзання ногами по полотну для зняття напруги в тазу.",
        },
        {
          phase: "3. Шия й плечовий пояс",
          angle: "10° – 12°",
          action: "3 хвилини з петлею Гліссона або хватом за верхню каретку після напруги за кермом.",
        },
      ],
      safetyNote:
        "При вазі понад 100 кг обирайте посилену ширину 30 см (розрахована до 150 кг). При гострому прострілі в ногу проконсультуйтеся з лікарем.",
      faqs: [
        {
          q: "Чи зручно брати або зберігати Профілактор із 3-х частин водіям траків?",
          a: "Так, у розібраному вигляді довжина кожної частини не перевищує 120 см, тож комплект із 2 сумок легко вміщується в кабіні чи вдома.",
        },
        {
          q: "Чому це краще, ніж нахили на паркінгу після рейсу?",
          a: "Різкі нахили вперед після довгого сидіння ще сильніше тиснуть на диски, а похиле полотно спершу знімає осьове навантаження.",
        },
      ],
    },
    ru: {
      shortTitle: "Дальнобойщики и водители (CDL)",
      title: "Разгрузка спины для дальнобойщиков: снятие 11-часовой вибрации и спазма поясницы",
      eyebrow: "Водители коммерческого транспорта • Модель из 3 частей (<120 см)",
      summary:
        "Дальнобойщики и водители проводят по 8–11 часов под дорожной вибрацией и сидячей компрессией дисков. Разборная доска из 3 частей в двух чехлах имеет длину до 120 см и мягко разгружает поясницу головой вверх всего за 12 минут.",
      recommendedAngle: "12° – 20° после рейса",
      dailyDuration: "10–15 мин после смены",
      targetZone: "Поясница L4–S1, таз и седалищный нерв",
      mechanisms: [
        {
          title: "Длина в разборе до 120 см для трака или дома",
          detail:
            "Три секции со стальными соединителями легко складываются в две прочные сумки для перевозки в кабине или хранения в гараже.",
        },
        {
          title: "Без давления в голове после тяжёлого рейса",
          detail:
            "Плавный наклон 12°–20° головой вверх снимает спазм сгибателей бедра и поясницы без нагрузки на голеностоп.",
        },
      ],
      routineSteps: [
        {
          phase: "1. Разгрузка после руля",
          angle: "12° – 15°",
          action: "4 минуты спокойно полежать на спине со слегка согнутыми коленями и ровным дыханием.",
        },
        {
          phase: "2. Снятие перекоса от педалей",
          angle: "14° – 18°",
          action: "Плавное поочерёдное скольжение ногами для расслабления тазобедренной зоны.",
        },
        {
          phase: "3. Шея и плечи",
          angle: "10° – 12°",
          action: "3 минуты с петлёй Глиссона или верхним хватом для снятия напряжения плечевого пояса.",
        },
      ],
      safetyNote:
        "При весе свыше 100 кг выбирайте усиленную ширину 30 см (выдерживает до 150 кг). При резком простреле в ногу обратитесь к врачу.",
      faqs: [
        {
          q: "Помещается ли модель из 3 частей для перевозки водителем трака?",
          a: "Да, в разобранном виде длина не превышает 120 см — две сумки без труда убираются в спальник кабины или багажник.",
        },
        {
          q: "Почему это эффективнее разминки наклонами на стоянке?",
          a: "Наклоны вперёд после долгого сидения дополнительно нагружают диски, а наклонная доска сначала убирает осевое сжатие.",
        },
      ],
    },
  },
  "software-engineers-it-neck-back-protocol": {
    es: {
      shortTitle: "Ingenieros de Software y IT",
      title: "Protocolo Espinal para Programadores e IT: Reset de Cuello y Lumbar en 8 Minutos",
      eyebrow: "Ergonomía Tech y Teletrabajo • Soporte Sin Taladro para Apartamentos",
      summary:
        "Las jornadas de programación frente a múltiples monitores multiplican hasta 49 lbs la carga cervical C5–C7 y comprimen la zona lumbar por 9+ horas. Ocho minutos entre reuniones con el Lazo de Glisson incluido y el soporte independiente devuelven la ligereza sin perforar paredes.",
      recommendedAngle: "10° – 18° Pausa IT",
      dailyDuration: "8 min entre bloques de trabajo",
      targetZone: "Cervical C5–C7, Dorsal y Lumbar",
      mechanisms: [
        {
          title: "Tracción Cervical con Lazo de Glisson + Apertura Torácica",
          detail:
            "Combina descarga cervical a 8°–12° con extensión de hombros en el carro superior para revertir la postura frente al teclado.",
        },
        {
          title: "Opción Sin Perforar Paredes para Pisos Alquilados",
          detail:
            `Compatible con el Soporte-Escalera desmontable de 4 piezas (+${IS_CANADA ? "$395 CAD" : "$275"}) con huella mínima en estudio u oficina.`,
        },
      ],
      routineSteps: [
        {
          phase: "1. Descompresión Cervical",
          angle: "8° – 12°",
          action: "3 minutos relajados con el Lazo de Glisson incluido para aliviar tensión C5–C7.",
        },
        {
          phase: "2. Apertura de Pecho y Dorsales",
          angle: "14° – 18°",
          action: "3 minutos sujetando el carro alto con respiraciones lentas para abrir hombros.",
        },
        {
          phase: "3. Liberación de Flexores de Cadera",
          angle: "14° – 16°",
          action: "2 minutos de deslizamiento suave de piernas antes de volver al escritorio.",
        },
      ],
      safetyNote:
        "Apto para reembolso HSA/FSA (~25%–35%) con Carta de Necesidad Médica (LMN) y aprobación de tu plan.",
      faqs: [
        {
          q: "¿Puedo instalarla en apartamento alquilado sin taladrar la pared?",
          a: "Sí, añade el Soporte-Escalera desmontable de 4 piezas (máx. 123 cm) para cero perforaciones.",
        },
        {
          q: "¿Sirve si ya tengo silla ergonómica y escritorio ajustable?",
          a: "Sí: incluso la mejor silla mantiene gravedad axial sobre los discos; 8 minutos inclinados descargan esa compresión.",
        },
      ],
    },
    fr: {
      shortTitle: "Développeurs & Équipes IT",
      title: "Protocole Dos & Nuque pour Développeurs IT : Reset Postural en 8 Minutes",
      eyebrow: "Télétravail & Multi-Écrans • Option Sans Perçage en Appartement",
      summary:
        "Coder 9 heures face à plusieurs écrans multiplie la charge sur C5–C7 et tasse les lombaires. Huit minutes entre deux réunions avec la Boucle de Glisson incluse et l'option support autoportant rétablissent l'alignement sans percer les murs.",
      recommendedAngle: "10° – 18° Pause Bureau",
      dailyDuration: "8 min entre deux sessions",
      targetZone: "Cervicales C5–C7, Haut du Dos & Lombaires",
      mechanisms: [
        {
          title: "Boucle de Glisson & Ouverture Thoracique",
          detail:
            "Associe décharge cervicale calibrée (8°–12°) et prise haute du chariot pour ouvrir les épaules voûtées sur le clavier.",
        },
        {
          title: "Installation Sans Perçage pour Locataires",
          detail:
            `Fonctionne avec le support-échelle démontable en 4 pièces (+${IS_CANADA ? "395 $ CAD" : "275 $"}) idéal en condo ou studio urbain.`,
        },
      ],
      routineSteps: [
        {
          phase: "1. Relâchement Cervical",
          angle: "8° – 12°",
          action: "3 minutes calmes dans la Boucle de Glisson pour soulager la nuque C5–C7.",
        },
        {
          phase: "2. Ouverture Épaules & Thorax",
          angle: "14° – 18°",
          action: "3 minutes en tenant le chariot haut pour réaligner la cage thoracique.",
        },
        {
          phase: "3. Mobilité Psoas & Hanches",
          angle: "14° – 16°",
          action: "2 minutes de glissés alternés des jambes avant de reprendre le travail.",
        },
      ],
      safetyNote:
        "Reçu détaillé fourni pour demandes d'assurance santé / HSA selon votre couverture.",
      faqs: [
        {
          q: "Puis-je l'installer dans un appartement loué sans percer le mur ?",
          a: "Oui, ajoutez simplement le support-échelle démontable 4 pièces (hauteur max 123 cm).",
        },
        {
          q: "Est-ce utile même avec un bureau assis-debout ?",
          a: "Oui : assis ou debout, la gravité reste verticale ; 8 minutes inclinées offrent une vraie pause axiale.",
        },
      ],
    },
    de: {
      shortTitle: "Software-Ingenieure & IT",
      title: "Rücken- & Nacken-Protokoll für IT & Entwickler: 8-Minuten-Reset im Homeoffice",
      eyebrow: "Tech-Ergonomie • Bohrungsfrei für Mietwohnungen",
      summary:
        "9 Stunden vor mehreren Monitoren belasten C5–C7 stark und stauchen die Lendenwirbel. Acht Minuten zwischen Meetings mit integrierter Glisson-Schlaufe oder dem bohrungsfreien 4-teiligen Ständer lösen die Bildschirm-Starre zuverlässig.",
      recommendedAngle: "10° – 18° Büro-Reset",
      dailyDuration: "8 Min. zwischen Arbeitssprints",
      targetZone: "HWS C5–C7, Brust- & Lendenwirbelsäule",
      mechanisms: [
        {
          title: "Glisson-Schlaufe & Schulteröffnung",
          detail:
            "Kombiniert sanfte Nackenentlastung bei 8°–12° mit langem Griff am Schlitten gegen Tastatur-Rundrücken.",
        },
        {
          title: "Bohrungsfreie Option für Mieter",
          detail:
            `Mit dem 4-teiligen Leiterständer (+${IS_CANADA ? "$395 CAD" : "$275"}) überall im Apartment aufstellbar.`,
        },
      ],
      routineSteps: [
        {
          phase: "1. Glisson-Nackenentlastung",
          angle: "8° – 12°",
          action: "3 Min. ruhige Halswirbel-Streckung gegen steife Nackenmuskeln.",
        },
        {
          phase: "2. Brust- & Latissimusöffnung",
          angle: "14° – 18°",
          action: "3 Min. mit gestreckten Armen am oberen Schlitten tief durchatmen.",
        },
        {
          phase: "3. Hüftbeuger-Lockern",
          angle: "14° – 16°",
          action: "2 Min. abwechselndes Beingleiten vor dem nächsten Meeting.",
        },
      ],
      safetyNote:
        "In den USA oft über HSA/FSA (~25%–35% Steuerersparnis) mit ärztlicher LMN-Bescheinigung erstattungsfähig.",
      faqs: [
        {
          q: "Funktioniert das Board in einer Mietwohnung ohne Wandbohrung?",
          a: "Ja, einfach den freistehenden 4-teiligen Leiterständer ergänzen.",
        },
        {
          q: "Warum zusätzlich zu ergonomischem Stuhl und Stehpult?",
          a: "Auch im Stehen wirkt vertikale Schwerkraft — erst die Neigung auf dem Board entlastet die Bandscheiben spürbar.",
        },
      ],
    },
    uk: {
      shortTitle: "ІТ-спеціалісти та розробники",
      title: "Протокол для ІТ та програмістів: зняття напруги в шиї й попереку за 8 хвилин",
      eyebrow: "Ергономіка IT та віддаленого офісу • Монтаж без свердління",
      summary:
        "Довгий кодинг перед двома моніторами створює колосальний важіль на шийні сегменти та затискає поперек по 9+ годин щодня. Вісім хвилин між дзвінками з петлею Гліссона повертають поставу й ясність голови, а стійка-драбинка не потребує жодного отвору в орендованій квартирі.",
      recommendedAngle: "10° – 18° робоча пауза",
      dailyDuration: "8 хв між дзвінками",
      targetZone: "Шия C5–C7, грудний відділ і поперек",
      mechanisms: [
        {
          title: "Петля Гліссона + розкриття грудного відділу",
          detail:
            "М’яке витяжіння шиї під 8°–12° у поєднанні з верхнім хватом розправляє плечі після клавіатури.",
        },
        {
          title: "Ідеально для орендованих квартир",
          detail:
            "З розбірною стійкою-драбинкою із 4 частин не потрібно свердлити стіни, а сама 2-секційна дошка легко ховається в шафу.",
        },
      ],
      routineSteps: [
        {
          phase: "1. Зняття напруги з шиї",
          angle: "8° – 12°",
          action: "3 хвилини спокійного розвантаження в м’якій петлі Гліссона.",
        },
        {
          phase: "2. Розкриття плечей і грудей",
          angle: "14° – 18°",
          action: "3 хвилини плавного потягування за верхню каретку з глибоким диханням.",
        },
        {
          phase: "3. Розслаблення стегон",
          angle: "14° – 16°",
          action: "2 хвилини почергового ковзання ногами перед поверненням до столу.",
        },
      ],
      safetyNote:
        "У США й Канаді доступне оформлення через HSA/FSA чи Extended Health (деталізований інвойс у комплекті).",
      faqs: [
        {
          q: "Чи можна користуватися в орендованій квартирі без дірок у стіні?",
          a: "Так, розбірна стійка-драбинка з 4 частин встановлюється на підлогу за кілька хвилин без жодного свердління.",
        },
        {
          q: "Чим це доповнює дороге ортопедичне крісло і стіл стоячи?",
          a: "Навіть у найкращому кріслі чи стоячи на хребет тисне вертикальна гравітація, а 8 хвилин під нахилом реально розтискають диски.",
        },
      ],
    },
    ru: {
      shortTitle: "ИТ-специалисты и программисты",
      title: "Протокол для ИТ и разработчиков: снятие нагрузки с шеи и поясницы за 8 минут",
      eyebrow: "Эргономика IT и удалёнки • Установка без сверления стен",
      summary:
        "Работа за двумя мониторами по 9+ часов в день создаёт избыточное давление на шейный отдел C5–C7 и зажимает поясницу. Восемь минут между созвонами с петлёй Глиссона расправляют плечи и возвращают лёгкость спине, а напольная стойка подходит для съёмного жилья без сверления стен.",
      recommendedAngle: "10° – 18° дневная пауза",
      dailyDuration: "8 мин между созвонами",
      targetZone: "Шея C5–C7, грудной отдел и поясница",
      mechanisms: [
        {
          title: "Петля Глиссона + раскрытие плечевого пояса",
          detail:
            "Мягкое вытяжение шеи под углом 8°–12° и верхний хват за каретку убирают сутулость после клавиатуры.",
        },
        {
          title: "Вариант без сверления стен для аренды",
          detail:
            "Разборная стойка-лесенка из 4 частей устанавливается на пол без единого отверстия в стене.",
        },
      ],
      routineSteps: [
        {
          phase: "1. Разгрузка шеи",
          angle: "8° – 12°",
          action: "3 минуты спокойного расслабления в мягкой петле Глиссона.",
        },
        {
          phase: "2. Раскрытие грудного отдела",
          angle: "14° – 18°",
          action: "3 минуты плавного вытяжения за верхние ручки с глубоким дыханием.",
        },
        {
          phase: "3. Расслабление сгибателей бедра",
          angle: "14° – 16°",
          action: "2 минуты мягкого поочерёдного скольжения ногами перед возвращением к работе.",
        },
      ],
      safetyNote:
        "Доступен детализированный инвойс для возмещения через HSA/FSA в США или страховку в Канаде.",
      faqs: [
        {
          q: "Можно ли установить доску на съёмной квартире без сверления стен?",
          a: "Да, достаточно добавить разборную стойку-лесенку из 4 частей — никаких отверстий в гипсокартоне.",
        },
        {
          q: "Зачем она нужна, если уже есть эргономичное кресло и стол стоя?",
          a: "Любое кресло и работа стоя сохраняют вертикальное давление на диски — наклонная доска действительно снимает его за 8 минут.",
        },
      ],
    },
  },
  "dentists-surgeons-loupe-neck-posture": {
    es: {
      shortTitle: "Odontólogos y Cirujanos",
      title: "Longevidad Espinal para Dentistas y Cirujanos: Contrapeso a Lupas Ópticas",
      eyebrow: "Longevidad Clínica • Odontología, Endodoncia y Microcirugía",
      summary:
        "Dentistas, higienistas y cirujanos pasan 7–10 horas inclinados de 30° a 45° con lupas ópticas y rotación unilateral. Diez minutos nocturnos sobre el plano simétrico de pino de los Cárpatos con el Lazo de Glisson suavizan la carga cervical y dorsal acumulada.",
      recommendedAngle: "8° – 14° Precisión Cervical",
      dailyDuration: "8–10 min tras consulta",
      targetZone: "Cervical C4–C7, Trapecios y Rotadores",
      mechanisms: [
        {
          title: "Retroalimentación Simétrica Izquierda–Derecha",
          detail:
            "Acostarse centrado sobre la madera plana corrige asimetrías creadas tras trabajar horas desde un solo lado del sillón.",
        },
        {
          title: "Descarga Suave Para Cuello con Lupas",
          detail:
            "El Lazo de Glisson acolchado genera una tracción suave de 6–12 lbs a 8°–12° que relaja los trapecios sobrecargados.",
        },
      ],
      routineSteps: [
        {
          phase: "1. Descarga Cervical Post-Lupas",
          angle: "8° – 10°",
          action: "4 minutos boca arriba en Lazo de Glisson con hombros totalmente sueltos.",
        },
        {
          phase: "2. Apertura Torácica Simétrica",
          angle: "12° – 14°",
          action: "3 minutos sujetando el carro con expansión costal pareja a ambos lados.",
        },
        {
          phase: "3. Estabilidad Profunda",
          angle: "12°",
          action: "2 minutos de activación isométrica suave para resistencia postural clínica.",
        },
      ],
      safetyNote:
        "Clínicas dentales o quirúrgicas que equipen salas de descanso cuentan con descuentos de 5%–15% por volumen en /clinics/.",
      faqs: [
        {
          q: "¿Puede instalarse en la sala de descanso del personal médico?",
          a: "Sí, se fija en un solo montante estándar de 16\" ocupando apenas 6 cm plegada contra la pared.",
        },
        {
          q: "¿Es seguro empezar a 8°–12° tras rigidez cervical por lupas pesadas?",
          a: "Sí, la inclinación suave cabeza arriba aplica solo ~10%–14% del peso corporal sin inversión brusca.",
        },
      ],
    },
    fr: {
      shortTitle: "Dentistes & Chirurgiens",
      title: "Longévité Dorsale pour Dentistes et Chirurgiens : Compenser les Loupes Optiques",
      eyebrow: "Longévité Clinique • Dentisterie, Endodontie & Microchirurgie",
      summary:
        "Dentistes, hygiénistes et chirurgiens travaillent 7–10 heures penchés à 30°–45° sous loupes optiques avec rotation unilatérale. Dix minutes le soir sur notre planche symétrique avec Boucle de Glisson relâchent la nuque et rééquilibrent le haut du dos.",
      recommendedAngle: "8° – 14° Précision Cervicale",
      dailyDuration: "8–10 min après clinique",
      targetZone: "Cervicales C4–C7, Trapèzes & Rotateurs",
      mechanisms: [
        {
          title: "Rééquilibrage Symétrique Gauche–Droite",
          detail:
            "S'allonger centré sur le bois plat corrige l'asymétrie musculaire induite par le travail d'un seul côté du fauteuil.",
        },
        {
          title: "Traction Cervicale Douce Sous 8°–12°",
          detail:
            "La Boucle de Glisson matelassée assure un allègement calibré de 3 à 5 kg qui détend les trapèzes sans secousses.",
        },
      ],
      routineSteps: [
        {
          phase: "1. Relâchement Cervical",
          angle: "8° – 10°",
          action: "4 minutes avec la Boucle de Glisson, omoplates posées symétriquement.",
        },
        {
          phase: "2. Ouverture Costale Équilibrée",
          angle: "12° – 14°",
          action: "3 minutes en tenant le chariot pour déplier la cage thoracique.",
        },
        {
          phase: "3. Gainage Doux des Érecteurs",
          angle: "12°",
          action: "2 minutes d'engagement isométrique doux pour soutenir le lendemain.",
        },
      ],
      safetyNote:
        "Les cabinets dentaires équipant une salle d'équipe bénéficient de 5%–15% de remise partenaire sur /clinics/.",
      faqs: [
        {
          q: "Peut-on l'installer dans la salle de repos d'un cabinet dentaire ?",
          a: "Oui, elle se replie à 6 cm du mur ou s'utilise sans perçage avec le support-échelle 4 pièces.",
        },
        {
          q: "L'angle 8°–12° convient-il après des heures sous loupes chirurgicales ?",
          a: "Oui, cette faible pente décharge en douceur tête en haut sans jamais inverser la circulation.",
        },
      ],
    },
    de: {
      shortTitle: "Zahnärzte & Chirurgen",
      title: "Rückengesundheit für Zahnärzte & Chirurgen: Ausgleich für Lupenbrillen-Haltung",
      eyebrow: "Praxis-Langlebigkeit • Zahnmedizin, Chirurgie & Hygiene",
      summary:
        "Zahnärzte, Prophylaxe-Teams und Chirurgen arbeiten 7–10 Stunden um 30°–45° vorgeneigt unter Lupenbrillen. Zehn Minuten abends auf dem ebenen Karpatenholz mit Glisson-Schlaufe gleichen Nackenbeugung und einseitige Drehbelastung aus.",
      recommendedAngle: "8° – 14° Präzisions-Nacken",
      dailyDuration: "8–10 Min. nach Praxisschluss",
      targetZone: "HWS C4–C7, Trapezmuskel & Rumpf",
      mechanisms: [
        {
          title: "Symmetrischer Links-Rechts-Ausgleich",
          detail:
            "Das zentrierte Liegen auf dem geraden Holzdeck löst einseitige Verspannungen vom Behandlungsstuhl.",
        },
        {
          title: "Sanfte Nackenentlastung bei 8°–12°",
          detail:
            "Die gepolsterte Glisson-Schlaufe sorgt für kontrollierten leichten Zug zur Lösung von Trapez-Triggerpunkten.",
        },
      ],
      routineSteps: [
        {
          phase: "1. Lupen-Nacken lösen",
          angle: "8° – 10°",
          action: "4 Min. ruhige Glisson-Entlastung mit gleichmäßig entspannten Schultern.",
        },
        {
          phase: "2. Symmetrische Brustöffnung",
          angle: "12° – 14°",
          action: "3 Min. gestrecktes Greifen am Schlitten für gleichmäßige Atemweite.",
        },
        {
          phase: "3. Tiefe Haltungsstabilität",
          angle: "12°",
          action: "2 Min. feine isometrische Aktivierung der tiefen Rückenstrecker.",
        },
      ],
      safetyNote:
        "Praxen erhalten für Team- und Behandlungsräume 5%–15% Partner-Rabatt unter /clinics/.",
      faqs: [
        {
          q: "Lässt sich das Board im Pausenraum einer Zahnarztpraxis nutzen?",
          a: "Ja, an der Wand nimmt es zusammengeklappt nur 6 cm Tiefe ein oder steht frei auf dem Leiterständer.",
        },
        {
          q: "Ist 8°–12° nach langer Arbeit mit schwerer Lupenbrille sicher?",
          a: "Ja, die sanfte Kopf-oben-Neigung wirkt nur mit ca. 10%–14% des Körpergewichts.",
        },
      ],
    },
    uk: {
      shortTitle: "Стоматологи та хірурги",
      title: "Здоров’я хребта для стоматологів і хірургів: компенсація нахилу в бінокулярах",
      eyebrow: "Професійне довголіття лікарів • Стоматологія, мікрохірургія",
      summary:
        "Стоматологи, гігієністи, ендодонтисти й хірурги по 7–10 годин працюють із нахилом голови 30°–45° у бінокулярах та з постійним поворотом до крісла пацієнта. Десять хвилин увечері на рівному полотні з петлею Гліссона м’яко вирівнюють шию, плечі та грудний відділ.",
      recommendedAngle: "8° – 14° делікатна шия",
      dailyDuration: "8–10 хв після зміни",
      targetZone: "Шия C4–C7, трапеції та м’язи-ротатори",
      mechanisms: [
        {
          title: "Симетричне вирівнювання лівої і правої сторони",
          detail:
            "Рівна дерев’яна площина допомагає тілу скинути однобічну напругу після годин роботи з одного боку крісла.",
        },
        {
          title: "Делікатне витяжіння після бінокулярів",
          detail:
            "М’яка бавовняна петля Гліссона під кутом 8°–12° створює легку дозовану тягу для розслаблення трапецієподібних м’язів.",
        },
      ],
      routineSteps: [
        {
          phase: "1. Розвантаження шиї після оптики",
          angle: "8° – 10°",
          action: "4 хвилини спокійної підтримки в петлі Гліссона з опущеними лопатками.",
        },
        {
          phase: "2. Симетричне розкриття грудної клітки",
          angle: "12° – 14°",
          action: "3 хвилини плавного хвату за верхню каретку з рівним глибоким диханням.",
        },
        {
          phase: "3. М’яке зміцнення постави",
          angle: "12°",
          action: "2 хвилини легких статичних утримань для витривалості на наступний день.",
        },
      ],
      safetyNote:
        "Власники клінік можуть замовити станції в ординаторську чи зону відпочинку лікарів зі знижкою 5%–15% у розділі для клінік.",
      faqs: [
        {
          q: "Чи можна встановити Профілактор у кімнаті відпочинку стоматології?",
          a: "Так, у складеному вигляді біля стіни він займає лише 6 см, або ставиться на мобільну стійку-драбинку.",
        },
        {
          q: "Чи безпечний кут 8°–12° при втомі шиї від важкої оптики?",
          a: "Так, похиле положення головою догори дає делікатне розвантаження без перекидання вниз головою.",
        },
      ],
    },
    ru: {
      shortTitle: "Стоматологи и хирурги",
      title: "Профилактика для стоматологов и хирургов: разгрузка шеи после работы в бинокулярах",
      eyebrow: "Долголетие врачей • Стоматология, эндодонтия и микрохирургия",
      summary:
        "Стоматологи, гигиенисты и хирурги по 7–10 часов наклонены на 30°–45° в оптических лупах с односторонним поворотом корпуса. Десять минут вечером на ровной деревянной плоскости с петлёй Глиссона мягко снимают перегрузку шеи, трапеций и грудного отдела.",
      recommendedAngle: "8° – 14° деликатная шея",
      dailyDuration: "8–10 мин после приёма",
      targetZone: "Шея C4–C7, трапеции и ротаторы спины",
      mechanisms: [
        {
          title: "Симметричная разгрузка левой и правой стороны",
          detail:
            "Ровная плоскость доски помогает снять мышечный перекос после многочасовой работы с одной стороны кресла.",
        },
        {
          title: "Мягкое вытяжение после оптических луп",
          detail:
            "Хлопковая петля Глиссона под углом 8°–12° обеспечивает дозированную тягу, снимая спазм воротниковой зоны.",
        },
      ],
      routineSteps: [
        {
          phase: "1. Разгрузка шеи после луп",
          angle: "8° – 10°",
          action: "4 минуты спокойного отдыха с петлёй Глиссона и расслабленными плечами.",
        },
        {
          phase: "2. Симметричное раскрытие грудного отдела",
          angle: "12° – 14°",
          action: "3 минуты плавного верхнего хвата с равномерным дыханием.",
        },
        {
          phase: "3. Мягкая стабилизация",
          angle: "12°",
          action: "2 минуты лёгких статических фиксаций для выносливости мышц спины.",
        },
      ],
      safetyNote:
        "Клиники и студии могут оформить станции в ординаторскую со скидкой 5%–15% в разделе для клиник.",
      faqs: [
        {
          q: "Подойдёт ли тренажёр для комнаты отдыха врачей в клинике?",
          a: "Да, в сложенном состоянии у стены он занимает всего 6 см либо устанавливается на стойку-лесенку без сверления.",
        },
        {
          q: "Безопасен ли угол 8°–12° при усталости шеи от тяжёлой оптики?",
          a: "Да, наклон головой вверх даёт мягкое физиологичное вытяжение без прилива крови к голове.",
        },
      ],
    },
  },
  "veterans-first-responders-tactical-spine": {
    es: {
      shortTitle: "Veteranos y Primeros Auxilios",
      title: "Recuperación Espinal Para Veteranos, Bomberos y Policía (Soporta 330 lbs)",
      eyebrow: "Veteranos y Fuerzas de Respuesta • Ancho Reforzado 30 cm",
      summary:
        "Años portando chalecos tácticos, cinturones de servicio, equipos de bomberos y vibración vehicular comprimen L4–S1 mientras desgastan rodillas y tobillos. Nuestro tablero Reforzado de 30 cm (hasta 330 lbs) ofrece descompresión tranquila cabeza arriba sin pinzar tobillos.",
      recommendedAngle: "14° – 24° Carga Pesada",
      dailyDuration: "10–15 min al día",
      targetZone: "Lumbar L4–S1, Dorsal y Flexores",
      mechanisms: [
        {
          title: "Cero Dolor en Tobillos o Rodillas",
          detail:
            "A diferencia de las mesas de inversión que tiran de articulaciones desgastadas, aquí sujetas los agarres con las manos sin colgar cabeza abajo.",
        },
        {
          title: "Plataforma Reforzada de 30 cm",
          detail:
            "Diseñada para espaldas anchas y estaturas de hasta 6'9\" (150 kg / 330 lbs) en casa o estaciones de bomberos.",
        },
      ],
      routineSteps: [
        {
          phase: "1. Descarga de Equipo Pesado",
          angle: "14° – 16°",
          action: "5 minutos boca arriba sujetando las manijas superiores tras guardias o marchas.",
        },
        {
          phase: "2. Soltura de Cadera por Cinturón",
          angle: "18° – 22°",
          action: "5 minutos de tracción con rodillas flexionadas e inclinaciones pélvicas suaves.",
        },
        {
          phase: "3. Estabilización de Core",
          angle: "20° – 24°",
          action: "4 minutos de fortalecimiento lumbar sin compresión articular.",
        },
      ],
      safetyNote:
        "Veteranos con fusiones previas o fijaciones metálicas deben consultar a su médico y comenzar suavemente a 8°–12°.",
      faqs: [
        {
          q: "¿Por qué bomberos y veteranos prefieren el modelo 30 cm frente a las mesas de inversión?",
          a: "Las mesas de inversión fuerzan tobillos y rodillas y elevan la presión craneal; el tablero de 30 cm soporta todo el tronco cabeza arriba.",
        },
        {
          q: "¿Hay descuentos por volumen para estaciones de bomberos o departamentos?",
          a: "Sí, ofrecemos tarifas de 5%–15% y factura comercial W-9 en nuestra sección de Clínicas y Estudios.",
        },
      ],
    },
    fr: {
      shortTitle: "Vétérans & Premiers Répondants",
      title: "Récupération Dorsale Vétérans, Pompiers & Policiers (Jusqu'à 330 lbs)",
      eyebrow: "Vétérans & Forces d'Intervention • Large Renforcée 30 cm",
      summary:
        "Des années de gilets pare-balles, ceinturons tactiques, équipements pompiers et chocs en véhicule compriment les lombaires L4–S1 et fragilisent genoux et chevilles. Notre planche Large 30 cm (jusqu'à 330 lbs) décompresse tête en haut sans aucune pince aux chevilles.",
      recommendedAngle: "14° – 24° Robuste",
      dailyDuration: "10–15 min par jour",
      targetZone: "Lombaires L4–S1, Dorsales & Hanches",
      mechanisms: [
        {
          title: "Zéro Traction sur Genoux ou Chevilles",
          detail:
            "Contrairement aux tables d'inversion qui tirent sur des articulations usées, la prise manuelle laisse les chevilles totalement libres.",
        },
        {
          title: "Deck Large Renforcé 30 cm",
          detail:
            "Conçu pour gabarits athlétiques jusqu'à 150 kg (330 lbs) et 6'9\", pour la maison ou la caserne.",
        },
      ],
      routineSteps: [
        {
          phase: "1. Décharge Post-Équipement",
          angle: "14° – 16°",
          action: "5 minutes de traction dorsale calme en tenant les poignées supérieures.",
        },
        {
          phase: "2. Relâchement Ceinturon & Hanches",
          angle: "18° – 22°",
          action: "5 minutes genoux pliés et micro-bascules pelviennes sans contrainte.",
        },
        {
          phase: "3. Gainage Profond Sans Compression",
          angle: "20° – 24°",
          action: "4 minutes de renforcement contrôlé pour la stabilité lombaire.",
        },
      ],
      safetyNote:
        "En cas d'arthrodèse ou d'implant vertébral, demandez l'avis de votre médecin et débutez à 8°–12°.",
      faqs: [
        {
          q: "Pourquoi privilégier le modèle 30 cm à une table d'inversion ?",
          a: "L'inversion comprime les chevilles et augmente la pression crânienne ; le modèle 30 cm soutient le dos tête en haut.",
        },
        {
          q: "Proposez-vous des tarifs multi-stations pour casernes ou syndicats ?",
          a: "Oui, remises de 5 % à 15 % via notre espace Cliniques & Studios (/clinics/).",
        },
      ],
    },
    de: {
      shortTitle: "Veteranen & Einsatzkräfte",
      title: "Rücken-Regeneration für Veteranen, Feuerwehr & Polizei (Bis 150 kg / 330 lbs)",
      eyebrow: "Einsatzkräfte & Veteranen • Verstärkte Breite 30 cm",
      summary:
        "Jahre mit Schutzwesten, Einsatzgürteln, Atemschutz und Fahrzeugstößen belasten L4–S1 sowie Knie und Sprunggelenke. Das verstärkte 30 cm Evminov Board (bis 150 kg) entlastet ruhig mit dem Kopf oben — komplett ohne schmerzhafte Fußklemmen.",
      recommendedAngle: "14° – 24° Schwerlast",
      dailyDuration: "10–15 Min. täglich",
      targetZone: "Lenden L4–S1, Brust & Hüftbeuger",
      mechanisms: [
        {
          title: "Kein Zug auf Knie oder Sprunggelenke",
          detail:
            "Anders als Inversionsbänke stützt sich der Oberkörper auf dem Deck ab, sodass belastete Knie und Knöchel frei bleiben.",
        },
        {
          title: "30 cm Verstärktes Schwerlast-Deck",
          detail:
            "Gebaut für breite Schultern und bis zu 150 kg (330 lbs) — ideal für Zuhause oder die Feuerwache.",
        },
      ],
      routineSteps: [
        {
          phase: "1. Entlastung nach Ausrüstung",
          angle: "14° – 16°",
          action: "5 Min. ruhige Rückenlage mit Griff am oberen Schlitten nach Dienst oder Training.",
        },
        {
          phase: "2. Hüftgurt-Spannung lösen",
          angle: "18° – 22°",
          action: "5 Min. sanftes Beingleiten und Beckenkreisen ohne Druckspitzen.",
        },
        {
          phase: "3. Stabile Rumpfkraft",
          angle: "20° – 24°",
          action: "4 Min. kompressionsfreie Core-Übungen für hohe Belastbarkeit.",
        },
      ],
      safetyNote:
        "Nach Wirbelsäulen-OPs oder Versteifungen bitte ärztlich abklären und sanft bei 8°–12° starten.",
      faqs: [
        {
          q: "Warum ziehen Feuerwehrleute und Veteranen 30 cm Breite einer Inversionsbank vor?",
          a: "Keine schmerzenden Sprunggelenke, kein Kopfdruck — das breite Holzdeck stützt den gesamten Rumpf Kopf-oben.",
        },
        {
          q: "Gibt es Mengenpreise für Feuerwachen oder Dienststellen?",
          a: "Ja, 5%–15% Partner-Nachlass direkt über unseren Bereich /clinics/.",
        },
      ],
    },
    uk: {
      shortTitle: "Ветерани та рятувальники",
      title: "Відновлення спини для ветеранів, пожежників і поліції (Посилена до 150 кг)",
      eyebrow: "Ветерани та екстрені служби • Посилена ширина 30 см (330 lbs)",
      summary:
        "Роки носіння бронежилетів (15–30 кг), тактичних поясів, балонів та трясіння у спецтранспорті сильно стискають поперек і зношують коліна з гомілкостопами. Посилений Профілактор шириною 30 см (до 150 кг) м’яко розвантажує хребет головою догори без затискання ніг.",
      recommendedAngle: "14° – 24° посилений",
      dailyDuration: "10–15 хв щодня",
      targetZone: "Поперек L4–S1, грудний відділ і таз",
      mechanisms: [
        {
          title: "Нуль навантаження на коліна та щиколотки",
          detail:
            "На відміну від інверсійних столів, які тягнуть за зношені гомілкостопи, корпус лежить на дошці головою вгору.",
        },
        {
          title: "Посилена широка панель 30 см",
          detail:
            "Спроектована під широкі плечі та навантаження до 150 кг (зріст до 205 см) — для дому або спортзалу підрозділу.",
        },
      ],
      routineSteps: [
        {
          phase: "1. Розвантаження після спорядження",
          angle: "14° – 16°",
          action: "5 хвилин спокійного витяжіння хватом за верхні ручки після зміни чи тренування.",
        },
        {
          phase: "2. Розслаблення таза й стегон",
          angle: "18° – 22°",
          action: "5 хвилин плавного ковзання зігнутими ногами для зняття затиску від тактичного пояса.",
        },
        {
          phase: "3. Зміцнення глибокого кору",
          angle: "20° – 24°",
          action: "4 хвилини вправ без осьового стиснення для стабільності попереку.",
        },
      ],
      safetyNote:
        "Ветеранам із металоконструкціями чи перенесеними операціями на хребті слід погодити заняття з лікарем та починати з 8°–12°.",
      faqs: [
        {
          q: "Чому пожежники й військові обирають широку дошку 30 см замість інверсійного стола?",
          a: "Інверсійний стіл боляче тисне на щиколотки й дає приплив крові до голови, тоді як широке полотно 30 см тримає спину рівно й головою догори.",
        },
        {
          q: "Чи діють партнерські умови для пожежних частин і ветеранських залів?",
          a: "Так, у розділі для клінік і студій доступні групові знижки 5%–15% на кілька станцій.",
        },
      ],
    },
    ru: {
      shortTitle: "Ветераны и экстренные службы",
      title: "Восстановление спины для ветеранов, пожарных и полиции (Усиленная до 150 кг)",
      eyebrow: "Ветераны и силовые структуры • Усиленная ширина 30 см",
      summary:
        "Годы работы в бронежилетах (15–30 кг), с тактическими поясами и тряской в спецтранспорте перегружают поясницу и суставы ног. Усиленная модель шириной 30 см (до 150 кг) мягко разгружает позвоночник головой вверх без болезненной фиксации лодыжек.",
      recommendedAngle: "14° – 24° усиленный",
      dailyDuration: "10–15 мин ежедневно",
      targetZone: "Поясница L4–S1, грудной отдел и таз",
      mechanisms: [
        {
          title: "Без нагрузки на колени и голеностоп",
          detail:
            "В отличие от инверсионных столов, вытягивающих суставы вниз головой, спина надёжно опирается на полотно головой вверх.",
        },
        {
          title: "Широкое усиленное полотно 30 см",
          detail:
            "Рассчитано на широкие плечи и вес до 150 кг (рост до 205 см) — подходит для дома или спортзала части.",
        },
      ],
      routineSteps: [
        {
          phase: "1. Разгрузка после снаряжения",
          angle: "14° – 16°",
          action: "5 минут спокойного вытяжения хватом за верхнюю каретку после смены.",
        },
        {
          phase: "2. Снятие напряжения от ремня и бёдер",
          angle: "18° – 22°",
          action: "5 минут плавного скольжения ногами и мягкой мобилизации таза.",
        },
        {
          phase: "3. Укрепление глубокого кора",
          angle: "20° – 24°",
          action: "4 минуты упражнений без осевого сжатия для надёжной стабилизации спины.",
        },
      ],
      safetyNote:
        "При перенесённых операциях на позвоночнике или имплантах необходима консультация врача и старт с 8°–12°.",
      faqs: [
        {
          q: "Почему пожарные и ветераны выбирают доску 30 см вместо инверсионного стола?",
          a: "Нет боли в лодыжках и коленях, нет давления в голове — широкая доска 30 см мягко поддерживает всю спину головой вверх.",
        },
        {
          q: "Есть ли скидки при заказе нескольких досок для части или ветеранского центра?",
          a: "Да, действуют партнёрские скидки 5%–15% и безналичные счета через раздел для клиник.",
        },
      ],
    },
  },
};
