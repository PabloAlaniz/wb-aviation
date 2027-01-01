/**
 * Build-time-only messages (Deutsch) for the indexable Astro pages and the
 * guides: SEO metadata and page copy. Kept out of src/i18n/de.js on purpose:
 * that catalog is bundled with the client islands, this one is only imported
 * by build-time code through src/i18n/site/index.js.
 * Mirrors the structure (and parameter signatures) of site/es.js.
 */
export const de = {
  guides: {
    navLabel: "Ratgeber",
    homeTitle: "Ratgeber zu Masse und Schwerpunkt",
    homeIntro: "Die Berechnung von Hand lernen und die Grenzen des eigenen Flugzeugs verstehen.",
    indexTitle: "Masse und Schwerpunkt: Ratgeber für Piloten | CheckCG",
    indexDescription:
      "Kostenlose Ratgeber zu Masse und Schwerpunkt (Weight and Balance): Schwerpunkt berechnen, Masse, Hebelarm und Moment mit Beispiel, Schwerpunkt-Envelope lesen.",
    indexH1: "Ratgeber zu Masse und Schwerpunkt",
    indexIntro:
      "Verständliche Erklärungen für Flugschüler, Piloten und Fluglehrer. Jeder Ratgeber endet mit einem Link zum Rechner, um mit dem eigenen Flugzeug zu üben.",
    breadcrumbHome: "Startseite",
    updated: "Aktualisiert:",
    faqTitle: "Häufige Fragen",
    ctaTitle: "Im Rechner ausprobieren",
    ctaText:
      "Leermasse aus dem Wägebericht und die Masse jeder Station eingeben: CheckCG berechnet den Schwerpunkt für Start, Landung und ohne Kraftstoff und druckt das Ladeblatt. Kostenlos und offline.",
    ctaButton: "Rechner öffnen",
    ctaAircraft: "Referenzdaten nach Luftfahrzeug:",
    otherGuides: "Weitere Ratgeber",
    readGuide: "Ratgeber lesen",
    disclaimer:
      "Lernmaterial. Maßgeblich sind das Flughandbuch (POH/AFM) und der Wägebericht des Luftfahrzeugs.",
  },

  seo: {
    siteName: "CheckCG",
    ogLocale: "de_DE",
    // Vorschaubilder für soziale Netzwerke (src/pages/og/**), beim Build erzeugt.
    og: {
      title: "Masse und Schwerpunkt",
      tagline: "Kostenloser Schwerpunktrechner. Funktioniert offline, ohne Anmeldung.",
      envelope: "Schwerpunkt-Envelope",
    },
    languageLabel: "Sprache",
    calculatorTitle: "Interaktiver Rechner",
    loading: "Rechner wird geladen…",
    noscript:
      "Der Rechner benötigt JavaScript. Die Referenzdaten auf dieser Seite sind auch ohne verfügbar.",
    appDescription:
      "Kostenloser Rechner für Masse und Schwerpunkt (Weight and Balance) von Flugzeugen: Schwerpunkt, Envelope und Ladeblatt. Funktioniert offline, ohne Anmeldung.",
    home: {
      title: "Masse und Schwerpunkt berechnen: Weight & Balance Rechner | CheckCG",
      description:
        "Masse und Schwerpunkt (Weight and Balance) in Sekunden berechnen: Schwerpunkt, Envelope für Start und Landung und druckbares Ladeblatt. Kostenlos, offline, ohne Anmeldung.",
      h1: "Rechner für Masse und Schwerpunkt (Weight & Balance)",
      intro1:
        "Die Masse- und Schwerpunktberechnung (Weight and Balance) stellt vor jedem Flug sicher, dass das Luftfahrzeug seine Höchstmasse nicht überschreitet und der Schwerpunkt (CG) innerhalb der zugelassenen Envelope bleibt. Ein Schwerpunkt außerhalb der Grenzen beeinträchtigt Stabilität und Steuerbarkeit, auch wenn die Gesamtmasse stimmt.",
      intro2:
        "CheckCG addiert die Leermasse und jede Beladestation (Besatzung, Passagiere, Gepäck und Kraftstoff), berechnet das resultierende Moment und den Schwerpunkt und prüft beides gegen die Envelope des Herstellers, auch für die Landung und den Zustand ohne Kraftstoff. Der Rechner läuft im Browser, ohne Anmeldung und offline.",
      aircraftListTitle: "Unterstützte Luftfahrzeuge",
      aircraftLink: (/** @type {string} */ name) => `Masse und Schwerpunkt ${name}`,
    },
    aircraft: {
      title: (/** @type {string} */ name) =>
        `${name}: Masse und Schwerpunkt, Weight & Balance Rechner | CheckCG`,
      description: (/** @type {string} */ name, /** @type {string} */ maxWeight) =>
        `Kostenloser Weight-and-Balance-Rechner für die ${name}: Höchstmasse (${maxWeight}) und Schwerpunkt für Start und Landung prüfen, Ladeblatt drucken. Ohne Anmeldung.`,
      h1: (/** @type {string} */ name) => `Masse und Schwerpunkt ${name}`,
      intro: (/** @type {string} */ name, /** @type {string} */ tcds) =>
        `Gesamtmasse und Schwerpunkt der ${name} mit Referenzdaten aus ${tcds} berechnen (Weight and Balance). Die Masse jeder Station eingeben, und der Rechner prüft die Höchstmasse und die Schwerpunkt-Envelope für Start und Landung.`,
      specsTitle: "Daten zu Masse und Schwerpunkt",
      tcds: "Kennblatt zur Musterzulassung (TCDS)",
      manufacturer: "Hersteller",
      engines: "Triebwerke",
      maxWeight: "Höchstzulässige Abflugmasse (MTOW)",
      emptyWeight: "Referenz-Leermasse",
      emptyArm: "Hebelarm der Leermasse",
      cgLimits: "Schwerpunktgrenzen",
      cgLimitsValue: (/** @type {string} */ forward, /** @type {string} */ aft) =>
        `${forward} bis ${aft} hinter der Bezugsebene`,
      stationsTitle: "Beladestationen und Hebelarme",
      station: "Station",
      arm: "Hebelarm (in)",
      maxLoad: "Maximum (lbs)",
      combinedMax: (/** @type {string} */ stations, /** @type {string} */ max) =>
        `Kombinierter Höchstwert für ${stations}: ${max} lbs`,
      envelopeTitle: "Punkte der Schwerpunkt-Envelope",
      envelopeCaption:
        "Eckpunkte des Envelope-Polygons (Hebelarm in Zoll hinter der Bezugsebene, Masse in Pfund).",
      point: "Punkt",
      envelopeArm: "Hebelarm (in)",
      envelopeWeight: "Masse (lbs)",
      reliabilityTitle: "Zuverlässigkeit der Daten und Quellen",
      reliabilityLabel: "Zuverlässigkeit:",
      reliabilityVerifiedComplete: "mit den offiziellen Unterlagen abgeglichen",
      reliabilityVerifiedPartial: "teilweise verifiziert",
      reliabilityEstimated: "geschätzte Referenzwerte",
      lastVerified: "Zuletzt geprüft:",
      sourcesLabel: "Quellen:",
      pendingLabel: "Prüfung ausstehend:",
      ownDataWarning:
        "Leermasse und Hebelarm unterscheiden sich bei jedem einzelnen Luftfahrzeug: die Werte aus dem Wägebericht des eigenen Luftfahrzeugs verwenden (im Rechner als eigenes Luftfahrzeug anlegbar).",
      faqTitle: "Häufige Fragen",
      faqWhatQ: (/** @type {string} */ name) =>
        `Wie werden Masse und Schwerpunkt der ${name} berechnet?`,
      faqWhatA: (/** @type {string} */ name) =>
        `Bei der Masse- und Schwerpunktberechnung (Weight and Balance) wird die Masse jeder Station mit ihrem Hebelarm multipliziert, das ergibt das Moment. Massen und Momente (einschließlich der Leermasse) werden addiert, und das Gesamtmoment geteilt durch die Gesamtmasse ergibt den Schwerpunkt. Die ${name} ist innerhalb der Grenzen, wenn die Masse den Höchstwert nicht überschreitet und der Punkt aus Masse und Schwerpunkt innerhalb der Envelope liegt.`,
      faqMaxWeightQ: (/** @type {string} */ name) => `Wie hoch ist die Höchstmasse der ${name}?`,
      faqMaxWeightA: (
        /** @type {string} */ name,
        /** @type {string} */ maxWeight,
        /** @type {string} */ tcds
      ) =>
        `Die höchstzulässige Abflugmasse (MTOW) der ${name} beträgt als Referenzwert ${maxWeight}, laut ${tcds}. Immer im Flughandbuch (POH/AFM) des eigenen Luftfahrzeugs bestätigen.`,
      faqCgQ: (/** @type {string} */ name) => `Welche Schwerpunktgrenzen hat die ${name}?`,
      faqCgA: (
        /** @type {string} */ name,
        /** @type {string} */ forward,
        /** @type {string} */ aft
      ) =>
        `Der Schwerpunkt der ${name} muss zwischen ${forward} (vordere Grenze) und ${aft} (hintere Grenze) hinter der Bezugsebene liegen. Die tatsächliche Grenze hängt von der Masse ab: Die Envelope auf dieser Seite zeigt ihre vollständige Form.`,
      faqOwnQ: (/** @type {string} */ name) =>
        `Kann ich diesen Rechner für meine ${name} verwenden?`,
      faqOwnA: (/** @type {string} */ name) =>
        `Ja, als Orientierung. Jede ${name} hat je nach Ausrüstung ihre eigene Leermasse und ihren eigenen Hebelarm: beide aus dem Wägebericht als eigenes Luftfahrzeug eingeben. Maßgeblich ist immer das Flughandbuch (POH/AFM).`,
      otherAircraftTitle: "Weitere Luftfahrzeuge",
    },
  },
}
