"use client";

import { useState } from "react";
import { Award, CheckCircle2, Layers } from "lucide-react";
import { Locale } from "@/i18n/types";
import { type EuWave1Locale, IS_CANADA, IS_EUROPE, IS_UKRAINE } from "@/lib/region-config";
import type { FullExperienceLocale } from "@/lib/regional-experience";
import { OptimizedImage } from "@/components/ui/OptimizedImage";

interface HotspotItem {
  id: string;
  xPct: number;
  yPct: number;
  image: string;
  specBadge: string;
  title: Record<FullExperienceLocale, string>;
  detail: Record<FullExperienceLocale, string>;
}

const HOTSPOTS: HotspotItem[] = [
  {
    id: "pine",
    xPct: 52,
    yPct: 54,
    image: "/images/authentic/evminov-pine-wood-detail.jpg",
    specBadge: "Carpathian Pine • 3–5 mm Natural Flex",
    title: {
      en: "Solid Carpathian Pine Elastic Panel",
      es: "Panel Elástico de Pino de los Cárpatos",
      fr: "Panneau Élastique en Pin des Carpates",
      de: "Elastische Platte aus Karpaten-Kiefer",
      pl: "Elastyczna Płyta z Karpackiej Sosny",
      nl: "Elastisch Paneel van Karpatisch Grenen",
      uk: "Пружна панель із карпатської сосни",
      ru: "Упругая панель из карпатской сосны",
      it: "Pannello Elastico in Pino dei Carpazi",
      cs: "Pružný Panel z Karpatské Borovice",
      sk: "Pružný Panel z Karpatskej Borovice",
      ro: "Panou Elastic din Pin Carpatin",
      pt: "Painel Elástico em Pinho dos Cárpatos",
      sv: "Elastisk Panel av Karpaterfuru",
      hu: "Rugalmas Kárpáti Fenyő Panel",
      he: "לוח גמיש מעץ אורן קרפטי מלא",
    },
    detail: {
      en: "Kiln-dried solid Carpathian pine delivers micro-amortization when lying down — absorbing joint shock unlike rigid metal benches.",
      es: "Pino macizo de los Cárpatos secado al horno que amortigua suavemente cada movimiento sin rigidez metálica.",
      fr: "Le pin massif séché au four offre une micro-souplesse naturelle, sans la dureté d'un banc métallique.",
      de: "Kammergetrocknete Karpaten-Kiefer federt sanft ab und fühlt sich warm wie ein hochwertiges Möbelstück an.",
      pl: "Suszone komorowo lite drewno sosnowe amortyzuje ruch i wygląda w domu jak ciepły mebel premium.",
      nl: "Ovengedroogd massief grenen geeft zachte vering en oogt in huis als een warm designmeubel.",
      uk: "Сушена масивна карпатська сосна створює м’яку мікро-амортизацію та виглядає вдома як живі дизайнерські меблі.",
      ru: "Камерная сушка отборной карпатской сосны даёт мягкую микро-амортизацию и выглядит как тёплая дизайнерская мебель.",
      it: "Il pino massello essiccato in forno offre micro-ammortizzazione naturale e si integra come un arredo caldo in casa.",
      cs: "Sušená karpatská borovice jemně pruží při ležení a působí v pokoji jako teplý kus nábytku.",
      sk: "Sušená karpatská borovica jemne pruží pri ležaní a vyzerá v dome ako teplý dizajnový nábytok.",
      ro: "Pinul masiv uscat în cuptor oferă micro-amortizare naturală și arată acasă ca o piesă caldă de mobilier.",
      pt: "Pinho maciço seco em estufa proporciona micro-amortecimento natural e visual acolhedor em casa.",
      sv: "Ugnstorkad massiv furu ger mjuk svikt och smälter in hemma som en varm nordisk möbel.",
      hu: "A kamrában szárított tömör fenyő finom rugalmasságot ad és meleg bútordarabként illik a szobába.",
      he: "עץ אורן קרפטי מלא מיובש בתנור מעניק גמישות טבעית ועדינה — ללא הקשיחות של ספסלי מתכת.",
    },
  },
  {
    id: "carriage",
    xPct: 36,
    yPct: 41,
    image: "/images/products/board-carriage-locking-pin.jpg",
    specBadge: "Patented Steel Pin • 1-Second Lock",
    title: {
      en: "Patented Sliding Carriage & Pin",
      es: "Carro Deslizante Patentado con Pasador",
      fr: "Chariot Coulissant Breveté",
      de: "Patentierter Gleitschlitten & Rastbolzen",
      pl: "Opatentowany Wózek z Blokadą",
      nl: "Gepatenteerde Glijwagen met Borgpen",
      uk: "Запатентована рухома каретка",
      ru: "Запатентованная подвижная каретка",
      it: "Carrello Scorrevole Brevettato",
      cs: "Patentovaný Posuvný Vozík",
      sk: "Patentovaný Posuvný Vozík",
      ro: "Cărucior Glisant Brevetat",
      pt: "Carro Deslizante Patenteado",
      sv: "Patenterad Glidvagn & Låssprint",
      hu: "Szabadalmaztatott Csúszókocsi",
      he: "עגלת החלקה פטנטית ופין נעילה",
    },
    detail: {
      en: "Slides smoothly along the panel to fit any torso height from 4'5\" to 6'7\" (135–200 cm) and locks securely with a machined steel pin.",
      es: "Se ajusta en 1 segundo a cualquier estatura (135–200 cm) con pasador de acero mecanizado.",
      fr: "S'adapte en une seconde de 135 à 200 cm avec une goupille de verrouillage en acier usiné.",
      de: "Passt sich in 1 Sekunde jeder Körpergröße (135–200 cm) über einen präzisen Stahlbolzen an.",
      pl: "Przesuwa się w sekundę do każdego wzrostu (135–200 cm) i blokuje stalowym trzpieniem.",
      nl: "Schuift soepel voor iedere lengte (135–200 cm) en vergrendelt met een massief stalen pen.",
      uk: "Миттєво підлаштовується під зріст від 135 до 200 см (для підлітків і дорослих) та надійно фіксується сталевим штифтом.",
      ru: "Мгновенно подстраивается под рост от 135 до 200 см и надёжно фиксируется стальным штифтом.",
      it: "Scorre facilmente lungo la tavola per adattarsi ad altezze da 135 a 200 cm con perno in acciaio.",
      cs: "Plynule se přizpůsobí výšce postavy 135–200 cm a zajistí se ocelovým čepem.",
      sk: "Plynulo sa prispôsobí výške 135–200 cm a pevne sa zaistí oceľovým kolíkom.",
      ro: "Glisează ușor pentru înălțimi între 135 și 200 cm și se blochează sigur cu bolt din oțel.",
      pt: "Desliza suavemente para alturas de 135 a 200 cm com trava em pino de aço.",
      sv: "Glider smidigt för kroppslängd 135–200 cm och låser säkert med stålsprint.",
      hu: "135–200 cm közötti testmagassághoz másodpercek alatt beállítható acél rögzítőcsappal.",
      he: "נע בחופשיות לאורך הלוח להתאמה לכל גובה (135–200 ס\"מ) וננעל בביטחון עם פין פלדה.",
    },
  },
  {
    id: "handles",
    xPct: 28,
    yPct: 31,
    image: "/images/products/board-studio-carriage.jpg",
    specBadge: "Zero-Pinch Soft-Grip Handles",
    title: {
      en: "Ergonomic Hand & Foot Cushioned Grips",
      es: "Empuñaduras Acolchadas Ergonómicas",
      fr: "Poignées Souples Antidérapantes",
      de: "Ergonomische Soft-Grip-Griffe",
      pl: "Ergonomiczne Miękkie Uchwyty",
      nl: "Ergonomische Zachte Handgrepen",
      uk: "Ергономічні м’які ручки-фіксатори",
      ru: "Эргономичные мягкие рукоятки",
      it: "Impugnature Ergonomiche Imbottite",
      cs: "Ergonomická Měkčená Madla",
      sk: "Ergonomické Mäkké Rukoväte",
      ro: "Mânere Ergonomice Căptușite",
      pt: "Pegas Ergonómicas Acolchoadas",
      sv: "Ergonomiska Mjuka Handtag",
      hu: "Ergonomikus Puha Markolatok",
      he: "ידיות אחיזה מרופדות וארגונומיות",
    },
    detail: {
      en: "Dual grip geometry lets your hands rest comfortably overhead without wrist strain or your shins anchor lightly for gentle core drills.",
      es: "Doble posición para descansar muñecas arriba o sujetar suavemente las piernas.",
      fr: "Double prise pour reposer les poignets sans tension ou maintenir les jambes en douceur.",
      de: "Zwei Griffebenen entlasten Handgelenke und ermöglichen sanfte Halteübungen.",
      pl: "Podwójny chwyt bez obciążania nadgarstków przy rozciąganiu i ćwiczeniach core.",
      nl: "Dubbele greep voor ontspannen polsen en gecontroleerde buikoefeningen.",
      uk: "Подвійний хват не перетискає зап’ястя при потягуванні та зручно підтримує ноги під час легких вправ для кору.",
      ru: "Двойной хват бережёт запястья при вытяжении и удобно поддерживает ноги при мягких упражнениях.",
      it: "Doppia impugnatura per rilassare i polsi sopra la testa o sostenere delicatamente le gambe.",
      cs: "Dvojitý úchop šetří zápěstí při protažení a pohodlně podepře nohy při lehkém posilování.",
      sk: "Dvojitý úchop chráni zápästia pri naťahovaní a pohodlne drží nohy pri jemných cvikoch.",
      ro: "Prinderea dublă protejează încheieturile și susține confortabil picioarele în exerciții ușoare.",
      pt: "Dupla pega confortável protege os pulsos acima da cabeça ou apoia suavemente as pernas.",
      sv: "Dubbelt grepp som avlastar handlederna och ger mjukt stöd vid bålträning.",
      hu: "Kettős fogás a csukló kímélésére nyújtás közben és a lábak finom megtámasztására.",
      he: "מבנה אחיזה כפול מאפשר מנוחה נוחה לידיים מעל הראש או תמיכה עדינה לרגליים.",
    },
  },
  {
    id: "bracket",
    xPct: 76,
    yPct: 26,
    image: "/images/products/board-wall-mount-hardware.jpg",
    specBadge: "330 lbs / 150 kg Rated Steel Hardware",
    title: {
      en: "Quick-Detach Bracket & Angle Cable",
      es: "Soporte Metálico de 150 kg y Cable",
      fr: "Crochet Acier 150 kg & Câble de Réglage",
      de: "Stahlhalterung (150 kg) & Winkel-Seil",
      pl: "Stalowy Uchwyt 150 kg i Linka Kąta",
      nl: "Stalen Wandbeugel (150 kg) & Kabel",
      uk: "Сталевий кронштейн (до 150 кг) і трос кута",
      ru: "Стальной кронштейн (до 150 кг) и трос угла",
      it: "Staffa in Acciaio 150 kg & Cavo Angolare",
      cs: "Ocelový Držák 150 kg & Lanko Úhlu",
      sk: "Oceľový Držiak 150 kg & Lanko Uhla",
      ro: "Suport Oțel 150 kg & Cablu Unghi",
      pt: "Suporte em Aço 150 kg & Cabo de Ângulo",
      sv: "Stålfäste (150 kg) & Vinkelvajer",
      hu: "150 kg-os Acél Konzol & Szögkábel",
      he: "מתלה פלדה (עד 150 ק\"ג) וכבל זווית",
    },
    detail: {
      en: "Reinforced mounting hook sets your exact 12°–35° angle smoothly and lifts off the wall in seconds when you fold the board away.",
      es: "Ajusta con precisión el ángulo de 12° a 35° y permite descolgar la tabla en 5 segundos.",
      fr: "Règle précisément l'angle de 12° à 35° et décroche la planche en 5 secondes.",
      de: "Stellt jeden Winkel von 12° bis 35° exakt ein und lässt das Board in Sekunden abnehmen.",
      pl: "Precyzyjnie ustawia kąt 12°–35° i pozwala zdjąć deskę ze ściany w 5 sekund.",
      nl: "Stelt nauwkeurig elke hoek tussen 12° en 35° in en tilt binnen 5 seconden van de muur.",
      uk: "Точно виставляє кут від 12° до 35° та витримує до 150 кг, а зняти дошку зі стіни можна за 5 секунд.",
      ru: "Точно задаёт угол от 12° до 35° и выдерживает до 150 кг, а снять доску со стены можно за 5 секунд.",
      it: "Imposta con precisione l'inclinazione 12°–35° fino a 150 kg e si sgancia in 5 secondi.",
      cs: "Přesně nastaví sklon 12°–35° s nosností 150 kg a sundáte ji ze zdi za 5 sekund.",
      sk: "Presne nastaví uhol 12°–35° s nosnosťou 150 kg a zložíte ju zo steny za 5 sekúnd.",
      ro: "Reglează exact unghiul 12°–35° până la 150 kg și se desprinde de pe perete în 5 secunde.",
      pt: "Ajusta com precisão de 12° a 35° até 150 kg e retira-se da parede em 5 segundos.",
      sv: "Ställer in exakt 12°–35° lutning (150 kg) och lyfts enkelt ned på 5 sekunder.",
      hu: "Pontosan beállítja a 12°–35° szöget 150 kg teherbírással, és 5 másodperc alatt levehető.",
      he: "מכוון במדויק את הזווית בין 12° ל-35°, נושא עד 150 ק\"ג ומתנתק מהקיר תוך 5 שניות.",
    },
  },
  {
    id: "glisson",
    xPct: 68,
    yPct: 68,
    image: "/images/products/glisson-loop-studio.jpg",
    specBadge: "Included Free With Every Board",
    title: {
      en: "Official Glisson Cervical Loop",
      es: "Bucle Cervical de Glisson Incluido",
      fr: "Boucle Cervicale de Glisson Incluse",
      de: "Originale Glisson-Nackenschlinge",
      pl: "Oryginalna Pętla Glissona w Zestawie",
      nl: "Originele Glisson-Neklus Inbegrepen",
      uk: "Оригінальна петля Гліссона в комплекті",
      ru: "Оригинальная петля Глиссона в комплекте",
      it: "Anello Cervicale Glisson Incluso",
      cs: "Originální Glissonova Smyčka v Ceně",
      sk: "Originálna Glissonova Slučka v Cene",
      ro: "Buclă Cervicală Glisson Inclusă",
      pt: "Laço Cervical Glisson Incluído",
      sv: "Original Glisson Nacksele Ingår",
      hu: "Eredeti Glisson Nyakhurok Tartozék",
      he: "לולאת גליסון לצוואר כלולה במתנה",
    },
    detail: {
      en: "Padded cotton-webbing head-up cervical sling included free for gentle seated and low-angle neck decompression comfort.",
      es: "Arnés cervical acolchado incluido gratis para estiramiento suave del cuello sentado o inclinado.",
      fr: "Sangle cervicale rembourrée offerte pour un étirement doux de la nuque tête en haut.",
      de: "Gepolsterte Nackenschlinge kostenlos enthalten für sanfte Halswirbel-Entlastung.",
      pl: "Miękka pętla szyjna w zestawie bez dopłat do łagodnego rozciągania odcinka szyjnego.",
      nl: "Zachte katoenen neklus gratis meegeleverd voor lichte nek-ontspanning.",
      uk: "М’який комірець із бавовняним підкладом іде в комплекті без доплат для делікатного розвантаження шийного відділу.",
      ru: "Мягкая хлопковая петля входит в комплект без доплат для деликатной разгрузки шейного отдела.",
      it: "Imbracatura cervicale in cotone imbottito inclusa gratis per un dolce sollievo cervicale.",
      cs: "Polstrovaná bavlněná smyčka zdarma v balení pro jemné uvolnění krční páteře.",
      sk: "Polstrovaná bavlnená slučka zadarmo v balení pre jemné uvoľnenie krku.",
      ro: "Ham cervical din bumbac căptușit inclus gratuit pentru relaxarea delicată a gâtului.",
      pt: "Suporte cervical acolchoado incluído gratuitamente para alívio suave do pescoço.",
      sv: "Vadderad nacksele i bomull ingår gratis för skonsam nackavlastning.",
      hu: "Párnázott pamut nyakheveder ajándékba minden padhoz a kíméletes nyaknyújtáshoz.",
      he: "רצועת גליסון מרופדת כלולה בחינם לשחרור עדין ונעים של אזור הצוואר.",
    },
  },
];

