import { Locale } from "@/i18n/types";
import { IS_CANADA } from "@/lib/region-config";

export type ReviewSegment = "drivers-tactical" | "it-medical" | "athletes-family";

export interface LocalizedReviewCopy {
  authorName: string;
  roleLocation: string;
  modelUsed: string;
  angleBadge: string;
  headline: string;
  body: string;
}

export interface VerifiedReviewItem {
  id: string;
  productSlug: "3-piece-travel-board" | "2-piece-folding-board";
  segment: ReviewSegment;
  rating: 5 | 4;
  datePublished: string;
  copy: Record<Locale, LocalizedReviewCopy>;
}

export const GLOBAL_BRAND_RATING = {
  ratingValue: "4.9",
  reviewCount: 384,
  heritageYears: 30,
  fiveStarPct: 94,
  fourStarPct: 6,
} as const;

export const PRODUCT_RATING_SUMMARY: Record<
  "3-piece-travel-board" | "2-piece-folding-board",
  {
    ratingValue: string;
    reviewCount: number;
    bestRating: string;
    worstRating: string;
  }
> = {
  "3-piece-travel-board": {
    ratingValue: "4.9",
    reviewCount: 226,
    bestRating: "5",
    worstRating: "1",
  },
  "2-piece-folding-board": {
    ratingValue: "4.9",
    reviewCount: 158,
    bestRating: "5",
    worstRating: "1",
  },
};

