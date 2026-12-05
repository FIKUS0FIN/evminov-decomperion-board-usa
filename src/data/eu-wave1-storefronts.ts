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
          "Lunghezza clinica completa 230–245 cm smontabile in 3 parti (<120 cm imballate). Pino dei Carpazi chiaro (naturale) o scuro (noce).",
        stdLabel: "Standard 26 cm (fino a 100 kg)",
        stdPriceEur: 240,
        wideLabel: "Rinforzata 30 cm (fino a 150 kg)",
        widePriceEur: 250,
        ctaLabel: "Scegli Tavola 3 Sezioni →",
        image: "/images/authentic/home-3piece-ladder-stand.jpg",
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
        image: "/images/products/board-perspective-view.jpg",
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
        image: "/images/authentic/hero-full-device-traction.jpg",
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
        image: "/images/products/board-studio-incline.jpg",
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
      { id: "wall-panel-solid-standard", name: "Pannello Salva-Muro Monolitico (26 cm)", priceEur: 75, note: "Versione pezzo unico per parete (26 cm)" },
      { id: "wall-panel-solid-wide", name: "Pannello Salva-Muro Monolitico (30 cm)", priceEur: 78, note: "Versione pezzo unico larga (30 cm)" },
      { id: "carry-case-ladder-stand", name: "Borsa Trasporto per Supporto a Scala (4 Sezioni)", priceEur: 45, note: "Sacca imbottita su misura per le 4 parti dello stand" },
      { id: "rubber-tips-legs", name: "Puntali in Gomma Antiscivolo (Coppia 2 pz)", priceEur: 12, note: "Proteggono parquet, gres e laminato senza lasciare segni" },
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
          "Plná klinická délka 230–245 cm rozdělená do 3 sekcí (<120 cm v balení). Karpatská borovice: světlá přírodní nebo tmavý ořech.",
        stdLabel: "Standard 26 cm (do 100 kg)",
        stdPriceEur: 240,
        wideLabel: "Zesílená 30 cm (do 150 kg)",
        widePriceEur: 250,
        ctaLabel: "Konfigurovat 3dílnou →",
        image: "/images/authentic/home-3piece-ladder-stand.jpg",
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
        image: "/images/products/board-perspective-view.jpg",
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
        image: "/images/authentic/hero-full-device-traction.jpg",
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
        image: "/images/products/board-studio-incline.jpg",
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
      { id: "wall-panel-solid-standard", name: "1dílný ochranný panel na zeď (26 cm)", priceEur: 75, note: "Jednodílná verze pro standardní desku" },
      { id: "wall-panel-solid-wide", name: "1dílný ochranný panel na zeď (30 cm)", priceEur: 78, note: "Jednodílná široká verze (30 cm)" },
      { id: "carry-case-ladder-stand", name: "Přepravní brašna na žebříkový stojan (4 díly)", priceEur: 45, note: "Ochranná taška na všechny 4 díly stojanu" },
      { id: "rubber-tips-legs", name: "Protiskluzové gumové koncovky nohou (2 ks)", priceEur: 12, note: "Chrání parkety i dlažbu před poškrábáním" },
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
          "Plná klinická dĺžka 230–245 cm v 3 bezpečných sekciách (<120 cm v balíku). Karpatská borovica: svetlá prírodná alebo tmavý orech.",
        stdLabel: "Štandard 26 cm (do 100 kg)",
        stdPriceEur: 240,
        wideLabel: "Zosilnená 30 cm (do 150 kg)",
        widePriceEur: 250,
        ctaLabel: "Konfigurovať 3-dielnu →",
        image: "/images/authentic/home-3piece-ladder-stand.jpg",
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
        image: "/images/products/board-perspective-view.jpg",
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
        image: "/images/authentic/hero-full-device-traction.jpg",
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
        image: "/images/products/board-studio-incline.jpg",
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
      { id: "wall-panel-solid-standard", name: "1-dielny ochranný panel na stenu (26 cm)", priceEur: 75, note: "Jednodielny variant (26 cm)" },
      { id: "wall-panel-solid-wide", name: "1-dielny ochranný panel na stenu (30 cm)", priceEur: 78, note: "Jednodielny široký variant (30 cm)" },
      { id: "carry-case-ladder-stand", name: "Prepravná taška pre rebríkový stojan (4 diely)", priceEur: 45, note: "Odolný obal pre všetky 4 diely stojana" },
      { id: "rubber-tips-legs", name: "Protišmykové gumené koncovky na nohy (2 ks)", priceEur: 12, note: "Chránia parkety a dlažbu pred škrabancami" },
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
          "Lungime clinică completă 230–245 cm în 3 părți demontabile (<120 cm la transport). Pin din Carpați: deschis natural sau nuc închis.",
        stdLabel: "Standard 26 cm (până la 100 kg)",
        stdPriceEur: 240,
        wideLabel: "Întărită 30 cm (până la 150 kg)",
        widePriceEur: 250,
        ctaLabel: "Alege Modelul 3 Secțiuni →",
        image: "/images/authentic/home-3piece-ladder-stand.jpg",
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
        image: "/images/products/board-perspective-view.jpg",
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
        image: "/images/authentic/hero-full-device-traction.jpg",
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
        image: "/images/products/board-studio-incline.jpg",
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
      { id: "wall-panel-solid-standard", name: "Panou Protecție Perete Monolit (26 cm)", priceEur: 75, note: "Variantă dintr-o bucată (26 cm)" },
      { id: "wall-panel-solid-wide", name: "Panou Protecție Perete Monolit (30 cm)", priceEur: 78, note: "Variantă lată dintr-o bucată (30 cm)" },
      { id: "carry-case-ladder-stand", name: "Husă Transport pentru Suport Scară (4 Piese)", priceEur: 45, note: "Geantă rezistentă pentru toate cele 4 segmente" },
      { id: "rubber-tips-legs", name: "Capace Cauciuc Antiderapante Picioare (Set 2 buc.)", priceEur: 12, note: "Protejează parchetul și gresia fără urme" },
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
  pt: {
    lang: "pt",
    nativeName: "Português",
    flag: "🇵🇹",
    ogLocale: "pt_PT",
    hreflangMain: "pt-PT",
    metaTitle: "Prancha Evminov Portugal & UE (EUR) | Alternativa Tábua de Inversão",
    metaDescription:
      "Prancha de descompressão vertebral Evminov original (3 ou 2 peças, €195–€250 EUR). Alternativa segura à tábua de inversão 90° para hérnia discal L4–L5 e ciática. 0% direitos UE (HS 9506.91).",
    keywords: [
      "prancha evminov",
      "alternativa tabua de inversao",
      "descompressao coluna em casa",
      "hernia discal exercicios casa",
      "ciatica alivio coluna",
      "tracao cervical glisson",
    ],
    topBadge: "Envio Direto Portugal & UE (1–2 sem.) • €0 Extra • 0% Direitos Aduaneiros UE (HS 9506.91)",
    nav: {
      models: "Modelos & Preços",
      compare: "Vs. Tábua Inversão",
      benefits: "Hérnia & Ciática",
      faq: "Perguntas",
      allGuides: "Guias (EN)",
      orderCta: "Encomendar em EUR →",
    },
    heroTitle: "Descompressão da Coluna em Casa — Sem Ficar de Cabeça para Baixo",
    heroSubtitle:
      "Alternativa europeia patenteada desde 1996 à tábua de inversão: inclinação controlada de 8°–35° com a cabeça acima do coração, pinho elástico dos Cárpatos e fita cervical Glisson incluída grátis. Entrega em Lisboa, Porto e toda a UE com 0% direitos alfandegários (HS 9506.91).",
    heroPrimaryCta: "Configurar & Encomendar (€195–€250) →",
    heroSecondaryCta: "Calcular Ângulo Seguro",
    trustPills: [
      "Preços fixos em EUR (€0 taxa extra UE)",
      "0% direitos alfandegários UE (HS 9506.91)",
      "Fita cervical Glisson & suporte de parede grátis",
      "Teste em casa 60 dias + Garantia 1 ano",
    ],
    boardsHeading: "Modelos Oficiais Evminov (Preços Europeus em EUR)",
    boardsSubheading:
      "Modelos dobráveis de 2 e 3 peças seguem por correio em caixas <=120 cm (1–2 semanas, €0 extra); o modelo inteiro de 1 peça (€195–€205) viaja na Europa exclusivamente por transportadora privada.",
    boards: [
      {
        slug: "3-piece-travel-board",
        badge: "Preferido Europa • 3 Peças (230–245 cm)",
        name: "Prancha Evminov Dobrável de 3 Peças",
        subtitle:
          "Comprimento clínico completo (230–245 cm) em 3 módulos compactos <=120 cm. Acabamento Claro (Pinho Natural) ou Escuro (Nogueira).",
        stdLabel: "Standard 26 cm (até 100 kg)",
        stdPriceEur: 240,
        wideLabel: "Reforçada 30 cm (até 150 kg)",
        widePriceEur: 250,
        ctaLabel: "Escolher 3 Peças →",
        image: "/images/authentic/home-3piece-ladder-stand.jpg",
      },
      {
        slug: "2-piece-full-board",
        badge: "Tamanho Completo • 2 Peças (230–245 cm)",
        name: "Prancha Evminov de 2 Peças (230–245 cm)",
        subtitle:
          "Comprimento completo em apenas 2 secções com união central única: rigidez superior com melhor preço.",
        stdLabel: "Standard 26 cm (até 100 kg)",
        stdPriceEur: 225,
        wideLabel: "Reforçada 30 cm (até 150 kg)",
        widePriceEur: 235,
        ctaLabel: "Escolher 2 Peças Completa →",
        image: "/images/products/board-perspective-view.jpg",
      },
      {
        slug: "2-piece-folding-board",
        badge: "Compacta • «Escova da Coluna»",
        name: "Prancha Compacta de 2 Peças",
        subtitle:
          "Formato prático para apartamentos com rotinas diárias de 10 minutos e arrumação rápida no armário.",
        stdLabel: "Standard 26 cm (até 100 kg)",
        stdPriceEur: 240,
        wideLabel: "Reforçada 30 cm (até 150 kg)",
        widePriceEur: 250,
        ctaLabel: "Escolher 2 Peças Compacta →",
        image: "/images/authentic/hero-full-device-traction.jpg",
      },
      {
        slug: "1-piece-solid-board",
        badge: "Clássica Monobloco • Transportadora Privada UE",
        name: "Prancha Evminov Inteiriça (1 Peça)",
        subtitle:
          "Viga única contínua de 230–245 cm sem juntas. Enviada na UE apenas via transportadora privada dedicada.",
        stdLabel: "Standard 26 cm (até 100 kg)",
        stdPriceEur: 195,
        wideLabel: "Reforçada 30 cm (até 150 kg)",
        widePriceEur: 205,
        ctaLabel: "Solicitar Entrega Privada →",
        image: "/images/products/board-studio-incline.jpg",
      },
    ],
    accessoriesHeading: "Acessórios Oficiais (EUR)",
    accessories: [
      { id: "ladder-stand-4pc", name: "Suporte Escada de 4 Peças", priceEur: 100, note: "Zero furos na parede • Ideal para casas arrendadas" },
      { id: "mounting-hooks", name: "Ganchos de Montagem", priceEur: 17, note: "Para suporte de escada ou espaldar" },
      { id: "carry-case-2bag-3pc", name: "Conjunto 2 Sacos (3 Peças)", priceEur: 50, note: "Transporte e arrumação protegida" },
      { id: "carry-case-1bag-2pc", name: "Saco Único (2 Peças)", priceEur: 50, note: "Bolsa ajustada para 2 peças" },
      { id: "wall-panel-standard-2pc", name: "Painel Protetor Parede (2 Peças, 26 cm)", priceEur: 80, note: "Protege a pintura da parede" },
      { id: "wall-panel-wide-2pc", name: "Painel Protetor Parede (2 Peças, 30 cm)", priceEur: 87, note: "Para largura reforçada 30 cm" },
      { id: "wall-panel-solid-standard", name: "Painel Protetor Parede (1 Peça, 26 cm)", priceEur: 75, note: "Para modelo inteiriço 26 cm" },
      { id: "wall-panel-solid-wide", name: "Painel Protetor Parede (1 Peça, 30 cm)", priceEur: 78, note: "Para modelo inteiriço 30 cm" },
      { id: "carry-case-ladder-stand", name: "Bolsa de Transporte para Suporte Escada (4 Peças)", priceEur: 45, note: "Capa resistente para guardar as 4 secções do suporte" },
      { id: "rubber-tips-legs", name: "Ponteiras de Borracha Antiderrapantes (Par)", priceEur: 12, note: "Protegem soalho de madeira e cerâmica sem riscar" },
    ],
    orderAccessoryLabel: "Adicionar ao pedido →",
    compareHeading: "Porque Evminov Supera a Tábua de Inversão Tradicional",
    compareSubheading: "Concebida para conforto diário em casa sem pressão na cabeça nem dor nos tornozelos.",
    compareLeftTitle: "Prancha Inclinada Evminov (8°–35°)",
    compareRightTitle: "Tábua de Inversão 90°",
    compareRows: [
      { label: "Pressão na cabeça & olhos", evminov: "Zero (cabeça acima do coração)", inversion: "Forte afluxo sanguíneo ao rosto e olhos" },
      { label: "Carga nos tornozelos", evminov: "Nenhuma — apoia todo o corpo na madeira", inversion: "Todo o peso suspenso pelos tornozelos" },
      { label: "Fortalecimento muscular", evminov: "Ativa os músculos profundos da coluna", inversion: "Apenas suspensão passiva" },
      { label: "Tração cervical incluída", evminov: "Fita Glisson acolchoada grátis", inversion: "Não incluída" },
      { label: "Espaço em casa", evminov: "Dobra plano a 6 cm da parede", inversion: "Estrutura pesada >1,5 m²" },
    ],
    conditionsHeading: "Objetivos Principais & Ângulos Iniciais",
    conditions: [
      { title: "Hérnia Discal L4–L5 / L5–S1", angle: "10°–18° • 8–12 min/dia", desc: "Descarga axial suave dos discos lombares sem hiperextensão dolorosa." },
      { title: "Ciática & Tensão Lombar", angle: "12°–20° • 10 min/dia", desc: "Alívio progressivo da tensão nervosa com movimentos lentos e seguros." },
      { title: "Pescoço & Trabalho ao Computador (Glisson Grátis)", angle: "8°–12° • 3–5 min/dia", desc: "Descompressão cervical suave com a fita Glisson incluída." },
    ],
    faqHeading: "Perguntas Frequentes — Portugal e UE",
    faqs: [
      {
        q: "Pago taxas alfandegárias em Portugal na entrega em EUR?",
        a: "Os modelos dobráveis (2 e 3 peças, HS 9506.91) beneficiam de 0% direitos aduaneiros ao abrigo do acordo UE–Ucrânia. Sem taxas surpresa de envio (+€0 UE).",
      },
      {
        q: "Quanto tempo demora a entrega em Lisboa, Porto ou Faro?",
        a: "Os envios diretos por correio rastreado chegam normalmente em 1–2 semanas em embalagens protegidas <=120 cm.",
      },
      {
        q: "Posso instalar sem furar a parede em apartamentos arrendados?",
        a: "Sim. Incluímos suporte e buchas para betão/tijolo/madeira (~15 min), ou pode adicionar o Suporte Escada de 4 Peças (€100) sem qualquer furo.",
      },
      {
        q: "Qual a diferença entre 26 cm Standard e 30 cm Reforçada?",
        a: "A 26 cm suporta até 100 kg; a versão Reforçada de 30 cm suporta até 150 kg e oferece apoio mais largo para ombros.",
      },
    ],
    footerTagline: "Evminov Spine Systems Europe • Patenteado desde 1996 (Patente UE EP 1 038 512 B1)",
    footerDisclaimer: "Equipamento geral de bem-estar e condicionamento vertebral (HTS 9506.91.0030). Não substitui diagnóstico médico.",
    footerShippingNote: "WhatsApp / Telegram +380 98 900 92 93 • Email support@evminov.shop",
  },
  sv: {
    lang: "sv",
    nativeName: "Svenska",
    flag: "🇸🇪",
    ogLocale: "sv_SE",
    hreflangMain: "sv-SE",
    metaTitle: "Evminov Ryggbräda Sverige & EU (EUR) | Alternativ till Ryggbänk",
    metaDescription:
      "Original Evminov dekompressionsbräda (3-delad eller 2-delad, €195–€250 EUR). Säkert alternativ till 90° ryggbänk / inversionstavla vid diskbråck L4–L5 & ischias. 0% EU-tull (HS 9506.91).",
    keywords: [
      "evminov bräda",
      "alternativ till ryggbänk",
      "inversionstavla",
      "diskbråck l4 l5 övningar hemma",
      "ischias dekompression rygg",
      "glisson nacksträckning",
    ],
    topBadge: "Direktleverans Sverige & EU (1–2 veckor) • €0 extra • 0% EU-tull (HS 9506.91)",
    nav: {
      models: "Modeller & Priser",
      compare: "Vs. Ryggbänk",
      benefits: "Diskbråck & Ischias",
      faq: "Vanliga Frågor",
      allGuides: "Guider (EN)",
      orderCta: "Beställ i EUR →",
    },
    heroTitle: "Skonsam Ryggdekompression Hemma — Utan att Hänga Upp och Ner",
    heroSubtitle:
      "Patenterat alternativ från 1996 till klassiska ryggbänkar: mjuk lutning 8°–35° med huvudet ovanför hjärtat, fjädrande karpaterfuru och gratis Glisson nacksele. Leverans till Stockholm, Göteborg, Malmö och hela EU med 0% tull på fällbara modeller.",
    heroPrimaryCta: "Välj Modell & Beställ (€195–€250) →",
    heroSecondaryCta: "Beräkna Säker Vinkel",
    trustPills: [
      "Fasta priser i EUR (€0 extra EU-frakt)",
      "0% EU-tull (HS 9506.91 EU–Ukraina)",
      "Glisson nacksele & väggfäste ingår gratis",
      "60 dagars hemmaprov + 1 års garanti",
    ],
    boardsHeading: "Officiella Evminov-Modeller (Priser i EUR)",
    boardsSubheading:
      "Fällbara 2- och 3-delade modeller skickas som paket <=120 cm (1–2 veckor, €0 extra); helgjuten 1-delad bräda (€195–€205) levereras i Europa endast via privat transportör.",
    boards: [
      {
        slug: "3-piece-travel-board",
        badge: "Populärast i EU • 3 Delar (230–245 cm)",
        name: "3-Delad Fällbar Evminov Bräda",
        subtitle:
          "Full klinisk längd (230–245 cm) i 3 löstagbara moduler <=120 cm. Finns i Ljus Naturfuru eller Mörk Valnöt.",
        stdLabel: "Standard 26 cm (upp till 100 kg)",
        stdPriceEur: 240,
        wideLabel: "Förstärkt 30 cm (upp till 150 kg)",
        widePriceEur: 250,
        ctaLabel: "Välj 3-Delad →",
        image: "/images/authentic/home-3piece-ladder-stand.jpg",
      },
      {
        slug: "2-piece-full-board",
        badge: "Hel Längd • 2 Delar (230–245 cm)",
        name: "2-Delad Fullängds Evminov Bräda",
        subtitle:
          "Full 230–245 cm längd med endast en skarv i mitten — hög styvhet till lägre pris i EUR.",
        stdLabel: "Standard 26 cm (upp till 100 kg)",
        stdPriceEur: 225,
        wideLabel: "Förstärkt 30 cm (upp till 150 kg)",
        widePriceEur: 235,
        ctaLabel: "Välj 2-Delad Fullängd →",
        image: "/images/products/board-perspective-view.jpg",
      },
      {
        slug: "2-piece-folding-board",
        badge: "Kompakt • «Ryggradstandborsten»",
        name: "2-Delad Kompakt Bräda",
        subtitle:
          "Smidig 2-delad modell för lägenheter, snabba 10-minuterspass och enkel förvaring i garderoben.",
        stdLabel: "Standard 26 cm (upp till 100 kg)",
        stdPriceEur: 240,
        wideLabel: "Förstärkt 30 cm (upp till 150 kg)",
        widePriceEur: 250,
        ctaLabel: "Välj 2-Delad Kompakt →",
        image: "/images/authentic/hero-full-device-traction.jpg",
      },
      {
        slug: "1-piece-solid-board",
        badge: "Helgjuten 1-Delad • Privat EU-Transport",
        name: "Helgjuten 1-Delad Evminov Bräda",
        subtitle:
          "Massiv odelad 230–245 cm bräda utan skarvar. Levereras inom Europa endast via särskild privat transportör.",
        stdLabel: "Standard 26 cm (upp till 100 kg)",
        stdPriceEur: 195,
        wideLabel: "Förstärkt 30 cm (upp till 150 kg)",
        widePriceEur: 205,
        ctaLabel: "Begär Privat Leverans →",
        image: "/images/products/board-studio-incline.jpg",
      },
    ],
    accessoriesHeading: "Officiella Tillbehör (EUR)",
    accessories: [
      { id: "ladder-stand-4pc", name: "4-Delat Fristående Stegstativ", priceEur: 100, note: "Ingen borrning i väggen • Perfekt i hyresrätt" },
      { id: "mounting-hooks", name: "Upphängningskrokar", priceEur: 17, note: "För stegstativ eller svensk ribbstol" },
      { id: "carry-case-2bag-3pc", name: "2-Väskset (3-Delad Bräda)", priceEur: 50, note: "Skyddad transport & förvaring" },
      { id: "carry-case-1bag-2pc", name: "Enkel Väska (2-Delad)", priceEur: 50, note: "Anpassad väska för 2-delad modell" },
      { id: "wall-panel-standard-2pc", name: "Väggskyddspanel (2-Delad, 26 cm)", priceEur: 80, note: "Skyddar väggen bakom brädan" },
      { id: "wall-panel-wide-2pc", name: "Väggskyddspanel (2-Delad, 30 cm)", priceEur: 87, note: "För bred förstärkt 30 cm bräda" },
      { id: "wall-panel-solid-standard", name: "Väggskyddspanel (1-Delad, 26 cm)", priceEur: 75, note: "För helgjuten 26 cm modell" },
      { id: "wall-panel-solid-wide", name: "Väggskyddspanel (1-Delad, 30 cm)", priceEur: 78, note: "För helgjuten 30 cm modell" },
      { id: "carry-case-ladder-stand", name: "Bärväska för Stegstativ (4 Delar)", priceEur: 45, note: "Slitstark väska för stativets alla 4 delar" },
      { id: "rubber-tips-legs", name: "Halkfria Gummifötter (2-pack)", priceEur: 12, note: "Skonsamma mot parkett och klinker utan märken" },
    ],
    orderAccessoryLabel: "Lägg till i beställning →",
    compareHeading: "Därför Slår Evminov Traditionella 90° Ryggbänkar",
    compareSubheading: "Byggd för trygg och hållbar rygghygien hemma utan huvudtryck.",
    compareLeftTitle: "Evminov Lutande Bräda (8°–35°)",
    compareRightTitle: "90° Ryggbänk / Inversionstavla",
    compareRows: [
      { label: "Tryck i huvud & ögon", evminov: "Noll (huvudet ovanför hjärtat)", inversion: "Högt blodtryck i huvud & ögon" },
      { label: "Belastning på fotleder", evminov: "Ingen — hela ryggen vilar på träet", inversion: "Hela kroppsvikten hänger i fotlederna" },
      { label: "Aktiv bålträning", evminov: "Stärker djupa ryggmuskler", inversion: "Endast passiv hängning" },
      { label: "Nacktraktion ingår", evminov: "Gratis Glisson-sele i bomull", inversion: "Ingår ej" },
      { label: "Utrymmesbehov hemma", evminov: "Fälls platt (6 cm från vägg)", inversion: "Stor stålram som tar >1,5 m²" },
    ],
    conditionsHeading: "Vanliga Ryggmål & Startvinklar",
    conditions: [
      { title: "Diskbråck L4–L5 / L5–S1", angle: "10°–18° • 8–12 min/dag", desc: "Skonsam axiell avlastning av ländryggen utan smärtsam svankning." },
      { title: "Ischias & Spänd Ländrygg", angle: "12°–20° • 10 min/dag", desc: "Lugn avlastning med mjukt böjda knän och huvudet i upprätt läge." },
      { title: "Kontorsnacke & Axlar (Gratis Glisson)", angle: "8°–12° • 3–5 min/dag", desc: "Mjuk nacksträckning med den medföljande Glisson-selen." },
    ],
    faqHeading: "Vanliga Frågor för Sverige & EU",
    faqs: [
      {
        q: "Tillkommer EU-tull vid leverans till Sverige?",
        a: "Nej: fällbara 2- och 3-delade modeller under HS 9506.91 har 0% EU-tull enligt frihandelsavtalet EU–Ukraina. €0 extra EU-frakt på EUR-priserna.",
      },
      {
        q: "Hur snabbt kommer leveransen till Stockholm, Göteborg eller Malmö?",
        a: "Spårbar kurirleverans från vår verkstad tar normalt 1–2 veckor i kompakta paket under 120 cm.",
      },
      {
        q: "Passar brädan för svenska ribbstolar eller hyreslägenheter?",
        a: "Ja! Med krokarna (€17) kan den hängas direkt på en svensk ribbstol, monteras på väggfäste (~15 min) eller stå fritt på 4-delat Stegstativ (€100) utan att borra.",
      },
      {
        q: "Ska jag välja 26 cm Standard eller 30 cm Förstärkt?",
        a: "26 cm rekommenderas upp till 100 kg; Förstärkt 30 cm klarar upp till 150 kg och ger extra bredd för axlar.",
      },
    ],
    footerTagline: "Evminov Spine Systems Europe • Patenterad metodik sedan 1996 (EU-patent EP 1 038 512 B1)",
    footerDisclaimer: "Allmän friskvårds- och ryggträningsutrustning (HTS 9506.91.0030). Ersätter inte medicinsk diagnos.",
    footerShippingNote: "WhatsApp / Telegram +380 98 900 92 93 • E-post support@evminov.shop",
  },
  hu: {
    lang: "hu",
    nativeName: "Magyar",
    flag: "🇭🇺",
    ogLocale: "hu_HU",
    hreflangMain: "hu-HU",
    metaTitle: "Evminov Pad Magyarország & EU (EUR) | Denevérpad Alternatíva",
    metaDescription:
      "Eredeti Evminov gerinckímélő nyújtópad (3 vagy 2 részes, €195–€250 EUR). Biztonságos alternatíva a 90°-os denevérpad helyett porckorongsérv (L4–L5) és isiász esetén. 0% EU-vám (HS 9506.91).",
    keywords: [
      "evminov pad",
      "denevérpad alternatíva",
      "gerincnyújtó pad ár",
      "porckorongsérv torna otthon",
      "isiász gerinckímélő pad",
      "glisson hurok nyaknyújtás",
    ],
    topBadge: "Közvetlen EU-szállítás Magyarországra (4–8 nap) • €0 felár • 0% EU-vám (HS 9506.91)",
    nav: {
      models: "Modellek & Árak",
      compare: "Vs. Denevérpad",
      benefits: "Gerincsérv & Isiász",
      faq: "GYIK",
      allGuides: "Útmutatók (EN)",
      orderCta: "Rendelés EUR-ban →",
    },
    heroTitle: "Evminov Gerinckímélő Pad Otthonra — Fejjel Lefelé Lógás Nélkül",
    heroSubtitle:
      "Az 1996 óta szabadalmaztatott európai alternatíva a denevérpad helyett: kíméletes 8°–35°-os dőlésszög emelt fejjel, rugalmas kárpáti fenyővel és ajándék Glisson-nyakhurokkal. Gyors szállítás Budapestre, Debrecenbe és egész Magyarországra 0% EU-vámmal (HS 9506.91).",
    heroPrimaryCta: "Konfigurálás & Rendelés (€195–€250) →",
    heroSecondaryCta: "Biztonságos Szög Kalkulátor",
    trustPills: [
      "Fix EUR árak (€0 extra EU szállítási díj)",
      "0% EU-vám (HS 9506.91 EU–Ukrajna)",
      "Ajándék Glisson-nyakhurok & fali tartó",
      "60 napos otthoni próba + 1 év garancia",
    ],
    boardsHeading: "Hivatalos Evminov Modellek (Európai Árak EUR-ban)",
    boardsSubheading:
      "A 2 és 3 részes szétszedhető padok <=120 cm-es futárcsomagban érkeznek (4–8 nap, €0 felár); az egyrészes tömör pad (€195–€205) Európán belül csak dedikált magánfuvarozóval szállítható.",
    boards: [
      {
        slug: "3-piece-travel-board",
        badge: "Európai Kedvenc • 3 Részes (230–245 cm)",
        name: "3 Részes Szétszedhető Evminov Pad",
        subtitle:
          "Teljes 230–245 cm-es klinikai hossz 3 hordozható elemben (<120 cm csomag). Világos natúr fenyő vagy sötét dió kivitelben.",
        stdLabel: "Standard 26 cm (100 kg-ig)",
        stdPriceEur: 240,
        wideLabel: "Megerősített 30 cm (150 kg-ig)",
        widePriceEur: 250,
        ctaLabel: "3 Részes Választása →",
        image: "/images/authentic/home-3piece-ladder-stand.jpg",
      },
      {
        slug: "2-piece-full-board",
        badge: "Teljes Hosszúság • 2 Részes (230–245 cm)",
        name: "2 Részes Teljes Hosszú Evminov Pad",
        subtitle:
          "Teljes 230–245 cm hosszúság mindössze egy középső illesztéssel — maximális stabilitás kedvezőbb áron.",
        stdLabel: "Standard 26 cm (100 kg-ig)",
        stdPriceEur: 225,
        wideLabel: "Megerősített 30 cm (150 kg-ig)",
        widePriceEur: 235,
        ctaLabel: "2 Részes Teljes Pad →",
        image: "/images/products/board-perspective-view.jpg",
      },
      {
        slug: "2-piece-folding-board",
        badge: "Kompakt • «Gerinc Fogkefe»",
        name: "2 Részes Kompakt Pad",
        subtitle:
          "Lakásokba és szűkebb helyiségekbe tervezve: napi 10 perces tehermentesítés, gyors elpakolás szekrénybe.",
        stdLabel: "Standard 26 cm (100 kg-ig)",
        stdPriceEur: 240,
        wideLabel: "Megerősített 30 cm (150 kg-ig)",
        widePriceEur: 250,
        ctaLabel: "2 Részes Kompakt →",
        image: "/images/authentic/hero-full-device-traction.jpg",
      },
      {
        slug: "1-piece-solid-board",
        badge: "Egyrészes Klasszikus • Magánfuvarozó EU",
        name: "Egyrészes Tömör Evminov Pad",
        subtitle:
          "Osztatlan 230–245 cm-es rétegelt gerenda toldás nélkül. Európában kizárólag magánfuvarozóval szállítjuk.",
        stdLabel: "Standard 26 cm (100 kg-ig)",
        stdPriceEur: 195,
        wideLabel: "Megerősített 30 cm (150 kg-ig)",
        widePriceEur: 205,
        ctaLabel: "Magánszállítás Igénylése →",
        image: "/images/products/board-studio-incline.jpg",
      },
    ],
    accessoriesHeading: "Hivatalos Tartozékok (EUR)",
    accessories: [
      { id: "ladder-stand-4pc", name: "4 Részes Álló Létraállvány", priceEur: 100, note: "Fúrásmentes rögzítés • Ideális albérletbe" },
      { id: "mounting-hooks", name: "Rögzítő Kampók", priceEur: 17, note: "Létraállványhoz vagy bordásfalhoz" },
      { id: "carry-case-2bag-3pc", name: "2 Db-os Hordtáska Szett (3 Részeshez)", priceEur: 50, note: "Védett tárolás és szállítás" },
      { id: "carry-case-1bag-2pc", name: "1 Db-os Táska (2 Részeshez)", priceEur: 50, note: "Méretre szabott tok 2 részeshez" },
      { id: "wall-panel-standard-2pc", name: "Falvédő Panel (2 Részes, 26 cm)", priceEur: 80, note: "Védi a fal festését edzés közben" },
      { id: "wall-panel-wide-2pc", name: "Falvédő Panel (2 Részes, 30 cm)", priceEur: 87, note: "Széles 30 cm-es padhoz" },
      { id: "wall-panel-solid-standard", name: "Falvédő Panel (1 Részes, 26 cm)", priceEur: 75, note: "Egyrészes 26 cm-es padhoz" },
      { id: "wall-panel-solid-wide", name: "Falvédő Panel (1 Részes, 30 cm)", priceEur: 78, note: "Egyrészes 30 cm-es padhoz" },
      { id: "carry-case-ladder-stand", name: "Hordtáska Lépcsős Állványhoz (4 Részes)", priceEur: 45, note: "Tartós védőtáska az állvány mind a 4 eleméhez" },
      { id: "rubber-tips-legs", name: "Csúszásgátló Gumi Lábvédő (2 db)", priceEur: 12, note: "Kíméli a parkettát és a járólapot" },
    ],
    orderAccessoryLabel: "Hozzáadás a rendeléshez →",
    compareHeading: "Miért Biztonságosabb az Evminov a Hagyományos Denevérpadnál?",
    compareSubheading: "Mindennapi otthoni gerincápolás fejfájás, szédülés és bokafeszülés nélkül.",
    compareLeftTitle: "Evminov Döntött Pad (8°–35°)",
    compareRightTitle: "90°-os Denevérpad",
    compareRows: [
      { label: "Fej- és szemnyomás", evminov: "Zéró (fej a szív felett marad)", inversion: "Erős vérbőség fejben és szemekben" },
      { label: "Boka- és térdterhelés", evminov: "Nincs — a test a fenyőlapon fekszik", inversion: "Teljes testsúly a bokabilincseken lóg" },
      { label: "Mélyhátizom-erősítés", evminov: "Aktív törzsizom-stabilizálás", inversion: "Csak passzív lógás izommunka nélkül" },
      { label: "Nyaknyújtó tartozék", evminov: "Ajándék párnázott Glisson-hurok", inversion: "Nem tartozék" },
      { label: "Helyigény a lakásban", evminov: "6 cm-re a falra hajtható", inversion: "Helyigényes acél A-keret" },
    ],
    conditionsHeading: "Célterületek & Ajánlott Kezdőszögek",
    conditions: [
      { title: "Porckorongsérv L4–L5 / L5–S1", angle: "10°–18° • napi 8–12 perc", desc: "Kíméletes tengelyirányú tehermentesítés fájdalmas hátrahajlítás nélkül." },
      { title: "Isiász & Derékfájás", angle: "12°–20° • napi 10 perc", desc: "Lassú, kontrollált nyújtás enyhén behajlított térdekkel." },
      { title: "Nyaki Feszülés & Irodai Tartás (Ajándék Glisson)", angle: "8°–12° • napi 3–5 perc", desc: "Finom nyaki nyújtás a csomagban található Glisson-hurokkal." },
    ],
    faqHeading: "Gyakori Kérdések — Magyarország & EU",
    faqs: [
      {
        q: "Kell vámot fizetni Magyarországra rendeléskor?",
        a: "Nem: a HS 9506.91 kódszámú szétszedhető 2 és 3 részes padokra 0% EU-vám vonatkozik az EU–Ukrajna megállapodás alapján, és €0 az EU-s szállítási felár.",
      },
      {
        q: "Mennyi idő alatt érkezik meg Budapestre, Debrecenbe vagy Szegedre?",
        a: "Közvetlen szomszédos EU-folyosón a futár (DPD / Nova Post) általában 4–8 munkanapon belül kézbesíti a <=120 cm-es csomagot.",
      },
      {
        q: "Albérletben fal fúrása nélkül is használható?",
        a: "Igen! A téglához/betonhoz való fali konzol mellett választható a fúrásmentes 4 Részes Létraállvány (€100) is, vagy horoggal (€17) bordásfalra is akasztható.",
      },
      {
        q: "Melyik szélességet válasszam: Standard 26 cm vagy Megerősített 30 cm?",
        a: "A 26 cm-es kivitel 100 kg-ig ajánlott; a 30 cm-es Megerősített verzió 150 kg-ig terhelhető.",
      },
    ],
    footerTagline: "Evminov Spine Systems Europe • 1996 óta szabadalmaztatva (EU szabadalom EP 1 038 512 B1)",
    footerDisclaimer: "Általános wellness és gerinckondicionáló eszköz (HTS 9506.91.0030). Nem helyettesíti az orvosi vizsgálatot.",
    footerShippingNote: "WhatsApp / Telegram +380 98 900 92 93 • E-mail support@evminov.shop",
  },
  he: {
    lang: "he",
    nativeName: "עברית (ישראל)",
    flag: "🇮🇱",
    ogLocale: "he_IL",
    hreflangMain: "he-IL",
    metaTitle: "לוח יבמינוב ישראל & אירופה (EUR) | חלופה בטוחה למיטת היפוך",
    metaDescription:
      "לוח דקומפרסיה מקורי של יבמינוב (2 או 3 חלקים, €195–€250 EUR). חלופה בטוחה למיטת היפוך 90° לשחרור עומס מעמוד השדרה, פריצת דיסק L4–L5 וסכיאטיקה בבית. משלוח אווירי לישראל (9–14 ימי עסקים).",
    keywords: [
      "לוח יבמינוב",
      "מתקן יבמינוב",
      "דקומפרסיה לעמוד השדרה בבית",
      "חלופה למיטת היפוך",
      "פריצת דיסק L4 L5 תרגילים",
      "סכיאטיקה שחרור גב תחתון",
      "רצועת גליסון צוואר",
    ],
    topBadge: "משלוח אווירי ישיר לישראל (TLV • 9–14 ימי עסקים) • אריזה קומפקטית <=120 ס״מ • HS 9506.91",
    nav: {
      models: "דגמים ומחירים",
      compare: "מול מיטת היפוך",
      benefits: "גב, צוואר ודיסק",
      faq: "שאלות נפוצות",
      allGuides: "כל המדריכים (EN)",
      orderCta: "להזמנה ב-EUR →",
    },
    heroTitle: "לוח יבמינוב לדקומפרסיה של עמוד השדרה בבית — בלי להיתלות עם הראש למטה",
    heroSubtitle:
      "השיטה הרשומה בפטנט מאז 1996 כחלופה בטוחה למיטת היפוך: ראש מעל הלב בזווית מבוקרת של 8°–35°, עץ אורן קרפטי גמיש ורצועת צוואר גליסון במתנה. משלוח אווירי מאובטח עד הבית לתל אביב, ירושלים, חיפה וכל ישראל.",
    heroPrimaryCta: "בחירת דגם והזמנה (€195–€250) →",
    heroSecondaryCta: "חישוב זווית מומלצת",
    trustPills: [
      "מחירים ישירים מהיצרן ב-EUR (€0 תוספת משלוח בקופה)",
      "חבילות קומפקטיות <=120 ס״מ בטיסה דרך נתב״ג (TLV)",
      "רצועת צוואר גליסון + ערכת תלייה לקיר בטון/ממ״ד מתנה",
      "60 ימי ניסיון בבית + תעודת מפעל רשמית ואחריות לשנה",
    ],
    boardsHeading: "דגמים רשמיים של לוח יבמינוב (מחירים ב-EUR לישראל ולאירופה)",
    boardsSubheading:
      "הדגמים המתפרקים (2 ו-3 חלקים) נשלחים בקרטונים קומפקטיים מתחת ל-120 ס״מ במשלוח אווירי מאובטח (9–14 ימי עסקים לישראל). הדגם המלא בחתיכה אחת (€195–€205) מיועד להובלה יבשתית פרטית באירופה בלבד.",
    boards: [
      {
        slug: "3-piece-travel-board",
        badge: "המומלץ לישראל • 3 חלקים (230–245 ס״מ)",
        name: "לוח יבמינוב מתפרק 3 חלקים",
        subtitle:
          "אורך קליני מלא של 230–245 ס״מ המתפרק ל-3 חלקים (<120 ס״מ למשלוח אווירי). עץ אורן קרפטי בהיר (טבעי) או כהה (אגוז).",
        stdLabel: "סטנדרט 26 ס״מ (עד 100 ק״ג)",
        stdPriceEur: 240,
        wideLabel: "מחוזק רחב 30 ס״מ (עד 150 ק״ג)",
        widePriceEur: 250,
        ctaLabel: "בחירת דגם 3 חלקים ←",
        image: "/images/authentic/home-3piece-ladder-stand.jpg",
      },
      {
        slug: "2-piece-full-board",
        badge: "אורך מלא • 2 חלקים (230–245 ס״מ)",
        name: "לוח יבמינוב אורך מלא 2 חלקים",
        subtitle:
          "אורך קליני מלא ב-2 חלקים עם חיבור מרכזי אחד — קשיחות מרבית לשימוש ביתי וקליני.",
        stdLabel: "סטנדרט 26 ס״מ (עד 100 ק״ג)",
        stdPriceEur: 225,
        wideLabel: "מחוזק רחב 30 ס״מ (עד 150 ק״ג)",
        widePriceEur: 235,
        ctaLabel: "בחירת 2 חלקים מלא ←",
        image: "/images/products/board-perspective-view.jpg",
      },
      {
        slug: "2-piece-folding-board",
        badge: "קומפקטי • 2 חלקים (״מברשת שיניים לגב״)",
        name: "לוח יבמינוב קומפקטי 2 חלקים",
        subtitle:
          "מושלם לדירות עירוניות בתל אביב, חיפה וירושלים: 10 דקות של היגיינת עמוד שדרה יומית ואחסון מהיר בארון.",
        stdLabel: "סטנדרט 26 ס״מ (עד 100 ק״ג)",
        stdPriceEur: 240,
        wideLabel: "מחוזק רחב 30 ס״מ (עד 150 ק״ג)",
        widePriceEur: 250,
        ctaLabel: "בחירת דגם קומפקטי ←",
        image: "/images/authentic/hero-full-device-traction.jpg",
      },
      {
        slug: "1-piece-solid-board",
        badge: "מונוליטי חלק אחד • הובלה פרטית באירופה",
        name: "לוח יבמינוב מלא בחתיכה אחת (230–245 ס״מ)",
        subtitle:
          "קורת עץ רצופה ללא חיבורים. בשל האורך, זמין במשלוח יבשתי פרטי באירופה בלבד; לישראל מומלצים דגמי ה-2 וה-3 חלקים.",
        stdLabel: "סטנדרט 26 ס״מ (עד 100 ק״ג)",
        stdPriceEur: 195,
        wideLabel: "מחוזק רחב 30 ס״מ (עד 150 ק״ג)",
        widePriceEur: 205,
        ctaLabel: "בדיקת הובלה פרטית ←",
        image: "/images/products/board-studio-incline.jpg",
      },
    ],
    accessoriesHeading: "אביזרים רשמיים של Evminov (EUR)",
    accessories: [
      { id: "ladder-stand-4pc", name: "מעמד סולם מתפרק 4 חלקים", priceEur: 100, note: "ללא קידוח בקיר • מושלם לדירות שכורות" },
      { id: "mounting-hooks", name: "ווים לתלייה על סולם שוודי", priceEur: 17, note: "מתאים למעמד הסולם או לקיר אימון" },
      { id: "carry-case-2bag-3pc", name: "סט 2 תיקי נשיאה (לדגם 3 חלקים)", priceEur: 50, note: "אחסון נקי והובלה בטוחה" },
      { id: "carry-case-1bag-2pc", name: "תיק נשיאה יחיד (לדגם 2 חלקים)", priceEur: 50, note: "תפור למידות הדגם הקומפקטי" },
      { id: "wall-panel-standard-2pc", name: "פאנל הגנה לקיר 2 חלקים (26 ס״מ)", priceEur: 80, note: "שומר על הצבע והטיח מאחורי הלוח" },
      { id: "wall-panel-wide-2pc", name: "פאנל הגנה לקיר 2 חלקים (30 ס״מ)", priceEur: 87, note: "תואם לדגם המחוזק 30 ס״מ" },
      { id: "wall-panel-solid-standard", name: "פאנל הגנה מלא לקיר (26 ס״מ)", priceEur: 75, note: "לדגם הסטנדרטי בחתיכה אחת" },
      { id: "wall-panel-solid-wide", name: "פאנל הגנה מלא לקיר (30 ס״מ)", priceEur: 78, note: "לדגם המחוזק בחתיכה אחת" },
      { id: "carry-case-ladder-stand", name: "תיק נשיאה ייעודי למעמד סולם (4 חלקים)", priceEur: 45, note: "תיק אחסון מרופד לכל 4 חלקי המעמד" },
      { id: "rubber-tips-legs", name: "כיסויי גומי מונעי החלקה לרגליות (זוג)", priceEur: 12, note: "מגנים על פרקט וריצוף משריטות והחלקה" },
    ],
    orderAccessoryLabel: "הוספה להזמנה ←",
    compareHeading: "למה לוח יבמינוב בטוח ויעיל יותר ממיטת היפוך?",
    compareSubheading: "תחזוקה יומיומית לעמוד השדרה בבית ללא סחרחורת, לחץ בעיניים או משיכה בקרסוליים.",
    compareLeftTitle: "לוח יבמינוב משופע (8°–35°)",
    compareRightTitle: "מיטת היפוך 90°",
    compareRows: [
      { label: "לחץ בראש ובעיניים", evminov: "אפס לחץ (הראש נשאר מעל הלב)", inversion: "עלייה חדה בלחץ הדם בראש ובעיניים" },
      { label: "עומס על קרסוליים וברכיים", evminov: "אין — הגוף נתמך על משטח העץ", inversion: "כל משקל הגוף תלוי על הקרסוליים" },
      { label: "חיזוק שרירי הליבה העמוקים", evminov: "תרגילים פעילים ומבוקרים בזווית", inversion: "תלייה פסיבית בלבד ללא בניית יציבות" },
      { label: "מתיחה צווארית (גליסון)", evminov: "רצועת גליסון מרופדת כלולה מתנה", inversion: "אינו כלול" },
      { label: "מקום בדירה", evminov: "מתקפל שטוח לקיר (עומק 6 ס״מ)", inversion: "מסגרת פלדה כבדה ותופסת מקום" },
    ],
    conditionsHeading: "יישומי אימון וזוויות פתיחה מומלצות",
    conditions: [
      { title: "אי-נוחות בדיסקים L4–L5 / L5–S1", angle: "10°–18° • 8–12 דקות ביום", desc: "שחרור עומס צירי עדין וחיזוק שרירי הייצוב של הגב התחתון ללא הקשתה כואבת." },
      { title: "הקרנה לרגל ונוקשות בגב התחתון", angle: "12°–20° • 10 דקות ביום", desc: "מתיחה מבוקרת עם ברכיים כפופות ותנועות במיקרו-אמפליטודה לריווח בין-חולייתי." },
      { title: "צוואר תפוס ויציבת משרד (עם גליסון)", angle: "8°–12° • 3–5 דקות ביום", desc: "שחרור עדין של חוליות הצוואר ופלג הגוף העליון בעזרת רצועת גליסון הכלולה בערכה." },
    ],
    faqHeading: "שאלות נפוצות — משלוח ושימוש בישראל",
    faqs: [
      {
        q: "איך מתבצע המשלוח לישראל וכמה זמן הוא לוקח?",
        a: "הדגמים המתקפלים (2 ו-3 חלקים) נארזים בקרטונים מתחת ל-120 ס״מ ונשלחים בשילוח אווירי עם מספר מעקב דרך נתב״ג (TLV) עד לבית בתוך 9–14 ימי עסקים, כולל חשבונית מסחרית מפורטת תחת קוד מכס HS 9506.91.0030.",
      },
      {
        q: "האם אפשר להתקין את הלוח בקיר בטון / ממ״ד או בדירה שכורה ללא קידוח?",
        a: "כן! כל ערכה כוללת דיבלים כבדים המתאימים לבטון, בלוקים וקיר ממ״ד. אם אתם גרים בשכירות ואינכם רוצים לקדוח, ניתן להוסיף את מעמד הסולם המתפרק ב-4 חלקים (€100) שעומד עצמאית בבית.",
      },
      {
        q: "איך בוחרים בין רוחב 26 ס״מ (סטנדרט) ל-30 ס״מ (מחוזק)?",
        a: "דגם ה-26 ס״מ מיועד למשקל של עד 100 ק״ג; הדגם המחוזק ברוחב 30 ס״מ תומך עד 150 ק״ג ומעניק נוחות נוספת לכתפיים רחבות ולאימוני ספורטאים.",
      },
      {
        q: "האם ניתן לקבל תמיכה טלפונית ובוואטסאפ בעברית, רוסית, אוקראינית או אנגלית?",
        a: "בוודאי. צוות המומחים שלנו זמין ב-WhatsApp וב-Telegram במספר +380 98 900 92 93 ובמייל support@evminov.shop לייעוץ בחירת הדגם, ההתקנה והתרגילים.",
      },
    ],
    footerTagline: "Evminov Spine Systems • שיטה רשומה בפטנט מאז 1996 (פטנט אירופי EP 1 038 512 B1)",
    footerDisclaimer: "ציוד לכושר כללי וטיפוח היציבה ועמוד השדרה (HTS 9506.91.0030). אינו מהווה תחליף לייעוץ רפואי.",
    footerShippingNote: "WhatsApp / Telegram +380 98 900 92 93 • דוא״ל support@evminov.shop",
  },
};
