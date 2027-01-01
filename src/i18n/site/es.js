/**
 * Build-time-only messages (español) for the indexable Astro pages and the
 * guides: SEO metadata and page copy. Kept out of src/i18n/es.js on purpose:
 * that catalog is bundled with the client islands, this one is only imported
 * by build-time code through src/i18n/site/index.js.
 * Base language: the other site/*.js files mirror this structure.
 */
export const es = {
  // Guías (src/content/guides): índice, enlaces y textos de la página.
  guides: {
    navLabel: "Guías",
    homeTitle: "Guías de peso y balance",
    homeIntro: "Aprendé a hacer el cálculo a mano y a entender los límites de tu avión.",
    indexTitle: "Guías de peso y balance para pilotos | CheckCG",
    indexDescription:
      "Guías gratuitas de peso y balance: cómo calcular el centro de gravedad, peso, brazo y momento con un ejemplo resuelto, y cómo leer la envolvente de CG.",
    indexH1: "Guías de peso y balance",
    indexIntro:
      "Explicaciones claras para alumnos, pilotos e instructores. Cada guía termina con un enlace a la calculadora para practicar con tu propio avión.",
    breadcrumbHome: "Inicio",
    updated: "Actualizado:",
    faqTitle: "Preguntas frecuentes",
    ctaTitle: "Probalo con la calculadora",
    ctaText:
      "Cargá el peso vacío de tu Weight & Balance Report y los pesos de cada estación: CheckCG calcula el CG al despegue, al aterrizaje y sin combustible, y genera la hoja de carga. Gratis y offline.",
    ctaButton: "Abrir la calculadora",
    ctaAircraft: "Datos de referencia por aeronave:",
    otherGuides: "Otras guías",
    readGuide: "Leer la guía",
    disclaimer:
      "Material de estudio. El POH/AFM y el Weight & Balance Report de tu aeronave son la referencia oficial.",
  },

  // Contenido estático de las páginas indexables (Astro). Solo datos: lo
  // renderizan src/pages/**/*.astro, no componentes React.
  seo: {
    siteName: "CheckCG",
    ogLocale: "es_ES",
    // Imágenes para redes sociales (src/pages/og/**), generadas en el build.
    og: {
      title: "Peso y balance",
      tagline: "Calculadora gratis de centro de gravedad. Offline y sin registro.",
      envelope: "Envolvente de CG",
    },
    languageLabel: "Idioma",
    calculatorTitle: "Calculadora interactiva",
    loading: "Cargando la calculadora…",
    noscript:
      "La calculadora necesita JavaScript. Los datos de referencia de esta página se pueden consultar sin él.",
    appDescription:
      "Calculadora gratuita de peso y balance (Weight & Balance) de aeronaves: centro de gravedad, envolvente de CG y hoja de carga. Funciona offline y sin registro.",
    home: {
      title: "Calculadora de peso y balance de aeronaves gratis: CG y envolvente | CheckCG",
      description:
        "Calculá el peso y balance (carga y centrado) de tu avión en segundos: centro de gravedad, envolvente de CG al despegue y aterrizaje, y hoja de carga para imprimir. Gratis, offline y sin registro.",
      h1: "Calculadora de peso y balance de aeronaves",
      intro1:
        "El peso y balance (Weight & Balance; en España, carga y centrado o masa y centrado) verifica antes de cada vuelo que la aeronave no supere su peso máximo y que su centro de gravedad (CG) quede dentro de la envolvente aprobada. Un CG fuera de límites afecta la estabilidad y el control, aunque el peso total sea correcto.",
      intro2:
        "CheckCG suma el peso vacío y cada estación de carga (tripulación, pasajeros, equipaje y combustible), calcula el momento y el CG resultantes y los compara con la envolvente del fabricante, también para el aterrizaje y el peso sin combustible. Funciona en el navegador, sin registro y sin conexión.",
      aircraftListTitle: "Aeronaves disponibles",
      aircraftLink: (/** @type {string} */ name) => `Peso y balance ${name}`,
    },
    aircraft: {
      title: (/** @type {string} */ name) =>
        `Peso y balance ${name}: calculadora gratis y hoja de carga | CheckCG`,
      description: (/** @type {string} */ name, /** @type {string} */ maxWeight) =>
        `Calculá el peso y balance del ${name} gratis: verificá el peso máximo (${maxWeight}) y el CG contra la envolvente al despegue y aterrizaje, e imprimí la hoja de carga. Sin registro.`,
      h1: (/** @type {string} */ name) => `Peso y balance ${name}`,
      intro: (/** @type {string} */ name, /** @type {string} */ tcds) =>
        `Calculá el peso total y el centro de gravedad del ${name} con los datos de referencia de ${tcds}. Ingresá los pesos de cada estación y la calculadora verifica el peso máximo y la envolvente de CG al despegue y al aterrizaje.`,
      specsTitle: "Datos de peso y centrado",
      tcds: "Hoja de datos (TCDS)",
      manufacturer: "Fabricante",
      engines: "Motores",
      maxWeight: "Peso máximo de despegue",
      emptyWeight: "Peso vacío de referencia",
      emptyArm: "Brazo del peso vacío",
      cgLimits: "Límites de CG",
      cgLimitsValue: (/** @type {string} */ forward, /** @type {string} */ aft) =>
        `${forward} a ${aft} detrás del datum`,
      stationsTitle: "Estaciones de carga y brazos",
      station: "Estación",
      arm: "Brazo (in)",
      maxLoad: "Máximo (lbs)",
      combinedMax: (/** @type {string} */ stations, /** @type {string} */ max) =>
        `Máximo combinado de ${stations}: ${max} lbs`,
      envelopeTitle: "Puntos de la envolvente de CG",
      envelopeCaption:
        "Vértices del polígono de la envolvente (brazo en pulgadas detrás del datum, peso en libras).",
      point: "Punto",
      envelopeArm: "Brazo (in)",
      envelopeWeight: "Peso (lbs)",
      reliabilityTitle: "Confiabilidad de los datos y fuentes",
      reliabilityLabel: "Confiabilidad:",
      reliabilityVerifiedComplete: "verificados con documentación oficial",
      reliabilityVerifiedPartial: "parcialmente verificados",
      reliabilityEstimated: "valores de referencia estimados",
      lastVerified: "Última verificación:",
      sourcesLabel: "Fuentes:",
      pendingLabel: "Pendiente de verificación:",
      ownDataWarning:
        "El peso vacío y su brazo varían en cada aeronave: usá los de tu Weight & Balance Report (podés cargarlos como aeronave personalizada en la calculadora).",
      faqTitle: "Preguntas frecuentes",
      faqWhatQ: (/** @type {string} */ name) => `¿Cómo se calcula el peso y balance del ${name}?`,
      faqWhatA: (/** @type {string} */ name) =>
        `Se multiplica el peso de cada estación por su brazo para obtener el momento, se suman pesos y momentos (incluido el peso vacío) y el CG es el momento total dividido por el peso total. El ${name} está dentro de límites si el peso no supera el máximo y el punto peso/CG queda dentro de la envolvente.`,
      faqMaxWeightQ: (/** @type {string} */ name) => `¿Cuál es el peso máximo del ${name}?`,
      faqMaxWeightA: (
        /** @type {string} */ name,
        /** @type {string} */ maxWeight,
        /** @type {string} */ tcds
      ) =>
        `El peso máximo de despegue de referencia del ${name} es ${maxWeight}, según ${tcds}. Confirmalo siempre en el POH/AFM de tu aeronave.`,
      faqCgQ: (/** @type {string} */ name) => `¿Cuáles son los límites de CG del ${name}?`,
      faqCgA: (
        /** @type {string} */ name,
        /** @type {string} */ forward,
        /** @type {string} */ aft
      ) =>
        `El CG del ${name} debe estar entre ${forward} (límite delantero) y ${aft} (límite trasero) detrás del datum. El límite efectivo depende del peso: la envolvente de esta página muestra la forma completa.`,
      faqOwnQ: (/** @type {string} */ name) => `¿Puedo usar esta calculadora para mi ${name}?`,
      faqOwnA: (/** @type {string} */ name) =>
        `Sí, como referencia. Cada ${name} tiene su propio peso vacío y brazo según su equipamiento: cargalos desde su Weight & Balance Report como aeronave personalizada. El POH/AFM es siempre la referencia oficial.`,
      otherAircraftTitle: "Otras aeronaves",
    },
  },
}
