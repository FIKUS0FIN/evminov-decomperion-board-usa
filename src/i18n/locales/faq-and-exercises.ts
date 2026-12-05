import { Locale } from "@/i18n/types";
import { FaqItem, GLOBAL_FAQS } from "@/data/faq";
import { EXERCISE_PROTOCOLS, ExerciseProtocolItem } from "@/data/heritage";
import { IS_CANADA, IS_EUROPE, IS_UKRAINE } from "@/lib/region-config";

const LOCALIZED_FAQS: Record<Exclude<Locale, "en">, FaqItem[]> = {
  es: [
    {
      question: "¿Cómo se monta la tabla Evminov en paredes estándar de EE. UU. (tablaroca y vigas de 16\")?",
      answer: `Las paredes de Norteamérica tienen vigas de madera cada 16 pulgadas detrás de la tablaroca. Cada tabla incluye soporte de acero (>400 lb) y tornillos: localice una sola viga, fíjelo en ~15 min y pliegue la tabla a 6 cm. Los inquilinos pueden añadir el Soporte Independiente (${IS_CANADA ? "$395 CAD" : "$275"}) sin taladrar.`,
    },
    {
      question: "¿Puedo usar fondos HSA o FSA antes de impuestos en Estados Unidos?",
      answer: "Muchos clientes en EE. UU. obtienen reembolso HSA/FSA con una Carta de Necesidad Médica (LMN) de su médico, quiropráctico o fisioterapeuta. Tras la compra enviamos recibo detallado y hoja guía LMN en su Portal del Paciente.",
    },
    {
      question: "¿Por qué la tabla Evminov es más segura que una mesa de inversión Teeter?",
      answer: "Las mesas de inversión obligan a colgar boca abajo a 60°–90°, disparando la presión ocular y craneal y apretando los tobillos. Evminov usa 8°–35° cabeza arriba sobre pino flexible: cero congestión, cero dolor de tobillos y fortalecimiento activo del core.",
    },
    {
      question: "¿Cuánto tiempo y dinero ahorra frente a visitas recurrentes a clínicas?",
      answer: `2 visitas semanales a $80–$120 suman $3,500–$6,000+ al año más 200+ horas de traslados. Una tabla Evminov desde ${IS_CANADA ? "$620 CAD" : "$455"} (garantía 1 año) se paga en 4–6 sesiones y sirve a toda la familia.`,
    },
    {
      question: "¿Cómo ayuda la tabla Evminov a quienes trabajan sentados 8+ horas al día?",
      answer: "Sentarse ejerce hasta un 40% más carga lumbar que estar de pie. 10 minutos por la tarde a 12°–16° alargan flexores de cadera, descargan discos lumbares y activan estabilizadores profundos.",
    },
    {
      question: "¿Cómo ayuda a enfermeras, docentes y turnos de pie?",
      answer: "Tras 10–12 horas de pie sobre pisos duros, recostarse a 10°–15° con movimientos suaves de tobillo descarga las facetas lumbares y alivia las piernas sin ponerse boca abajo.",
    },
    {
      question: "¿Pueden niños y adolescentes usar la tabla Evminov para su postura?",
      answer: "Sí. Bajo supervisión adulta, niños y adolescentes (4–15 años) pueden practicar 5–8 minutos diarios a 6°–12° con música rítmica. Consulte a un pediatra ante escoliosis estructural.",
    },
    {
      question: "¿Por qué se llama el método «Cepillo de Dientes para la Columna»?",
      answer: `Cepillamos 32 dientes cada día, pero descuidamos 32–34 vértebras. Una tabla desde ${IS_CANADA ? "$620 CAD" : "$455"} usada 20 años por una familia de 3 cuesta unos ${IS_CANADA ? "$10.30 CAD" : "$7.60"} por persona al año.`,
    },
    {
      question: "¿En qué consiste la Prueba en Casa de 60 Días y Garantía de 1 Año?",
      answer: "Pruebe la tabla 60 días desde la entrega. Si no queda satisfecho, escriba a support@evminovusa.com o llame al +1 (747) 306-0140 para reembolso completo del producto. Incluye Garantía Estructural de 1 Año.",
    },
    {
      question: "¿Qué tan rápido es el envío a los 50 estados de EE. UU., Canadá, Europa y 40+ países?",
      answer: "CA Warehouse Express sale de Glendale, CA por UPS/FedEx asegurado: 1–2 días Costa Oeste, 2–3 Centro/Sur, 3–4 Costa Este (4–5 AK/HI). Envío Directo de Taller llega en 10–16 días hábiles a 40+ países.",
    },
    {
      question: "¿Qué modelo elegir si mido más de 1,93 m (6'4\") o peso más de 95 kg (210 lb)?",
      answer: `Elija la Tabla Ancha Reforzada 30 cm (${IS_CANADA ? "$705–$735 CAD directo / $830–$835 CAD Express" : "$495–$510 directo / $595–$630 Express"}), más ancha y reforzada para usuarios de más de 100 kg (hasta 150 kg / 330 lb) y 2,06 m (6'9").`,
    },
    {
      question: "¿Cuál es la diferencia entre los acabados Pino Claro y Pino Nogal Oscuro?",
      answer: `Todas las tablas están fabricadas en pino resonante de los Cárpatos y se ofrecen en acabado Claro (Pino Natural) u Oscuro (Pino Nogal) al mismo precio por tamaño y ancho (${IS_CANADA ? "$620–$735 CAD Directo / $770–$835 CAD Express" : "$455–$510 Directo / $565–$630 Express"}). Ambos acabados ofrecen idéntica flexibilidad biomecánica.`,
    },
    {
      question: "¿Viene incluido el Lazo de Glisson patentado para el cuello?",
      answer: "¡Sí! El Lazo Cervical de Glisson acolchado viene GRATIS con todos los modelos para tracción cervical suave de 8°–12°.",
    },
    {
      question: "¿Puedo pagar en 4 cuotas o reservar mi tabla hoy?",
      answer: "Sí. Mientras finaliza la activación de Stripe/Klarna para nuestra LLC en EE. UU., puede reservar hoy con $0 inicial y recibir su enlace seguro e invoice en 1 día hábil.",
    },
    {
      question: "¿Existen contraindicaciones o precauciones de seguridad?",
      answer: "Sí. Son equipos de bienestar general (HTS 9506.91.0030). No use tracción con fracturas espinales agudas, fiebre/infección, tumores espinales, crisis cardiovascular, cirugía reciente sin alta o síndrome de cauda equina. Consulte a su médico.",
    },
  ],
  fr: [
    {
      question: "Comment fixer la planche Evminov sur les murs US (placo & montants bois 16\") ?",
      answer: `Chaque planche inclut un support acier (>180 kg) et tire-fonds pour un seul montant bois 16" (montage ~15 min, pliage plat 6 cm). Les locataires peuvent choisir le Support Autoportant (${IS_CANADA ? "395 $ CAD" : "275 $"}) sans perçage.`,
    },
    {
      question: "Puis-je utiliser mes fonds HSA ou FSA aux États-Unis ?",
      answer: "Oui, de nombreux clients se font rembourser grâce à une Lettre de Nécessité Médicale (LMN) et la facture détaillée fournie dès la commande.",
    },
    {
      question: "Pourquoi la planche Evminov est-elle plus sûre qu'une table d'inversion Teeter ?",
      answer: "L'inversion à 60°–90° augmente la pression oculaire et crânienne et serre les chevilles. Evminov opère tête haute à 8°–35° sur pin souple, avec renforcement actif du tronc.",
    },
    {
      question: "Combien économise-t-on par rapport aux séances répétées en clinique ?",
      answer: `2 séances/semaine à 80–120 $ coûtent 3 500–6 000 $/an. Une planche dès ${IS_CANADA ? "620 $ CAD" : "455 $"} (garantie 1 an) est amortie en 4 à 6 séances pour toute la famille.`,
    },
    {
      question: "Comment aide-t-elle les télétravailleurs assis 8h+ par jour ?",
      answer: "10 minutes le soir à 12°–16° relâchent les fléchisseurs de hanche, déchargent L4–S1 et activent les stabilisateurs profonds.",
    },
    {
      question: "Comment aide-t-elle les soignants et professions debout ?",
      answer: "Après 10–12 h debout, s'allonger à 10°–15° supprime la compression verticale sans jamais se renverser tête en bas.",
    },
    {
      question: "Les enfants et ados peuvent-ils l'utiliser pour leur posture ?",
      answer: "Oui, sous surveillance adulte de 4 à 15 ans : 5–8 min par jour à 6°–12° en musique. Consultez un pédiatre en cas de scoliose structurale.",
    },
    {
      question: "Pourquoi parle-t-on de « Brosse à Dents de la Colonne » ?",
      answer: `Nous brossons 32 dents par jour mais négligeons 32–34 vertèbres. Sur 20 ans pour une famille de 3, la planche dès ${IS_CANADA ? "620 $ CAD" : "455 $"} revient à ~${IS_CANADA ? "10,30 $ CAD" : "7,60 $"}/personne/an.`,
    },
    {
      question: "Comment fonctionnent l'Essai 60 Jours et la Garantie 1 An ?",
      answer: "Testez 60 jours chez vous ; contactez support@evminovusa.com ou +1 (747) 306-0140 pour retour et remboursement. Cadre garanti 1 an.",
    },
    {
      question: "Quels sont les délais de livraison aux USA, Canada, Europe et 40+ pays ?",
      answer: "CA Express depuis Glendale, CA : 1–4 jours ouvrés aux 50 États US. Livraison Directe Atelier : 10–16 jours ouvrés vers USA, Canada, UE, UK et Ukraine.",
    },
    {
      question: "Quel modèle choisir au-dessus d'1,93 m ou 95 kg ?",
      answer: `Optez pour la Planche Large Renforcée 30 cm (${IS_CANADA ? "705 $–735 $ CAD direct / 830 $–835 $ CAD Express" : "495 $–510 $ direct / 595 $–630 $ Express"}), plus large et certifiée pour les gabarits de plus de 100 kg (jusqu'à 150 kg et 2,06 m).`,
    },
    {
      question: "Quelle différence entre les finitions Pin Clair et Pin Noyer Foncé ?",
      answer: `Toutes nos planches sont fabriquées en pin résonant des Carpates et proposées en finition Claire (Pin Naturel) ou Foncée (Pin Noyer Foncé) au même tarif (${IS_CANADA ? "620 $–735 $ CAD Direct / 770 $–835 $ CAD Express" : "455 $–510 $ Direct / 565 $–630 $ Express"}). Les deux teintes offrent exactement la même flexibilité biomécanique multicouche.`,
    },
    {
      question: "La boucle de Glisson cervicale est-elle incluse ?",
      answer: "Oui, offerte gratuitement avec chaque planche Evminov pour la traction douce 8°–12°.",
    },
    {
      question: "Puis-je payer en 4 fois ou réserver aujourd'hui ?",
      answer: "Oui, réservez aujourd'hui à 0 $ d'acompte pendant la finalisation de Stripe/Klarna et recevez votre lien sécurisé sous 1 jour ouvré.",
    },
    {
      question: "Quelles sont les contre-indications de sécurité ?",
      answer: "Équipement de bien-être général (HTS 9506.91.0030). Ne pas utiliser en cas de fracture vertébrale récente, fièvre, tumeur, crise cardiaque, chirurgie récente non validée ou syndrome de la queue de cheval.",
    },
  ],
  uk: [
    {
      question: "Як кріпиться дошка Євмінова до стандартних стін у США (гіпсокартон і стійки 16\")?",
      answer: `У стінах США й Канади дерев'яні стійки розташовані кожні 16 дюймів. Кожна дошка має сталевий кронштейн (400+ lb) та гвинти: знайдіть одну стійку, закріпіть за ~15 хв і складайте дошку впритул до стіни (6 см). Для орендарів є Підлогова Стійка (${IS_CANADA ? "$395 CAD" : "$275"}) без свердління.`,
    },
    {
      question: "Чи можна оплатити коштами HSA або FSA у США?",
      answer: "Так, багато клієнтів у США отримують компенсацію HSA/FSA (~30% економії) за листом LMN від лікаря, хіропрактика чи фізіотерапевта. Одразу після замовлення ми надсилаємо деталізований чек і шаблон LMN у Кабінеті Пацієнта.",
    },
    {
      question: "Чому дошка Євмінова безпечніша за інверсійний стіл Teeter?",
      answer: "Інверсійні столи змушують висіти догори ногами під 60°–90°, що підвищує очний і черепний тиск та здавлює щиколотки. Дошка Євмінова працює головою вгору під 8°–35° на пружній сосні — нуль припливу крові, нуль болю в щиколотках плюс активний кор.",
    },
    {
      question: "Скільки часу й грошей економить домашня декомпресія порівняно з клініками?",
      answer: `2 візити на тиждень по $80–$120 — це $3,500–$6,000+ на рік і 200+ годин у дорозі. Разова покупка дошки від ${IS_CANADA ? "$620 CAD" : "$455"} (гарантія 1 рік) окупається за 4–6 сеансів і служить всій родині.`,
    },
    {
      question: "Як дошка допомагає офісним та віддаленим працівникам (8+ годин сидіння)?",
      answer: "Сидіння створює на 40% більший тиск на диски, ніж стояння. 10 хвилин увечері під 12°–16° розслаблюють згиначі стегна, розвантажують поперек і вмикають глибокі стабілізатори.",
    },
    {
      question: "Як похиле розвантаження допомагає медикам, учителям та при роботі на ногах?",
      answer: "Після 10–12 годин на ногах спокійне лежання на спині під 10°–15° з плавними рухами стопами швидко знімає вертикальне стиснення попереку та втому ніг без перевертання.",
    },
    {
      question: "Чи можуть діти та підлітки займатися на дошці для формування постави?",
      answer: "Так! Під наглядом дорослих діти 4–15 років виконують 5–8-хвилинні симетричні комплекси під музику на куті 6°–12°. При структурному сколіозі консультуйтеся з дитячим ортопедом.",
    },
    {
      question: "Чому методику називають «Зубною щіткою для хребта»?",
      answer: `Ми чистимо 32 зуби щодня, але ігноруємо 32–34 хребці. Дошка від ${IS_CANADA ? "$620 CAD" : "$455"} на 20 років для родини з 3 осіб коштує ~${IS_CANADA ? "$10.30 CAD" : "$7.60"} на людину на рік.`,
    },
    {
      question: "Як працюють 60-Денний Тест-Період та 1-Річна Гарантія?",
      answer: "Тестуйте дошку вдома 60 днів. Якщо не підійде — зверніться до нашої команди в Глендейлі (support@evminovusa.com або +1 747-306-0140) для повного повернення коштів. На раму діє 1-річна гарантія.",
    },
    {
      question: "Як швидко доставляєте по 50 штатах США, в Канаду, Європу та 40+ країн?",
      answer: "CA Express зі складу в Глендейлі (UPS/FedEx): 1–2 роб. дні Західне узбережжя, 2–3 Центр/Південь, 3–4 Східне узбережжя (4–5 AK/HI). Пряма доставка з майстерні: 10–16 роб. днів у 40+ країн.",
    },
    {
      question: "Яку модель обрати при зрості понад 193 см (6'4\") або вазі понад 95 кг (210 lb)?",
      answer: `Обирайте Широку Посилену Дошку 30 см (${IS_CANADA ? "$705–$735 CAD напряму / $830–$835 CAD Express" : "$495–$510 напряму / $595–$630 Express"}) — розрахована на вагу понад 100 кг (до 150 кг / 330 lb) та зріст до 206 см (6'9").`,
    },
    {
      question: "У чому різниця між Світлим і Темним покриттям (Карпатська Сосна)?",
      answer: `Усі Профілактори Євмінова виготовляються з резонансної карпатської сосни та доступні у Світлому (натуральна сосна) або Темному (темний горіх) кольорі за однаковою ціною для обраної моделі й ширини (${IS_CANADA ? "$620–$735 CAD напряму / $770–$835 CAD Express" : "$455–$510 напряму / $565–$630 Express"}). Обидва варіанти мають однакову багатошарову біомеханічну амортизацію.`,
    },
    {
      question: "Чи входить Петля Гліссона для шиї в комплект?",
      answer: "Так! М'яка бавовняна Петля Гліссона входить БЕЗКОШТОВНО в комплект кожної дошки Євмінова.",
    },
    {
      question: "Чи можна оплатити 4 частинами або забронювати дошку сьогодні?",
      answer: "Так. Поки завершується активація Stripe/Klarna для нашої LLC у США, ви можете забронювати дошку з $0 передоплатою й отримати безпечне посилання та інвойс протягом 1 робочого дня.",
    },
    {
      question: "Які існують протипоказання та правила безпеки?",
      answer: "Дошки Євмінова є обладнанням для загального оздоровлення (HTS 9506.91.0030). Не використовуйте при гострих переломах хребта, температурі/інфекціях, пухлинах, тяжких серцевих кризах, після недавніх операцій без дозволу хірурга або при синдромі кінського хвоста.",
    },
  ],
  ru: [
    {
      question: "Как крепится доска Евминова к стандартным стенам в США (гипсокартон и стойки 16\")?",
      answer: `В стенах США и Канады деревянные стойки идут каждые 16 дюймов. Каждая доска включает стальной кронштейн (400+ lb) и винты: найдите одну стойку, закрепите за ~15 мин и складывайте доску к стене (6 см). Для арендаторов есть Напольная Стойка (${IS_CANADA ? "$395 CAD" : "$275"}) без сверления.`,
    },
    {
      question: "Можно ли оплатить средствами HSA или FSA в США?",
      answer: "Да, многие клиенты в США получают возмещение HSA/FSA (~30% экономии) по письму LMN от врача или физиотерапевта. Сразу после заказа мы отправляем детализированный чек и шаблон LMN в Кабинете Пациента.",
    },
    {
      question: "Почему доска Евминова безопаснее инверсионного стола Teeter?",
      answer: "Инверсионные столы заставляют висеть вниз головой под 60°–90°, повышая глазное и черепное давление и сдавливая лодыжки. Доска Евминова работает головой вверх под 8°–35° на упругой сосне — без прилива крови и боли в лодыжках, плюс активный кор.",
    },
    {
      question: "Сколько времени и денег экономит домашняя декомпрессия по сравнению с клиниками?",
      answer: `2 визита в неделю по $80–$120 — это $3,500–$6,000+ в год и 200+ часов в дороге. Разовая покупка доски от ${IS_CANADA ? "$620 CAD" : "$455"} (гарантия 1 год) окупается за 4–6 сеансов для всей семьи.`,
    },
    {
      question: "Как доска помогает офисным и удалённым сотрудникам (8+ часов сидения)?",
      answer: "Сидение создаёт на 40% большее давление на диски, чем стояние. 10 минут вечером под 12°–16° расслабляют сгибатели бедра, разгружают поясницу и включают глубокие стабилизаторы.",
    },
    {
      question: "Как наклонная разгрузка помогает медикам, учителям и при работе на ногах?",
      answer: "После 10–12 часов на ногах спокойное лежание на спине под 10°–15° с плавными движениями стопами быстро снимает вертикальную компрессию поясницы без переворачивания.",
    },
    {
      question: "Могут ли дети и подростки заниматься на доске для осанки?",
      answer: "Да! Под присмотром взрослых дети 4–15 лет выполняют 5–8-минутные симметричные комплексы под музыку на угле 6°–12°. При структурном сколиозе консультируйтесь с детским ортопедом.",
    },
    {
      question: "Почему методику называют «Зубной щёткой для позвоночника»?",
      answer: `Мы чистим 32 зуба каждый день, но забываем о 32–34 позвонках. Доска от ${IS_CANADA ? "$620 CAD" : "$455"} на 20 лет для семьи из 3 человек стоит ~${IS_CANADA ? "$10.30 CAD" : "$7.60"} на человека в год.`,
    },
    {
      question: "Как работают 60-Дневный Тест-Период и 1-Летняя Гарантия?",
      answer: "Тестируйте доску дома 60 дней. Если не подойдёт — свяжитесь с командой в Глендейле (support@evminovusa.com или +1 747-306-0140) для полного возврата. На раму действует 1-летняя гарантия.",
    },
    {
      question: "Как быстро доставляете по 50 штатам США, в Канаду, Европу и 40+ стран?",
      answer: "CA Express со склада в Глендейле (UPS/FedEx): 1–2 раб. дня Западное побережье, 2–3 Центр/Юг, 3–4 Восточное побережье (4–5 AK/HI). Прямая доставка из мастерской: 10–16 раб. дней в 40+ стран.",
    },
    {
      question: "Какую модель выбрать при росте выше 193 см (6'4\") или весе свыше 95 кг (210 lb)?",
      answer: `Выбирайте Широкую Усиленную Доску 30 см (${IS_CANADA ? "$705–$735 CAD напрямую / $830–$835 CAD Express" : "$495–$510 напрямую / $595–$630 Express"}) — рассчитана на вес более 100 кг (до 150 кг / 330 lb) и рост до 206 см (6'9").`,
    },
    {
      question: "В чём разница между Светлым и Тёмным цветом (Карпатская Сосна)?",
      answer: `Все Профилакторы Евминова изготавливаются из резонансной карпатской сосны и доступны в Светлом (натуральная сосна) или Тёмном (тёмный орех) цвете по единой цене для выбранного размера и ширины (${IS_CANADA ? "$620–$735 CAD напрямую / $770–$835 CAD Express" : "$455–$510 напрямую / $565–$630 Express"}). Оба варианта имеют одинаковую многослойную биомеханическую амортизацию.`,
    },
    {
      question: "Входит ли Петля Глиссона для шеи в комплект?",
      answer: "Да! Мягкая хлопковая Петля Глиссона входит БЕСПЛАТНО в комплект каждой доски Евминова.",
    },
    {
      question: "Можно ли оплатить 4 частями или забронировать доску сегодня?",
      answer: "Да. Пока завершается активация Stripe/Klarna для нашей LLC в США, вы можете забронировать доску с $0 предоплатой и получить безопасную ссылку и инвойс в течение 1 рабочего дня.",
    },
    {
      question: "Какие есть противопоказания и правила безопасности?",
      answer: "Доски Евминова относятся к оздоровительному оборудованию (HTS 9506.91.0030). Не используйте при острых переломах позвоночника, температуре/инфекциях, опухолях, тяжёлых сердечных кризах, после недавних операций без разрешения хирурга или при синдроме конского хвоста.",
    },
  ],
  de: [
    {
      question: "Wie wird das Evminov Board an US-Standardwänden (Trockenbau & 16\"-Holzständer) montiert?",
      answer: `Nordamerikanische Wände haben alle 16 Zoll Holzständer hinter dem Trockenbau. Jedes Board enthält eine Stahlhalterung (>180 kg / 400+ lb) und Schrauben: einen Ständer orten, in ca. 15 Min. montieren und das Board auf 6 cm (2,4") flach an die Wand klappen. Mieter können den Freistehenden Ständer (${IS_CANADA ? "$395 CAD" : "$275"}) ohne Bohren nutzen.`,
    },
    {
      question: "Kann ich in den USA steuerbegünstigte HSA- oder FSA-Mittel nutzen?",
      answer: "Viele US-Kunden sparen ca. 25–35 % über HSA/FSA-Erstattung mit einem Letter of Medical Necessity (LMN) von Arzt, Chiropraktiker oder Physiotherapeut und Zustimmung ihres Plans. Nach der Bestellung erhalten Sie eine detaillierte Rechnung sowie den LMN-Leitfaden im Patientenportal.",
    },
    {
      question: "Warum ist das Evminov Board sicherer als eine Teeter-Inversionsbank?",
      answer: "Inversionsbänke zwingen zum Kopfüber-Hängen bei 60°–90°, was Augen- und Kopfdruck erhöht und die Knöchel belastet. Das Evminov Board arbeitet mit Kopf oben bei 8°–35° auf federndem Kiefernholz – null Blutandrang im Kopf, kein Knöcheldruck plus aktives Rumpftraining.",
    },
    {
      question: "Wie viel Zeit und Geld spart man gegenüber laufenden Praxisbesuchen?",
      answer: `Zwei Termine pro Woche à $80–$120 summieren sich auf $3,500–$6,000+ pro Jahr plus über 200 Stunden Fahrtzeit. Ein einmaliges Evminov Board ab ${IS_CANADA ? "$620 CAD" : "$455"} (1 Jahr Garantie) amortisiert sich nach 4–6 Sitzungen für die ganze Familie.`,
    },
    {
      question: "Wie hilft das Evminov Board bei 8+ Stunden täglicher Schreibtischarbeit?",
      answer: "Sitzen erzeugt bis zu 40 % mehr Druck auf die Lendenbandscheiben als Stehen. 10 Minuten am Abend bei 12°–16° dehnen verkürzte Hüftbeuger, entlasten L4–S1 und aktivieren tiefe Stabilisatoren.",
    },
    {
      question: "Wie hilft es Pflegekräften, Lehrkräften und Berufen im Stehen?",
      answer: "Nach 10–12 Stunden auf harten Böden entlastet ruhiges Liegen bei 10°–15° mit sanften Fußgelenksbewegungen die unteren Lendengelenke und müde Beine – ganz ohne Kopfüber-Hängen.",
    },
    {
      question: "Können Kinder und Jugendliche das Evminov Board für ihre Haltung nutzen?",
      answer: "Ja. Unter Aufsicht Erwachsener können Kinder und Jugendliche (4–15 Jahre) 5–8 Minuten täglich bei 6°–12° zu Musik trainieren. Bei struktureller Skoliose vorab einen Kinderorthopäden konsultieren.",
    },
    {
      question: "Warum wird die Methode „Zahnbürste für die Wirbelsäule“ genannt?",
      answer: `Wir pflegen täglich 32 Zähne, vernachlässigen aber 32–34 Wirbel. Ein Board ab ${IS_CANADA ? "$620 CAD" : "$455"}, das eine 3-köpfige Familie 20 Jahre lang nutzt, kostet nur ca. ${IS_CANADA ? "$10.30 CAD" : "$7.60"} pro Person und Jahr.`,
    },
    {
      question: "Wie funktionieren der 60-Tage-Heimtest und die 1-Jahres-Garantie?",
      answer: "Testen Sie das Board 60 Tage ab Lieferung zu Hause. Wenn es nicht passt, kontaktieren Sie unser Team in Glendale unter support@evminovusa.com oder +1 (747) 306-0140 für eine volle Produkterstattung. Inklusive 1 Jahr struktureller Rahmengarantie.",
    },
    {
      question: "Wie schnell ist der Versand in alle 50 US-Staaten, nach Kanada, Europa & in 40+ Länder?",
      answer: "CA Warehouse Express startet ab Glendale, CA per versichertem UPS/FedEx: 1–2 Werktage Westküste, 2–3 Mitte/Süden, 3–4 Ostküste (4–5 AK/HI). Direktversand ab Werkstatt: 10–16 Werktage in 40+ Länder.",
    },
    {
      question: "Welches Modell passt bei über 193 cm (6'4\") Größe oder über 95 kg (210 lbs) Gewicht?",
      answer: `Wählen Sie das Breite Verstärkte 30-cm-Board (${IS_CANADA ? "$705–$735 CAD Direkt / $830–$835 CAD Express" : "$495–$510 Direkt / $595–$630 Express"}) – verstärkt für über 100 kg (bis 150 kg / 330 lbs) und 206 cm (6'9").`,
    },
    {
      question: "Worin unterscheiden sich Helle Naturkiefer und Dunkler Nussbaum?",
      answer: `Alle Evminov Boards bestehen aus resonanter Karpatenkiefer und sind wahlweise in Hell (Naturkiefer) oder Dunkel (Nussbaum-Ton) zum gleichen Preis je Größe und Breite erhältlich (${IS_CANADA ? "$620–$735 CAD Direkt / $770–$835 CAD Express" : "$455–$510 Direkt / $565–$630 Express"}). Beide Ausführungen bieten identische mehrschichtige Resonanz-Federung.`,
    },
    {
      question: "Ist die patentierte Glisson-Schlaufe für den Nacken enthalten?",
      answer: "Ja! Die weich gepolsterte Glisson-Schlaufe aus Baumwolle ist bei jedem Evminov Board KOSTENLOS für sanfte Nackentraktion bei 8°–12° enthalten.",
    },
    {
      question: "Kann ich in 4 Raten zahlen oder mein Board heute reservieren?",
      answer: "Ja. Während die Stripe/Klarna-Freischaltung für unsere US-LLC abgeschlossen wird, reservieren Sie heute ohne Vorauszahlung ($0) und erhalten Ihren sicheren Zahlungslink samt Rechnung innerhalb von 1 Werktag.",
    },
    {
      question: "Gibt es Kontraindikationen oder Sicherheitshinweise?",
      answer: "Ja. Evminov Boards sind Allgemeine Wellness- & Wirbelsäulen-Konditionierungsgeräte (HTS 9506.91.0030). Nicht verwenden bei akuten Wirbelfrakturen, Fieber/Infektionen, Wirbelsäulentumoren, schweren Herzkrisen, frischen Operationen ohne Freigabe oder Cauda-equina-Syndrom. Im Zweifel Arzt fragen.",
    },
  ],
  pl: [
    {
      question: "Jak montuje się Deskę Jewminowa na standardowych ścianach (płyta g-k i belki 16\" lub ściany murowane)?",
      answer: `W domach w USA i Kanadzie drewniane słupki są co 16 cali — w zestawie jest stalowy uchwyt (>400 lb / 180 kg) i wkręty, a w Europie także kołki do cegły i betonu (montaż ~15 min, złożenie na płasko do 6 cm). Najemcy mogą dodać Stojak Wolnostojący (${IS_CANADA ? "$395 CAD" : "$275"}) bez wiercenia.`,
    },
    {
      question: "Czy w USA można skorzystać z funduszy HSA lub FSA przed opodatkowaniem?",
      answer: "Wielu klientów w USA uzyskuje zwrot z HSA/FSA (~25%–35% oszczędności) na podstawie zaświadczenia Letter of Medical Necessity (LMN) od lekarza, chiropraktyka lub fizjoterapeuty. Po zamówieniu udostępniamy szczegółową fakturę i wzór LMN w Portalu Pacjenta.",
    },
    {
      question: "Dlaczego Profilaktor Jewminowa jest bezpieczniejszy niż ławka inwersyjna Teeter?",
      answer: "Ławki inwersyjne wymuszają wiszenie głową w dół pod kątem 60°–90°, co gwałtownie podnosi ciśnienie w głowie i oczach oraz uciska kostki. Deska Jewminowa umożliwia odciążenie kręgosłupa pod kątem 8°–35° z głową w górze na sprężystej sośnie karpackiej — zero napływu krwi i jednoczesne wzmocnienie mięśni głębokich.",
    },
    {
      question: "Ile czasu i pieniędzy oszczędza domowa dekompresja względem wizyt w gabinetach?",
      answer: `Dwie wizyty tygodniowo po $80–$120 to $3,500–$6,000+ rocznie i ponad 200 godzin dojazdów. Jednorazowy zakup Deski Jewminowa od ${IS_CANADA ? "$620 CAD" : "$455"} (z roczną gwarancją) zwraca się po 4–6 sesjach i służy całej rodzinie.`,
    },
    {
      question: "Jak Deska Jewminowa pomaga osobom pracującym przy biurku ponad 8 godzin dziennie?",
      answer: "Siedzenie generuje do 40% większy nacisk na krążki lędźwiowe niż stanie. 10 minut wieczorem pod kątem 12°–16° rozluźnia zginacze bioder, odciąża odcinek L4–S1 i aktywuje głębokie stabilizatory.",
    },
    {
      question: "Jak pomaga pielęgniarkom, nauczycielom i osobom pracującym na stojąco?",
      answer: "Po 10–12 godzinach na twardym podłożu spokojne leżenie pod kątem 10°–15° z delikatnymi ruchami stóp zdejmuje osiowy ucisk z lędźwi i przynosi ulgę nogom bez odwracania się głową w dół.",
    },
    {
      question: "Czy dzieci i nastolatki mogą ćwiczyć na Desce Jewminowa dla lepszej postawy?",
      answer: "Tak. Pod opieką dorosłych dzieci i młodzież (4–15 lat) mogą ćwiczyć 5–8 minut dziennie pod łagodnym kątem 6°–12° przy rytmicznej muzyce. Przy skoliozie strukturalnej należy skonsultować się z ortopedą dziecięcym.",
    },
    {
      question: "Dlaczego metodę określa się jako «Szczoteczka do zębów dla kręgosłupa»?",
      answer: `Codziennie myjemy 32 zęby, ale pomijamy 32–34 kręgi. Deska od ${IS_CANADA ? "$620 CAD" : "$455"} używana przez 20 lat przez 3-osobową rodzinę kosztuje zaledwie ok. ${IS_CANADA ? "$10.30 CAD" : "$7.60"} na osobę rocznie.`,
    },
    {
      question: "Jak działa 60-dniowy test domowy i 1-roczna gwarancja?",
      answer: "Testujesz deskę w domu przez 60 dni od dostawy. Jeśli nie spełni oczekiwań, napisz na support@evminovusa.com lub zadzwoń pod +1 (747) 306-0140, aby uzyskać pełny zwrot za produkt. Rama objęta jest roczną gwarancją.",
    },
    {
      question: "Jak szybka jest wysyłka do UE (w tym Polski), wszystkich 50 stanów USA, Kanady i ponad 40 krajów?",
      answer: "Wysyłka bezpośrednia do UE (EU Direct) trwa 1–2 tygodnie bez dodatkowych opłat ($0 dopłaty) w ramach bezcłowego pochodzenia UE–Ukraina (HS 9506.91). Ekspres z Glendale, CA dociera w 1–4 dni robocze w USA, a kurier lotniczy na cały świat to opcja +$65 USD / +$90 CAD.",
    },
    {
      question: "Który model wybrać przy wzroście ponad 193 cm lub wadze ponad 95 kg?",
      answer: `Wybierz Wzmocnioną Szeroką Deskę 30 cm (${IS_CANADA ? "$705–$735 CAD bezpośrednio / $830–$835 CAD Ekspres" : "$495–$510 bezpośrednio / $595–$630 Ekspres"}), przystosowaną dla osób powyżej 100 kg (do 150 kg / 330 lb) i 206 cm wzrostu.`,
    },
    {
      question: "Czym różnią się warianty Jasna Sosna i Ciemny Orzech?",
      answer: `Wszystkie Deski Jewminowa powstają z rezonującej sosny karpackiej w wykończeniu Jasnym (naturalna sosna) lub Ciemnym (ciemny orzech) w tej samej cenie dla danego rozmiaru i szerokości (${IS_CANADA ? "$620–$735 CAD bezpośrednio / $770–$835 CAD Ekspres" : "$455–$510 bezpośrednio / $565–$630 Ekspres"}). Oba warianty zapewniają identyczną wielowarstwową sprężystość.`,
    },
    {
      question: "Czy opatentowana pętla Glissona do szyi jest w zestawie?",
      answer: "Tak! Miękka, wyściełana bawełną pętla Glissona jest dołączona GRATIS do każdej Deski Jewminowa do łagodnego odciążania szyi pod kątem 8°–12°.",
    },
    {
      question: "Czy mogę zapłacić w 4 ratach lub zarezerwować deskę dzisiaj?",
      answer: "Tak. Na etapie finalizacji bezpośredniej bramki płatniczej dla naszej spółki LLC w USA możesz zarezerwować deskę dziś bez przedpłaty ($0) i otrzymać bezpieczny link do płatności oraz fakturę w ciągu 1 dnia roboczego.",
    },
    {
      question: "Jakie są przeciwwskazania i środki ostrożności?",
      answer: "Sprzęt należy do kategorii General Wellness & Spine Conditioning Equipment (HTS 9506.91.0030). Nie stosować przy świeżych złamaniach kręgosłupa, gorączce/infekcji, nowotworach kręgosłupa, ciężkich kryzysach sercowo-naczyniowych, świeżych operacjach bez zgody lekarza ani zespole ogona końskiego.",
    },
  ],
  nl: [
    {
      question: "Hoe wordt het Evminov-bord gemonteerd op Amerikaanse wanden (16\"-balken) of Europese muren?",
      answer: `Elke set bevat een stalen muurbeugel (>180 kg / 400+ lb) met houtdraadbouten voor 16"-stijlen én pluggen voor steen/beton (~15 min montage; klapt plat tot 6 cm tegen de muur). Huurders kunnen de Vrijstaande Ladderstandaard (${IS_CANADA ? "$395 CAD" : "$275"}) toevoegen zonder te boren.`,
    },
    {
      question: "Kan ik in de VS belastingvoordeel via HSA of FSA gebruiken?",
      answer: "Veel Amerikaanse klanten ontvangen HSA/FSA-vergoeding (~25%–35% belastingvoordeel) met een Letter of Medical Necessity (LMN) van hun arts, fysiotherapeut of chiropractor. Direct na bestelling ontvangt u een gespecificeerde factuur en LMN-gids in uw Patiëntenportaal.",
    },
    {
      question: "Waarom is het Evminov-bord veiliger dan een Teeter-inversietafel?",
      answer: "Inversietafels dwingen u ondersteboven op 60°–90°, wat hoofd- en oogdruk verhoogt en enkels belast. Het Evminov-bord biedt hellende wervelkolomdecompressie onder 8°–35° met het hoofd omhoog op veerkrachtig Karpatisch grenen — zonder bloedstuwing en mét actieve core-training.",
    },
    {
      question: "Hoeveel tijd en kosten bespaart thuisdecompressie ten opzichte van klinieken?",
      answer: `Twee kliniekbezoeken per week à $80–$120 kosten $3,500–$6,000+ per jaar plus ruim 200 uur reistijd. Een eenmalig Evminov-bord vanaf ${IS_CANADA ? "$620 CAD" : "$455"} (1 jaar garantie) verdient zich in 4–6 sessies terug voor het hele gezin.`,
    },
    {
      question: "Hoe helpt het Evminov-bord bij meer dan 8 uur per dag zittend werk?",
      answer: "Zitten geeft tot 40% meer druk op de lendenwervels dan staan. 10 minuten 's avonds op 12°–16° verlengt verkorte heupbuigers, ontlast L4–S1 en activeert diepe stabilisatoren.",
    },
    {
      question: "Hoe helpt het verpleegkundigen, docenten en staande beroepen?",
      answer: "Na 10–12 uur staan op harde vloeren ontlast rustig liggen op 10°–15° met zachte enkelbewegingen de onderrug en vermoeide benen — zonder ooit ondersteboven te hangen.",
    },
    {
      question: "Mogen kinderen en tieners het Evminov-bord gebruiken voor hun houding?",
      answer: "Ja. Onder toezicht van een volwassene kunnen kinderen en tieners (4–15 jaar) dagelijks 5–8 minuten op een milde hoek van 6°–12° oefenen op ritmische muziek. Raadpleeg bij structurele scoliose een kinderorthopeed.",
    },
    {
      question: "Waarom heet de methode de «Tandenborstel voor de Wervelkolom»?",
      answer: `We poetsen elke dag 32 tanden, maar vergeten 32–34 wervels. Een bord vanaf ${IS_CANADA ? "$620 CAD" : "$455"} dat 20 jaar meegaat voor een gezin van 3 kost ongeveer ${IS_CANADA ? "$10.30 CAD" : "$7.60"} per persoon per jaar.`,
    },
    {
      question: "Hoe werken de 60 dagen thuisproef en 1 jaar garantie?",
      answer: "Probeer het bord 60 dagen thuis vanaf levering. Niet tevreden? Neem contact op via support@evminovusa.com of +1 (747) 306-0140 voor volledige productrestitutie. Inclusief 1 jaar constructiegarantie.",
    },
    {
      question: "Hoe snel is de levering in de EU (Nederland & België), alle 50 Amerikaanse staten, Canada en 40+ landen?",
      answer: "EU Direct levert binnen 1–2 weken zonder extra kosten ($0 toeslag) dankzij invoerrechtvrije EU-Oekraïne-oorsprong (HS 9506.91). CA Express levert in 1–4 werkdagen in de VS, en wereldwijde luchtkoerier is beschikbaar (+$65 USD / +$90 CAD).",
    },
    {
      question: "Welk model kies ik boven 1,93 m lengte of boven 95 kg?",
      answer: `Kies het Versterkte Brede Bord van 30 cm (${IS_CANADA ? "$705–$735 CAD direct / $830–$835 CAD Express" : "$495–$510 direct / $595–$630 Express"}), extra breed en geschikt boven 100 kg (tot 150 kg / 330 lb) en tot 2,06 m.`,
    },
    {
      question: "Wat is het verschil tussen Licht Natuurlijk Grenen en Donker Walnoot?",
      answer: `Alle Evminov-borden worden vervaardigd uit veerkrachtig Karpatisch grenen in Licht (natuurlijk grenen) of Donker (donker noten) tegen dezelfde prijs per formaat en breedte (${IS_CANADA ? "$620–$735 CAD Direct / $770–$835 CAD Express" : "$455–$510 Direct / $565–$630 Express"}). Beide uitvoeringen bieden identieke meerlaagse biomechanische veerkracht.`,
    },
    {
      question: "Wordt de gepatenteerde Glisson-neklus meegeleverd?",
      answer: "Ja! De zacht gevoerde katoenen Glisson-neklus wordt GRATIS meegeleverd bij elk Evminov-bord voor milde nekontlasting op 8°–12°.",
    },
    {
      question: "Kan ik in 4 termijnen betalen of vandaag reserveren?",
      answer: "Ja. Terwijl de directe kaartbetaling voor onze Amerikaanse LLC wordt afgerond, kunt u vandaag zonder aanbetaling ($0) reserveren en ontvangt u binnen 1 werkdag uw beveiligde betaallink en factuur.",
    },
    {
      question: "Zijn er contra-indicaties of veiligheidsregels?",
      answer: "Dit is General Wellness & Spine Conditioning Equipment (HTS 9506.91.0030). Niet gebruiken bij acute wervelfracturen, koorts/infecties, werveltumoren, ernstige cardiovasculaire crises, recente operaties zonder toestemming van uw arts of cauda-equinasyndroom.",
    },
  ],
};

