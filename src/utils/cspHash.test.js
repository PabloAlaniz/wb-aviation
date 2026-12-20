import { describe, it, expect } from "vitest"
import { inlineScriptHash } from "./cspHash"

describe("inlineScriptHash", () => {
  it("is the base64 SHA-256 CSP source of the script text", () => {
    // Known vector: echo -n 'alert(1)' | openssl dgst -sha256 -binary | base64
    expect(inlineScriptHash("alert(1)")).toBe("sha256-bhHHL3z2vDgxUt0W3dWQOrprscmda2Y5pLsLg4GF+pI=")
  })

  it("changes with any byte of the script", () => {
    expect(inlineScriptHash("alert(1)")).not.toBe(inlineScriptHash("alert(1) "))
  })
})
