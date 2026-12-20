/**
 * Messages for build-time code (Astro pages, layouts, endpoints and the
 * helpers they use): each locale's client catalog (src/i18n/{lang}.js) plus
 * its build-time-only sections (`guides`, `seo`) from src/i18n/site/{lang}.js.
 *
 * Never import this from a React component or anything a client island
 * reaches: those sections would be bundled into the browser JavaScript of
 * every page. Islands use `messages` from src/i18n (or `locales` from src/i18n/catalogs) instead.
 */
import { locales } from "../catalogs.js"
import { es } from "./es.js"
import { en } from "./en.js"
import { pt } from "./pt.js"
import { it } from "./it.js"
import { fr } from "./fr.js"
import { de } from "./de.js"

/** Build-time-only sections per locale. */
export const siteSections = { es, en, pt, it, fr, de }

/** @typedef {typeof locales.es & typeof es} SiteMessages */

/** @type {Record<import("../index.js").Locale, SiteMessages>} */
export const siteLocales = {
  es: { ...locales.es, ...es },
  en: { ...locales.en, ...en },
  pt: { ...locales.pt, ...pt },
  it: { ...locales.it, ...it },
  fr: { ...locales.fr, ...fr },
  de: { ...locales.de, ...de },
}