const CA_FAQ_OVERRIDES: Record<Locale, Record<number, FaqItem>> = {
  en: {
    0: {
      question: "How is the Evminov board mounted in Canadian homes & condos (16\" framing, steel studs, or concrete)?",
      answer:
        `Most Canadian single-family homes use 16-inch stud centers and include our >400 lb heavy-duty bracket and wood lag screws (~15-minute install). For Toronto, Vancouver, and Montreal high-rise condos with metal studs, concrete walls, or strict landlord rules, add the 4-piece Free-Standing Frame (${IS_CANADA ? "$395 CAD" : "$275 USD"}) — zero drilling into walls.`,
    },
    1: {
      question: "Can I claim the Evminov board with Canadian Extended Health insurance or CRA Line 33099?",
      answer:
        "Yes — many Canadian owners submit their itemized CAD general wellness receipt (HS 9506.91.0030) alongside a written practitioner prescription from an MD, chiropractor, or physiotherapist to Sun Life, Manulife, Canada Life, Desjardins, or Blue Cross, or claim the unreimbursed balance on CRA Line 33099 (Medical Expense Tax Credit) / Revenu Québec where eligible.",
    },
    8: {
      question: "What is your 60-Day Canadian Home Trial and 1-Year Warranty?",
      answer:
        "Every Evminov board delivered to Canada includes a 60-day home trial and 1-year structural warranty backed directly by support@evminovcanada.com and +1 (747) 306-0140 — including bilingual English/French assistance.",
    },
    9: {
      question: "How fast is tracked CAD delivery across all 13 Canadian provinces & territories?",
      answer:
        "Workshop Direct CAD delivery arrives in 10–16 days across Ontario, British Columbia, Quebec, Alberta, Manitoba, Saskatchewan, Atlantic Canada, and Northern territories, while Express Air dispatch arrives in 1–5 business days after customs clearance under HS 9506.91.0030.",
    },
  },
  es: {
    0: {
      question: "¿Cómo se instala la tabla Evminov en casas y condominios de Canadá (montantes de acero, concreto o 16\")?",
      answer:
        "En viviendas canadienses estándar con vigas de madera cada 16\", el soporte incluido (>400 lb) se fija en ~15 minutos. Si vives en un condo en Toronto, Vancouver o Montreal con montantes de acero o sin permiso para taladrar, añade el Soporte Independiente de 4 piezas sin perforaciones.",
    },
    1: {
      question: "¿Puedo reembolsarla mediante Extended Health en Canadá o CRA Línea 33099?",
      answer:
        "Muchos usuarios en Canadá presentan su factura detallada en CAD (HS 9506.91.0030) y receta de su médico, quiropráctico o fisioterapeuta ante Sun Life, Manulife, Canada Life o Desjardins, o declaran el saldo no reembolsado en CRA Línea 33099 si su plan y asesor lo aprueban.",
    },
    8: {
      question: "¿Cómo funciona la prueba de 60 días y garantía de 1 año en Canadá?",
      answer:
        "Todas las tablas enviadas a Canadá cuentan con 60 días de prueba en casa y 1 año de garantía estructural con atención directa en support@evminovcanada.com y +1 (747) 306-0140.",
    },
    9: {
      question: "¿Cuánto tarda el envío en CAD a las 13 provincias y territorios canadienses?",
      answer:
        "La entrega directa en CAD tarda 10–16 días en Ontario, Columbia Británica, Quebec, Alberta y resto de provincias; la opción Express aérea entrega en 1–5 días hábiles tras despacho aduanero HS 9506.91.0030.",
    },
  },
  fr: {
    0: {
      question: "Comment fixer la planche Evminov dans une maison ou un condo canadien (montants 16\", acier ou béton) ?",
      answer:
        "Les résidences canadiennes à ossature bois de 16 pouces utilisent le support en acier inclus (>400 lb, installation en ~15 min). Pour les tours à condos à Montréal, Toronto ou Vancouver (montants métalliques, béton ou bail strict), ajoutez le Support Autoportant 4 pièces sans aucun perçage.",
    },
    1: {
      question: "Puis-je réclamer la planche via une assurance collective canadienne ou la ligne 33099 de l'ARC ?",
      answer:
        "De nombreux clients canadiens soumettent leur facture détaillée en CAD (code SH 9506.91.0030) avec une ordonnance médicale ou de physiothérapeute/chiropraticien à Sun Life, Manulife, Canada Vie, Desjardins ou Croix Bleue, ou déduisent la portion non remboursée à la ligne 33099 de l'ARC et à Revenu Québec selon l'admissibilité.",
    },
    8: {
      question: "Quelle est la garantie 1 an et l'essai à domicile de 60 jours au Canada ?",
      answer:
        "Chaque planche livrée au Canada bénéficie d'un essai de 60 jours et d'une garantie structurelle d'un an avec service bilingue français/anglais via support@evminovcanada.com et +1 (747) 306-0140.",
    },
    9: {
      question: "Quels sont les délais de livraison en CAD dans les 13 provinces et territoires ?",
      answer:
        "L'envoi direct en CAD prend 10 à 16 jours au Québec, en Ontario, en Colombie-Britannique, en Alberta et dans les autres provinces/territoires; l'option Express aérienne livre en 1 à 5 jours ouvrables après dédouanement SH 9506.91.0030.",
    },
  },
  de: {
    0: {
      question: "Wie wird das Evminov-Board in kanadischen Häusern & Condos (Holz-, Stahlständer oder Beton) montiert?",
      answer:
        "In kanadischen Häusern mit 16-Zoll-Holzständern genügt die mitgelieferte Stahlhalterung (>400 lb). Für Hochhaus-Condos in Toronto, Vancouver oder Montréal mit Metallständern, Betonwänden oder Mietvertragsverbot gibt es den bohrfreien 4-teiligen Standfuß.",
    },
    1: {
      question: "Kann ich das Board in Kanada über Extended Health oder CRA Line 33099 geltend machen?",
      answer:
        "Viele Kunden in Kanada reichen die detaillierte CAD-Rechnung (HS 9506.91.0030) samt ärztlichem oder physiotherapeutischem Attest bei Sun Life, Manulife, Canada Life oder Desjardins ein oder machen den nicht erstatteten Restbetrag gemäß CRA Line 33099 steuerlich geltend.",
    },
    8: {
      question: "Wie funktionieren 60 Tage Heimtest und 1 Jahr Garantie in Kanada?",
      answer:
        "Jede Lieferung nach Kanada beinhaltet 60 Tage Testzeitraum und 1 Jahr Strukturgarantie mit direktem Support über support@evminovcanada.com sowie +1 (747) 306-0140.",
    },
    9: {
      question: "Wie schnell erfolgt der CAD-Versand in alle 13 kanadischen Provinzen & Territorien?",
      answer:
        "Der Direktversand in CAD dauert 10–16 Tage in Ontario, British Columbia, Québec, Alberta und allen übrigen Regionen; per Express-Luftfracht beträgt die Laufzeit 1–5 Werktage nach HS-9506.91.0030-Zollabfertigung.",
    },
  },
  pl: {
    0: {
      question: "Jak montuje się Deskę Jewminowa w kanadyjskich domach i mieszkaniach condo (stelaż 16\", profile stalowe, beton)?",
      answer:
        "W domach w Kanadzie o rozstawie belek 16\" wystarcza stalowy uchwyt z zestawu (>400 lb / 180 kg, montaż ok. 15 min). W wieżowcach condo w Toronto, Vancouver czy Montrealu ze stalowymi profilami lub betonem dodaj 4-częściowy stojak wolnostojący bez wiercenia ścian.",
    },
    1: {
      question: "Czy w Kanadzie mogę rozliczyć Deskę Jewminowa przez Extended Health lub CRA Line 33099?",
      answer:
        "Wielu klientów w Kanadzie składa szczegółowy rachunek w CAD (HS 9506.91.0030) wraz z pisemnym zaleceniem lekarza, fizjoterapeuty lub chiropraktyka do Sun Life, Manulife, Canada Life lub Desjardins, a nierefundowaną część uwzględnia w uldze CRA Line 33099.",
    },
    8: {
      question: "Jak działają 60-dniowy test domowy i 1-roczna gwarancja w Kanadzie?",
      answer:
        "Każde zamówienie dostarczone do Kanady obejmuje 60 dni testu w domu i 1 rok gwarancji na konstrukcję z bezpośrednim wsparciem przez support@evminovcanada.com oraz +1 (747) 306-0140.",
    },
    9: {
      question: "Jak szybka jest dostawa w CAD do wszystkich 13 kanadyjskich prowincji i terytoriów?",
      answer:
        "Wysyłka bezpośrednia w CAD dociera w 10–16 dni do Ontario, Kolumbii Brytyjskiej, Quebecu, Alberty i pozostałych regionów, a kurier lotniczy Express (+$90 CAD) dostarcza w 1–5 dni roboczych po odprawie HS 9506.91.0030.",
    },
  },
  nl: {
    0: {
      question: "Hoe wordt het Evminov-bord gemonteerd in Canadese huizen en condos (16\" hout, staal of beton)?",
      answer:
        "In Canadese woningen met 16-inch houten stijlen gebruikt u de meegeleverde stalen beugel (>400 lb). Voor hoogbouw-condos in Toronto, Vancouver of Montréal met metalen stijlen of betonnen wanden kiest u de boorvrije 4-delige standaard.",
    },
    1: {
      question: "Kan ik het Evminov-bord in Canada declareren via Extended Health of CRA Line 33099?",
      answer:
        "Veel kopers in Canada dienen hun gespecificeerde CAD-factuur (HS 9506.91.0030) met een schriftelijk voorschrift van een arts, fysiotherapeut of chiropractor in bij Sun Life, Manulife, Canada Life of Desjardins, en geven het onvergoede deel op bij CRA Line 33099.",
    },
    8: {
      question: "Wat zijn de voorwaarden voor de 60 dagen thuisproef en 1 jaar garantie in Canada?",
      answer:
        "Elke bestelling naar Canada omvat 60 dagen thuis uitproberen en 1 jaar constructiegarantie met directe ondersteuning via support@evminovcanada.com en +1 (747) 306-0140.",
    },
    9: {
      question: "Hoe snel is de levering in CAD naar alle 13 Canadese provincies en territoria?",
      answer:
        "Directe levering in CAD duurt 10–16 dagen naar Ontario, British Columbia, Québec, Alberta en overige provincies; luchtkoerier Express (+$90 CAD) levert in 1–5 werkdagen na inklaring onder HS 9506.91.0030.",
    },
  },
  uk: {
    0: {
      question: "Як кріпиться Профілактор Євмінова у канадських будинках і кондо (брус 16\", сталевий профіль, бетон)?",
      answer:
        "Для канадських каркасних будинків із кроком 16 дюймів у комплекті вже є сталевий кронштейн (>180 кг, монтаж за ~15 хв). Якщо ви орендуєте або мешкаєте в кондо в Торонто, Ванкувері чи Монреалі зі сталевим профілем чи бетоном — додайте 4-секційну автономну Стійку без жодного свердління стін.",
    },
    1: {
      question: "Чи можна компенсувати вартість через канадський Extended Health або CRA Line 33099?",
      answer:
        "Так — багато власників у Канаді подають деталізовану квитанцію в CAD (код HS 9506.91.0030) разом із призначенням лікаря, фізіотерапевта або хіропрактика до Sun Life, Manulife, Canada Life чи Desjardins, або включають невідшкодований залишок до податкового кредиту CRA Line 33099 / Revenu Québec.",
    },
    8: {
      question: "Які умови 60-денного тесту вдома та 1-річної гарантії в Канаді?",
      answer:
        "Кожне замовлення в Канаді має 60 днів домашнього тестування та 1 рік офіційної гарантії з прямою підтримкою через support@evminovcanada.com і +1 (747) 306-0140.",
    },
    9: {
      question: "Скільки триває доставка в CAD по всіх 13 провінціях і територіях Канади?",
      answer:
        "Пряма відправка в CAD займає 10–16 днів до Онтаріо, Британської Колумбії, Квебеку, Альберти й решти провінцій, а Авіа-Експрес доставляється за 1–5 робочих днів після митного оформлення за кодом HS 9506.91.0030.",
    },
  },
  ru: {
    0: {
      question: "Как крепится Профилактор Евминова в домах и кондо Канады (стойка 16\", стальной профиль или бетон)?",
      answer:
        "В большинстве канадских домов используется шаг стоек 16 дюймов — стальной кронштейн (>180 кг) входит в комплект (~15 минут монтажа). Для кондоминиумов в Торонто, Ванкувере и Монреале со стальным профилем или запретом на сверление выбирайте отдельно стоящую 4-секционную Стойку без отверстий в стене.",
    },
    1: {
      question: "Можно ли вернуть часть стоимости через Extended Health в Канаде или вычет CRA Line 33099?",
      answer:
        "Многие владельцы в Канаде подают детализированный чек в CAD (код HS 9506.91.0030) вместе с направлением врача, физиотерапевта или хиропрактика в Sun Life, Manulife, Canada Life, Desjardins, либо списывают невозмещённый остаток через CRA Line 33099 / Revenu Québec.",
    },
    8: {
      question: "Как работают 60 дней домашнего теста и 1 год гарантии в Канаде?",
      answer:
        "Все заказы по Канаде включают 60 дней теста дома и 1 год гарантии на раму с прямой поддержкой по support@evminovcanada.com и +1 (747) 306-0140.",
    },
    9: {
      question: "Сколько занимает доставка в CAD по всем 13 провинциям и территориям Канады?",
      answer:
        "Прямая доставка в CAD занимает 10–16 дней по Онтарио, Британской Колумбии, Квебеку, Альберте и другим провинциям; авиа-экспресс приходит за 1–5 рабочих дней после таможенного оформления (HS 9506.91.0030).",
    },
  },
};

