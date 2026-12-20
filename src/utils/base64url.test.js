import { describe, expect, it } from "vitest"
import { fromBase64Url, toBase64Url } from "./base64url"

describe("toBase64Url / fromBase64Url", () => {
  it.each([
    ["ascii", '{"v":1,"a":"c172"}'],
    ["UTF-8", "Aeroclub São Paulo · Ñandú ✈"],
    ["bytes mapping to + and /", "\u00fb\u00ff\u00fe?>"],
    ["single char (padding of 2)", "a"],
    ["two chars (padding of 1)", "ab"],
  ])("round-trips %s", (_, text) => {
    const encoded = toBase64Url(text)
    expect(encoded).toMatch(/^[A-Za-z0-9_-]+$/)
    expect(fromBase64Url(encoded)).toBe(text)
  })

  it("matches the standard base64 alphabet swap without padding", () => {
    expect(toBase64Url("\u00fb\u00ff")).toBe("w7vDvw")
    expect(toBase64Url('{"v":1}')).toBe("eyJ2IjoxfQ")
  })

  it.each([
    ["empty", ""],
    ["padding", "eyJ2IjoxfQ=="],
    ["standard base64 characters", "ab+/"],
    ["invalid length", "a"],
    ["invalid UTF-8", btoa("\xff\xfe\xfd").replace(/\//g, "_")],
  ])("returns null for %s", (_, encoded) => {
    expect(fromBase64Url(encoded)).toBeNull()
  })
})
