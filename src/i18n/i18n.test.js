import { describe, it, expect } from "vitest"
import {
  resolveLocale,
  localeNames,
  localeOptions,
  DEFAULT_LOCALE,
  activeLocale,
  messages,
} from "./index"
import { locales } from "./catalogs"
import { es } from "./es"
import { siteLocales, siteSections } from "./site"

describe("resolveLocale", () => {
  it("prefers a valid stored preference over the browser language", () => {
    expect(resolveLocale("en", "es-AR")).toBe("en")
    expect(resolveLocale("es", "en-US")).toBe("es")
  })

  it("falls back to the browser language when there is no stored preference", () => {
    expect(resolveLocale(null, "en-US")).toBe("en")
    expect(resolveLocale(undefined, "es-AR")).toBe("es")
  })

  it("ignores an unsupported stored preference", () => {
    expect(resolveLocale("ja", "en-GB")).toBe("en")
  })

  it("defaults when neither preference nor browser language is supported", () => {
    expect(resolveLocale(null, "ja-JP")).toBe(DEFAULT_LOCALE)
    expect(resolveLocale(null, null)).toBe(DEFAULT_LOCALE)
  })
})

describe("locale catalog", () => {
  it("exposes one named option per locale", () => {
    expect(localeOptions.map((o) => o.value).sort()).toEqual(Object.keys(locales).sort())
    expect(localeOptions.every((o) => typeof o.label === "string" && o.label.length > 0)).toBe(true)
  })

  it("loads the active locale's catalog as `messages`", () => {
    expect(messages).toBe(locales[activeLocale])
  })

  it("has a display name for every locale", () => {
    for (const code of Object.keys(locales)) {
      expect(localeNames[code]).toBeTruthy()
    }
  })
})

/** Recursively collect the shape (keys + leaf typeof) of a messages object. */
function shapeOf(obj, prefix = "") {
  return Object.entries(obj).flatMap(([key, value]) => {
    const path = prefix ? `${prefix}.${key}` : key
    return value && typeof value === "object" ? shapeOf(value, path) : [`${path}:${typeof value}`]
  })
}

describe("locale parity", () => {
  const reference = shapeOf(es).sort()

  for (const [code, catalog] of Object.entries(locales)) {
    it(`"${code}" mirrors the Spanish structure (same keys and value kinds)`, () => {
      expect(shapeOf(catalog).sort()).toEqual(reference)
    })
  }
})

describe("build-time-only sections (src/i18n/site)", () => {
  const BUILD_ONLY = ["guides", "seo"]
  const reference = shapeOf(siteSections.es).sort()

  it("covers exactly the client locales", () => {
    expect(Object.keys(siteSections).sort()).toEqual(Object.keys(locales).sort())
    expect(Object.keys(siteLocales).sort()).toEqual(Object.keys(locales).sort())
  })

  for (const [code, sections] of Object.entries(siteSections)) {
    it(`"${code}" mirrors the Spanish structure (same keys and value kinds)`, () => {
      expect(shapeOf(sections).sort()).toEqual(reference)
    })
  }

  it("holds only the build-time sections", () => {
    for (const sections of Object.values(siteSections)) {
      expect(Object.keys(sections).sort()).toEqual(BUILD_ONLY)
    }
  })

  it("keeps them out of the client catalogs bundled with the islands", () => {
    for (const catalog of Object.values(locales)) {
      for (const key of BUILD_ONLY) expect(catalog).not.toHaveProperty(key)
    }
  })

  it("merges each locale's client catalog with its build-time sections", () => {
    for (const [code, merged] of Object.entries(siteLocales)) {
      const catalog = locales[/** @type {keyof typeof locales} */ (code)]
      const sections = siteSections[/** @type {keyof typeof siteSections} */ (code)]
      expect(shapeOf(merged).sort()).toEqual([...shapeOf(catalog), ...shapeOf(sections)].sort())
    }
  })
})