const HEADER_COPY: Record<
  FullExperienceLocale,
  { eyebrow: string; heading: string; subtitle: string; pine: string; walnut: string; hint: string }
> = {
  en: {
    eyebrow: "WOOD CRAFTSMANSHIP STUDIO",
    heading: "Inspect Every Carpathian Pine & Steel Detail",
    subtitle:
      "Click the numbered markers on the board to inspect the finish, sliding carriage, 330 lb hardware, and included Glisson Loop.",
    pine: "Natural Light Pine",
    walnut: "Dark Walnut Stain",
    hint: "Click a hotspot on the board",
  },
  es: {
    eyebrow: "ARTESANÍA EN MADERA NATURAL",
    heading: "Explore Cada Detalle de Pino y Acero",
    subtitle: "Pulse los puntos interactivos para inspeccionar el acabado, el carro deslizante y los herrajes de 150 kg.",
    pine: "Pino Natural Claro",
    walnut: "Nogal Oscuro",
    hint: "Toque un punto en la tabla",
  },
  fr: {
    eyebrow: "ATELIER BOIS DES CARPATES",
    heading: "Inspectez Chaque Détail Bois & Acier",
    subtitle: "Cliquez sur les repères numérotés pour découvrir le pin massif, le chariot breveté et la quincaillerie 150 kg.",
    pine: "Pin Naturel Clair",
    walnut: "Noyer Foncé",
    hint: "Cliquez sur un repère",
  },
  de: {
    eyebrow: "HOLZMANUFAKTUR-DETAILANSICHT",
    heading: "Jedes Detail aus Karpaten-Kiefer & Stahl prüfen",
    subtitle: "Klicken Sie auf die Nummern am Board für Nahaufnahmen von Holz, Gleitschlitten und 150-kg-Halterung.",
    pine: "Natur-Kiefer Hell",
    walnut: "Dunkler Nussbaum",
    hint: "Punkt am Board anklicken",
  },
  pl: {
    eyebrow: "PRACOWNIA KARPACKIEGO DREWNA",
    heading: "Obejrzyj każdy detal z sosny i stali",
    subtitle: "Kliknij punkty na desce, aby zobaczyć zbliżenia wykończenia, wózka oraz okuć 150 kg.",
    pine: "Jasna Sosna",
    walnut: "Ciemny Orzech",
    hint: "Kliknij punkt na desce",
  },
  nl: {
    eyebrow: "HOUTVAKMANSCHAP STUDIO",
    heading: "Bekijk elk detail van grenen en staal",
    subtitle: "Klik op de genummerde markers op het board om het hout, de glijwagen en 150 kg-beugel te bekijken.",
    pine: "Licht Grenen",
    walnut: "Donker Noten",
    hint: "Klik op een marker",
  },
  uk: {
    eyebrow: "МАЙСТЕРНЯ КАРПАТСЬКОЇ СОСНИ",
    heading: "Роздивіться кожну деталь дерева та фурнітури",
    subtitle: "Натисніть на точки на дошці, щоб переглянути крупні фото дерева, запатентованої каретки, кріплення на 150 кг і петлі Гліссона.",
    pine: "Світла карпатська сосна",
    walnut: "Темний горіх",
    hint: "Оберіть точку на дошці",
  },
  ru: {
    eyebrow: "МАСТЕРСКАЯ КАРПАТСКОЙ СОСНЫ",
    heading: "Рассмотрите каждую деталь дерева и фурнитуры",
    subtitle: "Нажмите на точки на доске, чтобы увидеть крупные фото древесины, каретки, крепления на 150 кг и петли Глиссона.",
    pine: "Светлая сосна",
    walnut: "Тёмный орех",
    hint: "Выберите точку на доске",
  },
  it: {
    eyebrow: "BOTTEGA DEL LEGNO DEI CARPAZI",
    heading: "Esamina Ogni Dettaglio in Pino e Acciaio",
    subtitle: "Tocca i punti numerati sulla tavola per vedere legno, carrello scorrevole, staffa da 150 kg e anello Glisson.",
    pine: "Pino Chiaro Naturale",
    walnut: "Noce Scuro",
    hint: "Tocca un punto sulla tavola",
  },
  cs: {
    eyebrow: "DÍLNA KARPATSKÉ BOROVICE",
    heading: "Prohlédněte si Každý Detail Dřeva a Oceli",
    subtitle: "Klikněte na očíslované body pro detail borovice, posuvného vozíku, držáku na 150 kg a smyčky Glisson.",
    pine: "Přírodní Světlá Borovice",
    walnut: "Tmavý Ořech",
    hint: "Klikněte na bod na lavici",
  },
  sk: {
    eyebrow: "DIELŇA KARPATSKEJ BOROVICE",
    heading: "Prezrite si Každý Detail Dreva a Ocele",
    subtitle: "Kliknite na očíslované body pre detail borovice, posuvného vozíka, držiaka na 150 kg a slučky Glisson.",
    pine: "Prírodná Svetlá Borovica",
    walnut: "Tmavý Orech",
    hint: "Kliknite na bod na doske",
  },
  ro: {
    eyebrow: "ATELIER DE LEMN CARPATIN",
    heading: "Inspectează Fiecare Detaliu din Pin și Oțel",
    subtitle: "Apasă pe punctele numerotate pentru detalii despre lemn, cărucior, suportul de 150 kg și bucla Glisson.",
    pine: "Pin Natural Deschis",
    walnut: "Nuc Închis",
    hint: "Apasă un punct de pe placă",
  },
  pt: {
    eyebrow: "ATELIER EM MADEIRA NATURAL",
    heading: "Veja Cada Detalhe em Pinho e Aço",
    subtitle: "Clique nos pontos numerados para ver madeira maciça, carro deslizante, suporte 150 kg e laço Glisson.",
    pine: "Pinho Natural Claro",
    walnut: "Nogueira Escura",
    hint: "Clique num ponto da tábua",
  },
  sv: {
    eyebrow: "SNICKERI I KARPATISK FURU",
    heading: "Granska Varje Detalj i Trä & Stål",
    subtitle: "Klicka på punkterna för närbilder av massiv furu, glidvagn, 150 kg väggfäste och Glisson-sele.",
    pine: "Ljus Naturlig Furu",
    walnut: "Mörk Valnöt",
    hint: "Klicka på en markör",
  },
  hu: {
    eyebrow: "KÁRPÁTI FENYŐ MŰHELY",
    heading: "Tekintse meg a Fa és Acél Minden Részletét",
    subtitle: "Kattintson a pontokra a tömör fenyő, a csúszókocsi, a 150 kg-os konzol és a Glisson-hurok megtekintéséhez.",
    pine: "Natúr Világos Fenyő",
    walnut: "Sötét Dió",
    hint: "Kattintson egy pontra a padon",
  },
  he: {
    eyebrow: "אומנות עץ אורן קרפטי ופלדה",
    heading: "בדקו מקרוב כל פרט בעץ ובפרזול",
    subtitle: "לחצו על הנקודות הממוספרות שעל הלוח לצפייה בצילומי תקריב של העץ, העגלה, המתלה עד 150 ק\"ג ולולאת גליסון.",
    pine: "אורן טבעי בהיר",
    walnut: "אגוז כהה",
    hint: "בחרו נקודה על הלוח",
  },
};

