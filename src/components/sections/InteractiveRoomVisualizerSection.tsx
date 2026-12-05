"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Home, Maximize2, Ruler, Sparkles } from "lucide-react";
import { Locale } from "@/i18n/types";
import { type EuWave1Locale, SITE_REGION } from "@/lib/region-config";
import {
  calculateBoardFootprint,
  type FullExperienceLocale,
  resolveVisualRegion,
  type VisualRegion,
} from "@/lib/regional-experience";
import { getLocalizedHref } from "@/lib/url";
import { OptimizedImage } from "@/components/ui/OptimizedImage";

type FinishKey = "pine" | "walnut";
type MountKey = "wall" | "stand";

interface RoomPreset {
  id: string;
  label: string;
  roomType: string;
  wallType: string;
  recommendedFinish: FinishKey;
  recommendedMount: MountKey;
  recommendedAngle: number;
  tip: string;
}

function getRoomPresets(region: VisualRegion, lang: FullExperienceLocale): RoomPreset[] {
  if (region === "IL" || lang === "he") {
    return [
      {
        id: "il-concrete",
        label: 'קיר בטון / ממ"ד',
        roomType: "דירה ישראלית סטנדרטית (בטון/בלוקים)",
        wallType: "עוגן בטון חזק או קרס קיר כלול",
        recommendedFinish: "pine",
        recommendedMount: "wall",
        recommendedAngle: 20,
        tip: "בקירות בטון או בלוקים ישראליים המתלה מחזיק בקלות עד 150 ק\"ג; הלוח מתפרק תוך 5 שניות.",
      },
      {
        id: "il-salon",
        label: "סלון / שכירות ללא קידוח",
        roomType: "דירה שכורה בתל אביב / מרכז",
        wallType: "מעמד עץ חופשי (ללא קידוח בקיר)",
        recommendedFinish: "walnut",
        recommendedMount: "stand",
        recommendedAngle: 18,
        tip: "ללא חורים בקיר השכור — מציבים את המעמד העצמאי בפינת החדר ומקפלים את הלוח בעת הצורך.",
      },
      {
        id: "il-office",
        label: "חדר עבודה ביתי",
        roomType: "פינת עבודה להייטק ועבודה מהבית",
        wallType: "התקנה צמודה לקיר או ניידת",
        recommendedFinish: "walnut",
        recommendedMount: "wall",
        recommendedAngle: 22,
        tip: "10 דקות שחרור עדין בסוף יום מול מסך — בלי לתפוס מקום קבוע על הרצפה.",
      },
    ];
  }

  if (region === "UA") {
    if (lang === "ru") {
      return [
        {
          id: "ua-studio",
          label: "Современная студия",
          roomType: "Квартира в новостройке",
          wallType: "Кирпич / газоблок / бетон или стойка",
          recommendedFinish: "pine",
          recommendedMount: "wall",
          recommendedAngle: 20,
          tip: "Светлая карпатская сосна смотрится как элемент интерьера и легко убирается вертикально к шкафу.",
        },
        {
          id: "ua-bedroom",
          label: "Спальня (кирпич / бетон)",
          roomType: "Семейная спальня",
          wallType: "Настенный крюк на высоте 210–225 см",
          recommendedFinish: "walnut",
          recommendedMount: "wall",
          recommendedAngle: 22,
          tip: "Тёмный орех гармонирует с тёплым паркетом; усиленный крепёж рассчитан на нагрузку до 150 кг.",
        },
        {
          id: "ua-rental",
          label: "Без сверления (стойка)",
          roomType: "Съёмная квартира или детская",
          wallType: "Напольная стойка без отверстий в стене",
          recommendedFinish: "pine",
          recommendedMount: "stand",
          recommendedAngle: 18,
          tip: "Идеально для гипсокартона или аренды — легко переносится и не требует сверления стен.",
        },
      ];
    }
    return [
      {
        id: "ua-studio",
        label: "Сучасна студія",
        roomType: "Квартира в новобудові",
        wallType: "Цегла / газоблок / бетон або стійка",
        recommendedFinish: "pine",
        recommendedMount: "wall",
        recommendedAngle: 20,
        tip: "Світла карпатська сосна виглядає як елемент меблів і легко ставиться вертикально біля шафи.",
      },
      {
        id: "ua-bedroom",
        label: "Спальня (цегла / бетон)",
        roomType: "Сімейна спальня",
        wallType: "Настінний гак на висоті 210–225 см",
        recommendedFinish: "walnut",
        recommendedMount: "wall",
        recommendedAngle: 22,
        tip: "Темний горіх пасує до теплого паркету; навантаження до 150 кг.",
      },
      {
        id: "ua-rental",
        label: "Без свердління (стійка)",
        roomType: "Орендована квартира або дитяча",
        wallType: "Підлогова стійка без отворів у стіні",
        recommendedFinish: "pine",
        recommendedMount: "stand",
        recommendedAngle: 18,
        tip: "Ідеально, якщо стіна з гіпсокартону або не хочеться робити отвори — переноситься за хвилину.",
      },
    ];
  }

  if (region === "CA") {
    if (lang === "fr") {
      return [
        {
          id: "ca-condo",
          label: "Condo sans perçage",
          roomType: "Montréal / Toronto / Québec",
          wallType: "Support autoportant 4 pièces (0 trou)",
          recommendedFinish: "walnut",
          recommendedMount: "stand",
          recommendedAngle: 18,
          tip: "Aucune permission du syndicat de copropriété requise ; la planche en 3 parties se range dans 2 sacs.",
        },
        {
          id: "ca-basement",
          label: "Sous-sol / Gym maison",
          roomType: "Maison unifamiliale ou jumelé",
          wallType: "Montant bois 16\" ou mur de béton",
          recommendedFinish: "pine",
          recommendedMount: "wall",
          recommendedAngle: 22,
          tip: "Parfait pour rester actif à l'intérieur tout l'hiver canadien.",
        },
        {
          id: "ca-office",
          label: "Bureau télétravail",
          roomType: "Coin bureau & lecture",
          wallType: "Support mural compact inclus",
          recommendedFinish: "pine",
          recommendedMount: "wall",
          recommendedAngle: 20,
          tip: "Le pin naturel s'intègre comme un meuble scandinave près de votre bureau.",
        },
      ];
    }
    if (lang === "uk") {
      return [
        {
          id: "ca-condo",
          label: "Кондо без свердління",
          roomType: "Торонто / Ванкувер / Монреаль",
          wallType: "Підлогова стійка (0 отворів у стіні)",
          recommendedFinish: "walnut",
          recommendedMount: "stand",
          recommendedAngle: 18,
          tip: "Не потрібен дозвіл кондо-борду; 3-секційна дошка легко складається у дві сумки.",
        },
        {
          id: "ca-basement",
          label: "Бейсмент / Домашній зал",
          roomType: "Будинок або таунхаус",
          wallType: "Брус 16\" (studs) або бетонна стіна",
          recommendedFinish: "pine",
          recommendedMount: "wall",
          recommendedAngle: 22,
          tip: "Зручна щоденна станція для спини протягом довгої канадської зими.",
        },
        {
          id: "ca-office",
          label: "Робочий кабінет",
          roomType: "Домашній офіс",
          wallType: "Настінний гак на брус 16\"",
          recommendedFinish: "pine",
          recommendedMount: "wall",
          recommendedAngle: 20,
          tip: "Карпатська сосна виглядає тепло й природно поруч із домашнім робочим столом.",
        },
      ];
    }
    if (lang === "ru") {
      return [
        {
          id: "ca-condo",
          label: "Кондо без сверления",
          roomType: "Торонто / Ванкувер / Монреаль",
          wallType: "Напольная стойка (0 отверстий)",
          recommendedFinish: "walnut",
          recommendedMount: "stand",
          recommendedAngle: 18,
          tip: "Не нужно разрешение кондо-борда; 3-секционная доска легко убирается в две сумки.",
        },
        {
          id: "ca-basement",
          label: "Бейсмент / Дом. спортзал",
          roomType: "Дом или таунхаус",
          wallType: "Стойка каркаса 16\" или бетон",
          recommendedFinish: "pine",
          recommendedMount: "wall",
          recommendedAngle: 22,
          tip: "Удобная круглогодичная зона для спины в канадскую зиму.",
        },
        {
          id: "ca-office",
          label: "Домашний офис",
          roomType: "Уголок удалённой работы",
          wallType: "Компактное крепление на стену",
          recommendedFinish: "pine",
          recommendedMount: "wall",
          recommendedAngle: 20,
          tip: "Натуральная сосна гармонично смотрится в интерьере.",
        },
      ];
    }
    return [
      {
        id: "ca-condo",
        label: "Condo Den (Zero-Drill)",
        roomType: "Toronto / Vancouver High-Rise",
        wallType: "4-Piece Stand (zero condo drilling)",
        recommendedFinish: "walnut",
        recommendedMount: "stand",
        recommendedAngle: 18,
        tip: "No condo-board permission needed; fold the 3-piece board into two neat carry bags anytime.",
      },
      {
        id: "ca-basement",
        label: "Basement Home Gym",
        roomType: "Detached / Townhome Lower Level",
        wallType: '16" stud framing or concrete anchor',
        recommendedFinish: "pine",
        recommendedMount: "wall",
        recommendedAngle: 22,
        tip: "Ideal year-round indoor conditioning station through Canadian winters.",
      },
      {
        id: "ca-office",
        label: "Home Office Corner",
        roomType: "Montreal / Ottawa / Calgary Studio",
        wallType: "Compact vertical storage or wall bracket",
        recommendedFinish: "pine",
        recommendedMount: "wall",
        recommendedAngle: 20,
        tip: "Natural Carpathian pine blends like Scandinavian furniture beside wood desks.",
      },
    ];
  }

  if (region === "EU") {
    const euMap: Partial<Record<FullExperienceLocale, RoomPreset[]>> = {
      de: [
        {
          id: "eu-brick",
          label: "Altbau / Betonwand",
          roomType: "Europäische Massivbauweise",
          wallType: "2 Standard-Wanddübel (bis 150 kg)",
          recommendedFinish: "pine",
          recommendedMount: "wall",
          recommendedAngle: 20,
          tip: "Ziegel- und Betonwände tragen die mitgelieferte Halterung mühelos.",
        },
        {
          id: "eu-scandi",
          label: "Skandinavisch Wohnen",
          roomType: "Wohnzimmer / Schlafzimmer",
          wallType: "Wandhaken oder freistehendes Gestell",
          recommendedFinish: "walnut",
          recommendedMount: "wall",
          recommendedAngle: 22,
          tip: "Dunkler Nussbaum wirkt wie ein Designer-Holzmöbel im Raum.",
        },
        {
          id: "eu-studio",
          label: "Mietwohnung (Ohne Bohren)",
          roomType: "Kompaktes Studio",
          wallType: "Freistehendes 4-teiliges Standgestell",
          recommendedFinish: "pine",
          recommendedMount: "stand",
          recommendedAngle: 18,
          tip: "Keine Bohrlöcher in der Mietwohnung nötig; klappbar auf 85-cm-Teile.",
        },
      ],
      pl: [
        {
          id: "eu-brick",
          label: "Mieszkanie / Cegła lub Beton",
          roomType: "Blok lub dom w Polsce i UE",
          wallType: "2 kołki rozporowe (do 150 kg)",
          recommendedFinish: "pine",
          recommendedMount: "wall",
          recommendedAngle: 20,
          tip: "Ściany z betonu i cegły bez problemu utrzymują dołączony uchwyt stalowy.",
        },
        {
          id: "eu-scandi",
          label: "Salon Skandynawski",
          roomType: "Nowoczesne wnętrze",
          wallType: "Uchwyt ścienny lub stojak",
          recommendedFinish: "walnut",
          recommendedMount: "wall",
          recommendedAngle: 22,
          tip: "Ciemny orzech wygląda w salonie jak stylowy mebel z drewna.",
        },
        {
          id: "eu-studio",
          label: "Wynajem (Bez wiercenia)",
          roomType: "Kawalerka lub pokój dzienny",
          wallType: "Wolnostojący stojak 4-częściowy",
          recommendedFinish: "pine",
          recommendedMount: "stand",
          recommendedAngle: 18,
          tip: "Zero wiercenia w ścianie; po złożeniu zajmuje ułamek metra przy szafie.",
        },
      ],
      nl: [
        {
          id: "eu-brick",
          label: "Betonnen / Stenen Muur",
          roomType: "Nederlands & Belgisch huis",
          wallType: "2 standaard muurpluggen (150 kg)",
          recommendedFinish: "pine",
          recommendedMount: "wall",
          recommendedAngle: 20,
          tip: "Stenen en betonnen muren dragen de beugel moeiteloos.",
        },
        {
          id: "eu-scandi",
          label: "Scandi Woonkamer",
          roomType: "Warm houten interieur",
          wallType: "Muurbeugel of losse standaard",
          recommendedFinish: "walnut",
          recommendedMount: "wall",
          recommendedAngle: 22,
          tip: "Donker noten oogt als een architectonisch meubelstuk.",
        },
        {
          id: "eu-studio",
          label: "Huurstudio (Zonder boren)",
          roomType: "Compact appartement",
          wallType: "Vrijstaande 4-delige standaard",
          recommendedFinish: "pine",
          recommendedMount: "stand",
          recommendedAngle: 18,
          tip: "Geen gaten boren; opvouwbaar tot segmenten van 85 cm.",
        },
      ],
      fr: [
        {
          id: "eu-brick",
          label: "Appartement Béton / Brique",
          roomType: "Immeuble Haussmannien / Récent",
          wallType: "2 chevilles maçonnerie (150 kg)",
          recommendedFinish: "pine",
          recommendedMount: "wall",
          recommendedAngle: 20,
          tip: "Les murs porteurs en brique ou béton supportent la fixation sans effort.",
        },
        {
          id: "eu-scandi",
          label: "Séjour Minimaliste",
          roomType: "Intérieur design européen",
          wallType: "Crochet mural ou support libre",
          recommendedFinish: "walnut",
          recommendedMount: "wall",
          recommendedAngle: 22,
          tip: "La teinte noyer foncé s'intègre comme une pièce de mobilier.",
        },
        {
          id: "eu-studio",
          label: "Studio Location (Sans percer)",
          roomType: "Location sans travaux",
          wallType: "Support autoportant 4 pièces",
          recommendedFinish: "pine",
          recommendedMount: "stand",
          recommendedAngle: 18,
          tip: "Aucun perçage requis ; se range dans deux housses compactes.",
        },
      ],
      es: [
        {
          id: "eu-brick",
          label: "Piso de Ladrillo / Hormigón",
          roomType: "Vivienda urbana europea",
          wallType: "2 tacos de pared estándar (150 kg)",
          recommendedFinish: "pine",
          recommendedMount: "wall",
          recommendedAngle: 20,
          tip: "Las paredes de ladrillo y hormigón sostienen el soporte con total firmeza.",
        },
        {
          id: "eu-scandi",
          label: "Salón Minimalista",
          roomType: "Interior moderno en madera",
          wallType: "Soporte de pared o independiente",
          recommendedFinish: "walnut",
          recommendedMount: "wall",
          recommendedAngle: 22,
          tip: "El acabado nogal oscuro luce como mobiliario de diseño en su hogar.",
        },
        {
          id: "eu-studio",
          label: "Alquiler (Sin taladrar)",
          roomType: "Estudio compacto",
          wallType: "Soporte independiente de 4 piezas",
          recommendedFinish: "pine",
          recommendedMount: "stand",
          recommendedAngle: 18,
          tip: "Cero agujeros en la pared; se pliega en segundos.",
        },
      ],
      uk: [
        {
          id: "eu-brick",
          label: "Бетонна / Цегляна стіна",
          roomType: "Типова квартира в ЄС",
          wallType: "2 стандартні дюбелі (до 150 кг)",
          recommendedFinish: "pine",
          recommendedMount: "wall",
          recommendedAngle: 20,
          tip: "Бетон чи цегла тримають фірмовий кронштейн без зусиль.",
        },
        {
          id: "eu-scandi",
          label: "Вітальня Scandi / Bauhaus",
          roomType: "Сучасний інтер’єр у Європі",
          wallType: "Настінний гак або підлогова стійка",
          recommendedFinish: "walnut",
          recommendedMount: "wall",
          recommendedAngle: 22,
          tip: "Темний горіх виглядає як стильний меблевий об’єкт.",
        },
        {
          id: "eu-studio",
          label: "Оренда в ЄС (Без свердління)",
          roomType: "Орендована квартира-студія",
          wallType: "Підлогова стійка (0 отворів)",
          recommendedFinish: "pine",
          recommendedMount: "stand",
          recommendedAngle: 18,
          tip: "Жодних отворів у стіні; секції по 85 см легко перевозяться.",
        },
      ],
      ru: [
        {
          id: "eu-brick",
          label: "Бетон / Кирпич (ЕС)",
          roomType: "Европейская квартира",
          wallType: "2 стандартных дюбеля (до 150 кг)",
          recommendedFinish: "pine",
          recommendedMount: "wall",
          recommendedAngle: 20,
          tip: "Кирпичные и бетонные стены легко выдерживают штатный крепёж.",
        },
        {
          id: "eu-scandi",
          label: "Гостиная Scandi",
          roomType: "Минималистичный интерьер",
          wallType: "Кронштейн на стену или стойка",
          recommendedFinish: "walnut",
          recommendedMount: "wall",
          recommendedAngle: 22,
          tip: "Тёмный орех смотрится как дизайнерская мебель.",
        },
        {
          id: "eu-studio",
          label: "Аренда (Без сверления)",
          roomType: "Съёмная студия",
          wallType: "Напольная стойка (0 отверстий)",
          recommendedFinish: "pine",
          recommendedMount: "stand",
          recommendedAngle: 18,
          tip: "Не требует сверления стен; компактно складывается.",
        },
      ],
      it: [
        {
          id: "eu-brick",
          label: "Parete in Muratura / Cemento",
          roomType: "Casa europea in mattoni",
          wallType: "2 tasselli standard (fino a 150 kg)",
          recommendedFinish: "pine",
          recommendedMount: "wall",
          recommendedAngle: 20,
          tip: "Le pareti in muratura o cemento sostengono la staffa con facilità.",
        },
        {
          id: "eu-scandi",
          label: "Soggiorno Minimal",
          roomType: "Interno moderno in legno",
          wallType: "Staffa a muro o supporto autoportante",
          recommendedFinish: "walnut",
          recommendedMount: "wall",
          recommendedAngle: 22,
          tip: "La finitura noce scuro si abbina all'arredo di design.",
        },
        {
          id: "eu-studio",
          label: "Affitto (Senza Forare)",
          roomType: "Monolocale / Appartamento",
          wallType: "Supporto autoportante 4 pezzi",
          recommendedFinish: "pine",
          recommendedMount: "stand",
          recommendedAngle: 18,
          tip: "Zero fori nel muro; si piega in segmenti compatti da 85 cm.",
        },
      ],
      cs: [
        {
          id: "eu-brick",
          label: "Cihlová / Betonová zeď",
          roomType: "Byt v ČR a Evropě",
          wallType: "2 standardní hmoždinky (150 kg)",
          recommendedFinish: "pine",
          recommendedMount: "wall",
          recommendedAngle: 20,
          tip: "Zděné i panelové stěny spolehlivě unesou dodaný držák.",
        },
        {
          id: "eu-scandi",
          label: "Skandinávský obývák",
          roomType: "Čistý dřevěný interiér",
          wallType: "Nástěnný držák nebo stojan",
          recommendedFinish: "walnut",
          recommendedMount: "wall",
          recommendedAngle: 22,
          tip: "Tmavý ořech působí v interiéru jako designový kus nábytku.",
        },
        {
          id: "eu-studio",
          label: "Pronájem (Bez vrtání)",
          roomType: "Kompaktní studio",
          wallType: "Volně stojící stojan (bez vrtání)",
          recommendedFinish: "pine",
          recommendedMount: "stand",
          recommendedAngle: 18,
          tip: "Žádné díry do zdi; složíte do kompaktních dílů.",
        },
      ],
      sk: [
        {
          id: "eu-brick",
          label: "Tehlová / Betónová stena",
          roomType: "Byt na Slovensku a v EÚ",
          wallType: "2 štandardné hmoždinky (150 kg)",
          recommendedFinish: "pine",
          recommendedMount: "wall",
          recommendedAngle: 20,
          tip: "Murované aj panelové steny bez problémov udržia dodaný držiak.",
        },
        {
          id: "eu-scandi",
          label: "Moderná obývačka",
          roomType: "Teplý drevený interiér",
          wallType: "Držiak na stenu alebo stojan",
          recommendedFinish: "walnut",
          recommendedMount: "wall",
          recommendedAngle: 22,
          tip: "Tmavý orech zapadne do bytu ako štýlový drevený prvok.",
        },
        {
          id: "eu-studio",
          label: "Prenájom (Bez vŕtania)",
          roomType: "Menší byt",
          wallType: "Voľne stojaci 4-dielny stojan",
          recommendedFinish: "pine",
          recommendedMount: "stand",
          recommendedAngle: 18,
          tip: "Žiadne vŕtanie do stien; poskladáte na 85 cm diely.",
        },
      ],
      ro: [
        {
          id: "eu-brick",
          label: "Perete Cărămidă / Beton",
          roomType: "Apartament european standard",
          wallType: "2 dibluri standard (150 kg)",
          recommendedFinish: "pine",
          recommendedMount: "wall",
          recommendedAngle: 20,
          tip: "Pereții din beton sau cărămidă susțin ușor suportul inclus.",
        },
        {
          id: "eu-scandi",
          label: "Living Minimalist",
          roomType: "Interior cald cu lemn",
          wallType: "Suport perete sau stativ",
          recommendedFinish: "walnut",
          recommendedMount: "wall",
          recommendedAngle: 22,
          tip: "Finisajul nuc închis arată ca o piesă de mobilier.",
        },
        {
          id: "eu-studio",
          label: "Chirie (Fără Găurire)",
          roomType: "Garsonieră / Studio",
          wallType: "Stativ independent din 4 piese",
          recommendedFinish: "pine",
          recommendedMount: "stand",
          recommendedAngle: 18,
          tip: "Fără găuri în perete; se pliază rapid în segmente de 85 cm.",
        },
      ],
      pt: [
        {
          id: "eu-brick",
          label: "Parede de Alvenaria / Betão",
          roomType: "Apartamento europeu",
          wallType: "2 buchas padrão (até 150 kg)",
          recommendedFinish: "pine",
          recommendedMount: "wall",
          recommendedAngle: 20,
          tip: "Paredes de alvenaria ou betão suportam facilmente o suporte incluído.",
        },
        {
          id: "eu-scandi",
          label: "Sala Minimalista",
          roomType: "Decoração em madeira natural",
          wallType: "Suporte mural ou livre",
          recommendedFinish: "walnut",
          recommendedMount: "wall",
          recommendedAngle: 22,
          tip: "O nogueira escuro integra-se como peça de mobiliário.",
        },
        {
          id: "eu-studio",
          label: "Arrendamento (Sem Furar)",
          roomType: "Estúdio compacto",
          wallType: "Suporte livre de 4 peças",
          recommendedFinish: "pine",
          recommendedMount: "stand",
          recommendedAngle: 18,
          tip: "Sem furos na parede; dobra-se em segmentos compactos de 85 cm.",
        },
      ],
      sv: [
        {
          id: "eu-brick",
          label: "Betong- eller Tegelvägg",
          roomType: "Europeisk lägenhet",
          wallType: "2 standardpluggar (upp till 150 kg)",
          recommendedFinish: "pine",
          recommendedMount: "wall",
          recommendedAngle: 20,
          tip: "Betong- och tegelväggar håller väggfästet utan problem.",
        },
        {
          id: "eu-scandi",
          label: "Skandinaviskt Vardagsrum",
          roomType: "Ljus träinredning",
          wallType: "Väggfäste eller fristående ställ",
          recommendedFinish: "walnut",
          recommendedMount: "wall",
          recommendedAngle: 22,
          tip: "Mörk valnöt smälter in som nordisk möbeldesign.",
        },
        {
          id: "eu-studio",
          label: "Hyresrätt (Utan Borrning)",
          roomType: "Kompakt etta / kontor",
          wallType: "Fristående 4-delat ställ",
          recommendedFinish: "pine",
          recommendedMount: "stand",
          recommendedAngle: 18,
          tip: "Inga hål i väggen; fälls ihop till 85 cm delar.",
        },
      ],
      hu: [
        {
          id: "eu-brick",
          label: "Tégla / Betonfal",
          roomType: "Európai lakás",
          wallType: "2 szabványos tipli (150 kg-ig)",
          recommendedFinish: "pine",
          recommendedMount: "wall",
          recommendedAngle: 20,
          tip: "A tégla- és betonfalak könnyedén megtartják a gyári konzolt.",
        },
        {
          id: "eu-scandi",
          label: "Skandináv Nappali",
          roomType: "Meleg fabútoros enteriőr",
          wallType: "Fali tartó vagy állvány",
          recommendedFinish: "walnut",
          recommendedMount: "wall",
          recommendedAngle: 22,
          tip: "A sötét dió árnyalat dizájnbútorként hat a szobában.",
        },
        {
          id: "eu-studio",
          label: "Albérlet (Fúrás nélkül)",
          roomType: "Kompakt stúdiólakás",
          wallType: "Szabadon álló 4 részes állvány",
          recommendedFinish: "pine",
          recommendedMount: "stand",
          recommendedAngle: 18,
          tip: "Nincs szükség falfúrásra; 85 cm-es részekre csukható.",
        },
      ],
    };
    if (euMap[lang]) return euMap[lang]!;
    return [
      {
        id: "eu-brick",
        label: "Concrete / Brick Flat",
        roomType: "European Masonry / Altbau Wall",
        wallType: "2 masonry wall plugs (100% EU standard)",
        recommendedFinish: "pine",
        recommendedMount: "wall",
        recommendedAngle: 20,
        tip: "Masonry & brick apartments hold the 150 kg rated bracket effortlessly with two standard wall anchors.",
      },
      {
        id: "eu-scandi",
        label: "Scandi Living Room",
        roomType: "Minimalist Warm-Wood Interior",
        wallType: "Clean hook mount or freestanding stand",
        recommendedFinish: "walnut",
        recommendedMount: "wall",
        recommendedAngle: 22,
        tip: "Dark walnut tone pairs naturally with minimalist Nordic furniture without looking like gym equipment.",
      },
      {
        id: "eu-studio",
        label: "Compact Studio (Zero-Drill)",
        roomType: "Rented City Apartment",
        wallType: "Freestanding 4-Piece Stand",
        recommendedFinish: "pine",
        recommendedMount: "stand",
        recommendedAngle: 18,
        tip: "Zero wall holes required — folds down to 85 cm segments inside the 2-bag travel set.",
      },
    ];
  }

  // Default: US (`evminovusa.com`) localized for US active languages
  if (lang === "es") {
    return [
      {
        id: "us-stud",
        label: 'Dormitorio (Viga 16")',
        roomType: 'Drywall sobre vigas de 16"–24"',
        wallType: 'Anclaje estándar para viga de EE. UU. (incluido)',
        recommendedFinish: "pine",
        recommendedMount: "wall",
        recommendedAngle: 20,
        tip: "Fíjelo a 6 ft 6 in – 7 ft en cualquier viga; se descuelga en 5 segundos.",
      },
      {
        id: "us-rental",
        label: "Alquiler (Sin Taladrar)",
        roomType: "Apartamento NYC / LA / Chicago",
        wallType: "Cero agujeros — Soporte tipo escalera",
        recommendedFinish: "walnut",
        recommendedMount: "stand",
        recommendedAngle: 18,
        tip: "Proteja su depósito de alquiler con el soporte independiente de madera.",
      },
      {
        id: "us-office",
        label: "Oficina / Garaje",
        roomType: "Rincón de trabajo o gimnasio",
        wallType: "Soporte en viga o pared libre",
        recommendedFinish: "walnut",
        recommendedMount: "wall",
        recommendedAngle: 24,
        tip: "Solo ~4.8 sq ft al guardarse en vertical junto al escritorio.",
      },
    ];
  }
  if (lang === "fr") {
    return [
      {
        id: "us-stud",
        label: 'Chambre (Montant 16")',
        roomType: 'Cloison sèche sur montants 16"–24"',
        wallType: 'Fixation standard US incluse',
        recommendedFinish: "pine",
        recommendedMount: "wall",
        recommendedAngle: 20,
        tip: "Fixation à ~2 m sur montant bois ; la planche se décroche en 5 secondes.",
      },
      {
        id: "us-rental",
        label: "Location (Sans Perçage)",
        roomType: "Appartement urbain",
        wallType: "Support autoportant 4 pièces",
        recommendedFinish: "walnut",
        recommendedMount: "stand",
        recommendedAngle: 18,
        tip: "Zéro trou dans les murs ; parfait pour conserver votre caution.",
      },
      {
        id: "us-office",
        label: "Bureau / Home Gym",
        roomType: "Espace télétravail",
        wallType: "Fixation sur montant ou support",
        recommendedFinish: "walnut",
        recommendedMount: "wall",
        recommendedAngle: 24,
        tip: "Occupe seulement ~0,45 m² rangé verticalement.",
      },
    ];
  }
  if (lang === "uk") {
    return [
      {
        id: "us-stud",
        label: 'Спальня (брус 16")',
        roomType: 'Гіпсокартон на брусах 16"–24" (США)',
        wallType: 'Кріплення під стандарт США 16" у комплекті',
        recommendedFinish: "pine",
        recommendedMount: "wall",
        recommendedAngle: 20,
        tip: "Кріпиться у несучий дерев’яний брус за 10 хвилин; дошка знімається за 5 секунд.",
      },
      {
        id: "us-rental",
        label: "Оренда без свердління",
        roomType: "Апартаменти без дірок у стінах",
        wallType: "Підлогова стійка (0 отворів)",
        recommendedFinish: "walnut",
        recommendedMount: "stand",
        recommendedAngle: 18,
        tip: "Жодного ризику для депозиту: стійка стоїть біля стіни й легко складається.",
      },
      {
        id: "us-office",
        label: "Домашній офіс / Гараж",
        roomType: "Зона відновлення після роботи",
        wallType: 'Настінний брус 16" або стійка',
        recommendedFinish: "walnut",
        recommendedMount: "wall",
        recommendedAngle: 24,
        tip: "У складеному стані займає лише ~4.8 sq ft біля стіни.",
      },
    ];
  }
  if (lang === "ru") {
    return [
      {
        id: "us-stud",
        label: 'Спальня (брус 16")',
        roomType: 'Гипсокартон на стойках 16"–24" (США)',
        wallType: 'Крепёж под стандарт США 16" в комплекте',
        recommendedFinish: "pine",
        recommendedMount: "wall",
        recommendedAngle: 20,
        tip: "Крепится в деревянную стойку за 10 минут; доска снимается за 5 секунд.",
      },
      {
        id: "us-rental",
        label: "Аренда без сверления",
        roomType: "Апартаменты без отверстий в стене",
        wallType: "Напольная стойка (0 отверстий)",
        recommendedFinish: "walnut",
        recommendedMount: "stand",
        recommendedAngle: 18,
        tip: "Никакого риска для депозита: стойка легко ставится у любой стены.",
      },
      {
        id: "us-office",
        label: "Домашний офис / Гараж",
        roomType: "Зона восстановления дома",
        wallType: 'Крепление на стойку 16" или пол',
        recommendedFinish: "walnut",
        recommendedMount: "wall",
        recommendedAngle: 24,
        tip: "В вертикальном хранении занимает всего ~4.8 sq ft.",
      },
    ];
  }

  return [
    {
      id: "us-stud",
      label: '16" Stud Bedroom',
      roomType: 'Drywall on 16"–24" Wood Studs',
      wallType: "US standard stud lag anchor (bracket included)",
      recommendedFinish: "pine",
      recommendedMount: "wall",
      recommendedAngle: 20,
      tip: "Mount at 6 ft 6 in – 7 ft on any load-bearing stud; board detaches in 5 seconds and tucks flat beside a dresser.",
    },
    {
      id: "us-rental",
      label: "Rental / Apartment (Zero-Drill)",
      roomType: "NYC / LA / Chicago Rental",
      wallType: "No holes in drywall — 4-Piece Ladder Stand",
      recommendedFinish: "walnut",
      recommendedMount: "stand",
      recommendedAngle: 18,
      tip: "Zero security-deposit risk. The freestanding wooden ladder stand replaces wall drilling and stores cleanly.",
    },
    {
      id: "us-office",
      label: "Home Office / Garage Studio",
      roomType: "WFH Desk Corner or Mat Zone",
      wallType: "Stud mount or stand beside standing desk",
      recommendedFinish: "walnut",
      recommendedMount: "wall",
      recommendedAngle: 24,
      tip: "Takes only ~4.8 sq ft vertical floor space when stored; deploy in 10 seconds for a midday lumbar reset.",
    },
  ];
}

