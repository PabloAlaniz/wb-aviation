import { Suspense, lazy } from "react"
import { EnvelopeChartHeader } from "./EnvelopeChartHeader"
import { preloadCGEnvelopeChart } from "./preloadCGEnvelopeChart"

const LazyChart = lazy(() =>
  preloadCGEnvelopeChart().then((module) => ({ default: module.CGEnvelopeChart }))
)

/**
 * Stand-in for the chart while its chunk loads: the same frame, title and
 * plot height (h-80 on screen, `size.height` at a fixed size), so nothing
 * shifts when the chart arrives.
 * @param {{
 *   aircraft: import("../types").Aircraft,
 *   units?: import("../types").UnitSystem,
 *   size?: { width: number, height: number },
 * }} props
 */
export function CGEnvelopeChartPlaceholder({ aircraft, units, size }) {
  return (
    <div className="w-full bg-white border-2 border-black" aria-busy="true">
      <EnvelopeChartHeader aircraft={aircraft} units={units} />
      <div
        data-testid="cg-envelope-placeholder"
        className={size ? "flex justify-center bg-white" : "h-80 bg-white"}
      >
        {size && <div style={{ width: size.width, height: size.height }} />}
      </div>
    </div>
  )
}

/**
 * The CG envelope chart, loaded on demand so Recharts stays out of the
 * calculator's main chunk. Same props as `CGEnvelopeChart`.
 * @param {Parameters<typeof import("./CGEnvelopeChart").CGEnvelopeChart>[0]} props
 */
export function LazyCGEnvelopeChart(props) {
  return (
    <Suspense
      fallback={
        <CGEnvelopeChartPlaceholder
          aircraft={props.aircraft}
          units={props.units}
          size={props.size}
        />
      }
    >
      <LazyChart {...props} />
    </Suspense>
  )
}
