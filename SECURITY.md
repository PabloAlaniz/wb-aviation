# Security policy

CheckCG is a static site: weights, aircraft and shared links are processed in
the browser and never stored on a server.

## Reporting a vulnerability

Please report security issues privately through
[GitHub security advisories](https://github.com/PabloAlaniz/wb-aviation/security/advisories/new)
instead of a public issue. Include the steps to reproduce and the affected URL
or file. You should get an answer within a week.

Errors in aircraft data (weights, arms, envelope limits) are safety issues but
not vulnerabilities: report them with the
[bug template](https://github.com/PabloAlaniz/wb-aviation/issues/new?template=bug.yml).

## Supported versions

Only the version deployed at [checkcg.com](https://checkcg.com) (the `main`
branch) is supported.

## Content Security Policy

Scripts run without `'unsafe-inline'`. Two policies apply to every page and
a script must satisfy both:

- A `<meta>` CSP that Astro writes into each page (`security.csp` in
  `astro.config.mjs`). It lists this origin, the analytics hosts and the
  SHA-256 hash of every inline script of that page. Astro hashes the scripts
  it renders itself; `is:inline` scripts must register theirs with
  `Astro.csp.insertScriptHash(inlineScriptHash(code))`
  (`src/utils/cspHash.js`), otherwise the browser blocks them.
- The `Content-Security-Policy` header of `functions/_middleware.js`
  (`src/utils/securityHeaders.js`). On HTML pages it has every directive but
  `script-src` and `default-src` (it can't know each page's hashes), plus
  `frame-ancestors`, which a `<meta>` policy can't set. Other responses (the
  service worker, redirects, the events endpoint) get the full policy.

Styles keep `'unsafe-inline'`: the charts render inline `style` attributes.