interface VisualizerUiCopy {
  eyebrow: string;
  heading: string;
  subtitle: string;
  presetLabel: string;
  finishLabel: string;
  pineLabel: string;
  walnutLabel: string;
  mountLabel: string;
  wallHookLabel: string;
  standLabel: string;
  angleLabel: string;
  gentleTick: string;
  standardTick: string;
  athleticTick: string;
  fitSuffix: string;
  floorSpaceLabel: string;
  wallHeightLabel: string;
  storedSpaceLabel: string;
  wallNoteLabel: string;
  ctaLabel: string;
  diagramWall: string;
  diagramFloor: string;
  diagramBoard: string;
}

const UI_COPY: Record<FullExperienceLocale, VisualizerUiCopy> = {
  en: {
    eyebrow: "HOME FIT & ROOM STUDIO",
    heading: "Picture the Board Inside Your Own Room",
    subtitle:
      "Select your wall type, wood finish, and incline angle to verify exact floor clearance and storage footprint before ordering.",
    presetLabel: "1. Your Room & Wall Type",
    finishLabel: "2. Wood Finish",
    pineLabel: "Natural Carpathian Pine",
    walnutLabel: "Dark Walnut",
    mountLabel: "3. Mounting Style",
    wallHookLabel: "Wall Bracket (Included)",
    standLabel: "Zero-Drill Ladder Stand",
    angleLabel: "4. Daily Incline Angle",
    gentleTick: "12° Gentle",
    standardTick: "20° Standard",
    athleticTick: "35° Athletic",
    fitSuffix: "Fit",
    floorSpaceLabel: "Active Floor Span",
    wallHeightLabel: "Hook / Anchor Height",
    storedSpaceLabel: "Vertical Storage Space",
    wallNoteLabel: "Fit & Storage Note",
    ctaLabel: "Configure This Room Setup",
    diagramWall: "WALL",
    diagramFloor: "FLOOR SPAN",
    diagramBoard: "EVMINOV BOARD",
  },
  es: {
    eyebrow: "ESTUDIO DE ESPACIO EN CASA",
    heading: "Visualice la Tabla en Su Propia Habitación",
    subtitle:
      "Elija su tipo de pared, acabado en madera y ángulo para comprobar el espacio exacto antes de pedir.",
    presetLabel: "1. Tipo de habitación y pared",
    finishLabel: "2. Acabado de madera",
    pineLabel: "Pino Natural",
    walnutLabel: "Nogal Oscuro",
    mountLabel: "3. Tipo de montaje",
    wallHookLabel: "Soporte de pared (Incluido)",
    standLabel: "Soporte sin taladro",
    angleLabel: "4. Ángulo diario",
    gentleTick: "12° Suave",
    standardTick: "20° Estándar",
    athleticTick: "35° Atlético",
    fitSuffix: "Ajuste",
    floorSpaceLabel: "Espacio en el suelo",
    wallHeightLabel: "Altura del anclaje",
    storedSpaceLabel: "Guardado vertical",
    wallNoteLabel: "Nota de instalación",
    ctaLabel: "Elegir esta configuración",
    diagramWall: "PARED",
    diagramFloor: "SUELO",
    diagramBoard: "TABLA EVMINOV",
  },
  fr: {
    eyebrow: "VISUALISEUR INTÉRIEUR",
    heading: "Visualisez la Planche Dans Votre Pièce",
    subtitle:
      "Sélectionnez votre type de mur, la finition du bois et l'inclinaison pour vérifier l'encombrement réel chez vous.",
    presetLabel: "1. Pièce et type de mur",
    finishLabel: "2. Finition bois",
    pineLabel: "Pin Naturel",
    walnutLabel: "Noyer Foncé",
    mountLabel: "3. Mode de fixation",
    wallHookLabel: "Crochet mural (Inclus)",
    standLabel: "Support sans perçage",
    angleLabel: "4. Angle d'inclinaison",
    gentleTick: "12° Doux",
    standardTick: "20° Standard",
    athleticTick: "35° Sportif",
    fitSuffix: "Angle",
    floorSpaceLabel: "Emprise au sol active",
    wallHeightLabel: "Hauteur d'accroche",
    storedSpaceLabel: "Rangement vertical",
    wallNoteLabel: "Conseil d'installation",
    ctaLabel: "Configurer ce modèle",
    diagramWall: "MUR",
    diagramFloor: "SOL",
    diagramBoard: "PLANCHE EVMINOV",
  },
  de: {
    eyebrow: "RAUM- & MONTAGE-CHECK",
    heading: "So passt das Board in Ihr Zuhause",
    subtitle:
      "Wählen Sie Wandtyp, Holzfinish und Neigungswinkel, um den exakten Platzbedarf vor der Bestellung zu prüfen.",
    presetLabel: "1. Raum & Wandtyp",
    finishLabel: "2. Holzfinish",
    pineLabel: "Natur-Kiefer",
    walnutLabel: "Dunkler Nussbaum",
    mountLabel: "3. Montageart",
    wallHookLabel: "Wandhalterung (Inklusive)",
    standLabel: "Standgestell ohne Bohren",
    angleLabel: "4. Neigungswinkel",
    gentleTick: "12° Sanft",
    standardTick: "20° Standard",
    athleticTick: "35° Sportlich",
    fitSuffix: "Neigung",
    floorSpaceLabel: "Bodenbedarf aktiv",
    wallHeightLabel: "Einhängehöhe",
    storedSpaceLabel: "Stellfläche verstaut",
    wallNoteLabel: "Montagehinweis",
    ctaLabel: "Dieses Setup konfigurieren",
    diagramWall: "WAND",
    diagramFloor: "BODENFLÄCHE",
    diagramBoard: "EVMINOV BOARD",
  },
  pl: {
    eyebrow: "PRZYMIERZ DO SWOJEGO POKOJU",
    heading: "Sprawdź jak deska wpasuje się w Twój dom",
    subtitle:
      "Wybierz rodzaj ściany, kolor drewna i kąt nachylenia, aby zobaczyć dokładne wymiary przestrzeni przed zamówieniem.",
    presetLabel: "1. Pomieszczenie i ściana",
    finishLabel: "2. Wykończenie drewna",
    pineLabel: "Naturalna Sosna",
    walnutLabel: "Ciemny Orzech",
    mountLabel: "3. Sposób montażu",
    wallHookLabel: "Uchwyt ścienny (W zestawie)",
    standLabel: "Stojak bez wiercenia",
    angleLabel: "4. Kąt nachylenia",
    gentleTick: "12° Łagodnie",
    standardTick: "20° Standard",
    athleticTick: "35° Sportowy",
    fitSuffix: "Kąt",
    floorSpaceLabel: "Zasięg na podłodze",
    wallHeightLabel: "Wysokość haka",
    storedSpaceLabel: "Po złożeniu pionowo",
    wallNoteLabel: "Wskazówka montażowa",
    ctaLabel: "Wybierz tę konfigurację",
    diagramWall: "ŚCIANA",
    diagramFloor: "PODŁOGA",
    diagramBoard: "ŁAWKA JEWMINOWA",
  },
  nl: {
    eyebrow: "INTERIEUR- & RUIMTECHECK",
    heading: "Bekijk hoe het board in uw kamer past",
    subtitle:
      "Kies uw muurtype, houtafwerking en hellingshoek om vooraf exact de vloerruimte te controleren.",
    presetLabel: "1. Kamer & muurtype",
    finishLabel: "2. Houtafwerking",
    pineLabel: "Natuurlijk Grenen",
    walnutLabel: "Donker Noten",
    mountLabel: "3. Montagestijl",
    wallHookLabel: "Muurbeugel (Inbegrepen)",
    standLabel: "Vrijstaande standaard",
    angleLabel: "4. Hellingshoek",
    gentleTick: "12° Zacht",
    standardTick: "20° Standaard",
    athleticTick: "35° Sportief",
    fitSuffix: "Hoek",
    floorSpaceLabel: "Actieve vloerlengte",
    wallHeightLabel: "Muurhoogte",
    storedSpaceLabel: "Verticale opslag",
    wallNoteLabel: "Plaatsingstip",
    ctaLabel: "Deze setup bestellen",
    diagramWall: "MUUR",
    diagramFloor: "VLOERRUIMTE",
    diagramBoard: "EVMINOV BOARD",
  },
  uk: {
    eyebrow: "ПРИМІРКА У ВАШУ КІМНАТУ",
    heading: "Як дошка впишеться у ваш інтер’єр і стіну",
    subtitle:
      "Оберіть тип кімнати, відтінок дерева та кут нахилу — одразу побачите точні габарити на підлозі й висоту кріплення.",
    presetLabel: "1. Ваша кімната та стіна",
    finishLabel: "2. Порода та колір дерева",
    pineLabel: "Світла карпатська сосна",
    walnutLabel: "Темний горіх",
    mountLabel: "3. Варіант встановлення",
    wallHookLabel: "Настінний гак (у комплекті)",
    standLabel: "Стійка без свердління",
    angleLabel: "4. Кут нахилу для занять",
    gentleTick: "12° М’який",
    standardTick: "20° Стандарт",
    athleticTick: "35° Активний",
    fitSuffix: "Нахил",
    floorSpaceLabel: "Довжина на підлозі",
    wallHeightLabel: "Висота кріплення",
    storedSpaceLabel: "У складеному вигляді",
    wallNoteLabel: "Порада для вашої стіни",
    ctaLabel: "Перейти до оформлення",
    diagramWall: "СТІНА",
    diagramFloor: "ПІДЛОГА",
    diagramBoard: "ДОШКА ЄВМІНОВА",
  },
  ru: {
    eyebrow: "ПРИМЕРКА В ВАШУ КОМНАТУ",
    heading: "Как доска впишется в ваш интерьер и стену",
    subtitle:
      "Выберите тип комнаты, оттенок дерева и угол наклона — сразу увидите точные размеры на полу и высоту крепления.",
    presetLabel: "1. Ваша комната и стена",
    finishLabel: "2. Оттенок дерева",
    pineLabel: "Светлая сосна",
    walnutLabel: "Тёмный орех",
    mountLabel: "3. Способ установки",
    wallHookLabel: "Настенный крюк (в комплекте)",
    standLabel: "Стойка без сверления",
    angleLabel: "4. Угол наклона",
    gentleTick: "12° Мягкий",
    standardTick: "20° Стандарт",
    athleticTick: "35° Активный",
    fitSuffix: "Угол",
    floorSpaceLabel: "Длина на полу",
    wallHeightLabel: "Высота крепления",
    storedSpaceLabel: "В сложенном виде",
    wallNoteLabel: "Совет по установке",
    ctaLabel: "Оформить этот вариант",
    diagramWall: "СТЕНА",
    diagramFloor: "ПОЛ",
    diagramBoard: "ДОСКА ЕВМИНОВА",
  },
  it: {
    eyebrow: "STUDIO SPAZIO IN CASA",
    heading: "Immagina la Tavola Nella Tua Stanza",
    subtitle:
      "Seleziona il tipo di parete, la finitura del legno e l'inclinazione per verificare l'ingombro esatto prima dell'ordine.",
    presetLabel: "1. Stanza e parete",
    finishLabel: "2. Finitura legno",
    pineLabel: "Pino Naturale",
    walnutLabel: "Noce Scuro",
    mountLabel: "3. Montaggio",
    wallHookLabel: "Staffa a muro (Inclusa)",
    standLabel: "Supporto senza fori",
    angleLabel: "4. Angolo giornaliero",
    gentleTick: "12° Dolce",
    standardTick: "20° Standard",
    athleticTick: "35° Sportivo",
    fitSuffix: "Angolo",
    floorSpaceLabel: "Ingombro a pavimento",
    wallHeightLabel: "Altezza gancio",
    storedSpaceLabel: "Ingombro verticale",
    wallNoteLabel: "Nota di installazione",
    ctaLabel: "Configura questo modello",
    diagramWall: "MURO",
    diagramFloor: "PAVIMENTO",
    diagramBoard: "TAVOLA EVMINOV",
  },
  cs: {
    eyebrow: "KONTROLA PROSTORU DOMA",
    heading: "Jak lavice zapadne do vašeho pokoje",
    subtitle:
      "Vyberte typ zdi, dekor dřeva a úhel sklonu a ověřte přesné rozměry na podlaze ještě před objednáním.",
    presetLabel: "1. Pokoj a typ zdi",
    finishLabel: "2. Dekor dřeva",
    pineLabel: "Přírodní borovice",
    walnutLabel: "Tmavý ořech",
    mountLabel: "3. Způsob montáže",
    wallHookLabel: "Nástěnný držák (V ceně)",
    standLabel: "Stojan bez vrtání",
    angleLabel: "4. Denní sklon",
    gentleTick: "12° Jemný",
    standardTick: "20° Standard",
    athleticTick: "35° Sportovní",
    fitSuffix: "Sklon",
    floorSpaceLabel: "Místo na podlaze",
    wallHeightLabel: "Výška háku",
    storedSpaceLabel: "Složeno u zdi",
    wallNoteLabel: "Tip pro montáž",
    ctaLabel: "Objednat tuto sestavu",
    diagramWall: "ZEĎ",
    diagramFloor: "PODLAHA",
    diagramBoard: "LAVICE EVMINOV",
  },
  sk: {
    eyebrow: "KONTROLA PRIESTORU DOMA",
    heading: "Ako doska zapadne do vašej izby",
    subtitle:
      "Vyberte typ steny, odtieň dreva a uhol sklonu, aby ste presne videli priestor na podlahe pred objednaním.",
    presetLabel: "1. Izba a typ steny",
    finishLabel: "2. Odtieň dreva",
    pineLabel: "Prírodná borovica",
    walnutLabel: "Tmavý orech",
    mountLabel: "3. Spôsob uchytenia",
    wallHookLabel: "Držiak na stenu (V cene)",
    standLabel: "Stojan bez vŕtania",
    angleLabel: "4. Uhol sklonu",
    gentleTick: "12° Jemný",
    standardTick: "20° Štandard",
    athleticTick: "35° Športový",
    fitSuffix: "Sklon",
    floorSpaceLabel: "Dĺžka na podlahe",
    wallHeightLabel: "Výška háku",
    storedSpaceLabel: "Zložené pri stene",
    wallNoteLabel: "Tip na montáž",
    ctaLabel: "Objednať túto zostavu",
    diagramWall: "STENA",
    diagramFloor: "PODLAHA",
    diagramBoard: "DOSKA EVMINOV",
  },
  ro: {
    eyebrow: "VERIFICARE SPAȚIU ACASĂ",
    heading: "Cum se potrivește placa în camera ta",
    subtitle:
      "Alege tipul peretelui, finisajul din lemn și unghiul de înclinare pentru a verifica exact spațiul pe podea.",
    presetLabel: "1. Camera și peretele",
    finishLabel: "2. Finisaj lemn",
    pineLabel: "Pin Natural",
    walnutLabel: "Nuc Închis",
    mountLabel: "3. Mod de montare",
    wallHookLabel: "Suport perete (Inclus)",
    standLabel: "Stativ fără găurire",
    angleLabel: "4. Unghi zilnic",
    gentleTick: "12° Blând",
    standardTick: "20° Standard",
    athleticTick: "35° Sportiv",
    fitSuffix: "Unghi",
    floorSpaceLabel: "Spațiu pe podea",
    wallHeightLabel: "Înălțime prindere",
    storedSpaceLabel: "Depozitare verticală",
    wallNoteLabel: "Recomandare perete",
    ctaLabel: "Configurează acest model",
    diagramWall: "PERETE",
    diagramFloor: "PODEA",
    diagramBoard: "PLACĂ EVMINOV",
  },
  pt: {
    eyebrow: "SIMULADOR DE ESPAÇO EM CASA",
    heading: "Veja Como a Tábua Encaixa no Seu Quarto",
    subtitle:
      "Escolha o tipo de parede, acabamento em madeira e ângulo para confirmar as medidas exatas antes de encomendar.",
    presetLabel: "1. Divisão e parede",
    finishLabel: "2. Acabamento",
    pineLabel: "Pinho Natural",
    walnutLabel: "Nogueira Escura",
    mountLabel: "3. Fixação",
    wallHookLabel: "Suporte mural (Incluído)",
    standLabel: "Suporte sem furar",
    angleLabel: "4. Ângulo diário",
    gentleTick: "12° Suave",
    standardTick: "20° Padrão",
    athleticTick: "35° Atlético",
    fitSuffix: "Ângulo",
    floorSpaceLabel: "Espaço no chão",
    wallHeightLabel: "Altura do gancho",
    storedSpaceLabel: "Arrumação vertical",
    wallNoteLabel: "Nota de instalação",
    ctaLabel: "Configurar este conjunto",
    diagramWall: "PAREDE",
    diagramFloor: "CHÃO",
    diagramBoard: "TÁBUA EVMINOV",
  },
  sv: {
    eyebrow: "RUM- & PLATSCHECK",
    heading: "Se Hur Brädan Passar i Ditt Hem",
    subtitle:
      "Välj väggtyp, träfinish och lutningsvinkel för att se exakt golvyta innan du beställer.",
    presetLabel: "1. Rum & väggtyp",
    finishLabel: "2. Träfinish",
    pineLabel: "Naturlig Furu",
    walnutLabel: "Mörk Valnöt",
    mountLabel: "3. Montering",
    wallHookLabel: "Väggfäste (Ingår)",
    standLabel: "Fristående ställ",
    angleLabel: "4. Daglig vinkel",
    gentleTick: "12° Mjuk",
    standardTick: "20° Standard",
    athleticTick: "35° Aktiv",
    fitSuffix: "Vinkel",
    floorSpaceLabel: "Golvyta aktiv",
    wallHeightLabel: "Fästhöjd vägg",
    storedSpaceLabel: "Hopfälld yta",
    wallNoteLabel: "Monteringstips",
    ctaLabel: "Välj denna konfiguration",
    diagramWall: "VÄGG",
    diagramFloor: "GOLV",
    diagramBoard: "EVMINOV BRÄDA",
  },
  hu: {
    eyebrow: "SZOBAI HELYELLENŐRZŐ",
    heading: "Így illik a pad az Ön otthonába",
    subtitle:
      "Válassza ki a faltípust, a fa árnyalatát és a dőlésszöget, hogy rendelés előtt pontosan lássa a helyigényt.",
    presetLabel: "1. Szoba és faltípus",
    finishLabel: "2. Fa felület",
    pineLabel: "Natúr Fenyő",
    walnutLabel: "Sötét Dió",
    mountLabel: "3. Rögzítés módja",
    wallHookLabel: "Fali konzol (Tartozék)",
    standLabel: "Fúrás nélküli állvány",
    angleLabel: "4. Napi dőlésszög",
    gentleTick: "12° Kímélő",
    standardTick: "20° Standard",
    athleticTick: "35° Sportos",
    fitSuffix: "Szög",
    floorSpaceLabel: "Padlóigény aktívan",
    wallHeightLabel: "Kampó magassága",
    storedSpaceLabel: "Függőleges tárolás",
    wallNoteLabel: "Szerelési tanács",
    ctaLabel: "Összeállítás megrendelése",
    diagramWall: "FAL",
    diagramFloor: "PADLÓ",
    diagramBoard: "EVMINOV PAD",
  },
  he: {
    eyebrow: "הדמיה והתאמה לחדר",
    heading: "איך הלוח מתאים לקיר ולחדר שלכם",
    subtitle:
      "בחרו סוג קיר, גוון עץ וזווית עבודה כדי לראות מראש את השטח הדרוש ברצפה ואת גובה התלייה.",
    presetLabel: "1. סוג החדר והקיר",
    finishLabel: "2. גוון עץ טבעי",
    pineLabel: "אורן טבעי",
    walnutLabel: "אגוז כהה",
    mountLabel: "3. שיטת התקנה",
    wallHookLabel: "תליית קיר (כלולה)",
    standLabel: "מעמד עצמאי ללא קידוח",
    angleLabel: "4. זווית מתיחה יומית",
    gentleTick: "12° עדין",
    standardTick: "20° רגיל",
    athleticTick: "35° אתלטי",
    fitSuffix: "זווית",
    floorSpaceLabel: "אורך על הרצפה",
    wallHeightLabel: "גובה עוגן בקיר",
    storedSpaceLabel: "אחסון בעמידה",
    wallNoteLabel: "התאמה לקיר",
    ctaLabel: "להזמנת המפרט הזה",
    diagramWall: "קיר",
    diagramFloor: "רצפה",
    diagramBoard: "לוח יבמינוב",
  },
};

