/**
 * Domain types for Weight & Balance calculations.
 *
 * These are consumed from JSDoc annotations in the JS source via
 * `import('../types').TypeName`, enabling TypeScript type-checking
 * (`npm run typecheck`) over the safety-critical W&B logic without
 * migrating files to `.ts`.
 */

/** A single vertex of a CG envelope polygon. */
export interface EnvelopePoint {
  arm: number
  weight: number
}

/** Forward/aft CG limits in inches aft of datum. */
export interface CgLimits {
  forward: number
  aft: number
  notes?: string
}

export interface RecommendedReserve {
  /** Reference fuel reserve (lbs): less fuel than this at landing raises a warning. */
  fuel: number
  /** Margin below maxWeight (lbs) under which reducing weight is recommended. */
  weight: number
}

export interface SafetyFactors {
  /** Fraction of maxWeight that triggers a warning (e.g. 0.95). */
  weightMargin: number
  /** Inches of margin to the CG limits that triggers a warning. */
  cgMargin: number
  recommendedReserve: RecommendedReserve
}

export type DataReliability = "verified-complete" | "verified-partial" | "estimated"

/** Data tied to a specific tail number (shown as a warning in the UI). */
export interface AircraftSpecific {
  registrationExample?: string
  serialNumber?: string
  warning?: string
}

export interface AircraftMetadata {
  manufacturer: string
  productionYears: string
  /** Units built; a short string (e.g. "s/d") when no reliable public count exists. */
  totalProduced: number | string
  engines: string
  dataReliability: DataReliability
  sourceDocuments: string[]
  aircraftSpecific?: AircraftSpecific
  /** Other descriptive metadata (tcdsDate, previousHolder, notes, ...). */
  [key: string]: unknown
}

export interface DataValidation {
  lastUpdated?: string
  verifiedAgainst?: string[]
  pendingVerification: string[]
}

export interface CgEnvelope {
  /** Closed polygon (last point repeats the first). */
  points: EnvelopePoint[]
  source?: string
  verificationStatus?: string
}

/** UI configuration for one row of the load form. */
export interface LoadStation {
  key: string
  /**
   * i18n key in the `stations` namespace (e.g. "stations.pilot"). Takes
   * precedence over `label` when it resolves to a message.
   */
  labelKey?: string
  /** Raw, untranslated label: fallback for custom/unknown stations. Should not include units. */
  label?: string
  /** Optional maximum load for the station, in lbs (shown in the label). */
  max?: number
  /** Placeholder weight in lbs (converted for display). */
  placeholder?: string
  fullWidth?: boolean
  /** Marks a fuel station (burned in flight; removed for zero-fuel weight). */
  isFuel?: boolean
}

/** Maximum total load across several stations (e.g. baggage areas 1 + 2). */
export interface CombinedLimit {
  /** Station keys whose loads are added up. */
  keys: string[]
  /** Maximum combined load, in lbs. */
  max: number
}

/** Fuel burned by the aircraft; sets the density for volume entry. */
export type FuelType = "avgas" | "jet-a"

/** Display unit system. Calculations always stay in imperial units. */
export type UnitSystem = "imperial" | "metric"

/**
 * A supported aircraft. `stations` maps a station key to its arm (inches);
 * non-numeric entries (e.g. `notes`) are ignored by the calculations.
 */
export interface Aircraft {
  name: string
  tcds: string
  emptyWeight: number
  emptyArm: number
  maxWeight: number
  /** Max landing weight (lbs). Optional: only checked when declared. */
  maxLandingWeight?: number
  /** Max zero-fuel weight (lbs). Optional: only checked when declared. */
  maxZeroFuelWeight?: number
  /** Max ramp (taxi) weight (lbs). Optional: only checked when declared. */
  maxRampWeight?: number
  /** Fuel type, for volume <-> weight conversion. Defaults to AVGAS. */
  fuelType?: FuelType
  cgLimits: CgLimits
  stations: Record<string, number | string>
  loadStations: LoadStation[]
  /** Limits on the total load of several stations. Optional. */
  combinedLimits?: CombinedLimit[]
  cgEnvelope: CgEnvelope
  safetyFactors: SafetyFactors
  metadata: AircraftMetadata
  operationalLimits?: Record<string, unknown>
  variants?: Record<string, unknown>
  dataValidation?: DataValidation
}