export function WoodCraftsmanshipInspector({
  lang,
  wave1Locale,
}: {
  lang: Locale;
  wave1Locale?: EuWave1Locale;
}) {
  const displayLang: FullExperienceLocale = wave1Locale ?? lang;
  const copy = HEADER_COPY[displayLang];
  const [finish, setFinish] = useState<"pine" | "walnut">("pine");
  const [activeIdx, setActiveIdx] = useState(0);
  const activeSpot = HOTSPOTS[activeIdx] || HOTSPOTS[0];
  const unitNote =
    IS_UKRAINE || IS_EUROPE || IS_CANADA || wave1Locale ? "150 kg / 330 lbs" : "330 lbs / 150 kg";

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:py-16">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div className="min-w-0 max-w-3xl">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-600/30 bg-amber-500/10 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-amber-800">
            <Layers className="h-3.5 w-3.5" />
            <span>{copy.eyebrow}</span>
          </span>
          <h2 className="mt-3 font-display text-2xl font-black tracking-tight text-slate-950 sm:text-3xl md:text-4xl">
            {copy.heading}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
            {copy.subtitle}
          </p>
        </div>

        <div className="grid w-full min-w-0 shrink-0 grid-cols-2 rounded-2xl border border-stone-200 bg-white p-1 shadow-2xs sm:inline-flex sm:w-auto">
          <button
            type="button"
            onClick={() => setFinish("pine")}
            className={`min-h-[44px] rounded-xl px-3.5 py-2 text-xs font-extrabold leading-tight transition ${
              finish === "pine"
                ? "bg-amber-100 text-amber-950"
                : "text-slate-600 hover:text-slate-950"
            }`}
          >
            {copy.pine}
          </button>
          <button
            type="button"
            onClick={() => setFinish("walnut")}
            className={`min-h-[44px] rounded-xl px-3.5 py-2 text-xs font-extrabold leading-tight transition ${
              finish === "walnut"
                ? "bg-stone-800 text-white"
                : "text-slate-600 hover:text-slate-950"
            }`}
          >
            {copy.walnut}
          </button>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:mt-8 sm:gap-6 lg:grid-cols-12">
        {/* Board Canvas with Accessible Numbered Hotspots */}
        <div className="relative min-w-0 overflow-hidden rounded-3xl border border-stone-200 bg-stone-100 shadow-sm lg:col-span-7">
          <div key={finish} className="animate-wood-fade relative aspect-[16/11] w-full bg-[#F4F7F9]">
            <OptimizedImage
              src={
                finish === "walnut"
                  ? "/images/products/board-studio-incline.jpg"
                  : "/images/authentic/home-3piece-ladder-stand.jpg"
              }
              alt={`${copy.heading} (${finish === "walnut" ? copy.walnut : copy.pine})`}
              fill
              sizes="(max-width: 1024px) 100vw, 680px"
              className="object-contain p-2"
            />
            {HOTSPOTS.map((spot, idx) => {
              const isSelected = idx === activeIdx;
              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  aria-label={spot.title[displayLang]}
                  aria-pressed={isSelected}
                  style={{ left: `${spot.xPct}%`, top: `${spot.yPct}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border-2 text-xs font-black shadow-lg transition-transform sm:h-9 sm:w-9 ${
                    isSelected
                      ? "scale-110 border-white bg-emerald-500 text-slate-950 ring-4 ring-emerald-400/40"
                      : "border-white bg-slate-950/85 text-white hover:scale-110 hover:bg-teal-700"
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-stone-200 bg-white px-4 py-3 text-xs sm:px-5">
            <span className="font-bold text-slate-600">{copy.hint}</span>
            <span className="inline-flex items-center gap-1.5 font-extrabold text-teal-800">
              <Award className="h-4 w-4 text-amber-600" />
              <span>{unitNote}</span>
            </span>
          </div>
        </div>

        {/* Selected Detail Inspector Card */}
        <div className="regional-card flex min-w-0 flex-col justify-between rounded-3xl border border-stone-200 p-4 sm:p-6 lg:col-span-5">
          <div className="min-w-0">
            <div
              key={activeSpot.id}
              className="animate-wood-fade relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-stone-200 bg-stone-100"
            >
              <OptimizedImage
                src={activeSpot.image}
                alt={activeSpot.title[displayLang]}
                fill
                sizes="(max-width: 1024px) 100vw, 420px"
                className="object-cover"
              />
            </div>

            <div className="mt-4 inline-flex max-w-full flex-wrap items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-extrabold text-emerald-800">
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
              <span>{activeSpot.specBadge}</span>
            </div>

            <h3 className="mt-2.5 font-display text-xl font-black text-slate-950">
              {activeIdx + 1}. {activeSpot.title[displayLang]}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {activeSpot.detail[displayLang]}
            </p>
          </div>

          <div className="no-scrollbar mt-5 flex max-w-full gap-2 overflow-x-auto border-t border-stone-100 pt-4 pb-1 sm:flex-wrap sm:gap-1.5 sm:overflow-visible sm:pb-0">
            {HOTSPOTS.map((spot, idx) => (
              <button
                key={spot.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`min-h-[40px] shrink-0 whitespace-nowrap rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
                  idx === activeIdx
                    ? "border-slate-950 bg-slate-950 text-white"
                    : "border-stone-200 bg-stone-50 text-slate-700 hover:border-teal-600"
                }`}
              >
                {idx + 1}. {spot.title[displayLang].split(" ").slice(0, 2).join(" ")}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
