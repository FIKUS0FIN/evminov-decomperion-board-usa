import { Locale } from "@/i18n/types";
import { SITE_CONFIG } from "@/lib/site-config";

export type VideoSlug = "evminov-method-demo" | "wall-mounting-setup-guide";
export type VideoKey = "methodDemo" | "wallMounting";

export interface VideoChapterSpec {
  name: string;
  detail: string;
  timeLabel: string;
  startOffset: number;
  endOffset: number;
}

export interface LocalizedVideoContent {
  metaTitle: string;
  metaDescription: string;
  title: string;
  badge: string;
  description: string;
  summary: string;
  keyTakeaways: [string, string, string];
  chapters: [VideoChapterSpec, VideoChapterSpec, VideoChapterSpec];
}

export interface VideoWatchItem {
  slug: VideoSlug;
  configKey: VideoKey;
  id: string;
  duration: string;
  durationSeconds: number;
  durationLabel: string;
  uploadDate: string;
  thumbnail: string;
  localized: Record<Locale, LocalizedVideoContent>;
}

export interface VideoWatchUiCopy {
  hubMetaTitle: string;
  hubMetaDescription: string;
  hubEyebrow: string;
  hubTitle: string;
  hubSubtitle: string;
  breadcrumbHome: string;
  breadcrumbVideos: string;
  chaptersHeading: string;
  takeawaysHeading: string;
  watchOnYoutube: string;
  relatedHeading: string;
  watchFullPageLabel: string;
  openWatchPageShort: string;
  chaptersCountLabel: string;
  ctaHeading: string;
  ctaSub: string;
  ctaCompare: string;
  ctaOrder: string;
  channelLabel: string;
}

