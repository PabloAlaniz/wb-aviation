import { describe, it, expect } from "vitest"
import {
  ASTRO_CSP,
  CSP_DIRECTIVES,
  DOCUMENT_CSP,
  DOCUMENT_CSP_DIRECTIVES,
  SECURITY_HEADERS,
  applySecurityHeaders,
  buildCsp,
} from "./securityHeaders"

describe("buildCsp", () => {
  it("joins directives and sources", () => {
    expect(buildCsp({ "default-src": ["'self'"], "img-src": ["'self'", "data:"] })).toBe(
      "default-src 'self'; img-src 'self' data:"
    )
  })

  it("keeps directives without sources", () => {
    expect(buildCsp({ "upgrade-insecure-requests": [] })).toBe("upgrade-insecure-requests")
  })
})

describe("content security policy", () => {
  const csp = SECURITY_HEADERS["Content-Security-Policy"]

  it("falls back to same-origin and blocks plugins, framing and <base> hijacking", () => {
    expect(csp).toContain("default-src 'self'")
    expect(csp).toContain("object-src 'none'")
    expect(csp).toContain("frame-ancestors 'none'")
    expect(csp).toContain("base-uri 'self'")
    expect(csp).toContain("form-action 'self'")
  })

  it("never allows inline scripts", () => {
    expect(CSP_DIRECTIVES["script-src"]).not.toContain("'unsafe-inline'")
    expect(ASTRO_CSP.scriptDirective.resources).not.toContain("'unsafe-inline'")
  })

  it("never allows eval or wildcard sources", () => {
    expect(csp).not.toContain("unsafe-eval")
    for (const sources of Object.values(CSP_DIRECTIVES)) {
      expect(sources).not.toContain("*")
      expect(sources).not.toContain("https:")
    }
  })

  it("only allows the analytics hosts beyond this origin", () => {
    const external = Object.values(CSP_DIRECTIVES)
      .flat()
      .filter((source) => source.startsWith("http"))
    expect([...new Set(external)].sort()).toEqual([
      "https://cloudflareinsights.com",
      "https://plausible.io",
      "https://static.cloudflareinsights.com",
    ])
  })
})

describe("HTML pages", () => {
  it("leave scripts to the page's <meta> policy (header has no script fallback)", () => {
    expect(DOCUMENT_CSP_DIRECTIVES).not.toHaveProperty("script-src")
    expect(DOCUMENT_CSP_DIRECTIVES).not.toHaveProperty("default-src")
    expect(DOCUMENT_CSP).not.toMatch(/(^|; )(script-src|default-src)\b/)
  })

  it("keep every other directive in the header, frame-ancestors included", () => {
    for (const [name, sources] of Object.entries(CSP_DIRECTIVES)) {
      if (name === "script-src" || name === "default-src") continue
      expect(DOCUMENT_CSP_DIRECTIVES[name]).toEqual(sources)
    }
  })
})

describe("astro security.csp (<meta> policy)", () => {
  const directiveNames = ASTRO_CSP.directives.map((d) => d.split(" ")[0])

  it("falls back to same-origin and carries the header's other directives", () => {
    expect(ASTRO_CSP.directives).toContain("default-src 'self'")
    expect(ASTRO_CSP.directives).toContain(
      "connect-src 'self' https://cloudflareinsights.com https://plausible.io"
    )
    expect(ASTRO_CSP.directives).toContain("object-src 'none'")
  })

  it("leaves script/style to their own options and header-only directives out", () => {
    // Astro rejects script-src/style-src in `directives`; frame-ancestors is
    // ignored in a <meta> policy.
    expect(directiveNames).not.toContain("script-src")
    expect(directiveNames).not.toContain("style-src")
    expect(directiveNames).not.toContain("frame-ancestors")
  })

  it("allows this origin and the analytics hosts for scripts", () => {
    expect(ASTRO_CSP.scriptDirective.resources).toEqual(CSP_DIRECTIVES["script-src"])
    expect(ASTRO_CSP.styleDirective.resources).toEqual(CSP_DIRECTIVES["style-src"])
  })
})

describe("applySecurityHeaders", () => {
  it("sets every header and keeps the existing ones", () => {
    const headers = applySecurityHeaders(new Headers({ "Content-Type": "application/json" }))
    expect(headers.get("Content-Type")).toBe("application/json")
    for (const [name, value] of Object.entries(SECURITY_HEADERS)) {
      expect(headers.get(name)).toBe(value)
    }
  })

  it("sends the full policy on non-HTML responses (service worker, redirects)", () => {
    expect(
      applySecurityHeaders(new Headers({ "Content-Type": "text/javascript" })).get(
        "Content-Security-Policy"
      )
    ).toBe(buildCsp(CSP_DIRECTIVES))
    expect(applySecurityHeaders(new Headers()).get("Content-Security-Policy")).toBe(
      buildCsp(CSP_DIRECTIVES)
    )
  })

  it("sends the script-less document policy on HTML pages", () => {
    const headers = applySecurityHeaders(
      new Headers({ "Content-Type": "text/html; charset=utf-8" })
    )
    expect(headers.get("Content-Security-Policy")).toBe(DOCUMENT_CSP)
  })

  it("overrides weaker values", () => {
    const headers = applySecurityHeaders(new Headers({ "X-Frame-Options": "ALLOWALL" }))
    expect(headers.get("X-Frame-Options")).toBe("DENY")
    expect(headers.get("X-Content-Type-Options")).toBe("nosniff")
  })
})
