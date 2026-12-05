"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Camera, ExternalLink, Maximize2, X } from "lucide-react";
import { Locale } from "@/i18n/types";
import { OptimizedImage } from "@/components/ui/OptimizedImage";

interface WorkshopPhotoItem {
  id: string;
  src: string;
  title: Record<Locale, string>;
  caption: Record<Locale, string>;
  tag: Record<Locale, string>;
}

const WORKSHOP_PHOTOS: WorkshopPhotoItem[] = [
  {
    id: "dark-light-emblem",
    src: "/images/authentic/workshop-dark-light-couplers.jpg",
    tag: {
      en: "Original Emblem & Woodcraft",
      es: "Emblema Original",
      fr: "Emblème Officiel",
      de: "Original-Emblem & Holz",
      pl: "Oryginalny Znak i Drewno",
      nl: "Origineel Embleem & Hout",
      uk: "Оригінальна Емблема",
      ru: "Оригинальная Эмблема",
    },
    title: {
      en: "Light Natural Pine & Dark Walnut Finishes Side by Side",
      es: "Acabados Pino Claro y Nogal Oscuro en el Centro",
      fr: "Finitions Pin Clair et Noyer Foncé en Atelier",
      de: "Kiefer Hell & Nussbaum Dunkel im Originalzentrum",
      pl: "Jasna Sosna Naturalna i Ciemny Orzech obok Siebie",
      nl: "Licht Natuurlijk Grenen & Donker Walnoot Naast Elkaar",
      uk: "Світла сосна та темний горіх із фірмовою емблемою",
      ru: "Светлая сосна и тёмный орех с фирменной эмблемой",
    },
    caption: {
      en: "Authentic Kyiv-crafted pine rails carrying the circular Evminov emblem and precision sliding carriage finish.",
      es: "Tablas originales fabricadas en Kiev con emblema oficial de Evminov y acabado de barniz protector.",
      fr: "Planches authentiques fabriquées à Kiev avec emblème officiel Evminov et vernis résistant.",
      de: "Originale Kiewer Fertigung mit rundem Ewminow-Siegel und mehrschichtiger Schutzlackierung.",
      pl: "Oryginalne panele sosnowe z Kijowa z okrągłym godłem Jewminowa i wielowarstwowym lakierem ochronnym.",
      nl: "Authentieke grenen balken uit Kyiv met het ronde Evminov-embleem en precieze afwerking.",
      uk: "Справжнє київське полотно з круглим знаком Профілактора Євмінова та захисним лаком.",
      ru: "Оригинальное киевское полотно с круглой эмблемой Профилактора Евминова и защитным лаком.",
    },
  },
  {
    id: "factory-passport-glisson",
    src: "/images/authentic/factory-passport-glisson-kit.jpg",
    tag: {
      en: "Factory Passport + Kit",
      es: "Pasaporte de Fábrica",
      fr: "Passeport Usine",
      de: "Werkspass + Set",
      pl: "Paszport Fabryczny + Zestaw",
      nl: "Fabriekspaspoort + Set",
      uk: "Паспорт і Комплектація",
      ru: "Паспорт и Комплект",
    },
    title: {
      en: "Official Factory Passport, Exercise Guide, Anchor & Glisson Loop",
      es: "Pasaporte de Fábrica, Guía Oficial, Anclaje y Bucle de Glisson",
      fr: "Passeport d'Usine, Manuel, Fixation Murale & Boucle de Glisson",
      de: "Werkspass, Übungshandbuch, Wandanker & Glisson-Schlaufe",
      pl: "Oficjalny Paszport Fabryczny, Instrukcja Ćwiczeń, Kotwa i Pętla Glissona",
      nl: "Officieel Fabriekspaspoort, Oefengids, Muuranker & Glisson-Lus",
      uk: "Заводський паспорт, методичка, настінне кріплення та петля Гліссона",
      ru: "Заводской паспорт, методичка, крепление и петля Глиссона",
    },
    caption: {
      en: "Every genuine shipment includes the printed Product Passport, illustrated exercise booklet, hardware, and cervical Glisson loop.",
      es: "Cada pedido original incluye el Pasaporte impreso de fábrica, manual ilustrado, anclaje y bucle cervical.",
      fr: "Chaque colis officiel inclut le passeport numéroté, le livret d'exercices, la visserie et le collier cervical Glisson.",
      de: "Jede Originallieferung enthält Werkspass, illustriertes Übungsheft, Montageset und Glisson-Schlaufe.",
      pl: "Każda oryginalna przesyłka zawiera drukowany Paszport Produktu, ilustrowaną książeczkę ćwiczeń, elementy montażowe i pętlę szyjną Glissona.",
      nl: "Elke originele levering bevat het gedrukte Productpaspoort, geïllustreerd oefenboekje, bevestigingsmateriaal en Glisson-neklus.",
      uk: "Кожен комплект містить друкований паспорт виробу, ілюстрований посібник, анкер та петлю Гліссона.",
      ru: "Каждый комплект включает печатный паспорт изделия, иллюстрированное пособие, крепёж и петлю Глиссона.",
    },
  },
  {
    id: "home-3piece-stand",
    src: "/images/authentic/home-3piece-ladder-stand.jpg",
    tag: {
      en: "Home Installation",
      es: "Instalación en Casa",
      fr: "Installation Domicile",
      de: "Heimaufbau",
      pl: "Montaż w Domu",
      nl: "Thuisinstallatie",
      uk: "Встановлення Вдома",
      ru: "Установка Дома",
    },
    title: {
      en: "3-Piece Folding Board Mounted on the 4-Piece Ladder Stand",
      es: "Tabla Plegable de 3 Piezas sobre Soporte Escalera de 4 Partes",
      fr: "Planche 3 Sections sur Support Échelle Autoportant 4 Pièces",
      de: "3-teiliges Board am 4-teiligen Freistehenden Leitergestell",
      pl: "Składana Ławka 3-Częściowa na 4-Częściowym Stojaku Drabinkowym",
      nl: "3-Delig Opvouwbaar Board op 4-Delige Vrijstaande Ladderstandaard",
      uk: "Розбірний Профілактор із 3-х частин на стійці-драбинці (без свердління)",
      ru: "Разборный Профилактор из 3-х частей на стойке-лесенке",
    },
    caption: {
      en: "Real apartment setup using the free-standing steel ladder stand — no wall drilling required for renters or condos.",
      es: "Montaje real en vivienda con el soporte independiente de acero — ideal para apartamentos sin perforar paredes.",
      fr: "Installation réelle en appartement sur support acier autoportant sans aucun perçage mural.",
      de: "Echter Wohnungsaufbau mit freistehendem Stahlgestell — ideal für Mietwohnungen ohne Wandbohren.",
      pl: "Prawdziwy montaż w mieszkaniu na wolnostojącym stalowym stojaku — bez wiercenia w ścianach.",
      nl: "Echte opstelling in een appartement met de vrijstaande stalen ladderstandaard — boren is niet nodig.",
      uk: "Реальне встановлення у квартирі на розбірну сталеву стійку — зручно без свердління стін.",
      ru: "Реальная установка в квартире на разборную стойку-лесенку без сверления стен.",
    },
  },
  {
    id: "packed-3piece-couplers",
    src: "/images/authentic/packed-3piece-2bag-case.jpg",
    tag: {
      en: "Steel Joiners <=120 cm",
      es: "Uniones Acero <=120 cm",
      fr: "Jonctions Acier <=120 cm",
      de: "Stahlverbinder <=120 cm",
      pl: "Łączniki Stalowe <=120 cm",
      nl: "Stalen Koppelingen <=120 cm",
      uk: "Сталеві Зʼєднання",
      ru: "Стальные Соединители",
    },
    title: {
      en: "Disassembled 3-Piece Panels & Carriage Packed in 2-Bag Travel Kit",
      es: "Paneles Desmontables de 3 Piezas y Carro dentro del Set de 2 Bolsas",
      fr: "Panneaux 3 Pièces et Chariot Rangés dans le Set 2 Sacs",
      de: "Zerlegte 3-teilige Elemente mit Schlitten im 2-Taschen-Reiseset",
      pl: "Rozłożone 3-Częściowe Panele i Wózek w Zestawie 2 Pokrowców",
      nl: "Gedemonteerde 3-Delige Panelen & Slede in 2-Tassen Reisset",
      uk: "Складені панелі на 3 частини зі сталевими пластинами у двосумочному чохлі",
      ru: "Разобранные панели из 3 частей со стальными соединителями в 2 сумках",
    },
    caption: {
      en: "Reinforced steel connector plates lock all 3 segments flush into a rigid elastic beam under 120 cm when packed.",
      es: "Placas de acero reforzadas que unen los 3 tramos sin holguras y caben en paquetes menores de 120 cm.",
      fr: "Les plaques d'acier renforcées verrouillent les 3 segments sans jeu tout en restant sous 120 cm.",
      de: "Verstärkte Stahlverbinder fixieren alle 3 Elemente spielfrei — verpackt kompakt unter 120 cm.",
      pl: "Wzmocnione stalowe płyty łączące spinają 3 segmenty bez luzów, a po spakowaniu zestaw ma poniżej 120 cm.",
      nl: "Versterkte stalen verbindingsplaten vergrendelen alle 3 segmenten naadloos tot een pakmaat onder 120 cm.",
      uk: "Посилені сталеві пластини надійно стягують усі 3 секції в єдине пружне полотно, а в сумці довжина до 120 см.",
      ru: "Усиленные стальные пластины жёстко стягивают 3 секции без люфта; в разобранном виде длина до 120 см.",
    },
  },
  {
    id: "hooks-carriage-closeup",
    src: "/images/authentic/ladder-hooks-carriage-closeup.jpg",
    tag: {
      en: "Hooks & Carriage Detail",
      es: "Ganchos y Carro",
      fr: "Crochets & Chariot",
      de: "Haken & Schlitten",
      pl: "Haki i Wózek z Bliska",
      nl: "Haken & Slede Detail",
      uk: "Кріплення і Каретка",
      ru: "Крючки и Каретка",
    },
    title: {
      en: "Close-Up of Wall-Bar Mounting Hooks & Sliding Handle Carriage",
      es: "Detalle de Ganchos de Sujeción y Carro Deslizante con Empuñaduras",
      fr: "Détail des Crochets d'Accroche et du Chariot Mobile Aluminium",
      de: "Detailansicht der Einhängehaken und des Aluminium-Schlittens",
      pl: "Zbliżenie na Haki Montażowe do Drabinki i Przesuwny Wózek z Uchwytami",
      nl: "Close-up van Montagehaken voor Wandrek & Schuifslede met Handgrepen",
      uk: "Крупний план гаків фіксації на перекладину та рухомої алюмінієвої каретки",
      ru: "Крупный план крючков крепления на перекладину и подвижной каретки",
    },
    caption: {
      en: "Precision metal locking carriage and rubberized ladder hooks allow fast height and angle adjustments across generations.",
      es: "Carro metálico con pasador de bloqueo y ganchos recubiertos para cambiar inclinación y altura en segundos.",
      fr: "Chariot métallique à goupille de blocage et crochets gainés pour régler hauteur et angle en quelques secondes.",
      de: "Metallschlitten mit Rastbolzen und geschützte Einhängehaken für schnelles Verstellen.",
      pl: "Metalowy wózek z blokadą i ogumowane haki umożliwiają szybką regulację wysokości i kąta dla całej rodziny.",
      nl: "Precisie metalen vergrendelslede en gecoate ladderhaken voor snelle hoogte- en hoekverstelling.",
      uk: "Алюмінієва каретка з фіксатором і гумовані гаки дозволяють за секунди міняти кут нахилу під зріст.",
      ru: "Алюминиевая каретка с фиксатором и обрезиненные крючки для быстрой регулировки угла под любой рост.",
    },
  },
  {
    id: "protective-bags",
    src: "/images/authentic/protective-2bag-travel-set.jpg",
    tag: {
      en: "Custom Cordura Cases",
      es: "Fundas Protectoras",
      fr: "Housses de Transport",
      de: "Schutztaschen-Set",
      pl: "Pokrowce Ochronne",
      nl: "Beschermhoezen Set",
      uk: "Захисні Чохли",
      ru: "Защитные Чехлы",
    },
    title: {
      en: "Protective Two-Bag Transport Set for 3-Piece Evminov Board",
      es: "Juego Protector de 2 Bolsas de Transporte para Modelo de 3 Piezas",
      fr: "Housse Double de Transport pour Planche Evminov 3 Pièces",
      de: "Zweiteiliges Transporttaschen-Set für das 3-teilige Evminov Board",
      pl: "Zestaw 2 Toreb Ochronnych do Transportu Ławki 3-Częściowej",
      nl: "2-Delige Beschermende Transporttassenset voor 3-Delig Evminov Board",
      uk: "Фірмовий комплект із двох міцних сумок для зберігання й перевезення",
      ru: "Фирменный комплект из двух прочных сумок для хранения и перевозки",
    },
    caption: {
      en: "Heavy-duty woven travel bags protect the wood panels and steel carriage for trunk travel, relocation, or home storage.",
      es: "Bolsas resistentes con correas de ajuste que protegen las secciones de madera y el carro durante el viaje.",
      fr: "Sacs en toile renforcée à sangles de serrage protégeant les panneaux et le chariot en déplacement.",
      de: "Strapazierfähige Tragetaschen schützen Holzelemente und Metallschlitten sicher bei Transport und Lagerung.",
      pl: "Wytrzymałe torby transportowe chronią drewniane panele i wózek podczas podróży, przeprowadzki i przechowywania.",
      nl: "Stevige geweven reistassen beschermen de houten panelen en stalen slede tijdens transport en opslag thuis.",
      uk: "Щільні сумки з фіксуючими стропами захищають деревʼяні панелі та каретку під час перевезення чи зберігання.",
      ru: "Плотные сумки с фиксирующими стропами бережно защищают панели и каретку в дороге и дома.",
    },
  },
];

