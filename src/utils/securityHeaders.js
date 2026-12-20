/**
 * HTTP security headers for every response of the Cloudflare Pages deployment
 * (pages, assets, redirects and the events endpoint).
 *
 * Pure functions, used by functions/_middleware.js and unit tests.
 */

/** Cloudflare Web Analytics: beacon script and its reporting endpoint. */
const CLOUDFLARE_INSIGHTS_SCRIPT = "https://static.cloudflareinsights.com"
const CLOUDFLARE_INSIGHTS_REPORT = "https://cloudflareinsights.com"
/** Optional Plausible analytics (src/analytics.js). */
const PLAUSIBLE = "https://plausible.io"

/** Scripts: this origin (bundled modules, service worker) plus analytics. */
const SCRIPT_SOURCES = ["'self'", CLOUDFLARE_INSIGHTS_SCRIPT, PLAUSIBLE]
/** Styles keep 'unsafe-inline': the charts render inline style attributes. */
const STYLE_SOURCES = ["'self'", "'unsafe-inline'"]

/**
 * Full Content Security Policy: the header of every non-HTML response
 * (service worker, scripts, redirects, the events endpoint).
 *
 * No 'unsafe-inline' for scripts. HTML pages get their script policy from
 * the <meta> CSP Astro writes into each page (ASTRO_CSP), which carries the
 * SHA-256 hash of every inline script of that page.
 * @type {Record<string, string[]>}
 */
export const CSP_DIRECTIVES = {
  "default-src": ["'self'"],
  "script-src": SCRIPT_SOURCES,
  "style-src": STYLE_SOURCES,
  // data:/blob: cover the share QR code and the printable load sheet.
  "img-src": ["'self'", "data:", "blob:"],
  "font-src": ["'self'", "data:"],
  "connect-src": ["'self'", CLOUDFLARE_INSIGHTS_REPORT, PLAUSIBLE],
  "media-src": ["'self'"],
  "frame-src": ["'none'"],
  "worker-src": ["'self'"],
  "manifest-src": ["'self'"],
  "object-src": ["'none'"],
  "base-uri": ["'self'"],
  "form-action": ["'self'"],
  "frame-ancestors": ["'none'"],
  // No upgrade-insecure-requests: the site has no http:// resources (HSTS
  // covers the rest) and it breaks `wrangler pages dev` over plain http.
}

/** Directives a <meta> CSP can't carry (browsers ignore them there). */
const HEADER_ONLY = ["frame-ancestors"]

/**
 * Header CSP of HTML pages: everything but scripts. A page must satisfy both
 * the header and its <meta> policy, so a header `script-src` (or a
 * `default-src` it would fall back to) without the page's hashes would block
 * its inline scripts. Scripts are left to the <meta> policy, every other
 * fetch directive is spelled out here.
 * @type {Record<string, string[]>}
 */
export const DOCUMENT_CSP_DIRECTIVES = Object.fromEntries(
  Object.entries(CSP_DIRECTIVES).filter(([name]) => name !== "default-src" && name !== "script-src")
)

/**
 * `security.csp` of astro.config.mjs: Astro writes it as a <meta> CSP into
 * every page, adding the hashes of the scripts it renders (island hydration,
 * inlined bundles) and those inserted with `Astro.csp.insertScriptHash` (the
 * `is:inline` scripts of Base.astro and index.astro).
 */
export const ASTRO_CSP = {
  algorithm: /** @type {const} */ ("SHA-256"),
  directives: Object.entries(CSP_DIRECTIVES)
    .filter(
      ([name]) => name !== "script-src" && name !== "style-src" && !HEADER_ONLY.includes(name)
    )
    .map(([name, sources]) => [name, ...sources].join(" ")),
  scriptDirective: { resources: SCRIPT_SOURCES },
  styleDirective: { resources: STYLE_SOURCES },
}

/** @param {Record<string, string[]>} [directives] */
export function buildCsp(directives = CSP_DIRECTIVES) {
  return Object.entries(directives)
    .map(([name, sources]) => [name, ...sources].join(" "))
    .join("; ")
}

/** Browser features the app never uses. */
const PERMISSIONS_POLICY = [
  "accelerometer",
  "browsing-topics",
  "camera",
  "geolocation",
  "gyroscope",
  "magnetometer",
  "microphone",
  "payment",
  "usb",
]
  .map((feature) => `${feature}=()`)
  .join(", ")

/** @type {Readonly<Record<string, string>>} */
export const SECURITY_HEADERS = Object.freeze({
  "Content-Security-Policy": buildCsp(CSP_DIRECTIVES),
  "Strict-Transport-Security": "max-age=31536000",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": PERMISSIONS_POLICY,
  "Cross-Origin-Opener-Policy": "same-origin",
})

/** Header CSP of HTML pages (see DOCUMENT_CSP_DIRECTIVES). */
export const DOCUMENT_CSP = buildCsp(DOCUMENT_CSP_DIRECTIVES)

/** @param {Headers} headers */
function isHtml(headers) {
  return /^\s*text\/html\b/i.test(headers.get("Content-Type") ?? "")
}

/**
 * Set the security headers on a Headers object (in place). HTML responses
 * get DOCUMENT_CSP; their script policy is the page's own <meta> CSP.
 * @param {Headers} headers
 * @returns {Headers}
 */
export function applySecurityHeaders(headers) {
  for (const [name, value] of Object.entries(SECURITY_HEADERS)) headers.set(name, value)
  if (isHtml(headers)) headers.set("Content-Security-Policy", DOCUMENT_CSP)
  return headers
}
