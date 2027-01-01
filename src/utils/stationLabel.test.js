import { describe, it, expect } from "vitest"
import { resolveCombinedLabel, resolveStationLabel } from "./stationLabel"
import { aircraftData } from "../data/aircraft"
import { es } from "../i18n/es"
import { en } from "../i18n/en"
import { pt } from "../i18n/pt"

describe("resolveStationLabel", () => {
  it("resolves labelKey in each locale", () => {
    const station = { key: "pilot", labelKey: "stations.pilot" }

    expect(resolveStationLabel(station, es)).toBe("Piloto")
    expect(resolveStationLabel(station, en)).toBe("Pilot")
    expect(resolveStationLabel(station, pt)).toBe("Piloto")
    expect(resolveStationLabel({ key: "fuel", labelKey: "stations.fuel" }, pt)).toBe("Combustível")
  })

  it("falls back to the raw label when the key is unknown or missing", () => {
    expect(resolveStationLabel({ key: "x", labelKey: "stations.nope", label: "Bodega" }, es)).toBe(
      "Bodega"
    )
    expect(resolveStationLabel({ key: "x", label: "Bodega" }, es)).toBe("Bodega")
  })

  it("does not resolve keys that point at non-string messages", () => {
    expect(resolveStationLabel({ key: "x", labelKey: "stations", label: "L" }, es)).toBe("L")
    expect(resolveStationLabel({ key: "x", labelKey: "app.title", label: "L" }, es)).toBe("L")
  })

  it("falls back to the station key as a last resort", () => {
    expect(resolveStationLabel({ key: "cargo" }, es)).toBe("cargo")
  })
})

describe("resolveCombinedLabel", () => {
  const c152 = aircraftData["cessna-152"]
  const limit = { keys: ["baggage1", "baggage2"], max: 120 }

  it("joins the labels of the stations in each locale", () => {
    expect(resolveCombinedLabel(c152, limit, es)).toBe("Equipaje área 1 + Equipaje área 2")
    expect(resolveCombinedLabel(c152, limit, en)).toBe("Baggage area 1 + Baggage area 2")
  })

  it("falls back to the key of a station the aircraft does not have", () => {
    expect(resolveCombinedLabel(c152, { keys: ["baggage1", "pod"], max: 50 }, es)).toBe(
      "Equipaje área 1 + pod"
    )
  })
})
