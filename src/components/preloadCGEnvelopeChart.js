/** @type {Promise<typeof import("./CGEnvelopeChart")> | undefined} */
let chartModule

/**
 * Starts (once) loading the envelope chart chunk, which carries Recharts and
 * is the bulk of the calculator's JavaScript. Safe to call repeatedly; call it
 * ahead of time (idle preload, before printing) so the chart is ready.
 */
export function preloadCGEnvelopeChart() {
  chartModule ??= import("./CGEnvelopeChart").catch((error) => {
    // Don't cache a failed download (flaky network, new deploy): a later
    // preload starts a fresh one
    chartModule = undefined
    throw error
  })
  return chartModule
}
