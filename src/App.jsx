import { useEffect, useEffectEvent, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./components/Card"
import { SimpleSelect } from "./components/Select"
import { Label } from "./components/Input"
import { Separator } from "./components/Separator"
import { LazyCGEnvelopeChart } from "./components/LazyCGEnvelopeChart"
import { preloadCGEnvelopeChart } from "./components/preloadCGEnvelopeChart"
import { StationForm } from "./components/StationForm"
import { AircraftInfo } from "./components/AircraftInfo"
import { ResultsPanel, TakeoffVerdict } from "./components/ResultsPanel"
import { SafetyAlerts } from "./components/SafetyAlerts"
import { DataSources } from "./components/DataSources"
import { FuelBurnInput, TaxiFuelInput } from "./components/FuelBurnInput"
import { FlightPhasesPanel } from "./components/FlightPhasesPanel"
import { CustomAircraftManager } from "./components/CustomAircraftManager"
import { UnitToggle } from "./components/UnitToggle"
import { ShareButton } from "./components/ShareButton"
import { SharedCalculationNotice } from "./components/SharedCalculationNotice"
import { FleetShare } from "./components/FleetShare"
import { FleetImportDialog } from "./components/FleetImportDialog"
import { AIRCRAFT_REQUEST_URL, Footer } from "./components/Footer"
import { useFleetImport } from "./hooks/useFleetImport"
import { LoadSheetPanel } from "./components/LoadSheetPanel"
import { LoadMarginsPanel } from "./components/LoadMarginsPanel"
import { SavedLoads } from "./components/SavedLoads"
import { LoadAdvice } from "./components/LoadAdvice"
import { useSavedLoads } from "./hooks/useSavedLoads"
import { loadsForAircraft, savedLoadWeights } from "./utils/savedLoads"
import { Plane, Calculator, RotateCcw } from "lucide-react"
import { aircraftData, aircraftOptions, emptyWeightsFor } from "./data/aircraft"
import {
  calculateWeightBalance,
  buildSafetyReport,
  calculateFlightPhases,
  buildLandingReport,
  applyTaxiFuel,
  buildRampIssues,
} from "./utils/calculations"
import { buildLoadMargins } from "./utils/loadMargins"
import { buildLoadAdvice } from "./utils/loadAdvice"
import { buildCgTravel } from "./utils/cgTravel"
import { KG_PER_LB } from "./utils/units"
import { trackEvent } from "./analytics"
import { useLocalStorage } from "./hooks/useLocalStorage"
import { useCustomAircraft } from "./hooks/useCustomAircraft"
import { isCustomAircraftId } from "./utils/customAircraft"
import { useUnits } from "./hooks/useUnits"
import { useSharedCalculation } from "./hooks/useSharedCalculation"
import { buildShareUrl, readShareParam } from "./utils/shareLink"
import { messages as m, getLocale, setLocale, localeOptions } from "./i18n"
import { isRouteLocale, localeSwitchPath } from "./utils/routes"

const DEFAULT_AIRCRAFT = "king-air-echo-90"

/**
 * @param {{
 *   initialAircraft?: string,
 *   locale?: string,
 * }} [props]
 *   - initialAircraft: built-in aircraft of the page the app is embedded in
 *     (selected on load unless a `?s=` shared link overrides it)
 *   - locale: locale of the page; when set, the language selector navigates
 *     to the same page in the chosen language instead of reloading
 */
export default function App({ initialAircraft, locale } = {}) {
  const custom = useCustomAircraft()
  const fleetImport = useFleetImport((records) =>
    records.forEach((record) => custom.save(record, { track: false }))
  )
  const [selectedAircraft, setSelectedAircraft] = useLocalStorage(
    "wb-selected-aircraft",
    DEFAULT_AIRCRAFT,
    (value) => typeof value === "string" && (value in aircraftData || isCustomAircraftId(value))
  )
  const [weights, setWeights, resetWeights] = useLocalStorage(
    "wb-weights",
    emptyWeightsFor(aircraftData[DEFAULT_AIRCRAFT]),
    (value) => value !== null && typeof value === "object" && !Array.isArray(value)
  )

  const [units, setUnits] = useUnits()
  const savedLoads = useSavedLoads()

  const [fuelBurn, setFuelBurn] = useLocalStorage(
    "wb-fuel-burn",
    "",
    (value) => typeof value === "string"
  )

  const [showLoadingPath, setShowLoadingPath] = useLocalStorage(
    "wb-show-loading-path",
    true,
    (value) => typeof value === "boolean"
  )

  const [taxiFuel, setTaxiFuel] = useLocalStorage(
    "wb-taxi-fuel",
    "",
    (value) => typeof value === "string"
  )

  // Aircraft pages preselect their aircraft once, unless a shared link wins.
  // Read the param during the first render: useSharedCalculation removes it.
  const [hasShareParam] = useState(
    () => typeof window !== "undefined" && readShareParam(window.location.search) !== null
  )
  const preselectPageAircraft = useEffectEvent(() => {
    if (hasShareParam || !initialAircraft || !(initialAircraft in aircraftData)) return
    if (initialAircraft === selectedAircraft) return
    setSelectedAircraft(initialAircraft)
    setWeights(emptyWeightsFor(aircraftData[initialAircraft]))
  })
  // one-shot on mount
  useEffect(() => {
    preselectPageAircraft()
  }, [])

  // The envelope chart (Recharts) is a separate chunk. It starts loading as
  // soon as the chart renders; also fetch it once the page is idle when it
  // doesn't (no aircraft or results yet), so it's ready for the load sheet
  // and print.
  useEffect(() => {
    const preload = () => void preloadCGEnvelopeChart().catch(() => {})
    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(preload, { timeout: 2000 })
      return () => window.cancelIdleCallback(id)
    }
    const timer = window.setTimeout(preload, 200)
    return () => window.clearTimeout(timer)
  }, [])

  const shared = useSharedCalculation({
    records: custom.records,
    saveCustomAircraft: custom.save,
    setSelectedAircraft,
    setWeights,
    setFuelBurn,
    setTaxiFuel,
    setUnits,
  })

  /** @param {string} id */
  const findAircraft = (id) =>
    aircraftData[id] ?? custom.customAircraft[id] ?? aircraftData[DEFAULT_AIRCRAFT]
  const aircraft = findAircraft(selectedAircraft)

  const handleWeightChange = (/** @type {string} */ field, /** @type {string} */ value) => {
    setWeights((prev) => ({ ...prev, [field]: value }))
  }

  const handleAircraftChange = (/** @type {string} */ value, next = findAircraft(value)) => {
    setSelectedAircraft(value)
    // las estaciones difieren entre aeronaves: empezar el cálculo de cero
    setWeights(emptyWeightsFor(next))
  }

  // `weights` is the load at the ramp; the takeoff condition excludes the taxi fuel
  const takeoffWeights = applyTaxiFuel(aircraft, weights, taxiFuel).weights
  const results = calculateWeightBalance(aircraft, takeoffWeights)
  const safetyChecks = results
    ? buildSafetyReport(aircraft, results.totalWeight, results.centerOfGravity)
    : null
  const phases = calculateFlightPhases(aircraft, weights, fuelBurn, taxiFuel)
  const landingReport = phases ? buildLandingReport(aircraft, phases) : null
  const travel = buildCgTravel(aircraft, takeoffWeights, phases)
  const rampIssues = phases ? buildRampIssues(aircraft, phases, weights) : []
  const margins = buildLoadMargins(aircraft, weights, fuelBurn, taxiFuel)
  // suggested amounts in whole lbs or whole kg, matching the display units
  const advice = buildLoadAdvice(
    aircraft,
    weights,
    fuelBurn,
    taxiFuel,
    units === "metric" ? 1 / KG_PER_LB : 1
  )

  return (
    <div className="p-4 print:hidden">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex justify-end gap-2">
          <UnitToggle units={units} onUnitsChange={setUnits} />
          <div className="w-44">
            <SimpleSelect
              id="locale"
              value={getLocale()}
              onValueChange={(next) =>
                locale && isRouteLocale(next)
                  ? setLocale(
                      next,
                      localeSwitchPath(
                        next,
                        initialAircraft && selectedAircraft in aircraftData
                          ? selectedAircraft
                          : null
                      )
                    )
                  : setLocale(next)
              }
              options={localeOptions}
            />
          </div>
        </div>

        <SharedCalculationNotice status={shared.status} onDismiss={shared.dismiss} />

        <div className="text-center space-y-2">
          <div className="flex items-center justify-center gap-2">
            <Plane className="h-8 w-8 text-blue-600" />
            <h2 className="text-3xl font-bold text-gray-900">{m.app.title(aircraft.name)}</h2>
          </div>
          <p className="text-gray-600">{m.app.subtitle(aircraft.tcds)}</p>
        </div>

        <FleetImportDialog
          state={fleetImport}
          existingRegistrations={custom.records.map((r) => r.registration)}
          units={units}
          onImport={fleetImport.accept}
          onDismiss={fleetImport.dismiss}
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="h-5 w-5" />
                {m.app.aircraftCardTitle}
              </CardTitle>
              <CardDescription>{m.app.aircraftCardDescription}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="aircraft">{m.app.aircraftSelectLabel}</Label>
                <SimpleSelect
                  id="aircraft"
                  value={selectedAircraft}
                  onValueChange={handleAircraftChange}
                  placeholder={m.app.aircraftSelectPlaceholder}
                  options={[
                    ...aircraftOptions.map((option) => ({
                      ...option,
                      group: m.app.aircraftGroups[option.category],
                    })),
                    ...custom.options.map((option) => ({
                      ...option,
                      group: m.app.aircraftGroups.custom,
                    })),
                  ]}
                />
                <a
                  href={AIRCRAFT_REQUEST_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent("github_click", { source: "aircraft_request" })}
                  className="inline-block text-xs text-blue-700 hover:underline"
                >
                  {m.app.requestAircraft}
                </a>
              </div>

              <CustomAircraftManager
                units={units}
                records={custom.records}
                onSave={(input) => {
                  const result = custom.save(input)
                  if (result.id && result.aircraft) handleAircraftChange(result.id, result.aircraft)
                  return result
                }}
                onRemove={(id) => {
                  custom.remove(id)
                  savedLoads.removeForAircraft(id)
                  if (id === selectedAircraft) handleAircraftChange(DEFAULT_AIRCRAFT)
                }}
              />

              <FleetShare records={custom.records} />

              <Separator />

              <StationForm
                aircraft={aircraft}
                weights={weights}
                onWeightChange={handleWeightChange}
                units={units}
              />

              <TaxiFuelInput
                value={taxiFuel}
                onChange={setTaxiFuel}
                hasFuelStation={phases?.hasFuelStation ?? false}
                units={units}
              />

              <FuelBurnInput
                value={fuelBurn}
                onChange={setFuelBurn}
                fuelLoaded={phases?.fuelLoaded ?? 0}
                hasFuelStation={phases?.hasFuelStation ?? false}
                units={units}
              />

              <SavedLoads
                loads={loadsForAircraft(savedLoads.loads, selectedAircraft)}
                onSave={(name) =>
                  savedLoads.save({
                    aircraftId: selectedAircraft,
                    name,
                    weights,
                    fuelBurn,
                    taxiFuel,
                  })
                }
                onApply={(load) => {
                  setWeights(savedLoadWeights(load, aircraft))
                  setFuelBurn(load.fuelBurn)
                  setTaxiFuel(load.taxiFuel)
                }}
                onRemove={(name) => savedLoads.remove(selectedAircraft, name)}
                units={units}
              />

              <button
                type="button"
                onClick={resetWeights}
                className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 border border-gray-200 rounded-md px-3 py-2 hover:bg-gray-50"
              >
                <RotateCcw className="h-4 w-4" />
                {m.app.clearWeights}
              </button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex flex-wrap items-start justify-between gap-2">
                <CardTitle>{m.app.resultsCardTitle}</CardTitle>
                <ShareButton
                  title={m.share.shareTitle(aircraft.name)}
                  url={buildShareUrl(window.location.href, {
                    aircraftId: selectedAircraft,
                    weights,
                    fuelBurn,
                    taxiFuel,
                    units,
                    customRecords: custom.records,
                  })}
                />
              </div>
              <CardDescription>{m.app.resultsCardDescription}</CardDescription>
            </CardHeader>
            <CardContent>
              {!aircraft ? (
                <div className="text-center py-8 text-gray-500">
                  <Plane className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>{m.app.noAircraftSelected}</p>
                </div>
              ) : results ? (
                <div className="space-y-4">
                  <AircraftInfo aircraft={aircraft} units={units} />

                  <Separator />

                  <ResultsPanel results={results} units={units} />

                  <LoadMarginsPanel margins={margins} fuelType={aircraft.fuelType} units={units} />

                  <Separator />

                  <SafetyAlerts safetyChecks={safetyChecks} units={units} />

                  <Separator />

                  <TakeoffVerdict
                    results={results}
                    rampIssues={rampIssues}
                    phases={phases ?? undefined}
                    units={units}
                  />

                  <LoadAdvice advice={advice} aircraft={aircraft} units={units} />

                  <Separator />

                  {phases && landingReport && (
                    <FlightPhasesPanel
                      phases={phases}
                      report={landingReport}
                      maxRampWeight={aircraft.maxRampWeight}
                      units={units}
                    />
                  )}

                  <Separator />

                  <div className="space-y-3">
                    <h3 className="font-semibold text-center">{m.app.envelopeSectionTitle}</h3>
                    <LazyCGEnvelopeChart
                      aircraft={aircraft}
                      currentCG={results.centerOfGravity}
                      currentWeight={results.totalWeight}
                      landingCG={phases?.fuelBurn ? phases.landing.centerOfGravity : undefined}
                      landingWeight={phases?.fuelBurn ? phases.landing.totalWeight : undefined}
                      zeroFuelCG={phases?.fuelLoaded ? phases.zeroFuel.centerOfGravity : undefined}
                      zeroFuelWeight={phases?.fuelLoaded ? phases.zeroFuel.totalWeight : undefined}
                      travel={travel}
                      showLoadingPath={showLoadingPath}
                      units={units}
                    />
                    <label className="flex items-center justify-center gap-2 text-sm text-gray-700">
                      <input
                        type="checkbox"
                        checked={showLoadingPath}
                        onChange={(e) => setShowLoadingPath(e.target.checked)}
                        className="h-4 w-4 rounded border-gray-300"
                      />
                      {m.chart.loadingPathToggle}
                    </label>
                    <p className="text-xs text-gray-500 text-center">
                      {m.app.envelopeCaption}
                      {showLoadingPath && ` ${m.chart.loadingPathHint}`}
                    </p>
                  </div>

                  <LoadSheetPanel
                    aircraft={aircraft}
                    weights={weights}
                    results={results}
                    safetyChecks={safetyChecks}
                    phases={phases}
                    landingReport={landingReport}
                    units={units}
                  />

                  <DataSources aircraft={aircraft} />
                </div>
              ) : null}
            </CardContent>
          </Card>
        </div>

        <Footer />
      </div>
    </div>
  )
}
