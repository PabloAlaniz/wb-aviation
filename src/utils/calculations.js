/**
 * Weight & Balance calculation utilities
 * Extracted for testing and reusability
 */
import { messages as m } from "../i18n"
import { resolveStationLabel } from "./stationLabel"
import { trimNumber } from "./units"

/** Fuel amounts this close (lbs) are equal: absorbs floating-point leftovers. */
const FUEL_TOLERANCE_LBS = 1e-6

/**
 * Weights this close (lbs) to a limit still count as within it. Limits
 * certified in kg are stored as their exact lbs conversion and loads entered
 * in kg are converted one by one, so a loading at the limit can sum a few
 * ulps above it.
 */
export const WEIGHT_TOLERANCE_LBS = 1e-6

/**
 * Whether a weight is above a weight limit (both in lbs).
 * @param {number} weight
 * @param {number} limit
 */
export function exceedsWeightLimit(weight, limit) {
  return weight > limit + WEIGHT_TOLERANCE_LBS
}

/**
 * Check if a point (CG, weight) is inside the CG envelope
 * Uses ray casting algorithm
 * @param {number} cg - Center of gravity position (arm)
 * @param {number} weight - Total weight
 * @param {import('../types').EnvelopePoint[]} envelopePoints - Envelope polygon points
 * @returns {boolean} - True if point is inside envelope
 */
export function isPointInEnvelope(cg, weight, envelopePoints) {
  if (!envelopePoints || envelopePoints.length < 3) {
    return false
  }

  // Un punto sobre el borde es legal (p. ej. carga exacta al peso máximo)
  if (isPointOnEnvelopeEdge(cg, weight, envelopePoints)) {
    return true
  }

  let inside = false
  let j = envelopePoints.length - 1

  for (let i = 0; i < envelopePoints.length; i++) {
    const xi = envelopePoints[i].arm
    const yi = envelopePoints[i].weight
    const xj = envelopePoints[j].arm
    const yj = envelopePoints[j].weight

    if (yi > weight !== yj > weight && cg < ((xj - xi) * (weight - yi)) / (yj - yi) + xi) {
      inside = !inside
    }
    j = i
  }

  return inside
}

/**
 * Whether a point lies on one of the envelope's edges, within a small
 * tolerance so floating-point sums don't flip a limit loading to "outside".
 * @param {number} cg
 * @param {number} weight
 * @param {import('../types').EnvelopePoint[]} envelopePoints
 * @param {number} [tolerance] - in the envelope's units (in / lbs)
 */
export function isPointOnEnvelopeEdge(cg, weight, envelopePoints, tolerance = 1e-6) {
  for (let i = 0, j = envelopePoints.length - 1; i < envelopePoints.length; j = i++) {
    const a = envelopePoints[j]
    const b = envelopePoints[i]
    const dx = b.arm - a.arm
    const dy = b.weight - a.weight
    const lengthSq = dx * dx + dy * dy
    if (lengthSq === 0) continue
    // proyección del punto sobre el segmento, acotada a sus extremos
    const t = Math.max(0, Math.min(1, ((cg - a.arm) * dx + (weight - a.weight) * dy) / lengthSq))
    const distance = Math.hypot(cg - (a.arm + t * dx), weight - (a.weight + t * dy))
    if (distance <= tolerance) return true
  }
  return false
}

/**
 * Forward and aft CG limits of the envelope at a given weight: where the
 * horizontal line at that weight crosses the polygon. Envelopes narrow with
 * weight, so these are tighter than the absolute `cgLimits` near max weight.
 * @param {import('../types').EnvelopePoint[] | undefined} envelopePoints
 * @param {number} weight - lbs
 * @returns {{ forward: number, aft: number } | null} null when the weight is
 *   above or below the envelope (or there is no envelope)
 */
export function envelopeCgRangeAt(envelopePoints, weight) {
  if (!envelopePoints || envelopePoints.length < 3) return null
  /** @type {number[]} */
  const arms = []
  for (let i = 0, j = envelopePoints.length - 1; i < envelopePoints.length; j = i++) {
    const a = envelopePoints[j]
    const b = envelopePoints[i]
    if (weight < Math.min(a.weight, b.weight) || weight > Math.max(a.weight, b.weight)) continue
    if (a.weight === b.weight) arms.push(a.arm, b.arm)
    else arms.push(a.arm + ((weight - a.weight) / (b.weight - a.weight)) * (b.arm - a.arm))
  }
  if (arms.length === 0) return null
  return { forward: Math.min(...arms), aft: Math.max(...arms) }
}

