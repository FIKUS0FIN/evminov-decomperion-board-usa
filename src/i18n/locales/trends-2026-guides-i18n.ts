import { Locale } from "@/i18n/types";
import { GuideItem } from "@/data/guides";

type GuidePatch = Pick<
  GuideItem,
  "title" | "category" | "readTime" | "author" | "excerpt" | "sections" | "faqs"
>;

export type GuideTranslationTable = Record<
  string,
  Record<Exclude<Locale, "en">, GuidePatch>
>;

export const TRENDS_2026_GUIDES_TRANSLATIONS: GuideTranslationTable = {
  "si-joint-pain-vs-sciatica-self-check-and-unloading": {
    es: {
      title: "Dolor Sacroilíaco (Articulación SI) vs. Ciática: Autoevaluación y Descarga Segura",
      category: "Ciática y Piriforme",
      readTime: "7 min de lectura",
      author: {
        name: "Equipo Editorial de Biomecánica Evminov",
        role: "Investigación en Ergonomía Pélvica y Lumbar",
        credentials: "30 Años del Método Evminov (Desde 1996)",
      },
      excerpt:
        "La molestia en un solo lado cerca del hoyuelo sacro suele confundirse con ciática lumbar. Aprende a diferenciar la sacroileítis / disfunción SI y a descomprimir sin torsión pélvica.",
      sections: [
        {
          id: "location-and-pattern",
          heading: "1. Dónde Duele: Hoyuelo Sacro (PSIS) vs. Recorrido Bajo la Rodilla",
          paragraphs: [
            "La ciática discal verdadera (L4–L5 o L5–S1) suele irradiar en línea definida por el muslo más allá de la rodilla hacia pantorrilla o pie.",
            "La irritación sacroilíaca (SI) se localiza justo sobre el hoyuelo óseo junto al sacro y suele doler al girar en la cama, levantarse de la silla o subir escaleras, rara vez bajando más allá de la rodilla.",
          ],
          bullets: [
            "Señal Articulación SI: Punto exacto sobre el hoyuelo sacro al apoyar una pierna.",
            "Señal Ciática Discal: Tensión o hormigueo que baja más allá de la rodilla hasta pantorrilla o pie.",
          ],
        },
        {
          id: "why-ankle-clamps-aggravate-si",
          heading: "2. Por Qué las Pinzas de Tobillo a 90° Tuercen la Articulación SI",
          paragraphs: [
            "Colgarse boca abajo bloquea los tobillos y tracciona de forma desigual si una cadera está más rígida. Recostarse cabeza arriba a 8°–14° en la tabla de pino Evminov sostiene toda la pelvis uniformemente mientras tus manos regulan una descarga simétrica.",
          ],
        },
        {
          id: "symmetrical-si-reset",
          heading: "3. Protocolo Simétrico Suave a 8°–14°",
          paragraphs: [
            "Mantén las sesiones simétricas y sin dolor, evitando estiramientos asimétricos forzados durante sensibilidad sacroilíaca.",
          ],
          bullets: [
            "Reposo Neutro con Rodillas Flexionadas (4 min a 8°–12°): Pies apoyados planos para asentar el sacro en la madera.",
            "Apretón Suave Bilateral (2 min a 10°): Presiona suavemente un bloque blando entre rodillas 5 segundos para equilibrar la pelvis.",
            "Salida Lateral Suave: Gira de costado antes de incorporarte.",
          ],
        },
      ],
      faqs: [
        {
          q: "¿Puede coexistir rigidez sacroilíaca con protrusión L5–S1?",
          a: "Sí: cambiar la pisada por dolor L5–S1 suele sobrecargar la articulación SI. La descarga simétrica a 8°–14° con rodillas flexionadas alivia ambas zonas sin torsión.",
        },
        {
          q: "¿Debo evitar ángulos altos de 25°–35° si noto inestabilidad SI?",
          a: "Sí: mantén un ángulo suave de 8°–14° y consulta con un fisioterapeuta para confirmar estabilidad pélvica.",
        },
        {
          q: "¿La tabla Evminov diagnostica disfunción sacroilíaca?",
          a: "No: es equipamiento de bienestar general (HTS 9506.91.0030) para movilidad diaria segura junto con evaluación profesional.",
        },
      ],
    },
    fr: {
      title: "Douleur Sacro-Iliaque (SI) vs. Sciatique : Auto-Tests et Décharge Symétrique",
      category: "Sciatique & Piriforme",
      readTime: "7 min de lecture",
      author: {
        name: "Équipe Éditoriale Biomécanique Evminov",
        role: "Recherche en Ergonomie Pelvienne & Lombaire",
        credentials: "30 Ans d'Archives de la Méthode Evminov (Depuis 1996)",
      },
      excerpt:
        "Une tension d'un seul côté au creux sacré imite souvent une sciatique discale. Apprenez à reconnaître l'articulation sacro-iliaque et à décharger symétriquement sans torsion des chevilles.",
      sections: [
        {
          id: "location-and-pattern",
          heading: "1. Localisation : Fossette Sacrée (EIPS) vs. Trajet Sous le Genou",
          paragraphs: [
            "Une vraie sciatique discale (L4–L5 ou L5–S1) descend souvent dans la cuisse puis sous le genou vers le mollet ou le pied.",
            "L'irritation de l'articulation sacro-iliaque (SI) reste centrée sur la petite fossette osseuse au-dessus de la fesse, sensible en se tournant au lit, en se levant d'une chaise ou dans les escaliers.",
          ],
          bullets: [
            "Indice Sacro-Iliaque : Point précis sur une fossette sacrée à l'appui unipodal.",
            "Indice Sciatique Discale : Trajet descendant sous le genou jusqu'au mollet ou aux orteils.",
          ],
        },
        {
          id: "why-ankle-clamps-aggravate-si",
          heading: "2. Pourquoi les Pinces de Cheville à 90° Tordent le Bassin",
          paragraphs: [
            "L'inversion à 90° suspend le poids par les chevilles et tire de façon asymétrique si un psoas est plus raide. Allongé tête haute à 8°–14° sur le pin Evminov, le bassin repose à plat sur le bois tandis que les genoux légèrement fléchis apaisent les ligaments sacro-iliaques.",
          ],
        },
        {
          id: "symmetrical-si-reset",
          heading: "3. Protocole Symétrique Doux à 8°–14°",
          paragraphs: [
            "Privilégiez des mouvements calmes et symétriques sans torsion ni fente forcée.",
          ],
          bullets: [
            "Repos Neutre Genoux Fléchis (4 min à 8°–12°) : Pieds posés ou mollets sur un coussin pour stabiliser le sacrum.",
            "Pression Douce Symétrique (2 min à 10°) : Serrez doucement un bloc souple entre les genoux 5 s pour recentrer le bassin.",
            "Sortie Latérale Contrôlée : Roulez doucement sur le côté avant de vous lever.",
          ],
        },
      ],
      faqs: [
        {
          q: "Une gêne sacro-iliaque peut-elle accompagner un disque L5–S1 ?",
          a: "Oui : compenser une gêne L5–S1 surcharge souvent l'articulation SI. La décharge symétrique genoux fléchis à 8°–14° ménage les deux zones.",
        },
        {
          q: "Faut-il éviter les angles raides de 25°–35° en cas de sensibilité SI ?",
          a: "Oui : restez entre 8° et 14° en position symétrique et demandez l'avis d'un physiothérapeute.",
        },
        {
          q: "La planche Evminov pose-t-elle un diagnostic médical ?",
          a: "Non : c'est un équipement de bien-être général (HTS 9506.91.0030) conçu pour le confort quotidien en complément d'un suivi professionnel.",
        },
      ],
    },
    de: {
      title: "ISG-Blockade (Iliosakralgelenk) vs. Ischias: Selbsttest & Symmetrische Entlastung",
      category: "Ischias & Piriformis",
      readTime: "7 Min. Lesezeit",
      author: {
        name: "Evminov Redaktion für Biomechanik",
        role: "Becken- & Lendenwirbel-Forschung",
        credentials: "30 Jahre Evminov-Methode (Seit 1996)",
      },
      excerpt:
        "Einseitiger Schmerz am Grübchen neben dem Kreuzbein wird oft mit einem Bandscheibenvorfall verwechselt. So unterscheiden Sie eine ISG-Blockade vom Ischias und entlasten symmetrisch ohne Beckenverdrehung.",
      sections: [
        {
          id: "location-and-pattern",
          heading: "1. Wo es zieht: Kreuzbeingrübchen (ISG) vs. Nervenschmerz unter dem Knie",
          paragraphs: [
            "Echter Bandscheiben-Ischias (L4–L5 oder L5–S1) strahlt häufig entlang einer klaren Bahn über das Knie hinaus in Wade, Schienbein oder Fuß aus.",
            "Eine ISG-Blockade sitzt punktuell am kleinen Knochengrübchen seitlich über dem Steißbein — besonders spürbar beim Umdrehen im Bett, Aufstehen vom Stuhl oder Treppensteigen.",
          ],
          bullets: [
            "ISG-Blockade-Hinweis: Punktueller Schmerz über dem Kreuzbeingrübchen beim Einbeinstand.",
            "Ischias-Hinweis: Ziehen oder Kribbeln unterhalb des Knies bis in Wade oder Zehen.",
          ],
        },
        {
          id: "why-ankle-clamps-aggravate-si",
          heading: "2. Warum 90°-Knöchelklemmen das ISG verdrehen können",
          paragraphs: [
            "Kopfüberhängen zieht an den Fußgelenken und überträgt asymmetrische Hüftspannungen direkt auf die ISG-Bänder. Bei 8°–14° Kopf-oben auf dem Evminov Board ruht das Becken gleichmäßig auf federnder Kiefer — mit leicht gebeugten Knien ganz ohne Gelenktorsion.",
          ],
        },
        {
          id: "symmetrical-si-reset",
          heading: "3. Sanftes 8°–14° Symmetrie-Protokoll bei ISG-Spannung",
          paragraphs: [
            "Arbeiten Sie ruhig und beidseitig symmetrisch — verzichten Sie auf tiefe einseitige Drehungen.",
          ],
          bullets: [
            "Ruhige Stufenlagerung (4 Min. bei 8°–12°): Beide Füße aufstellen, damit das Kreuzbein satt auf dem Holz ruht.",
            "Beidseitiger Knie-Impuls (2 Min. bei 10°): Weiches Kissen 5 Sek. leicht zwischen den Knien drücken zur Becken-Symmetrie.",
            "Seitliches Abrollen: Immer erst über die Seite absteigen.",
          ],
        },
      ],
      faqs: [
        {
          q: "Können ISG-Blockade und L5–S1-Vorwölbung gemeinsam auftreten?",
          a: "Ja — Schonhaltungen bei L5–S1 überlasten häufig das ISG. Symmetrische 8°–14°-Entlastung mit gebeugten Knien schont beide Bereiche.",
        },
        {
          q: "Sollte man bei ISG-Reizung steile 25°–35°-Winkel meiden?",
          a: "Ja — bleiben Sie bei flachen 8°–14° in ruhiger symmetrischer Haltung und lassen Sie die Stabilität physiotherapeutisch abklären.",
        },
        {
          q: "Ersetzt das Evminov Board eine ärztliche ISG-Diagnose?",
          a: "Nein — es ist allgemeines Wellness-Equipment (HTS 9506.91.0030) zur sicheren Heim-Mobilität begleitend zur Fachberatung.",
        },
      ],
    },
    uk: {
      title: "Біль у Крижово-Клубовому Суглобі (ККС / SI Joint) чи Ішіас: Самоперевірка та Розвантаження",
      category: "Ішіас і грушоподібний м'яз",
      readTime: "7 хв читання",
      author: {
        name: "Редакція біомеханіки хребта Evminov",
        role: "Дослідження таза та попереку",
        credentials: "30 років документації Методу Євмінова (З 1996 р.)",
      },
      excerpt:
        "Однобічний ниючий біль біля ямочки над куприком часто плутають із защемленням сідничного нерва. Як відрізнити дисфункцію крижово-клубового суглоба (SI joint) від ішіасу та безпечно розвантажити таз.",
      sections: [
        {
          id: "location-and-pattern",
          heading: "1. Локалізація: ямочка на крижах (ККС) проти прострілу нижче коліна",
          paragraphs: [
            "Корінцевий ішіас (L4–L5 або L5–S1) зазвичай тягне чіткою лінією нижче коліна в гомілку, литку або стопу й посилюється при кашлі чи нахилі вперед.",
            "Подразнення крижово-клубового суглоба (ККС / SI joint) локалізується точково в ямочці збоку над куприком і найбільше нагадує про себе при перевертанні в ліжку, вставанні зі стільця чи підйомі сходами.",
          ],
          bullets: [
            "Ознака ККС (SI Joint): точкова чутливість над крижовою ямочкою при опорі на одну ногу.",
            "Ознака Ішіасу: дискомфорт, що спускається нижче коліна до литки чи пальців стопи.",
          ],
        },
        {
          id: "why-ankle-clamps-aggravate-si",
          heading: "2. Чому інверсійні фіксатори на щиколотках скручують ККС",
          paragraphs: [
            "Вис догори ногами передає нерівномірний натяг через щиколотки просто на зв'язки крижово-клубового суглоба. Положення головою вгору під 8°–14° на Профілакторі Євмінова дає тазу суцільну рівну опору з зігнутими колінами без жодного скручування.",
          ],
        },
        {
          id: "symmetrical-si-reset",
          heading: "3. М'який симетричний протокол під кутом 8°–14°",
          paragraphs: [
            "Дотримуйтесь плавних симетричних вправ без глибоких скручувань у зоні таза.",
          ],
          bullets: [
            "Нейтральне положення з зігнутими колінами (4 хв під 8°–12°): стопи на дошці або гомілки на валику для рівного прилягання крижів.",
            "Симетричне стискання м'якого блока (2 хв під 10°): легкі 5-секундні стискання колін для вирівнювання тазового кільця.",
            "Спокійний вихід через бік: завжди перевертайтеся на бік перед підйомом.",
          ],
        },
      ],
      faqs: [
        {
          q: "Чи може дискомфорт у ККС поєднуватися з протрузією L5–S1?",
          a: "Так — зміна ходи при L5–S1 нерідко перевантажує крижово-клубовий суглоб. Симетричне розвантаження 8°–14° із зігнутими колінами м'яко підтримує обидві зони.",
        },
        {
          q: "Чи варто уникати крутих кутів 25°–35° при нестабільності ККС?",
          a: "Так — тримайте комфортний кут 8°–14° та проконсультуйтеся з фізичним терапевтом.",
        },
        {
          q: "Чи ставить Профілактор Євмінова медичний діагноз?",
          a: "Ні — це обладнання для загального оздоровлення (HTS 9506.91.0030) для щоденної підтримки рухливості.",
        },
      ],
    },
    ru: {
      title: "Боль в Крестцово-Подвздошном Суставе (КПС / SI Joint) или Ишиас: Самопроверка и Разгрузка",
      category: "Ишиас и грушевидная мышца",
      readTime: "7 мин чтения",
      author: {
        name: "Редакция биомеханики позвоночника Evminov",
        role: "Исследование таза и поясницы",
        credentials: "30 лет документации Метода Евминова (С 1996 г.)",
      },
      excerpt:
        "Односторонняя боль у ямочки над копчиком часто маскируется под защемление седалищного нерва. Как отличить дисфункцию КПС (SI joint) от ишиаса и мягко разгрузить таз.",
      sections: [
        {
          id: "location-and-pattern",
          heading: "1. Где болит: ямочка на крестце (КПС) или прострел ниже колена",
          paragraphs: [
            "Корешковый ишиас (L4–L5 или L5–S1) обычно тянет чёткой линией ниже колена в голень, икру или стопу и усиливается при кашле или наклоне вперёд.",
            "Раздражение крестцово-подвздошного сустава (КПС) ощущается точечно в ямочке сбоку над копчиком и ярче проявляется при перевороте в постели, подъёме со стула или по лестнице.",
          ],
          bullets: [
            "Признак КПС (SI Joint): точечная болезненность над крестцовой ямочкой при опоре на одну ногу.",
            "Признак Ишиаса: дискомфорт, уходящий ниже колена к икре или пальцам стопы.",
          ],
        },
        {
          id: "why-ankle-clamps-aggravate-si",
          heading: "2. Почему инверсионные зажимы лодыжек перекашивают КПС",
          paragraphs: [
            "Вис вниз головой передаёт неравномерную тягу от лодыжек прямо на связки таза. Положение головой вверх под 8°–14° на Доске Евминова равномерно поддерживает таз со слегка согнутыми коленями без скручивания.",
          ],
        },
        {
          id: "symmetrical-si-reset",
          heading: "3. Мягкий симметричный протокол под углом 8°–14°",
          paragraphs: [
            "Сохраняйте плавность и симметрию движений без резких скруток таза.",
          ],
          bullets: [
            "Нейтральное положение с согнутыми коленями (4 мин под 8°–12°): стопы ровно на доске для спокойного положения крестца.",
            "Симметричное сжатие мягкого блока (2 мин под 10°): лёгкие 5-секундные сжатия коленями для баланса тазового кольца.",
            "Выход через бок: всегда перекатывайтесь на бок перед подъёмом.",
          ],
        },
      ],
      faqs: [
        {
          q: "Может ли дискомфорт в КПС сочетаться с протрузией L5–S1?",
          a: "Да — изменение походки при L5–S1 часто перегружает КПС. Симметричная разгрузка 8°–14° с согнутыми коленями бережно поддерживает обе зоны.",
        },
        {
          q: "Нужно ли избегать крутых углов 25°–35° при чувствительности КПС?",
          a: "Да — оставайтесь на мягких 8°–14° и уточните программу у физического терапевта.",
        },
        {
          q: "Заменяет ли Доска Евминова медицинскую диагностику?",
          a: "Нет — это оздоровительное оборудование (HTS 9506.91.0030) для ежедневного комфорта и подвижности.",
        },
      ],
    },
  },
  "bulging-disc-vs-herniated-disc-mri-guide": {
    es: {
      title: "Protrusión Discal vs. Hernia Discal (Extrusión) en Resonancia Magnética y Ángulos Seguros",
      category: "Biomecánica Lumbar",
      readTime: "8 min de lectura",
      author: {
        name: "Equipo Editorial de Biomecánica Evminov",
        role: "Investigación en Bienestar Vertebral",
        credentials: "30 Años del Método Evminov (Desde 1996)",
      },
      excerpt:
        "Leer 'protrusión de base ancha' o 'extrusión discal' en tu resonancia magnética puede asustar. Entiende qué significan estos términos y cómo funciona la descarga conservadora a 8°–16°.",
      sections: [
        {
          id: "mri-terminology-plain-english",
          heading: "1. Abombamiento / Protrusión vs. Hernia y Extrusión Discal",
          paragraphs: [
            "Según la nomenclatura radiológica estándar, un abombamiento difuso ('bulge') es un aplanamiento amplio con el anillo fibroso externo intacto, muy habitual incluso en adultos sin dolor.",
            "Una hernia discal focal (protrusión localizada o extrusión) afecta un punto concreto. Muchos episodios no urgentes mejoran de forma conservadora cuando se gestiona bien la carga mecánica.",
          ],
          bullets: [
            "Abombamiento Difuso (Bulge): Abarca >25% de la circunferencia con anillo externo intacto.",
            "Protrusión Focal: Saliente localizado (<25%) de base ancha.",
            "Extrusión / Secuestro: Desplazamiento mayor del núcleo — requiere revisión directa con especialista antes de iniciar rutinas.",
          ],
        },
        {
          id: "osmotic-unloading-biomechanics",
          heading: "2. Cómo la Descarga Tranquila de 8°–16° Apoya el Confort Discal",
          paragraphs: [
            "Estar sentado encorva la zona lumbar bajo alta presión. Recostarse a 8°–16° sobre la tabla Evminov de 230–245 cm retira suavemente carga axial de L4–S1 con apoyo total en pino resonante y sin colgar cabeza abajo.",
          ],
        },
        {
          id: "clinical-red-flags",
          heading: "3. Señales Neurológicas de Alerta Médica Inmediata",
          paragraphs: [
            "Busque atención médica urgente si presenta pérdida de fuerza en el pie (pie caído), entumecimiento en zona de silla de montar o alteraciones de vejiga/intestino.",
          ],
        },
      ],
      faqs: [
        {
          q: "¿Puede estabilizarse una protrusión o hernia sin cirugía?",
          a: "Sí: la literatura clínica muestra que la gran mayoría de protrusiones no urgentes evolucionan favorablemente con manejo conservador de cargas, caminata y estabilización guiada.",
        },
        {
          q: "¿Conviene empezar a 30° si mi resonancia muestra una protrusión?",
          a: "No: comience siempre suave entre 8° y 12° por 6–8 minutos con rodillas flexionadas y autorización médica.",
        },
        {
          q: "¿Por qué destaca el modelo de 3 Piezas (230–245 cm) en L4–S1?",
          a: "Su longitud completa brinda apoyo continuo a piernas, pelvis y hombros y se envía compacto (<120 cm) en unas 2 semanas.",
        },
      ],
    },
    fr: {
      title: "Protrusion vs. Hernie Discale (Extrusion) sur IRM : Comprendre et Décompresser en Douceur",
      category: "Biomécanique Lombaire",
      readTime: "8 min de lecture",
      author: {
        name: "Équipe Éditoriale Biomécanique Evminov",
        role: "Recherche en Bien-être Vertébral",
        credentials: "30 Ans d'Archives de la Méthode Evminov (Depuis 1996)",
      },
      excerpt:
        "Lire « bombement discal », « protrusion » ou « extrusion » sur un compte rendu d'IRM inquiète souvent. Voici le décodage simple de ces termes et la gestion conservatrice à 8°–16°.",
      sections: [
        {
          id: "mri-terminology-plain-english",
          heading: "1. Bombement Discal Diffus vs. Protrusion Focale & Extrusion",
          paragraphs: [
            "En radiologie vertébrale, un bombement diffus ('bulge') désigne un étalement circonférentiel avec anneau fibreux externe intact — très fréquent même chez des adultes sans aucune douleur.",
            "Une hernie discale (protrusion focale ou extrusion) est plus localisée. De nombreux épisodes non urgents évoluent favorablement par approche conservatrice en limitant les compressions assises.",
          ],
          bullets: [
            "Bombement Diffus : Étalement large (>25 % de la circonférence) avec anneau intact.",
            "Protrusion Focale : Saillie localisée (<25 %) à base large.",
            "Extrusion : Franchissement plus marqué des fibres externes — avis médical indispensable avant toute pratique.",
          ],
        },
        {
          id: "osmotic-unloading-biomechanics",
          heading: "2. Comment la Décharge Calme 8°–16° Favorise le Confort Discal",
          paragraphs: [
            "S'allonger tête haute à 8°–16° sur la planche Evminov de 230–245 cm soulage doucement la pression gravitationnelle sur L4–S1 grâce à l'élasticité du pin des Carpates, sans serrage des chevilles.",
          ],
        },
        {
          id: "clinical-red-flags",
          heading: "3. Signes d'Alerte Neurologique Nécessitant un Avis Urgent",
          paragraphs: [
            "Consultez sans délai en cas de pied tombant, perte de sensibilité du périnée ou troubles sphinctériens.",
          ],
        },
      ],
      faqs: [
        {
          q: "Une protrusion ou petite hernie peut-elle s'apaiser sans chirurgie ?",
          a: "Oui : la majorité des cas non urgents répondent bien aux soins conservateurs, à la marche douce et au contrôle des charges sous suivi médical.",
        },
        {
          q: "Faut-il débuter à 30° si l'IRM mentionne une protrusion ?",
          a: "Non : commencez toujours entre 8° et 12° pendant 6–8 minutes genoux fléchis après accord médical.",
        },
        {
          q: "Pourquoi privilégier la planche 3 pièces (230–245 cm) pour L4–S1 ?",
          a: "Sa pleine longueur soutient jambes, bassin et dos d'un seul tenant et voyage en colis compact (<120 cm) sous ~2 semaines.",
        },
      ],
    },
    de: {
      title: "Bandscheibenvorwölbung (Protrusion) vs. Bandscheibenvorfall (Extrusion) im MRT verstehen",
      category: "Lendenwirbel-Biomechanik",
      readTime: "8 Min. Lesezeit",
      author: {
        name: "Evminov Redaktion für Biomechanik",
        role: "Wirbelsäulen-Wellness-Forschung",
        credentials: "30 Jahre Evminov-Methode (Seit 1996)",
      },
      excerpt:
        "Begriffe wie „Protrusion“, „Vorwölbung“ oder „Extrusion“ im MRT-Befund verunsichern viele Betroffene. Hier sind die verständliche Übersetzung und sichere 8°–16°-Entlastungswinkel.",
      sections: [
        {
          id: "mri-terminology-plain-english",
          heading: "1. Bandscheibenvorwölbung (Protrusion) vs. Vorfall (Extrusion)",
          paragraphs: [
            "Nach internationaler Wirbelsäulen-Nomenklatur bezeichnet eine breitbasige Vorwölbung (Bulge) ein flächiges Nachgeben bei intaktem äußerem Faserring — extrem häufig auch bei völlig beschwerdefreien Erwachsenen.",
            "Ein Bandscheibenvorfall (fokale Protrusion oder Extrusion) tritt punktueller hervor. Viele nicht-akute Befunde beruhigen sich konservativ durch kluge Druckentlastung.",
          ],
          bullets: [
            "Breitbasige Vorwölbung (Bulge): >25 % des Umfangs, äußerer Faserring intakt.",
            "Fokale Protrusion: Lokale Vorwölbung (<25 %) mit breiter Basis.",
            "Extrusion / Sequester: Weiteres Austreten von Kerngewebe — vor jeder Übung ärztlich freigeben lassen.",
          ],
        },
        {
          id: "osmotic-unloading-biomechanics",
          heading: "2. Wie ruhige 8°–16°-Entlastung den Bandscheiben-Komfort unterstützt",
          paragraphs: [
            "Flaches Rückenliegen bei 8°–16° auf dem 230–245 cm Evminov Board nimmt sanft axiale Schwerkraft von L4–S1 bei voller Holzunterstützung und Kopf-oben-Kreislaufschonung.",
          ],
        },
        {
          id: "clinical-red-flags",
          heading: "3. Neurologische Warnzeichen für sofortige ärztliche Abklärung",
          paragraphs: [
            "Suchen Sie umgehend ärztliche Hilfe bei Fußheberschwäche, Taubheit im Sattelbereich oder Blasen-/Darmstörungen.",
          ],
        },
      ],
      faqs: [
        {
          q: "Kann sich eine Vorwölbung oder ein kleiner Vorfall ohne OP beruhigen?",
          a: "Ja — medizinische Übersichtsarbeiten zeigen, dass sich ein Großteil nicht-akuter Bandscheibenbeschwerden konservativ gut stabilisiert.",
        },
        {
          q: "Soll man bei MRT-Protrusion direkt steil bei 30° beginnen?",
          a: "Nein — starten Sie nach ärztlicher Freigabe immer sanft bei 8°–12° für 6–8 Minuten mit gebeugten Knien.",
        },
        {
          q: "Warum eignet sich das 3-teilige 230–245-cm-Board für L4–S1 besonders gut?",
          a: "Die volle Länge stützt Beine, Becken und Oberkörper durchgehend neutral und wird kompakt unter 120 cm geliefert.",
        },
      ],
    },
    uk: {
      title: "Протрузія чи Міжхребцева Грижа на МРТ (Екструзія): Розшифровка та Безпечні Кути",
      category: "Біомеханіка Попереку",
      readTime: "8 хв читання",
      author: {
        name: "Редакція біомеханіки хребта Evminov",
        role: "Дослідження хребта та постави",
        credentials: "30 років документації Методу Євмінова (З 1996 р.)",
      },
      excerpt:
        "Слова «протрузія», «випинання» чи «екструзія» у висновку МРТ часто лякають. Пояснюємо різницю простою мовою та показуємо, як працює безпечне похиле розвантаження 8°–16°.",
      sections: [
        {
          id: "mri-terminology-plain-english",
          heading: "1. Протрузія (Bulge / Protrusion) проти Грижі (Extrusion)",
          paragraphs: [
            "У сучасній радіології протрузією або випинанням називають плавне зміщення краю диска, коли зовнішнє фіброзне кільце ще ціле — це дуже часта знахідка навіть у людей без жодного болю.",
            "Екструзія (справжня грижа) означає локальний розрив волокон кільця та вихід частини ядра. Проте більшість негострих станів добре реагують на консервативну гігієну навантажень під наглядом лікаря.",
          ],
          bullets: [
            "Дифузне випинання (Bulge): >25% окружності диска, зовнішнє кільце збережене.",
            "Локальна протрузія: обмежене випинання (<25%) без розриву зовнішньої оболонки.",
            "Екструзія / Секвестрація: вихід ядра за межі кільця — обов'язковий дозвіл невролога або вертебролога перед заняттями.",
          ],
        },
        {
          id: "osmotic-unloading-biomechanics",
          heading: "2. Як спокійне розвантаження 8°–16° підтримує комфорт дисків",
          paragraphs: [
            "Спокійне лежання головою вгору на 230–245 см Дошці Євмінова під кутом 8°–16° плавно знімає гравітаційний тиск із L4–S1 без інверсії та без ривків.",
          ],
        },
        {
          id: "clinical-red-flags",
          heading: "3. Тривожні симптоми для термінового звернення до лікаря",
          paragraphs: [
            "Негайно зверніться за медичною допомогою при слабкості стопи (шльопанні стопи), онімінні в паху або порушенні роботи тазових органів.",
          ],
        },
      ],
      faqs: [
        {
          q: "Чи може протрузія або невелика грижа заспокоїтися без операції?",
          a: "Так — клінічні дослідження підтверджують, що переважна більшість негострих випадків стабілізується завдяки дозованому розвантаженню, ходьбі та зміцненню глибоких м'язів.",
        },
        {
          q: "Чи можна починати одразу під крутим кутом 30°, якщо на МРТ протрузія?",
          a: "Ні — завжди починайте делікатно з 8°–12° на 6–8 хвилин із зігнутими колінами після консультації з лікарем.",
        },
        {
          q: "Чому для програм L4–S1 обирають 3-секційний Профілактор 230–245 см?",
          a: "Повна довжина дає рівну опору ногам, тазу й плечам одночасно, а в розібраному вигляді доставляється у США й Канаду за ~2 тижні.",
        },
      ],
    },
    ru: {
      title: "Протрузия или Межпозвоночная Грыжа на МРТ (Экструзия): Расшифровка и Безопасные Углы",
      category: "Биомеханика Поясницы",
      readTime: "8 мин чтения",
      author: {
        name: "Редакция биомеханики позвоночника Evminov",
        role: "Исследования позвоночника и осанки",
        credentials: "30 лет документации Метода Евминова (С 1996 г.)",
      },
      excerpt:
        "Слова «протрузия», «выпячивание» или «экструзия» в заключении МРТ часто пугают. Объясняем разницу простым языком и показываем безопасную разгрузку 8°–16°.",
      sections: [
        {
          id: "mri-terminology-plain-english",
          heading: "1. Протрузия (Bulge / Protrusion) против Грыжи (Extrusion)",
          paragraphs: [
            "В современной радиологии протрузией или выпячиванием называют смещение края диска при сохранении целостности наружного фиброзного кольца — это нередкая находка даже у людей без боли.",
            "Экструзия (грыжа) означает локальный разрыв волокон кольца. При отсутствии экстренных неврологических симптомов большинство таких состояний успешно стабилизируются консервативно.",
          ],
          bullets: [
            "Диффузное выпячивание (Bulge): >25% окружности диска, наружное кольцо цело.",
            "Локальная протрузия: ограниченное выпячивание (<25%) с широким основанием.",
            "Экструзия / Секвестрация: выход части ядра за пределы кольца — перед занятиями необходимо одобрение врача.",
          ],
        },
        {
          id: "osmotic-unloading-biomechanics",
          heading: "2. Как спокойная разгрузка 8°–16° поддерживает комфорт дисков",
          paragraphs: [
            "Лёгкое наклонное вытяжение головой вверх на 230–245 см Доске Евминова под углом 8°–16° снимает осевое давление с L4–S1 мягко и без переворота вниз головой.",
          ],
        },
        {
          id: "clinical-red-flags",
          heading: "3. Тревожные симптомы для срочного обращения к врачу",
          paragraphs: [
            "Немедленно обратитесь к врачу при слабости стопы («шлёпающая стопа»), онемении в паховой области или нарушениях мочеиспускания.",
          ],
        },
      ],
      faqs: [
        {
          q: "Может ли протрузия или небольшая грыжа стабилизироваться без операции?",
          a: "Да — исследования показывают, что большинство неэкстренных случаев хорошо поддаются консервативному режиму, ходьбе и укреплению глубоких мышц.",
        },
        {
          q: "Можно ли сразу ставить угол 30°, если на МРТ протрузия?",
          a: "Нет — начинайте с щадящих 8°–12° на 6–8 минут с согнутыми коленями после одобрения врача.",
        },
        {
          q: "Почему для поясницы L4–S1 чаще выбирают 3-секционную Доску 230–245 см?",
          a: "Полная длина даёт непрерывную опору ногам, тазу и плечам, а компактная упаковка (<120 см) доставляется по США и Канаде за ~2 недели.",
        },
      ],
    },
  },
  "anterior-pelvic-tilt-tight-hip-flexors-psoas-reset-guide": {
    es: {
      title: "Inclinación Pélvica Anterior y Psoas Acortado: Reset Lumbar en 10 Minutos",
      category: "Ergonomía de Oficina",
      readTime: "7 min de lectura",
      author: {
        name: "Equipo Editorial de Biomecánica Evminov",
        role: "Ergonomía de Oficina y Postura",
        credentials: "30 Años del Método Evminov (Desde 1996)",
      },
      excerpt:
        "El psoas tenso por estar sentado se ancla directamente en las vértebras T12–L5 y arquea la espalda baja al ponerte de pie. Aprende a liberarlo sin comprimir las facetas.",
      sections: [
        {
          id: "psoas-lumbar-anatomy",
          heading: "1. La Conexión del Psoas: Por Qué Sentarse Arquea la Zona Lumbar",
          paragraphs: [
            "El músculo psoas mayor se inserta en las vértebras T12–L5. Tras 8–10 horas sentado, se acorta y al ponerte de pie tira de la pelvis hacia adelante (inclinación pélvica anterior), aumentando la hiperlordosis.",
          ],
          bullets: [
            "Molestia lumbar al levantarte de la silla: señal clásica de flexores de cadera acortados.",
            "Por qué fallan las zancadas forzadas en el suelo: suelen arquear más la espalda en lugar de soltar el psoas.",
          ],
        },
        {
          id: "inclined-psoas-protocol",
          heading: "2. Reset Pélvico y de Psoas a 10°–18° en 10 Minutos",
          paragraphs: [
            "En la tabla inclinada Evminov primero quitas la carga vertical para apoyar la zona lumbar con suavidad contra el pino flexible.",
          ],
          bullets: [
            "Aplanamiento Pélvico al Exhalar (3 min a 10°–14°): Suaviza la espalda baja contra la madera.",
            "Deslizamiento Alterno de Pierna (4 min a 12°–18°): Desliza un talón hacia abajo manteniendo la otra rodilla doblada y la pelvis estable.",
            "Activación de Glúteos y Core (3 min a 12°–16°): Basculaciones pélvicas suaves sin compresión.",
          ],
        },
      ],
      faqs: [
        {
          q: "¿Por qué estirar los flexores de cadera en el suelo me molesta la espalda?",
          a: "Sin soporte dorsal ni control del abdomen, llevar la pierna atrás arquea L4–S1. Sobre la tabla inclinada tu espalda descansa alineada mientras el psoas cede suavemente.",
        },
        {
          q: "¿Cómo encaja el modelo plegable de 2 piezas en una oficina en casa?",
          a: "Ocupa solo 6 cm plegado junto al armario o en el soporte independiente sin perforar paredes.",
        },
        {
          q: "¿Con qué frecuencia hacer este reset?",
          a: "Una sesión diaria de 8–10 minutos al terminar la jornada laboral ofrece los resultados más constantes.",
        },
      ],
    },
    fr: {
      title: "Antéversion du Bassin & Psoas Raide : Reset Lombaire en 10 Minutes",
      category: "Ergonomie Bureau",
      readTime: "7 min de lecture",
      author: {
        name: "Équipe Éditoriale Biomécanique Evminov",
        role: "Ergonomie Bureau & Posture",
        credentials: "30 Ans d'Archives de la Méthode Evminov (Depuis 1996)",
      },
      excerpt:
        "Un psoas raccourci par le bureau s'attache directement sur T12–L5 et cambre le bas du dos dès que vous vous levez. Voici comment le relâcher sans pincer les facettes.",
      sections: [
        {
          id: "psoas-lumbar-anatomy",
          heading: "1. Le Rôle du Psoas : Pourquoi la Position Assise Pince le Bas du Dos",
          paragraphs: [
            "Le grand psoas s'insère le long des vertèbres T12 à L5. Après 8–10 heures assis, il se rétracte et tire le bassin vers l'avant (hyperlordose) au lever.",
          ],
          bullets: [
            "Raideur lombaire au lever de chaise : signe fréquent de fléchisseurs de hanche raccourcis.",
            "Limite des fentes forcées au sol : sans gainage, elles accentuent souvent la cambrure lombaire.",
          ],
        },
        {
          id: "inclined-psoas-protocol",
          heading: "2. Protocole Bassin & Psoas 10 Minutes à 10°–18°",
          paragraphs: [
            "Allongé sur le pin Evminov, vous supprimez d'abord la gravité verticale afin que le bas du dos repose neutre pendant que la hanche s'ouvre.",
          ],
          bullets: [
            "Rétroversion Douce sur Expiration (3 min à 10°–14°) : Plaquez doucement les lombaires sur le bois.",
            "Glissé de Talon Alterné (4 min à 12°–18°) : Allongez une jambe en gardant l'autre genou fléchi et le dos calme.",
            "Réveil Fessiers & Transverse (3 min à 12°–16°) : Micro-bascules pelviennes contrôlées.",
          ],
        },
      ],
      faqs: [
        {
          q: "Pourquoi l'étirement du psoas au sol pince-t-il parfois les lombaires ?",
          a: "Sans appui thoracique, reculer la jambe creuse L4–S1. Sur planche inclinée, la colonne reste déchargée et soutenue.",
        },
        {
          q: "La planche pliable 2 pièces convient-elle au télétravail ?",
          a: "Oui : elle se range en 6 cm contre un mur ou sur le support sans perçage pour un reset de 10 min après le bureau.",
        },
        {
          q: "À quelle fréquence pratiquer ce reset ?",
          a: "8 à 10 minutes chaque soir en fin de journée donnent les meilleurs progrès sur la posture assise.",
        },
      ],
    },
    de: {
      title: "Hohlkreuz (Beckenvorkippung) & Verkürzter Psoas: 10-Minuten-Reset",
      category: "Büro-Ergonomie",
      readTime: "7 Min. Lesezeit",
      author: {
        name: "Evminov Redaktion für Biomechanik",
        role: "Büro-Ergonomie & Haltungsforschung",
        credentials: "30 Jahre Evminov-Methode (Seit 1996)",
      },
      excerpt:
        "Verkürzte Hüftbeuger durch langes Sitzen ziehen direkt an den Lendenwirbeln T12–L5 ins Hohlkreuz. So entspannen Sie den Psoas schonend im Schrägliegen ohne Facettenstauchung.",
      sections: [
        {
          id: "psoas-lumbar-anatomy",
          heading: "1. Die Psoas-Verbindung: Warum Sitzen ein Hohlkreuz verstärkt",
          paragraphs: [
            "Der Musculus psoas major setzt direkt an T12–L5 an. Nach 8–10 Stunden im Bürostuhl zieht er das Becken beim Aufstehen nach vorn und staucht die unteren Lendenwirbel.",
          ],
          bullets: [
            "Anlaufschmerz beim Aufstehen: typisches Zeichen verkürzter Hüftbeuger.",
            "Warum tiefe Ausfallschritte oft zwicken: Sie drücken das Becken oft noch stärker ins Hohlkreuz.",
          ],
        },
        {
          id: "inclined-psoas-protocol",
          heading: "2. 10-Minuten-Becken- & Psoas-Reset bei 10°–18°",
          paragraphs: [
            "Auf dem Evminov Board entfällt zunächst die axiale Last, sodass sich das Becken flach auf der Kiefer ablegt.",
          ],
          bullets: [
            "Lenden-Abflachung beim Ausatmen (3 Min. bei 10°–14°): Unteren Rücken sanft ans Holz schmiegen.",
            "Abwechselndes Beingleiten (4 Min. bei 12°–18°): Eine Ferse langsam ausstrecken, während das andere Knie angewinkelt bleibt.",
            "Sanfte Gesäß- & Core-Aktivierung (3 Min. bei 12°–16°): Kleine Beckenkippungen ohne Druck.",
          ],
        },
      ],
      faqs: [
        {
          q: "Warum schmerzt das Hüftbeuger-Dehnen am Boden oft im unteren Rücken?",
          a: "Ohne Rumpfstabilisierung fällt L4–S1 ins Hohlkreuz. Auf dem Schrägbrett bleibt die Lende entlastet und abgestützt.",
        },
        {
          q: "Wie passt das 2-teilige Klappboard ins Homeoffice?",
          a: "Mit nur 6 cm Wandtiefe oder auf dem bohrungsfreien Ständer für schnelle 10 Minuten nach Feierabend.",
        },
        {
          q: "Wie oft sollte man diesen Reset machen?",
          a: "Tägliche 8–10 Minuten am Abend zeigen bei Schreibtischtätigkeit die zuverlässigste Entspannung.",
        },
      ],
    },
    uk: {
      title: "Гіперлордоз (Нахил Таза Вперед) і Спазм Попереково-Клубового М'яза (Psoas)",
      category: "Офісна Ергономіка",
      readTime: "7 хв читання",
      author: {
        name: "Редакція біомеханіки хребта Evminov",
        role: "Офісна ергономіка та постава",
        credentials: "30 років документації Методу Євмінова (З 1996 р.)",
      },
      excerpt:
        "Скорочений через сидячу роботу клубово-поперековий м'яз (psoas) кріпиться просто до хребців T12–L5 і прогинає поперек у гіперлордоз. Як м'яко його розслабити без болю в спині.",
      sections: [
        {
          id: "psoas-lumbar-anatomy",
          heading: "1. Зв'язок із попереком: чому після офісу поперек «ламає» стоячи",
          paragraphs: [
            "Великий поперековий м'яз (psoas) кріпиться безпосередньо до хребців T12–L5. Після 8–10 годин у кріслі він вкорочується, і при вставанні тягне таз уперед (передній нахил таза та гіперлордоз), затискаючи фасеткові суглоби.",
          ],
          bullets: [
            "Скутість при вставанні зі стільця: класична ознака спазму згиначів стегна.",
            "Чому глибокі випади на підлозі іноді шкодять: без опори для спини вони ще дужче прогинають L4–S1.",
          ],
        },
        {
          id: "inclined-psoas-protocol",
          heading: "2. 10-хвилинне перезавантаження таза й psoas під 10°–18°",
          paragraphs: [
            "На Дошці Євмінова ви спершу знімаєте вертикальне навантаження, щоб поперек м'яко притулився до сосни.",
          ],
          bullets: [
            "М'яке притискання попереку на видиху (3 хв під 10°–14°): розслабте низ спини на теплій дошці.",
            "Почергове ковзання п'ятою (4 хв під 12°–18°): плавно випрямляйте одну ногу, тримаючи інше коліно зігнутим для контролю таза.",
            "Активація сідниць і кору (3 хв під 12°–16°): малі нахили таза без компресії.",
          ],
        },
      ],
      faqs: [
        {
          q: "Чому розтяжка згиначів стегна на підлозі часто віддає в поперек?",
          a: "Без фіксації ребер і преса нога тягне L4–S1 у прогин. На похилій дошці хребет підтриманий і розвантажений.",
        },
        {
          q: "Як 2-секційна дошка вписується у домашній офіс?",
          a: "Вона має товщину 6 см за дверима або ставиться на розбірну стійку без свердління стін.",
        },
        {
          q: "Як часто виконувати таке розвантаження?",
          a: "Щодня по 8–10 хвилин ввечері після роботи за ноутбуком чи кермом.",
        },
      ],
    },
    ru: {
      title: "Гиперлордоз (Наклон Таза Вперёд) и Зажатый Псоас: Разгрузка за 10 Минут",
      category: "Офисная Эргономика",
      readTime: "7 мин чтения",
      author: {
        name: "Редакция биомеханики позвоночника Evminov",
        role: "Офисная эргономика и осанка",
        credentials: "30 лет документации Метода Евминова (С 1996 г.)",
      },
      excerpt:
        "Укороченная из-за сидячей работы подвздошно-поясничная мышца (psoas) крепится прямо к позвонкам T12–L5 и выгибает поясницу в гиперлордоз. Как мягко её расслабить без зажима суставов.",
      sections: [
        {
          id: "psoas-lumbar-anatomy",
          heading: "1. Связь с поясницей: почему после офиса спину тянет стоя",
          paragraphs: [
            "Большая поясничная мышца (psoas) крепится к позвонкам T12–L5. После 8–10 часов в кресле она укорачивается и при вставании тянет таз вперёд (гиперлордоз), сжимая фасеточные суставы.",
          ],
          bullets: [
            "Скованность при подъёме со стула: частый признак укорочения сгибателей бедра.",
            "Почему выпады на полу иногда раздражают поясницу: без опоры L4–S1 прогибаются сильнее.",
          ],
        },
        {
          id: "inclined-psoas-protocol",
          heading: "2. 10-минутный сброс напряжения таза и псоаса под 10°–18°",
          paragraphs: [
            "На Доске Евминова вы сначала снимаете вертикальную компрессию, мягко прижимая поясницу к упругой сосне.",
          ],
          bullets: [
            "Мягкое прижатие поясницы на выдохе (3 мин под 10°–14°): расслабьте низ спины на доске.",
            "Поочерёдное скольжение пяткой (4 мин под 12°–18°): выпрямляйте одну ногу, удерживая второе колено согнутым.",
            "Включение ягодиц и кора (3 мин под 12°–16°): мягкие наклоны таза без осевого сжатия.",
          ],
        },
      ],
      faqs: [
        {
          q: "Почему растяжка передней поверхности бедра на полу отдаёт в поясницу?",
          a: "Без контроля корпуса отведение ноги прогибает L4–S1. На наклонной доске спина остаётся разгруженной на ровной опоре.",
        },
        {
          q: "Удобна ли 2-секционная модель для домашнего кабинета?",
          a: "Да — её толщина всего 6 см у стены или на напольной стойке без сверления.",
        },
        {
          q: "Как часто делать эту практику?",
          a: "Ежедневно по 8–10 минут вечером после работы за компьютером или за рулём.",
        },
      ],
    },
  },
  "thoracic-spine-stiffness-upper-back-knots-mobility-guide": {
    es: {
      title: "Rigidez Dorsal y Nudos Entre los Omóplatos (T1–T12): Cómo Abrir la Espalda Alta",
      category: "Higiene Espinal Preventiva",
      readTime: "7 min de lectura",
      author: {
        name: "Equipo Editorial de Biomecánica Evminov",
        role: "Investigación en Movilidad Torácica",
        credentials: "30 Años del Método Evminov (Desde 1996)",
      },
      excerpt:
        "Los molestos nudos entre los omóplatos suelen deberse a hombros redondeados que sobreesfuerzan los romboides. Descubre por qué la elongación axial en madera supera a las pelotas o ruedas rígidas.",
      sections: [
        {
          id: "rhomboid-knot-myth",
          heading: "1. Por Qué los 'Nudos' Dorsales Están Sobrestirados, No Acortados",
          paragraphs: [
            "El pecho cerrado por pantallas tira la columna dorsal (T1–T12) hacia adelante, dejando los romboides tensos como cuerdas. Aplastarlos contra una rueda dura solo alivia unos minutos sin devolver longitud axial.",
          ],
          bullets: [
            "Causa Real: Hombros adelantados que bloquean la caja torácica.",
            "Solución Duradera: Elongación axial + apertura con brazos elevados + Lazo de Glisson en C7–T1.",
          ],
        },
        {
          id: "thoracic-pine-opening-routine",
          heading: "2. Rutina Dorsal y Cervical de 10°–18° Sobre Pino Resonante",
          paragraphs: [
            "Recostado con los brazos sobre el carro superior, el tórax se abre de forma uniforme sin presionar las vértebras con plástico duro.",
          ],
          bullets: [
            "Elongación con Brazos Arriba (4 min a 10°–16°): Respira hacia las costillas dejando caer los omóplatos.",
            "Ángeles de Nieve Supinos (3 min a 10°–14°): Abre suavemente codos y pectorales a lo largo del plano.",
            "Complemento con Lazo de Glisson Gratis (3 min a 8°–12°): Alinea C7–T1 en la base del cuello.",
          ],
        },
      ],
      faqs: [
        {
          q: "¿Por qué vuelve la rigidez entre omóplatos tras usar un rodillo de espuma?",
          a: "Los chasquidos en el rodillo dan alivio breve, pero solo la tracción axial y el fortalecimiento dorsal corrigen la postura.",
        },
        {
          q: "¿Puedo aliviar espalda alta y espalda baja en la misma sesión de 10 minutos?",
          a: "Sí: la tabla Evminov con Lazo de Glisson incluido trabaja lumbares, dorsales y cuello en una sola rutina.",
        },
        {
          q: "¿Sirve la tabla plegable de 2 piezas para la postura diaria?",
          a: "Sí: es nuestro modelo compacto más popular para hogar y oficina.",
        },
      ],
    },
    fr: {
      title: "Raideur Thoracique & Nœuds Entre les Omoplates (T1–T12) : Ouvrir le Haut du Dos",
      category: "Hygiène Vertébrale Préventive",
      readTime: "7 min de lecture",
      author: {
        name: "Équipe Éditoriale Biomécanique Evminov",
        role: "Recherche en Mobilité Thoracique",
        credentials: "30 Ans d'Archives de la Méthode Evminov (Depuis 1996)",
      },
      excerpt:
        "Les tensions tenaces entre les omoplates viennent souvent d'épaules enroulées qui surchargent les rhomboïdes. Voici pourquoi l'élongation sur bois dépasse les roues rigides.",
      sections: [
        {
          id: "rhomboid-knot-myth",
          heading: "1. Pourquoi les Nœuds des Rhomboïdes Sont Sur-Étirés",
          paragraphs: [
            "Les pectoraux raccourcis par les écrans attirent le dos thoracique (T1–T12) en cyphose. Écraser le milieu du dos sur une roue plastique n'offre qu'un répit bref sans allongement axial.",
          ],
          bullets: [
            "Cause Réelle : Épaules voûtées verrouillant la cage thoracique.",
            "Stratégie Durable : Décompression axiale + bras levés + Boucle de Glisson sur C7–T1.",
          ],
        },
        {
          id: "thoracic-pine-opening-routine",
          heading: "2. Routine Thoracique & Cervicale à 10°–18° sur Pin Souple",
          paragraphs: [
            "Mains sur le chariot supérieur, vos omoplates s'abaissent et la poitrine s'ouvre sans heurter de plastique dur.",
          ],
          bullets: [
            "Élongation Bras Levés (4 min à 10°–16°) : Respirez dans les côtes en relâchant les omoplates.",
            "Ouverture Thoracique Lente (3 min à 10°–14°) : Glissez doucement les coudes pour étirer les pectoraux.",
            "Option Boucle de Glisson Offerte (3 min à 8°–12°) : Détend C7–T1 à la base de la nuque.",
          ],
        },
      ],
      faqs: [
        {
          q: "Pourquoi la raideur revient-elle vite après un rouleau en mousse ?",
          a: "Le craquement sur rouleau soulage quelques minutes, mais l'élongation axiale régulière rétablit la souplesse durablement.",
        },
        {
          q: "Puis-je décompresser haut et bas du dos dans la même séance ?",
          a: "Oui : grâce à la planche complète et à la Boucle de Glisson incluse, 10 minutes suffisent pour toute la colonne.",
        },
        {
          q: "La version 2 pièces convient-elle pour la posture des épaules ?",
          a: "Oui : c'est notre station compacte la plus choisie au quotidien.",
        },
      ],
    },
    de: {
      title: "BWS-Steifheit & Verspannungen Zwischen den Schulterblättern (T1–T12) Lösen",
      category: "Präventive Wirbelsäulenhygiene",
      readTime: "7 Min. Lesezeit",
      author: {
        name: "Evminov Redaktion für Biomechanik",
        role: "Brustwirbelsäulen- & Haltungsforschung",
        credentials: "30 Jahre Evminov-Methode (Seit 1996)",
      },
      excerpt:
        "Hartnäckige „Knoten“ zwischen den Schulterblättern entstehen meist durch vorgefallene Schultern und verspannte Brustmuskeln. Warum axiale Holzstreckung besser hilft als harte Faszienräder.",
      sections: [
        {
          id: "rhomboid-knot-myth",
          heading: "1. Warum Muskelknoten an den Schulterblättern meist überdehnt sind",
          paragraphs: [
            "Verkürzte Brustmuskeln durch Bildschirmarbeit ziehen T1–T12 nach vorn, sodass Rhomboiden dauerhaft auf Zug stehen. Hartes Abrollen bringt nur kurze Linderung ohne echte Wirbelstreckung.",
          ],
          bullets: [
            "Ursache: Rundrücken durch sitzende Arbeit blockiert den Brustkorb.",
            "Nachhaltiger Ansatz: Axiale Streckung + Armstreckung über Kopf + Glisson-Schlaufe für C7–T1.",
          ],
        },
        {
          id: "thoracic-pine-opening-routine",
          heading: "2. 10°–18° BWS-Öffnung & Glisson-Routine auf Karpaten-Kiefer",
          paragraphs: [
            "Mit gestreckten Armen am oberen Schlitten sinken die Schulterblätter flach auf das Holz ohne harte Druckpunkte auf den Dornfortsätzen.",
          ],
          bullets: [
            "Überkopf-Streckung (4 Min. bei 10°–16°): Tief in die Rippenbögen atmen.",
            "Ruhige „Schnee-Engel“-Bewegung (3 Min. bei 10°–14°): Ellbogen weit führen zur Brustöffnung.",
            "Gratis Glisson-Schlaufe kombinieren (3 Min. bei 8°–12°): Entlastet den Übergang C7–T1.",
          ],
        },
      ],
      faqs: [
        {
          q: "Warum kommt die BWS-Steifheit nach der Faszienrolle schnell zurück?",
          a: "Kurzes Knacken löst nur lokal; tägliche axiale Streckung plus sanfte Rückenkräftigung verändern dauerhaft die Haltung.",
        },
        {
          q: "Kann man oberen und unteren Rücken in einer 10-Minuten-Einheit entlasten?",
          a: "Ja — dank voller Holzauflage und kostenloser Glisson-Schlaufe deckt eine Routine LWS, BWS und HWS ab.",
        },
        {
          q: "Reicht das 2-teilige Klappboard für Schultern und BWS?",
          a: "Ja — es ist unsere beliebteste kompakte Haltungsstation für Zuhause.",
        },
      ],
    },
    uk: {
      title: "Скутість Грудного Відділу (T1–T12) та Біль Між Лопатками: Безпечне Розкриття",
      category: "Профілактична Гігієна Хребта",
      readTime: "7 хв читання",
      author: {
        name: "Редакція біомеханіки хребта Evminov",
        role: "Дослідження грудного відділу та постави",
        credentials: "30 років документації Методу Євмінова (З 1996 р.)",
      },
      excerpt:
        "Вузлики й печіння між лопатками зазвичай з'являються через зсутулені плечі та затиснуті грудні м'язи. Чому осьове подовження на сосні ефективніше за жорсткий масажний ролер чи колесо.",
      sections: [
        {
          id: "rhomboid-knot-myth",
          heading: "1. Чому «вузли» між лопатками насправді перерозтягнуті",
          paragraphs: [
            "Нахил над ноутбуком вкорочує грудні м'язи спереду та тягне грудний відділ (T1–T12) у сутулість. Прокочування пластиковим колесом тисне на хребці лише точково, не повертаючи хребту довжини.",
          ],
          bullets: [
            "Справжня причина: затиснута грудна клітка та зведені вперед плечі.",
            "Рішення: осьове витяжіння з руками вгору + Петля Гліссона на зону C7–T1.",
          ],
        },
        {
          id: "thoracic-pine-opening-routine",
          heading: "2. Розкриття грудного відділу під кутом 10°–18°",
          paragraphs: [
            "Коли спина лежить на пружній сосні, а руки тримаються за каретку зверху, лопатки вільно опускаються без тиску твердого пластику.",
          ],
          bullets: [
            "Потягування руками вгору (4 хв під 10°–16°): дихайте широко в ребра.",
            "Плавні круги ліктями вздовж дошки (3 хв під 10°–14°): м'яке розкриття грудних м'язів.",
            "Додатково Петля Гліссона в подарунок (3 хв під 8°–12°): знімає зажим у зоні C7–T1.",
          ],
        },
      ],
      faqs: [
        {
          q: "Чому після ролера чи колеса скутість між лопатками швидко повертається?",
          a: "Хрускіт дає тимчасове полегшення, тоді як регулярне осьове розвантаження на дошці вирівнює плечовий пояс надовго.",
        },
        {
          q: "Чи можна за один 10-хвилинний сеанс розвантажити й грудний відділ, і поперек?",
          a: "Так — Дошка Євмінова з безкоштовною Петлею Гліссона працює комплексно від шиї до крижів.",
        },
        {
          q: "Чи підійде 2-секційна модель «Зубна щітка» для роботи з поставою й лопатками?",
          a: "Так — це найзручніший компактний варіант для щоденної офісної профілактики.",
        },
      ],
    },
    ru: {
      title: "Скованность Грудного Отдела (T1–T12) и Боль Между Лопатками: Безопасное Раскрытие",
      category: "Профилактическая Гигиена Спины",
      readTime: "7 мин чтения",
      author: {
        name: "Редакция биомеханики позвоночника Evminov",
        role: "Исследования грудного отдела и осанки",
        credentials: "30 лет документации Метода Евминова (С 1996 г.)",
      },
      excerpt:
        "Жжение и «узлы» между лопатками обычно вызваны сутулыми плечами и зажатыми грудными мышцами. Почему осевое вытяжение на сосне работает глубже роллеров и жёстких колёс.",
      sections: [
        {
          id: "rhomboid-knot-myth",
          heading: "1. Почему зажимы между лопатками на самом деле перерастянуты",
          paragraphs: [
            "Работа за экраном укорачивает грудные мышцы и тянет грудной отдел (T1–T12) в сутулость. Прокатывание на пластиковом колесе лишь временно давит на позвонки без осевого удлинения.",
          ],
          bullets: [
            "Причина: зажатая грудная клетка и сведённые вперёд плечи.",
            "Решение: мягкое осевое вытяжение + вытягивание рук вверх + Петля Глиссона для C7–T1.",
          ],
        },
        {
          id: "thoracic-pine-opening-routine",
          heading: "2. Раскрытие грудного отдела под углом 10°–18°",
          paragraphs: [
            "На упругой сосне лопатки свободно ложатся на ровную плоскость, а руки на верхней каретке плавно раскрывают грудную клетку.",
          ],
          bullets: [
            "Вытягивание с руками вверх (4 мин под 10°–16°): спокойное дыхание в рёбра.",
            "Плавные движения локтями вдоль плоскости (3 мин под 10°–14°): мягкое раскрытие плеч.",
            "Дополнительно Петля Глиссона бесплатно (3 мин под 8°–12°): разгрузка перехода C7–T1.",
          ],
        },
      ],
      faqs: [
        {
          q: "Почему после роллера или колеса напряжение между лопатками быстро возвращается?",
          a: "Локальный хруст снимает спазм ненадолго, а регулярная осевая разгрузка на доске формирует устойчивую осанку.",
        },
        {
          q: "Можно ли за 10 минут разгрузить и грудной отдел, и поясницу?",
          a: "Да — Доска Евминова с бесплатной Петлёй Глиссона комплексно работает от шеи до крестца.",
        },
        {
          q: "Подходит ли складная 2-секционная доска для плеч и грудного отдела?",
          a: "Да — это наша самая популярная компактная станция для ежедневной офисной гигиены спины.",
        },
      ],
    },
  },
};
