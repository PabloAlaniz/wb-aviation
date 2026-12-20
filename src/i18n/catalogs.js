import { es } from "./es.js"
import { en } from "./en.js"
import { pt } from "./pt.js"
import { it } from "./it.js"
import { fr } from "./fr.js"
import { de } from "./de.js"

/**
 * Every client catalog, imported statically. For build-time code (src/i18n/site,
 * Astro pages) and tests, and for islands that render a locale given as a prop
 * (they ship all six catalogs). Client code that follows the active locale
 * imports `messages` from src/i18n instead, which loads only that catalog.
 */
export const locales = { es, en, pt, it, fr, de }