/**
 * Calculate moment from weight and arm
 * @param {number} weight - Weight in lbs
 * @param {number} arm - Arm (station) in inches
 * @returns {number} - Moment (lb-in)
 */
export function calculateMoment(weight, arm) {
  return weight * arm
}

/**
 * Calculate center of gravity from total weight and moment
 * @param {number} totalMoment - Total moment (lb-in)
 * @param {number} totalWeight - Total weight (lbs)
 * @returns {number} - Center of gravity position (inches)
 */
export function calculateCG(totalMoment, totalWeight) {
  if (totalWeight === 0) return 0
  return totalMoment / totalWeight
}

/**
 * Load of a station in lbs from its raw input. Empty, invalid and negative
 * values count as no load: a negative load would lower the gross weight and
 * hide an overweight or out-of-envelope condition.
 * @param {string | number | undefined} value
 * @returns {number}
 */
export function parseStationWeight(value) {
  return Math.max(0, Number.parseFloat(String(value)) || 0)
}

/**
 * Calculate total weight and balance for an aircraft.
 * Iterates over every numeric station defined in aircraft.stations, so it
 * works for any aircraft regardless of its cabin configuration.
 * @param {import('../types').Aircraft} aircraft - Aircraft data with emptyWeight, emptyArm, stations
 * @param {import('../types').StationWeights} weights - Weights for each station (keyed by station name)
 * @returns {import('../types').WeightBalanceResult | null} - Calculation results
 */
export function calculateWeightBalance(aircraft, weights) {
  if (!aircraft || !weights) return null

  let totalWeight = aircraft.emptyWeight
  let totalMoment = calculateMoment(aircraft.emptyWeight, aircraft.emptyArm)

  for (const [station, arm] of Object.entries(aircraft.stations)) {
    if (typeof arm !== "number") continue // skip non-station entries like "notes"
    const weight = parseStationWeight(weights[station])
    totalWeight += weight
    totalMoment += calculateMoment(weight, arm)
  }

  const centerOfGravity = calculateCG(totalMoment, totalWeight)

  // Validate limits
  const isWeightOk = !exceedsWeightLimit(totalWeight, aircraft.maxWeight)
  const isCgOk = isPointInEnvelope(centerOfGravity, totalWeight, aircraft.cgEnvelope?.points || [])

  return {
    totalWeight,
    totalMoment,
    centerOfGravity,
    isWeightOk,
    isCgOk,
    maxWeight: aircraft.maxWeight,
    cgLimits: aircraft.cgLimits,
  }
}

/**
 * Validate safety conditions for flight
 * @param {import('../types').Aircraft} aircraft - Aircraft data
 * @param {number} totalWeight - Total weight
 * @param {number} centerOfGravity - CG position
 * @returns {import('../types').SafetyValidation} - Safety validation results
 */
export function validateSafetyConditions(aircraft, totalWeight, centerOfGravity) {
  /** @type {import('../types').SafetyIssue[]} */
  const warnings = []
  /** @type {import('../types').SafetyIssue[]} */
  const errors = []

  // Weight checks
  if (exceedsWeightLimit(totalWeight, aircraft.maxWeight)) {
    errors.push({
      type: "weight",
      message: `Peso excede máximo permitido (${trimNumber(aircraft.maxWeight, 1)} lbs)`,
      value: totalWeight,
      limit: aircraft.maxWeight,
    })
  } else if (totalWeight > aircraft.maxWeight * (aircraft.safetyFactors?.weightMargin || 0.95)) {
    warnings.push({
      type: "weight",
      message: "Peso cercano al límite máximo",
      value: totalWeight,
      limit: aircraft.maxWeight,
    })
  }

  // CG checks
  const cgMargin = aircraft.safetyFactors?.cgMargin || 0.1
  if (centerOfGravity < aircraft.cgLimits.forward) {
    errors.push({
      type: "cg",
      message: "CG adelante del límite",
      value: centerOfGravity,
      limit: aircraft.cgLimits.forward,
    })
  } else if (centerOfGravity < aircraft.cgLimits.forward + cgMargin) {
    warnings.push({
      type: "cg",
      message: "CG cercano al límite delantero",
      value: centerOfGravity,
      limit: aircraft.cgLimits.forward,
    })
  }

  if (centerOfGravity > aircraft.cgLimits.aft) {
    errors.push({
      type: "cg",
      message: "CG detrás del límite",
      value: centerOfGravity,
      limit: aircraft.cgLimits.aft,
    })
  } else if (centerOfGravity > aircraft.cgLimits.aft - cgMargin) {
    warnings.push({
      type: "cg",
      message: "CG cercano al límite trasero",
      value: centerOfGravity,
      limit: aircraft.cgLimits.aft,
    })
  }

  return {
    isValid: errors.length === 0,
    warnings,
    errors,
  }
}