const UA_FAQ_OVERRIDES: Record<"uk" | "ru", Partial<Record<number, FaqItem>>> = {
  uk: {
    0: {
      question: "Як кріпиться Профілактор Євмінова на стіну чи без свердління?",
      answer:
        "У комплекті з кожною дошкою йде сталеве настінне кріплення (до 180 кг) з дюбелями для бетону, цегли або дерева (~15 хвилин монтажу; дошка складається впритул до стіни). Для орендованих квартир чи стін із гіпсокартону можна додати розбірну підлогову Стійку-драбинку з 4 частин (+5 000 ₴) без жодного отвору в стіні.",
    },
    1: {
      question: "Які документи, гарантія та способи оплати діють в Україні?",
      answer:
        "Ви отримуєте індивідуальний серійний номер у нижній частині дошки (головна ознака оригіналу від підробок), офіційний паспорт виробу, методичку з вправами та гарантію виробника 1 рік. Доступні оплата при отриманні (накладений платіж на Новій Пошті), безготівковий розрахунок на рахунок ФОП (IBAN), Приват24, Monobank або карткою.",
    },
    3: {
      question: "Скільки часу й коштів економить домашня дошка порівняно з курсами у клініці?",
      answer:
        "2 візити на тиждень до реабілітолога чи масажиста коштують від 45 000–120 000+ ₴ за 3 роки плюс сотні годин на дорогу. Цільний Профілактор Євмінова від 9 550 ₴ із гарантією виробника окупається за 6–10 сеансів і служить всій родині десятиліттями.",
    },
    7: {
      question: "Чому щоденну розминку називають «Зубною щіткою для хребта»?",
      answer:
        "Ми щодня чистимо 32 зуби, але забуваємо про 32–34 хребці. Якщо вартість цільної дошки 9 550 ₴ поділити на 20 років щоденного користування для сім'ї з 3 осіб — це приблизно 160 ₴ на людину на рік (~44 копійки на день) для дітей і дорослих.",
    },
    8: {
      question: "Які умови тестування вдома та гарантії в Україні?",
      answer:
        "Кожне замовлення супроводжується перевіркою комплектації, паспортом та гарантією виробника 1 рік. З усіх питань щодо підбору чи сервісу звертайтеся на support@evminovsboard.kyiv.ua або +380 98 900 92 93 (Telegram / Viber / WhatsApp).",
    },
    9: {
      question: "Як швидко доставляється Профілактор по Києву та всій Україні?",
      answer:
        "Відправка напряму з виробництва через Нову Пошту займає 3–5 робочих днів по всій Україні (Київ, Львів, Одеса, Дніпро, Харків, Івано-Франківськ та всі області). Також доступний самовивіз у Києві (вул. Костьольна, 9) та Одесі.",
    },
    10: {
      question: "Яку модель обрати при зрості понад 193 см або вазі понад 100 кг?",
      answer:
        "Обирайте Посилену широку версію 30 см (10 000 ₴ цільна, 11 550 ₴ з 2 частин чи 12 200 ₴ з 3 частин) із підсиленою кареткою для ваги понад 100 кг (до 150 кг) та зросту до 206 см.",
    },
    11: {
      question: "Яка різниця між цільним і розбірними Профілакторами та покриттями?",
      answer:
        "Хіт в Україні — монолітний Цільний Профілактор (9 550 ₴ стандарт 26 см / 10 000 ₴ посилений 30 см). Якщо важлива компактність у квартирі чи багажнику — доступні розбірні моделі на 2 (11 100 / 11 550 ₴) та 3 частини (11 750 / 12 200 ₴) у Світлій сосні або Темному горісі.",
    },
    13: {
      question: "Чи можна оформити замовлення без передплати на сайті?",
      answer:
        "Так. Заявка на сайті не списує кошти автоматично — менеджер підтвердить наявність, комплектацію, відділення Нової Пошти та погодить зручний спосіб оплати (накладений платіж, рахунок ФОП IBAN, Приват24 або Monobank).",
    },
  },
  ru: {
    0: {
      question: "Как крепится Профилактор Евминова на стену или без сверления?",
      answer:
        "В комплекте с каждой доской идёт стальное настенное крепление (до 180 кг) с дюбелями для бетона, кирпича или дерева (~15 минут монтажа). Для съёмных квартир или стен из гипсокартона можно добавить разборную напольную Стойку-лесенку из 4 частей (+5 000 ₴) без сверления.",
    },
    1: {
      question: "Какие документы, гарантия и способы оплаты действуют в Украине?",
      answer:
        "В комплекте идут индивидуальный серийный номер в нижней части доски (главное отличие оригинала от подделок), официальный паспорт изделия, методичка и гарантия производителя 1 год. Доступны наложенный платёж на Новой Почте, оплата на счёт ФЛП (IBAN), Приват24, Monobank или картой.",
    },
    3: {
      question: "Сколько времени и денег экономит домашняя доска по сравнению с клиникой?",
      answer:
        "2 визита в неделю к реабилитологу или массажисту обходятся от 45 000–120 000+ ₴ за 3 года. Цельный Профилактор Евминова от 9 550 ₴ с гарантией производителя окупается за 6–10 сеансов и служит всей семье десятилетиями.",
    },
    7: {
      question: "Почему ежедневную разминку называют «Зубной щёткой для позвоночника»?",
      answer:
        "Мы каждый день чистим 32 зуба, но забываем о 32–34 позвонках. Если разделить стоимость цельной доски 9 550 ₴ на 20 лет службы для семьи из 3 человек — это около 160 ₴ на человека в год (~44 копейки в день).",
    },
    8: {
      question: "Какие условия проверки и гарантии в Украине?",
      answer:
        "Каждый заказ проходит проверку на производстве и комплектуется паспортом с гарантией 1 год. Поддержка: support@evminovsboard.kyiv.ua или +380 98 900 92 93 (Telegram / Viber / WhatsApp).",
    },
    9: {
      question: "Как быстро доставляется Профилактор по Киеву и всей Украине?",
      answer:
        "Отправка Новой Почтой напрямую с производства занимает 3–5 рабочих дней по всей Украине (Киев, Одесса, Львов, Днепр, Харьков и все области). Также доступен самовывоз в Киеве (ул. Костёльная, 9) и Одессе.",
    },
    10: {
      question: "Какую модель выбрать при росте выше 193 см или весе свыше 100 кг?",
      answer:
        "Выбирайте Усиленную широкую версию 30 см (10 000 ₴ цельная, 11 550 ₴ из 2 частей или 12 200 ₴ из 3 частей) с усиленной кареткой до 150 кг и роста до 206 см.",
    },
    11: {
      question: "В чём разница между цельной и разборными моделями и цветами?",
      answer:
        "Флагман в Украине — монолитный Цельный Профилактор (9 550 ₴ стандарт 26 см / 10 000 ₴ усиленный 30 см). Для компактного хранения доступны разборные модели на 2 (11 100 / 11 550 ₴) и 3 части (11 750 / 12 200 ₴) в Светлой сосне или Тёмном орехе.",
    },
    13: {
      question: "Можно ли оформить заказ без предоплаты на сайте?",
      answer:
        "Да. Отправка заявки резервирует Профилактор без списания средств — менеджер подтвердит наличие, отделение Новой Почты и удобный способ оплаты (наложенный платёж, счёт ФЛП IBAN, Приват24 / Monobank).",
    },
  },
};

