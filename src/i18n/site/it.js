/**
 * Build-time-only messages (italiano) for the indexable Astro pages and the
 * guides: SEO metadata and page copy. Kept out of src/i18n/it.js on purpose:
 * that catalog is bundled with the client islands, this one is only imported
 * by build-time code through src/i18n/site/index.js.
 * Mirrors the structure (and parameter signatures) of site/es.js.
 */
export const it = {
  guides: {
    navLabel: "Guide",
    homeTitle: "Guide su massa e centraggio",
    homeIntro: "Impara a fare il calcolo a mano e a capire i limiti del tuo aereo.",
    indexTitle: "Guide su massa e centraggio per piloti | CheckCG",
    indexDescription:
      "Guide gratuite su massa e centraggio: come calcolare il centro di gravità, la massa, il braccio e il momento con un esempio svolto, e come leggere l'inviluppo del CG.",
    indexH1: "Guide su massa e centraggio",
    indexIntro:
      "Spiegazioni chiare per allievi piloti, piloti e istruttori. Ogni guida termina con un link al calcolatore, così puoi esercitarti con il tuo aereo.",
    breadcrumbHome: "Home",
    updated: "Aggiornato:",
    faqTitle: "Domande frequenti",
    ctaTitle: "Provalo nel calcolatore",
    ctaText:
      "Inserisci la massa a vuoto dal rapporto di massa e centraggio e la massa di ogni stazione: CheckCG calcola il CG al decollo, all'atterraggio e senza carburante, e stampa il foglio di carico. Gratis e offline.",
    ctaButton: "Apri il calcolatore",
    ctaAircraft: "Dati di riferimento per aeromobile:",
    otherGuides: "Altre guide",
    readGuide: "Leggi la guida",
    disclaimer:
      "Materiale di studio. Il POH/AFM e il rapporto di massa e centraggio del tuo aeromobile sono i riferimenti ufficiali.",
  },

  seo: {
    siteName: "CheckCG",
    ogLocale: "it_IT",
    // Social preview images (src/pages/og/**), rendered at build time.
    og: {
      title: "Massa e centraggio",
      tagline: "Calcolatore gratuito del centro di gravità. Funziona offline, senza registrazione.",
      envelope: "Inviluppo del CG",
    },
    languageLabel: "Lingua",
    calculatorTitle: "Calcolatore interattivo",
    loading: "Caricamento del calcolatore…",
    noscript:
      "Il calcolatore richiede JavaScript. I dati di riferimento di questa pagina sono disponibili anche senza.",
    appDescription:
      "Calcolatore gratuito di massa e centraggio per aeromobili: centro di gravità, inviluppo del CG e foglio di carico. Funziona offline, senza registrazione.",
    home: {
      title: "Calcolatore gratuito di massa e centraggio: CG e inviluppo | CheckCG",
      description:
        "Calcola massa e centraggio del tuo aereo in pochi secondi: centro di gravità, inviluppo del CG al decollo e all'atterraggio e foglio di carico da stampare. Gratis, offline e senza registrazione.",
      h1: "Calcolatore di massa e centraggio per aeromobili",
      intro1:
        "Il calcolo di massa e centraggio verifica, prima di ogni volo, che l'aeromobile non superi la massa massima e che il suo centro di gravità (CG) resti all'interno dell'inviluppo approvato. Un CG fuori limiti compromette stabilità e controllo anche quando la massa totale è corretta.",
      intro2:
        "CheckCG somma la massa a vuoto e ogni stazione di carico (equipaggio, passeggeri, bagagli e carburante), calcola il momento e il CG risultanti e li confronta con l'inviluppo del costruttore, comprese le condizioni all'atterraggio e senza carburante. Funziona nel browser, senza registrazione e offline.",
      aircraftListTitle: "Aeromobili supportati",
      aircraftLink: (/** @type {string} */ name) => `Massa e centraggio ${name}`,
    },
    aircraft: {
      title: (/** @type {string} */ name) =>
        `Massa e centraggio ${name}: calcolatore gratuito e foglio di carico | CheckCG`,
      description: (/** @type {string} */ name, /** @type {string} */ maxWeight) =>
        `Calcola massa e centraggio del ${name} gratis: verifica la massa massima (${maxWeight}) e il CG nell'inviluppo al decollo e all'atterraggio e stampa il foglio di carico. Senza registrazione.`,
      h1: (/** @type {string} */ name) => `Massa e centraggio ${name}`,
      intro: (/** @type {string} */ name, /** @type {string} */ tcds) =>
        `Calcola la massa totale e il centro di gravità del ${name} con i dati di riferimento di ${tcds}. Inserisci la massa in ogni stazione e il calcolatore verifica la massa massima e l'inviluppo del CG al decollo e all'atterraggio.`,
      specsTitle: "Dati di massa e centraggio",
      tcds: "Scheda dati del certificato di tipo (TCDS)",
      manufacturer: "Costruttore",
      engines: "Motori",
      maxWeight: "Massa massima al decollo",
      emptyWeight: "Massa a vuoto di riferimento",
      emptyArm: "Braccio della massa a vuoto",
      cgLimits: "Limiti del CG",
      cgLimitsValue: (/** @type {string} */ forward, /** @type {string} */ aft) =>
        `Da ${forward} a ${aft} dietro il datum`,
      stationsTitle: "Stazioni di carico e bracci",
      station: "Stazione",
      arm: "Braccio (in)",
      maxLoad: "Massimo (lbs)",
      combinedMax: (/** @type {string} */ stations, /** @type {string} */ max) =>
        `Massimo combinato di ${stations}: ${max} lbs`,
      envelopeTitle: "Punti dell'inviluppo del CG",
      envelopeCaption:
        "Vertici del poligono dell'inviluppo (braccio in pollici dietro il datum, massa in libbre).",
      point: "Punto",
      envelopeArm: "Braccio (in)",
      envelopeWeight: "Massa (lbs)",
      reliabilityTitle: "Affidabilità dei dati e fonti",
      reliabilityLabel: "Affidabilità:",
      reliabilityVerifiedComplete: "verificati con la documentazione ufficiale",
      reliabilityVerifiedPartial: "verificati parzialmente",
      reliabilityEstimated: "valori di riferimento stimati",
      lastVerified: "Ultima verifica:",
      sourcesLabel: "Fonti:",
      pendingLabel: "In attesa di verifica:",
      ownDataWarning:
        "Massa a vuoto e braccio cambiano per ogni singola cellula: usa i valori del rapporto di massa e centraggio del tuo aeromobile (puoi aggiungerli come aeromobile personalizzato nel calcolatore).",
      faqTitle: "Domande frequenti",
      faqWhatQ: (/** @type {string} */ name) => `Come si calcolano massa e centraggio del ${name}?`,
      faqWhatA: (/** @type {string} */ name) =>
        `Moltiplica la massa di ogni stazione per il suo braccio per ottenerne il momento, somma masse e momenti (inclusa la massa a vuoto) e dividi il momento totale per la massa totale per ottenere il CG. Il ${name} è entro i limiti quando la massa non supera il massimo e il punto massa/CG si trova all'interno dell'inviluppo.`,
      faqMaxWeightQ: (/** @type {string} */ name) => `Qual è la massa massima del ${name}?`,
      faqMaxWeightA: (
        /** @type {string} */ name,
        /** @type {string} */ maxWeight,
        /** @type {string} */ tcds
      ) =>
        `La massa massima al decollo di riferimento del ${name} è ${maxWeight}, secondo ${tcds}. Confermalo sempre nel POH/AFM del tuo aeromobile.`,
      faqCgQ: (/** @type {string} */ name) => `Quali sono i limiti del CG del ${name}?`,
      faqCgA: (
        /** @type {string} */ name,
        /** @type {string} */ forward,
        /** @type {string} */ aft
      ) =>
        `Il CG del ${name} deve trovarsi tra ${forward} (limite anteriore) e ${aft} (limite posteriore) dietro il datum. Il limite effettivo dipende dalla massa: l'inviluppo in questa pagina ne mostra la forma completa.`,
      faqOwnQ: (/** @type {string} */ name) => `Posso usare questo calcolatore per il mio ${name}?`,
      faqOwnA: (/** @type {string} */ name) =>
        `Sì, come riferimento. Ogni ${name} ha la propria massa a vuoto e il proprio braccio in base all'equipaggiamento: inseriscili dal suo rapporto di massa e centraggio come aeromobile personalizzato. Il POH/AFM resta sempre il riferimento ufficiale.`,
      otherAircraftTitle: "Altri aeromobili",
    },
  },
}