/**
 * Build the safety report shown in the UI: severity-tagged warnings,
 * recommendations, weight usage percentage and CG margins.
 * @param {import('../types').Aircraft} aircraft - Aircraft data (safetyFactors, cgLimits, metadata)
 * @param {number} totalWeight - Total weight (lbs)
 * @param {number} centerOfGravity - CG position (inches)
 * @returns {import('../types').SafetyReport} - { warnings, recommendations, weightPercentage, cgMargins, dataReliability }
 */
export function buildSafetyReport(aircraft, totalWeight, centerOfGravity) {
  const safetyFactors = aircraft.safetyFactors
  /** @type {import('../types').SafetyIssue[]} */
  const warnings = []
  /** @type {import('../types').SafetyRecommendation[]} */
  const recommendations = []

  // Verificar peso cerca del límite
  const weightPercentage = (totalWeight / aircraft.maxWeight) * 100
  if (weightPercentage > safetyFactors.weightMargin * 100) {
    warnings.push({
      type: "weight-warning",
      message: m.safety.weightNearLimit(weightPercentage.toFixed(1)),
      severity: "medium",
    })
  }

  // Verificar CG cerca de límites: los de la envolvente al peso actual (se
  // estrecha con el peso); los absolutos si el peso queda fuera de ella
  const cgRange = envelopeCgRangeAt(aircraft.cgEnvelope?.points, totalWeight) ?? aircraft.cgLimits
  const cgForwardMargin = centerOfGravity - cgRange.forward
  const cgAftMargin = cgRange.aft - centerOfGravity

  if (cgForwardMargin < safetyFactors.cgMargin) {
    warnings.push({
      type: "cg-forward-warning",
      message: m.safety.cgNearForward(cgForwardMargin.toFixed(2)),
      severity: "high",
    })
  }

  if (cgAftMargin < safetyFactors.cgMargin) {
    warnings.push({
      type: "cg-aft-warning",
      message: m.safety.cgNearAft(cgAftMargin.toFixed(2)),
      severity: "high",
    })
  }

  // Recomendaciones de seguridad
  if (totalWeight > aircraft.maxWeight - safetyFactors.recommendedReserve.weight) {
    const excessLbs = totalWeight - (aircraft.maxWeight - safetyFactors.recommendedReserve.weight)
    recommendations.push({
      type: "weight-reserve",
      message: m.safety.reduceWeight(excessLbs.toFixed(0)),
      excessLbs,
    })
  }

  // Verificación de confiabilidad de datos
  const dataReliability = aircraft.metadata.dataReliability
  if (dataReliability !== "verified-complete") {
    warnings.push({
      type: "data-reliability",
      message:
        dataReliability === "verified-partial" ? m.safety.dataPartial : m.safety.dataEstimated,
      severity: "low",
    })
  }

  return {
    warnings,
    recommendations,
    weightPercentage: weightPercentage.toFixed(1),
    cgMargins: {
      forward: cgForwardMargin.toFixed(2),
      aft: cgAftMargin.toFixed(2),
    },
    dataReliability,
  }
}

/**
 * Keys of the fuel stations of an aircraft. Stations are flagged with
 * `isFuel: true` in `loadStations`; when none is flagged, a numeric station
 * named "fuel" is used as a fallback (keeps older/custom data working).
 * @param {import('../types').Aircraft} aircraft
 * @returns {string[]}
 */
export function getFuelStationKeys(aircraft) {
  if (!aircraft) return []
  const flagged = (aircraft.loadStations || [])
    .filter((station) => station.isFuel && typeof aircraft.stations[station.key] === "number")
    .map((station) => station.key)
  if (flagged.length > 0) return flagged
  return typeof aircraft.stations?.fuel === "number" ? ["fuel"] : []
}

/**
 * Weight, moment, CG and envelope check for one flight phase.
 * @param {import('../types').Aircraft} aircraft
 * @param {number} totalWeight - lbs
 * @param {number} totalMoment - lb-in
 * @returns {import('../types').FlightPhase}
 */