const EU_FAQ_OVERRIDES: Record<Locale, Partial<Record<number, FaqItem>>> = {
  en: {
    0: {
      question: "How is the Evminov board mounted on European brick, concrete, or wooden walls?",
      answer:
        "Every Evminov board includes a heavy-duty steel wall bracket (>180 kg rating) and masonry/wood anchors (~15 min install; folds flat to 6 cm against the wall). Apartment renters can add the 4-Piece Demountable Free-Standing Ladder Stand (€100) for zero drilling.",
    },
    1: {
      question: "Do orders to EU countries incur customs duty, and do I receive an EUR invoice?",
      answer:
        "Under the EU–Ukraine Free Trade Agreement, 2-piece and 3-piece boards classified under HS 9506.91 qualify for 0% EU customs duty. Every order includes an itemized EUR commercial invoice on name for private supplemental insurance or employer wellness budgets.",
    },
    3: {
      question: "How much time and money does home decompression save vs. recurring clinic visits?",
      answer:
        "Two therapy sessions per week at €60–€120 quickly exceed €3,200–€9,500+ over 3 years plus 200+ hours commuting. A one-time €195–€250 Evminov board (1-year warranty) pays for itself in ~3 to 5 typical sessions for the whole family.",
    },
    7: {
      question: "Why is daily Evminov care called the 'Spine Toothbrush' method?",
      answer:
        "We brush 32 teeth daily but forget our 32–34 vertebrae. Shared across a family of three for 20 years, a €225 2-Piece Full Board costs roughly €3.75 per person per year (about 1 cent a day).",
    },
    8: {
      question: "How do the 60-day home trial and 1-year warranty work in Europe?",
      answer:
        "Try your Evminov board at home for 60 days from delivery. If needed, contact our European desk at support@evminov.shop or +380 98 900 92 93 (WhatsApp / Telegram). Every frame carries a 1-Year Structural Craftsmanship Warranty.",
    },
    9: {
      question: "How fast is courier delivery across the EU, UK, and Switzerland?",
      answer:
        "Folding 2-piece and 3-piece boards ship directly from our workshop in <=120 cm courier parcels and arrive across Germany, Poland, Netherlands, Czechia, France, Italy, Spain & UK in 1–2 weeks (€0 extra EU shipping cost). 1-piece solid boards ship via specialized private EU carrier.",
    },
    10: {
      question: "Which board fits people over 193 cm or over 100 kg?",
      answer:
        "Choose the Reinforced Wide 30 cm version (€235 for 2-Piece Full, €250 for 3-Piece Folding / 2-Piece Folding, €205 for 1-Piece Solid), built with dual-pin reinforcement up to 150 kg and 206 cm.",
    },
    11: {
      question: "What are the European prices and wood finishes?",
      answer:
        "Every model comes in Light Natural Pine or Dark Walnut Pine at identical pricing: €225/€235 (2-Piece Full), €240/€250 (3-Piece & 2-Piece Folding), and €195/€205 (1-Piece Solid via private carrier).",
    },
    13: {
      question: "Can I reserve today without upfront card charges and pay by SEPA or card?",
      answer:
        "Yes. Submitting a reservation locks your configuration and EUR price with €0 upfront charge — our European coordinator confirms stock, delivery timing, and sends your SEPA / Visa / Mastercard / Apple Pay invoice within 1 business day.",
    },
  },
  es: {
    0: {
      question: "¿Cómo se instala la tabla Evminov en paredes de ladrillo, hormigón o pladur en Europa?",
      answer:
        "Cada tabla incluye soporte de acero (>180 kg) con tacos y anclajes para ladrillo, hormigón o madera (~15 min; se pliega plana a 6 cm). En viviendas de alquiler puedes añadir el Soporte-Escalera de 4 piezas (€100) sin taladrar.",
    },
    1: {
      question: "¿Tienen arancel los envíos a España y la UE? ¿Incluyen factura en EUR?",
      answer:
        "Los modelos plegables de 2 y 3 piezas bajo código HS 9506.91 tienen 0% de arancel en la UE (acuerdo UE–Ucrania). Enviamos factura comercial detallada en EUR a tu nombre.",
    },
    3: {
      question: "¿Cuánto tiempo y dinero ahorra frente a sesiones recurrentes en clínica?",
      answer:
        "Dos sesiones semanales de €60–€120 suman €3,200–€9,500+ en 3 años. Una tabla Evminov desde €195–€250 (garantía 1 año) se amortiza en 3–5 sesiones para toda la familia.",
    },
    7: {
      question: "¿Por qué se llama el método 'Cepillo de Dientes para la Columna'?",
      answer:
        "Cepillamos 32 dientes al día pero olvidamos 32–34 vértebras. Repartida 20 años entre 3 familiares, una tabla de €225 cuesta unos €3.75 por persona al año.",
    },
    8: {
      question: "¿Cómo funcionan la prueba de 60 días y la garantía en Europa?",
      answer:
        "Prueba la tabla 60 días desde la entrega. Nuestro equipo europeo atiende en support@evminov.shop y +380 98 900 92 93 (WhatsApp / Telegram). Incluye 1 año de garantía estructural.",
    },
    9: {
      question: "¿Cuánto tarda el envío a España, Europa y Reino Unido?",
      answer:
        "Las tablas plegables (<=120 cm) llegan a España y toda la UE en 1–2 semanas con €0 envío extra y 0% arancel UE. El modelo entero de 1 pieza viaja por transportista privado.",
    },
    10: {
      question: "¿Qué versión conviene para personas de más de 100 kg o >193 cm?",
      answer:
        "Elige la versión Ancha Reforzada de 30 cm (€235 en 2 piezas completa, €250 en plegables, €205 entera 1 pieza), apta hasta 150 kg y 206 cm.",
    },
    11: {
      question: "¿Qué acabados y precios EUR tienen los modelos?",
      answer:
        "Disponible en Pino Claro u Nogal Oscuro al mismo precio: €225/€235 (2 piezas completa), €240/€250 (3 piezas y plegable) y €195/€205 (1 pieza entera).",
    },
    13: {
      question: "¿Puedo reservar hoy en EUR y pagar por SEPA o tarjeta?",
      answer:
        "Sí. La reserva bloquea tu precio en EUR con €0 cargo previo y recibes confirmación y enlace SEPA / tarjeta / Apple Pay desde orders@evminov.shop en 1 día hábil.",
    },
  },
  fr: {
    0: {
      question: "Comment fixer la planche Evminov sur un mur en brique, béton ou placo ?",
      answer:
        "Chaque planche comprend une équerre acier (>180 kg) et chevilles pour béton, brique ou bois (~15 min ; pliée à 6 cm du mur). Pour les locations, ajoutez le Support Échelle 4 pièces (100 €) sans perçage.",
    },
    1: {
      question: "Y a-t-il des droits de douane dans l'UE et une facture en EUR ?",
      answer:
        "Sous le code SH 9506.91 (accord UE–Ukraine), les modèles pliables 2 et 3 pièces bénéficient de 0 % de droits de douane dans l'UE. Facture nominative en EUR incluse.",
    },
    3: {
      question: "Combien de temps et d'argent économise-t-on face aux séances en cabinet ?",
      answer:
        "Deux séances/semaine à 60–120 € représentent 3 200 à 9 500 € sur 3 ans. Une planche à 195–250 € est rentabilisée en 3 à 5 séances pour toute la famille.",
    },
    7: {
      question: "Pourquoi appelle-t-on cette routine « Brosse à Dents de la Colonne » ?",
      answer:
        "Nous brossons 32 dents chaque jour mais négligeons 32–34 vertèbres. Sur 20 ans pour une famille de 3, une planche à 225 € revient à ~3,75 €/personne/an.",
    },
    8: {
      question: "Comment fonctionnent l'essai 60 jours et la garantie en Europe ?",
      answer:
        "Testez 60 jours à domicile ; contactez notre bureau européen à support@evminov.shop ou +380 98 900 92 93 (WhatsApp / Telegram). Cadre garanti 1 an.",
    },
    9: {
      question: "Quel est le délai de livraison vers la France, Belgique et l'UE ?",
      answer:
        "Livraison directe Europe en 1 à 2 semaines (0 € de supplément, colis <=120 cm). Le modèle monobloc 1 pièce voyage par transporteur privé dédié.",
    },
    10: {
      question: "Quel modèle choisir au-dessus de 100 kg ou 193 cm ?",
      answer:
        "Optez pour la version Large Renforcée 30 cm (235 € en 2 pièces complète, 250 € en pliables, 205 € monobloc), homologuée jusqu'à 150 kg et 206 cm.",
    },
    11: {
      question: "Quels sont les tarifs en EUR et finitions bois ?",
      answer:
        "Finitions Pin Clair ou Noyer Foncé au même tarif : 225 €/235 € (2 pièces complète), 240 €/250 € (3 pièces & pliable) et 195 €/205 € (monobloc).",
    },
    13: {
      question: "Puis-je réserver sans débit immédiat et payer par SEPA ou carte ?",
      answer:
        "Oui, la réservation fixe votre prix en EUR à 0 € d'acompte et vous recevez la facture SEPA / carte / Apple Pay sous 1 jour ouvré.",
    },
  },
  de: {
    0: {
      question: "Wie wird das Evminov-Board in Europa an Beton-, Ziegel- oder Holzwänden montiert?",
      answer:
        "Jedes Set enthält eine Schwerlast-Stahlhalterung (>180 kg) mit Dübeln für Beton, Mauerwerk oder Holz (~15 Min. Montage; flach auf 6 cm klappbar). Für Mietwohnungen gibt es den 4-teiligen Leiterständer (+€100) ohne Bohren.",
    },
    1: {
      question: "Fallen in der EU Zollgebühren an und erhalte ich eine EUR-Rechnung?",
      answer:
        "Für 2- und 3-teilige Faltboards unter HS-Code 9506.91 gilt im EU–Ukraine-Abkommen 0 % EU-Zoll. Sie erhalten eine detaillierte EUR-Rechnung auf Ihren Namen (HS 9506.91) für Zusatzkassen oder Gesundheitsbudgets.",
    },
    3: {
      question: "Wie viel Zeit und Geld spart das Training zu Hause vs. Praxisbesuche?",
      answer:
        "Zwei Termine pro Woche à €60–€120 kosten in 3 Jahren €3.200–€9.500+ sowie über 200 Stunden Fahrzeit. Ein einmaliges Evminov-Board (€195–€250, 1 Jahr Garantie) amortisiert sich in ~3–5 Sitzungen.",
    },
    7: {
      question: "Warum heißt die Methode «Zahnbürste für die Wirbelsäule»?",
      answer:
        "Wir putzen täglich 32 Zähne, vergessen aber 32–34 Wirbel. Auf 20 Jahre für eine 3-köpfige Familie kostet ein €225-Board nur ca. €3,75 pro Person und Jahr.",
    },
    8: {
      question: "Wie funktionieren 60-Tage-Heimtest und 1 Jahr Garantie in Europa?",
      answer:
        "Testen Sie Ihr Board 60 Tage zu Hause. Unser EU-Team erreichen Sie unter support@evminov.shop oder +380 98 900 92 93 (WhatsApp / Telegram). 1 Jahr Rahmengarantie inklusive.",
    },
    9: {
      question: "Wie schnell erfolgt die Lieferung nach Deutschland, Österreich und in die EU?",
      answer:
        "Faltboards (<=120 cm Paketmaß) erreichen Deutschland, Österreich, Polen, Benelux und die ganze EU in 1–2 Wochen (€0 EU-Zuschlag, 0 % EU-Zoll). Einteilige Vollboards liefert ein EU-Privatkurier.",
    },
    10: {
      question: "Welches Modell eignet sich ab 193 cm Größe oder über 100 kg Gewicht?",
      answer:
        "Wählen Sie die verstärkte 30-cm-Breitversion (€235 bei 2-teilig Vollformat, €250 bei Faltmodellen, €205 einteilig) — ausgelegt bis 150 kg und 206 cm.",
    },
    11: {
      question: "Welche EUR-Preise und Holz-Finishes stehen zur Wahl?",
      answer:
        "Alle Modelle gibt es in Natur Hell oder Dunklem Nussbaum zum gleichen Preis: €225/€235 (2-teilig Vollformat), €240/€250 (3-teilig & Faltmodell) sowie €195/€205 (1-teilig per Privatkurier).",
    },
    13: {
      question: "Kann ich heute ohne Vorauszahlung reservieren und per SEPA oder Karte zahlen?",
      answer:
        "Ja. Mit der Reservierung sichern Sie sofort Ihren EUR-Preis ohne Vorkasse — Sie erhalten innerhalb von 1 Werktag Bestätigung und Zahlungslink (SEPA / Karte / Apple Pay).",
    },
  },
  pl: {
    0: {
      question: "Jak montuje się deskę Jewminowa do ściany z cegły, betonu lub w wynajmie?",
      answer:
        "W zestawie znajduje się stalowy uchwyt (>180 kg) z kołkami do betonu, cegły lub drewna (montaż ~15 min). W mieszkaniach na wynajem można dodać 4-częściowy Stojak Drabinkowy (+€100) bez wiercenia.",
    },
    1: {
      question: "Czy obowiązują cła w UE i czy wystawiacie fakturę w EUR?",
      answer:
        "Składane modele 2- i 3-częściowe (HS 9506.91) objęte są 0% cłem w UE. Do każdego zamówienia dołączamy imienną fakturę handlową w EUR.",
    },
    3: {
      question: "Ile oszczędza domowa dekompresja wobec wizyt w gabinetach?",
      answer:
        "Dwie wizyty tygodniowo po €60–€120 to €3,200–€9,500+ w 3 lata. Deska w cenie €195–€250 zwraca się po 3–5 sesjach i służy całej rodzinie.",
    },
    7: {
      question: "Dlaczego codzienną profilaktykę nazywamy «Szczoteczką do kręgosłupa»?",
      answer:
        "Myjemy 32 zęby każdego dnia, ale zapominamy o 32–34 kręgach. Rozłożona na 20 lat w 3-osobowej rodzinie deska za €225 kosztuje ok. €3,75 rocznie na osobę.",
    },
    8: {
      question: "Jak działa 60-dniowy test domowy i gwarancja w Europie?",
      answer:
        "Testujesz deskę w domu przez 60 dni. Kontakt z działem EU: support@evminov.shop lub +380 98 900 92 93 (WhatsApp / Telegram). 1 rok gwarancji na konstrukcję.",
    },
    9: {
      question: "Jak szybka jest wysyłka do Polski i innych krajów UE?",
      answer:
        "Składane modele w paczkach <=120 cm docierają do Polski i całej UE w 1–2 tygodnie (€0 dopłaty, 0% cła UE). Jednoczęściowe deski dostarczamy prywatnym przewoźnikiem.",
    },
    10: {
      question: "Który model wybrać powyżej 193 cm wzrostu lub 100 kg wagi?",
      answer:
        "Wybierz wersję Wzmocnioną Szeroką 30 cm (€235 model 2-cz. pełny, €250 składane, €205 jednoczęściowa) do 150 kg i 206 cm.",
    },
    11: {
      question: "Jakie są ceny w EUR i kolory drewna?",
      answer:
        "Jasna Sosna i Ciemny Orzech w tej samej cenie: €225/€235 (2-częściowa pełna), €240/€250 (3-częściowa i składana) oraz €195/€205 (1-częściowa).",
    },
    13: {
      question: "Czy mogę zarezerwować bez przedpłaty i zapłacić przelewem SEPA lub kartą?",
      answer:
        "Tak — rezerwacja blokuje cenę w EUR przy €0 przedpłaty, a fakturę i link do płatności (SEPA / karta / Apple Pay) otrzymasz w ciągu 1 dnia roboczego.",
    },
  },
  nl: {
    0: {
      question: "Hoe wordt het Evminov-bord bevestigd op baksteen, beton of zonder boren?",
      answer:
        "Elke set bevat een stalen wandbeugel (>180 kg) met pluggen voor steen, beton en hout (~15 min montage). Voor huurwoningen is er de 4-delige Ladderstandaard (€100) zonder boren.",
    },
    1: {
      question: "Gelden er EU-invoerrechten en ontvang ik een EUR-factuur?",
      answer:
        "Voor inklapbare 2- en 3-delige borden (HS 9506.91) geldt 0% EU-invoerrecht. U ontvangt een gespecificeerde EUR-factuur op naam.",
    },
    3: {
      question: "Hoeveel bespaart thuisgebruik ten opzichte van fysiotherapiebezoeken?",
      answer:
        "Twee bezoeken per week à €60–€120 kosten €3.200–€9.500+ in 3 jaar. Een bord van €195–€250 verdient zich terug in 3–5 sessies.",
    },
    7: {
      question: "Waarom heet de methode de «Tandenborstel voor de Wervelkolom»?",
      answer:
        "We poetsen dagelijks 32 tanden maar vergeten 32–34 wervels. Gedeeld door 3 gezinsleden over 20 jaar kost een €225-bord ca. €3,75 per persoon per jaar.",
    },
    8: {
      question: "Hoe werken de 60 dagen thuisproef en 1 jaar garantie in Europa?",
      answer:
        "Probeer 60 dagen thuis. EU-support via support@evminov.shop of +380 98 900 92 93 (WhatsApp / Telegram). Inclusief 1 jaar constructiegarantie.",
    },
    9: {
      question: "Hoe snel is de levering in Nederland, België en de EU?",
      answer:
        "Inklapbare modellen (<=120 cm) bezorgen we binnen 1–2 weken in NL/BE en de EU (€0 extra verzending, 0% EU-invoerrecht). 1-delige borden worden via privékoerier geleverd.",
    },
    10: {
      question: "Welk model past bij >193 cm lengte of >100 kg gewicht?",
      answer:
        "Kies de Versterkte Brede uitvoering van 30 cm (€235 voor 2-delig volledig, €250 voor opvouwbaar, €205 voor 1-delig) tot 150 kg en 206 cm.",
    },
    11: {
      question: "Wat zijn de Europese prijzen en houtafwerkingen?",
      answer:
        "Licht Natuurlijk Grenen en Donker Walnoot voor dezelfde prijs: €225/€235 (2-delig volledig), €240/€250 (3-delig & opvouwbaar) en €195/€205 (1-delig).",
    },
    13: {
      question: "Kan ik vandaag reserveren zonder vooruitbetaling en betalen per SEPA of kaart?",
      answer:
        "Ja. U legt direct uw EUR-prijs vast met €0 vooruitbetaling en ontvangt binnen 1 werkdag uw factuur voor SEPA, kaart of Apple Pay.",
    },
  },
  uk: {
    0: {
      question: "Як кріпиться Профілактор Євмінова на європейські цегляні чи бетонні стіни?",
      answer:
        "Кожна модель комплектується сталевим настінним кріпленням (до 180 кг) із дюбелями для бетону, цегли й дерева (~15 хв монтажу). Для орендованих квартир у Європі є підлогова Стійка-драбинка (€100) без свердління.",
    },
    1: {
      question: "Чи є мито при доставці в ЄС і чи надається інвойс у євро?",
      answer:
        "Розбірні моделі (2 та 3 секції, код HS 9506.91) проходять за 0% митом ЄС (Угода ЄС–Україна). До кожного замовлення додається офіційний інвойс у EUR.",
    },
    3: {
      question: "Скільки коштів економить дошка в Європі порівняно з візитами у клініку?",
      answer:
        "2 сеанси на тиждень по €60–€120 коштують €3 200–€9 500+ за 3 роки. Дошка від €195–€250 із гарантією 1 рік окупається за 3–5 занять для всієї родини.",
    },
    7: {
      question: "Чому метод називають «Зубною щіткою для хребта»?",
      answer:
        "Ми щодня чистимо 32 зуби, але забуваємо про 32–34 хребці. Якщо поділити €225 на 20 років для сім'ї з 3 осіб — це лише ~€3.75 на рік на людину.",
    },
    8: {
      question: "Як діють 60 днів тесту та гарантія в Європі?",
      answer:
        "Тестуйте 60 днів удома. Підтримка по Європі: support@evminov.shop або +380 98 900 92 93 (WhatsApp / Telegram / Viber). Гарантія на конструкцію — 1 рік.",
    },
    9: {
      question: "Як швидко доставляється замовлення до Польщі, Німеччини та країн ЄС?",
      answer:
        "Розбірні моделі в коробках <=120 см доставляються по ЄС та у Британію за 1–2 тижні (€0 доплата, 0% мито ЄС). Цільна 1-секційна дошка відправляється приватним перевізником.",
    },
    10: {
      question: "Яку модель обрати при зрості понад 193 см або вазі понад 100 кг?",
      answer:
        "Обирайте Посилену широку 30 см (€235 за 2-секц. повнорозмірну, €250 за розбірні моделі, €205 за цільну) — розрахована на вагу до 150 кг і зріст до 206 см.",
    },
    11: {
      question: "Яка вартість моделей в ЄС (EUR) та різниця у покриттях?",
      answer:
        "Світла сосна та Темний горіх за однаковою ціною: €225/€235 (2-секц. повнорозмірна), €240/€250 (3-секц. та складна 2-секц.) і €195/€205 (цільна 1-секц.).",
    },
    13: {
      question: "Чи можна забронювати дошку без передоплати та сплатити через SEPA або карткою?",
      answer:
        "Так. Заявка миттєво фіксує конфігурацію та ціну в EUR без списання коштів — підтвердження та інвойс SEPA / Visa / Mastercard надходять протягом 1 робочого дня.",
    },
  },
  ru: {
    0: {
      question: "Как крепится Профилактор Евминова на кирпичные, бетонные или съёмные стены в Европе?",
      answer:
        "Каждая доска укомплектована стальным настенным креплением (>180 кг) и анкерами под бетон, кирпич и дерево (~15 минут). Для съёмных квартир в ЕС доступна Стойка-лесенка (€100) без сверления.",
    },
    1: {
      question: "Есть ли таможенная пошлина в ЕС и выдаётся ли инвойс в EUR?",
      answer:
        "Разборные 2- и 3-секционные модели (код HS 9506.91) идут с 0% пошлиной ЕС (соглашение ЕС–Украина). Вы получаете официальный инвойс в евро.",
    },
    3: {
      question: "Сколько средств экономит доска в Европе по сравнению с клиникой?",
      answer:
        "2 визита в неделю по €60–€120 за 3 года обходятся в €3 200–€9 500+. Доска за €195–€250 с гарантией 1 год окупается за 3–5 занятий для всей семьи.",
    },
    7: {
      question: "Почему методику называют «Зубной щёткой для позвоночника»?",
      answer:
        "Мы чистим 32 зуба каждый день, но забываем про 32–34 позвонка. За 20 лет на семью из 3 человек доска за €225 стоит около €3.75 на человека в год.",
    },
    8: {
      question: "Как работают 60 дней теста и гарантия 1 год в Европе?",
      answer:
        "Тестируйте 60 дней дома. Европейская поддержка: support@evminov.shop и +380 98 900 92 93 (WhatsApp / Telegram / Viber). Гарантия на конструкцию — 1 год.",
    },
    9: {
      question: "Сколько длится доставка в Германию, Польшу, Чехию и по ЕС?",
      answer:
        "Разборные модели (упаковка <=120 см) доставляются в страны ЕС и Великобританию за 1–2 недели (€0 доплата, 0% пошлина). Цельная 1-секционная доска едет частным перевозчиком.",
    },
    10: {
      question: "Какую модель выбрать при росте выше 193 см или весе свыше 100 кг?",
      answer:
        "Выбирайте Усиленную широкую 30 см (€235 за 2-секц. полноразмерную, €250 за разборные модели, €205 за цельную) — до 150 кг и 206 см.",
    },
    11: {
      question: "Какая стоимость моделей в EUR и какие цвета доступны?",
      answer:
        "Светлая сосна и Тёмный орех по одинаковой цене: €225/€235 (2-секц. полноразмерная), €240/€250 (3-секц. и складная) и €195/€205 (цельная).",
    },
    13: {
      question: "Можно ли забронировать без предоплаты и оплатить через SEPA или картой?",
      answer:
        "Да. Бронирование сразу фиксирует цену в EUR без списания средств — вы получаете подтверждение и счёт SEPA / Visa / Mastercard / Apple Pay в течение 1 рабочего дня.",
    },
  },
};