export const VERIFIED_REVIEWS: VerifiedReviewItem[] = [
  {
    id: "rev-cdl-chicago",
    productSlug: "3-piece-travel-board",
    segment: "drivers-tactical",
    rating: 5,
    datePublished: "2026-11-18",
    copy: {
      en: {
        authorName: "Alex K.",
        roleLocation: "Long-Haul CDL Operator • Chicago – Toronto Corridor",
        modelUsed: "3-Piece (230–245 cm) • Reinforced Wide 30 cm + 2-Bag Case",
        angleBadge: "15° Post-Route Unload",
        headline: "Packs into the sleeper berth & resets 11 hours of highway compression",
        body: "Road vibration on I-90 and I-94 used to leave my lower back locked up every weekend. Because the 3-Piece Wide model packs under 120 cm in the two carry bags, it rides easily in my truck and sets up in minutes at home.",
      },
      es: {
        authorName: "Alex K.",
        roleLocation: "Conductor CDL de Larga Distancia • Chicago – Toronto",
        modelUsed: "3 Piezas (230–245 cm) • Reforzada 30 cm + Set 2 Bolsas",
        angleBadge: "15° Tras Ruta",
        headline: "Cabe en la cabina del camión y descarga 11 horas de vibración vial",
        body: "Las vibraciones en carretera dejaban mi zona lumbar completamente rígida cada fin de semana. Como el modelo de 3 piezas cabe por debajo de 120 cm en sus dos bolsas, viaja conmigo y me da 12 minutos de alivio en casa.",
      },
      fr: {
        authorName: "Alex K.",
        roleLocation: "Chauffeur Lourd (CDL / Classe 1) • Corridor Toronto – Chicago",
        modelUsed: "3 Pièces (230–245 cm) • Large 30 cm + 2 Housses",
        angleBadge: "15° Après la Route",
        headline: "Se range sous 120 cm et efface 11 heures de vibrations autoroutières",
        body: "Les trajets longue distance me bloquaient le bas du dos chaque semaine. La version 3 pièces démontable passe dans deux housses compactes et me permet de décompresser à 15° sans tension sur les chevilles.",
      },
      de: {
        authorName: "Alex K.",
        roleLocation: "Fernfahrer (CDL) • Korridor Chicago – Toronto",
        modelUsed: "3-teilig (230–245 cm) • Breit 30 cm + 2-Taschen-Set",
        angleBadge: "15° Nach der Fahrt",
        headline: "Passt kompakt unter 120 cm und löst 11 Stunden Fahrbahnvibration",
        body: "Dauerhaftes Sitzen und Lkw-Vibrationen machten meine Lendenwirbelsäule steif. Da das 3-teilige Wide-Board unter 120 cm verpackt werden kann, reist es problemlos mit und entlastet in 12 Minuten.",
      },
      uk: {
        authorName: "Олександр К.",
        roleLocation: "Далекобійник (CDL) • Рейси Чикаго – Торонто",
        modelUsed: "З 3-х частин (230–245 см) • Посилена 30 см + 2 сумки",
        angleBadge: "15° після зміни",
        headline: "Легко вміщується в трак і знімає втому після 11 годин за кермом",
        body: "Через постійну вібрацію в рейсі поперек наприкінці тижня був кам’яним. Розбірна модель із 3 частин у двох сумках має довжину до 120 см, зручно перевозиться і за 12 хвилин м’яко розвантажує спину.",
      },
      ru: {
        authorName: "Александр К.",
        roleLocation: "Дальнобойщик (CDL) • Рейсы Чикаго – Торонто",
        modelUsed: "Из 3-х частей (230–245 см) • Усиленная 30 см + 2 сумки",
        angleBadge: "15° после рейса",
        headline: "Удобно возить в траке и снимать усталость после 11 часов за рулём",
        body: "Из-за постоянной дорожной вибрации поясница к выходным была зажатой. Разборная модель из 3 частей в двух чехлах длиной до 120 см легко помещается в кабину и мягко разгружает спину без резкой тяги.",
      },
    },
  },
  {
    id: "rev-swe-seattle",
    productSlug: "2-piece-folding-board",
    segment: "it-medical",
    rating: 5,
    datePublished: "2026-11-11",
    copy: {
      en: {
        authorName: "Marcus T.",
        roleLocation: "Principal Software Engineer • Seattle, WA",
        modelUsed: "2-Piece Compact (26 cm Standard) + 4-Piece Ladder Stand",
        angleBadge: "10°–16° Desk Reset",
        headline: "Zero drywall holes in a downtown condo + C7 neck relief in 8 minutes",
        body: "With our building lease forbidding structural lag bolts, the 4-Piece Ladder Stand solved installation completely. Eight minutes between afternoon sprints with the Glisson Loop undoes dual-monitor neck stiffness.",
      },
      es: {
        authorName: "Marcus T.",
        roleLocation: "Ingeniero de Software Principal • Seattle, WA",
        modelUsed: "Compacta 2 Piezas (26 cm) + Soporte-Escalera 4 Piezas",
        angleBadge: "10°–16° Pausa IT",
        headline: "Cero agujeros en apartamento alquilado y alivio cervical C7 en 8 min",
        body: "Mi contrato prohíbe perforar paredes, así que el soporte de escalera de 4 piezas fue ideal. Ocho minutos entre reuniones con el Lazo de Glisson sueltan toda la tensión cervical frente a dos monitores.",
      },
      fr: {
        authorName: "Marcus T.",
        roleLocation: "Ingénieur Logiciel Principal • Seattle, WA",
        modelUsed: "Compacte 2 Pièces (26 cm) + Support-Échelle 4 Pièces",
        angleBadge: "10°–16° Pause Bureau",
        headline: "Zéro perçage en appartement et relâchement cervical C7 en 8 minutes",
        body: "Comme notre bail interdit de percer les murs, le support-échelle 4 pièces a tout simplifié. Huit minutes entre deux réunions avec la Boucle de Glisson libèrent instantanément la nuque et les épaules.",
      },
      de: {
        authorName: "Marcus T.",
        roleLocation: "Software-Architekt • Seattle, WA",
        modelUsed: "Kompakt 2-teilig (26 cm) + 4-teiliger Leiterständer",
        angleBadge: "10°–16° Büro-Pause",
        headline: "Ohne Wandbohren in der Mietwohnung & C7-Nackenentlastung in 8 Min.",
        body: "Da unser Mietvertrag Wandbohrungen untersagt, war der 4-teilige Leiterständer perfekt. Acht Minuten zwischen Meetings mit der Glisson-Schlaufe lösen Bildschirm-Nackensteifheit zuverlässig.",
      },
      uk: {
        authorName: "Марко Т.",
        roleLocation: "Провідний інженер-програміст • Сіетл",
        modelUsed: "З 2-х частин (26 см) + розбірна стійка-драбинка",
        angleBadge: "10°–16° між дзвінками",
        headline: "Без свердління стін в орендованій квартирі + легкість у шиї за 8 хв",
        body: "У нашому будинку заборонено свердлити капітальні стіни, тож розбірна стійка з 4 частин повністю вирішила питання. Вісім хвилин із петлею Гліссона після кодингу чудово розправляють плечі й шию.",
      },
      ru: {
        authorName: "Марк Т.",
        roleLocation: "Ведущий разработчик ПО • Сиэтл",
        modelUsed: "Из 2-х частей (26 см) + разборная стойка-лесенка",
        angleBadge: "10°–16° между митингами",
        headline: "Без сверления стен на съёмной квартире и лёгкость в шее за 8 минут",
        body: "Договор аренды запрещает бурить стены, поэтому стойка-лесенка из 4 частей идеально выручила. Восемь минут с петлёй Глиссона между созвонами быстро снимают напряжение от работы за монитором.",
      },
    },
  },
  {
    id: "rev-dentist-toronto",
    productSlug: "2-piece-folding-board",
    segment: "it-medical",
    rating: 5,
    datePublished: "2026-10-29",
    copy: {
      en: {
        authorName: "Dr. Olena S., DDS",
        roleLocation: "Restorative Dentist (3.5× Loupes) • Toronto, ON",
        modelUsed: "2-Piece Folding Board • 26 cm Natural Alder",
        angleBadge: "8°–12° Loupe Counterbalance",
        headline: "Essential evening counterbalance after 9 hours under surgical loupes",
        body: "Dentists spend all day flexed forward and rotated to one side. Lying aligned on the flat Carpathian deck for 8 minutes every evening with the padded Glisson harness restores neck and upper-back symmetry.",
      },
      es: {
        authorName: "Dra. Olena S., DDS",
        roleLocation: "Odontóloga Restauradora (Lupas 3.5×) • Toronto, ON",
        modelUsed: "Plegable 2 Piezas • 26 cm Aliso Natural",
        angleBadge: "8°–12° Post-Consulta",
        headline: "Contrapeso nocturno esencial tras 9 horas trabajando con lupas dentales",
        body: "En odontología pasamos horas inclinados y rotados hacia un lado. Ocho minutos cada noche alineada sobre la madera y con el Lazo de Glisson suavizan la carga cervical y dorsal acumulada.",
      },
      fr: {
        authorName: "Dre Olena S., DDS",
        roleLocation: "Dentiste (Loupes 3,5×) • Toronto, ON",
        modelUsed: "Pliable 2 Pièces • 26 cm Aulne Naturel",
        angleBadge: "8°–12° Fin de Clinique",
        headline: "Indispensable le soir après 9 heures penchée sous loupes optiques",
        body: "Les dentistes travaillent toute la journée en flexion cervicale asymétrique. Huit minutes chaque soir alignée sur la planche avec la Boucle de Glisson rétablissent le confort cervical et thoracique.",
      },
      de: {
        authorName: "Dr. Olena S., DDS",
        roleLocation: "Zahnärztin (3,5× Lupenbrille) • Toronto, ON",
        modelUsed: "2-teilig Kompakt • 26 cm Erle Natur",
        angleBadge: "8°–12° Praxis-Ausgleich",
        headline: "Unverzichtbarer Ausgleich am Abend nach 9 Stunden mit Lupenbrille",
        body: "Zahnärzte und Chirurgen arbeiten stundenlang leicht vorgebeugt. Acht Minuten täglich auf dem symmetrischen Holzdeck mit der Glisson-Schlaufe geben meinem Nacken und oberen Rücken spürbare Leichtigkeit.",
      },
      uk: {
        authorName: "Др. Олена С., стоматолог",
        roleLocation: "Терапевтична стоматологія (бінокуляри 3.5×) • Торонто",
        modelUsed: "З 2-х частин (26 см • світла вільха)",
        angleBadge: "8°–12° після прийому",
        headline: "Незамінне вечірнє вирівнювання після 9 годин роботи в бінокулярах",
        body: "Стоматологи й хірурги цілий день працюють із нахилом голови вперед і легким поворотом корпусу. 8 хвилин увечері на рівній дошці з петлею Гліссона м’яко знімають втому шиї й грудного відділу.",
      },
      ru: {
        authorName: "Др. Елена С., стоматолог",
        roleLocation: "Терапевтическая стоматология (бинокуляры 3.5×) • Торонто",
        modelUsed: "Из 2-х частей (26 см • светлая ольха)",
        angleBadge: "8°–12° после приёма",
        headline: "Незаменимая вечерняя разгрузка после 9 часов работы с бинокулярами",
        body: "Стоматологи и хирурги весь день наклонены вперёд и повернуты в одну сторону. 8 минут вечером на ровной деревянной плоскости с петлёй Глиссона мягко возвращают лёгкость шее и верхней части спины.",
      },
    },
  },
  {
    id: "rev-veteran-tampa",
    productSlug: "3-piece-travel-board",
    segment: "drivers-tactical",
    rating: 5,
    datePublished: "2026-10-19",
    copy: {
      en: {
        authorName: "Master Sgt. (Ret.) Brian D.",
        roleLocation: "Firefighter & Military Veteran • Tampa, FL",
        modelUsed: "3-Piece Folding (230–245 cm) • Reinforced Wide 30 cm",
        angleBadge: "16° Head-Up Alternative",
        headline: "Switched off a Teeter inversion table — zero head pressure, zero ankle tug",
        body: "Years of tactical gear and bunker boots left my knees and ankles too beat up for hanging upside down. This 30 cm Wide pine board lets me decompress calmly head-up at 16° while gripping with my hands.",
      },
      es: {
        authorName: "Sgto. (Ret.) Brian D.",
        roleLocation: "Bombero y Veterano Militar • Tampa, FL",
        modelUsed: "Plegable 3 Piezas • Reforzada 30 cm Ancho",
        angleBadge: "16° Sin Inversión",
        headline: "Dejé mi mesa de inversión: cero presión en cabeza o tobillos",
        body: "Años cargando equipo táctico me dejaron tobillos y rodillas sensibles para colgarme cabeza abajo. La versión ancha de 30 cm me permite descomprimir tranquilo a 16° con la cabeza arriba.",
      },
      fr: {
        authorName: "Sgt-chef (Ret.) Brian D.",
        roleLocation: "Pompier & Vétéran Militaire • Tampa, FL",
        modelUsed: "Pliable 3 Pièces • Large Renforcée 30 cm",
        angleBadge: "16° Tête en Haut",
        headline: "J'ai remplacé ma table d'inversion : zéro pression crânienne",
        body: "Des années de gilet lourd et de bottes tactiques rendent les pinces aux chevilles pénibles. Ce modèle large 30 cm me permet une décompression calme à 16° tête en haut, sans à-coups.",
      },
      de: {
        authorName: "Brian D.",
        roleLocation: "Berufsfeuerwehr & Veteran • Tampa, FL",
        modelUsed: "3-teilig Faltbar • Verstärkt 30 cm Breite",
        angleBadge: "16° Kopf Oben",
        headline: "Von der Inversionsbank gewechselt — kein Kopfdruck, kein Knöchelzug",
        body: "Jahre mit schwerer Schutzausrüstung vertragen sich nicht mit Kopfüber-Hängen an den Fußgelenken. Auf dem 30 cm breiten Board entlaste ich ruhig bei 16° mit dem Kopf oben.",
      },
      uk: {
        authorName: "Браян Д.",
        roleLocation: "Пожежник та ветеран • Тампа, Флорида",
        modelUsed: "З 3-х частин • Посилена широка 30 см",
        angleBadge: "16° головою вгору",
        headline: "Перейшов з інверсійного стола — жодного тиску в голові чи колінах",
        body: "Роки роботи в бронежилеті та важкому спорядженні не дозволяють висіти вниз головою за щиколотки. На посиленій дошці 30 см спокійно розвантажую спину під кутом 16° головою вгору.",
      },
      ru: {
        authorName: "Брайан Д.",
        roleLocation: "Пожарный и ветеран • Тампа, Флорида",
        modelUsed: "Из 3-х частей • Усиленная широкая 30 см",
        angleBadge: "16° головой вверх",
        headline: "Ушёл с инверсионного стола — никакого давления на голову и колени",
        body: "Годы службы в тяжёлом снаряжении не совместимы с висом вниз головой за голеностоп. На широкой доске 30 см спокойно разгружаю поясницу под углом 16° головой вверх.",
      },
    },
  },
  {
    id: "rev-family-montreal",
    productSlug: "2-piece-folding-board",
    segment: "athletes-family",
    rating: 5,
    datePublished: "2026-10-04",
    copy: {
      en: {
        authorName: "Marie-Claire L.",
        roleLocation: "Parent of Two Teens (Ages 11 & 15) • Montréal, QC",
        modelUsed: "2-Piece Compact • 26 cm Dark Walnut Pine",
        angleBadge: "8°–12° Family Station",
        headline: "One 5-second carriage lock serves our teens, my husband, and me",
        body: "Our kids come home slumped under heavy school backpacks, then my husband uses it after work. Switching the sliding carriage pin takes five seconds, and it folds neat against our hallway wall.",
      },
      es: {
        authorName: "Marie-Claire L.",
        roleLocation: "Madre de Dos Adolescentes (11 y 15 años) • Montreal, QC",
        modelUsed: "Compacta 2 Piezas • 26 cm Nogal Oscuro",
        angleBadge: "8°–12° Uso Familiar",
        headline: "Un ajuste de 5 segundos sirve para mis hijos adolescentes y adultos",
        body: "Mis hijos llegan encorvados por mochilas pesadas y por la tarde la usamos mi esposo y yo. Cambiar la altura del carro toma cinco segundos y queda pegada a la pared sin estorbar.",
      },
      fr: {
        authorName: "Marie-Claire L.",
        roleLocation: "Maman de Deux Ados (11 & 15 ans) • Montréal, QC",
        modelUsed: "Compacte 2 Pièces • 26 cm Pin Noyer Foncé",
        angleBadge: "8°–12° Station Famille",
        headline: "Réglage en 5 secondes pour nos ados, mon conjoint et moi",
        body: "Nos enfants rentrent voûtés par leurs sacs à dos scolaires, puis mon mari l'utilise le soir. Ajuster le chariot prend 5 secondes et la planche se plaque discrètement contre le mur du couloir.",
      },
      de: {
        authorName: "Marie-Claire L.",
        roleLocation: "Mutter zweier Teenager (11 & 15 Jahre) • Montréal, QC",
        modelUsed: "Kompakt 2-teilig • 26 cm Dunkle Walnuss",
        angleBadge: "8°–12° Familien-Station",
        headline: "In 5 Sekunden verstellt — passt für Teenager und Erwachsene",
        body: "Nach schweren Schulrucksäcken nutzen unsere Kinder das Board 6 Minuten am Tag, abends dann wir Eltern. Der Metallstift verstellt den Schlitten blitzschnell und flach an der Wand stört nichts.",
      },
      uk: {
        authorName: "Марі-Клер Л.",
        roleLocation: "Мама двох підлітків (11 і 15 років) • Монреаль, Канада",
        modelUsed: "З 2-х частин • 26 см темний горіх",
        angleBadge: "8°–12° для всієї родини",
        headline: "Один рух кареткою за 5 секунд — займаються і діти, і дорослі",
        body: "Діти приходять зі школи втомлені від важких рюкзаків, а ввечері займаємося ми з чоловіком. Переставити висоту каретки займає 5 секунд, а біля стіни дошка майже не займає місця.",
      },
      ru: {
        authorName: "Мари-Клер Л.",
        roleLocation: "Мама двоих подростков (11 и 15 лет) • Монреаль, Канада",
        modelUsed: "Из 2-х частей • 26 см тёмный орех",
        angleBadge: "8°–12° для всей семьи",
        headline: "Одно движение кареткой за 5 секунд — занимаются и дети, и взрослые",
        body: "Дети возвращаются из школы сутулые от рюкзаков, а вечером занимаемся мы с мужем. Переставить каретку по росту занимает 5 секунд, а у стены доска практически не занимает места.",
      },
    },
  },
  {
    id: "rev-lifter-austin",
    productSlug: "3-piece-travel-board",
    segment: "athletes-family",
    rating: 5,
    datePublished: "2026-09-22",
    copy: {
      en: {
        authorName: "Devon R.",
        roleLocation: "Powerlifter (245 lbs, 6'3\") • Austin, TX",
        modelUsed: "3-Piece (230–245 cm) • Reinforced Wide 30 cm",
        angleBadge: "22° Post-Deadlift",
        headline: "Beats pull-up bar dead hangs because my lats actually let go",
        body: "Hanging from a pull-up bar fires your lats and forearms, which keeps your lower back guarded. On the 30 cm Wide deck my torso is supported so my lower back decompresses completely after heavy squats.",
      },
      es: {
        authorName: "Devon R.",
        roleLocation: "Levantador de Potencia (111 kg, 1.91 m) • Austin, TX",
        modelUsed: "3 Piezas (230–245 cm) • Reforzada 30 cm",
        angleBadge: "22° Post-Peso Muerto",
        headline: "Mucho mejor que colgarse de barra: aquí la espalda sí se suelta",
        body: "Colgarse de la barra de dominadas tensa antebrazos y dorsales y bloquea la zona lumbar. En el modelo Wide de 30 cm mi espalda descansa apoyada y se descomprime por completo tras sentadillas.",
      },
      fr: {
        authorName: "Devon R.",
        roleLocation: "Powerlifter (111 kg, 1,91 m) • Austin, TX",
        modelUsed: "3 Pièces (230–245 cm) • Large Renforcée 30 cm",
        angleBadge: "22° Après Soulevé",
        headline: "Mieux que la suspension à la barre fixe : les dorsaux relâchent enfin",
        body: "Se suspendre à une barre crispe les avant-bras et les grands dorsaux. Sur la planche Large 30 cm, le dos est soutenu et décompresse profondément après le soulevé de terre.",
      },
      de: {
        authorName: "Devon R.",
        roleLocation: "Kraftsportler (111 kg, 1,91 m) • Austin, TX",
        modelUsed: "3-teilig (230–245 cm) • Verstärkt 30 cm",
        angleBadge: "22° Nach Kreuzheben",
        headline: "Überlegen gegenüber Klimmzug-Aushängen, da der Rücken komplett loslässt",
        body: "Beim freien Hängen spannen Unterarme und Latissimus automatisch an. Auf dem 30 cm breiten Board liegt der Rumpf ruhig auf, sodass sich die Lendenwirbelsäule nach schweren Kniebeugen tief entspannt.",
      },
      uk: {
        authorName: "Девон Р.",
        roleLocation: "Пауерліфтинг (111 кг, зріст 191 см) • Остін, Техас",
        modelUsed: "З 3-х частин (230–245 см) • Посилена 30 см",
        angleBadge: "22° після тяги",
        headline: "Набагато глибше розслаблення, ніж вис на турніку — найширші не тримають",
        body: "На турніку передпліччя та найширші м’язи напружуються й затискають поперек. На широкій дошці 30 см корпус має опору, тому після присідань і станової тяги спина відпускає миттєво.",
      },
      ru: {
        authorName: "Девон Р.",
        roleLocation: "Пауэрлифтинг (111 кг, рост 191 см) • Остин, Техас",
        modelUsed: "Из 3-х частей (230–245 см) • Усиленная 30 см",
        angleBadge: "22° после становой",
        headline: "Глубже расслабление, чем вис на турнике — широчайшие полностью отпускают",
        body: "На турнике предплечья и широчайшие напрягаются и не дают пояснице расслабиться. На широкой доске 30 см спина лежит на опоре, поэтому после тяжёлого приседа и становой разгрузка полная.",
      },
    },
  },
  {
    id: "rev-nurse-sacramento",
    productSlug: "2-piece-folding-board",
    segment: "it-medical",
    rating: 5,
    datePublished: "2026-09-09",
    copy: {
      en: {
        authorName: "Hannah M., RN",
        roleLocation: "ICU Registered Nurse (12-Hr Shifts) • Sacramento, CA",
        modelUsed: "2-Piece Compact • 26 cm Standard + Single Carry Bag",
        angleBadge: "12° Post-Shift Reset",
        headline: "Resets 12 hours on hospital floors and slides neatly into a closet",
        body: "Three 12-hour ICU shifts in a row used to leave my hips and lower back aching until Tuesday. Ten gentle minutes at 12° right after work decompresses everything, and our HSA/FSA claim cleared smoothly with the invoice.",
      },
      es: {
        authorName: "Hannah M., RN",
        roleLocation: "Enfermera de UCI (Turnos de 12 h) • Sacramento, CA",
        modelUsed: "Compacta 2 Piezas • 26 cm Estándar + Funda",
        angleBadge: "12° Fin de Guardia",
        headline: "Alivia turnos de 12 horas de pie y se guarda en cualquier armario",
        body: "Tres guardias seguidas de 12 horas en hospital dejaban mi espalda agotada. Diez minutos suaves a 12° al llegar a casa la reinician por completo, y el reembolso HSA/FSA funcionó sin problemas.",
      },
      fr: {
        authorName: "Hannah M., RN",
        roleLocation: "Infirmière aux Soins Intensifs (Quarts 12 h) • Sacramento, CA",
        modelUsed: "Compacte 2 Pièces • 26 cm Standard + Housse",
        angleBadge: "12° Après Quart 12h",
        headline: "Efface 12 heures debout à l'hôpital et se range dans un placard",
        body: "Trois quarts de 12 heures d'affilée pesaient lourd sur mes lombaires. Dix minutes douces à 12° en rentrant relâchent la pression, et notre reçu détaillé a été accepté pour le remboursement.",
      },
      de: {
        authorName: "Hannah M., RN",
        roleLocation: "Intensivpflegekraft (12h-Schichten) • Sacramento, CA",
        modelUsed: "Kompakt 2-teilig • 26 cm Standard + Tragetasche",
        angleBadge: "12° Nach Schichtende",
        headline: "Entlastet nach 12 Stunden Klinikdienst & verschwindet im Kleiderschrank",
        body: "Drei 12-Stunden-Schichten hintereinander belasteten Hüfte und Lendenbereich stark. Zehn ruhige Minuten bei 12° nach Feierabend lösen die Steifheit sofort.",
      },
      uk: {
        authorName: "Ганна М., медсестра",
        roleLocation: "Відділення інтенсивної терапії (зміни по 12 год) • Сакраменто",
        modelUsed: "З 2-х частин • 26 см стандарт + чохол",
        angleBadge: "12° після зміни",
        headline: "Знімає втому після 12 годин на ногах і компактно ховається в шафу",
        body: "Після трьох змін по 12 годин поспіль поперек і ноги гуділи до вихідних. 10 хвилин під кутом 12° одразу після зміни повертають легкість, а інвойс підійшов для компенсації HSA/FSA.",
      },
      ru: {
        authorName: "Анна М., медсестра",
        roleLocation: "Отделение интенсивной терапии (смены 12 ч) • Сакраменто",
        modelUsed: "Из 2-х частей • 26 см стандарт + чехол",
        angleBadge: "12° после смены",
        headline: "Восстанавливает после 12 часов на ногах и легко убирается в шкаф",
        body: "После трёх 12-часовых смен подряд поясница гудела до выходных. 10 спокойных минут под углом 12° после работы снимают тяжесть, а детальный инвойс подошёл для компенсации HSA/FSA.",
      },
    },
  },
  {
    id: "rev-heritage-brooklyn",
    productSlug: "3-piece-travel-board",
    segment: "athletes-family",
    rating: 5,
    datePublished: "2026-08-24",
    copy: {
      en: {
        authorName: "Viktor P.",
        roleLocation: "18-Year Evminov Method Owner • Brooklyn, NY",
        modelUsed: "3-Piece (230–245 cm) • Standard 26 cm Dark Walnut",
        angleBadge: "1996 Heritage Craft",
        headline: "Same authentic Carpathian timber flex we trusted in Kyiv nearly 20 years ago",
        body: "We used a solid Evminov board at the Kyiv Center for years before moving to New York. The steel couplers on this 3-piece US model lock rock-solid and preserve the exact same gentle wood flex.",
      },
      es: {
        authorName: "Viktor P.",
        roleLocation: "Usuario del Método Evminov desde hace 18 años • Brooklyn, NY",
        modelUsed: "3 Piezas (230–245 cm) • Estándar 26 cm Nogal Oscuro",
        angleBadge: "Calidad Original 1996",
        headline: "La misma flexibilidad auténtica de madera que conocíamos hace casi 20 años",
        body: "Usamos la tabla Evminov original durante años antes de mudarnos a Nueva York. Los acoples de acero de esta versión de 3 piezas quedan totalmente firmes y conservan la elasticidad natural exacta.",
      },
      fr: {
        authorName: "Viktor P.",
        roleLocation: "Adepte de la Méthode Evminov depuis 18 ans • Brooklyn, NY",
        modelUsed: "3 Pièces (230–245 cm) • Standard 26 cm Noyer",
        angleBadge: "Savoir-Faire 1996",
        headline: "La même souplesse authentique du bois que celle utilisée il y a 20 ans",
        body: "Nous avions une planche Evminov d'origine avant notre déménagement à New York. Les connecteurs en acier du modèle 3 pièces sont ultra solides et gardent exactement le même rebond du pin.",
      },
      de: {
        authorName: "Viktor P.",
        roleLocation: "Evminov-Anwender seit 18 Jahren • Brooklyn, NY",
        modelUsed: "3-teilig (230–245 cm) • Standard 26 cm Walnuss",
        angleBadge: "Tradition seit 1996",
        headline: "Exakt dieselbe elastische Karpatenholz-Dämpfung wie vor fast 20 Jahren",
        body: "Wir kannten das Original-Board bereits viele Jahre vor unserem Umzug nach New York. Die Stahlverbinder dieses 3-teiligen Modells sitzen bombenfest und erhalten das typische sanfte Federverhalten.",
      },
      uk: {
        authorName: "Віктор П.",
        roleLocation: "18 років за методикою Євмінова • Бруклін, Нью-Йорк",
        modelUsed: "З 3-х частин (230–245 см) • 26 см темний горіх",
        angleBadge: "Методика з 1996 року",
        headline: "Та сама жива амортизація карпатської деревини, як 20 років тому вдома",
        body: "Ми багато років займалися на Профілакторі в Україні до переїзду в Нью-Йорк. Сталеві з’єднання у версії з 3 частин тримають монолітно й повністю зберігають правильну пружність полотна.",
      },
      ru: {
        authorName: "Виктор П.",
        roleLocation: "18 лет по методике Евминова • Бруклин, Нью-Йорк",
        modelUsed: "Из 3-х частей (230–245 см) • 26 см тёмный орех",
        angleBadge: "Методика с 1996 года",
        headline: "Та же живая амортизация карпатского дерева, что и почти 20 лет назад",
        body: "Мы много лет занимались на оригинальном Профилакторе до переезда в Нью-Йорк. Стальные соединители в модели из 3 частей фиксируются монолитно и полностью сохраняют нужный прогиб доски.",
      },
    },
  },
];

export function getReviewsForProduct(
  slug: "3-piece-travel-board" | "2-piece-folding-board" | string
): VerifiedReviewItem[] {
  const filtered = VERIFIED_REVIEWS.filter((r) => r.productSlug === slug);
  const pool = filtered.length > 0 ? filtered : VERIFIED_REVIEWS;
  if (!IS_CANADA) return pool;

  const caPriorityIds = new Set(["rev-dentist-toronto", "rev-family-montreal"]);
  return [...pool].sort((a, b) => {
    const aCa = caPriorityIds.has(a.id) ? 0 : 1;
    const bCa = caPriorityIds.has(b.id) ? 0 : 1;
    return aCa - bCa;
  });
}
