/**
 * Available locales. To add one: create the messages file (e.g. fr.js), add
 * it to `localeNames`, `loaders` (below) and `locales` in catalogs.js; then
 * add its build-time-only page messages in site/<locale>.js (see
 * site/index.js). Each catalog is a separate client chunk and a page loads
 * only the active one: text only rendered at build time belongs in site/.
 *
 * Human-readable names for the language selector.
 */
export const localeNames = {
  es: "Español",
  en: "English",
  pt: "Português",
  it: "Italiano",
  fr: "Français",
  de: "Deutsch",
}

/** @typedef {keyof typeof localeNames} Locale */

export const DEFAULT_LOCALE = /** @type {Locale} */ ("es")
const STORAGE_KEY = "wb-locale"

/**
 * Resolve the active locale from an explicit stored preference and the
 * browser language. Pure (no globals) so it can be unit-tested.
 * @param {string | null | undefined} stored - Persisted preference
 * @param {string | null | undefined} navigatorLang - e.g. navigator.language
 * @returns {Locale}
 */
export function resolveLocale(stored, navigatorLang) {
  if (stored && stored in localeNames) return /** @type {Locale} */ (stored)

  const prefix = (navigatorLang || "").slice(0, 2).toLowerCase()
  if (prefix && prefix in localeNames) return /** @type {Locale} */ (prefix)

  return DEFAULT_LOCALE
}

/** Read the persisted preference, tolerating unavailable storage. */
function storedLocale() {
  try {
    return window.localStorage.getItem(STORAGE_KEY)
  } catch {
    return null
  }
}

/** @returns {Locale} The locale active in this session. */
export function getLocale() {
  const navigatorLang = typeof navigator !== "undefined" ? navigator.language : null
  return resolveLocale(storedLocale(), navigatorLang)
}

/**
 * Persist a language preference and load the page again so every string
 * (including the safety report built in pure functions) is regenerated in
 * the new locale.
 * @param {string} locale
 * @param {string} [href] - Localized page to navigate to (e.g. "/en/");
 *   reloads the current page when omitted
 */
export function setLocale(locale, href) {
  try {
    window.localStorage.setItem(STORAGE_KEY, locale)
  } catch {
    // ignore: localized pages pin their own locale; otherwise it re-resolves
  }
  // Mirrored in a cookie so the server-side redirect of "/" honors it.
  document.cookie = `${STORAGE_KEY}=${locale}; Path=/; Max-Age=31536000; SameSite=Lax`
  if (href) window.location.assign(href)
  else window.location.reload()
}

/** The locale active in this session (resolved once at load time). */
export const activeLocale = getLocale()

if (typeof document !== "undefined") {
  document.documentElement.lang = activeLocale
}

/** Options for a language selector ({ value, label }). */
export const localeOptions = Object.keys(localeNames).map((value) => ({
  value,
  label: localeNames[/** @type {Locale} */ (value)],
}))

/**
 * One dynamic import per catalog, so each becomes its own chunk.
 * @type {Record<Locale, () => Promise<{ [key: string]: Messages }>>}
 */
const loaders = {
  es: () => import("./es.js"),
  en: () => import("./en.js"),
  pt: () => import("./pt.js"),
  it: () => import("./it.js"),
  fr: () => import("./fr.js"),
  de: () => import("./de.js"),
}

/** @typedef {typeof import("./es.js").es} Messages */

/**
 * Active UI messages, resolved once at load time. Top-level await: only the
 * active catalog is downloaded, and every module importing this one runs
 * after it is ready, so `messages` reads synchronously everywhere.
 * @type {Messages}
 */
export const messages = (await loaders[activeLocale]())[activeLocale]