const GALLERY_UI: Record<
  Locale,
  {
    badge: string;
    heading: string;
    subtitle: string;
    closeBtn: string;
    inspectBtn: string;
  }
> = {
  en: {
    badge: "Real Unedited Craftsmanship & Packaging Photos",
    heading: "Authentic Hardware, Woodcraft & Factory Passport Archive",
    subtitle:
      "Inspect real unretouched photos of our Kyiv pine joinery, aluminum sliding carriage, 2-bag protective travel system, and factory passport documentation before you order.",
    closeBtn: "Close Preview",
    inspectBtn: "Inspect Full Photo",
  },
  es: {
    badge: "Fotos Reales de Fabricación y Embalaje",
    heading: "Galería Auténtica del Equipo, Herrajes y Pasaporte Oficial",
    subtitle:
      "Revisa fotografías reales sin retoques de nuestra madera de los Cárpatos, uniones de acero, soporte escalera y documentación original.",
    closeBtn: "Cerrar Vista",
    inspectBtn: "Ampliar Foto",
  },
  fr: {
    badge: "Photos Réelles d'Atelier & d'Emballage",
    heading: "Galerie Authentique de Fabrication & Passeport d'Origine",
    subtitle:
      "Inspectez des photos réelles non retouchées de nos sections en pin, jonctions acier, housses de transport et passeport d'usine.",
    closeBtn: "Fermer",
    inspectBtn: "Agrandir",
  },
  de: {
    badge: "Echte Werkstatt- & Produktfotos",
    heading: "Authentische Fertigung, Beschläge & Werkspass-Galerie",
    subtitle:
      "Unbearbeitete Originalaufnahmen unserer Kiefernholz-Paneele, Stahlverbinder, Schutztaschen und offiziellen Dokumentation.",
    closeBtn: "Vorschau schließen",
    inspectBtn: "Foto vergrößern",
  },
  pl: {
    badge: "Prawdziwe Zdjęcia z Warsztatu i Pakowania",
    heading: "Autentyczne Zdjęcia Rzemiosła, Okuć i Paszportu Fabrycznego",
    subtitle:
      "Obejrzyj nieretuszowane zdjęcia naszych paneli z karpackiej sosny, stalowych łączników, wózka, toreb transportowych i oficjalnej dokumentacji przed zakupem.",
    closeBtn: "Zamknij podgląd",
    inspectBtn: "Powiększ zdjęcie",
  },
  nl: {
    badge: "Echte Onbewerkte Werkplaats- & Verpakkingsfoto's",
    heading: "Authentiek Vakmanschap, Beslag & Fabriekspaspoort Archief",
    subtitle:
      "Bekijk ongeretoucheerde foto's van ons Karpatische grenenhout, de aluminium schuifslede, het 2-tassensysteem en het fabriekspaspoort voordat u bestelt.",
    closeBtn: "Voorbeeld sluiten",
    inspectBtn: "Volledige foto bekijken",
  },
  uk: {
    badge: "Реальні фото без ретуші з майстерні та відправок",
    heading: "Автентичні фото конструкції, кріплень і заводського паспорта",
    subtitle:
      "Огляньте реальні знімки карпатської сосни, сталевих зʼєднань, каретки, двосумочних чохлів та оригінальної документації перед замовленням.",
    closeBtn: "Закрити перегляд",
    inspectBtn: "Збільшити фото",
  },
  ru: {
    badge: "Реальные фото без ретуши из мастерской и отправок",
    heading: "Подлинные фото конструкции, креплений и заводского паспорта",
    subtitle:
      "Посмотрите живые снимки карпатской сосны, стальных соединителей, каретки, защитных чехлов и оригинальной документации.",
    closeBtn: "Закрыть просмотр",
    inspectBtn: "Увеличить фото",
  },
};

