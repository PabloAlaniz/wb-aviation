/**
 * UI messages in English.
 * Mirrors the structure (and parameter signatures) of es.js.
 */
export const en = {
  app: {
    title: (/** @type {string} */ aircraftName) => `${aircraftName} - Weight & Balance`,
    subtitle: (/** @type {string} */ tcds) => `Weight and balance calculation based on ${tcds}`,
    aircraftCardTitle: "Aircraft Data",
    aircraftCardDescription: "Select the aircraft type and enter the weights",
    aircraftSelectLabel: "Aircraft Type",
    aircraftSelectPlaceholder: "Select an aircraft",
    aircraftGroups: {
      light: "Light aircraft (up to 5 seats)",
      multi: "Aircraft with 6 or more seats",
      custom: "My aircraft",
    },
    requestAircraft: "Missing your aircraft? Request it on GitHub",
    clearWeights: "Clear weights",
    resultsCardTitle: "Calculation Results",
    resultsCardDescription: "Total weight and center of gravity",
    envelopeSectionTitle: "Center of Gravity Envelope",
    envelopeCaption:
      "The black dot shows the current weight and CG condition. The dashed lines indicate the exact coordinates. The aircraft is safe to operate only if the dot is inside the shaded area.",
  },

  results: {
    totalWeight: "Total Weight:",
    centerOfGravity: "Center of Gravity:",
    ok: "OK",
    overweight: "OVERWEIGHT",
    cgOutOfLimits: "OUT OF LIMITS",
    readyForTakeoff: "✅ AIRCRAFT READY FOR TAKEOFF",
    readyDetail: "Weight and balance within limits",
    notFitForTakeoff: "⚠️ NOT FIT FOR TAKEOFF",
    overweightDetail: "Weight exceeded. ",
    cgOutDetail: "Center of gravity out of limits.",
  },

  safety: {
    title: "Safety Alerts",
    weightUsage: "Weight usage:",
    cgMargin: "CG margin:",
    weightNearLimit: (/** @type {string|number} */ pct) =>
      `Weight at ${pct}% of the maximum allowed`,
    cgNearForward: (/** @type {string|number} */ margin, /** @type {string} */ unit = '"') =>
      `Center of gravity very close to the forward limit (${margin}${unit} margin)`,
    cgNearAft: (/** @type {string|number} */ margin, /** @type {string} */ unit = '"') =>
      `Center of gravity very close to the aft limit (${margin}${unit} margin)`,
    reduceWeight: (/** @type {string|number} */ value, /** @type {string} */ unit = "lbs") =>
      `Consider reducing weight by ${value} ${unit} for a greater safety margin`,
    dataPartial: "Partially verified data - confirm with official documentation",
    dataEstimated: "Estimated data - confirm with official documentation",
  },

  aircraftInfo: {
    emptyWeight: (/** @type {string|number} */ value, /** @type {string} */ unit = "lbs") =>
      `Empty weight: ${value} ${unit}`,
    maxWeight: (/** @type {string|number} */ value, /** @type {string} */ unit = "lbs") =>
      `Max weight: ${value} ${unit}`,
    cgLimits: (
      /** @type {string|number} */ forward,
      /** @type {string|number} */ aft,
      /** @type {string} */ unit = '"'
    ) => `CG limits: ${forward}${unit} - ${aft}${unit}`,
    production: "Production:",
    productionDetail: (/** @type {string|number} */ years, /** @type {string|number} */ total) =>
      `${years} (${total} built)`,
    engines: "Engines:",
    manufacturer: "Current manufacturer:",
    dataReliability: "Data reliability:",
    reliabilityVerified: "Verified",
    reliabilityPartial: "Partial",
    reliabilityEstimated: "Estimated",
  },

  stations: {
    pilot: "Pilot",
    copilot: "Copilot",
    frontPassenger: "Front passenger",
    passenger1: "Passenger 1",
    passenger2: "Passenger 2",
    passenger3: "Passenger 3",
    passenger4: "Passenger 4",
    passenger5: "Passenger 5",
    passenger6: "Passenger 6",
    passenger7: "Passenger 7",
    passenger8: "Passenger 8",
    passenger9: "Passenger 9",
    passenger10: "Passenger 10",
    passenger11: "Passenger 11",
    passenger12: "Passenger 12",
    passenger13: "Passenger 13",
    passenger14: "Passenger 14",
    passenger15: "Passenger 15",
    passenger16: "Passenger 16",
    passenger17: "Passenger 17",
    passenger18: "Passenger 18",
    passenger19: "Passenger 19",
    patient: "Patient (stretcher)",
    medicalEquipment: "Medical equipment",
    rearPassenger1: "Rear passenger 1",
    rearPassenger2: "Rear passenger 2",
    baggage: "Baggage",
    baggage1: "Baggage 1",
    baggage2: "Baggage 2",
    baggageArea1: "Baggage area 1",
    baggageArea2: "Baggage area 2",
    baggageExtension: "Baggage extension",
    fuel: "Fuel",
  },

  fuelConversions: {
    title: "Quick fuel conversions",
    boxes: {
      l: "LITERS",
      usGal: "US GAL",
      impGal: "IMP. GAL",
      lb: "POUNDS",
      kg: "KILOGRAMS",
    },
    // Plain text with placeholders: the guide page passes it to its island as a prop
    diagramNote: "{fuel} {density} kg/L · along the arrow ×, against it ÷",
    fuelDependent: "Highlighted factors depend on the fuel; the rest are fixed unit conversions.",
    units: {
      usGal: "US gal",
      impGal: "imp. gal",
      l: "L",
      lb: "lb",
      kg: "kg",
    },
    fuels: {
      avgas: "AVGAS (6.0 lb/US gal)",
      "jet-a": "Jet A (6.7 lb/US gal)",
    },
    amount: "Amount",
    unit: "Unit",
    fuel: "Fuel",
    result: "Equals",
  },

  standardWeights: {
    title: "Standard weights",
    description:
      "Values for the quick crew and passenger buttons. Use the ones in your operator's operations manual.",
    crew: "Crew",
    adult: "Adult",
    child: "Child",
    apply: (
      /** @type {string} */ kind,
      /** @type {string} */ weight,
      /** @type {string} */ station
    ) => `Load ${kind} (${weight}): ${station}`,
  },

  units: {
    label: "Units",
    imperial: "Imperial (lbs, in, gal)",
    metric: "Metric (kg, mm, L)",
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
    ) => `Combined maximum for ${stations}: ${max} ${unit}`,
    fuelInputMode: "Enter fuel by",
    byWeight: "Weight",
    byVolume: "Volume",
    fuelEquivalent: (/** @type {string} */ value) => `Equivalent to ${value}`,
    fuelDensityNote: (/** @type {string} */ fuel, /** @type {string} */ density) =>
      `${fuel} density: ${density}`,
    millimeters: "millimeters",
    kilograms: "kilograms",
    axisNoteMetric: "C.G. Arm - mm aft of Datum STA 0.0",
  },

  dataSources: {
    title: "Official References and Sources",
    lastUpdated: "Last updated:",
    verifiedSources: "Verified sources:",
    pendingVerification: "⚠️ Pending verification:",
    aircraftSpecificTitle: "⚠️ Aircraft-Specific Data",
    basedOn: "Example based on:",
    disclaimerLabel: "Important:",
    disclaimer:
      "Always consult the official documentation specific to your aircraft for operational weight and balance calculations. This tool is for general reference only.",
  },

  chart: {
    title: (/** @type {string} */ tcds) => `CG Envelope — ${tcds}`,
    axisNote: "C.G. Arm - Inches aft of Datum STA 0.0",
    tooltipTitle: "Point Information",
    tooltipCg: (/** @type {string|number} */ value, /** @type {string} */ unit = '"') =>
      `CG: ${value}${unit} Arm`,
    tooltipWeight: (/** @type {string|number} */ value, /** @type {string} */ unit = "lbs") =>
      `Weight: ${value} ${unit}`,
    envelopeLimit: "Envelope Limit",
    operatingPoint: "Operating Point",
    xUnit: "inches",
    yUnit: "pounds",
    loadingPath: "Loading path",
    loadingPathToggle: "Show the loading path",
    loadingPathHint:
      "The grey line shows how the CG moves as each station is added, from empty weight to takeoff. The orange line is the fuel burned in flight.",
    emptyPoint: "Empty weight",
    addedStation: (
      /** @type {string} */ label,
      /** @type {string|number} */ weight,
      /** @type {string} */ unit = "lbs"
    ) => `+ ${label} (${weight} ${unit})`,
    loadError:
      "The envelope chart could not be loaded. The calculations and alerts are still valid.",
    retry: "Retry",
  },

  flightPhases: {
    title: "Flight phases",
    fuelBurnLabel: "Planned fuel burn",
    fuelBurnPlaceholder: "800",
    taxiFuelLabel: "Start and taxi fuel",
    taxiFuelPlaceholder: "0",
    taxiFuelHint:
      "Subtracted from the fuel loaded (weight and moment) to get the takeoff condition.",
    fuelLoaded: (/** @type {string|number} */ value, unit = "lbs") =>
      `Fuel loaded: ${value} ${unit}`,
    noFuelStation: "This aircraft has no fuel station defined",
    phase: "Phase",
    weight: "Weight",
    cg: "CG",
    status: "Status",
    ramp: "Ramp (before taxi)",
    takeoff: "Takeoff",
    landing: "Landing",
    zeroFuel: "Zero fuel (ZFW)",
    inEnvelope: "OK",
    outOfEnvelope: "OUT",
    readyForLanding: "✅ LANDING WITHIN LIMITS",
    landingOkDetail: "Landing weight and balance within limits",
    notFitForLanding: "⚠️ LANDING OUT OF LIMITS",
    overMaxLandingWeight: (/** @type {string|number} */ value, unit = "lbs") =>
      `Landing weight exceeds the maximum (${value} ${unit})`,
    overMaxZeroFuelWeight: (/** @type {string|number} */ value, unit = "lbs") =>
      `Zero-fuel weight exceeds the maximum (${value} ${unit})`,
    landingOutOfEnvelope: "Landing center of gravity outside the envelope",
    zeroFuelOutOfEnvelope: "Zero-fuel center of gravity outside the envelope",
    overMaxRampWeight: (/** @type {string|number} */ value, unit = "lbs") =>
      `Ramp weight exceeds the maximum (${value} ${unit})`,
    taxiExceedsFuel: (
      /** @type {string|number} */ taxi,
      /** @type {string|number} */ loaded,
      unit = "lbs"
    ) => `Taxi fuel (${taxi} ${unit}) exceeds the fuel loaded (${loaded} ${unit})`,
    burnExceedsFuel: (
      /** @type {string|number} */ burn,
      /** @type {string|number} */ loaded,
      unit = "lbs"
    ) => `Planned burn (${burn} ${unit}) exceeds the fuel on board at takeoff (${loaded} ${unit})`,
    chartLanding: "Landing",
    chartZeroFuel: "Zero fuel",
    chartBurnPath: "Fuel burn",
    cgLeavesEnvelopeInFlight: (/** @type {string|number} */ burned, unit = "lbs") =>
      `The CG leaves the envelope in flight, after burning about ${burned} ${unit} of fuel`,
    fuelBelowReserve: (
      /** @type {string|number} */ remaining,
      /** @type {string|number} */ reserve,
      unit = "lbs"
    ) =>
      `Fuel at landing (${remaining} ${unit}) is below the reference reserve (${reserve} ${unit}): check the reserve your flight requires`,
  },

  margins: {
    title: "Load margins",
    payloadAvailable: "Payload still available:",
    overBy: (/** @type {string|number} */ value, /** @type {string} */ unit = "lbs") =>
      `Over by ${value} ${unit}`,
    extraFuel: "Fuel you can still add:",
    limitedByNote: (/** @type {string} */ limit) => `limited by ${limit}`,
    limitedBy: {
      tank: "tank capacity",
      weight: "max takeoff weight",
      ramp: "max ramp weight",
      landing: "max landing weight",
      envelope: "the CG envelope",
    },
    fuelAtLanding: "Fuel at landing:",
    stationOverMax: (
      /** @type {string} */ station,
      /** @type {string|number} */ value,
      /** @type {string|number} */ max,
      /** @type {string} */ unit = "lbs"
    ) => `${station}: ${value} ${unit} exceeds the station maximum (${max} ${unit})`,
    combinedOverMax: (
      /** @type {string} */ stations,
      /** @type {string|number} */ value,
      /** @type {string|number} */ max,
      /** @type {string} */ unit = "lbs"
    ) => `${stations}: ${value} ${unit} in total exceeds the combined maximum (${max} ${unit})`,
  },

  savedLoads: {
    title: "Saved loads",
    description:
      "Save the loads you fly often (solo, dual, full cabin) and apply them in one tap. Review every item before each flight.",
    nameLabel: "Load name",
    namePlaceholder: "Dual instruction",
    save: "Save current load",
    empty: "No saved loads for this aircraft yet.",
    listLabel: "Saved loads for this aircraft",
    detail: (/** @type {string} */ weight) => `${weight} loaded`,
    apply: (/** @type {string} */ name) => `Apply ${name}`,
    remove: (/** @type {string} */ name) => `Delete ${name}`,
    errors: {
      nameRequired: "Enter a name for the load.",
      nothingToSave: "Enter at least one weight before saving.",
    },
  },

  advice: {
    title: "How to get back within limits",
    cgForward: (/** @type {string|number} */ value, /** @type {string} */ unit = '"') =>
      `The CG is ${value}${unit} forward of the limit for this weight.`,
    cgAft: (/** @type {string|number} */ value, /** @type {string} */ unit = '"') =>
      `The CG is ${value}${unit} aft of the limit for this weight.`,
    overweight: (/** @type {string|number} */ value, /** @type {string} */ unit = "lbs") =>
      `The takeoff weight is ${value} ${unit} over the maximum.`,
    remove: (
      /** @type {string|number} */ value,
      /** @type {string} */ unit,
      /** @type {string} */ station
    ) => `Remove ${value} ${unit} from ${station}`,
    add: (
      /** @type {string|number} */ value,
      /** @type {string} */ unit,
      /** @type {string} */ station
    ) => `Add ${value} ${unit} to ${station}`,
    move: (
      /** @type {string|number} */ value,
      /** @type {string} */ unit,
      /** @type {string} */ from,
      /** @type {string} */ to
    ) => `Move ${value} ${unit} from ${from} to ${to}`,
    none: "No single change to baggage or fuel fixes it: redistribute the load and check again.",
    note: "Each option alone brings the takeoff back within limits. They are arithmetic only: check the landing and your POH.",
  },

  customAircraft: {
    title: "My aircraft (by registration)",
    description:
      "Enter the empty weight and arm from your aircraft's Weight & Balance Report. The envelope, stations and limits come from the base model.",
    baseModelLabel: "Base model",
    registrationLabel: "Registration",
    registrationPlaceholder: "N12345",
    emptyWeightLabel: "Empty weight",
    emptyArmLabel: "Empty weight arm",
    save: "Save aircraft",
    empty: "You haven't saved any aircraft yet.",
    listLabel: "Saved aircraft",
    recordDetail: (/** @type {string} */ weight, /** @type {string} */ arm) => `${weight} @ ${arm}`,
    remove: (/** @type {string} */ registration) => `Delete ${registration}`,
    sourceDocument: "Aircraft Weight & Balance Report (user-entered data)",
    specificWarning:
      "Empty weight and arm entered by the user from this aircraft's Weight & Balance Report. Envelope, stations and limits come from the base model: verify them against your aircraft's POH.",
    errors: {
      registrationRequired: "Enter the registration.",
      registrationInvalid:
        "Invalid registration (letters, digits and dashes only, 2 to 10 characters).",
      baseModelUnknown: "Select a base model.",
      emptyWeightInvalid: "Enter an empty weight greater than 0.",
      emptyWeightAboveMax: "Empty weight must be lower than the model's maximum weight.",
      emptyArmInvalid: "Enter an arm greater than 0.",
    },
  },

  share: {
    button: "Share",
    buttonLabel: "Share a link to this calculation",
    copied: "Link copied",
    copyFailed: "Couldn't copy the link",
    showQr: "Show QR",
    hideQr: "Hide QR",
    qrAlt: "QR code with the link to this calculation",
    qrFailed: "Couldn't generate the QR code",
    shareTitle: (/** @type {string} */ aircraftName) => `Weight & balance: ${aircraftName}`,
    loaded: "Loaded a shared calculation.",
    conflict:
      "The link includes an aircraft whose registration you already saved with a different empty weight or arm. It wasn't loaded so your data isn't overwritten.",
    invalid: "The shared link is invalid or incomplete.",
    dismiss: "Dismiss notice",
  },

  errorBoundary: {
    title: "Something went wrong",
    description:
      "An unexpected error occurred in the application. You can retry or reload the page. If the problem persists, try clearing the browser's saved data.",
    retry: "Retry",
  },

  fleet: {
    shareTitle: "Share fleet (instructors and schools)",
    shareDescription:
      "Create a link with your aircraft by registration so your students can import them on their device. Only base model, registration, empty weight and arm are shared.",
    schoolNameLabel: "School or flying club (optional)",
    schoolNamePlaceholder: "Flying club ...",
    shareButton: "Share fleet",
    shareEmpty: "Save at least one aircraft by registration to share your fleet.",
    truncated: (/** @type {number} */ max) => `Only the first ${max} aircraft are included.`,
    copied: "Fleet link copied to the clipboard.",
    shared: "Fleet link shared.",
    copyFailed: "Couldn't copy automatically. Copy the link:",
    linkLabel: "Fleet link",
    importTitle: "Import fleet",
    importFrom: (/** @type {string} */ name) => `${name} shared their fleet with you.`,
    importAnonymous: "Someone shared an aircraft fleet with you.",
    importListLabel: "Aircraft to import",
    overwriteNote:
      "If you already saved any of these registrations, their data will be replaced with the link's.",
    willOverwrite: "Replaces saved one",
    verifyNote:
      "Check empty weight and arm against each aircraft's Weight & Balance Report before flying.",
    importButton: (/** @type {number} */ count) =>
      count === 1 ? "Import 1 aircraft" : `Import ${count} aircraft`,
    dismiss: "Dismiss",
    imported: (/** @type {number} */ count) =>
      count === 1 ? "Imported 1 aircraft." : `Imported ${count} aircraft.`,
    invalidLink: "The fleet link is invalid or damaged.",
    close: "Close",
  },

  footer: {
    madeBy: "Made by",
    sourceCode: "Open source: give it a ⭐ on GitHub",
    fleetHint: "Instructor or flight school? Share your fleet",
    disclaimer:
      "This is an aid: your aircraft's POH/AFM and Weight & Balance Report are the official reference. Always double-check the results.",
    version: (/** @type {string} */ version) => `Version ${version}`,
    guidesLink: "Weight and balance guides",
  },

  loadSheet: {
    formTitle: "Load sheet (print / PDF)",
    formDescription:
      "Fill in the flight details to print the weight and balance sheet or save it as a PDF.",
    pilot: "Pilot in command",
    registration: "Aircraft registration",
    date: "Date",
    departure: "Departure (ICAO)",
    destination: "Destination (ICAO)",
    icaoPlaceholder: "KJFK",
    remarks: "Remarks",
    printButton: "Print load sheet / Save PDF",
    sheetTitle: "Load sheet — Weight and balance",
    aircraft: "Aircraft",
    tcds: "TCDS",
    route: "Route",
    stationsTitle: "Load distribution",
    emptyStationsOmitted: (/** @type {number} */ count) =>
      count === 1
        ? "1 station without load is not listed"
        : `${count} stations without load are not listed`,
    station: "Station",
    weight: "Weight",
    arm: "Arm",
    moment: "Moment",
    emptyWeight: "Empty weight (basic)",
    total: "Takeoff total",
    phasesTitle: "Flight phases",
    phase: "Condition",
    cg: "CG",
    status: "Envelope",
    inEnvelope: "WITHIN",
    outOfEnvelope: "OUT",
    plannedBurn: "Planned fuel burn",
    rampTotal: "Ramp total",
    taxiFuel: "Start and taxi fuel",
    limitsTitle: "Limits",
    maxTakeoffWeight: "Max takeoff weight",
    maxLandingWeight: "Max landing weight",
    maxZeroFuelWeight: "Max zero-fuel weight",
    maxRampWeight: "Max ramp weight",
    cgLimits: "CG limits (fwd / aft)",
    takeoffOk: "Takeoff within limits",
    takeoffNotOk: "TAKEOFF OUT OF LIMITS",
    warningsTitle: "Safety warnings",
    noWarnings: "No warnings.",
    envelopeTitle: "CG envelope",
    dataTitle: "Data reliability and sources",
    reliability: "Reliability:",
    pending: "Pending verification:",
    remarksTitle: "Remarks",
    signature: "Pilot in command signature",
    generatedBy: "Generated with CheckCG",
    disclaimer:
      "Reference tool only. The aircraft's flight manual (POH/AFM) and weight and balance report take precedence over this sheet.",
  },
}
