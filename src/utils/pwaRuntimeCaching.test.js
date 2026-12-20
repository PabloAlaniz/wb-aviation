import { describe, it, expect } from "vitest"
import { readFileSync } from "node:fs"
import { dirname } from "node:path"
import { ROUTE_LOCALES } from "./routes"

// The runtime caching urlPattern in astro.config.mjs is serialized into sw.js,
// so it holds the locale list as a literal instead of reading ROUTE_LOCALES.
describe("service worker locale page pattern", () => {
  const dir = dirname(import.meta.filename ?? new URL(import.meta.url).pathname)
  const config = readFileSync(`${dir}/../../astro.config.mjs`, "utf8")

  it("lists every route locale in the runtime caching urlPattern", () => {
    const literal = config.match(/request\.mode === "navigate" && \/\^\\\/\(\?:([a-z|]+)\)\\\/\//)
    expect(literal).not.toBeNull()
    expect(literal[1].split("|").sort()).toEqual([...ROUTE_LOCALES].sort())
  })
})
