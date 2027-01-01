/**
 * Build-time-only messages (français) for the indexable Astro pages and the
 * guides: SEO metadata and page copy. Kept out of src/i18n/fr.js on purpose:
 * that catalog is bundled with the client islands, this one is only imported
 * by build-time code through src/i18n/site/index.js.
 * Mirrors the structure (and parameter signatures) of site/es.js.
 */
export const fr = {
  guides: {
    navLabel: "Guides",
    homeTitle: "Guides de masse et centrage",
    homeIntro: "Apprenez à faire le calcul à la main et à comprendre les limites de votre avion.",
    indexTitle: "Guides de masse et centrage pour pilotes | CheckCG",
    indexDescription:
      "Guides gratuits de masse et centrage : calculer le centre de gravité, masse, bras de levier et moment avec un exemple, et lire l'enveloppe de centrage.",
    indexH1: "Guides de masse et centrage",
    indexIntro:
      "Des explications claires pour élèves pilotes, pilotes et instructeurs. Chaque guide se termine par un lien vers le calculateur pour vous entraîner avec votre propre avion.",
    breadcrumbHome: "Accueil",
    updated: "Mis à jour :",
    faqTitle: "Questions fréquentes",
    ctaTitle: "Essayez dans le calculateur",
    ctaText:
      "Saisissez la masse à vide de votre fiche de pesée et la masse de chaque poste : CheckCG calcule le centrage au décollage, à l'atterrissage et sans carburant, et imprime le devis de masse et centrage. Gratuit et hors ligne.",
    ctaButton: "Ouvrir le calculateur",
    ctaAircraft: "Données de référence par aéronef :",
    otherGuides: "Autres guides",
    readGuide: "Lire le guide",
    disclaimer:
      "Support d'étude. Le manuel de vol (POH/AFM) et la fiche de pesée de votre aéronef sont les références qui font foi.",
  },

  seo: {
    siteName: "CheckCG",
    ogLocale: "fr_FR",
    // Social preview images (src/pages/og/**), rendered at build time.
    og: {
      title: "Masse et centrage",
      tagline: "Calculateur de centrage gratuit. Hors ligne, sans inscription.",
      envelope: "Enveloppe de centrage",
    },
    languageLabel: "Langue",
    calculatorTitle: "Calculateur interactif",
    loading: "Chargement du calculateur…",
    noscript:
      "Le calculateur nécessite JavaScript. Les données de référence de cette page sont disponibles sans lui.",
    appDescription:
      "Calculateur gratuit de masse et centrage d'avion : centre de gravité, enveloppe de centrage et devis imprimable. Fonctionne hors ligne, sans inscription.",
    home: {
      title: "Calculateur de masse et centrage avion gratuit (weight and balance) | CheckCG",
      description:
        "Calculez la masse et le centrage de votre avion en quelques secondes : centre de gravité, enveloppe au décollage et à l'atterrissage, devis imprimable. Gratuit et hors ligne.",
      h1: "Calculateur de masse et centrage d'avion",
      intro1:
        "Le devis de masse et centrage (weight and balance en anglais) vérifie, avant chaque vol, que l'avion ne dépasse pas sa masse maximale et que son centre de gravité (CG) reste dans l'enveloppe approuvée. Un centrage hors limites dégrade la stabilité et le contrôle, même lorsque la masse totale est correcte.",
      intro2:
        "CheckCG additionne la masse à vide et chaque poste de chargement (équipage, passagers, bagages et carburant), calcule le moment et le centrage résultants et les compare à l'enveloppe du constructeur, y compris à l'atterrissage et sans carburant. Il fonctionne dans votre navigateur, sans inscription et hors ligne.",
      aircraftListTitle: "Aéronefs disponibles",
      aircraftLink: (/** @type {string} */ name) => `Masse et centrage du ${name}`,
    },
    aircraft: {
      title: (/** @type {string} */ name) =>
        `${name} : calcul de masse et centrage (weight & balance) | CheckCG`,
      description: (/** @type {string} */ name, /** @type {string} */ maxWeight) =>
        `Calculateur gratuit de masse et centrage du ${name} : vérifiez la masse max (${maxWeight}) et le CG dans l'enveloppe au décollage et à l'atterrissage, puis imprimez le devis.`,
      h1: (/** @type {string} */ name) => `Masse et centrage du ${name}`,
      intro: (/** @type {string} */ name, /** @type {string} */ tcds) =>
        `Calculez la masse totale et le centre de gravité du ${name} à partir des données de référence de ${tcds}. Saisissez la masse de chaque poste et le calculateur vérifie la masse maximale et l'enveloppe de centrage au décollage et à l'atterrissage.`,
      specsTitle: "Données de masse et centrage",
      tcds: "Fiche de données du certificat de type (TCDS)",
      manufacturer: "Constructeur",
      engines: "Moteurs",
      maxWeight: "Masse maximale au décollage (MTOW)",
      emptyWeight: "Masse à vide de référence",
      emptyArm: "Bras de levier à vide",
      cgLimits: "Limites de centrage",
      cgLimitsValue: (/** @type {string} */ forward, /** @type {string} */ aft) =>
        `de ${forward} à ${aft} en arrière de la référence`,
      stationsTitle: "Postes de chargement et bras de levier",
      station: "Poste",
      arm: "Bras de levier (in)",
      maxLoad: "Maximum (lbs)",
      combinedMax: (/** @type {string} */ stations, /** @type {string} */ max) =>
        `Maximum combiné pour ${stations} : ${max} lbs`,
      envelopeTitle: "Points de l'enveloppe de centrage",
      envelopeCaption:
        "Sommets du polygone de l'enveloppe (bras de levier en pouces en arrière de la référence, masse en livres).",
      point: "Point",
      envelopeArm: "Bras de levier (in)",
      envelopeWeight: "Masse (lbs)",
      reliabilityTitle: "Fiabilité des données et sources",
      reliabilityLabel: "Fiabilité :",
      reliabilityVerifiedComplete: "vérifiées avec la documentation officielle",
      reliabilityVerifiedPartial: "partiellement vérifiées",
      reliabilityEstimated: "valeurs de référence estimées",
      lastVerified: "Dernière vérification :",
      sourcesLabel: "Sources :",
      pendingLabel: "En attente de vérification :",
      ownDataWarning:
        "La masse à vide et le bras de levier diffèrent d'une cellule à l'autre : utilisez les valeurs de la fiche de pesée de votre aéronef (vous pouvez les ajouter comme aéronef personnalisé dans le calculateur).",
      faqTitle: "Questions fréquentes",
      faqWhatQ: (/** @type {string} */ name) =>
        `Comment calcule-t-on la masse et le centrage du ${name} ?`,
      faqWhatA: (/** @type {string} */ name) =>
        `Multipliez la masse de chaque poste par son bras de levier pour obtenir son moment, additionnez les masses et les moments (masse à vide comprise) et divisez le moment total par la masse totale pour obtenir le CG. C'est le calcul que les manuels en anglais appellent weight and balance. Le ${name} est dans les limites lorsque la masse ne dépasse pas le maximum et que le point masse/CG se trouve dans l'enveloppe.`,
      faqMaxWeightQ: (/** @type {string} */ name) => `Quelle est la masse maximale du ${name} ?`,
      faqMaxWeightA: (
        /** @type {string} */ name,
        /** @type {string} */ maxWeight,
        /** @type {string} */ tcds
      ) =>
        `La masse maximale au décollage de référence du ${name} est de ${maxWeight}, selon ${tcds}. Confirmez-la toujours dans le manuel de vol (POH/AFM) de votre aéronef.`,
      faqCgQ: (/** @type {string} */ name) => `Quelles sont les limites de centrage du ${name} ?`,
      faqCgA: (
        /** @type {string} */ name,
        /** @type {string} */ forward,
        /** @type {string} */ aft
      ) =>
        `Le CG du ${name} doit se situer entre ${forward} (limite avant) et ${aft} (limite arrière) en arrière de la référence. La limite effective dépend de la masse : l'enveloppe de cette page en montre la forme complète.`,
      faqOwnQ: (/** @type {string} */ name) => `Puis-je utiliser ce calculateur pour mon ${name} ?`,
      faqOwnA: (/** @type {string} */ name) =>
        `Oui, à titre de référence. Chaque ${name} a sa propre masse à vide et son propre bras de levier selon son équipement : saisissez-les à partir de sa fiche de pesée comme aéronef personnalisé. Le manuel de vol (POH/AFM) reste toujours la référence officielle.`,
      otherAircraftTitle: "Autres aéronefs",
    },
  },
}