export function AuthenticWorkshopGallery({
  lang,
  compact = false,
}: {
  lang: Locale;
  compact?: boolean;
}) {
  const ui = GALLERY_UI[lang];
  const [selected, setSelected] = useState<WorkshopPhotoItem | null>(null);
  const items = compact ? WORKSHOP_PHOTOS.slice(0, 4) : WORKSHOP_PHOTOS;

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected]);

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:py-12">
      <div className="max-w-3xl">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-teal-800">
          <Camera className="h-3.5 w-3.5" />
          <span>{ui.badge}</span>
        </span>
        <h2 className="mt-2 font-display text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">
          {ui.heading}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">{ui.subtitle}</p>
      </div>

      <div
        className={`mt-6 grid gap-5 sm:grid-cols-2 ${
          compact ? "lg:grid-cols-4" : "lg:grid-cols-3"
        }`}
      >
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSelected(item)}
            className="group flex cursor-pointer flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white text-left shadow-xs transition hover:border-teal-600 hover:shadow-md"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F4F7F9]">
              <OptimizedImage
                src={item.src}
                alt={item.title[lang]}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-contain p-2 transition duration-300 group-hover:scale-[1.03]"
              />
              <span className="absolute left-3 top-3 rounded-full bg-slate-950/85 px-2.5 py-1 text-[10px] font-extrabold text-emerald-300 shadow">
                {item.tag[lang]}
              </span>
              <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-extrabold text-slate-900 shadow">
                <Maximize2 className="h-3 w-3 text-teal-700" />
                <span>{ui.inspectBtn}</span>
              </span>
            </div>
            <div className="flex flex-1 flex-col p-4">
              <h3 className="font-display text-sm font-black text-slate-950">
                {item.title[lang]}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                {item.caption[lang]}
              </p>
            </div>
          </button>
        ))}
      </div>

      {selected &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={selected.title[lang]}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-sm"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[calc(100dvh-2rem)] w-full max-w-4xl overflow-y-auto rounded-3xl bg-white shadow-2xl"
            >
              <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-5 py-3.5">
                <div>
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-teal-700">
                    {selected.tag[lang]}
                  </p>
                  <p className="font-display text-base font-black text-slate-950">
                    {selected.title[lang]}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label={ui.closeBtn}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100"
                >
                  <X className="h-4 w-4" />
                  <span>{ui.closeBtn}</span>
                </button>
              </div>
              <div className="relative aspect-[4/3] max-h-[65vh] w-full bg-slate-100">
                <OptimizedImage
                  src={selected.src}
                  alt={selected.title[lang]}
                  fill
                  sizes="90vw"
                  className="object-contain p-2"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-slate-50 px-5 py-3 text-xs text-slate-700">
                <p className="max-w-2xl">{selected.caption[lang]}</p>
                <a
                  href={selected.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-extrabold text-teal-800 hover:underline"
                >
                  <span>RAW Image</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