const VIDEO_WATCH_UI: Record<Locale, VideoWatchUiCopy> = {
  en: {
    hubMetaTitle: "Official Evminov Board Video Demos & Setup Guides",
    hubMetaDescription:
      "Watch official @evminoviusa video demonstrations: head-up inclined spinal decompression exercises and 16-inch stud wall mounting setup.",
    hubEyebrow: "Official Video Watch Library • @evminoviusa",
    hubTitle: "Official Evminov Board Video Demonstrations & Setup Guides",
    hubSubtitle:
      "Dedicated video watch pages featuring our head-up inclined spinal decompression method and home 16-inch stud wall or freestanding ladder setup.",
    breadcrumbHome: "Home",
    breadcrumbVideos: "Watch Videos",
    chaptersHeading: "Video Chapters & Key Moments",
    takeawaysHeading: "Key Takeaways",
    watchOnYoutube: "Watch on YouTube (@evminoviusa)",
    relatedHeading: "Next Official Video",
    watchFullPageLabel: "Open dedicated video watch page",
    openWatchPageShort: "Watch Page",
    chaptersCountLabel: "3 chapters",
    ctaHeading: "Ready to Configure Your Evminov Board?",
    ctaSub:
      "Choose between the 3-piece full-length folding board (230–245 cm) and the compact 2-piece daily board with 60-day home trial.",
    ctaCompare: "Compare Board Models",
    ctaOrder: "Configure & Order",
    channelLabel: "Official Channel @evminoviusa",
  },
  es: {
    hubMetaTitle: "Videos Oficiales de Demostración e Instalación Evminov",
    hubMetaDescription:
      "Vea los videos oficiales de @evminoviusa: demostración de descompresión espinal inclinada cabeza arriba y guía de montaje en pared.",
    hubEyebrow: "Biblioteca Oficial de Videos • @evminoviusa",
    hubTitle: "Demostraciones Oficiales en Video y Guías de Instalación Evminov",
    hubSubtitle:
      "Páginas dedicadas de reproducción para ver ejercicios reales cabeza arriba con inclinación suave y el montaje seguro en pared o soporte independiente.",
    breadcrumbHome: "Inicio",
    breadcrumbVideos: "Videos",
    chaptersHeading: "Capítulos y Momentos Clave",
    takeawaysHeading: "Puntos Clave del Video",
    watchOnYoutube: "Ver en YouTube (@evminoviusa)",
    relatedHeading: "Siguiente Video Oficial",
    watchFullPageLabel: "Abrir página dedicada del video",
    openWatchPageShort: "Ver Video",
    chaptersCountLabel: "3 capítulos",
    ctaHeading: "¿Listo para Configurar su Tabla Evminov?",
    ctaSub:
      "Elija entre el modelo plegable de 3 piezas (230–245 cm) o el compacto de 2 piezas con prueba en casa de 60 días.",
    ctaCompare: "Comparar Modelos",
    ctaOrder: "Configurar y Pedir",
    channelLabel: "Canal Oficial @evminoviusa",
  },
  fr: {
    hubMetaTitle: "Vidéos Officielles Evminov : Démonstrations & Installation",
    hubMetaDescription:
      "Regardez les vidéos officielles @evminoviusa : démonstration de décompression vertébrale inclinée tête en haut et guide de fixation murale.",
    hubEyebrow: "Vidéothèque Officielle • @evminoviusa",
    hubTitle: "Démonstrations Vidéo Officielles et Guides de Montage Evminov",
    hubSubtitle:
      "Pages vidéo dédiées pour découvrir la méthode Evminov tête en haut et l'installation sécurisée sur mur ou support autonome.",
    breadcrumbHome: "Accueil",
    breadcrumbVideos: "Vidéos",
    chaptersHeading: "Chapitres & Moments Clés",
    takeawaysHeading: "Points Essentiels à Retenir",
    watchOnYoutube: "Voir sur YouTube (@evminoviusa)",
    relatedHeading: "Vidéo Officielle Suivante",
    watchFullPageLabel: "Ouvrir la page vidéo dédiée",
    openWatchPageShort: "Voir la Page",
    chaptersCountLabel: "3 chapitres",
    ctaHeading: "Prêt à Configurer Votre Planche Evminov ?",
    ctaSub:
      "Comparez le modèle pliable 3 pièces (230–245 cm) et le modèle compact 2 pièces avec essai de 60 jours à domicile.",
    ctaCompare: "Comparer les Modèles",
    ctaOrder: "Configurer & Commander",
    channelLabel: "Chaîne Officielle @evminoviusa",
  },
  de: {
    hubMetaTitle: "Offizielle Evminov Video-Demonstrationen & Montage-Guides",
    hubMetaDescription:
      "Offizielle @evminoviusa Videos: Wirbelsäulen-Dekompressions-Demonstration mit Kopf nach oben und Anleitung zur sicheren Wandmontage.",
    hubEyebrow: "Offizielle Videothek • @evminoviusa",
    hubTitle: "Offizielle Evminov Video-Demos & Montage-Anleitungen",
    hubSubtitle:
      "Dedizierte Videoseiten mit der originalen Kopf-oben-Schräglagerung und der Anleitung für Wandhalterung oder freistehenden Ständer.",
    breadcrumbHome: "Startseite",
    breadcrumbVideos: "Videos",
    chaptersHeading: "Video-Kapitel & Schlüsselmomente",
    takeawaysHeading: "Wichtigste Erkenntnisse",
    watchOnYoutube: "Auf YouTube ansehen (@evminoviusa)",
    relatedHeading: "Nächstes offizielles Video",
    watchFullPageLabel: "Dedizierte Videoseite öffnen",
    openWatchPageShort: "Videoseite",
    chaptersCountLabel: "3 Kapitel",
    ctaHeading: "Bereit für Ihr passendes Evminov-Board?",
    ctaSub:
      "Wählen Sie zwischen dem 3-teiligen Klappmodell (230–245 cm) und dem kompakten 2-teiligen Board mit 60 Tagen Heimtest.",
    ctaCompare: "Modelle vergleichen",
    ctaOrder: "Konfigurieren & Bestellen",
    channelLabel: "Offizieller Kanal @evminoviusa",
  },
  pl: {
    hubMetaTitle: "Oficjalne Filmy Wideo Evminov — Pokaz Metody i Montaż",
    hubMetaDescription:
      "Obejrzyj oficjalne filmy @evminoviusa: demonstracja dekompresji kręgosłupa głową w górę oraz instrukcja montażu ściennego i na stojaku.",
    hubEyebrow: "Oficjalna Wideoteka • @evminoviusa",
    hubTitle: "Oficjalne Filmy Instruktażowe i Pokaz Metody Jewminowa",
    hubSubtitle:
      "Dedykowane strony wideo z oryginalnymi ćwiczeniami głową w górę pod łagodnym kątem oraz instrukcją montażu Ławki Jewminowa w domu.",
    breadcrumbHome: "Strona główna",
    breadcrumbVideos: "Wideo",
    chaptersHeading: "Rozdziały Wideo i Kluczowe Momenty",
    takeawaysHeading: "Najważniejsze Wnioski",
    watchOnYoutube: "Obejrzyj na YouTube (@evminoviusa)",
    relatedHeading: "Kolejny oficjalny film",
    watchFullPageLabel: "Otwórz dedykowaną stronę wideo",
    openWatchPageShort: "Strona wideo",
    chaptersCountLabel: "3 rozdziały",
    ctaHeading: "Gotowy do wyboru odpowiedniej Ławki Jewminowa?",
    ctaSub:
      "Porównaj pełnowymiarowy model 3-częściowy (230–245 cm) oraz kompaktowy model 2-częściowy z 60-dniowym testem w domu.",
    ctaCompare: "Porównaj Modele",
    ctaOrder: "Skonfiguruj i Zamów",
    channelLabel: "Oficjalny kanał @evminoviusa",
  },
  nl: {
    hubMetaTitle: "Officiële Evminov Video's — Demonstraties & Montagegids",
    hubMetaDescription:
      "Bekijk officiële @evminoviusa video's: demonstratie van wervelkolomdecompressie met het hoofd omhoog en montagehandleiding voor thuis.",
    hubEyebrow: "Officiële Videobibliotheek • @evminoviusa",
    hubTitle: "Officiële Evminov Board Video-demonstraties & Montagegidsen",
    hubSubtitle:
      "Specifieke videopagina's met onze milde hellende oefeningen met het hoofd omhoog en veilige wand- of standaardmontage voor thuis.",
    breadcrumbHome: "Home",
    breadcrumbVideos: "Video's",
    chaptersHeading: "Videohoofdstukken & Belangrijke Momenten",
    takeawaysHeading: "Belangrijkste Punten",
    watchOnYoutube: "Bekijk op YouTube (@evminoviusa)",
    relatedHeading: "Volgende Officiële Video",
    watchFullPageLabel: "Open speciale videopagina",
    openWatchPageShort: "Videopagina",
    chaptersCountLabel: "3 hoofdstukken",
    ctaHeading: "Klaar om uw Evminov Board te configureren?",
    ctaSub:
      "Kies tussen het 3-delige volledige model (230–245 cm) en het compacte 2-delige board met 60 dagen thuisproef.",
    ctaCompare: "Modellen Vergelijken",
    ctaOrder: "Configureren & Bestellen",
    channelLabel: "Officieel kanaal @evminoviusa",
  },
  uk: {
    hubMetaTitle: "Офіційні відео-демонстрації та інструкції Профілактора Євмінова",
    hubMetaDescription:
      "Дивіться офіційні відео @evminoviusa: реальні вправи головою вгору за методикою Євмінова та покрокова інструкція монтажу на стіну чи стійку.",
    hubEyebrow: "Офіційна відеотека • @evminoviusa",
    hubTitle: "Офіційні відео-демонстрації та інструкції монтажу Профілактора Євмінова",
    hubSubtitle:
      "Окремі сторінки перегляду відео з реальними вправами головою вгору під м'яким кутом нахилу та безпечним кріпленням вдома.",
    breadcrumbHome: "Головна",
    breadcrumbVideos: "Відео",
    chaptersHeading: "Розділи відео та ключові моменти",
    takeawaysHeading: "Ключові тези відео",
    watchOnYoutube: "Дивитись на YouTube (@evminoviusa)",
    relatedHeading: "Наступне офіційне відео",
    watchFullPageLabel: "Відкрити сторінку перегляду відео",
    openWatchPageShort: "Сторінка відео",
    chaptersCountLabel: "3 розділи",
    ctaHeading: "Готові обрати свій Профілактор Євмінова?",
    ctaSub:
      "Оберіть повнорозмірну 3-секційну розбірну модель (230–245 см) або компактну 2-секційну дошку з 60-денним домашнім тестом.",
    ctaCompare: "Порівняти моделі",
    ctaOrder: "Обрати та замовити",
    channelLabel: "Офіційний канал @evminoviusa",
  },
  ru: {
    hubMetaTitle: "Официальные видео-демонстрации и инструкции Профилактора Евминова",
    hubMetaDescription:
      "Смотрите официальные видео @evminoviusa: реальные упражнения головой вверх по методике Евминова и пошаговая инструкция крепления к стене.",
    hubEyebrow: "Официальная видеотека • @evminoviusa",
    hubTitle: "Официальные видео-демонстрации и инструкции монтажа Профилактора Евминова",
    hubSubtitle:
      "Отдельные страницы просмотра видео с реальными упражнениями головой вверх под мягким углом наклона и безопасной установкой дома.",
    breadcrumbHome: "Главная",
    breadcrumbVideos: "Видео",
    chaptersHeading: "Главы видео и ключевые моменты",
    takeawaysHeading: "Главные выводы из видео",
    watchOnYoutube: "Смотреть на YouTube (@evminoviusa)",
    relatedHeading: "Следующее официальное видео",
    watchFullPageLabel: "Открыть отдельную страницу видео",
    openWatchPageShort: "Страница видео",
    chaptersCountLabel: "3 главы",
    ctaHeading: "Готовы подобрать свой Профилактор Евминова?",
    ctaSub:
      "Выберите полноразмерную 3-секционную разборную модель (230–245 см) или компактную 2-секционную доску с 60-дневным тестом дома.",
    ctaCompare: "Сравнить модели",
    ctaOrder: "Настроить и заказать",
    channelLabel: "Официальный канал @evminoviusa",
  },
};