function buildPhase(aircraft, totalWeight, totalMoment) {
  const centerOfGravity = calculateCG(totalMoment, totalWeight)
  return {
    totalWeight,
    totalMoment,
    centerOfGravity,
    inEnvelope: isPointInEnvelope(centerOfGravity, totalWeight, aircraft.cgEnvelope?.points || []),
  }
}

/**
 * Station weights at takeoff: the ramp load minus the fuel burned for start
 * and taxi, taken from the fuel stations in proportion to the fuel loaded in
 * each one. Removing the fuel's weight *and* its moment keeps the takeoff CG
 * right (subtracting only the weight would shift it aft).
 * The taxi fuel is clamped to [0, loaded fuel]; `taxiExceedsFuel` flags when
 * the requested amount was larger than the fuel on board.
 * @param {import('../types').Aircraft} aircraft
 * @param {import('../types').StationWeights} weights - Ramp station weights (raw strings)
 * @param {number | string} [taxiFuel] - Start and taxi fuel (lbs)
 * @returns {import('../types').TaxiFuelResult}
 */
export function applyTaxiFuel(aircraft, weights, taxiFuel = 0) {
  const fuelKeys = getFuelStationKeys(aircraft)
  const fuelOf = (/** @type {string} */ key) => Math.max(0, Number.parseFloat(weights[key]) || 0)
  const rampFuel = fuelKeys.reduce((sum, key) => sum + fuelOf(key), 0)

  const requestedTaxiFuel = Math.max(0, Number.parseFloat(String(taxiFuel)) || 0)
  const effectiveTaxi = Math.min(requestedTaxiFuel, rampFuel)

  /** @type {import('../types').StationWeights} */
  const takeoffWeights = { ...weights }
  if (effectiveTaxi > 0) {
    // fuel - share of the taxi (not fuel × (1 − taxi/ramp)): a whole-station
    // taxi leaves exactly what is left, e.g. 100 − 90 = 10, not 9.999…98
    for (const key of fuelKeys) {
      takeoffWeights[key] = String(fuelOf(key) - (effectiveTaxi * fuelOf(key)) / rampFuel)
    }
  }

  return {
    weights: takeoffWeights,
    rampFuel,
    taxiFuel: effectiveTaxi,
    requestedTaxiFuel,
    taxiExceedsFuel: requestedTaxiFuel > rampFuel,
  }
}

/**
 * Ramp, takeoff, landing and zero-fuel conditions for the loaded weights.
 * - ramp = the weights as loaded (before start and taxi);
 * - takeoff = ramp minus the taxi fuel (see applyTaxiFuel);
 * - landing = takeoff minus the burned fuel, removed from the fuel stations
 *   proportionally to the fuel loaded in each one (at each station's arm);
 * - zero-fuel = takeoff minus all the remaining fuel.
 * The burn is clamped to [0, fuel at takeoff]; `burnExceedsFuel` flags when
 * the requested burn was larger than the fuel on board at takeoff.
 * @param {import('../types').Aircraft} aircraft
 * @param {import('../types').StationWeights} weights - Ramp station weights (raw strings)
 * @param {number | string} fuelBurn - Planned fuel burn (lbs)
 * @param {number | string} [taxiFuel] - Start and taxi fuel (lbs)
 * @returns {import('../types').FlightPhasesResult | null}
 */
