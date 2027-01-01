import { describe, it, expect } from "vitest"
import { buildRampIssues, buildStationLimitIssues, calculateFlightPhases } from "./calculations"
import { localizeLandingIssue } from "./safetyDisplay"
import { KG_PER_LB } from "./units"
import { aircraftData } from "../data/aircraft"

const c152 = aircraftData["cessna-152"]
const c172 = aircraftData["cessna-172s"]
const da20 = aircraftData["diamond-da20-c1"]

describe("combined station limits", () => {
  it("accepts each baggage area at its own maximum while the total fits", () => {
    // Cessna 152: area 1 max 120, area 2 max 40, both together max 120
    expect(buildStationLimitIssues(c152, { baggage1: "80", baggage2: "40" })).toEqual([])
    expect(buildStationLimitIssues(c152, { baggage1: "120" })).toEqual([])
  })

  it("flags a total above the combined maximum with each area within its own", () => {
    const issues = buildStationLimitIssues(c152, { baggage1: "100", baggage2: "40" })

    expect(issues).toEqual([
      {
        type: "combined-max",
        station: "baggage1+baggage2",
        label: "Equipaje área 1 + Equipaje área 2",
        message:
          "Equipaje área 1 + Equipaje área 2: 140 lbs en total supera el máximo combinado (120 lbs)",
        value: 140,
        limit: 120,
        severity: "high",
      },
    ])
  })

  it("reports a station over its maximum and the combined limit separately", () => {
    const types = buildStationLimitIssues(c172, { baggage1: "100", baggage2: "60" }).map(
      (issue) => issue.type
    )
    expect(types).toEqual(["station-max", "combined-max"])
  })

  it("is part of the takeoff verdict", () => {
    const weights = { pilot: "170", baggage1: "100", baggage2: "40", fuel: "100" }
    const phases = calculateFlightPhases(c152, weights, "0")
    expect(buildRampIssues(c152, phases, weights).map((issue) => issue.type)).toEqual([
      "combined-max",
    ])
  })

  it("keeps a limit certified in kg exact", () => {
    const kg = (/** @type {number} */ value) => String(value / KG_PER_LB)
    // DA20-C1: 20 kg across the baggage compartment and its extension
    expect(buildStationLimitIssues(da20, { baggage1: kg(12), baggage2: kg(8) })).toEqual([])

    const [issue] = buildStationLimitIssues(da20, { baggage1: kg(12), baggage2: kg(8.5) })
    expect(issue.type).toBe("combined-max")
    expect(localizeLandingIssue(issue, "metric")).toBe(
      "Equipaje + Extensión de equipaje: 20.5 kg en total supera el máximo combinado (20 kg)"
    )
  })

  it("ignores aircraft without combined limits and keys without a station", () => {
    const plain = { ...c152, combinedLimits: undefined }
    expect(buildStationLimitIssues(plain, { baggage1: "100", baggage2: "40" })).toEqual([])

    const unknown = { ...c152, combinedLimits: [{ keys: ["baggage1", "pod"], max: 50 }] }
    const [issue] = buildStationLimitIssues(unknown, { baggage1: "60" })
    expect(issue.label).toBe("Equipaje área 1 + pod")
  })
})

describe("localizeLandingIssue for combined limits", () => {
  it("returns the imperial message untouched", () => {
    const [issue] = buildStationLimitIssues(c152, { baggage1: "100", baggage2: "40" })
    expect(localizeLandingIssue(issue, "imperial")).toBe(issue.message)
  })

  it("falls back to the message when the issue carries no numbers", () => {
    const issue = { type: "combined-max", message: "m" }
    expect(localizeLandingIssue(issue, "metric")).toBe("m")
  })
})
