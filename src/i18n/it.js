/**
 * Messaggi dell'interfaccia in italiano.
 * Rispecchia la struttura (e le firme dei parametri) di es.js.
 */
export const it = {
  app: {
    title: (/** @type {string} */ aircraftName) => `${aircraftName} - Massa e centraggio`,
    subtitle: (/** @type {string} */ tcds) => `Calcolo di massa e centraggio basato su ${tcds}`,
    aircraftCardTitle: "Dati dell'aeromobile",
    aircraftCardDescription: "Seleziona il tipo di aeromobile e inserisci le masse",
    aircraftSelectLabel: "Tipo di aeromobile",
    aircraftSelectPlaceholder: "Seleziona un aeromobile",
    aircraftGroups: {
      light: "Aerei leggeri (fino a 5 posti)",
      multi: "Aerei da 6 posti o più",
      custom: "I miei aeromobili",
    },
    requestAircraft: "Manca il tuo aeromobile? Richiedilo su GitHub",
    clearWeights: "Azzera le masse",
    resultsCardTitle: "Risultati del calcolo",
    resultsCardDescription: "Massa totale e centro di gravità",
    envelopeSectionTitle: "Inviluppo del centro di gravità",
    envelopeCaption:
      "Il punto nero indica la condizione attuale di massa e CG. Le linee tratteggiate indicano le coordinate esatte. L'aeromobile può operare in sicurezza solo se il punto si trova all'interno dell'area ombreggiata.",
  },

  results: {
    totalWeight: "Massa totale:",
    centerOfGravity: "Centro di gravità:",
    ok: "OK",
    overweight: "MASSA ECCESSIVA",
    cgOutOfLimits: "FUORI LIMITI",
    readyForTakeoff: "✅ AEROMOBILE PRONTO AL DECOLLO",
    readyDetail: "Massa e centraggio entro i limiti",
    notFitForTakeoff: "⚠️ NON IDONEO AL DECOLLO",
    overweightDetail: "Massa superata. ",
    cgOutDetail: "Centro di gravità fuori limiti.",
  },

  safety: {
    title: "Avvisi di sicurezza",
    weightUsage: "Utilizzo della massa:",
    cgMargin: "Margine del CG:",
    weightNearLimit: (/** @type {string|number} */ pct) =>
      `Massa al ${pct}% del massimo consentito`,
    cgNearForward: (/** @type {string|number} */ margin, /** @type {string} */ unit = '"') =>
      `Centro di gravità molto vicino al limite anteriore (margine di ${margin}${unit})`,
    cgNearAft: (/** @type {string|number} */ margin, /** @type {string} */ unit = '"') =>
      `Centro di gravità molto vicino al limite posteriore (margine di ${margin}${unit})`,
    reduceWeight: (/** @type {string|number} */ value, /** @type {string} */ unit = "lbs") =>
      `Valuta di ridurre la massa di ${value} ${unit} per un margine di sicurezza maggiore`,
    dataPartial: "Dati verificati parzialmente - conferma con la documentazione ufficiale",
    dataEstimated: "Dati stimati - conferma con la documentazione ufficiale",
  },

  aircraftInfo: {
    emptyWeight: (/** @type {string|number} */ value, /** @type {string} */ unit = "lbs") =>
      `Massa a vuoto: ${value} ${unit}`,
    maxWeight: (/** @type {string|number} */ value, /** @type {string} */ unit = "lbs") =>
      `Massa massima: ${value} ${unit}`,
    cgLimits: (
      /** @type {string|number} */ forward,
      /** @type {string|number} */ aft,
      /** @type {string} */ unit = '"'
    ) => `Limiti del CG: ${forward}${unit} - ${aft}${unit}`,
    production: "Produzione:",
    productionDetail: (/** @type {string|number} */ years, /** @type {string|number} */ total) =>
      `${years} (${total} esemplari costruiti)`,
    engines: "Motori:",
    manufacturer: "Costruttore attuale:",
    dataReliability: "Affidabilità dei dati:",
    reliabilityVerified: "Verificati",
    reliabilityPartial: "Parziali",
    reliabilityEstimated: "Stimati",
  },

  stations: {
    pilot: "Pilota",
    copilot: "Copilota",
    frontPassenger: "Passeggero anteriore",
    passenger1: "Passeggero 1",
    passenger2: "Passeggero 2",
    passenger3: "Passeggero 3",
    passenger4: "Passeggero 4",
    passenger5: "Passeggero 5",
    passenger6: "Passeggero 6",
    passenger7: "Passeggero 7",
    passenger8: "Passeggero 8",
    passenger9: "Passeggero 9",
    passenger10: "Passeggero 10",
    passenger11: "Passeggero 11",
    passenger12: "Passeggero 12",
    passenger13: "Passeggero 13",
    passenger14: "Passeggero 14",
    passenger15: "Passeggero 15",
    passenger16: "Passeggero 16",
    passenger17: "Passeggero 17",
    passenger18: "Passeggero 18",
    passenger19: "Passeggero 19",
    patient: "Paziente (barella)",
    medicalEquipment: "Attrezzatura medica",
    rearPassenger1: "Passeggero posteriore 1",
    rearPassenger2: "Passeggero posteriore 2",
    baggage: "Bagagli",
    baggage1: "Bagagli 1",
    baggage2: "Bagagli 2",
    baggageArea1: "Vano bagagli 1",
    baggageArea2: "Vano bagagli 2",
    baggageExtension: "Estensione vano bagagli",
    fuel: "Carburante",
  },

  fuelConversions: {
    title: "Conversioni rapide del carburante",
    boxes: {
      l: "LITRI",
      usGal: "GAL US",
      impGal: "GAL IMP.",
      lb: "LIBBRE",
      kg: "CHILI",
    },
    // Plain text with placeholders: the guide page passes it to its island as a prop
    diagramNote: "{fuel} {density} kg/L · lungo la freccia ×, contro ÷",
    fuelDependent:
      "I fattori evidenziati dipendono dal carburante; gli altri sono conversioni fisse tra unità.",
    units: {
      usGal: "gal US",
      impGal: "gal imp.",
      l: "L",
      lb: "lb",
      kg: "kg",
    },
    fuels: {
      avgas: "AVGAS (6,0 lb/gal US)",
      "jet-a": "Jet A (6,7 lb/gal US)",
    },
    amount: "Quantità",
    unit: "Unità",
    fuel: "Carburante",
    result: "Equivale a",
  },

  standardWeights: {
    title: "Masse standard",
    description:
      "Valori per i pulsanti rapidi di equipaggio e passeggeri. Usa quelli del manuale operativo del tuo operatore.",
    crew: "Equipaggio",
    adult: "Adulto",
    child: "Bambino",
    apply: (
      /** @type {string} */ kind,
      /** @type {string} */ weight,
      /** @type {string} */ station
    ) => `Carica ${kind} (${weight}): ${station}`,
  },

  units: {
    label: "Unità",
    imperial: "Imperiali (lbs, in, gal)",
    metric: "Metriche (kg, mm, L)",
    stationLabel: (/** @type {string} */ label, /** @type {string} */ unit) => `${label} (${unit})`,
    stationLabelMax: (
      /** @type {string} */ label,
      /** @type {string} */ unit,
      /** @type {string|number} */ max
    ) => `${label} (${unit}, max ${max})`,
    combinedMax: (
      /** @type {string} */ stations,
      /** @type {string|number} */ max,
      /** @type {string} */ unit
    ) => `Massimo combinato di ${stations}: ${max} ${unit}`,
    fuelInputMode: "Inserisci il carburante per",
    byWeight: "Massa",
    byVolume: "Volume",
    fuelEquivalent: (/** @type {string} */ value) => `Equivale a ${value}`,
    fuelDensityNote: (/** @type {string} */ fuel, /** @type {string} */ density) =>
      `Densità ${fuel}: ${density}`,
    millimeters: "millimetri",
    kilograms: "chilogrammi",
    axisNoteMetric: "Braccio del C.G. - mm dietro il datum STA 0.0",
  },

  dataSources: {
    title: "Riferimenti ufficiali e fonti",
    lastUpdated: "Ultimo aggiornamento:",
    verifiedSources: "Fonti verificate:",
    pendingVerification: "⚠️ In attesa di verifica:",
    aircraftSpecificTitle: "⚠️ Dati specifici dell'aeromobile",
    basedOn: "Esempio basato su:",
    disclaimerLabel: "Importante:",
    disclaimer:
      "Per i calcoli operativi di massa e centraggio consulta sempre la documentazione ufficiale specifica del tuo aeromobile. Questo strumento è solo un riferimento generale.",
  },

  chart: {
    title: (/** @type {string} */ tcds) => `Inviluppo del CG — ${tcds}`,
    axisNote: "Braccio del C.G. - Pollici dietro il datum STA 0.0",
    tooltipTitle: "Informazioni sul punto",
    tooltipCg: (/** @type {string|number} */ value, /** @type {string} */ unit = '"') =>
      `CG: braccio ${value}${unit}`,
    tooltipWeight: (/** @type {string|number} */ value, /** @type {string} */ unit = "lbs") =>
      `Massa: ${value} ${unit}`,
    envelopeLimit: "Limite dell'inviluppo",
    operatingPoint: "Punto operativo",
    xUnit: "pollici",
    yUnit: "libbre",
    loadingPath: "Percorso di carico",
    loadingPathToggle: "Mostra il percorso di carico",
    loadingPathHint:
      "La linea grigia mostra come si sposta il CG aggiungendo ogni stazione, dalla massa a vuoto al decollo. La linea arancione è il consumo di carburante in volo.",
    emptyPoint: "Massa a vuoto",
    addedStation: (
      /** @type {string} */ label,
      /** @type {string|number} */ weight,
      /** @type {string} */ unit = "lbs"
    ) => `+ ${label} (${weight} ${unit})`,
    loadError:
      "Impossibile caricare il grafico dell'inviluppo. I calcoli e gli avvisi restano validi.",
    retry: "Riprova",
  },

  flightPhases: {
    title: "Fasi del volo",
    fuelBurnLabel: "Consumo di carburante previsto",
    fuelBurnPlaceholder: "800",
    taxiFuelLabel: "Carburante per messa in moto e rullaggio",
    taxiFuelPlaceholder: "0",
    taxiFuelHint:
      "Viene sottratto dal carburante imbarcato (massa e momento) per ottenere il decollo.",
    fuelLoaded: (/** @type {string|number} */ value, unit = "lbs") =>
      `Carburante imbarcato: ${value} ${unit}`,
    noFuelStation: "Questo aeromobile non ha una stazione carburante definita",
    phase: "Fase",
    weight: "Massa",
    cg: "CG",
    status: "Stato",
    ramp: "Rampa (prima del rullaggio)",
    takeoff: "Decollo",
    landing: "Atterraggio",
    zeroFuel: "Senza carburante (ZFW)",
    inEnvelope: "OK",
    outOfEnvelope: "FUORI",
    readyForLanding: "✅ ATTERRAGGIO ENTRO I LIMITI",
    landingOkDetail: "Massa e centraggio all'atterraggio entro i limiti",
    notFitForLanding: "⚠️ ATTERRAGGIO FUORI LIMITI",
    overMaxLandingWeight: (/** @type {string|number} */ value, unit = "lbs") =>
      `La massa all'atterraggio supera il massimo (${value} ${unit})`,
    overMaxZeroFuelWeight: (/** @type {string|number} */ value, unit = "lbs") =>
      `La massa senza carburante supera il massimo (${value} ${unit})`,
    landingOutOfEnvelope: "Centro di gravità all'atterraggio fuori dall'inviluppo",
    zeroFuelOutOfEnvelope: "Centro di gravità senza carburante fuori dall'inviluppo",
    overMaxRampWeight: (/** @type {string|number} */ value, unit = "lbs") =>
      `La massa in rampa supera il massimo (${value} ${unit})`,
    taxiExceedsFuel: (
      /** @type {string|number} */ taxi,
      /** @type {string|number} */ loaded,
      unit = "lbs"
    ) =>
      `Il carburante di rullaggio (${taxi} ${unit}) supera il carburante imbarcato (${loaded} ${unit})`,
    burnExceedsFuel: (
      /** @type {string|number} */ burn,
      /** @type {string|number} */ loaded,
      unit = "lbs"
    ) =>
      `Il consumo previsto (${burn} ${unit}) supera il carburante a bordo al decollo (${loaded} ${unit})`,
    chartLanding: "Atterraggio",
    chartZeroFuel: "Senza carburante",
    chartBurnPath: "Consumo carburante",
    cgLeavesEnvelopeInFlight: (/** @type {string|number} */ burned, unit = "lbs") =>
      `Il CG esce dall'inviluppo in volo, dopo aver consumato circa ${burned} ${unit} di carburante`,
    fuelBelowReserve: (
      /** @type {string|number} */ remaining,
      /** @type {string|number} */ reserve,
      unit = "lbs"
    ) =>
      `Carburante all'atterraggio (${remaining} ${unit}) inferiore alla riserva di riferimento (${reserve} ${unit}): verifica la riserva richiesta per il tuo volo`,
  },

  margins: {
    title: "Margini di carico",
    payloadAvailable: "Carico ancora disponibile:",
    overBy: (/** @type {string|number} */ value, /** @type {string} */ unit = "lbs") =>
      `Superato di ${value} ${unit}`,
    extraFuel: "Carburante che puoi ancora imbarcare:",
    limitedByNote: (/** @type {string} */ limit) => `limitato da ${limit}`,
    limitedBy: {
      tank: "capacità del serbatoio",
      weight: "massa massima al decollo",
      ramp: "massa massima di rampa",
      landing: "massa massima all'atterraggio",
      envelope: "inviluppo del CG",
    },
    fuelAtLanding: "Carburante all'atterraggio:",
    stationOverMax: (
      /** @type {string} */ station,
      /** @type {string|number} */ value,
      /** @type {string|number} */ max,
      /** @type {string} */ unit = "lbs"
    ) => `${station}: ${value} ${unit} supera il massimo della stazione (${max} ${unit})`,
    combinedOverMax: (
      /** @type {string} */ stations,
      /** @type {string|number} */ value,
      /** @type {string|number} */ max,
      /** @type {string} */ unit = "lbs"
    ) => `${stations}: ${value} ${unit} in totale supera il massimo combinato (${max} ${unit})`,
  },

  savedLoads: {
    title: "Carichi salvati",
    description:
      "Salva i carichi che voli più spesso (solista, doppio comando, cabina piena) e applicali con un tocco. Ricontrolla ogni voce prima di ogni volo.",
    nameLabel: "Nome del carico",
    namePlaceholder: "Istruzione doppio comando",
    save: "Salva il carico attuale",
    empty: "Non hai ancora salvato carichi per questo aeromobile.",
    listLabel: "Carichi salvati di questo aeromobile",
    detail: (/** @type {string} */ weight) => `${weight} caricati`,
    apply: (/** @type {string} */ name) => `Applica ${name}`,
    remove: (/** @type {string} */ name) => `Elimina ${name}`,
    errors: {
      nameRequired: "Inserisci un nome per il carico.",
      nothingToSave: "Inserisci almeno un peso prima di salvare.",
    },
  },

  advice: {
    title: "Come rientrare nei limiti",
    cgForward: (/** @type {string|number} */ value, /** @type {string} */ unit = '"') =>
      `Il CG è ${value}${unit} davanti al limite per questa massa.`,
    cgAft: (/** @type {string|number} */ value, /** @type {string} */ unit = '"') =>
      `Il CG è ${value}${unit} dietro al limite per questa massa.`,
    overweight: (/** @type {string|number} */ value, /** @type {string} */ unit = "lbs") =>
      `La massa al decollo supera il massimo di ${value} ${unit}.`,
    remove: (
      /** @type {string|number} */ value,
      /** @type {string} */ unit,
      /** @type {string} */ station
    ) => `Togliere ${value} ${unit} da ${station}`,
    add: (
      /** @type {string|number} */ value,
      /** @type {string} */ unit,
      /** @type {string} */ station
    ) => `Aggiungere ${value} ${unit} in ${station}`,
    move: (
      /** @type {string|number} */ value,
      /** @type {string} */ unit,
      /** @type {string} */ from,
      /** @type {string} */ to
    ) => `Spostare ${value} ${unit} da ${from} a ${to}`,
    none: "Nessuna singola modifica a bagagli o carburante risolve: ridistribuisci il carico e ricontrolla.",
    note: "Ogni opzione da sola riporta il decollo nei limiti. Sono solo aritmetiche: verifica l'atterraggio e il tuo POH.",
  },

  customAircraft: {
    title: "I miei aeromobili (per marche)",
    description:
      "Inserisci la massa a vuoto e il braccio dal Weight & Balance Report del tuo aeromobile. Inviluppo, stazioni e limiti provengono dal modello base.",
    baseModelLabel: "Modello base",
    registrationLabel: "Marche",
    registrationPlaceholder: "I-ABCD",
    emptyWeightLabel: "Massa a vuoto",
    emptyArmLabel: "Braccio della massa a vuoto",
    save: "Salva aeromobile",
    empty: "Non hai ancora salvato nessun aeromobile.",
    listLabel: "Aeromobili salvati",
    recordDetail: (/** @type {string} */ weight, /** @type {string} */ arm) => `${weight} @ ${arm}`,
    remove: (/** @type {string} */ registration) => `Elimina ${registration}`,
    sourceDocument: "Weight & Balance Report dell'aeromobile (dati inseriti dall'utente)",
    specificWarning:
      "Massa a vuoto e braccio inseriti dall'utente dal Weight & Balance Report di questo aeromobile. Inviluppo, stazioni e limiti provengono dal modello base: verificali con il POH del tuo aeromobile.",
    errors: {
      registrationRequired: "Inserisci le marche.",
      registrationInvalid:
        "Marche non valide (solo lettere, cifre e trattini, da 2 a 10 caratteri).",
      baseModelUnknown: "Seleziona un modello base.",
      emptyWeightInvalid: "Inserisci una massa a vuoto maggiore di 0.",
      emptyWeightAboveMax: "La massa a vuoto deve essere inferiore alla massa massima del modello.",
      emptyArmInvalid: "Inserisci un braccio maggiore di 0.",
    },
  },

  share: {
    button: "Condividi",
    buttonLabel: "Condividi un link a questo calcolo",
    copied: "Link copiato",
    copyFailed: "Impossibile copiare il link",
    showQr: "Mostra QR",
    hideQr: "Nascondi QR",
    qrAlt: "Codice QR con il link a questo calcolo",
    qrFailed: "Impossibile generare il codice QR",
    shareTitle: (/** @type {string} */ aircraftName) => `Massa e centraggio: ${aircraftName}`,
    loaded: "È stato caricato un calcolo condiviso.",
    conflict:
      "Il link contiene un aeromobile le cui marche hai già salvato con una massa a vuoto o un braccio diversi. Non è stato caricato per non sovrascrivere i tuoi dati.",
    invalid: "Il link condiviso non è valido o è incompleto.",
    dismiss: "Chiudi avviso",
  },

  errorBoundary: {
    title: "Qualcosa è andato storto",
    description:
      "Si è verificato un errore imprevisto nell'applicazione. Puoi riprovare o ricaricare la pagina. Se il problema persiste, prova a cancellare i dati salvati del browser.",
    retry: "Riprova",
  },

  fleet: {
    shareTitle: "Condividi la flotta (istruttori e scuole)",
    shareDescription:
      "Crea un link con i tuoi aeromobili per marche, così i tuoi allievi possono importarli sul loro dispositivo. Vengono condivisi solo modello base, marche, massa a vuoto e braccio.",
    schoolNameLabel: "Scuola o aeroclub (facoltativo)",
    schoolNamePlaceholder: "Aeroclub ...",
    shareButton: "Condividi flotta",
    shareEmpty: "Salva almeno un aeromobile per marche per condividere la tua flotta.",
    truncated: (/** @type {number} */ max) => `Sono inclusi solo i primi ${max} aeromobili.`,
    copied: "Link della flotta copiato negli appunti.",
    shared: "Link della flotta condiviso.",
    copyFailed: "Impossibile copiare automaticamente. Copia il link:",
    linkLabel: "Link della flotta",
    importTitle: "Importa flotta",
    importFrom: (/** @type {string} */ name) => `${name} ha condiviso con te la sua flotta.`,
    importAnonymous: "Qualcuno ha condiviso con te una flotta di aeromobili.",
    importListLabel: "Aeromobili da importare",
    overwriteNote:
      "Se hai già salvato alcune di queste marche, i loro dati verranno sostituiti da quelli del link.",
    willOverwrite: "Sostituisce quello salvato",
    verifyNote:
      "Prima del volo verifica massa a vuoto e braccio con il Weight & Balance Report di ciascun aeromobile.",
    importButton: (/** @type {number} */ count) =>
      count === 1 ? "Importa 1 aeromobile" : `Importa ${count} aeromobili`,
    dismiss: "Ignora",
    imported: (/** @type {number} */ count) =>
      count === 1 ? "1 aeromobile importato." : `${count} aeromobili importati.`,
    invalidLink: "Il link della flotta non è valido o è danneggiato.",
    close: "Chiudi",
  },

  footer: {
    madeBy: "Realizzato da",
    sourceCode: "Open source: lascia una ⭐ su GitHub",
    fleetHint: "Sei un istruttore o una scuola di volo? Condividi la tua flotta",
    disclaimer:
      "Questo è un ausilio: il POH/AFM e il Weight & Balance Report del tuo aeromobile sono il riferimento ufficiale. Controlla sempre i risultati.",
    version: (/** @type {string} */ version) => `Versione ${version}`,
    guidesLink: "Guide su massa e centraggio",
  },

  loadSheet: {
    formTitle: "Foglio di carico (stampa / PDF)",
    formDescription:
      "Compila i dati del volo per stampare il foglio di massa e centraggio o salvarlo come PDF.",
    pilot: "Pilota in comando",
    registration: "Marche dell'aeromobile",
    date: "Data",
    departure: "Partenza (ICAO)",
    destination: "Destinazione (ICAO)",
    icaoPlaceholder: "LIRF",
    remarks: "Note",
    printButton: "Stampa foglio di carico / Salva PDF",
    sheetTitle: "Foglio di carico — Massa e centraggio",
    aircraft: "Aeromobile",
    tcds: "TCDS",
    route: "Rotta",
    stationsTitle: "Distribuzione del carico",
    emptyStationsOmitted: (/** @type {number} */ count) =>
      count === 1
        ? "1 stazione senza carico non è elencata"
        : `${count} stazioni senza carico non sono elencate`,
    station: "Stazione",
    weight: "Massa",
    arm: "Braccio",
    moment: "Momento",
    emptyWeight: "Massa a vuoto (base)",
    total: "Totale al decollo",
    phasesTitle: "Fasi del volo",
    phase: "Condizione",
    cg: "CG",
    status: "Inviluppo",
    inEnvelope: "DENTRO",
    outOfEnvelope: "FUORI",
    plannedBurn: "Consumo di carburante previsto",
    rampTotal: "Totale in rampa",
    taxiFuel: "Carburante di rullaggio",
    limitsTitle: "Limiti",
    maxTakeoffWeight: "Massa massima al decollo",
    maxLandingWeight: "Massa massima all'atterraggio",
    maxZeroFuelWeight: "Massa massima senza carburante",
    maxRampWeight: "Massa massima di rampa",
    cgLimits: "Limiti del CG (ant. / post.)",
    takeoffOk: "Decollo entro i limiti",
    takeoffNotOk: "DECOLLO FUORI LIMITI",
    warningsTitle: "Avvisi di sicurezza",
    noWarnings: "Nessun avviso.",
    envelopeTitle: "Inviluppo del CG",
    dataTitle: "Affidabilità dei dati e fonti",
    reliability: "Affidabilità:",
    pending: "In attesa di verifica:",
    remarksTitle: "Note",
    signature: "Firma del pilota in comando",
    generatedBy: "Generato con CheckCG",
    disclaimer:
      "Strumento solo di riferimento. Il manuale di volo dell'aeromobile (POH/AFM) e il rapporto di massa e centraggio prevalgono su questo foglio.",
  },
}
