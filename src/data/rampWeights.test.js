import { describe, it, expect } from "vitest"
import { aircraftData } from "./aircraft"
import {
  buildRampIssues,
  buildStationLimitIssues,
  calculateFlightPhases,
  exceedsWeightLimit,
} from "../utils/calculations"
import { KG_PER_LB } from "../utils/units"

// Piston aircraft whose documents allow a ramp weight above the takeoff
// weight: the difference is the fuel for start, taxi and run-up.
const RAMP_WEIGHTS = [
  { id: "cessna-172s", ramp: 2558, taxi: 8 },
  { id: "cessna-152", ramp: 1675, taxi: 5 },
  { id: "piper-pa-28-161-warrior", ramp: 2447, taxi: 7 },
  { id: "diamond-da20-c1", ramp: 753 / KG_PER_LB, taxi: 3 / KG_PER_LB }, // 753 kg, 750 kg at takeoff
]

describe.each(RAMP_WEIGHTS)("$id: max ramp weight", ({ id, ramp, taxi }) => {
  const aircraft = aircraftData[id]
  // everything but 60 lbs of fuel on the pilot seat: only the totals matter here
  const loadedTo = (/** @type {number} */ total) => ({
    pilot: String(total - aircraft.emptyWeight - 60),
    fuel: "60",
  })
  const rampIssueTypes = (/** @type {number} */ total) => {
    const weights = loadedTo(total)
    const phases = calculateFlightPhases(aircraft, weights, "0", String(taxi))
    return buildRampIssues(aircraft, phases, weights).map((issue) => issue.type)
  }

  it("declares the documented ramp weight", () => {
    expect(aircraft.maxRampWeight).toBeCloseTo(ramp, 9)
    expect(aircraft.maxRampWeight - aircraft.maxWeight).toBeCloseTo(taxi, 6)
  })

  it("accepts a loading at the ramp weight that burns down to the takeoff weight", () => {
    const phases = calculateFlightPhases(aircraft, loadedTo(ramp), "0", String(taxi))

    expect(rampIssueTypes(ramp)).toEqual([])
    expect(phases.takeoff.totalWeight).toBeCloseTo(aircraft.maxWeight, 6)
    expect(exceedsWeightLimit(phases.takeoff.totalWeight, aircraft.maxWeight)).toBe(false)
  })

  it("rejects a loading above the ramp weight", () => {
    expect(rampIssueTypes(ramp + 1)).toEqual(["ramp-weight"])
  })
})

describe("diamond-da20-c1: usable fuel", () => {
  const da20 = aircraftData["diamond-da20-c1"]

  it("accepts full tanks at the density of the flight manual (6.01 lb/gal)", () => {
    expect(buildStationLimitIssues(da20, { fuel: String(24 * 6.01) })).toEqual([])
    expect(buildStationLimitIssues(da20, { fuel: String(24 * 6) })).toEqual([])
    expect(buildStationLimitIssues(da20, { fuel: "145" })).toHaveLength(1)
  })
})
