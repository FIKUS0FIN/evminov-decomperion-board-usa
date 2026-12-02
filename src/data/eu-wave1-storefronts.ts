import type { EuWave1Locale } from "@/lib/region-config";

export interface EuWave1BoardCard {
  slug:
    | "1-piece-solid-board"
    | "2-piece-full-board"
    | "3-piece-travel-board"
    | "2-piece-folding-board";
  badge: string;
  name: string;
  subtitle: string;
  stdLabel: string;
  stdPriceEur: number;
  wideLabel: string;
  widePriceEur: number;
  ctaLabel: string;
  image: string;
}

export interface EuWave1AccessoryItem {
  id: string;
  name: string;
  priceEur: number;
  note: string;
}

export interface EuWave1StorefrontCopy {
  lang: EuWave1Locale;
  nativeName: string;
  flag: string;
  ogLocale: string;
  hreflangMain: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  topBadge: string;
  nav: {
    models: string;
    compare: string;
    benefits: string;
    faq: string;
    allGuides: string;
    orderCta: string;
  };
  heroTitle: string;
  heroSubtitle: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  trustPills: string[];
  boardsHeading: string;
  boardsSubheading: string;
  boards: EuWave1BoardCard[];
  accessoriesHeading: string;
  accessories: EuWave1AccessoryItem[];
  orderAccessoryLabel: string;
  compareHeading: string;
  compareSubheading: string;
  compareLeftTitle: string;
  compareRightTitle: string;
  compareRows: Array<{ label: string; evminov: string; inversion: string }>;
  conditionsHeading: string;
  conditions: Array<{ title: string; angle: string; desc: string }>;
  faqHeading: string;
  faqs: Array<{ q: string; a: string }>;
  footerTagline: string;
  footerDisclaimer: string;
  footerShippingNote: string;
}