export function getLocalizedFaqs(lang: Locale): FaqItem[] {
  const base = lang === "en" ? GLOBAL_FAQS : LOCALIZED_FAQS[lang] || GLOBAL_FAQS;
  if (IS_UKRAINE) {
    const overrides = UA_FAQ_OVERRIDES[lang === "ru" ? "ru" : "uk"];
    return base.map((item, idx) => overrides[idx] ?? item);
  }
  if (IS_EUROPE) {
    const overrides = EU_FAQ_OVERRIDES[lang] ?? EU_FAQ_OVERRIDES.en;
    return base.map((item, idx) => overrides[idx] ?? item);
  }
  if (!IS_CANADA) return base;
  const overrides = CA_FAQ_OVERRIDES[lang] ?? CA_FAQ_OVERRIDES.en;
  return base.map((item, idx) => overrides[idx] ?? item);
}

export interface ExerciseGalleryUi {
  tablistAria: string;
  filters: Record<"all" | ExerciseProtocolItem["category"], string>;
  closeBtn: string;
}

export const EXERCISE_GALLERY_UI: Record<Locale, ExerciseGalleryUi> = {
  en: {
    tablistAria: "Exercise categories",
    filters: {
      all: "All 20 Protocols",
      lumbar: "Lumbar Relief",
      cervical: "Cervical & Tech-Neck",
      core: "Athletic Core",
      family: "Family & Youth",
    },
    closeBtn: "Close Protocol",
  },
  es: {
    tablistAria: "Categorías de ejercicios",
    filters: {
      all: "Los 20 Protocolos",
      lumbar: "Alivio Lumbar",
      cervical: "Cuello y Cervical",
      core: "Core Atlético",
      family: "Familia y Jóvenes",
    },
    closeBtn: "Cerrar Protocolo",
  },
  fr: {
    tablistAria: "Catégories d'exercices",
    filters: {
      all: "Les 20 Protocoles",
      lumbar: "Confort Lombaire",
      cervical: "Nuque & Tech-Neck",
      core: "Gainage Sportif",
      family: "Famille & Jeunes",
    },
    closeBtn: "Fermer le Protocole",
  },
  uk: {
    tablistAria: "Категорії вправ",
    filters: {
      all: "Усі 20 Протоколів",
      lumbar: "Поперек",
      cervical: "Шия та Грудний",
      core: "Спортивний Кор",
      family: "Родина та Діти",
    },
    closeBtn: "Закрити Протокол",
  },
  ru: {
    tablistAria: "Категории упражнений",
    filters: {
      all: "Все 20 Протоколов",
      lumbar: "Поясница",
      cervical: "Шея и Грудной",
      core: "Спортивный Кор",
      family: "Семья и Дети",
    },
    closeBtn: "Закрыть Протокол",
  },
  de: {
    tablistAria: "Übungskategorien",
    filters: {
      all: "Alle 20 Protokolle",
      lumbar: "Lenden-Entlastung",
      cervical: "Nacken & Brustwirbel",
      core: "Athletik-Rumpf",
      family: "Familie & Jugend",
    },
    closeBtn: "Protokoll schließen",
  },
  pl: {
    tablistAria: "Kategorie ćwiczeń",
    filters: {
      all: "Wszystkie 20 Programów",
      lumbar: "Ulga dla Lędźwi",
      cervical: "Szyja i Odcinek Piersiowy",
      core: "Sportowy Core",
      family: "Rodzina i Młodzież",
    },
    closeBtn: "Zamknij Program",
  },
  nl: {
    tablistAria: "Oefeningscategorieën",
    filters: {
      all: "Alle 20 Protocollen",
      lumbar: "Onderrug Ontlasting",
      cervical: "Nek & Bovenrug",
      core: "Sportieve Core",
      family: "Gezin & Jeugd",
    },
    closeBtn: "Protocol Sluiten",
  },
};

type ExPatch = Pick<
  ExerciseProtocolItem,
  "title" | "categoryLabel" | "zone" | "duration" | "benefit" | "description" | "steps"
>;