/** Weights entered in the form, keyed by station (raw string values). */
export type StationWeights = Record<string, string>

/** Light aircraft (up to 5 seats, crew included) or larger ("multi"). */
export type AircraftCategory = "light" | "multi"

/** Option for a select; consecutive options with the same `group` are listed under it. */
export interface SelectOption {
  value: string
  label: string
  group?: string
}

export interface WeightBalanceResult {
  totalWeight: number
  totalMoment: number
  centerOfGravity: number
  isWeightOk: boolean
  isCgOk: boolean
  maxWeight: number
  cgLimits: CgLimits
}

export interface SafetyIssue {
  type: string
  message: string
  /** Station key the issue refers to ("station-max"; keys joined by "+" for "combined-max"). */
  station?: string
  /** Localized station name, to rebuild the message in other units. */
  label?: string
  value?: number
  limit?: number
  severity?: "low" | "medium" | "high"
}

export interface SafetyRecommendation {
  type: string
  message: string
  /** Weight (lbs) to remove to restore the recommended reserve ("weight-reserve"). */
  excessLbs?: number
}

export interface SafetyReport {
  warnings: SafetyIssue[]
  recommendations: SafetyRecommendation[]
  weightPercentage: string
  cgMargins: { forward: string; aft: string }
  dataReliability: DataReliability
}

/** Weight and CG of the aircraft at one phase of the flight. */
export interface FlightPhase {
  totalWeight: number
  totalMoment: number
  centerOfGravity: number
  inEnvelope: boolean
}

/** Takeoff station weights after removing the start and taxi fuel. */
export interface TaxiFuelResult {
  /** Station weights at takeoff (raw strings, like the form's). */
  weights: StationWeights
  /** Fuel loaded at the ramp, across fuel stations (lbs). */
  rampFuel: number
  /** Effective taxi fuel, clamped to [0, rampFuel] (lbs). */
  taxiFuel: number
  /** Taxi fuel as requested by the user, before clamping (lbs, >= 0). */
  requestedTaxiFuel: number
  taxiExceedsFuel: boolean
}

export interface FlightPhasesResult {
  /** As loaded, before start and taxi. */
  ramp: FlightPhase
  /** Ramp minus the (clamped) taxi fuel. */
  takeoff: FlightPhase
  /** Takeoff minus the (clamped) planned fuel burn. */
  landing: FlightPhase
  /** Takeoff minus all the loaded fuel. */
  zeroFuel: FlightPhase
  /** Fuel loaded at the ramp, across fuel stations (lbs). */
  rampFuel: number
  /** Effective start and taxi fuel, clamped to [0, rampFuel] (lbs). */
  taxiFuel: number
  /** Taxi fuel as requested by the user, before clamping (lbs, >= 0). */
  requestedTaxiFuel: number
  taxiExceedsFuel: boolean
  /** Fuel on board at takeoff, across fuel stations (lbs). */
  fuelLoaded: number
  /** Effective burn used for landing, clamped to [0, fuelLoaded] (lbs). */
  fuelBurn: number
  /** Burn as requested by the user, before clamping (lbs, >= 0). */
  requestedBurn: number
  burnExceedsFuel: boolean
  hasFuelStation: boolean
}

export interface LandingReport {
  isLandingOk: boolean
  errors: SafetyIssue[]
  warnings: SafetyIssue[]
}

/** What caps the fuel that can still be loaded. */
export type FuelLimit = "tank" | "weight" | "ramp" | "landing" | "envelope"

/** Room left in the current loading (weights in lbs). */
export interface LoadMargins {
  /** Max takeoff weight minus the takeoff weight; negative when overweight. */
  payloadAvailable: number
  /**
   * Fuel that can still be loaded with every takeoff and landing limit met.
   * null when the aircraft has no fuel station or the loading is already
   * out of limits.
   */
  extraFuel: { amount: number; limitedBy: FuelLimit } | null
  /** Fuel on board at landing (takeoff fuel minus the planned burn). */
  fuelAtLanding: number
  hasFuelStation: boolean
}