export function calculateFlightPhases(aircraft, weights, fuelBurn, taxiFuel = 0) {
  const rampBase = calculateWeightBalance(aircraft, weights)
  if (!rampBase) return null

  const taxi = applyTaxiFuel(aircraft, weights, taxiFuel)
  const ramp = buildPhase(aircraft, rampBase.totalWeight, rampBase.totalMoment)
  const base = /** @type {import('../types').WeightBalanceResult} */ (
    calculateWeightBalance(aircraft, taxi.weights)
  )
  const takeoff = buildPhase(aircraft, base.totalWeight, base.totalMoment)

  const fuelKeys = getFuelStationKeys(aircraft)
  const fuelByStation = fuelKeys.map((key) => ({
    arm: /** @type {number} */ (aircraft.stations[key]),
    weight: Math.max(0, Number.parseFloat(taxi.weights[key]) || 0),
  }))
  const fuelLoaded = fuelByStation.reduce((sum, s) => sum + s.weight, 0)
  const fuelMoment = fuelByStation.reduce((sum, s) => sum + calculateMoment(s.weight, s.arm), 0)

  const requestedBurn = Math.max(0, Number.parseFloat(String(fuelBurn)) || 0)
  // tolerance for floating-point leftovers (fuel after taxi is computed)
  const burnExceedsFuel = requestedBurn > fuelLoaded + FUEL_TOLERANCE_LBS
  const effectiveBurn = Math.min(requestedBurn, fuelLoaded)

  // Quema proporcional: el momento quemado sigue el brazo medio del combustible cargado
  const burnFraction = fuelLoaded > 0 ? effectiveBurn / fuelLoaded : 0
  const landing = buildPhase(
    aircraft,
    takeoff.totalWeight - effectiveBurn,
    takeoff.totalMoment - fuelMoment * burnFraction
  )
  const zeroFuel = buildPhase(
    aircraft,
    takeoff.totalWeight - fuelLoaded,
    takeoff.totalMoment - fuelMoment
  )

  return {
    ramp,
    takeoff,
    landing,
    zeroFuel,
    rampFuel: taxi.rampFuel,
    taxiFuel: taxi.taxiFuel,
    requestedTaxiFuel: taxi.requestedTaxiFuel,
    taxiExceedsFuel: taxi.taxiExceedsFuel,
    fuelLoaded,
    fuelBurn: effectiveBurn,
    requestedBurn,
    burnExceedsFuel,
    hasFuelStation: fuelKeys.length > 0,
  }
}

/** Samples of the planned burn checked against the envelope. */
const BURN_PATH_SAMPLES = 200

/**
 * Weight and CG after burning `burned` lbs of the takeoff fuel. Fuel is
 * burned from every tank in proportion to its load (as in
 * calculateFlightPhases), so the moment removed follows the mean fuel arm.
 * @param {import('../types').FlightPhasesResult} phases
 * @param {number} burned - lbs, clamped to [0, fuel at takeoff]
 * @returns {{ burned: number, weight: number, cg: number }}
 */
export function burnPoint(phases, burned) {
  const { takeoff, zeroFuel, fuelLoaded } = phases
  const fuel = Math.max(0, Math.min(burned, fuelLoaded))
  const fuelMoment = takeoff.totalMoment - zeroFuel.totalMoment
  const weight = takeoff.totalWeight - fuel
  const moment = takeoff.totalMoment - (fuelLoaded > 0 ? (fuelMoment * fuel) / fuelLoaded : 0)
  return { burned: fuel, weight, cg: calculateCG(moment, weight) }
}

/**
 * First point of the planned burn where the CG is outside the envelope even
 * though both takeoff and landing are inside it. As fuel burns the CG follows
 * a curve, not a straight line, so it can cross a sloped limit mid-flight.
 * @param {import('../types').Aircraft} aircraft
 * @param {import('../types').FlightPhasesResult} phases
 * @returns {{ burned: number, weight: number, cg: number } | null} null when
 *   the whole burn stays inside (or an end of it is already outside, which
 *   the takeoff and landing checks report)
 */
export function findBurnEnvelopeExit(aircraft, phases) {
  const points = aircraft.cgEnvelope?.points || []
  if (!(phases.fuelBurn > 0) || !phases.takeoff.inEnvelope || !phases.landing.inEnvelope) {
    return null
  }
  for (let i = 1; i < BURN_PATH_SAMPLES; i++) {
    const point = burnPoint(phases, (phases.fuelBurn * i) / BURN_PATH_SAMPLES)
    if (!isPointInEnvelope(point.cg, point.weight, points)) return point
  }
  return null
}

/**
 * Landing / zero-fuel safety checks: CG envelope plus max landing weight and
 * max zero-fuel weight (only when the aircraft data declares them).
 * @param {import('../types').Aircraft} aircraft
 * @param {import('../types').FlightPhasesResult} phases
 * @returns {import('../types').LandingReport}
 */