export const EU_WAVE1_STOREFRONTS: Record<EuWave1Locale, EuWave1StorefrontCopy> = {
  it: {
    lang: "it",
    nativeName: "Italiano",
    flag: "🇮🇹",
    ogLocale: "it_IT",
    hreflangMain: "it-IT",
    metaTitle: "Tavola Evminov Italia & Europa (EUR) | Alternativa Panca ad Inversione",
    metaDescription:
      "Tavola di decompressione vertebrale Evminov originale (3 o 2 sezioni, €195–€250 EUR). Alternativa sicura alla panca ad inversione 90° per ernia del disco L4–L5 e sciatica. 0% dazi UE (HS 9506.91), consegna 1–2 settimane.",
    keywords: [
      "tavola evminov",
      "alternativa panca ad inversione",
      "panca decompressione vertebrale",
      "ernia del disco L4 L5 esercizi",
      "sciatica decompressione lombare casa",
      "trazione cervicale glisson",
    ],
    topBadge: "Spedizione Diretta UE 1–2 sett. • €0 Extra • 0% Dazi Doganali (HS 9506.91)",
    nav: {
      models: "Modelli & Prezzi",
      compare: "Vs. Panca Inversione",
      benefits: "Ernia & Sciatica",
      faq: "FAQ",
      allGuides: "Tutte le Guide (EN)",
      orderCta: "Ordina in EUR →",
    },
    heroTitle: "Tavola Evminov per Decompressione Vertebrale a Casa — Senza Appendersi a Testa in Giù",
    heroSubtitle:
      "L'alternativa brevettata dal 1996 alla panca ad inversione: testa sopra il cuore a 8°–35°, pino dei Carpazi risonante, cinghia cervicale Glisson inclusa gratis. Consegna diretta in tutta Italia e UE in 1–2 settimane con 0% di dazi (HS 9506.91).",
    heroPrimaryCta: "Configura & Ordina (€195–€250) →",
    heroSecondaryCta: "Calcola il Tuo Angolo Sicuro",
    trustPills: [
      "Prezzi fissi in EUR (€0 spedizione extra UE)",
      "0% dazi doganali UE (Accordo UE–Ucraina HS 9506.91)",
      "Cinghia cervicale Glisson & kit muro inclusi gratis",
      "Prova a casa 60 giorni + Garanzia 1 anno",
    ],
    boardsHeading: "Modelli Ufficiali Evminov (Prezzi Europei in EUR)",
    boardsSubheading:
      "I modelli pieghevoli (2 e 3 sezioni) viaggiano in colli protetti sotto i 120 cm via corriere (1–2 settimane, €0 extra); il modello fisso 1 sezione (€195–€205) è disponibile in Europa solo tramite corriere privato dedicato.",
    boards: [
      {
        slug: "3-piece-travel-board",
        badge: "Top di Gamma • 3 Sezioni (230–245 cm)",
        name: "Tavola Evminov Pieghevole 3 Sezioni",
        subtitle:
          "Lunghezza clinica completa 230–245 cm smontabile in 3 parti (<120 cm imballate). Legno chiaro (ontano) o scuro (pino noce).",
        stdLabel: "Standard 26 cm (fino a 100 kg)",
        stdPriceEur: 240,
        wideLabel: "Rinforzata 30 cm (fino a 150 kg)",
        widePriceEur: 250,
        ctaLabel: "Scegli Tavola 3 Sezioni →",
        image: "/images/authentic/hero-full-device-traction.jpg",
      },
      {
        slug: "2-piece-full-board",
        badge: "Uso Casa • 2 Sezioni Lunghe (230–245 cm)",
        name: "Tavola Evminov 2 Sezioni (230–245 cm)",
        subtitle:
          "Lunghezza clinica completa in 2 sezioni con un solo giunto centrale: ottima rigidità con imballo più compatto.",
        stdLabel: "Standard 26 cm (fino a 100 kg)",
        stdPriceEur: 225,
        wideLabel: "Rinforzata 30 cm (fino a 150 kg)",
        widePriceEur: 235,
        ctaLabel: "Scegli Tavola 2 Sezioni 230–245 →",
        image: "/images/authentic/hero-full-device-traction.jpg",
      },
      {
        slug: "2-piece-folding-board",
        badge: "Compatta • 2 Sezioni (\"Spine Toothbrush\")",
        name: "Tavola Evminov Compatta 2 Sezioni",
        subtitle:
          "Ideale per appartamenti e armadi: due sezioni rapide da montare per igiene vertebrale quotidiana lombare e cervicale.",
        stdLabel: "Standard 26 cm (fino a 100 kg)",
        stdPriceEur: 240,
        wideLabel: "Rinforzata 30 cm (fino a 150 kg)",
        widePriceEur: 250,
        ctaLabel: "Scegli Tavola Compatta →",
        image: "/images/authentic/evminov-board-profile.jpg",
      },
      {
        slug: "1-piece-solid-board",
        badge: "Monolitica 1 Sezione • Solo Corriere Privato UE",
        name: "Tavola Evminov Monolitica 1 Sezione (230–245 cm)",
        subtitle:
          "Senza giunti: spedizione in Europa solo tramite corriere privato dedicato (possibile imballo piatto smontando carrello e piedi).",
        stdLabel: "Standard 26 cm (fino a 100 kg)",
        stdPriceEur: 195,
        wideLabel: "Rinforzata 30 cm (fino a 150 kg)",
        widePriceEur: 205,
        ctaLabel: "Richiedi 1 Sezione (Corriere Privato) →",
        image: "/images/authentic/evminov-board-profile.jpg",
      },
    ],
    accessoriesHeading: "Accessori Originali di Fabbrica (EUR)",
    accessories: [
      { id: "ladder-stand-4pc", name: "Supporto a Scala 4 Sezioni (max 123 cm)", priceEur: 100, note: "Senza forare il muro — ideale per affitti" },
      { id: "mounting-hooks", name: "Ganci Acciaio per Scala o Spalliera", priceEur: 17, note: "Cambio rapido dell'angolo di inclinazione" },
      { id: "carry-case-2bag-3pc", name: "Set 2 Borse Trasporto (Tavola 3 Sezioni)", priceEur: 50, note: "Protezione su misura per le 3 sezioni" },
      { id: "carry-case-1bag-2pc", name: "Borsa Singola Trasporto (Tavola 2 Sezioni)", priceEur: 50, note: "Con maniglie rinforzate per modello compatto" },
      { id: "wall-panel-standard-2pc", name: "Pannello Salva-Muro 2 Parti (26 cm)", priceEur: 80, note: "Protegge intonaco e pittura dietro la tavola" },
      { id: "wall-panel-wide-2pc", name: "Pannello Salva-Muro 2 Parti (30 cm)", priceEur: 87, note: "Versione larga per tavola rinforzata 30 cm" },
      { id: "wall-panel-standard-1pc", name: "Pannello Salva-Muro Monolitico (26 cm)", priceEur: 75, note: "Versione pezzo unico per parete (26 cm)" },
      { id: "wall-panel-wide-1pc", name: "Pannello Salva-Muro Monolitico (30 cm)", priceEur: 78, note: "Versione pezzo unico larga (30 cm)" },
    ],
    orderAccessoryLabel: "Aggiungi all'Ordine →",
    compareHeading: "Perché Evminov Supera la Panca ad Inversione a 90°",
    compareSubheading:
      "Appendere le caviglie a testa in giù aumenta la pressione oculare e cranica e forza trazione passiva. Il piano inclinato Evminov lavora a testa alta attivando i muscoli paraspinali profondi.",
    compareLeftTitle: "Tavola Inclinata Evminov (8°–35°)",
    compareRightTitle: "Panca ad Inversione Tradizionale (90°)",
    compareRows: [
      {
        label: "Pressione testa & occhi",
        evminov: "Testa sopra il cuore — nessun rossore, zero pressione intraoculare",
        inversion: "Afflusso di sangue alla testa; sconsigliata per pressione alta/glaucoma",
      },
      {
        label: "Caviglie & ginocchia",
        evminov: "Nessun blocco alle caviglie — presa rilassata sul carrello imbottito",
        inversion: "Carico completo su caviglie e legamenti delle ginocchia",
      },
      {
        label: "Azione muscolare",
        evminov: "Decompressione assiale dolce + micro-esercizi di stabilizzazione",
        inversion: "Solo trazione passiva a peso morto senza rinforzo del core",
      },
      {
        label: "Ingombro in casa",
        evminov: "Si ripiega a ~6 cm dalla parete (oppure 2/3 sezioni in armadio)",
        inversion: "Telaio pesante in acciaio fisso (oltre 1,4 m² a terra)",
      },
    ],
    conditionsHeading: "Protocolli Consigliati per Ernia, Sciatica e Cervicale",
    conditions: [
      {
        title: "Ernia del Disco L4–L5 & L5–S1",
        angle: "10°–18° • 8–12 min/giorno",
        desc: "Scarico delicato dei dischi lombari con micro-movimenti di riallineamento senza iperestensione.",
      },
      {
        title: "Sciatica & Dolore Lombare",
        angle: "12°–20° • 10 min/giorno",
        desc: "Decompressione progressiva della radice nervosa e rilassamento dello psoas a testa alta.",
      },
      {
        title: "Cervicale & Postura PC (Glisson Gratis)",
        angle: "8°–12° • 3–5 min/giorno",
        desc: "Trazione cervicale dolce con la Cinghia imbottita Glisson inclusa gratuitamente in ogni ordine.",
      },
    ],
    faqHeading: "Domande Frequenti per Italia, Svizzera e UE",
    faqs: [
      {
        q: "Sono inclusi dazi doganali o spese extra per spedizioni in Italia?",
        a: "No: per l'Italia e tutti i paesi dell'Unione Europea i dazi doganali sono lo 0% grazie all'accordo UE–Ucraina (codice HS 9506.91). Non ci sono costi extra di spedizione rispetto al prezzo in EUR (€195–€250) e l'IVA viene regolata secondo la normativa europea con fattura dettagliata.",
      },
      {
        q: "Quanto tempo impiega la consegna a Milano, Roma o nel resto d'Italia?",
        a: "La spedizione tracciata diretta dal laboratorio impiega 1–2 settimane tramite Nova Post Europe, DHL o DPD in colli protetti sotto i 120 cm.",
      },
      {
        q: "Serve forare il muro se vivo in affitto?",
        a: "Ogni tavola include il kit di fissaggio a muro (ideale per mattoni e cemento armato), ma se preferisci non forare puoi aggiungere il Supporto a Scala Autoportante in 4 sezioni (€100).",
      },
      {
        q: "Quale larghezza scegliere tra Standard 26 cm e Rinforzata 30 cm?",
        a: "Scegli Standard 26 cm fino a 100 kg di peso corporeo; scegli Rinforzata 30 cm oltre i 100 kg (certificata fino a 150 kg) o se preferisci un appoggio spalle più ampio.",
      },
    ],
    footerTagline: "Evminov Spine Systems Europe • Attrezzatura per il benessere vertebrale dal 1996 (Brevetto UE EP 1 038 512 B1)",
    footerDisclaimer: "Dispositivo di condizionamento e benessere generale (HTS 9506.91.0030). Non sostituisce la diagnosi o la terapia medica.",
    footerShippingNote: "Supporto WhatsApp / Telegram +380 98 900 92 93 • Email support@evminov.shop",
  },
  cs: {
    lang: "cs",
    nativeName: "Čeština",
    flag: "🇨🇿",
    ogLocale: "cs_CZ",
    hreflangMain: "cs-CZ",
    metaTitle: "Evminova deska Česko & EU (EUR) | Alternativa k autotrakčnímu lehátku",
    metaDescription:
      "Originální skládací Evminova deska (3dílná a 2dílná, €195–€250 EUR). Bezpečná alternativa k autotrakčnímu lehátku při výhřezu ploténky L4–L5 a ischiasu. 0 % clo v EU, dodání 5–9 dní.",
    keywords: [
      "evminova deska cena",
      "alternativa autotrakční lehátko",
      "dekomprese páteře doma",
      "výhřez ploténky L4 L5 cvičení",
      "ischias uvolnění zad",
      "glissonova smyčka krční páteř",
    ],
    topBadge: "Přímá doprava do ČR & EU za 5–9 prac. dní • €0 poštovné • 0 % clo (HS 9506.91)",
    nav: {
      models: "Modely & Ceny",
      compare: "Vs. Autotrakční lehátko",
      benefits: "Ploténka & Ischias",
      faq: "Dotazy",
      allGuides: "Průvodci (EN)",
      orderCta: "Objednat v EUR →",
    },
    heroTitle: "Evminova deska pro domácí dekompresi páteře — bez visení hlavou dolů",
    heroSubtitle:
      "Patentovaná alternativa k autotrakčnímu lehátku již od roku 1996: šetrný náklon 8°–35° hlavou nahoru, rezonanční karpatské dřevo a Glissonova smyčka zdarma. Doručení do ČR za 5–9 pracovních dní s 0 % clem (HS 9506.91).",
    heroPrimaryCta: "Vybrat & Objednat (€195–€250) →",
    heroSecondaryCta: "Spočítat bezpečný úhel",
    trustPills: [
      "Konečné ceny v EUR (€0 příplatek za dopravu v EU)",
      "0 % clo v EU (Dohoda EU–Ukrajina HS 9506.91)",
      "Glissonova krční smyčka & nástěnná sada zdarma",
      "60 dní na vyzkoušení doma + záruka 1 rok",
    ],
    boardsHeading: "Oficiální modely Evminov (Ceny v EUR pro ČR a EU)",
    boardsSubheading:
      "Skládací modely (2dílný a 3dílný) doručujeme kurýrem do 120 cm po celé ČR a EU (1–2 týdny, €0 příplatek); jednodílnou desku (€195–€205) dodáváme po Evropě pouze soukromým přepravcem.",
    boards: [
      {
        slug: "3-piece-travel-board",
        badge: "Vlajkový model • 3 sekce (230–245 cm)",
        name: "3dílná skládací Evminova deska",
        subtitle:
          "Plná klinická délka 230–245 cm rozdělená do 3 sekcí (<120 cm v balení). Světlá olše nebo tmavý ořech.",
        stdLabel: "Standard 26 cm (do 100 kg)",
        stdPriceEur: 240,
        wideLabel: "Zesílená 30 cm (do 150 kg)",
        widePriceEur: 250,
        ctaLabel: "Konfigurovat 3dílnou →",
        image: "/images/authentic/hero-full-device-traction.jpg",
      },
      {
        slug: "2-piece-full-board",
        badge: "Domácí 230–245 cm • 2 sekce",
        name: "2dílná Evminova deska (230–245 cm)",
        subtitle:
          "Plná délka rozložená na 2 části s jediným středovým spojem: vysoká tuhost i snadnější přeprava.",
        stdLabel: "Standard 26 cm (do 100 kg)",
        stdPriceEur: 225,
        wideLabel: "Zesílená 30 cm (do 150 kg)",
        widePriceEur: 235,
        ctaLabel: "Konfigurovat 2dílnou 230–245 →",
        image: "/images/authentic/hero-full-device-traction.jpg",
      },
      {
        slug: "2-piece-folding-board",
        badge: "Kompaktní • 2 sekce (\"Spine Toothbrush\")",
        name: "2dílná kompaktní Evminova deska",
        subtitle:
          "Skladný bytový model do skříně či pod postel pro každodenní uvolnění bederní a krční páteře.",
        stdLabel: "Standard 26 cm (do 100 kg)",
        stdPriceEur: 240,
        wideLabel: "Zesílená 30 cm (do 150 kg)",
        widePriceEur: 250,
        ctaLabel: "Konfigurovat kompaktní →",
        image: "/images/authentic/evminov-board-profile.jpg",
      },
      {
        slug: "1-piece-solid-board",
        badge: "Jednodílná • Pouze soukromý přepravce EU",
        name: "Jednodílná Evminova deska (230–245 cm)",
        subtitle:
          "Bez spojů: v Evropě dostupná pouze soukromým přepravcem/dodávkou (na přání v plochém balení se sejmutým vozíkem a opěrkami).",
        stdLabel: "Standard 26 cm (do 100 kg)",
        stdPriceEur: 195,
        wideLabel: "Zesílená 30 cm (do 150 kg)",
        widePriceEur: 205,
        ctaLabel: "Objednat 1dílnou (Soukr. dopravce) →",
        image: "/images/authentic/evminov-board-profile.jpg",
      },
    ],
    accessoriesHeading: "Originální příslušenství Evminov (EUR)",
    accessories: [
      { id: "ladder-stand-4pc", name: "4dílný volně stojící stojan (max 123 cm)", priceEur: 100, note: "Bez vrtání do zdi — ideální do pronájmu" },
      { id: "mounting-hooks", name: "Ocelové háky na stojan / žebřiny", priceEur: 17, note: "Rychlá změna úhlu náklonu" },
      { id: "carry-case-2bag-3pc", name: "Sada 2 přepravních tašek (3dílná deska)", priceEur: 50, note: "Odolný obal na všechny 3 sekce" },
      { id: "carry-case-1bag-2pc", name: "Jednotlivá taška (2dílná deska)", priceEur: 50, note: "Zesílená ucha pro kompaktní model" },
      { id: "wall-panel-standard-2pc", name: "2dílný ochranný panel na zeď (26 cm)", priceEur: 80, note: "Chrání malbu i tapetu za deskou" },
      { id: "wall-panel-wide-2pc", name: "2dílný ochranný panel na zeď (30 cm)", priceEur: 87, note: "Široká verze pro zesílenou desku" },
      { id: "wall-panel-standard-1pc", name: "1dílný ochranný panel na zeď (26 cm)", priceEur: 75, note: "Jednodílná verze pro standardní desku" },
      { id: "wall-panel-wide-1pc", name: "1dílný ochranný panel na zeď (30 cm)", priceEur: 78, note: "Jednodílná široká verze (30 cm)" },
    ],
    orderAccessoryLabel: "Přidat k objednávce →",
    compareHeading: "Proč Evminov předčí klasické autotrakční lehátko (90°)",
    compareSubheading:
      "Vis hlavou dolů zvyšuje tlak v očích i hlavě a zatěžuje kotníky. Nakloněná Evminova deska chrání krevní oběh a současně posiluje hluboké stabilizátory zad.",
    compareLeftTitle: "Evminova deska (8°–35° hlavou nahoru)",
    compareRightTitle: "Autotrakční inverzní lehátko (90°)",
    compareRows: [
      {
        label: "Tlak v hlavě a očích",
        evminov: "Hlava zůstává nad srdcem — bezpečné i při citlivějším tlaku",
        inversion: "Nával krve do hlavy; nevhodné při hypertenzi a glaukomu",
      },
      {
        label: "Kotníky a kolena",
        evminov: "Žádné upínání kotníků — pohodlný úchop na polstrovaném vozíku",
        inversion: "Veškerá váha těla visí za kotníkové svorky",
      },
      {
        label: "Stabilizace zad",
        evminov: "Jemné protažení + mikropohyby pro posílení hlubokých svalů",
        inversion: "Pouze pasivní vis bez budování svalového korzetu",
      },
      {
        label: "Úspora místa",
        evminov: "Přiklopí se ke stěně (~6 cm) nebo rozloží do skříně",
        inversion: "Mohutný ocelový rám zabírá přes 1,4 m² podlahy",
      },
    ],
    conditionsHeading: "Cílené úhly pro ploténky, ischias a krční páteř",
    conditions: [
      {
        title: "Výhřez ploténky L4–L5 & L5–S1",
        angle: "10°–18° • 8–12 min denně",
        desc: "Kontrolovaná axiální dekomprese bez prudkého tahu a bez hyperextenze beder.",
      },
      {
        title: "Ischias & bolest beder",
        angle: "12°–20° • 10 min denně",
        desc: "Postupné uvolnění kořenového dráždění a zkráceného bedrokyčelního svalu.",
      },
      {
        title: "Krční páteř & práce u PC (Glisson zdarma)",
        angle: "8°–12° • 3–5 min denně",
        desc: "Šetrné protažení šíje s polstrovanou Glissonovou smyčkou v ceně každé desky.",
      },
    ],
    faqHeading: "Často kladené otázky pro Českou republiku",
    faqs: [
      {
        q: "Platí se při dovozu do Česka clo nebo příplatek za dopravu?",
        a: "Ne — v rámci dohody EU–Ukrajina je na kód HS 9506.91 clo 0 %. Doprava po EU stojí €0 navíc k ceně desky (€195–€250 EUR) a ke každé objednávce přikládáme fakturu v EUR.",
      },
      {
        q: "Jak dlouho trvá doručení do Prahy, Brna nebo Ostravy?",
        a: "Doručení kurýrem Nova Post CZ / DPD / PPL trvá obvykle 5–9 pracovních dní. Sekce jsou baleny do rozměru pod 120 cm.",
      },
      {
        q: "Co když bydlím v panelovém bytě nebo pronájmu?",
        a: "Součástí je sada hmoždinek do betonu i cihel. Pokud nechcete vrtat vůbec, přidejte 4dílný volně stojící stojan (€100 EUR).",
      },
      {
        q: "Kdy zvolit šířku Standard 26 cm a kdy Zesílenou 30 cm?",
        a: "Standard 26 cm je ideální pro osoby do 100 kg. Zesílenou 30 cm doporučujeme nad 100 kg (nosnost až 150 kg) nebo pro širší ramena.",
      },
    ],
    footerTagline: "Evminov Spine Systems Europe • Od roku 1996 (Evropský patent EP 1 038 512 B1)",
    footerDisclaimer: "Vybavení pro všeobecnou tělesnou kondici a péči o záda (HTS 9506.91.0030). Nenahrazuje lékařskou péči.",
    footerShippingNote: "WhatsApp / Telegram +380 98 900 92 93 • Email support@evminov.shop",
  },
  sk: {
    lang: "sk",
    nativeName: "Slovenčina",
    flag: "🇸🇰",
    ogLocale: "sk_SK",
    hreflangMain: "sk-SK",
    metaTitle: "Evminovova doska Slovensko & EÚ (EUR) | Alternatíva k inverznej lavici",
    metaDescription:
      "Originálna skladacia Evminovova doska (3-dielna a 2-dielna, €195–€250 EUR). Šetrná domáca dekompresia chrbtice bez visenia dolu hlavou. 0 % clo v EÚ, dodanie 5–9 dní.",
    keywords: [
      "evminovova doska",
      "alternatíva inverzná lavica",
      "dekompresia chrbtice doma",
      "vysunutá platnička cvičenie",
      "ischias uvoľnenie krížov",
      "glissonova slučka krčná chrbtica",
    ],
    topBadge: "Rýchle doručenie na Slovensko & EÚ za 5–9 prac. dní • €0 poštovné • 0 % clo",
    nav: {
      models: "Modely & Ceny",
      compare: "Vs. Inverzná lavica",
      benefits: "Platnička & Kríže",
      faq: "Otázky",
      allGuides: "Príručky (EN)",
      orderCta: "Objednať v EUR →",
    },
    heroTitle: "Evminovova doska na domácu dekompresiu chrbtice — bez visenia hlavou dolu",
    heroSubtitle:
      "Patentovaná alternatíva k inverznej lavici od roku 1996: kontrolovaný uhol 8°–35° hlavou hore, pružné karpatské drevo a Glissonova slučka zadarmo. Doručenie do Bratislavy, Košíc a celého Slovenska za 5–9 pracovných dní s 0 % clom.",
    heroPrimaryCta: "Vybrať & Objednať (€195–€250) →",
    heroSecondaryCta: "Vypočítať bezpečný uhol",
    trustPills: [
      "Pevné ceny v EUR (€0 príplatok za dopravu v EÚ)",
      "0 % colný poplatok v EÚ (HS 9506.91)",
      "Glissonova slučka na krk & nástenná súprava zadarmo",
      "60-dňová domáca skúška + záruka 1 rok",
    ],
    boardsHeading: "Oficiálne modely Evminov (Ceny v EUR)",
    boardsSubheading:
      "Skladacie modely (2-dielny a 3-dielny) doručujeme kuriérom v balíkoch do 120 cm (1–2 týždne, €0 navyše); jednodielnu dosku (€195–€205) dodávame v Európe iba súkromným prepravcom.",
    boards: [
      {
        slug: "3-piece-travel-board",
        badge: "Vlajkový model • 3 sekcie (230–245 cm)",
        name: "3-dielna skladacia Evminovova doska",
        subtitle:
          "Plná klinická dĺžka 230–245 cm v 3 bezpečných sekciách (<120 cm v balíku). Svetlá jelša alebo tmavý orech.",
        stdLabel: "Štandard 26 cm (do 100 kg)",
        stdPriceEur: 240,
        wideLabel: "Zosilnená 30 cm (do 150 kg)",
        widePriceEur: 250,
        ctaLabel: "Konfigurovať 3-dielnu →",
        image: "/images/authentic/hero-full-device-traction.jpg",
      },
      {
        slug: "2-piece-full-board",
        badge: "Domáca 230–245 cm • 2 sekcie",
        name: "2-dielna Evminovova doska (230–245 cm)",
        subtitle:
          "Plná dĺžka z dvoch dielov s jedným stredovým spojom: vysoká tuhosť a úspornejšia cena.",
        stdLabel: "Štandard 26 cm (do 100 kg)",
        stdPriceEur: 225,
        wideLabel: "Zosilnená 30 cm (do 150 kg)",
        widePriceEur: 235,
        ctaLabel: "Konfigurovať 2-dielnu 230–245 →",
        image: "/images/authentic/hero-full-device-traction.jpg",
      },
      {
        slug: "2-piece-folding-board",
        badge: "Kompaktná • 2 sekcie (\"Spine Toothbrush\")",
        name: "2-dielna kompaktná Evminovova doska",
        subtitle:
          "Skladný model do bytu alebo skrine pre každodennú jemnú dekompresiu bedier a krčnej chrbtice.",
        stdLabel: "Štandard 26 cm (do 100 kg)",
        stdPriceEur: 240,
        wideLabel: "Zosilnená 30 cm (do 150 kg)",
        widePriceEur: 250,
        ctaLabel: "Konfigurovať kompaktnú →",
        image: "/images/authentic/evminov-board-profile.jpg",
      },
      {
        slug: "1-piece-solid-board",
        badge: "Jednodielna • Iba súkromný prepravca EÚ",
        name: "Jednodielna Evminovova doska (230–245 cm)",
        subtitle:
          "Bez spojov: v EÚ dostupná iba súkromným prepravcom (na želanie ploché balenie s oddeleným vozíkom a nožičkami).",
        stdLabel: "Štandard 26 cm (do 100 kg)",
        stdPriceEur: 195,
        wideLabel: "Zosilnená 30 cm (do 150 kg)",
        widePriceEur: 205,
        ctaLabel: "Objednať 1-dielnu (Súkr. prepravca) →",
        image: "/images/authentic/evminov-board-profile.jpg",
      },
    ],
    accessoriesHeading: "Oficiálne príslušenstvo z výroby (EUR)",
    accessories: [
      { id: "ladder-stand-4pc", name: "4-dielny voľne stojaci stojan (max 123 cm)", priceEur: 100, note: "Bez vŕtania do steny — pre byty v prenájme" },
      { id: "mounting-hooks", name: "Oceľové háky na stojan / rebriny", priceEur: 17, note: "Okamžitá zmena uhla náklonu" },
      { id: "carry-case-2bag-3pc", name: "Sada 2 tašiek na prenášanie (3-dielna)", priceEur: 50, note: "Ochranné puzdrá pre všetky 3 časti" },
      { id: "carry-case-1bag-2pc", name: "Jednoduchá taška (2-dielna doska)", priceEur: 50, note: "Zosilnené rúčky pre kompaktný model" },
      { id: "wall-panel-standard-2pc", name: "2-dielny ochranný panel na stenu (26 cm)", priceEur: 80, note: "Chráni omietku a farbu za doskou" },
      { id: "wall-panel-wide-2pc", name: "2-dielny ochranný panel na stenu (30 cm)", priceEur: 87, note: "Široký variant pre zosilnenú dosku" },
      { id: "wall-panel-standard-1pc", name: "1-dielny ochranný panel na stenu (26 cm)", priceEur: 75, note: "Jednodielny variant (26 cm)" },
      { id: "wall-panel-wide-1pc", name: "1-dielny ochranný panel na stenu (30 cm)", priceEur: 78, note: "Jednodielny široký variant (30 cm)" },
    ],
    orderAccessoryLabel: "Pridať k objednávke →",
    compareHeading: "Prečo je Evminov bezpečnejší než inverzná lavica (90°)",
    compareSubheading:
      "Visenie za členky hlavou dolu zvyšuje tlak v hlave a očiach. Naklonená Evminovova doska drží hlavu nad srdcom a aktivuje hlboké svaly chrbta.",
    compareLeftTitle: "Evminovova doska (8°–35° hlavou hore)",
    compareRightTitle: "Inverzná lavica (90° hlavou dolu)",
    compareRows: [
      {
        label: "Tlak v hlave & očiach",
        evminov: "Hlava nad srdcom — žiadne začervenanie ani očný tlak",
        inversion: "Príval krvi do hlavy; nevhodné pri vysokom tlaku a glaukóme",
      },
      {
        label: "Členky & kolená",
        evminov: "Bez zvierania členkov — pohodlný úchop na vozíku",
        inversion: "Celá hmotnosť tela ťahá za členkové svorky",
      },
      {
        label: "Účinok na chrbticu",
        evminov: "Jemná trakcia + mikropohyby na posilnenie hlbokého korzetu",
        inversion: "Iba pasívny vis bez posilňovania svalov",
      },
      {
        label: "Skladnosť doma",
        evminov: "Zloží sa na ~6 cm k stene alebo odloží do skrine",
        inversion: "Ťažká oceľová konštrukcia zaberá vyše 1,4 m² podlahy",
      },
    ],
    conditionsHeading: "Odporúčané uhly pre platničky, kríže a krk",
    conditions: [
      {
        title: "Vysunutá platnička L4–L5 & L5–S1",
        angle: "10°–18° • 8–12 min denne",
        desc: "Postupné odľahčenie platničiek v šetrnom náklone bez rizika hyperextenzie.",
      },
      {
        title: "Ischias & bolesť krížov",
        angle: "12°–20° • 10 min denne",
        desc: "Uvoľnenie nervových koreňov a hlbokého sedacieho napätia v pohodlnej polohe.",
      },
      {
        title: "Krčná chrbtica & práca pri PC",
        angle: "8°–12° • 3–5 min denne",
        desc: "Jemné natiahnutie krku s mäkkou Glissonovou slučkou v cene každej objednávky.",
      },
    ],
    faqHeading: "Časté otázky pre Slovensko",
    faqs: [
      {
        q: "Platí sa na Slovensku clo alebo príplatok za kuriéra?",
        a: "Nie: vďaka dohode EÚ–Ukrajina je colná sadzba pre HS 9506.91 presne 0 %. Doprava v rámci EÚ je bez príplatku (€0 navyše) a súčasťou je detailná faktúra v EUR.",
      },
      {
        q: "Za koľko dní dorazí balík do Bratislavy, Košíc či Žiliny?",
        a: "Sledované doručenie kuriérom Nova Post SK / DPD trvá zvyčajne 5–9 pracovných dní priamo k vašim dverám.",
      },
      {
        q: "Môžem dosku používať v byte bez vŕtania do steny?",
        a: "Áno, stačí pridať voľne stojaci 4-dielny stojan-rebrík (€100 EUR), ktorý nevyžaduje ani jeden otvor do steny.",
      },
      {
        q: "Akú šírku zvoliť: Štandard 26 cm alebo Zosilnenú 30 cm?",
        a: "Štandard 26 cm odporúčame do 100 kg; Zosilnenú 30 cm nad 100 kg (nosnosť až 150 kg) alebo pre širší úchop ramien.",
      },
    ],
    footerTagline: "Evminov Spine Systems Europe • Od roku 1996 (Európsky patent EP 1 038 512 B1)",
    footerDisclaimer: "Wellness a kondičné zariadenie pre chrbticu (HTS 9506.91.0030). Nenahrádza lekárske vyšetrenie.",
    footerShippingNote: "WhatsApp / Telegram +380 98 900 92 93 • Email support@evminov.shop",
  },
  ro: {
    lang: "ro",
    nativeName: "Română",
    flag: "🇷🇴",
    ogLocale: "ro_RO",
    hreflangMain: "ro-RO",
    metaTitle: "Placă Evminov România & UE (EUR) | Alternativă Masă de Inversie",
    metaDescription:
      "Placă decompresie coloană Evminov originală (3 sau 2 secțiuni, €195–€250 EUR). Alternativă sigură la masa de inversie 90° pentru hernie de disc L4–L5 și sciatică. 0% taxe vamale UE, livrare 4–8 zile.",
    keywords: [
      "placa evminov pret",
      "alternativa masa de inversie",
      "placa decompresie coloana",
      "hernie de disc lombara exercitii acasa",
      "sciatica decompresie coloana",
      "tractiune cervicala glisson",
    ],
    topBadge: "Livrare Directă România & UE în 4–8 zile lucr. • €0 extra • 0% taxe vamale UE",
    nav: {
      models: "Modele & Prețuri",
      compare: "Vs. Masă Inversie",
      benefits: "Hernie & Sciatică",
      faq: "Întrebări",
      allGuides: "Ghiduri (EN)",
      orderCta: "Comandă în EUR →",
    },
    heroTitle: "Placă Evminov pentru Decompresie Vertebrală Acasă — Fără Să Stai cu Capul în Jos",
    heroSubtitle:
      "Alternativa patentată din 1996 la masa de inversie: înclinație controlată de 8°–35° cu capul deasupra inimii, lemn rezonant din Carpați și chingă cervicală Glisson inclusă gratuit. Livrare în București, Cluj și toată România în 4–8 zile cu 0% taxe vamale UE (HS 9506.91).",
    heroPrimaryCta: "Configurează & Comandă (€195–€250) →",
    heroSecondaryCta: "Calculează Unghiul Sigur",
    trustPills: [
      "Prețuri fixe în EUR (€0 transport suplimentar în UE)",
      "0% taxe vamale UE (Acord UE–Ucraina HS 9506.91)",
      "Chingă cervicală Glisson & kit perete incluse gratuit",
      "Probă acasă 60 zile + Garanție 1 an",
    ],
    boardsHeading: "Modele Oficiale Evminov (Prețuri Europene în EUR)",
    boardsSubheading:
      "Modelele pliabile (2 și 3 secțiuni) se livrează prin curier în colete sub 120 cm (1–2 săptămâni, €0 extra); placa dintr-o bucată (€195–€205) se livrează în Europa doar cu transportator privat dedicat.",
    boards: [
      {
        slug: "3-piece-travel-board",
        badge: "Model Principal • 3 Secțiuni (230–245 cm)",
        name: "Placă Evminov Pliabilă din 3 Secțiuni",
        subtitle:
          "Lungime clinică completă 230–245 cm în 3 părți demontabile (<120 cm la transport). Lemn deschis (arin) sau închis (nuc).",
        stdLabel: "Standard 26 cm (până la 100 kg)",
        stdPriceEur: 240,
        wideLabel: "Întărită 30 cm (până la 150 kg)",
        widePriceEur: 250,
        ctaLabel: "Alege Modelul 3 Secțiuni →",
        image: "/images/authentic/hero-full-device-traction.jpg",
      },
      {
        slug: "2-piece-full-board",
        badge: "Uz Casnic 230–245 cm • 2 Secțiuni",
        name: "Placă Evminov din 2 Secțiuni (230–245 cm)",
        subtitle:
          "Lungime completă din 2 segmente cu o singură îmbinare centrală: rigiditate excelentă la preț mai avantajos.",
        stdLabel: "Standard 26 cm (până la 100 kg)",
        stdPriceEur: 225,
        wideLabel: "Întărită 30 cm (până la 150 kg)",
        widePriceEur: 235,
        ctaLabel: "Alege 2 Secțiuni 230–245 →",
        image: "/images/authentic/hero-full-device-traction.jpg",
      },
      {
        slug: "2-piece-folding-board",
        badge: "Compactă • 2 Secțiuni (\"Spine Toothbrush\")",
        name: "Placă Evminov Compactă din 2 Secțiuni",
        subtitle:
          "Model agil pentru apartament și depozitare în dulap — igienă vertebrală zilnică pentru zona lombară și cervicală.",
        stdLabel: "Standard 26 cm (până la 100 kg)",
        stdPriceEur: 240,
        wideLabel: "Întărită 30 cm (până la 150 kg)",
        widePriceEur: 250,
        ctaLabel: "Alege Modelul Compact →",
        image: "/images/authentic/evminov-board-profile.jpg",
      },
      {
        slug: "1-piece-solid-board",
        badge: "Monolit 1 Bucată • Doar Transportator Privat UE",
        name: "Placă Evminov Monolit 1 Bucată (230–245 cm)",
        subtitle:
          "Fără îmbinări: disponibilă în Europa exclusiv prin transportator privat dedicat (opțiune flat-pack cu cărucior demontat).",
        stdLabel: "Standard 26 cm (până la 100 kg)",
        stdPriceEur: 195,
        wideLabel: "Întărită 30 cm (până la 150 kg)",
        widePriceEur: 205,
        ctaLabel: "Cere 1 Bucată (Curier Privat) →",
        image: "/images/authentic/evminov-board-profile.jpg",
      },
    ],
    accessoriesHeading: "Accesorii Originale de Fabrică (EUR)",
    accessories: [
      { id: "ladder-stand-4pc", name: "Suport Tip Scară din 4 Părți (max 123 cm)", priceEur: 100, note: "Fără găurirea peretelui — ideal pentru chirie" },
      { id: "mounting-hooks", name: "Cârlige Oțel pentru Suport / Spalier", priceEur: 17, note: "Schimbare rapidă a unghiului" },
      { id: "carry-case-2bag-3pc", name: "Set 2 Genți Transport (Placă 3 Secțiuni)", priceEur: 50, note: "Huse potrivite pentru toate cele 3 părți" },
      { id: "carry-case-1bag-2pc", name: "Geantă Individuală (Placă 2 Secțiuni)", priceEur: 50, note: "Cu mânere întărite pentru model compact" },
      { id: "wall-panel-standard-2pc", name: "Panou Protecție Perete 2 Părți (26 cm)", priceEur: 80, note: "Protejează vopseaua și tapetul" },
      { id: "wall-panel-wide-2pc", name: "Panou Protecție Perete 2 Părți (30 cm)", priceEur: 87, note: "Versiune lată pentru modelul de 30 cm" },
      { id: "wall-panel-standard-1pc", name: "Panou Protecție Perete Monolit (26 cm)", priceEur: 75, note: "Variantă dintr-o bucată (26 cm)" },
      { id: "wall-panel-wide-1pc", name: "Panou Protecție Perete Monolit (30 cm)", priceEur: 78, note: "Variantă lată dintr-o bucată (30 cm)" },
    ],
    orderAccessoryLabel: "Adaugă la Comandă →",
    compareHeading: "De Ce Placa Evminov Este Mai Sigură Decât Masa de Inversie (90°)",
    compareSubheading:
      "Atârnarea cu capul în jos crește presiunea intraoculară și solicită gleznele. Planul înclinat Evminov menține capul sus și întărește musculatura profundă a coloanei.",
    compareLeftTitle: "Placă Înclinată Evminov (8°–35°)",
    compareRightTitle: "Masă de Inversie Clasică (90°)",
    compareRows: [
      {
        label: "Presiune cap & ochi",
        evminov: "Capul rămâne deasupra inimii — zero presiune oculară",
        inversion: "Aflux brusc de sânge spre cap; contraindicată la hipertensiune",
      },
      {
        label: "Glezne & genunchi",
        evminov: "Zero cleme pe glezne — prindere relaxată pe căruciorul moale",
        inversion: "Întreaga greutate trage direct de articulațiile gleznelor",
      },
      {
        label: "Acțiune musculară",
        evminov: "Decompresie blândă + exerciții fine de stabilizare vertebrală",
        inversion: "Doar întindere pasivă fără tonifierea musculaturii profunde",
      },
      {
        label: "Spațiu ocupat",
        evminov: "Se pliază la ~6 cm de perete sau se strânge în dulap",
        inversion: "Cadru metalic greu care ocupă peste 1,4 m² în cameră",
      },
    ],
    conditionsHeading: "Unghiuri Recomandate pentru Hernie, Sciatică și Cervicală",
    conditions: [
      {
        title: "Hernie de Disc L4–L5 & L5–S1",
        angle: "10°–18° • 8–12 min/zi",
        desc: "Descărcare axială blândă a discurilor lombare cu mișcări controlate, fără hiperextensie.",
      },
      {
        title: "Sciatică & Dureri Lombare",
        angle: "12°–20° • 10 min/zi",
        desc: "Eliberarea progresivă a tensiunii nervoase și relaxarea zonei lombare cu capul sus.",
      },
      {
        title: "Zona Cervicală & Birou (Glisson Gratuit)",
        angle: "8°–12° • 3–5 min/zi",
        desc: "Decompresie cervicală fină folosind chinga căptușită Glisson oferită gratuit.",
      },
    ],
    faqHeading: "Întrebări Frecvente pentru România și UE",
    faqs: [
      {
        q: "Există taxe vamale sau costuri suplimentare la livrarea în România?",
        a: "Nu: conform acordului UE–Ucraina, taxele vamale sunt 0% pentru codul HS 9506.91. Livrarea în UE costă €0 suplimentar față de prețul în EUR (€195–€250) și include factură detaliată.",
      },
      {
        q: "În câte zile ajunge comanda la București, Cluj-Napoca sau Iași?",
        a: "Fiind coridor vecin UE, curierii Nova Post RO / Fan Courier / DPD livrează de obicei în 4–8 zile lucrătoare în cutii protejate sub 120 cm.",
      },
      {
        q: "Ce fac dacă stau în chirie și nu pot găuri peretele?",
        a: "Fiecare placă include ancore pentru zidărie și beton, iar dacă dorești montaj fără nicio gaură poți adăuga Suportul Tip Scară din 4 părți (€100 EUR).",
      },
      {
        q: "Să aleg lățimea Standard 26 cm sau Întărită 30 cm?",
        a: "Standard 26 cm este potrivită până la 100 kg; Întărită 30 cm este recomandată peste 100 kg (rezistă până la 150 kg) sau pentru umeri lați.",
      },
    ],
    footerTagline: "Evminov Spine Systems Europe • Metodă brevetată din 1996 (Brevet UE EP 1 038 512 B1)",
    footerDisclaimer: "Echipament de condiționare fizică și wellness vertebral (HTS 9506.91.0030). Nu înlocuiește consultul medical.",
    footerShippingNote: "Asistență WhatsApp / Telegram +380 98 900 92 93 • Email support@evminov.shop",
  },
};
