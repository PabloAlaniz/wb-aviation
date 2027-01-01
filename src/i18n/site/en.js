/**
 * Build-time-only messages (English) for the indexable Astro pages and the
 * guides: SEO metadata and page copy. Kept out of src/i18n/en.js on purpose:
 * that catalog is bundled with the client islands, this one is only imported
 * by build-time code through src/i18n/site/index.js.
 * Mirrors the structure (and parameter signatures) of site/es.js.
 */
export const en = {
  guides: {
    navLabel: "Guides",
    homeTitle: "Weight and balance guides",
    homeIntro: "Learn to do the calculation by hand and understand your airplane's limits.",
    indexTitle: "Weight and balance guides for pilots | CheckCG",
    indexDescription:
      "Free weight and balance guides: how to calculate the center of gravity, weight, arm and moment with a worked example, and how to read the CG envelope.",
    indexH1: "Weight and balance guides",
    indexIntro:
      "Clear explanations for student pilots, pilots and instructors. Each guide ends with a link to the calculator so you can practice with your own airplane.",
    breadcrumbHome: "Home",
    updated: "Updated:",
    faqTitle: "Frequently asked questions",
    ctaTitle: "Try it in the calculator",
    ctaText:
      "Enter the empty weight from your weight and balance report and each station weight: CheckCG computes the CG at takeoff, landing and zero fuel, and prints the load sheet. Free and offline.",
    ctaButton: "Open the calculator",
    ctaAircraft: "Reference data by aircraft:",
    otherGuides: "More guides",
    readGuide: "Read the guide",
    disclaimer:
      "Study material. Your aircraft's POH/AFM and weight and balance report are the authoritative references.",
  },

  seo: {
    siteName: "CheckCG",
    ogLocale: "en_US",
    // Social preview images (src/pages/og/**), rendered at build time.
    og: {
      title: "Weight and balance",
      tagline: "Free center of gravity calculator. Works offline, no sign-up.",
      envelope: "CG envelope",
    },
    languageLabel: "Language",
    calculatorTitle: "Interactive calculator",
    loading: "Loading the calculator…",
    noscript:
      "The calculator requires JavaScript. The reference data on this page is available without it.",
    appDescription:
      "Free aircraft weight and balance calculator: center of gravity, CG envelope and load sheet. Works offline, no sign-up.",
    home: {
      title: "Free aircraft weight and balance calculator: CG and envelope | CheckCG",
      description:
        "Work out your aircraft's weight and balance (mass and balance) in seconds: center of gravity, CG envelope for takeoff and landing, and a printable load sheet. Free, offline and no sign-up.",
      h1: "Aircraft weight and balance calculator",
      intro1:
        "Weight and balance (mass and balance in EASA and UK training) checks, before every flight, that the aircraft does not exceed its maximum weight and that its center of gravity (CG) stays inside the approved envelope. An out-of-limits CG affects stability and control even when the total weight is fine.",
      intro2:
        "CheckCG adds the empty weight and every loading station (crew, passengers, baggage and fuel), computes the resulting moment and CG and checks them against the manufacturer's envelope, including landing and zero-fuel conditions. It runs in your browser, with no sign-up and offline.",
      aircraftListTitle: "Supported aircraft",
      aircraftLink: (/** @type {string} */ name) => `${name} weight and balance`,
    },
    aircraft: {
      title: (/** @type {string} */ name) =>
        `${name} weight and balance calculator and load sheet | CheckCG`,
      description: (/** @type {string} */ name, /** @type {string} */ maxWeight) =>
        `Free ${name} weight and balance calculator: check max weight (${maxWeight}) and CG against the envelope for takeoff and landing, then print a load sheet. No sign-up.`,
      h1: (/** @type {string} */ name) => `${name} weight and balance`,
      intro: (/** @type {string} */ name, /** @type {string} */ tcds) =>
        `Calculate the total weight and center of gravity of the ${name} using reference data from ${tcds}. Enter the weight at each station and the calculator checks maximum weight and the CG envelope for takeoff and landing.`,
      specsTitle: "Weight and balance data",
      tcds: "Type certificate data sheet (TCDS)",
      manufacturer: "Manufacturer",
      engines: "Engines",
      maxWeight: "Maximum takeoff weight",
      emptyWeight: "Reference empty weight",
      emptyArm: "Empty weight arm",
      cgLimits: "CG limits",
      cgLimitsValue: (/** @type {string} */ forward, /** @type {string} */ aft) =>
        `${forward} to ${aft} aft of datum`,
      stationsTitle: "Loading stations and arms",
      station: "Station",
      arm: "Arm (in)",
      maxLoad: "Maximum (lbs)",
      combinedMax: (/** @type {string} */ stations, /** @type {string} */ max) =>
        `Combined maximum for ${stations}: ${max} lbs`,
      envelopeTitle: "CG envelope points",
      envelopeCaption: "Envelope polygon vertices (arm in inches aft of datum, weight in pounds).",
      point: "Point",
      envelopeArm: "Arm (in)",
      envelopeWeight: "Weight (lbs)",
      reliabilityTitle: "Data reliability and sources",
      reliabilityLabel: "Reliability:",
      reliabilityVerifiedComplete: "verified against official documentation",
      reliabilityVerifiedPartial: "partially verified",
      reliabilityEstimated: "estimated reference values",
      lastVerified: "Last verified:",
      sourcesLabel: "Sources:",
      pendingLabel: "Pending verification:",
      ownDataWarning:
        "Empty weight and arm differ for every airframe: use the values from your aircraft's weight and balance report (you can add them as a custom aircraft in the calculator).",
      faqTitle: "Frequently asked questions",
      faqWhatQ: (/** @type {string} */ name) => `How is the ${name} weight and balance calculated?`,
      faqWhatA: (/** @type {string} */ name) =>
        `Multiply each station's weight by its arm to get its moment, add up weights and moments (including the empty weight) and divide the total moment by the total weight to get the CG. The ${name} is within limits when the weight does not exceed the maximum and the weight/CG point lies inside the envelope.`,
      faqMaxWeightQ: (/** @type {string} */ name) => `What is the maximum weight of the ${name}?`,
      faqMaxWeightA: (
        /** @type {string} */ name,
        /** @type {string} */ maxWeight,
        /** @type {string} */ tcds
      ) =>
        `The reference maximum takeoff weight of the ${name} is ${maxWeight}, per ${tcds}. Always confirm it in your aircraft's POH/AFM.`,
      faqCgQ: (/** @type {string} */ name) => `What are the CG limits of the ${name}?`,
      faqCgA: (
        /** @type {string} */ name,
        /** @type {string} */ forward,
        /** @type {string} */ aft
      ) =>
        `The ${name} CG must be between ${forward} (forward limit) and ${aft} (aft limit) aft of datum. The effective limit depends on weight: the envelope on this page shows its full shape.`,
      faqOwnQ: (/** @type {string} */ name) => `Can I use this calculator for my ${name}?`,
      faqOwnA: (/** @type {string} */ name) =>
        `Yes, as a reference. Every ${name} has its own empty weight and arm depending on its equipment: enter them from its weight and balance report as a custom aircraft. The POH/AFM is always the official reference.`,
      otherAircraftTitle: "Other aircraft",
    },
  },
}