export function buildLandingReport(aircraft, phases) {
  /** @type {import('../types').SafetyIssue[]} */
  const errors = []
  /** @type {import('../types').SafetyIssue[]} */
  const warnings = []
  const { landing, zeroFuel } = phases
  const fp = m.flightPhases

  if (
    aircraft.maxLandingWeight !== undefined &&
    exceedsWeightLimit(landing.totalWeight, aircraft.maxLandingWeight)
  ) {
    errors.push({
      type: "landing-weight",
      message: fp.overMaxLandingWeight(trimNumber(aircraft.maxLandingWeight, 1)),
      value: landing.totalWeight,
      limit: aircraft.maxLandingWeight,
      severity: "high",
    })
  }
  if (!landing.inEnvelope) {
    errors.push({
      type: "landing-cg",
      message: fp.landingOutOfEnvelope,
      value: landing.centerOfGravity,
      severity: "high",
    })
  }
  const exit = findBurnEnvelopeExit(aircraft, phases)
  if (exit) {
    errors.push({
      type: "inflight-cg",
      message: fp.cgLeavesEnvelopeInFlight(trimNumber(exit.burned, 0)),
      value: exit.burned,
      severity: "high",
    })
  }
  if (
    aircraft.maxZeroFuelWeight !== undefined &&
    exceedsWeightLimit(zeroFuel.totalWeight, aircraft.maxZeroFuelWeight)
  ) {
    errors.push({
      type: "zero-fuel-weight",
      message: fp.overMaxZeroFuelWeight(trimNumber(aircraft.maxZeroFuelWeight, 1)),
      value: zeroFuel.totalWeight,
      limit: aircraft.maxZeroFuelWeight,
      severity: "high",
    })
  }
  if (phases.hasFuelStation && !zeroFuel.inEnvelope) {
    warnings.push({
      type: "zero-fuel-cg",
      message: fp.zeroFuelOutOfEnvelope,
      value: zeroFuel.centerOfGravity,
      severity: "medium",
    })
  }
  // Planificar quemar más combustible del cargado es un error de planificación
  if (phases.burnExceedsFuel) {
    errors.push({
      type: "burn-exceeds-fuel",
      message: fp.burnExceedsFuel(phases.requestedBurn, phases.fuelLoaded),
      value: phases.requestedBurn,
      limit: phases.fuelLoaded,
      severity: "high",
    })
  }

  return { isLandingOk: errors.length === 0, errors, warnings }
}

/** Loads this close (lbs) to a station maximum still count as within it. */
const STATION_MAX_TOLERANCE_LBS = 0.01

/**
 * Stations loaded above their declared maximum (baggage compartment limit,
 * usable fuel capacity). One error per station; stations without `max` are
 * not checked.
 * @param {import('../types').Aircraft} aircraft
 * @param {import('../types').StationWeights} weights - Ramp station weights (raw strings)
 * @returns {import('../types').SafetyIssue[]} errors
 */
export function buildStationLimitIssues(aircraft, weights) {
  /** @type {import('../types').SafetyIssue[]} */
  const errors = []
  for (const station of aircraft.loadStations) {
    if (station.max === undefined) continue
    const weight = parseStationWeight(weights[station.key])
    if (weight <= station.max + STATION_MAX_TOLERANCE_LBS) continue
    const label = resolveStationLabel(station, m)
    errors.push({
      type: "station-max",
      station: station.key,
      label,
      message: m.margins.stationOverMax(label, trimNumber(weight, 1), trimNumber(station.max, 1)),
      value: weight,
      limit: station.max,
      severity: "high",
    })
  }
  return errors
}

/**
 * Start/taxi checks shown with the takeoff verdict: max ramp weight (only when
 * the aircraft data declares it), a taxi fuel larger than the fuel loaded and,
 * when the ramp `weights` are given, stations loaded above their maximum.
 * @param {import('../types').Aircraft} aircraft
 * @param {import('../types').FlightPhasesResult} phases
 * @param {import('../types').StationWeights} [weights] - Ramp station weights
 * @returns {import('../types').SafetyIssue[]} errors
 */
export function buildRampIssues(aircraft, phases, weights) {
  /** @type {import('../types').SafetyIssue[]} */
  const errors = []
  const fp = m.flightPhases

  if (
    aircraft.maxRampWeight !== undefined &&
    exceedsWeightLimit(phases.ramp.totalWeight, aircraft.maxRampWeight)
  ) {
    errors.push({
      type: "ramp-weight",
      message: fp.overMaxRampWeight(trimNumber(aircraft.maxRampWeight, 1)),
      value: phases.ramp.totalWeight,
      limit: aircraft.maxRampWeight,
      severity: "high",
    })
  }
  if (phases.taxiExceedsFuel) {
    errors.push({
      type: "taxi-exceeds-fuel",
      message: fp.taxiExceedsFuel(phases.requestedTaxiFuel, phases.rampFuel),
      value: phases.requestedTaxiFuel,
      limit: phases.rampFuel,
      severity: "high",
    })
  }
  if (weights) errors.push(...buildStationLimitIssues(aircraft, weights))
  return errors
}
