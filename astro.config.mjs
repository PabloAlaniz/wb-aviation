// @ts-check
import { defineConfig } from "astro/config"
import react from "@astrojs/react"
import sitemap from "@astrojs/sitemap"
import { AstroPWAIntegration } from "@vite-pwa/astro"
import tailwindcss from "@tailwindcss/vite"
import {
  SITE_URL,
  ROUTE_LOCALES,
  DEFAULT_ROUTE_LOCALE,
  localizedPageGroups,
} from "./src/utils/routes.js"
import { PAGES_UPDATED } from "./src/content/pages/index.js"
import { readFileSync, readdirSync } from "node:fs"
import { guideTranslationGroups } from "./src/content/guides/registry.js"
import { aircraftData } from "./src/data/aircraft.js"
import { pwaManifest } from "./src/utils/pwaManifest.js"
import { guideFrontmatterDates, sitemapLastmod } from "./src/utils/sitemapLastmod.js"
import { ASTRO_CSP } from "./src/utils/securityHeaders.js"

// <lastmod> of every page: aircraft data verification and guide update dates.
const guidesDir = new URL("./src/content/guides/", import.meta.url)
const guideDates = readdirSync(guidesDir, { recursive: true, encoding: "utf8" })
  .filter((file) => file.endsWith(".md"))
  .map((file) => guideFrontmatterDates(readFileSync(new URL(file, guidesDir), "utf8")))
  .filter((dates) => dates !== null)
// Pages whose path differs per language (guides, glossary, methodology): the
// sitemap's automatic i18n matching only pairs identical paths.
const translationGroups = [...guideTranslationGroups(), ...localizedPageGroups()]
const lastmod = sitemapLastmod({
  aircraft: aircraftData,
  guides: guideDates,
  pages: localizedPageGroups()
    .flatMap((group) => Object.values(group))
    .map((path) => ({ path, updated: PAGES_UPDATED })),
})

// Every page under a locale folder (/es/..., /en/...). Kept in sync with the
// literal in the runtime caching urlPattern, which is serialized into sw.js and
// cannot read ROUTE_LOCALES.
const LOCALE_PAGE_PATTERN = new RegExp(`^/(?:${ROUTE_LOCALES.join("|")})/`)

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  output: "static",
  // Guides have no code blocks; Shiki's inline styles would also clash with the CSP.
  markdown: { syntaxHighlight: false },
  site: SITE_URL,
  // Every localized page lives in a folder: /es/cessna-172s/ -> es/cessna-172s/index.html
  build: { format: "directory" },
  // <meta> Content Security Policy with the hash of every inline script, so
  // scripts need no 'unsafe-inline'. The header policy of functions/_middleware.js
  // leaves scripts to it (src/utils/securityHeaders.js).
  security: { csp: ASTRO_CSP },
  i18n: {
    locales: [...ROUTE_LOCALES],
    defaultLocale: DEFAULT_ROUTE_LOCALE,
    routing: {
      // All locales are prefixed (/es/, /en/, /pt/, /it/, /fr/, /de/). The root page (/) stays a
      // working calculator (shared ?s= / ?fleet= links) and redirects to the
      // preferred language client-side, so no automatic redirect here.
      prefixDefaultLocale: true,
      redirectToDefaultLocale: false,
    },
  },
  integrations: [
    react(),
    sitemap({
      // `/` is the x-default language picker: each locale has its own home.
      filter: (page) => page !== `${SITE_URL}/`,
      i18n: {
        defaultLocale: DEFAULT_ROUTE_LOCALE,
        locales: Object.fromEntries(ROUTE_LOCALES.map((locale) => [locale, locale])),
      },
      // Localized paths (/es/guias/x/ vs /en/guides/y/) can't be paired by the
      // automatic i18n matching: set their alternates explicitly.
      serialize: (item) => {
        const date = lastmod.get(item.url.slice(SITE_URL.length))
        if (date) item.lastmod = date
        const group = translationGroups.find((paths) =>
          Object.values(paths).some((path) => `${SITE_URL}${path}` === item.url)
        )
        if (!group) return item
        return {
          ...item,
          links: ROUTE_LOCALES.map((locale) => ({
            lang: locale,
            url: `${SITE_URL}${group[locale]}`,
          })),
        }
      },
    }),
    AstroPWAIntegration({
      registerType: "autoUpdate",
      // Registered from Base.astro through virtual:pwa-register.
      injectRegister: false,
      // pwa-512.png is listed twice in the manifest (any + maskable): precache
      // the icons through globPatterns instead, once each.
      includeManifestIcons: false,
      // Default manifest (root page). Localized pages link their own
      // /{lang}/manifest.webmanifest (src/pages/[lang]/manifest.webmanifest.js).
      manifest: pwaManifest({
        name: "CheckCG - Peso y balance de aeronaves",
        description:
          "Calculador de peso y balance (Weight & Balance) de aeronaves basado en datos oficiales de la FAA",
        lang: "es",
        startUrl: "/",
      }),
      generateSW: {
        // Precache only the app shell, so the first install stays light on
        // mobile: every JS/CSS chunk, the icons and web manifests, the root
        // calculator (/index.html, also the offline fallback) and the 6 locale
        // homes (/{lang}/index.html). The root web manifest is added by the
        // plugin; the localized ones (/{lang}/manifest.webmanifest) are matched
        // here. Aircraft, guide, glossary and methodology pages are cached at
        // runtime when visited (see runtimeCaching).
        globPatterns: [
          "_astro/**/*.{js,css,svg,ico}",
          "index.html",
          "*/index.html",
          "*/manifest.webmanifest",
          "pwa-*.png",
        ],
        // Offline navigations to an unknown URL outside the locale folders fall
        // back to the root calculator (it redirects to the preferred language).
        navigateFallback: "/index.html",
        // Plain files (llms.txt, sitemaps, IndexNow key) are never app pages.
        // Locale pages are left to the runtime route below, which falls back
        // to the same root calculator when offline and not cached: a
        // NavigationRoute would answer them before it, online too.
        navigateFallbackDenylist: [/\.(txt|xml|webmanifest)$/, LOCALE_PAGE_PATTERN],
        runtimeCaching: [
          {
            urlPattern: ({ request, url }) =>
              request.mode === "navigate" && /^\/(?:es|en|pt|it|fr|de)\//.test(url.pathname),
            // Fresh page when online; the cached copy after 3 s without an
            // answer or offline; the root calculator if never visited.
            handler: "NetworkFirst",
            options: {
              cacheName: "pages",
              networkTimeoutSeconds: 3,
              expiration: { maxEntries: 60, maxAgeSeconds: 30 * 24 * 60 * 60 },
              cacheableResponse: { statuses: [200] },
              precacheFallback: { fallbackURL: "/index.html" },
            },
          },
        ],
      },
      // Pages are built as /es/x/index.html and served as /es/x/: precache them
      // under the trailing-slash URL, otherwise every navigation misses the
      // precache and falls back to "/" (which redirects to the stored locale).
      experimental: { directoryAndTrailingSlashHandler: true },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
    // Expose VITE_* (legacy, pre-Astro) as well as Astro's PUBLIC_* env vars.
    envPrefix: ["PUBLIC_", "VITE_"],
  },
})