export const OFFICIAL_VIDEOS: readonly VideoWatchItem[] = [
  {
    slug: "evminov-method-demo",
    configKey: "methodDemo",
    id: SITE_CONFIG.videos.methodDemo.id,
    duration: SITE_CONFIG.videos.methodDemo.duration,
    durationSeconds: SITE_CONFIG.videos.methodDemo.durationSeconds,
    durationLabel: "4:15",
    uploadDate: SITE_CONFIG.videos.methodDemo.uploadDate,
    thumbnail: SITE_CONFIG.videos.methodDemo.thumbnail,
    localized: {
      en: {
        metaTitle: "Watch: Evminov Method Spine Decompression Demo (4:15)",
        metaDescription:
          "Watch the official 4:15 Evminov Method demonstration: gentle 8°–15° head-up inclined unloading, paraspinal micro-movements, and Glisson neck loop.",
        title: SITE_CONFIG.videos.methodDemo.title,
        badge: "01 • Official Method Demo",
        description: `${SITE_CONFIG.videos.methodDemo.title} — Official head-up inclined unloading demonstration by Evminov Spine Systems.`,
        summary:
          "See how controlled head-up inclined positioning (8°–20°) relieves axial disc pressure without upside-down inversion blood rush, while gentle micro-amplitude movements engage deep paraspinal stabilizers.",
        keyTakeaways: [
          "100% head-up calm decompression — zero ankle hanging or inverted head pressure.",
          "Low-amplitude micro-movements help nourish intervertebral discs and strengthen stabilizers.",
          "Includes upright Glisson cervical traction loop demonstration for neck and upper thoracic tension.",
        ],
        chapters: [
          {
            name: "Low-angle 8°–15° inclined decompression setup",
            detail: "Adjusting the braided cable and sliding carriage for gentle head-up traction.",
            timeLabel: "0:00",
            startOffset: 0,
            endOffset: 60,
          },
          {
            name: "Controlled paraspinal unloading & slow micro-movements",
            detail: "Low-amplitude lumbar and thoracic movements that activate deep stabilizer muscles.",
            timeLabel: "1:00",
            startOffset: 60,
            endOffset: 165,
          },
          {
            name: "Glisson cervical traction loop & upright neck relaxation",
            detail: "Safe head-up cervical unloading protocol and smooth exit from the board.",
            timeLabel: "2:45",
            startOffset: 165,
            endOffset: 255,
          },
        ],
      },
      es: {
        metaTitle: "Ver Video: Demostración del Método Evminov (4:15)",
        metaDescription:
          "Vea la demostración oficial de 4:15 del Método Evminov: inclinación suave de 8°–15° cabeza arriba, micromovimientos y lazo cervical Glisson.",
        title: "Demostración Oficial del Método Evminov de Descompresión",
        badge: "01 • Demostración Oficial",
        description:
          "Demostración oficial de ejercicios cabeza arriba y descarga inclinada suave por Evminov Spine Systems.",
        summary:
          "Observe cómo la inclinación controlada con la cabeza arriba (8°–20°) alivia la compresión axial sin inversión boca abajo, combinando relajación paravertebral y micromovimientos suaves.",
        keyTakeaways: [
          "Descompresión 100% cabeza arriba — sin colgar de los tobillos ni presión en la cabeza.",
          "Micromovimientos lentos de baja amplitud para activar la musculatura profunda estabilizadora.",
          "Incluye demostración del lazo cervical Glisson para aliviar la zona cervical y dorsal.",
        ],
        chapters: [
          {
            name: "Configuración inclinada suave de 8°–15°",
            detail: "Ajuste del cable trenzado y el carro deslizante para una descarga gradual.",
            timeLabel: "0:00",
            startOffset: 0,
            endOffset: 60,
          },
          {
            name: "Descarga paravertebral y micromovimientos lentos",
            detail: "Movimientos suaves lumbares y torácicos que activan los estabilizadores profundos.",
            timeLabel: "1:00",
            startOffset: 60,
            endOffset: 165,
          },
          {
            name: "Lazo cervical Glisson para descarga de cuello",
            detail: "Protocolo seguro de tracción cervical cabeza arriba y bajada progresiva.",
            timeLabel: "2:45",
            startOffset: 165,
            endOffset: 255,
          },
        ],
      },
      fr: {
        metaTitle: "Vidéo : Démonstration Officielle Méthode Evminov (4:15)",
        metaDescription:
          "Regardez la démonstration officielle de 4:15 de la méthode Evminov : inclinaison douce tête en haut à 8°–15°, micro-mouvements et sangle de Glisson.",
        title: "Démonstration Officielle de Décompression Inclinée Evminov",
        badge: "01 • Démonstration Officielle",
        description:
          "Démonstration officielle d'exercices tête en haut et de traction douce par Evminov Spine Systems.",
        summary:
          "Découvrez comment l'inclinaison douce tête en haut (8°–20°) réduit la pression discale sans inversion la tête en bas, tout en engageant les muscles stabilisateurs profonds.",
        keyTakeaways: [
          "Traction douce 100% tête en haut — aucune suspension par les chevilles ni afflux sanguin.",
          "Micro-mouvements contrôlés pour solliciter en douceur les muscles paraspinaux profonds.",
          "Présentation de la sangle cervicale de Glisson pour soulager la nuque et le haut du dos.",
        ],
        chapters: [
          {
            name: "Réglage incliné doux de 8° à 15°",
            detail: "Positionnement du câble tressé et du chariot coulissant pour une décharge progressive.",
            timeLabel: "0:00",
            startOffset: 0,
            endOffset: 60,
          },
          {
            name: "Décharge paraspinale et micro-mouvements contrôlés",
            detail: "Exercices lombaires et thoraciques à faible amplitude pour stabiliser la colonne.",
            timeLabel: "1:00",
            startOffset: 60,
            endOffset: 165,
          },
          {
            name: "Boucle cervicale de Glisson sans surcharge de la nuque",
            detail: "Protocole de décompression cervicale tête en haut et sortie en douceur.",
            timeLabel: "2:45",
            startOffset: 165,
            endOffset: 255,
          },
        ],
      },
      de: {
        metaTitle: "Video: Offizielle Evminov Dekompressions-Demo (4:15)",
        metaDescription:
          "Offizielle 4:15-Demo der Evminov-Methode: sanfte 8°–15° Schräglagerung mit Kopf nach oben, Mikrobewegungen und Glisson-Schlinge.",
        title: "Offizielle Evminov Wirbelsäulen-Dekompressions-Demonstration",
        badge: "01 • Offizielle Demo",
        description:
          "Offizielle Demonstration der schonenden Schräglagerung mit Kopf nach oben von Evminov Spine Systems.",
        summary:
          "Sehen Sie, wie eine kontrollierte Schräglage mit Kopf nach oben (8°–20°) die Bandscheiben ohne Überkopf-Inversion entlastet und gezielte Mikrobewegungen ermöglicht.",
        keyTakeaways: [
          "100% Kopf-oben-Entlastung — kein Hängen an den Fußgelenken und kein Kopfdruck.",
          "Kontrollierte Mikrobewegungen mit geringer Amplitude aktivieren tiefe Rückenstabilisatoren.",
          "Inklusive Demonstration der Glisson-Schlinge zur sanften Entlastung der Halswirbelsäule.",
        ],
        chapters: [
          {
            name: "Sanfte Neigungseinstellung von 8°–15°",
            detail: "Einstellung von Halteseil und Schlitten für einen ruhigen Einstieg in die Traktion.",
            timeLabel: "0:00",
            startOffset: 0,
            endOffset: 60,
          },
          {
            name: "Paravertebrale Entlastung & Mikrobewegungen",
            detail: "Gezielte Lenden- und Brustwirbelsäulen-Übungen für tiefe Muskelstabilisierung.",
            timeLabel: "1:00",
            startOffset: 60,
            endOffset: 165,
          },
          {
            name: "Glisson-Schlinge für die Halswirbelsäule",
            detail: "Aufrechte Entlastung der Nackenmuskulatur und ruhiges Absteigen vom Board.",
            timeLabel: "2:45",
            startOffset: 165,
            endOffset: 255,
          },
        ],
      },
      pl: {
        metaTitle: "Wideo: Oficjalny Pokaz Dekompresji Metodą Jewminowa (4:15)",
        metaDescription:
          "Obejrzyj oficjalną demonstrację metody Jewminowa (4:15): łagodny kąt 8°–15° głową w górę, mikro-ruchy przykręgosłupowe i pętla Glissona.",
        title: "Oficjalna Demonstracja Dekompresji Kręgosłupa Metodą Jewminowa",
        badge: "01 • Oficjalny Pokaz",
        description:
          "Oficjalna prezentacja ćwiczeń głową w górę i łagodnego odciążenia kręgosłupa Evminov Spine Systems.",
        summary:
          "Zobacz, jak kontrolowane ułożenie głową w górę pod łagodnym kątem (8°–20°) zmniejsza nacisk na krążki bez odwracania do góry nogami i wzmacnia głębokie stabilizatory.",
        keyTakeaways: [
          "W 100% pozycja głową w górę — bez zwisania za kostki i bez skoków ciśnienia w głowie.",
          "Spokojne mikro-ruchy aktywują głębokie mięśnie przykręgosłupowe i poprawiają odżywienie dysków.",
          "Pokaz pętli szyjnej Glissona do bezpiecznego rozluźnienia odcinka szyjnego.",
        ],
        chapters: [
          {
            name: "Ustawienie łagodnego kąta nachylenia 8°–15°",
            detail: "Dopasowanie stalowej linki i przesuwnego wózka do łagodnego odciążenia.",
            timeLabel: "0:00",
            startOffset: 0,
            endOffset: 60,
          },
          {
            name: "Odciążenie przykręgosłupowe i mikro-ruchy",
            detail: "Kontrolowane ćwiczenia lędźwiowe i piersiowe o niskiej amplitudzie.",
            timeLabel: "1:00",
            startOffset: 60,
            endOffset: 165,
          },
          {
            name: "Pętla szyjna Glissona dla rozluźnienia karku",
            detail: "Bezpieczna trakcja szyjna głową w górę i spokojne zakończenie sesji.",
            timeLabel: "2:45",
            startOffset: 165,
            endOffset: 255,
          },
        ],
      },
      nl: {
        metaTitle: "Video: Officiële Evminov Decompressie Demonstratie (4:15)",
        metaDescription:
          "Bekijk de officiële 4:15 Evminov Methode-demonstratie: zachte hellingshoek van 8°–15° met het hoofd omhoog, microbewegingen en Glisson-neklus.",
        title: "Officiële Evminov Wervelkolomdecompressie Demonstratie",
        badge: "01 • Officiële Demo",
        description:
          "Officiële demonstratie van oefeningen met hoofd omhoog en zachte hellende ontlasting door Evminov Spine Systems.",
        summary:
          "Bekijk hoe een gecontroleerde helling met het hoofd omhoog (8°–20°) de tussenwervelschijven ontlast zonder ondersteboven te hangen, terwijl rustige microbewegingen diepe spieren activeren.",
        keyTakeaways: [
          "100% hoofd-omhoog ontlasting — geen enkelklemmen en geen verhoogde druk in het hoofd.",
          "Langzame microbewegingen met kleine amplitude activeren diepe rugstabilisatoren.",
          "Inclusief demonstratie van de Glisson-neklus voor ontspanning van nek en bovenrug.",
        ],
        chapters: [
          {
            name: "Instellen van een zachte hellingshoek van 8°–15°",
            detail: "Afstellen van kabel en verrijdbare slede voor comfortabele starttractie.",
            timeLabel: "0:00",
            startOffset: 0,
            endOffset: 60,
          },
          {
            name: "Paraspinale ontlasting en gecontroleerde microbewegingen",
            detail: "Rustige lumbale en thoracale oefeningen voor diepe spieractivering.",
            timeLabel: "1:00",
            startOffset: 60,
            endOffset: 165,
          },
          {
            name: "Glisson-neklus voor ontspanning van de nek",
            detail: "Veilige cervicale tractie met het hoofd omhoog en rustig afstappen.",
            timeLabel: "2:45",
            startOffset: 165,
            endOffset: 255,
          },
        ],
      },
      uk: {
        metaTitle: "Відео: Офіційна демонстрація методики Євмінова (4:15)",
        metaDescription:
          "Дивіться офіційну відео-демонстрацію методики Євмінова (4:15): м'який нахил 8°–15° головою вгору, глибокі мікровправи та петля Гліссона.",
        title: "Офіційна демонстрація методики Євмінова для розвантаження хребта",
        badge: "01 • Офіційне демо",
        description:
          "Офіційне відео вправ головою вгору під м'яким нахилом 8°–35° від Evminov Spine Systems.",
        summary:
          "Подивіться, як контрольоване положення головою вгору під м'яким кутом (8°–20°) знімає осьове навантаження без інверсійного перевертання вниз головою та зміцнює глибокі м'язи спини.",
        keyTakeaways: [
          "100% занять головою вгору — без підвішування за щиколотки та без припливу крові до голови.",
          "Плавні малоамплітудні вправи активують глибокі паравертебральні м'язи-стабілізатори.",
          "Демонстрація роботи з петлею Гліссона для делікатного розвантаження шийного відділу.",
        ],
        chapters: [
          {
            name: "Налаштування м'якого кута нахилу 8°–15°",
            detail: "Регулювання троса кріплення та каретки для комфортного початку занять.",
            timeLabel: "0:00",
            startOffset: 0,
            endOffset: 60,
          },
          {
            name: "Осьове розвантаження та глибокі паравертебральні вправи",
            detail: "Малоамплітудні рухи для поперекового та грудного відділів хребта.",
            timeLabel: "1:00",
            startOffset: 60,
            endOffset: 165,
          },
          {
            name: "Шийне розвантаження з петлею Гліссона",
            detail: "Безпечне витягнення шийного відділу головою вгору та плавний вихід із дошки.",
            timeLabel: "2:45",
            startOffset: 165,
            endOffset: 255,
          },
        ],
      },
      ru: {
        metaTitle: "Видео: Официальная демонстрация методики Евминова (4:15)",
        metaDescription:
          "Смотрите официальную демонстрацию методики Евминова (4:15): мягкий угол 8°–15° головой вверх, микродвижения для спины и петля Глиссона.",
        title: "Официальная демонстрация методики Евминова для разгрузки позвоночника",
        badge: "01 • Официальное демо",
        description:
          "Официальное видео упражнений головой вверх под мягким углом 8°–35° от Evminov Spine Systems.",
        summary:
          "Посмотрите, как мягкое положение головой вверх под углом (8°–20°) снимает осевую нагрузку с дисков без переворачивания вниз головой и укрепляет глубокие мышцы-стабилизаторы.",
        keyTakeaways: [
          "100% занятий головой вверх — без подвешивания за лодыжки и прилива крови к голове.",
          "Плавные малоамплитудные микродвижения включают глубокие паравертебральные мышцы.",
          "Показ безопасной работы с петлёй Глиссона для разгрузки шейного отдела.",
        ],
        chapters: [
          {
            name: "Настройка мягкого угла наклона 8°–15°",
            detail: "Регулировка троса и каретки для мягкого и спокойного начала тренировки.",
            timeLabel: "0:00",
            startOffset: 0,
            endOffset: 60,
          },
          {
            name: "Осевая разгрузка и глубокие паравертебральные упражнения",
            detail: "Медленные малоамплитудные движения для поясничного и грудного отделов.",
            timeLabel: "1:00",
            startOffset: 60,
            endOffset: 165,
          },
          {
            name: "Шейное вытяжение с петлёй Глиссона",
            detail: "Щадящая разгрузка шеи головой вверх и аккуратное завершение занятия.",
            timeLabel: "2:45",
            startOffset: 165,
            endOffset: 255,
          },
        ],
      },
    },
  },
  {
    slug: "wall-mounting-setup-guide",
    configKey: "wallMounting",
    id: SITE_CONFIG.videos.wallMounting.id,
    duration: SITE_CONFIG.videos.wallMounting.duration,
    durationSeconds: SITE_CONFIG.videos.wallMounting.durationSeconds,
    durationLabel: "3:40",
    uploadDate: SITE_CONFIG.videos.wallMounting.uploadDate,
    thumbnail: SITE_CONFIG.videos.wallMounting.thumbnail,
    localized: {
      en: {
        metaTitle: "Watch: Evminov Board 16\" Stud Wall Mounting & Setup Guide (3:40)",
        metaDescription:
          "Watch the official 3:40 home setup guide: assembling folding Evminov sections, anchoring into a 16-inch US wood stud, and freestanding stand setup.",
        title: SITE_CONFIG.videos.wallMounting.title,
        badge: "02 • Home Setup & Mounting",
        description: `${SITE_CONFIG.videos.wallMounting.title} — Official 16-inch stud wall & drill-free mounting guide by Evminov Spine Systems.`,
        summary:
          "Step-by-step home installation walkthrough covering folding board assembly, locating a 16-inch load-bearing wall stud or masonry anchor point, attaching the braided cable, and vertical storage.",
        keyTakeaways: [
          "Assembles in minutes from compact 2-piece or 3-piece folding panels with steel alignment pins.",
          "Mounts securely to a single 16-inch wood stud, concrete/brick wall, or drill-free 4-piece ladder stand.",
          "Folds or hooks vertically flat against the wall to save floor space in apartments and home offices.",
        ],
        chapters: [
          {
            name: "Locating a 16-inch load-bearing wall stud",
            detail: "Checking wall height clearance and choosing stud, masonry, or ladder-stand mounting.",
            timeLabel: "0:00",
            startOffset: 0,
            endOffset: 55,
          },
          {
            name: "Anchoring the steel wall bracket & braided support cable",
            detail: "Connecting the steel hinge plate, braided cable, and folding board sections.",
            timeLabel: "0:55",
            startOffset: 55,
            endOffset: 145,
          },
          {
            name: "Locking carriage height & setting safe starting angle",
            detail: "Testing the carriage lock pin and setting your starting 8°–15° incline.",
            timeLabel: "2:25",
            startOffset: 145,
            endOffset: 220,
          },
        ],
      },
      es: {
        metaTitle: "Ver Video: Guía de Montaje en Pared e Instalación Evminov (3:40)",
        metaDescription:
          "Vea la guía oficial de 3:40 para instalar su Tabla Evminov en casa: armado de secciones plegables, fijación en viga de 16 pulgadas o soporte.",
        title: "Guía de Instalación en Pared (Montantes de 16 Pulgadas) y Soporte",
        badge: "02 • Instalación en Casa",
        description:
          "Guía oficial de montaje seguro en pared y acoplamiento de secciones desmontables Evminov.",
        summary:
          "Instrucciones paso a paso para unir las secciones plegables, localizar una viga estructural o pared sólida, fijar el soporte metálico con cable trenzado y guardar la tabla verticalmente.",
        keyTakeaways: [
          "Ensamble rápido en pocos minutos para modelos plegables de 2 o 3 piezas.",
          "Compatible con vigas de madera de 16 pulgadas, ladrillo/hormigón o soporte portátil sin taladro.",
          "Se pliega o cuelga en vertical ocupando un espacio mínimo en departamentos.",
        ],
        chapters: [
          {
            name: "Ubicación del montante estructural de 16 pulgadas",
            detail: "Medición de altura libre y elección entre pared sólida, viga o soporte independiente.",
            timeLabel: "0:00",
            startOffset: 0,
            endOffset: 55,
          },
          {
            name: "Fijación del soporte de acero y cable trenzado",
            detail: "Anclaje de la placa de acero, unión de secciones y ajuste del cable de soporte.",
            timeLabel: "0:55",
            startOffset: 55,
            endOffset: 145,
          },
          {
            name: "Bloqueo de altura y ángulo inicial seguro",
            detail: "Verificación del pasador del carro y ajuste del ángulo inicial de 8°–15°.",
            timeLabel: "2:25",
            startOffset: 145,
            endOffset: 220,
          },
        ],
      },
      fr: {
        metaTitle: "Vidéo : Guide de Fixation Murale & Montage Evminov (3:40)",
        metaDescription:
          "Regardez le guide officiel d'installation (3:40) : assemblage des sections pliables Evminov, ancrage sur montant 16 pouces ou support autonome.",
        title: "Guide d'Installation Murale (Montants 16 Pouces) & Support Autonome",
        badge: "02 • Installation à Domicile",
        description:
          "Guide officiel de fixation murale et d'assemblage des sections démontables Evminov.",
        summary:
          "Pas à pas complet pour assembler les sections démontables, repérer un montant mural porteur ou un mur porteur, fixer le câble tressé et ranger la planche à la verticale.",
        keyTakeaways: [
          "Assemblage en quelques minutes des modèles démontables à 2 ou 3 sections.",
          "Installation sur montant bois 16 pouces, béton/brique ou support échelle sans perçage.",
          "Rangement vertical compact contre le mur entre les séances quotidiennes.",
        ],
        chapters: [
          {
            name: "Repérage d'un montant mural porteur de 16 pouces",
            detail: "Vérification de la hauteur sous plafond et choix du point d'ancrage sécurisé.",
            timeLabel: "0:00",
            startOffset: 0,
            endOffset: 55,
          },
          {
            name: "Ancrage du support acier et câble tressé",
            detail: "Fixation du crochet mural, liaison des panneaux et réglage du câble d'inclinaison.",
            timeLabel: "0:55",
            startOffset: 55,
            endOffset: 145,
          },
          {
            name: "Verrouillage du chariot et angle de départ",
            detail: "Contrôle de la goupille de blocage du chariot et réglage à 8°–15°.",
            timeLabel: "2:25",
            startOffset: 145,
            endOffset: 220,
          },
        ],
      },
      de: {
        metaTitle: "Video: Evminov Wandmontage & Aufbau-Anleitung (3:40)",
        metaDescription:
          "Offizielle 3:40 Montageanleitung für das Evminov-Board: Zusammenbau der klappbaren Segmente, 16-Zoll-Wandbalken-Befestigung und Ständeraufbau.",
        title: "Wandmontage-Anleitung (16-Zoll-Balken) & Freistehender Aufbau",
        badge: "02 • Montage zu Hause",
        description:
          "Offizielle Montageanleitung für sichere Wandhalterung und zerlegbare Evminov-Boards.",
        summary:
          "Schritt-für-Schritt-Anleitung für die Montage der zerlegbaren Holzsegmente, die Suche eines tragenden Wandbalkens oder den Aufbau am freistehenden Leiterständer.",
        keyTakeaways: [
          "Schneller Zusammenbau der 2- oder 3-teiligen Klappmodelle mit präzisen Stahlstiften.",
          "Sichere Montage am Holzbalken, Massivmauerwerk oder bohrfrei am 4-teiligen Ständer.",
          "Platzsparende vertikale Aufbewahrung flach an der Wand nach dem Training.",
        ],
        chapters: [
          {
            name: "Auffinden eines tragenden Wandbalkens",
            detail: "Prüfung der Raumhöhe und Wahl zwischen Wandhalterung oder freistehendem Ständer.",
            timeLabel: "0:00",
            startOffset: 0,
            endOffset: 55,
          },
          {
            name: "Befestigung der Stahlhalterung & des Halteseils",
            detail: "Montage des Wandhakens, Verbinden der Board-Segmente und Einhängen des Seils.",
            timeLabel: "0:55",
            startOffset: 55,
            endOffset: 145,
          },
          {
            name: "Höhenarretierung des Schlittens & Winkelcheck",
            detail: "Sicherungstest des Schlittens und Einstellung des sanften Startwinkels (8°–15°).",
            timeLabel: "2:25",
            startOffset: 145,
            endOffset: 220,
          },
        ],
      },
      pl: {
        metaTitle: "Wideo: Instrukcja Montażu Ściennego i na Stojaku Evminov (3:40)",
        metaDescription:
          "Obejrzyj oficjalną instrukcję montażu (3:40): składanie segmentów Ławki Jewminowa, mocowanie do ściany nośnej lub bez wiercenia na stojaku.",
        title: "Instrukcja Montażu Ściennego i na Stojaku Drabinkowym",
        badge: "02 • Montaż w Domu",
        description:
          "Oficjalny poradnik bezpiecznego montażu na ścianie i składania segmentów Ławki Jewminowa.",
        summary:
          "Praktyczny poradnik krok po kroku: łączenie składanych segmentów, montaż stalowego uchwytu do ściany lub bezinwazyjnego stojaka drabinkowego oraz pionowe przechowywanie.",
        keyTakeaways: [
          "Błyskawiczny montaż 2- lub 3-częściowej konstrukcji na stalowych trzpieniach.",
          "Mocowanie do ściany nośnej, belki drewnianej lub bez wiercenia na stojaku 4-częściowym.",
          "Kompaktowe przechowywanie w pionie przy ścianie po zakończonych ćwiczeniach.",
        ],
        chapters: [
          {
            name: "Lokalizacja ściany nośnej lub złożenie stojaka",
            detail: "Dobór wysokości montażu i sprawdzenie nośności ściany lub ustawienia stojaka.",
            timeLabel: "0:00",
            startOffset: 0,
            endOffset: 55,
          },
          {
            name: "Mocowanie stalowego uchwytu ściennego i linki",
            detail: "Zakotwiczenie uchwytu, połączenie paneli ławki oraz podpięcie linki nośnej.",
            timeLabel: "0:55",
            startOffset: 55,
            endOffset: 145,
          },
          {
            name: "Blokada wysokości wózka i bezpieczny kąt startowy",
            detail: "Kontrola blokady wózka oraz ustawienie łagodnego kąta początkowego 8°–15°.",
            timeLabel: "2:25",
            startOffset: 145,
            endOffset: 220,
          },
        ],
      },
      nl: {
        metaTitle: "Video: Evminov Wandmontage & Vrijstaande Standaard Gids (3:40)",
        metaDescription:
          "Bekijk de officiële 3:40 montagegids: opvouwbare Evminov-panelen monteren, verankeren aan draagmuur of balk en opzetten op een standaard.",
        title: "Wandmontage- en Vrijstaande Standaard Gids",
        badge: "02 • Thuismontage",
        description:
          "Officiële handleiding voor veilige wandmontage en het opbouwen van opvouwbare Evminov-boards.",
        summary:
          "Stap-voor-stap uitleg voor het monteren van de opvouwbare panelen, het vinden van een draagbalk of muuranker en het ruimtebesparend verticaal opbergen.",
        keyTakeaways: [
          "Binnen enkele minuten op te bouwen uit 2- of 3-delige opvouwbare secties.",
          "Te monteren aan houten balk, stenen muur of zonder boren op de vrijstaande standaard.",
          "Compact en verticaal tegen de muur op te bergen na elke sessie.",
        ],
        chapters: [
          {
            name: "Zoeken van een draagbalk of opzetten van de standaard",
            detail: "Bepalen van de juiste montagehoogte en controleren van de muurconstructie.",
            timeLabel: "0:00",
            startOffset: 0,
            endOffset: 55,
          },
          {
            name: "Bevestigen van de stalen muurbeugel en kabel",
            detail: "Plaatsen van de wandbeugel, koppelen van de plankdelen en vastzetten van de kabel.",
            timeLabel: "0:55",
            startOffset: 55,
            endOffset: 145,
          },
          {
            name: "Vergrendelen van sledehoogte en veilige starthoek",
            detail: "Controleren van de sledevergrendeling en instellen van de milde 8°–15° hoek.",
            timeLabel: "2:25",
            startOffset: 145,
            endOffset: 220,
          },
        ],
      },
      uk: {
        metaTitle: "Відео: Інструкція монтажу Профілактора Євмінова на стіну та стійку (3:40)",
        metaDescription:
          "Дивіться офіційну інструкцію монтажу (3:40): збирання розбірних секцій, кріплення на несучу стійку або стіну, встановлення на стійку-драбину.",
        title: "Інструкція монтажу на стіну та встановлення на стійку-драбину",
        badge: "02 • Монтаж вдома",
        description:
          "Офіційне керівництво зі встановлення розбірного Профілактора Євмінова вдома.",
        summary:
          "Покрокова відео-інструкція зі складання 2- або 3-секційної дошки, кріплення сталевого кронштейна до стіни чи підлоги без свердління на стійку-драбину та вертикального зберігання.",
        keyTakeaways: [
          "Швидке збирання 2-секційної або 3-секційної конструкції зі сталевими штифтами.",
          "Кріплення до цегляної/бетонної стіни, дерев'яного бруса 16\" або на стійку без свердління.",
          "Зручне вертикальне зберігання вздовж стіни після завершення занять.",
        ],
        chapters: [
          {
            name: "Пошук несучої стійки або збірка стійки-драбини",
            detail: "Вибір оптимальної висоти кріплення та підготовка точки фіксації.",
            timeLabel: "0:00",
            startOffset: 0,
            endOffset: 55,
          },
          {
            name: "Фіксація кронштейна та троса кріплення",
            detail: "Встановлення настінного кронштейна, з'єднання секцій та закріплення троса.",
            timeLabel: "0:55",
            startOffset: 55,
            endOffset: 145,
          },
          {
            name: "Регулювання висоти каретки та безпечний старт",
            detail: "Перевірка фіксатора рухомої каретки та вибір початкового кута 8°–15°.",
            timeLabel: "2:25",
            startOffset: 145,
            endOffset: 220,
          },
        ],
      },
      ru: {
        metaTitle: "Видео: Инструкция по креплению Профилактора Евминова к стене и стойке (3:40)",
        metaDescription:
          "Смотрите официальную инструкцию монтажа (3:40): сборка разборных секций, крепление к стене или брусу, установка на стойку-лесенку без сверления.",
        title: "Инструкция по креплению к стене и установке на стойку-лесенку",
        badge: "02 • Монтаж дома",
        description:
          "Официальное руководство по безопасной установке разборного Профилактора Евминова дома.",
        summary:
          "Пошаговая видео-инструкция по сборке 2- или 3-секционного Профилактора, креплению стального кронштейна к стене, установке на стойку-лесенку без сверления и вертикальному хранению.",
        keyTakeaways: [
          "Быстрая сборка разборной доски из 2 или 3 секций со стальными направляющими.",
          "Крепление к бетону, кирпичу, деревянной стойке 16\" или установка на напольную стойку-лесенку.",
          "Компактное вертикальное хранение вдоль стены в квартире или домашнем кабинете.",
        ],
        chapters: [
          {
            name: "Поиск несущей стойки или сборка стойки-лесенки",
            detail: "Выбор высоты крепления и проверка надёжности основания стены или стойки.",
            timeLabel: "0:00",
            startOffset: 0,
            endOffset: 55,
          },
          {
            name: "Крепление стального кронштейна и троса",
            detail: "Монтаж настенного кронштейна, стыковка панелей и фиксация несущего троса.",
            timeLabel: "0:55",
            startOffset: 55,
            endOffset: 145,
          },
          {
            name: "Фиксация каретки и выбор стартового угла",
            detail: "Проверка стопорного штифта каретки и установка начального угла 8°–15°.",
            timeLabel: "2:25",
            startOffset: 145,
            endOffset: 220,
          },
        ],
      },
    },
  },
];

export function getAllVideoSlugs(): VideoSlug[] {
  return OFFICIAL_VIDEOS.map((v) => v.slug);
}

export function getVideoBySlug(slug: string): VideoWatchItem | undefined {
  return OFFICIAL_VIDEOS.find((v) => v.slug === slug);
}

export function getLocalizedVideo(slug: VideoSlug, lang: Locale = "en") {
  const item = getVideoBySlug(slug) ?? OFFICIAL_VIDEOS[0];
  return {
    ...item,
    ...item.localized[lang],
  };
}

export function getVideoWatchUi(lang: Locale = "en"): VideoWatchUiCopy {
  return VIDEO_WATCH_UI[lang];
}

