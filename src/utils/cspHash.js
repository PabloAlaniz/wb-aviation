import { createHash } from "node:crypto"

/**
 * CSP source of an inline script, e.g. "sha256-...". Astro hashes the scripts
 * it renders itself, but not `is:inline` ones: pages hash those with this and
 * pass the result to `Astro.csp.insertScriptHash` (build time only).
 * @param {string} content - Exact text between <script> and </script>
 * @returns {`sha256-${string}`}
 */
export function inlineScriptHash(content) {
  return `sha256-${createHash("sha256").update(content, "utf8").digest("base64")}`
}
