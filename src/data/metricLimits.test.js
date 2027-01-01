import { describe, it, expect } from "vitest"
import { aircraftData } from "./aircraft"
import {
  buildLandingReport,
  buildRampIssues,
  buildStationLimitIssues,
  calculateFlightPhases,
  calculateWeightBalance,
} from "../utils/calculations"
import { buildLoadMargins } from "../utils/loadMargins"
import { KG_PER_LB, fuelVolumeToLbs, weightFromDisplay } from "../utils/units"

// Aircraft whose limits are certified in kg. A pilot working in kg loads to
// the certified figure, so that loading has to be within limits: the limits
// are stored as exact conversions, not as lbs rounded down.
// `loads` are kg per station; `fuel` takes whatever is left up to `mtow`.
const METRIC_AIRCRAFT = [
  {
    id: "tecnam-p2008-jc",
    mtow: 630,
    loads: { pilot: 85, copilot: 85, baggage: 20 },
    baggage: { baggage: 20 },
    usableFuel: { volume: 120, units: "metric" },
  },
  {
    id: "tecnam-p2002-jf",
    mtow: 580,
    mzfw: 580,
    loads: { pilot: 80, copilot: 80, baggage: 20 },
    baggage: { baggage: 20 },
    usableFuel: { volume: 99, units: "metric" },
  },
  {
    id: "diamond-da20-c1",
    mtow: 750,
    loads: { pilot: 85, copilot: 80, baggage1: 20 },
    baggage: { baggage1: 20, baggage2: 20 },
    usableFuel: { volume: 24, units: "imperial" },
  },
  {
    id: "diamond-da40-180",
    mtow: 1150,
    mlw: 1092,
    loads: { pilot: 85, copilot: 85, passenger1: 70, passenger2: 70, baggage: 30 },
    baggage: { baggage: 30 },
    usableFuel: { volume: 40.2, units: "imperial" },
  },
]

/** kg entered in the form, as the app stores it: lbs in a string. */
const fromKg = (/** @type {number} */ kg) => String(weightFromDisplay(kg, "metric"))

/**
 * Station weights (lbs strings) that bring the takeoff to `totalKg`, with the
 * fuel station taking what the fixed loads leave.
 */
function loadedTo(aircraft, loads, totalKg) {
  const fixedKg = Object.values(loads).reduce((sum, kg) => sum + kg, 0)
  const fuelKg = totalKg - aircraft.emptyWeight * KG_PER_LB - fixedKg
  /** @type {Record<string, string>} */
  const weights = { fuel: fromKg(fuelKg) }
  for (const [station, kg] of Object.entries(loads)) weights[station] = fromKg(kg)
  return weights
}

describe.each(METRIC_AIRCRAFT)("$id: limits certified in kg", (spec) => {
  const aircraft = aircraftData[spec.id]
  // landing at the certified MLW when it is lower than the MTOW
  const burn = spec.mlw === undefined ? "0" : fromKg(spec.mtow - spec.mlw)

  it("accepts a loading at the certified MTOW", () => {
    const weights = loadedTo(aircraft, spec.loads, spec.mtow)
    const results = calculateWeightBalance(aircraft, weights)
    const phases = calculateFlightPhases(aircraft, weights, burn)

    expect(results.totalWeight * KG_PER_LB).toBeCloseTo(spec.mtow, 6)
    expect(results.isWeightOk).toBe(true)
    expect(results.isCgOk).toBe(true)
    expect(buildRampIssues(aircraft, phases, weights)).toEqual([])
    expect(buildLandingReport(aircraft, phases).errors).toEqual([])
    expect(buildLoadMargins(aircraft, weights, burn)?.payloadAvailable).toBe(0)
  })

  it("rejects 0.1 kg above the certified MTOW", () => {
    const weights = loadedTo(aircraft, spec.loads, spec.mtow + 0.1)
    const results = calculateWeightBalance(aircraft, weights)

    expect(results.isWeightOk).toBe(false)
    expect(results.isCgOk).toBe(false) // above the top of the envelope
  })

  it("stores the certified MTOW exactly, as the top of the envelope", () => {
    expect(aircraft.maxWeight * KG_PER_LB).toBeCloseTo(spec.mtow, 9)
    const top = Math.max(...aircraft.cgEnvelope.points.map((point) => point.weight))
    expect(top).toBe(aircraft.maxWeight)
  })

  if (spec.mlw !== undefined) {
    it("rejects a landing 0.1 kg above the certified MLW", () => {
      const weights = loadedTo(aircraft, spec.loads, spec.mtow)
      const phases = calculateFlightPhases(aircraft, weights, fromKg(spec.mtow - spec.mlw - 0.1))
      const types = buildLandingReport(aircraft, phases).errors.map((error) => error.type)

      expect(types).toContain("landing-weight")
    })
  }

  if (spec.mzfw !== undefined) {
    it("accepts a zero-fuel weight at the certified MZFW", () => {
      const fixedKg = spec.mzfw - aircraft.emptyWeight * KG_PER_LB
      const weights = { pilot: fromKg(fixedKg / 2), copilot: fromKg(fixedKg / 2) }
      const phases = calculateFlightPhases(aircraft, weights, "0")
      const types = buildLandingReport(aircraft, phases).errors.map((error) => error.type)

      expect(types).not.toContain("zero-fuel-weight")
    })
  }

  it("accepts each baggage compartment at its certified maximum", () => {
    for (const [station, kg] of Object.entries(spec.baggage)) {
      expect(buildStationLimitIssues(aircraft, { [station]: fromKg(kg) })).toEqual([])
      const over = buildStationLimitIssues(aircraft, { [station]: fromKg(kg + 0.1) })
      const stations = over.filter((issue) => issue.type === "station-max")
      expect(stations.map((issue) => issue.station)).toEqual([station])
    }
  })

  it("accepts full usable fuel entered by volume", () => {
    const { volume, units } = spec.usableFuel
    const full = String(fuelVolumeToLbs(volume, units))
    expect(buildStationLimitIssues(aircraft, { fuel: full })).toEqual([])

    const overfilled = String(fuelVolumeToLbs(volume * 1.01, units))
    expect(buildStationLimitIssues(aircraft, { fuel: overfilled })).toHaveLength(1)
  })
})
