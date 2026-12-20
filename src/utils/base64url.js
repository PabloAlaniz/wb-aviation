/**
 * base64url (RFC 4648 §5) of UTF-8 text, used by the share and fleet links.
 * Hand-rolled on btoa/atob: Uint8Array.prototype.toBase64 is not Baseline yet.
 */

const BASE64URL_PATTERN = /^[A-Za-z0-9_-]+$/

/**
 * @param {string} text
 * @returns {string} base64url (no padding) of the UTF-8 bytes
 */
export function toBase64Url(text) {
  const bytes = new TextEncoder().encode(text)
  let binary = ""
  for (const byte of bytes) binary += String.fromCharCode(byte)
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "")
}

/**
 * Decode unpadded base64url to UTF-8 text. Never throws.
 * @param {string} encoded
 * @returns {string | null} null when the input is empty, has characters outside
 *   the base64url alphabet (including `=` padding), is not valid base64 or is
 *   not valid UTF-8
 */
export function fromBase64Url(encoded) {
  if (!BASE64URL_PATTERN.test(encoded)) return null
  try {
    const base64 = encoded.replace(/-/g, "+").replace(/_/g, "/")
    const binary = atob(base64 + "=".repeat((4 - (base64.length % 4)) % 4))
    const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0))
    return new TextDecoder("utf-8", { fatal: true }).decode(bytes)
  } catch {
    return null
  }
}