const EXERCISE_PATCHES: Record<Exclude<Locale, "en">, Record<string, ExPatch>> = {
  es: {
    "supine-spinal-elongation": { title: "Elongación Supina Completa", categoryLabel: "Alivio Lumbar", zone: "Columna Completa (L1–S1)", duration: "8–12 min", benefit: "Descarga axial base y confort discal", description: "Postura fundamental Evminov: recostarse centrado sobre el pino flexible sujetando el carro superior.", steps: ["Sujete las empuñaduras superiores con hombros relajados.", "Extienda las piernas suavemente por el centro.", "Respire profundo hacia las costillas y flexione tobillos."] },
    "lumbar-single-leg-lift": { title: "Deslizamiento Lumbar y Ciático Unilateral", categoryLabel: "Alivio Lumbar", zone: "L4–L5, L5–S1", duration: "8–10 min", benefit: "Alivio suave de lumbar y piriforme", description: "Flexiones alternas de rodilla liberan isquiotibiales tensos manteniendo la pelvis neutra.", steps: ["Recuéstese sujetando el carro superior.", "Deslice un talón hasta doblar la rodilla a 90°.", "Mantenga 5 respiraciones, baje y alterne."] },
    "hamstring-pelvic-stretch": { title: "Tracción de Isquiotibiales y Pelvis", categoryLabel: "Alivio Lumbar", zone: "Cadena Posterior y SI", duration: "8 min", benefit: "Alarga isquiotibiales sin curvar la espalda", description: "Apoya la columna en el pino mientras libera la musculatura posterior tensa.", steps: ["Acerque suavemente las rodillas al pecho.", "Extienda talones cómodamente hacia arriba.", "Descienda lento en 4 segundos."] },
    "lumbar-axial-extension": { title: "Liberación de Psoas y Flexores Boca Abajo", categoryLabel: "Alivio Lumbar", zone: "Lumbar y Flexores de Cadera", duration: "6–8 min", benefit: "Libera tensión del psoas tras sentarse", description: "Pulsos suaves boca abajo despiertan estabilizadores profundos y alargan flexores.", steps: ["Recuéstese boca abajo sujetando el carro.", "Doble una rodilla a 90°.", "Realice microelevaciones de 1 cm sin girar la cadera."] },
    "lumbar-lordosis-roll": { title: "Soporte de Curvatura Lumbar Natural", categoryLabel: "Alivio Lumbar", zone: "Arco L1–L5", duration: "6–8 min", benefit: "Restaura el arco lumbar cómodo", description: "Combine ángulo bajo con una toalla enrollada para apoyar la curva natural.", steps: ["Coloque soporte suave bajo la curva lumbar.", "Apoye manos suavemente en los agarres.", "Respire con calma durante 6 minutos."] },
    "lordosis-passive-traction": { title: "Reposo y Reinicio Post-Sesión", categoryLabel: "Alivio Lumbar", zone: "Columna Completa", duration: "3–5 min", benefit: "Calma el sistema nervioso y sella el alivio", description: "Cierre cada sesión con 3–5 minutos de respiración relajada a ángulo bajo.", steps: ["Suelte tensión de hombros y mandíbula.", "Inhale 4 s y exhale 6 s suavemente.", "Gire de costado antes de levantarse."] },
    "glisson-cervical-neutral": { title: "Descarga Cervical con Lazo de Glisson", categoryLabel: "Cervical y Espalda Alta", zone: "Cuello C1–C7", duration: "5–8 min", benefit: "Alivia cuello tecnológico y tensión superior", description: "Usa el arnés acolchado incluido a un ángulo ultra suave de 8°–12°.", steps: ["Ajuste la cinta bajo mentón y nuca.", "Enganche el mosquetón a 8°–10°.", "Relaje totalmente el cuello sin giros bruscos."] },
    "cervical-traction-incline": { title: "Liberación Torácica y Escapular", categoryLabel: "Cervical y Espalda Alta", zone: "C6–T4 y Hombros", duration: "5–7 min", benefit: "Contrarresta encorvamiento por laptop", description: "El estiramiento superior abre el pecho y alivia la fatiga entre omóplatos.", steps: ["Sujete ambos agarres altos por igual.", "Deje deslizar el torso 2 cm suavemente.", "Expanda el pecho en cada inhalación."] },
    "thoracic-opening-stretch": { title: "Apertura Torácica y Costal", categoryLabel: "Cervical y Espalda Alta", zone: "T1–T12 y Pecho", duration: "5–8 min", benefit: "Mejora postura y profundidad respiratoria", description: "La flexión del pino apoya la espalda media mientras los brazos se abren en Y.", steps: ["Centre la espalda media en la tabla.", "Abra los brazos en Y suavemente.", "Mantenga 10 respiraciones amplias."] },
    "latissimus-girdle-traction": { title: "Estiramiento de Dorsales y Cintura Escapular", categoryLabel: "Cervical y Espalda Alta", zone: "Dorsales y Fascia Lumbar", duration: "6–8 min", benefit: "Descarga dorsales tensos de gimnasio/natación", description: "Microflexiones laterales con brazos arriba liberan dorsales tensos.", steps: ["Sujete el carro con palmas abajo.", "Realice microinclinaciones laterales de costillas.", "Mantenga 15 segundos por lado."] },
    "alternating-leg-traction": { title: "Pedaleo de Core sin Carga Lumbar", categoryLabel: "Core Atlético", zone: "Core Profundo y Multífido", duration: "8–10 min", benefit: "Fuerza de core sin compresión lumbar", description: "Sustituye los abdominales en suelo por activación suave en tracción.", steps: ["Suba rodillas a 90° sujetando el carro.", "Alterne extensiones lentas de piernas.", "Mantenga la lumbar apoyada en el pino."] },
    "incline-glute-bridge": { title: "Puente de Glúteo Inclinado", categoryLabel: "Core Atlético", zone: "Glúteos, Isquios y SI", duration: "8 min", benefit: "Activa glúteos manteniendo la columna libre", description: "Fortalece la cadena posterior sin carga axial de barra.", steps: ["Apoye pies con rodillas dobladas.", "Eleve caderas presionando talones.", "Baje vértebra por vértebra."] },
    "abdominal-decompression-crunch": { title: "Encogimiento de Core sin Compresión", categoryLabel: "Core Atlético", zone: "Abdominales y Estabilizadores", duration: "8 min", benefit: "Fortalece el core sin cizalla discal", description: "Encogimientos cortos y controlados con apoyo continuo de la madera.", steps: ["Fije los pies con rodillas dobladas.", "Eleve omóplatos 7 cm de la tabla.", "Descienda suave inhalando."] },
    "incline-reverse-crunch": { title: "Rodillas al Pecho para Descompresión", categoryLabel: "Core Atlético", zone: "Unión Lumbosacra", duration: "7–10 min", benefit: "Alivia rigidez lumbar tras peso muerto", description: "Acercar rodillas amplía el espacio lumbar activando abdomen inferior.", steps: ["Sujete firmemente el carro superior.", "Acerque ambas rodillas al pecho.", "Pause 2 segundos y extienda suave."] },
    "glisson-carriage-suspension": { title: "Liberación Inversa Suave con Fundas", categoryLabel: "Core Atlético", zone: "Lumbar Baja y Caderas", duration: "4–6 min", benefit: "Alivio lumbar dirigido para atletas", description: "Variación atlética con fundas acolchadas a inclinación moderada — nunca 90°.", steps: ["Enganche talones en las fundas suaves.", "Reclínese suavemente sobre el pino.", "Mantenga ángulo moderado y regrese lento."] },
    "family-prone-extension": { title: "Alcance Postural Juvenil Supervisado", categoryLabel: "Familia y Jóvenes", zone: "Espalda Alta y Simetría", duration: "5–8 min", benefit: "Crea hábitos posturales equilibrados", description: "Estiramientos simétricos boca abajo fortalecen la postura sin impacto.", steps: ["Apoye el pecho en inclinación de 10°.", "Extienda ambos brazos simétricamente.", "Mantenga 3 s, respire y repita 8 veces."] },
    "family-ball-decompression": { title: "Rutina Lúdica con Pelota Blanda", categoryLabel: "Familia y Jóvenes", zone: "Eje Completo y Coordinación", duration: "6–8 min", benefit: "Hábito familiar divertido de movimiento", description: "Pelota blanda con padres para hacer amena la simetría postural.", steps: ["Recuéstese con rodillas dobladas.", "Pase la pelota sobre la cabeza simétricamente.", "Mantenga hombros nivelados."] },
    "family-home-lifestyle": { title: "Estación Espinal Diaria Multigeneracional", categoryLabel: "Familia y Jóvenes", zone: "Toda la Familia (6–85+)", duration: "10 min diarios", benefit: "Un solo equipo para cada generación", description: "Ajuste en 5 segundos para niños, padres, atletas y abuelos.", steps: ["Mueva el pasador a la altura del usuario.", "Elija ángulo cómodo (8°–12° niños/mayores, 15°–25° adultos).", "Disfrute 10 minutos diarios."] },
    "youth-paired-traction": { title: "Reinicio Juvenil de Mochila y Pantallas", categoryLabel: "Familia y Jóvenes", zone: "Torácica y Hombros", duration: "6–8 min", benefit: "Revierte hombros caídos por mochilas", description: "Estiramiento simétrico superior tras clases y estudio.", steps: ["Coloque ambas manos iguales en los agarres.", "Alargue la columna respirando profundo.", "Mantenga 30–45 s y repita."] },
    "spinal-alignment-supine": { title: "Alineación Propioceptiva Simétrica", categoryLabel: "Familia y Jóvenes", zone: "Simetría Postural", duration: "5–8 min", benefit: "Reentrena la sensación de postura recta", description: "Referencia táctil del pino recto para corregir el encorvamiento habitual.", steps: ["Alinee hombros, caderas y talones.", "Mantenga postura neutra 5 minutos.", "Traslade esa alineación al ponerse de pie."] },
  },
  fr: {
    "supine-spinal-elongation": { title: "Élongation Dorsale Complète", categoryLabel: "Confort Lombaire", zone: "Colonne Complète (L1–S1)", duration: "8–12 min", benefit: "Décharge axiale de base et confort discal", description: "Posture fondamentale Evminov centrée sur le pin souple en tenant le chariot haut.", steps: ["Saisissez les poignées hautes, épaules détendues.", "Allongez les jambes au centre de la planche.", "Respirez profondément et fléchissez les chevilles."] },
    "lumbar-single-leg-lift": { title: "Glissé Lombaire & Sciatique Unilatéral", categoryLabel: "Confort Lombaire", zone: "L4–L5, L5–S1", duration: "8–10 min", benefit: "Relâchement doux lombaires & piriforme", description: "Plier alternativement un genou détend les ischios tout en gardant le bassin neutre.", steps: ["Allongez-vous en tenant le chariot.", "Glissez un talon jusqu'à 90° de flexion.", "Tenez 5 respirations, abaissez et alternez."] },
    "hamstring-pelvic-stretch": { title: "Traction Ischio-Jambiers & Bassin", categoryLabel: "Confort Lombaire", zone: "Chaîne Postérieure & SI", duration: "8 min", benefit: "Allonge les ischios sans arrondir le dos", description: "Soutient la colonne sur le bois tout en libérant l'arrière des jambes.", steps: ["Ramenez doucement les genoux vers la poitrine.", "Tendez les talons vers le haut sans forcer.", "Redescendez lentement en 4 secondes."] },
    "lumbar-axial-extension": { title: "Relâchement du Psoas sur le Ventre", categoryLabel: "Confort Lombaire", zone: "Lombaires & Fléchisseurs", duration: "6–8 min", benefit: "Libère le psoas raccourci par la chaise", description: "Micro-impulsions ventrales activant les stabilisateurs profonds.", steps: ["Allongez-vous sur le ventre en tenant le chariot.", "Pliez un genou à 90°.", "Micro-élévations d'1 cm sans basculer la hanche."] },
    "lumbar-lordosis-roll": { title: "Soutien de la Courbure Lombaire", categoryLabel: "Confort Lombaire", zone: "Arche L1–L5", duration: "6–8 min", benefit: "Restaure la lordose naturelle confortable", description: "Associe faible angle et petite serviette roulée sous les lombaires.", steps: ["Placez le soutien doux sous le bas du dos.", "Posez les mains légèrement sur les poignées.", "Respirez calmement 6 minutes."] },
    "lordosis-passive-traction": { title: "Repos & Stabilisation Post-Séance", categoryLabel: "Confort Lombaire", zone: "Colonne Complète", duration: "3–5 min", benefit: "Apaise le système nerveux et fixe le gain", description: "Terminez chaque séance par 3–5 minutes de respiration détendue.", steps: ["Relâchez épaules et mâchoire.", "Inspirez 4 s et expirez 6 s.", "Roulez sur le côté avant de vous lever."] },
    "glisson-cervical-neutral": { title: "Décharge Cervicale Boucle de Glisson", categoryLabel: "Nuque & Haut du Dos", zone: "Nuque C1–C7", duration: "5–8 min", benefit: "Soulage tech-neck et tensions hautes", description: "Utilise le harnais coton inclus à un angle ultra-doux de 8°–12°.", steps: ["Ajustez la boucle sous menton et occiput.", "Clipsez le mousqueton à 8°–10°.", "Détendez totalement la nuque sans tourner la tête."] },
    "cervical-traction-incline": { title: "Relâchement Thoracique & Scapulaire", categoryLabel: "Nuque & Haut du Dos", zone: "C6–T4 & Épaules", duration: "5–7 min", benefit: "Inverse le dos voûté sur ordinateur", description: "L'étirement bras levés ouvre le thorax et soulage entre les omoplates.", steps: ["Tenez les poignées hautes symétriquement.", "Laissez le buste glisser de 2 cm.", "Ouvrez les côtes à chaque inspiration."] },
    "thoracic-opening-stretch": { title: "Ouverture Thoracique & Costale", categoryLabel: "Nuque & Haut du Dos", zone: "T1–T12 & Poitrine", duration: "5–8 min", benefit: "Améliore posture et amplitude respiratoire", description: "Soutient le milieu du dos pendant l'ouverture des bras en Y.", steps: ["Centrez le milieu du dos sur le pin.", "Ouvrez doucement les bras en Y.", "Tenez 10 respirations profondes."] },
    "latissimus-girdle-traction": { title: "Étirement Grands Dorsaux & Épaules", categoryLabel: "Nuque & Haut du Dos", zone: "Dorsaux & Fascia Lombaire", duration: "6–8 min", benefit: "Décharge les dorsaux tendus des sportifs", description: "Micro-inclinaisons latérales bras levés libérant les dorsaux.", steps: ["Saisissez le chariot paumes vers le bas.", "Micro-flexions latérales des côtes.", "Tenez 15 secondes par côté."] },
    "alternating-leg-traction": { title: "Pédalage Gainage Sans Compression", categoryLabel: "Gainage Sportif", zone: "Core Profond & Multifide", duration: "8–10 min", benefit: "Gainage fort sans charge lombaire", description: "Remplace les abdos au sol par un pédalage fluide en traction.", steps: ["Genoux à 90° en tenant le chariot.", "Alternez des extensions lentes de jambes.", "Gardez les lombaires plaquées au pin."] },
    "incline-glute-bridge": { title: "Pont Fessier Incliné", categoryLabel: "Gainage Sportif", zone: "Fessiers, Ischios & SI", duration: "8 min", benefit: "Active les fessiers colonne déchargée", description: "Renforce la chaîne postérieure sans compression de barre.", steps: ["Pieds à plat, genoux fléchis.", "Poussez sur les talons pour lever le bassin.", "Redescendez vertèbre par vertèbre."] },
    "abdominal-decompression-crunch": { title: "Enroulé Core Zéro Compression", categoryLabel: "Gainage Sportif", zone: "Abdominaux & Stabilisateurs", duration: "8 min", benefit: "Renforce le tronc sans cisaillement discal", description: "Petits relevés contrôlés avec soutien continu sur le bois.", steps: ["Calez les pieds genoux fléchis.", "Décollez les omoplates de 7 cm.", "Redescendez doucement en inspirant."] },
    "incline-reverse-crunch": { title: "Genoux-Poitrine Décompression", categoryLabel: "Gainage Sportif", zone: "Charnière Lombo-Sacrée", duration: "7–10 min", benefit: "Soulage le bas du dos après soulevé de terre", description: "Ouvre l'espace lombaire inférieur tout en engageant le bas du ventre.", steps: ["Tenez fermement le chariot haut.", "Ramenez les deux genoux vers la poitrine.", "Pause 2 s puis allongez doucement."] },
    "glisson-carriage-suspension": { title: "Décharge Inversée Douce Manchons", categoryLabel: "Gainage Sportif", zone: "Bas du Dos & Hanches", duration: "4–6 min", benefit: "Relâchement ciblé pour sportifs", description: "Variante athlétique modérée avec manchons doux — jamais à 90°.", steps: ["Glissez les talons dans les manchons doux.", "Allongez-vous doucement sur le pin.", "Gardez un angle modéré et revenez lentement."] },
    "family-prone-extension": { title: "Extension Posturale Jeunes Supervisée", categoryLabel: "Famille & Jeunes", zone: "Haut du Dos & Symétrie", duration: "5–8 min", benefit: "Construit une posture équilibrée", description: "Extensions symétriques sur le ventre sans impact articulaire.", steps: ["Poitrine à plat à 10° d'inclinaison.", "Allongez les deux bras devant symétriquement.", "Tenez 3 s, répétez 8 fois."] },
    "family-ball-decompression": { title: "Routine Ludique avec Balle Souple", categoryLabel: "Famille & Jeunes", zone: "Axe Complet & Coordination", duration: "6–8 min", benefit: "Habitude familiale motivante", description: "Jeu de balle souple parent-enfant rendant la posture amusante.", steps: ["Allongé sur le dos, genoux fléchis.", "Passez la balle au-dessus de la tête.", "Gardez les épaules bien alignées."] },
    "family-home-lifestyle": { title: "Station Quotidienne Multi-Générations", categoryLabel: "Famille & Jeunes", zone: "Toute la Famille (6–85+)", duration: "10 min/jour", benefit: "Un seul appareil pour toute la maison", description: "Réglage en 5 secondes pour enfants, parents, sportifs et seniors.", steps: ["Ajustez la goupille à la taille.", "Choisissez l'angle (8°–12° enfants/seniors, 15°–25° adultes).", "Profitez de 10 min de détente."] },
    "youth-paired-traction": { title: "Reset Cartable & Écrans Ados", categoryLabel: "Famille & Jeunes", zone: "Thoracique & Épaules", duration: "6–8 min", benefit: "Inverse les épaules voûtées", description: "Étirement symétrique bras levés après l'école.", steps: ["Mains placées également sur les poignées.", "Allongez la colonne en respirant.", "Tenez 30–45 s puis recommencez."] },
    "spinal-alignment-supine": { title: "Alignement Proprioceptif Symétrique", categoryLabel: "Famille & Jeunes", zone: "Symétrie Posturale", duration: "5–8 min", benefit: "Rééduque le repère du dos droit", description: "Repère tactile sur le pin plat contre le dos rond.", steps: ["Alignez épaules, hanches et talons.", "Tenez la posture neutre 5 minutes.", "Conservez cet alignement debout."] },
  },
  uk: {
    "supine-spinal-elongation": { title: "Базове Подовження на Спині", categoryLabel: "Поперек", zone: "Увесь Хребет (L1–S1)", duration: "8–12 хв", benefit: "Базове осьове розвантаження та комфорт дисків", description: "Фундаментальна поза Євмінова: лежачи по центру пружної сосни з легким хватом за верхню каретку.", steps: ["Візьміться за верхні ручки з розслабленими плечима.", "Плавно витягніть ноги по центру дошки.", "Дихайте глибоко в нижні ребра та повільно рухайте стопами."] },
    "lumbar-single-leg-lift": { title: "Почергове Ковзання при Ішіасі", categoryLabel: "Поперек", zone: "L4–L5, L5–S1", duration: "8–10 хв", benefit: "М'яке розслаблення попереку та сідниць", description: "Почергове згинання коліна знімає натяг задньої поверхні стегна при нейтральному тазі.", steps: ["Ляжте на спину, тримаючись за каретку.", "Підтягніть одну п'яту до кута 90° у коліні.", "Затримайтесь на 5 вдихів, опустіть і змініть ногу."] },
    "hamstring-pelvic-stretch": { title: "Розтяжка Стегна та Вирівнювання Таза", categoryLabel: "Поперек", zone: "Задній Ланцюг та Крижі", duration: "8 хв", benefit: "Подовжує біцепс стегна без округлення спини", description: "Підтримує хребет на дереві, одночасно знімаючи напругу задньої поверхні ніг.", steps: ["М'яко підтягніть коліна до грудей.", "Плавно витягніть п'яти вгору без напруги.", "Повільно опустіть за 4 секунди."] },
    "lumbar-axial-extension": { title: "Розслаблення Псоаса на Животі", categoryLabel: "Поперек", zone: "Поперек та Згиначі Стегна", duration: "6–8 хв", benefit: "Знімає сидячу скутість згиначів стегна", description: "Малоамплітудні імпульси на животі пробуджують глибокі стабілізатори попереку.", steps: ["Ляжте на живіт, зручно тримаючись за каретку.", "Зігніть одне коліно під 90°.", "Виконуйте мікропідйоми на 1 см без перекосу таза."] },
    "lumbar-lordosis-roll": { title: "Підтримка Природного Лордозу", categoryLabel: "Поперек", zone: "Поперекова Дуга L1–L5", duration: "6–8 хв", benefit: "Відновлює комфортний поперековий вигин", description: "Поєднуйте малий кут із невеликим валиком під природний вигин попереку.", steps: ["Покладіть м'який валик під поперек.", "Легко покладіть руки на верхні ручки.", "Спокійно дихайте 6 хвилин."] },
    "lordosis-passive-traction": { title: "Завершальний Відпочинок і Фіксація", categoryLabel: "Поперек", zone: "Увесь Хребет", duration: "3–5 хв", benefit: "Заспокоює нервову систему та закріплює ефект", description: "Завершуйте кожне заняття 3–5 хвилинами повного розслаблення під малим кутом.", steps: ["Зніміть напругу з плечей та щелепи.", "Робіть спокійні вдихи на 4 с і видихи на 6 с.", "Обережно поверніться на бік перед підйомом."] },
    "glisson-cervical-neutral": { title: "Шийна Витяжка з Петлею Гліссона", categoryLabel: "Шия та Грудний", zone: "Шия C1–C7", duration: "5–8 хв", benefit: "Знімає «офісну шию» та верхню напругу", description: "Використовує м'яку бавовняну Петлю Гліссона з комплекту під кутом 8°–12°.", steps: ["Зафіксуйте м'яку петлю під підборіддям і потилицею.", "Прикріпіть карабін до верхньої опори на 8°–10°.", "Повністю розслабте шию без різких поворотів."] },
    "cervical-traction-incline": { title: "Зняття Напруги Між Лопатками", categoryLabel: "Шия та Грудний", zone: "C6–T4 та Плечі", duration: "5–7 хв", benefit: "Усуває сутулість від ноутбука", description: "Витягування за верхні ручки розкриває грудну фасцію та знімає втому між лопатками.", steps: ["Рівномірно візьміться за верхні ручки.", "Дозвольте тулубу плавно зміститися вниз на 2 см.", "Глибоко розкривайте грудну клітку на вдиху."] },
    "thoracic-opening-stretch": { title: "Розкриття Грудної Клітки та Ребер", categoryLabel: "Шия та Грудний", zone: "T1–T12 та Груди", duration: "5–8 хв", benefit: "Покращує поставу та глибину дихання", description: "Пружна сосна підтримує грудний відділ під час широкого розкриття рук.", steps: ["Розмістіть середину спини по центру дошки.", "М'яко розведіть руки у форму літери Y.", "Виконайте 10 повільних глибоких вдихів."] },
    "latissimus-girdle-traction": { title: "Розтяжка Найширших М'язів і Плечей", categoryLabel: "Шия та Грудний", zone: "Найширші та Фасція", duration: "6–8 хв", benefit: "Розвантажує затиснуті м'язи після залу/плавання", description: "Мікронахили ребер у сторони звільняють найширші м'язи, що тягнуть поперек.", steps: ["Візьміться за каретку долонями вниз.", "Виконуйте легкі бокові мікронахили ребер.", "Затримайтесь по 15 секунд на кожен бік."] },
    "alternating-leg-traction": { title: "«Велосипед» для Кору без Компресії", categoryLabel: "Спортивний Кор", zone: "Глибокий Кор", duration: "8–10 хв", benefit: "Сильний кор без навантаження на диски", description: "Замінює скручування на підлозі плавною активацією преса під час витяжки.", steps: ["Підніміть коліна до 90°, тримаючись за каретку.", "Почергово плавно випрямляйте ноги вперед.", "Тримайте поперек притиснутим до дошки."] },
    "incline-glute-bridge": { title: "Похилий Сідничний Місток", categoryLabel: "Спортивний Кор", zone: "Сідниці, Стегна та Таз", duration: "8 хв", benefit: "Вмикає сідниці без осьового тиску", description: "Зміцнює задній ланцюг без компресії від штанги.", steps: ["Поставте стопи на дошку, коліна зігнуті.", "Відштовхніться п'ятами й плавно підніміть таз.", "Опускайтеся хребець за хребцем."] },
    "abdominal-decompression-crunch": { title: "Скручування Кору без Компресії", categoryLabel: "Спортивний Кор", zone: "Прес та Стабілізатори", duration: "8 хв", benefit: "Тренує прес без зсуву дисків", description: "Контрольовані короткі підйоми з підтримкою спини на пружному дереві.", steps: ["Зафіксуйте стопи зі злегка зігнутими колінами.", "Відірвіть лопатки на 7 см від дошки.", "Плавно опустіться на вдиху."] },
    "incline-reverse-crunch": { title: "Підтягування Колін до Грудей", categoryLabel: "Спортивний Кор", zone: "Попереково-Крижовий Відділ", duration: "7–10 хв", benefit: "Знімає скутість після станової тяги", description: "Повільне підтягування колін розширює проміжки в нижньому попереку.", steps: ["Міцно тримайтеся за верхню каретку.", "Плавно підтягніть обидва коліна до грудей.", "Пауза 2 секунди, потім м'яке розгинання."] },
    "glisson-carriage-suspension": { title: "М'яка Зворотна Витяжка з Манжетами", categoryLabel: "Спортивний Кор", zone: "Нижній Поперек та Стегна", duration: "4–6 хв", benefit: "Прицільне розвантаження для атлетів", description: "Спортивна варіація з м'якими манжетами на помірному куті — без 90° вису.", steps: ["Зафіксуйте п'яти в м'яких манжетах.", "Плавно відкиньтеся вздовж дошки.", "Тримайте помірний кут і повільно повертайтесь."] },
    "family-prone-extension": { title: "Дитяче Розгинання Постави на Животі", categoryLabel: "Родина та Діти", zone: "Верхня Спина та Симетрія", duration: "5–8 хв", benefit: "Формує звичку рівної дитячої постави", description: "Симетричні потягування руками на животі без навантаження на суглоби.", steps: ["Ляжте грудьми на малий кут 10°.", "Симетрично витягніть обидві руки вперед.", "Тримайте 3 секунди, повторіть 8 разів."] },
    "family-ball-decompression": { title: "Ігрова Координація з М'яким М'ячем", categoryLabel: "Родина та Діти", zone: "Уся Вісь та Координація", duration: "6–8 хв", benefit: "Захоплива сімейна звичка руху", description: "Легкий м'яч із батьками робить симетричні вправи веселими для дітей.", steps: ["Ляжте на спину із зігнутими колінами.", "Симетрично передавайте м'яч над головою.", "Тримайте плечі на одному рівні."] },
    "family-home-lifestyle": { title: "Щоденна Сімейна Станція Поколінь", categoryLabel: "Родина та Діти", zone: "Уся Родина (6–85+)", duration: "10 хв щодня", benefit: "Один тренажер для кожного члена родини", description: "Налаштування за 5 секунд під дітей, батьків, атлетів та дідусів.", steps: ["Переставте штифт каретки під зріст.", "Оберіть комфортний кут (8°–12° діти/старші, 15°–25° дорослі).", "Насолоджуйтесь 10 хвилинами турботи про спину."] },
    "youth-paired-traction": { title: "Ресет після Шкільного Рюкзака та Екранів", categoryLabel: "Родина та Діти", zone: "Грудний Відділ та Плечі", duration: "6–8 хв", benefit: "Виправляє шкільну сутулість", description: "Симетричне потягування руками після уроків та домашніх завдань.", steps: ["Покладіть обидві руки симетрично на ручки.", "Подовжуйте спину зі спокійним диханням.", "Тримайте 30–45 секунд, відпочиньте, повторіть."] },
    "spinal-alignment-supine": { title: "Симетричне Вирівнювання Осі Тіла", categoryLabel: "Родина та Діти", zone: "Симетрія Постави", duration: "5–8 хв", benefit: "Повертає мозку відчуття рівної спини", description: "Тактильний орієнтир на рівній сосні перевчає звичну сутулість.", steps: ["Вирівняйте плечі, таз і п'яти на дошці.", "Утримуйте нейтральне положення 5 хвилин.", "Перенесіть це відчуття в положення стоячи."] },
  },
  ru: {
    "supine-spinal-elongation": { title: "Базовое Удлинение на Спине", categoryLabel: "Поясница", zone: "Весь Позвоночник (L1–S1)", duration: "8–12 мин", benefit: "Базовая осевая разгрузка и комфорт дисков", description: "Фундаментальная поза Евминова: лёжа по центру упругой сосны с мягким хватом за верхнюю каретку.", steps: ["Возьмитесь за верхние рукояти с расслабленными плечами.", "Плавно вытяните ноги по центру доски.", "Дышите глубоко в нижние рёбра и медленно двигайте стопами."] },
    "lumbar-single-leg-lift": { title: "Поочерёдное Скольжение при Ишиасе", categoryLabel: "Поясница", zone: "L4–L5, L5–S1", duration: "8–10 мин", benefit: "Мягкое расслабление поясницы и ягодиц", description: "Поочерёдное сгибание колена снимает натяжение бицепса бедра при нейтральном тазе.", steps: ["Лягте на спину, держась за каретку.", "Подтяните одну пятку до угла 90° в колене.", "Задержитесь на 5 вдохов, опустите и смените ногу."] },
    "hamstring-pelvic-stretch": { title: "Растяжка Бедра и Выравнивание Таза", categoryLabel: "Поясница", zone: "Задняя Цепь и Крестец", duration: "8 мин", benefit: "Удлиняет бицепс бедра без округления спины", description: "Поддерживает позвоночник на дереве, снимая напряжение задней поверхности ног.", steps: ["Мягко подтяните колени к груди.", "Плавно вытяните пятки вверх без напряжения.", "Медленно опустите за 4 секунды."] },
    "lumbar-axial-extension": { title: "Расслабление Псоаса на Животе", categoryLabel: "Поясница", zone: "Поясница и Сгибатели Бедра", duration: "6–8 мин", benefit: "Снимает сидячую скованность сгибателей бедра", description: "Малоамплитудные импульсы на животе пробуждают глубокие стабилизаторы поясницы.", steps: ["Лягте на живот, удобно держась за каретку.", "Согните одно колено под 90°.", "Выполняйте микроподъёмы на 1 см без перекоса таза."] },
    "lumbar-lordosis-roll": { title: "Поддержка Естественного Лордоза", categoryLabel: "Поясница", zone: "Поясничная Дуга L1–L5", duration: "6–8 мин", benefit: "Восстанавливает комфортный поясничный изгиб", description: "Сочетайте малый угол с небольшим валиком под естественный изгиб поясницы.", steps: ["Положите мягкий валик под поясницу.", "Легко положите руки на верхние рукояти.", "Спокойно дышите 6 минут."] },
    "lordosis-passive-traction": { title: "Завершающий Отдых и Фиксация", categoryLabel: "Поясница", zone: "Весь Позвоночник", duration: "3–5 мин", benefit: "Успокаивает нервную систему и закрепляет эффект", description: "Завершайте каждое занятие 3–5 минутами полного расслабления под малым углом.", steps: ["Снимите напряжение с плеч и челюсти.", "Делайте спокойные вдохи на 4 с и выдохи на 6 с.", "Аккуратно повернитесь на бок перед подъёмом."] },
    "glisson-cervical-neutral": { title: "Шейная Вытяжка с Петлёй Глиссона", categoryLabel: "Шея и Грудной", zone: "Шея C1–C7", duration: "5–8 мин", benefit: "Снимает «офисную шею» и верхнее напряжение", description: "Использует мягкую хлопковую Петлю Глиссона из комплекта под углом 8°–12°.", steps: ["Зафиксируйте мягкую петлю под подбородком и затылком.", "Прикрепите карабин к верхней опоре на 8°–10°.", "Полностью расслабьте шею без резких поворотов."] },
    "cervical-traction-incline": { title: "Снятие Напряжения Между Лопатками", categoryLabel: "Шея и Грудной", zone: "C6–T4 и Плечи", duration: "5–7 мин", benefit: "Устраняет сутулость от ноутбука", description: "Вытяжение за верхние рукояти раскрывает грудную фасцию и снимает усталость между лопатками.", steps: ["Равномерно возьмитесь за верхние рукояти.", "Позвольте корпусу плавно сместиться вниз на 2 см.", "Глубоко раскрывайте грудную клетку на вдохе."] },
    "thoracic-opening-stretch": { title: "Раскрытие Грудной Клетки и Рёбер", categoryLabel: "Шея и Грудной", zone: "T1–T12 и Грудь", duration: "5–8 мин", benefit: "Улучшает осанку и глубину дыхания", description: "Упругая сосна поддерживает грудной отдел во время широкого раскрытия рук.", steps: ["Расположите середину спины по центру доски.", "Мягко разведите руки в форму буквы Y.", "Выполните 10 медленных глубоких вдохов."] },
    "latissimus-girdle-traction": { title: "Растяжка Широчайших и Плеч", categoryLabel: "Шея и Грудной", zone: "Широчайшие и Фасция", duration: "6–8 мин", benefit: "Разгружает зажатые мышцы после зала/плавания", description: "Микронаклоны рёбер в стороны освобождают широчайшие мышцы, тянущие поясницу.", steps: ["Возьмитесь за каретку ладонями вниз.", "Выполняйте лёгкие боковые микронаклоны рёбер.", "Задержитесь по 15 секунд на каждую сторону."] },
    "alternating-leg-traction": { title: "«Велосипед» для Кора без Компрессии", categoryLabel: "Спортивный Кор", zone: "Глубокий Кор", duration: "8–10 мин", benefit: "Сильный кор без нагрузки на диски", description: "Заменяет скручивания на полу плавной активацией пресса во время вытяжки.", steps: ["Поднимите колени до 90°, держась за каретку.", "Поочерёдно плавно выпрямляйте ноги вперёд.", "Держите поясницу прижатой к доске."] },
    "incline-glute-bridge": { title: "Наклонный Ягодичный Мостик", categoryLabel: "Спортивный Кор", zone: "Ягодицы, Бёдра и Таз", duration: "8 мин", benefit: "Включает ягодицы без осевого давления", description: "Укрепляет заднюю цепь без компрессии от штанги.", steps: ["Поставьте стопы на доску, колени согнуты.", "Оттолкнитесь пятками и плавно поднимите таз.", "Опускайтесь позвонок за позвонком."] },
    "abdominal-decompression-crunch": { title: "Скручивания Кора без Компрессии", categoryLabel: "Спортивный Кор", zone: "Пресс и Стабилизаторы", duration: "8 мин", benefit: "Тренирует пресс без сдвига дисков", description: "Контролируемые короткие подъёмы с поддержкой спины на упругом дереве.", steps: ["Зафиксируйте стопы со слегка согнутыми коленями.", "Оторвите лопатки на 7 см от доски.", "Плавно опуститесь на вдохе."] },
    "incline-reverse-crunch": { title: "Подтягивание Коленей к Груди", categoryLabel: "Спортивный Кор", zone: "Пояснично-Крестцовый Отдел", duration: "7–10 мин", benefit: "Снимает скованность после становой тяги", description: "Медленное подтягивание коленей расширяет промежутки в нижней пояснице.", steps: ["Крепко держитесь за верхнюю каретку.", "Плавно подтяните оба колена к груди.", "Пауза 2 секунды, затем мягкое разгибание."] },
    "glisson-carriage-suspension": { title: "Мягкая Обратная Вытяжка с Манжетами", categoryLabel: "Спортивный Кор", zone: "Нижняя Поясница и Бёдра", duration: "4–6 мин", benefit: "Прицельная разгрузка для атлетов", description: "Спортивная вариация с мягкими манжетами на умеренном угле — без 90° виса.", steps: ["Зафиксируйте пятки в мягких манжетах.", "Плавно откиньтесь вдоль доски.", "Держите умеренный угол и медленно возвращайтесь."] },
    "family-prone-extension": { title: "Детское Разгибание Осанки на Животе", categoryLabel: "Семья и Дети", zone: "Верхняя Спина и Симметрия", duration: "5–8 мин", benefit: "Формирует привычку ровной детской осанки", description: "Симметричные потягивания руками на животе без нагрузки на суставы.", steps: ["Лягте грудью на малый угол 10°.", "Симметрично вытяните обе руки вперёд.", "Держите 3 секунды, повторите 8 раз."] },
    "family-ball-decompression": { title: "Игровая Координация с Мягким Мячом", categoryLabel: "Семья и Дети", zone: "Вся Ось и Координация", duration: "6–8 мин", benefit: "Увлекательная семейная привычка движения", description: "Лёгкий мяч с родителями делает симметричные упражнения весёлыми для детей.", steps: ["Лягте на спину с согнутыми коленями.", "Симметрично передавайте мяч над головой.", "Держите плечи на одном уровне."] },
    "family-home-lifestyle": { title: "Ежедневная Семейная Станция Поколений", categoryLabel: "Семья и Дети", zone: "Вся Семья (6–85+)", duration: "10 мин ежедневно", benefit: "Один тренажёр для каждого члена семьи", description: "Настройка за 5 секунд под детей, родителей, атлетов и бабушек.", steps: ["Переставьте штифт каретки под рост.", "Выберите комфортный угол (8°–12° дети/старшие, 15°–25° взрослые).", "Наслаждайтесь 10 минутами заботы о спине."] },
    "youth-paired-traction": { title: "Ресет после Школьного Рюкзака и Экранов", categoryLabel: "Семья и Дети", zone: "Грудной Отдел и Плечи", duration: "6–8 мин", benefit: "Исправляет школьную сутулость", description: "Симметричное потягивание руками после уроков и домашних заданий.", steps: ["Положите обе руки симметрично на рукояти.", "Удлиняйте спину со спокойным дыханием.", "Держите 30–45 секунд, отдохните, повторите."] },
    "spinal-alignment-supine": { title: "Симметричное Выравнивание Оси Тела", categoryLabel: "Семья и Дети", zone: "Симметрия Осанки", duration: "5–8 мин", benefit: "Возвращает мозгу ощущение ровной спины", description: "Тактильный ориентир на ровной сосне переучивает привычную сутулость.", steps: ["Выровняйте плечи, таз и пятки на доске.", "Удерживайте нейтральное положение 5 минут.", "Перенесите это ощущение в положение стоя."] },
  },
  de: {
    "supine-spinal-elongation": { title: "Vollständige Streckung in Rückenlage", categoryLabel: "Lenden-Entlastung", zone: "Gesamte Wirbelsäule (L1–S1)", duration: "8–12 Min.", benefit: "Grundlegende axiale Entlastung & Bandscheibenkomfort", description: "Grundhaltung nach Evminov: mittig auf der federnden Kiefer liegen und locker die oberen Schlittengriffe halten.", steps: ["Greifen Sie die oberen Griffe mit entspannten Schultern.", "Strecken Sie die Beine sanft entlang der Mitte aus.", "Atmen Sie tief in die unteren Rippen und bewegen Sie langsam die Fußgelenke."] },
    "lumbar-single-leg-lift": { title: "Einseitiges Gleiten für Lenden & Ischias", categoryLabel: "Lenden-Entlastung", zone: "L4–L5, L5–S1", duration: "8–10 Min.", benefit: "Sanfte Entspannung für Lenden & Piriformis", description: "Abwechselndes Kniebeugen löst verspannte Oberschenkelrückseiten bei neutralem Becken.", steps: ["Legen Sie sich rücklings hin und halten Sie den Schlitten.", "Ziehen Sie eine Ferse bis 90° Kniebeugung heran.", "5 Atemzüge halten, langsam senken und Seite wechseln."] },
    "hamstring-pelvic-stretch": { title: "Oberschenkel- & Becken-Traktion", categoryLabel: "Lenden-Entlastung", zone: "Rückseite & ISG", duration: "8 Min.", benefit: "Dehnt die Beinrückseite ohne runden Rücken", description: "Stützt die Wirbelsäule auf dem Holz, während die hintere Muskelkette sanft nachgibt.", steps: ["Ziehen Sie beide Knie sanft Richtung Brust.", "Strecken Sie die Fersen bequem nach oben.", "Lassen Sie die Beine langsam in 4 Sekunden sinken."] },
    "lumbar-axial-extension": { title: "Psoas- & Hüftbeuger-Entlastung in Bauchlage", categoryLabel: "Lenden-Entlastung", zone: "Lenden & Hüftbeuger", duration: "6–8 Min.", benefit: "Löst verkürzte Hüftbeuger vom langen Sitzen", description: "Sanfte Mikroimpulse in Bauchlage aktivieren tiefe Lendenstabilisatoren und strecken die Hüftbeuger.", steps: ["Legen Sie sich bäuchlings hin und halten Sie den Schlitten.", "Beugen Sie ein Knie auf 90°.", "Führen Sie 1-cm-Mikrohebungen ohne Beckendrehung aus."] },
    "lumbar-lordosis-roll": { title: "Unterstützung der natürlichen Lendenlordose", categoryLabel: "Lenden-Entlastung", zone: "Lendenbogen L1–L5", duration: "6–8 Min.", benefit: "Fördert eine angenehme natürliche Lendenkurve", description: "Kombinieren Sie einen flachen Winkel mit einem kleinen gerollten Handtuch unter der Lende.", steps: ["Legen Sie eine weiche Rolle unter den unteren Rücken.", "Legen Sie die Hände locker an die oberen Griffe.", "Atmen Sie 6 Minuten lang ruhig und gleichmäßig."] },
    "lordosis-passive-traction": { title: "Abschlussruhe & Druckausgleich", categoryLabel: "Lenden-Entlastung", zone: "Gesamte Wirbelsäule", duration: "3–5 Min.", benefit: "Beruhigt das Nervensystem & festigt die Entlastung", description: "Beenden Sie jede Sitzung mit 3–5 Minuten entspannter Atmung in flacher Neigung.", steps: ["Lösen Sie jede Spannung aus Schultern und Kiefer.", "Atmen Sie 4 Sekunden ein und 6 Sekunden aus.", "Rollen Sie vor dem Aufstehen vorsichtig auf die Seite."] },
    "glisson-cervical-neutral": { title: "Nackenentlastung mit Glisson-Schlaufe", categoryLabel: "Nacken & Brustwirbel", zone: "Halswirbelsäule C1–C7", duration: "5–8 Min.", benefit: "Lindert Handy-Nacken & obere Verspannungen", description: "Nutzt die enthaltene weiche Baumwoll-Schlaufe bei ultrasanften 8°–12° Neigung.", steps: ["Legen Sie die gepolsterte Schlaufe unter Kinn und Hinterkopf an.", "Haken Sie den Karabiner bei 8°–10° ein.", "Entspannen Sie den Nacken vollständig ohne ruckartige Drehungen."] },
    "cervical-traction-incline": { title: "Schulterblatt- & Brustwirbel-Lockerung", categoryLabel: "Nacken & Brustwirbel", zone: "C6–T4 & Schultern", duration: "5–7 Min.", benefit: "Wirkt Laptop-Rundrücken entgegen", description: "Sanfter Zug an den oberen Griffen öffnet die Brustfaszie und entlastet zwischen den Schulterblättern.", steps: ["Greifen Sie beide oberen Griffe gleichmäßig.", "Lassen Sie den Oberkörper sanft 2 cm nach unten gleiten.", "Weiten Sie den Brustkorb bei jedem Einatmen."] },
    "thoracic-opening-stretch": { title: "Brustkorb- & Rippenöffnung", categoryLabel: "Nacken & Brustwirbel", zone: "T1–T12 & Brust", duration: "5–8 Min.", benefit: "Verbessert Haltung & Atemtiefe", description: "Die federnde Kiefer stützt die Brustwirbelsäule während einer weiten Y-Armöffnung.", steps: ["Zentrieren Sie den mittleren Rücken auf dem Board.", "Öffnen Sie beide Arme sanft in Y-Form.", "Halten Sie die Position für 10 tiefe Atemzüge."] },
    "latissimus-girdle-traction": { title: "Latissimus- & Schultergürtel-Dehnung", categoryLabel: "Nacken & Brustwirbel", zone: "Latissimus & Lendenfaszie", duration: "6–8 Min.", benefit: "Entlastet verspannte Rückenmuskeln nach Kraftsport/Schwimmen", description: "Sanfte Seitneigungen der Rippen mit erhobenen Armen lösen straffe Latissimus-Stränge.", steps: ["Halten Sie den Schlitten mit den Handflächen nach unten.", "Führen Sie kleine seitliche Rippenneigungen aus.", "Halten Sie jede Seite 15 Sekunden lang."] },
    "alternating-leg-traction": { title: "Rumpf-Radfahren ohne Lendenkompression", categoryLabel: "Athletik-Rumpf", zone: "Tiefer Rumpf & Multifidus", duration: "8–10 Min.", benefit: "Starker Rumpf ohne Bandscheibenbelastung", description: "Ersetzt Boden-Crunches durch kontrolliertes Bein-Gleiten in sanfter Traktion.", steps: ["Heben Sie die Knie auf 90° an und halten Sie den Schlitten.", "Strecken Sie abwechselnd langsam ein Bein aus.", "Halten Sie die Lende sanft am Holz angelehnt."] },
    "incline-glute-bridge": { title: "Geneigte Gesäßbrücke", categoryLabel: "Athletik-Rumpf", zone: "Gesäß, Beinrückseite & ISG", duration: "8 Min.", benefit: "Aktiviert die Gesäßmuskulatur bei entlasteter Wirbelsäule", description: "Kräftigt die hintere Kette ohne axiale Langhantel-Kompression.", steps: ["Stellen Sie die Füße bei gebeugten Knien flach auf.", "Drücken Sie über die Fersen die Hüfte kontrolliert hoch.", "Rollen Sie Wirbel für Wirbel langsam wieder ab."] },
    "abdominal-decompression-crunch": { title: "Kompressionsfreie Rumpf-Aktivierung", categoryLabel: "Athletik-Rumpf", zone: "Bauch & Stabilisatoren", duration: "8 Min.", benefit: "Trainiert den Rumpf ohne Scherkräfte auf die Bandscheiben", description: "Kurze, kontrollierte Anhebungen mit durchgehender Unterstützung des federnden Holzes.", steps: ["Fixieren Sie die Füße bei leicht gebeugten Knien.", "Heben Sie die Schulterblätter nur ca. 7 cm vom Board ab.", "Senken Sie beim Einatmen ruhig wieder ab."] },
    "incline-reverse-crunch": { title: "Knie-zur-Brust-Dekompression", categoryLabel: "Athletik-Rumpf", zone: "Lumbosakraler Übergang", duration: "7–10 Min.", benefit: "Löst Steifheit im unteren Rücken nach schwerem Kreuzheben", description: "Langsames Heranziehen der Knie öffnet den unteren Lendenraum und aktiviert die tiefe Bauchmuskulatur.", steps: ["Halten Sie den oberen Schlitten sicher fest.", "Ziehen Sie beide Knie ruhig Richtung Brust.", "2 Sekunden halten, dann sanft wieder ausstrecken."] },
    "glisson-carriage-suspension": { title: "Sanfte Umkehr-Entlastung mit Manschetten", categoryLabel: "Athletik-Rumpf", zone: "Unterer Rücken & Hüften", duration: "4–6 Min.", benefit: "Gezielte Lendenentlastung für Athleten", description: "Sportliche Variante mit gepolsterten Fußmanschetten in moderater Neigung – niemals 90°.", steps: ["Legen Sie die Fersen in die weichen Manschetten ein.", "Legen Sie sich kontrolliert entlang des Boards zurück.", "Bleiben Sie im moderaten Winkel und richten Sie sich langsam wieder auf."] },
    "family-prone-extension": { title: "Betreutes Haltungs-Strecken für Jugendliche", categoryLabel: "Familie & Jugend", zone: "Oberer Rücken & Symmetrie", duration: "5–8 Min.", benefit: "Fördert ausgeglichene Haltungsgewohnheiten", description: "Symmetrisches Strecken in Bauchlage stärkt die Haltung gelenkschonend ohne Stoßbelastung.", steps: ["Brust flach bei 10° Neigung auflegen.", "Beide Arme symmetrisch nach vorn strecken.", "3 Sekunden halten, ruhig atmen und 8× wiederholen."] },
    "family-ball-decompression": { title: "Spielerische Koordination mit Softball", categoryLabel: "Familie & Jugend", zone: "Gesamte Achse & Koordination", duration: "6–8 Min.", benefit: "Motivierende Bewegungsroutine für die Familie", description: "Ein leichter Ball macht symmetrisches Haltungstraining für Kinder spielerisch.", steps: ["In Rückenlage mit angewinkelten Knien hinlegen.", "Den Ball symmetrisch über dem Kopf übergeben.", "Schultern dabei gerade und eben halten."] },
    "family-home-lifestyle": { title: "Tägliche Mehrgenerationen-Station", categoryLabel: "Familie & Jugend", zone: "Ganze Familie (6–85+)", duration: "10 Min. täglich", benefit: "Ein einziges Gerät für jede Generation", description: "In 5 Sekunden anpassbar für Kinder, Eltern, Sportler und Großeltern.", steps: ["Schlittenstift auf die passende Körpergröße einstellen.", "Komfortablen Winkel wählen (8°–12° Kinder/Senioren, 15°–25° Erwachsene).", "10 ruhige Minuten für die Wirbelsäule genießen."] },
    "youth-paired-traction": { title: "Schulranzen- & Bildschirm-Reset", categoryLabel: "Familie & Jugend", zone: "Brustwirbel & Schultern", duration: "6–8 Min.", benefit: "Wirkt runden Schultern durch Ranzen entgegen", description: "Symmetrische Überkopf-Streckung nach Schule und Hausaufgaben.", steps: ["Beide Hände gleichmäßig an den Griffen platzieren.", "Wirbelsäule bei ruhiger Atmung sanft strecken.", "30–45 Sekunden halten, kurz pausieren und wiederholen."] },
    "spinal-alignment-supine": { title: "Symmetrische Körperachsen-Ausrichtung", categoryLabel: "Familie & Jugend", zone: "Haltungssymmetrie", duration: "5–8 Min.", benefit: "Schult das Gefühl für eine gerade Haltung", description: "Das gerade Kiefernholz dient als taktile Referenz gegen gewohntes Zusammensinken.", steps: ["Schultern, Hüften und Fersen gerade ausrichten.", "Neutrale Position 5 Minuten ruhig halten.", "Dieses gerade Gefühl anschließend ins Stehen mitnehmen."] },
  },
  pl: {
    "supine-spinal-elongation": { title: "Pełne Rozciąganie w Leżeniu na Plecach", categoryLabel: "Ulga dla Lędźwi", zone: "Cały Kręgosłup (L1–S1)", duration: "8–12 min", benefit: "Podstawowe odciążenie osiowe i komfort krążków", description: "Podstawowa pozycja na Profilaktorze Jewminowa: leżenie na osi sprężystej sosny karpackiej z lekkim chwytem górnej karetki.", steps: ["Chwyć górne uchwyty z rozluźnionymi barkami.", "Wyprostuj spokojnie nogi wzdłuż osi deski.", "Oddychaj głęboko do dolnych żeber i poruszaj łagodnie stopami."] },
    "lumbar-single-leg-lift": { title: "Naprzemienne Ślizgi Lędźwiowo-Kulszowe", categoryLabel: "Ulga dla Lędźwi", zone: "L4–L5, L5–S1", duration: "8–10 min", benefit: "Łagodne rozluźnienie lędźwi i mięśnia gruszkowatego", description: "Naprzemienne zginanie kolan rozluźnia tylną taśmę uda przy neutralnej miednicy.", steps: ["Połóż się na plecach, trzymając karetkę.", "Przesuń jedną piętę do zgięcia kolana pod kątem 90°.", "Wytrzymaj 5 oddechów, opuść i zmień stronę."] },
    "hamstring-pelvic-stretch": { title: "Trakcja Miednicy i Dwugłowych Uda", categoryLabel: "Ulga dla Lędźwi", zone: "Taśma Tylna i Stawy Krzyżowo-Biodrowe", duration: "8 min", benefit: "Wydłuża tył uda bez zaokrąglania pleców", description: "Podpiera kręgosłup na drewnianym panelu podczas łagodnego rozciągania nóg.", steps: ["Przyciągnij delikatnie kolana do klatki piersiowej.", "Unieś wygodnie pięty ku górze bez napięcia.", "Opuszczaj powoli przez 4 sekundy."] },
    "lumbar-axial-extension": { title: "Rozluźnienie Mięśnia Lędźwiowego na Brzuchu", categoryLabel: "Ulga dla Lędźwi", zone: "Lędźwie i Zginacze Bioder", duration: "6–8 min", benefit: "Rozluźnia przykurczone zginacze po pracy siedzącej", description: "Delikatne mikroruchy na brzuchu aktywują głębokie stabilizatory lędźwi.", steps: ["Połóż się na brzuchu, trzymając wygodnie karetkę.", "Zegnij jedno kolano do 90°.", "Wykonuj mikro-uniesienia na 1 cm bez skręcania miednicy."] },
    "lumbar-lordosis-roll": { title: "Wsparcie Naturalnej Lordozy Lędźwiowej", categoryLabel: "Ulga dla Lędźwi", zone: "Łuk Lędźwiowy L1–L5", duration: "6–8 min", benefit: "Wspiera komfortowy naturalny łuk lędźwi", description: "Połącz mały kąt nachylenia ze zwiniętym ręcznikiem pod naturalną krzywiznę lędźwi.", steps: ["Podłóż miękki wałek pod odcinek lędźwiowy.", "Oprzyj swobodnie dłonie na uchwytach.", "Oddychaj spokojnie przez 6 minut."] },
    "lordosis-passive-traction": { title: "Odpoczynek i Wyciszenie po Sesji", categoryLabel: "Ulga dla Lędźwi", zone: "Cały Kręgosłup", duration: "3–5 min", benefit: "Uspokaja układ nerwowy i utrwala ulgę", description: "Zakończ każdą sesję 3–5 minutami spokojnego oddechu przy niskim kącie.", steps: ["Rozluźnij barki i żuchwę.", "Wdychaj przez 4 s i wydychaj przez 6 s.", "Przed wstaniem ostrożnie obróć się na bok."] },
    "glisson-cervical-neutral": { title: "Odciążenie Szyi z Pętlą Glissona", categoryLabel: "Szyja i Odcinek Piersiowy", zone: "Odcinek Szyjny C1–C7", duration: "5–8 min", benefit: "Łagodzi napięcie szyi od ekranu i barków", description: "Wykorzystuje dołączoną bawełnianą pętlę Glissona pod bardzo łagodnym kątem 8°–12°.", steps: ["Dopasuj wyściełaną pętlę pod brodą i potylicą.", "Zaczep karabińczyk pod kątem 8°–10°.", "Całkowicie rozluźnij szyję bez gwałtownych skrętów."] },
    "cervical-traction-incline": { title: "Rozluźnienie Międzyłopatkowe i Piersiowe", categoryLabel: "Szyja i Odcinek Piersiowy", zone: "C6–T4 i Barki", duration: "5–7 min", benefit: "Przeciwdziała garbieniu się nad laptopem", description: "Delikatny chwyt górnych uchwytów otwiera klatkę i odciąża przestrzeń między łopatkami.", steps: ["Chwyć równomiernie oba górne uchwyty.", "Pozwól tułowiowi zsunąć się łagodnie o 2 cm.", "Rozszerzaj klatkę piersiową z każdym wdechem."] },
    "thoracic-opening-stretch": { title: "Otwarcie Klatki Piersiowej i Żeber", categoryLabel: "Szyja i Odcinek Piersiowy", zone: "T1–T12 i Klatka", duration: "5–8 min", benefit: "Poprawia postawę i głębokość oddechu", description: "Sprężysta sosna podpiera środkowe plecy podczas otwarcia ramion w literę Y.", steps: ["Wyśrodkuj środkowy odcinek pleców na desce.", "Rozłóż łagodnie ramiona w kształt litery Y.", "Wykonaj 10 spokojnych głębokich oddechów."] },
    "latissimus-girdle-traction": { title: "Rozciąganie Najszerszych Grzbietu i Barków", categoryLabel: "Szyja i Odcinek Piersiowy", zone: "Najszerszy Grzbietu i Powięź", duration: "6–8 min", benefit: "Odciąża spięte plecy po siłowni i pływaniu", description: "Delikatne boczne ugięcia żeber z uniesionymi rękami rozluźniają mięsień najszerszy.", steps: ["Chwyć karetkę dłońmi skierowanymi w dół.", "Wykonuj niewielkie boczne skłony żeber.", "Utrzymaj po 15 sekund na każdą stronę."] },
    "alternating-leg-traction": { title: "Rowerek Core bez Kompresji Lędźwi", categoryLabel: "Sportowy Core", zone: "Głęboki Core i Wielodzielny", duration: "8–10 min", benefit: "Silny core bez nacisku na krążki", description: "Zastępuje brzuszki na podłodze kontrolowaną pracą nóg podczas odciążenia.", steps: ["Unieś kolana do 90°, trzymając karetkę.", "Naprzemiennie prostuj powoli jedną nogę.", "Utrzymuj lędźwie przylegające do sosnowej płyty."] },
    "incline-glute-bridge": { title: "Pośladkowy Mostek pod Kątem", categoryLabel: "Sportowy Core", zone: "Pośladki, Tył Uda i SI", duration: "8 min", benefit: "Aktywuje pośladki przy odciążonym kręgosłupie", description: "Wzmacnia tylną taśmę bez osiowego obciążenia sztangą.", steps: ["Postaw stopy płasko przy ugiętych kolanach.", "Unieś biodra, naciskając piętami.", "Opuść kręgosłup kręg po kręgu."] },
    "abdominal-decompression-crunch": { title: "Aktywacja Brzucha Zero Kompresji", categoryLabel: "Sportowy Core", zone: "Brzuch i Stabilizatory", duration: "8 min", benefit: "Wzmacnia core bez sił ścinających", description: "Krótkie kontrolowane spięcia z pełnym podparciem pleców na desce.", steps: ["Oprzyj stopy przy lekko ugiętych kolanach.", "Unieś łopatki o 7 cm nad deskę.", "Opuść spokojnie na wdechu."] },
    "incline-reverse-crunch": { title: "Przyciąganie Kolan do Klatki (Odciążenie)", categoryLabel: "Sportowy Core", zone: "Połączenie Lędźwiowo-Krzyżowe", duration: "7–10 min", benefit: "Rozluźnia sztywność po ciężkim martwym ciągu", description: "Powolne przyciąganie kolan zwiększa przestrzeń w dolnym odcinku lędźwi.", steps: ["Trzymaj pewnie górną karetkę.", "Przyciągnij oba kolana spokojnie do klatki.", "Zatrzymaj na 2 sekundy i łagodnie wyprostuj."] },
    "glisson-carriage-suspension": { title: "Łagodna Odwrotna Dekompresja z Mankietami", categoryLabel: "Sportowy Core", zone: "Dolny Odcinek i Biodra", duration: "4–6 min", benefit: "Ukierunkowana ulga dla sportowców", description: "Wariant sportowy z miękkimi mankietami pod umiarkowanym kątem — nigdy 90°.", steps: ["Wsuń pięty w miękkie mankiety.", "Oprzyj się spokojnie wzdłuż deski.", "Utrzymaj umiarkowany kąt i wróć powoli."] },
    "family-prone-extension": { title: "Nadzorowane Wyprosty Postawy dla Młodzieży", categoryLabel: "Rodzina i Młodzież", zone: "Górne Plecy i Symetria", duration: "5–8 min", benefit: "Buduje symetryczne nawyki postawy", description: "Symetryczne sięganie w leżeniu na brzuchu wzmacnia postawę bez obciążeń stawów.", steps: ["Oprzyj klatkę na małym kącie 10°.", "Wyciągnij symetrycznie oba ramiona w przód.", "Utrzymaj 3 s, oddychaj i powtórz 8 razy."] },
    "family-ball-decompression": { title: "Zabawa Koordynacyjna z Miękką Piłką", categoryLabel: "Rodzina i Młodzież", zone: "Cała Oś i Koordynacja", duration: "6–8 min", benefit: "Angażujący rodzinny nawyk ruchowy", description: "Miękka piłka z rodzicem zamienia symetryczne ćwiczenia postawy w zabawę.", steps: ["Połóż się na plecach z ugiętymi kolanami.", "Podawaj piłkę symetrycznie nad głową.", "Utrzymuj barki na równym poziomie."] },
    "family-home-lifestyle": { title: "Codzienna Stacja Kręgosłupa dla Pokoleń", categoryLabel: "Rodzina i Młodzież", zone: "Cała Rodzina (6–85+)", duration: "10 min dziennie", benefit: "Jedno urządzenie dla każdego pokolenia", description: "Regulacja w 5 sekund dla dzieci, rodziców, sportowców i dziadków.", steps: ["Przestaw trzpień karetki do wzrostu.", "Wybierz wygodny kąt (8°–12° dzieci/seniorzy, 15°–25° dorośli).", "Poświęć 10 spokojnych minut dla pleców."] },
    "youth-paired-traction": { title: "Reset po Plecaku Szkolnym i Ekranach", categoryLabel: "Rodzina i Młodzież", zone: "Odcinek Piersiowy i Barki", duration: "6–8 min", benefit: "Koryguje zaokrąglone barki od plecaka", description: "Symetryczne rozciąganie nad głową po szkole i nauce.", steps: ["Ułóż obie dłonie równo na uchwytach.", "Wydłużaj kręgosłup spokojnym oddechem.", "Utrzymaj 30–45 s, odpocznij i powtórz."] },
    "spinal-alignment-supine": { title: "Symetryczne Wyrównanie Osi Ciała", categoryLabel: "Rodzina i Młodzież", zone: "Symetria Postawy", duration: "5–8 min", benefit: "Uczy odczucia wyprostowanej sylwetki", description: "Proste drewno sosnowe stanowi dotykowy punkt odniesienia przeciw garbieniu.", steps: ["Wyrównaj barki, biodra i pięty w jednej linii.", "Utrzymaj neutralną pozycję przez 5 minut.", "Przenieś to ustawienie do pozycji stojącej."] },
  },
  nl: {
    "supine-spinal-elongation": { title: "Volledige Ruglig-Verlenging", categoryLabel: "Onderrug Ontlasting", zone: "Gehele Wervelkolom (L1–S1)", duration: "8–12 min", benefit: "Basale axiale ontlasting & tussenwervelcomfort", description: "Basishouding op het Evminov-bord: gecentreerd liggen op het veerkrachtige Karpatisch grenen met losse greep aan de bovenste slede.", steps: ["Pak de bovenste handgrepen met ontspannen schouders.", "Strek de benen rustig langs het midden van het bord.", "Adem diep naar de onderste ribben en beweeg rustig de enkels."] },
    "lumbar-single-leg-lift": { title: "Enkelzijdige Lumbale & Ischias-Glijbeweging", categoryLabel: "Onderrug Ontlasting", zone: "L4–L5, L5–S1", duration: "8–10 min", benefit: "Zachte ontspanning voor onderrug & piriformis", description: "Afwisselend kniebuigen ontspant gespannen hamstrings met een neutraal bekken.", steps: ["Ga op uw rug liggen en houd de slede vast.", "Schuif één hiel richting bekken tot 90° kniebuiging.", "Houd 5 ademhalingen vast, laat zakken en wissel."] },
    "hamstring-pelvic-stretch": { title: "Hamstring- & Bekkentractie", categoryLabel: "Onderrug Ontlasting", zone: "Achterste Keten & SI-gewricht", duration: "8 min", benefit: "Verlengt hamstrings zonder bolle onderrug", description: "Ondersteunt de wervelkolom op het hout terwijl strakke achterbeenspieren ontspannen.", steps: ["Breng beide knieën rustig richting borst.", "Strek de hielen comfortabel omhoog.", "Laat in 4 seconden rustig zakken."] },
    "lumbar-axial-extension": { title: "Psoas- & Heupbuiger-Ontspanning op de Buik", categoryLabel: "Onderrug Ontlasting", zone: "Onderrug & Heupbuigers", duration: "6–8 min", benefit: "Verlicht strakke heupbuigers door lang zitten", description: "Zachte micro-impulsen op de buik activeren diepe rugstabilisatoren.", steps: ["Ga op uw buik liggen en houd de slede vast.", "Buig één knie tot 90°.", "Maak micro-heffingen van 1 cm zonder bekkendraaiing."] },
    "lumbar-lordosis-roll": { title: "Ondersteuning van Natuurlijke Lumbale Curve", categoryLabel: "Onderrug Ontlasting", zone: "Lumbale Boog L1–L5", duration: "6–8 min", benefit: "Ondersteunt een comfortabele natuurlijke holling", description: "Combineer een milde helling met een klein opgerold handdoekje onder de onderrug.", steps: ["Plaats een zachte rol onder de onderrug.", "Leg de handen losjes op de handgrepen.", "Adem 6 minuten rustig en gelijkmatig."] },
    "lordosis-passive-traction": { title: "Rust & Herstel na de Sessie", categoryLabel: "Onderrug Ontlasting", zone: "Gehele Wervelkolom", duration: "3–5 min", benefit: "Kalmeert het zenuwstelsel & borgt ontspanning", description: "Sluit elke sessie af met 3–5 minuten ontspannen ademhaling op een lage hoek.", steps: ["Laat spanning in schouders en kaak los.", "Adem 4 s in en 6 s rustig uit.", "Rol voorzichtig op uw zij voordat u opstaat."] },
    "glisson-cervical-neutral": { title: "Nekontlasting met Glisson-neklus", categoryLabel: "Nek & Bovenrug", zone: "Nek C1–C7", duration: "5–8 min", benefit: "Verlicht tech-neck & bovenrugspanning", description: "Gebruikt de meegeleverde katoenen Glisson-neklus onder een uiterst milde hoek van 8°–12°.", steps: ["Plaats de zachte lus onder kin en achterhoofd.", "Haak de karabiner vast op 8°–10°.", "Ontspan de nek volledig zonder plotselinge draaiing."] },
    "cervical-traction-incline": { title: "Schouderblad- & Bovenrug-Losmaking", categoryLabel: "Nek & Bovenrug", zone: "C6–T4 & Schouders", duration: "5–7 min", benefit: "Gaat laptop-kromming tegen", description: "Bovenhandse rek opent de borstfascie en verlicht vermoeidheid tussen de schouderbladen.", steps: ["Pak beide bovenste grepen gelijkmatig vast.", "Laat het bovenlichaam zacht 2 cm zakken.", "Verruim de borstkas bij elke inademing."] },
    "thoracic-opening-stretch": { title: "Borstkas- & Ribbenopening", categoryLabel: "Nek & Bovenrug", zone: "T1–T12 & Borst", duration: "5–8 min", benefit: "Verbetert houding & ademdiepte", description: "Het veerkrachtige hout ondersteunt de middenrug bij een wijde Y-armopening.", steps: ["Plaats de middenrug gecentreerd op het bord.", "Open beide armen zacht in een Y-vorm.", "Houd 10 diepe ademhalingen vast."] },
    "latissimus-girdle-traction": { title: "Latissimus- & Schoudergordel-Strekking", categoryLabel: "Nek & Bovenrug", zone: "Latissimus & Lumbale Fascie", duration: "6–8 min", benefit: "Ontlast strakke rugspieren na krachttraining/zwemmen", description: "Zachte zijwaartse ribbewegingen met opgeheven armen ontspannen de brede rugspier.", steps: ["Houd de slede vast met handpalmen omlaag.", "Maak kleine zijwaartse buigingen vanuit de ribben.", "Houd elke zijde 15 seconden vast."] },
    "alternating-leg-traction": { title: "Core-Fietsen zonder Lendencompressie", categoryLabel: "Sportieve Core", zone: "Diepe Core & Multifidus", duration: "8–10 min", benefit: "Sterke core zonder druk op tussenwervelschijven", description: "Vervangt vloer-crunches door gecontroleerd beenstrekken onder lichte tractie.", steps: ["Til knieën naar 90° terwijl u de slede vasthoudt.", "Strek afwisselend langzaam één been uit.", "Houd de onderrug zacht tegen het hout."] },
    "incline-glute-bridge": { title: "Hellende Bilbrug", categoryLabel: "Sportieve Core", zone: "Billen, Hamstrings & SI", duration: "8 min", benefit: "Activeert bilspieren met ontlaste wervelkolom", description: "Versterkt de achterste keten zonder axiale halterbelasting.", steps: ["Zet voeten plat met gebogen knieën.", "Druk vanuit de hielen de heupen gecontroleerd omhoog.", "Rol wervel voor wervel rustig terug."] },
    "abdominal-decompression-crunch": { title: "Compressievrije Core-Activatie", categoryLabel: "Sportieve Core", zone: "Buik & Stabilisatoren", duration: "8 min", benefit: "Traint de core zonder schuifkrachten", description: "Korte, gecontroleerde heffingen met continue steun van het veerkrachtige hout.", steps: ["Zet voeten vast met licht gebogen knieën.", "Til schouderbladen slechts 7 cm van het bord.", "Laat rustig zakken op een inademing."] },
    "incline-reverse-crunch": { title: "Knieën-naar-Borst Decompressie", categoryLabel: "Sportieve Core", zone: "Lumbosacrale Overgang", duration: "7–10 min", benefit: "Verlicht stijfheid na zwaar deadliften", description: "Langzaam optrekken van knieën opent de onderste lendenruimte.", steps: ["Houd de bovenste slede stevig vast.", "Breng beide knieën rustig richting borst.", "Pauzeer 2 seconden en strek zacht uit."] },
    "glisson-carriage-suspension": { title: "Zachte Omgekeerde Ontlasting met Hoezen", categoryLabel: "Sportieve Core", zone: "Onderrug & Heupen", duration: "4–6 min", benefit: "Gerichte onderrugontlasting voor sporters", description: "Sportieve variant met zachte voethoezen onder matige hoek — nooit 90°.", steps: ["Haak de hielen in de zachte voethoezen.", "Leun gecontroleerd achterover op het bord.", "Blijf op een matige hoek en keer langzaam terug."] },
    "family-prone-extension": { title: "Begeleide Jeugd-Houdingsstrekking", categoryLabel: "Gezin & Jeugd", zone: "Bovenrug & Symmetrie", duration: "5–8 min", benefit: "Ontwikkelt evenwichtige houdingsgewoonten", description: "Symmetrisch reiken op de buik versterkt de houding zonder schokbelasting.", steps: ["Leg de borst plat bij 10° helling.", "Strek beide armen symmetrisch naar voren.", "Houd 3 s vast, adem rustig en herhaal 8×."] },
    "family-ball-decompression": { title: "Speelse Coördinatie met Zachte Bal", categoryLabel: "Gezin & Jeugd", zone: "Gehele As & Coördinatie", duration: "6–8 min", benefit: "Leuke beweegroutine voor het hele gezin", description: "Een lichte bal maakt symmetrische houdingstraining leuk voor kinderen.", steps: ["Ga op de rug liggen met gebogen knieën.", "Geef de bal symmetrisch boven het hoofd door.", "Houd de schouders mooi recht."] },
    "family-home-lifestyle": { title: "Dagelijks Meergeneratie-Rugstation", categoryLabel: "Gezin & Jeugd", zone: "Hele Gezin (6–85+)", duration: "10 min per dag", benefit: "Eén toestel voor elke generatie", description: "In 5 seconden verstelbaar voor kinderen, ouders, sporters en grootouders.", steps: ["Verplaats de borgpin naar de juiste lengte.", "Kies een comfortabele hoek (8°–12° kind/senior, 15°–25° volwassene).", "Geniet 10 minuten van rustige rugzorg."] },
    "youth-paired-traction": { title: "Reset na Schooltas & Beeldscherm", categoryLabel: "Gezin & Jeugd", zone: "Bovenrug & Schouders", duration: "6–8 min", benefit: "Gaat ronde schouders door schooltassen tegen", description: "Symmetrische bovenhandse strekking na school en huiswerk.", steps: ["Plaats beide handen gelijk op de grepen.", "Verleng de wervelkolom met rustige ademhaling.", "Houd 30–45 s vast, pauzeer en herhaal."] },
    "spinal-alignment-supine": { title: "Symmetrische Lichaamsas-Uitlijning", categoryLabel: "Gezin & Jeugd", zone: "Houdingssymmetrie", duration: "5–8 min", benefit: "Hertraint het gevoel voor een rechte rug", description: "Het rechte grenenhout biedt directe tactiele feedback tegen ingezakt zitten.", steps: ["Lijn schouders, heupen en hielen recht uit.", "Houd 5 minuten een neutrale houding aan.", "Neem dit rechte gevoel mee bij het opstaan."] },
  },
};

export function getLocalizedExercises(lang: Locale): ExerciseProtocolItem[] {
  if (lang === "en") return EXERCISE_PROTOCOLS;
  const patches = EXERCISE_PATCHES[lang];
  return EXERCISE_PROTOCOLS.map((ex) => {
    const p = patches?.[ex.id];
    return p ? { ...ex, ...p } : ex;
  });
}