export function InteractiveRoomVisualizerSection({
  lang,
  wave1Locale,
}: {
  lang: Locale;
  wave1Locale?: EuWave1Locale;
}) {
  const displayLang: FullExperienceLocale = wave1Locale ?? lang;
  const visualRegion = resolveVisualRegion(SITE_REGION, displayLang);
  const presets = getRoomPresets(visualRegion, displayLang);
  const copy = UI_COPY[displayLang];

  const [presetIndex, setPresetIndex] = useState(0);
  const [finish, setFinish] = useState<FinishKey>(presets[0].recommendedFinish);
  const [mount, setMount] = useState<MountKey>(presets[0].recommendedMount);
  const [angle, setAngle] = useState<number>(presets[0].recommendedAngle);

  const activePreset = presets[presetIndex] || presets[0];
  const metrics = calculateBoardFootprint(angle);
  const isImperialPrimary = visualRegion === "US";
  const isDualUnits = visualRegion === "CA";

  const previewImage =
    mount === "stand"
      ? "/images/authentic/home-3piece-ladder-stand.jpg"
      : finish === "walnut"
      ? "/images/authentic/evminov-carriage-accessory.jpg"
      : "/images/products/board-perspective-view.jpg";

  const floorDisplay = isImperialPrimary
    ? `${metrics.floorFeetInches} (${metrics.floorCm} cm)`
    : isDualUnits
    ? `${metrics.floorCm} cm (${metrics.floorFeetInches})`
    : `${metrics.floorCm} cm`;

  const wallDisplay = isImperialPrimary
    ? `${metrics.wallFeetInches} (${metrics.wallHeightCm} cm)`
    : isDualUnits
    ? `${metrics.wallHeightCm} cm (${metrics.wallFeetInches})`
    : `${metrics.wallHeightCm} cm`;

  const storedDisplay = isImperialPrimary
    ? `~${metrics.storedFootprintSqFt} sq ft (${metrics.storedFootprintSqM} m²)`
    : `${metrics.storedFootprintSqM} m² (${metrics.storedFootprintSqFt} sq ft)`;

  const handleSelectPreset = (idx: number) => {
    const p = presets[idx];
    setPresetIndex(idx);
    if (p) {
      setFinish(p.recommendedFinish);
      setMount(p.recommendedMount);
      setAngle(p.recommendedAngle);
    }
  };

  const rad = (metrics.angleDeg * Math.PI) / 180;
  const boardPx = 195;
  const wallX = 48;
  const floorY = 158;
  const topY = Math.round(floorY - boardPx * Math.sin(rad));
  const endX = Math.round(wallX + boardPx * Math.cos(rad));

  const orderHref = wave1Locale
    ? `/order/?product=3-piece-travel-board&width=standard&shipping=direct${
        wave1Locale === "he" ? "&state=Israel+%28Long-Haul+Air%29" : ""
      }&step=1#order-form`
    : getLocalizedHref("/order/", lang);

  return (
    <section
      id="room-fit"
      className="regional-tint-band border-y border-stone-200/80 py-10 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-3xl">
          <div className="regional-craft-divider mb-4 w-24 rounded-full" />
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-600/30 bg-amber-500/10 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-amber-800">
            <Home className="h-3.5 w-3.5" />
            <span>{copy.eyebrow}</span>
          </span>
          <h2 className="mt-3 font-display text-2xl font-black tracking-tight text-slate-950 sm:text-3xl md:text-4xl">
            {copy.heading}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
            {copy.subtitle}
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:mt-8 sm:gap-6 lg:grid-cols-12">
          {/* Interactive Controls (renders second on mobile so visual preview reacts right above/in view) */}
          <div className="regional-card order-2 min-w-0 space-y-4 rounded-3xl border border-stone-200 p-4 sm:space-y-5 sm:p-6 lg:order-1 lg:col-span-6">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                {copy.presetLabel}
              </p>
              <div className="no-scrollbar mt-2.5 flex max-w-full snap-x snap-mandatory gap-2.5 overflow-x-auto pb-1 sm:grid sm:grid-cols-3 sm:gap-2 sm:overflow-visible sm:pb-0">
                {presets.map((preset, idx) => {
                  const active = idx === presetIndex;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => handleSelectPreset(idx)}
                      className={`min-h-[56px] min-w-[215px] shrink-0 snap-start rounded-2xl border px-3 py-2.5 text-start text-xs font-bold transition sm:min-w-0 ${
                        active
                          ? "border-teal-700 bg-teal-50 text-teal-950 shadow-xs"
                          : "border-slate-200 bg-slate-50/70 text-slate-700 hover:border-teal-400"
                      }`}
                    >
                      <span className="block font-extrabold">{preset.label}</span>
                      <span className="mt-0.5 block text-[11px] font-medium text-slate-500">
                        {preset.roomType}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="min-w-0">
                <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                  {copy.finishLabel}
                </p>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setFinish("pine")}
                    className={`flex min-h-[44px] min-w-0 items-center gap-2 rounded-xl border px-3 py-2 text-xs font-bold transition ${
                      finish === "pine"
                        ? "border-amber-600 bg-amber-50 text-amber-950"
                        : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                    }`}
                  >
                    <span className="h-3.5 w-3.5 shrink-0 rounded-full border border-amber-400 bg-[#e6c592]" />
                    <span className="truncate">{copy.pineLabel}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setFinish("walnut")}
                    className={`flex min-h-[44px] min-w-0 items-center gap-2 rounded-xl border px-3 py-2 text-xs font-bold transition ${
                      finish === "walnut"
                        ? "border-amber-700 bg-amber-50 text-amber-950"
                        : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                    }`}
                  >
                    <span className="h-3.5 w-3.5 shrink-0 rounded-full border border-amber-950 bg-[#5c3d28]" />
                    <span className="truncate">{copy.walnutLabel}</span>
                  </button>
                </div>
              </div>

              <div className="min-w-0">
                <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                  {copy.mountLabel}
                </p>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setMount("wall")}
                    className={`min-h-[44px] min-w-0 break-words rounded-xl border px-3 py-2 text-xs font-bold leading-tight transition ${
                      mount === "wall"
                        ? "border-teal-700 bg-teal-50 text-teal-950"
                        : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                    }`}
                  >
                    {copy.wallHookLabel}
                  </button>
                  <button
                    type="button"
                    onClick={() => setMount("stand")}
                    className={`min-h-[44px] min-w-0 break-words rounded-xl border px-3 py-2 text-xs font-bold leading-tight transition ${
                      mount === "stand"
                        ? "border-teal-700 bg-teal-50 text-teal-950"
                        : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                    }`}
                  >
                    {copy.standLabel}
                  </button>
                </div>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label
                  htmlFor="room-angle-slider"
                  className="text-xs font-extrabold uppercase tracking-wider text-slate-500"
                >
                  {copy.angleLabel}
                </label>
                <span className="rounded-lg bg-slate-900 px-2.5 py-0.5 font-mono text-xs font-extrabold text-emerald-300">
                  {metrics.angleDeg}°
                </span>
              </div>
              <input
                id="room-angle-slider"
                type="range"
                min={12}
                max={35}
                value={angle}
                onChange={(e) => setAngle(Number(e.target.value))}
                className="regional-range mt-3 w-full cursor-pointer accent-teal-700"
              />
              <div className="mt-1.5 flex justify-between text-[11px] font-semibold text-slate-400">
                <span>{copy.gentleTick}</span>
                <span>{copy.standardTick}</span>
                <span>{copy.athleticTick}</span>
              </div>
            </div>

            <div className="rounded-2xl border border-emerald-200/70 bg-emerald-50/60 p-3.5 sm:p-4">
              <div className="flex items-center gap-1.5 text-xs font-extrabold text-emerald-900">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700" />
                <span>
                  {copy.wallNoteLabel}: {activePreset.wallType}
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                {activePreset.tip}
              </p>
            </div>
          </div>

          {/* Visual Stage: Photo + Live Architectural Clearance Blueprint (renders first on mobile) */}
          <div className="regional-card order-1 flex min-w-0 flex-col justify-between gap-4 rounded-3xl border border-stone-200 p-4 sm:p-6 lg:order-2 lg:col-span-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div
                key={previewImage}
                className="animate-wood-fade relative aspect-[4/3] min-w-0 overflow-hidden rounded-2xl border border-stone-200 bg-stone-100"
              >
                <OptimizedImage
                  src={previewImage}
                  alt={`${finish === "walnut" ? copy.walnutLabel : copy.pineLabel} — ${activePreset.label}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 300px"
                  className="object-cover"
                />
                <span className="absolute bottom-2.5 left-2.5 rounded-full bg-slate-950/80 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur">
                  {finish === "walnut" ? copy.walnutLabel : copy.pineLabel}
                </span>
              </div>

              {/* Architectural SVG Cross-Section */}
              <div className="flex min-w-0 flex-col justify-between rounded-2xl border border-slate-200 bg-[#0b1f3a] p-3 text-white">
                <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                  <span className="flex items-center gap-1">
                    <Ruler className="h-3 w-3" /> {metrics.angleDeg}° {copy.fitSuffix}
                  </span>
                  <span>240 cm</span>
                </div>
                <svg
                  viewBox="0 0 320 190"
                  className="my-1 h-32 w-full"
                  aria-hidden="true"
                >
                  <line
                    x1={wallX}
                    y1={16}
                    x2={wallX}
                    y2={floorY}
                    stroke="#64748b"
                    strokeWidth="4"
                  />
                  <line
                    x1={24}
                    y1={floorY}
                    x2={296}
                    y2={floorY}
                    stroke="#64748b"
                    strokeWidth="4"
                  />
                  <circle cx={wallX} cy={topY} r="4.5" fill="#fbbf24" />
                  <line
                    x1={wallX}
                    y1={topY}
                    x2={endX}
                    y2={floorY}
                    stroke={finish === "walnut" ? "#d97706" : "#f5d08a"}
                    strokeWidth="8"
                    strokeLinecap="round"
                  />
                  <line
                    x1={wallX}
                    y1={174}
                    x2={endX}
                    y2={174}
                    stroke="#34d399"
                    strokeWidth="1.5"
                    strokeDasharray="4 3"
                  />
                  <text
                    x={wallX - 8}
                    y={18}
                    textAnchor="end"
                    fill="#94a3b8"
                    fontSize="10"
                    fontWeight="bold"
                  >
                    {copy.diagramWall}
                  </text>
                  <text
                    x={Math.round((wallX + endX) / 2)}
                    y={186}
                    textAnchor="middle"
                    fill="#34d399"
                    fontSize="10"
                    fontWeight="bold"
                  >
                    {metrics.floorCm} cm
                  </text>
                </svg>
                <div className="text-[10px] font-medium text-slate-300">
                  {copy.diagramBoard}: 150 kg / 330 lbs
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-2.5">
              <div className="min-w-0 rounded-2xl border border-stone-200 bg-stone-50 p-2.5 sm:p-3">
                <div className="text-[11px] font-semibold text-slate-500">
                  {copy.floorSpaceLabel}
                </div>
                <div className="mt-1 font-display text-xs font-black text-slate-950 sm:text-base">
                  {floorDisplay}
                </div>
              </div>
              <div className="min-w-0 rounded-2xl border border-stone-200 bg-stone-50 p-2.5 sm:p-3">
                <div className="text-[11px] font-semibold text-slate-500">
                  {copy.wallHeightLabel}
                </div>
                <div className="mt-1 font-display text-xs font-black text-slate-950 sm:text-base">
                  {wallDisplay}
                </div>
              </div>
              <div className="col-span-2 min-w-0 rounded-2xl border border-stone-200 bg-stone-50 p-2.5 sm:col-span-1 sm:p-3">
                <div className="flex items-center gap-1 text-[11px] font-semibold text-slate-500">
                  <Maximize2 className="h-3 w-3 shrink-0 text-amber-700" />
                  <span>{copy.storedSpaceLabel}</span>
                </div>
                <div className="mt-1 font-display text-xs font-black text-slate-950 sm:text-base">
                  {storedDisplay}
                </div>
              </div>
            </div>

            <Link
              href={orderHref}
              data-track-location="room_visualizer_cta"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl bg-slate-950 px-4 py-3 text-center text-sm font-black text-white shadow-sm transition hover:bg-teal-900 sm:px-5"
            >
              <Sparkles className="h-4 w-4 shrink-0 text-emerald-400" />
              <span>{copy.ctaLabel}</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
