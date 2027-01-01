import { describe, it, expect } from "vitest"
import { aircraftData } from "./aircraft"
import { buildLandingReport, calculateFlightPhases } from "../utils/calculations"
import { JET_A_LB_PER_US_GAL } from "../utils/units"

// Published cruise fuel flows (lbs/h): long-range and high-speed cruise. The
// reference reserve has to cover 45 minutes at a flow between the two.
const PUBLISHED_FLOWS = [
  {
    id: "king-air-echo-90",
    longRange: 48 * JET_A_LB_PER_US_GAL,
    highSpeed: 69 * JET_A_LB_PER_US_GAL,
  },
  { id: "king-air-b200", longRange: 339, highSpeed: 700 },
  { id: "king-air-b200-medevac", longRange: 339, highSpeed: 700 },
  { id: "beech-1900d", longRange: 536, highSpeed: 746 },
]

describe.each(PUBLISHED_FLOWS)("$id: reference fuel reserve", ({ id, longRange, highSpeed }) => {
  const aircraft = aircraftData[id]
  const reserve = aircraft.safetyFactors.recommendedReserve.fuel
  const fuelKey = /** @type {import("../types").LoadStation} */ (
    aircraft.loadStations.find((station) => station.isFuel)
  ).key
  const warningTypes = (/** @type {number} */ fuelAtLanding) => {
    const weights = { pilot: "170", [fuelKey]: String(fuelAtLanding + 600) }
    const phases = calculateFlightPhases(aircraft, weights, "600")
    return buildLandingReport(aircraft, phases).warnings.map((issue) => issue.type)
  }

  it("covers 45 minutes between long-range and high-speed cruise", () => {
    expect(reserve).toBeGreaterThanOrEqual(0.75 * longRange)
    expect(reserve).toBeLessThanOrEqual(0.75 * highSpeed)
  })

  it("is listed as pending verification with its value", () => {
    expect(
      aircraft.dataValidation.pendingVerification.some((note) => note.includes(`(${reserve} lbs)`))
    ).toBe(true)
  })

  it("warns only when the fuel at landing is below it", () => {
    expect(warningTypes(reserve)).not.toContain("landing-fuel-reserve")
    expect(warningTypes(reserve - 1)).toContain("landing-fuel-reserve")
  })
})
