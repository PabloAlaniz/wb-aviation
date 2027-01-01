/**
 * Mensajes de UI en español (idioma base).
 * Para agregar un idioma: copiar este archivo (p. ej. en.js), traducir los
 * valores y exportarlo desde src/i18n/index.js según el locale activo.
 * Los mensajes con parámetros son funciones que devuelven el string final.
 */
export const es = {
  app: {
    title: (/** @type {string} */ aircraftName) => `${aircraftName} - Peso y Centrado`,
    subtitle: (/** @type {string} */ tcds) => `Cálculo de peso y centrado basado en ${tcds}`,
    aircraftCardTitle: "Datos de la Aeronave",
    aircraftCardDescription: "Selecciona el tipo de avión e ingresa los pesos",
    aircraftSelectLabel: "Tipo de Aeronave",
    aircraftSelectPlaceholder: "Selecciona una aeronave",
    aircraftGroups: {
      light: "Aviones livianos (hasta 5 plazas)",
      multi: "Aviones de 6 plazas o más",
      custom: "Mis aeronaves",
    },
    requestAircraft: "¿No está tu avión? Pedilo en GitHub",
    clearWeights: "Limpiar pesos",
    resultsCardTitle: "Resultados del Cálculo",
    resultsCardDescription: "Peso total y centro de gravedad",
    envelopeSectionTitle: "Envolvente de Centro de Gravedad",
    envelopeCaption:
      "El punto negro muestra la condición actual de peso y CG. Las líneas punteadas indican las coordenadas exactas. La aeronave está segura para operar solo si el punto está dentro del área sombreada.",
  },

  results: {
    totalWeight: "Peso Total:",
    centerOfGravity: "Centro de Gravedad:",
    ok: "OK",
    overweight: "EXCESO",
    cgOutOfLimits: "FUERA DE LÍMITES",
    readyForTakeoff: "✅ AERONAVE LISTA PARA DESPEGUE",
    readyDetail: "Peso y centrado dentro de los límites",
    notFitForTakeoff: "⚠️ NO APTO PARA DESPEGUE",
    overweightDetail: "Peso excedido. ",
    cgOutDetail: "Centro de gravedad fuera de límites.",
  },

  safety: {
    title: "Alertas de Seguridad",
    weightUsage: "Uso de peso:",
    cgMargin: "Margen CG:",
    weightNearLimit: (/** @type {string|number} */ pct) => `Peso al ${pct}% del máximo permitido`,
    cgNearForward: (/** @type {string|number} */ margin, /** @type {string} */ unit = '"') =>
      `Centro de gravedad muy cerca del límite frontal (${margin}${unit} de margen)`,
    cgNearAft: (/** @type {string|number} */ margin, /** @type {string} */ unit = '"') =>
      `Centro de gravedad muy cerca del límite posterior (${margin}${unit} de margen)`,
    reduceWeight: (/** @type {string|number} */ value, /** @type {string} */ unit = "lbs") =>
      `Considerar reducir peso en ${value} ${unit} para mayor margen de seguridad`,
    dataPartial: "Datos parcialmente verificados - confirmar con documentación oficial",
    dataEstimated: "Datos estimados - confirmar con documentación oficial",
  },

  aircraftInfo: {
    emptyWeight: (/** @type {string|number} */ value, /** @type {string} */ unit = "lbs") =>
      `Peso vacío: ${value} ${unit}`,
    maxWeight: (/** @type {string|number} */ value, /** @type {string} */ unit = "lbs") =>
      `Peso máximo: ${value} ${unit}`,
    cgLimits: (
      /** @type {string|number} */ forward,
      /** @type {string|number} */ aft,
      /** @type {string} */ unit = '"'
    ) => `CG límites: ${forward}${unit} - ${aft}${unit}`,
    production: "Producción:",
    productionDetail: (/** @type {string|number} */ years, /** @type {string|number} */ total) =>
      `${years} (${total} fabricados)`,
    engines: "Motores:",
    manufacturer: "Fabricante actual:",
    dataReliability: "Confiabilidad de datos:",
    reliabilityVerified: "Verificado",
    reliabilityPartial: "Parcial",
    reliabilityEstimated: "Estimado",
  },

  stations: {
    pilot: "Piloto",
    copilot: "Copiloto",
    frontPassenger: "Acompañante",
    passenger1: "Pasajero 1",
    passenger2: "Pasajero 2",
    passenger3: "Pasajero 3",
    passenger4: "Pasajero 4",
    passenger5: "Pasajero 5",
    passenger6: "Pasajero 6",
    passenger7: "Pasajero 7",
    passenger8: "Pasajero 8",
    passenger9: "Pasajero 9",
    passenger10: "Pasajero 10",
    passenger11: "Pasajero 11",
    passenger12: "Pasajero 12",
    passenger13: "Pasajero 13",
    passenger14: "Pasajero 14",
    passenger15: "Pasajero 15",
    passenger16: "Pasajero 16",
    passenger17: "Pasajero 17",
    passenger18: "Pasajero 18",
    passenger19: "Pasajero 19",
    patient: "Paciente (camilla)",
    medicalEquipment: "Equipo médico",
    rearPassenger1: "Pasajero trasero 1",
    rearPassenger2: "Pasajero trasero 2",
    baggage: "Equipaje",
    baggage1: "Equipaje 1",
    baggage2: "Equipaje 2",
    baggageArea1: "Equipaje área 1",
    baggageArea2: "Equipaje área 2",
    baggageExtension: "Extensión de equipaje",
    fuel: "Combustible",
  },

  fuelConversions: {
    title: "Conversiones rápidas de combustible",
    boxes: {
      l: "LITROS",
      usGal: "GAL US",
      impGal: "GAL IMP.",
      lb: "LIBRAS",
      kg: "KILOS",
    },
    // Plain text with placeholders: the guide page passes it to its island as a prop
    diagramNote: "{fuel} {density} kg/L · con la flecha ×, en contra ÷",
    fuelDependent:
      "Los factores resaltados dependen del combustible; el resto son conversiones de unidades fijas.",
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
    amount: "Cantidad",
    unit: "Unidad",
    fuel: "Combustible",
    result: "Equivale a",
  },

  standardWeights: {
    title: "Pesos estándar",
    description:
      "Valores para los botones rápidos de tripulación y pasajeros. Usá los del manual de operaciones de tu operador.",
    crew: "Tripulante",
    adult: "Adulto",
    child: "Niño",
    apply: (
      /** @type {string} */ kind,
      /** @type {string} */ weight,
      /** @type {string} */ station
    ) => `Cargar ${kind} (${weight}): ${station}`,
  },

  units: {
    label: "Unidades",
    imperial: "Imperial (lbs, in, gal)",
    metric: "Métrico (kg, mm, L)",
    stationLabel: (/** @type {string} */ label, /** @type {string} */ unit) => `${label} (${unit})`,
    stationLabelMax: (
      /** @type {string} */ label,
      /** @type {string} */ unit,
      /** @type {string|number} */ max
    ) => `${label} (${unit}, máx ${max})`,
    combinedMax: (
      /** @type {string} */ stations,
      /** @type {string|number} */ max,
      /** @type {string} */ unit
    ) => `Máximo combinado de ${stations}: ${max} ${unit}`,
    fuelInputMode: "Ingresar combustible por",
    byWeight: "Peso",
    byVolume: "Volumen",
    fuelEquivalent: (/** @type {string} */ value) => `Equivale a ${value}`,
    fuelDensityNote: (/** @type {string} */ fuel, /** @type {string} */ density) =>
      `Densidad ${fuel}: ${density}`,
    millimeters: "milímetros",
    kilograms: "kilogramos",
    axisNoteMetric: "Brazo C.G. - mm detrás del Datum STA 0.0",
  },

  dataSources: {
    title: "Referencias y Fuentes Oficiales",
    lastUpdated: "Última actualización:",
    verifiedSources: "Fuentes verificadas:",
    pendingVerification: "⚠️ Pendiente de verificación:",
    aircraftSpecificTitle: "⚠️ Datos de Aeronave Específica",
    basedOn: "Ejemplo basado en:",
    disclaimerLabel: "Importante:",
    disclaimer:
      "Siempre consulte la documentación oficial específica de su aeronave para cálculos de peso y balance operacionales. Esta herramienta es de referencia general.",
  },

  chart: {
    title: (/** @type {string} */ tcds) => `Envolvente de CG — ${tcds}`,
    axisNote: "C.G. Arm - Inches aft of Datum STA 0.0",
    tooltipTitle: "Información del Punto",
    tooltipCg: (/** @type {string|number} */ value, /** @type {string} */ unit = '"') =>
      `CG: ${value}${unit} Arm`,
    tooltipWeight: (/** @type {string|number} */ value, /** @type {string} */ unit = "lbs") =>
      `Peso: ${value} ${unit}`,
    envelopeLimit: "Límite del Envolvente",
    operatingPoint: "Punto Operativo",
    xUnit: "inches",
    yUnit: "pounds",
    loadingPath: "Recorrido de carga",
    loadingPathToggle: "Mostrar el recorrido de carga",
    loadingPathHint:
      "La línea gris muestra cómo se mueve el CG al sumar cada estación, desde el peso vacío hasta el despegue. La línea naranja es el consumo de combustible en vuelo.",
    emptyPoint: "Peso vacío",
    addedStation: (
      /** @type {string} */ label,
      /** @type {string|number} */ weight,
      /** @type {string} */ unit = "lbs"
    ) => `+ ${label} (${weight} ${unit})`,
    loadError:
      "No se pudo cargar el gráfico de la envolvente. Los cálculos y alertas siguen siendo válidos.",
    retry: "Reintentar",
  },

  flightPhases: {
    title: "Fases del vuelo",
    fuelBurnLabel: "Combustible a consumir en vuelo",
    fuelBurnPlaceholder: "800",
    taxiFuelLabel: "Combustible de puesta en marcha y rodaje",
    taxiFuelPlaceholder: "0",
    taxiFuelHint: "Se descuenta del combustible cargado (peso y momento) para obtener el despegue.",
    fuelLoaded: (/** @type {string|number} */ value, unit = "lbs") =>
      `Combustible cargado: ${value} ${unit}`,
    noFuelStation: "Esta aeronave no tiene estación de combustible definida",
    phase: "Fase",
    weight: "Peso",
    cg: "CG",
    status: "Estado",
    ramp: "Rampa (antes del rodaje)",
    takeoff: "Despegue",
    landing: "Aterrizaje",
    zeroFuel: "Sin combustible (ZFW)",
    inEnvelope: "OK",
    outOfEnvelope: "FUERA",
    readyForLanding: "✅ ATERRIZAJE DENTRO DE LÍMITES",
    landingOkDetail: "Peso y centrado al aterrizar dentro de límites",
    notFitForLanding: "⚠️ ATERRIZAJE FUERA DE LÍMITES",
    overMaxLandingWeight: (/** @type {string|number} */ value, unit = "lbs") =>
      `Peso de aterrizaje excede el máximo (${value} ${unit})`,
    overMaxZeroFuelWeight: (/** @type {string|number} */ value, unit = "lbs") =>
      `Peso sin combustible excede el máximo (${value} ${unit})`,
    landingOutOfEnvelope: "Centro de gravedad al aterrizar fuera de la envolvente",
    zeroFuelOutOfEnvelope: "Centro de gravedad sin combustible fuera de la envolvente",
    overMaxRampWeight: (/** @type {string|number} */ value, unit = "lbs") =>
      `Peso en rampa excede el máximo (${value} ${unit})`,
    taxiExceedsFuel: (
      /** @type {string|number} */ taxi,
      /** @type {string|number} */ loaded,
      unit = "lbs"
    ) =>
      `El combustible de rodaje (${taxi} ${unit}) supera el combustible cargado (${loaded} ${unit})`,
    burnExceedsFuel: (
      /** @type {string|number} */ burn,
      /** @type {string|number} */ loaded,
      unit = "lbs"
    ) =>
      `El consumo planificado (${burn} ${unit}) supera el combustible a bordo al despegue (${loaded} ${unit})`,
    chartLanding: "Aterrizaje",
    chartZeroFuel: "Sin combustible",
    chartBurnPath: "Consumo de combustible",
    cgLeavesEnvelopeInFlight: (/** @type {string|number} */ burned, unit = "lbs") =>
      `El CG sale de la envolvente en vuelo, tras consumir unas ${burned} ${unit} de combustible`,
    fuelBelowReserve: (
      /** @type {string|number} */ remaining,
      /** @type {string|number} */ reserve,
      unit = "lbs"
    ) =>
      `Combustible al aterrizar (${remaining} ${unit}) por debajo de la reserva de referencia (${reserve} ${unit}): verificá la reserva que exige tu vuelo`,
  },

  margins: {
    title: "Márgenes de carga",
    payloadAvailable: "Carga todavía disponible:",
    overBy: (/** @type {string|number} */ value, /** @type {string} */ unit = "lbs") =>
      `Excedido por ${value} ${unit}`,
    extraFuel: "Combustible que todavía podés cargar:",
    limitedByNote: (/** @type {string} */ limit) => `limitado por ${limit}`,
    limitedBy: {
      tank: "la capacidad del tanque",
      weight: "el peso máximo de despegue",
      ramp: "el peso máximo de rampa",
      landing: "el peso máximo de aterrizaje",
      envelope: "la envolvente de CG",
    },
    fuelAtLanding: "Combustible al aterrizar:",
    stationOverMax: (
      /** @type {string} */ station,
      /** @type {string|number} */ value,
      /** @type {string|number} */ max,
      /** @type {string} */ unit = "lbs"
    ) => `${station}: ${value} ${unit} supera el máximo de la estación (${max} ${unit})`,
    combinedOverMax: (
      /** @type {string} */ stations,
      /** @type {string|number} */ value,
      /** @type {string|number} */ max,
      /** @type {string} */ unit = "lbs"
    ) => `${stations}: ${value} ${unit} en total supera el máximo combinado (${max} ${unit})`,
  },

  savedLoads: {
    title: "Cargas guardadas",
    description:
      "Guardá las cargas que volás seguido (solo, doble comando, cabina completa) y aplicalas con un toque. Revisá cada ítem antes de cada vuelo.",
    nameLabel: "Nombre de la carga",
    namePlaceholder: "Instrucción doble comando",
    save: "Guardar carga actual",
    empty: "Todavía no guardaste cargas para esta aeronave.",
    listLabel: "Cargas guardadas de esta aeronave",
    detail: (/** @type {string} */ weight) => `${weight} cargados`,
    apply: (/** @type {string} */ name) => `Aplicar ${name}`,
    remove: (/** @type {string} */ name) => `Eliminar ${name}`,
    errors: {
      nameRequired: "Ingresá un nombre para la carga.",
      nothingToSave: "Ingresá al menos un peso antes de guardar.",
    },
  },

  advice: {
    title: "Cómo volver a los límites",
    cgForward: (/** @type {string|number} */ value, /** @type {string} */ unit = '"') =>
      `El CG está ${value}${unit} delante del límite para este peso.`,
    cgAft: (/** @type {string|number} */ value, /** @type {string} */ unit = '"') =>
      `El CG está ${value}${unit} detrás del límite para este peso.`,
    overweight: (/** @type {string|number} */ value, /** @type {string} */ unit = "lbs") =>
      `El peso de despegue supera el máximo por ${value} ${unit}.`,
    remove: (
      /** @type {string|number} */ value,
      /** @type {string} */ unit,
      /** @type {string} */ station
    ) => `Quitar ${value} ${unit} de ${station}`,
    add: (
      /** @type {string|number} */ value,
      /** @type {string} */ unit,
      /** @type {string} */ station
    ) => `Agregar ${value} ${unit} en ${station}`,
    move: (
      /** @type {string|number} */ value,
      /** @type {string} */ unit,
      /** @type {string} */ from,
      /** @type {string} */ to
    ) => `Mover ${value} ${unit} de ${from} a ${to}`,
    none: "Ningún cambio único de equipaje o combustible lo resuelve: redistribuí la carga y volvé a verificar.",
    note: "Cada opción por sí sola devuelve el despegue a los límites. Son solo aritméticas: verificá el aterrizaje y tu POH.",
  },

  customAircraft: {
    title: "Mis aeronaves (por matrícula)",
    description:
      "Cargá el peso vacío y el brazo del Weight & Balance Report de tu aeronave. La envolvente, las estaciones y los límites se toman del modelo base.",
    baseModelLabel: "Modelo base",
    registrationLabel: "Matrícula",
    registrationPlaceholder: "LV-ABC",
    emptyWeightLabel: "Peso vacío",
    emptyArmLabel: "Brazo del peso vacío",
    save: "Guardar aeronave",
    empty: "Todavía no guardaste ninguna aeronave.",
    listLabel: "Aeronaves guardadas",
    recordDetail: (/** @type {string} */ weight, /** @type {string} */ arm) => `${weight} @ ${arm}`,
    remove: (/** @type {string} */ registration) => `Eliminar ${registration}`,
    sourceDocument: "Weight & Balance Report de la aeronave (datos ingresados por el usuario)",
    specificWarning:
      "Peso vacío y brazo ingresados por el usuario desde el Weight & Balance Report de esta aeronave. Envolvente, estaciones y límites provienen del modelo base: verifíquelos con el POH de su aeronave.",
    errors: {
      registrationRequired: "Ingresá la matrícula.",
      registrationInvalid:
        "Matrícula inválida (solo letras, números y guiones, 2 a 10 caracteres).",
      baseModelUnknown: "Seleccioná un modelo base.",
      emptyWeightInvalid: "Ingresá un peso vacío mayor a 0.",
      emptyWeightAboveMax: "El peso vacío debe ser menor al peso máximo del modelo.",
      emptyArmInvalid: "Ingresá un brazo mayor a 0.",
    },
  },

  share: {
    button: "Compartir",
    buttonLabel: "Compartir enlace a este cálculo",
    copied: "Enlace copiado",
    copyFailed: "No se pudo copiar el enlace",
    showQr: "Mostrar QR",
    hideQr: "Ocultar QR",
    qrAlt: "Código QR con el enlace a este cálculo",
    qrFailed: "No se pudo generar el código QR",
    shareTitle: (/** @type {string} */ aircraftName) => `Peso y centrado: ${aircraftName}`,
    loaded: "Se cargó un cálculo compartido.",
    conflict:
      "El enlace trae una aeronave con una matrícula que ya tenés guardada con otro peso vacío o brazo. No se cargó para no sobrescribir tus datos.",
    invalid: "El enlace compartido no es válido o está incompleto.",
    dismiss: "Cerrar aviso",
  },

  errorBoundary: {
    title: "Algo salió mal",
    description:
      "Ocurrió un error inesperado en la aplicación. Podés reintentar o recargar la página. Si el problema persiste, probá limpiar los datos guardados del navegador.",
    retry: "Reintentar",
  },

  fleet: {
    shareTitle: "Compartir flota (instructores y escuelas)",
    shareDescription:
      "Generá un link con tus aeronaves por matrícula para que tus alumnos las importen en su dispositivo. Solo se comparten modelo base, matrícula, peso vacío y brazo.",
    schoolNameLabel: "Escuela o aeroclub (opcional)",
    schoolNamePlaceholder: "Aeroclub ...",
    shareButton: "Compartir flota",
    shareEmpty: "Guardá al menos una aeronave por matrícula para compartir tu flota.",
    truncated: (/** @type {number} */ max) => `Se incluyen solo las primeras ${max} aeronaves.`,
    copied: "Link de la flota copiado al portapapeles.",
    shared: "Link de la flota compartido.",
    copyFailed: "No se pudo copiar automáticamente. Copiá el link:",
    linkLabel: "Link de la flota",
    importTitle: "Importar flota",
    importFrom: (/** @type {string} */ name) => `${name} compartió su flota con vos.`,
    importAnonymous: "Te compartieron una flota de aeronaves.",
    importListLabel: "Aeronaves a importar",
    overwriteNote:
      "Si ya tenés guardada alguna de estas matrículas, sus datos se van a reemplazar por los del link.",
    willOverwrite: "Reemplaza la guardada",
    verifyNote:
      "Verificá peso vacío y brazo contra el Weight & Balance Report de cada aeronave antes de volar.",
    importButton: (/** @type {number} */ count) =>
      count === 1 ? "Importar 1 aeronave" : `Importar ${count} aeronaves`,
    dismiss: "Descartar",
    imported: (/** @type {number} */ count) =>
      count === 1 ? "Se importó 1 aeronave." : `Se importaron ${count} aeronaves.`,
    invalidLink: "El link de flota no es válido o está dañado.",
    close: "Cerrar",
  },

  footer: {
    madeBy: "Hecho por",
    sourceCode: "Código abierto: dale una ⭐ en GitHub",
    fleetHint: "¿Sos instructor o escuela? Compartí tu flota",
    disclaimer:
      "Herramienta de ayuda: el POH/AFM y el Weight & Balance Report de tu aeronave son la referencia oficial. Verificá siempre los resultados.",
    version: (/** @type {string} */ version) => `Versión ${version}`,
    guidesLink: "Guías de peso y balance",
  },

  loadSheet: {
    formTitle: "Hoja de carga (imprimir / PDF)",
    formDescription:
      "Completá los datos del vuelo para imprimir la hoja de peso y balance o guardarla como PDF.",
    pilot: "Piloto al mando",
    registration: "Matrícula de la aeronave",
    date: "Fecha",
    departure: "Origen (OACI)",
    destination: "Destino (OACI)",
    icaoPlaceholder: "SUMU",
    remarks: "Observaciones",
    printButton: "Imprimir hoja de carga / Guardar PDF",
    sheetTitle: "Hoja de carga — Peso y balance",
    aircraft: "Aeronave",
    tcds: "TCDS",
    route: "Ruta",
    stationsTitle: "Distribución de la carga",
    emptyStationsOmitted: (/** @type {number} */ count) =>
      count === 1
        ? "1 estación sin carga no se lista"
        : `${count} estaciones sin carga no se listan`,
    station: "Estación",
    weight: "Peso",
    arm: "Brazo",
    moment: "Momento",
    emptyWeight: "Peso vacío (básico)",
    total: "Total al despegue",
    phasesTitle: "Fases del vuelo",
    phase: "Condición",
    cg: "CG",
    status: "Envolvente",
    inEnvelope: "DENTRO",
    outOfEnvelope: "FUERA",
    plannedBurn: "Consumo previsto",
    rampTotal: "Total en rampa",
    taxiFuel: "Combustible de rodaje",
    limitsTitle: "Límites",
    maxTakeoffWeight: "Peso máximo de despegue",
    maxLandingWeight: "Peso máximo de aterrizaje",
    maxZeroFuelWeight: "Peso máximo sin combustible",
    maxRampWeight: "Peso máximo de rampa",
    cgLimits: "Límites de CG (del. / tras.)",
    takeoffOk: "Despegue dentro de límites",
    takeoffNotOk: "DESPEGUE FUERA DE LÍMITES",
    warningsTitle: "Advertencias de seguridad",
    noWarnings: "Sin advertencias.",
    envelopeTitle: "Envolvente de CG",
    dataTitle: "Confiabilidad de los datos y fuentes",
    reliability: "Confiabilidad:",
    pending: "Pendiente de verificación:",
    remarksTitle: "Observaciones",
    signature: "Firma del piloto al mando",
    generatedBy: "Generado con CheckCG",
    disclaimer:
      "Herramienta de referencia. El manual de vuelo (POH/AFM) y el informe de peso y balance de la aeronave prevalecen sobre esta hoja.",
  },
}
