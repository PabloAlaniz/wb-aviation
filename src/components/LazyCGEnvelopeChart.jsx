import { Component, Suspense, lazy, useState } from "react"
import { messages as m } from "../i18n"
import { EnvelopeChartHeader } from "./EnvelopeChartHeader"
import { preloadCGEnvelopeChart } from "./preloadCGEnvelopeChart"

const createLazyChart = () =>
  lazy(() => preloadCGEnvelopeChart().then((module) => ({ default: module.CGEnvelopeChart })))

// One lazy component for every instance: once it has loaded, a newly mounted
// chart (the print sheet) renders at once instead of suspending again, which
// React would reveal only after its Suspense throttle, after the print delay.
let LazyChart = createLazyChart()

// React.lazy keeps a rejected load forever: retrying needs a new lazy component.
function retryChartLoad() {
  LazyChart = createLazyChart()
}

/**
 * Keeps a failed chart download (flaky network, assets of an older deploy)
 * inside the chart frame instead of taking down the whole calculator: the
 * numbers and safety alerts don't depend on the chart.
 * @extends {Component<{ fallback: import("react").ReactNode, children?: import("react").ReactNode }, { failed: boolean }>}
 */
class ChartLoadBoundary extends Component {
  /** @param {{ fallback: import("react").ReactNode, children?: import("react").ReactNode }} props */
  constructor(props) {
    super(props)
    this.state = { failed: false }
  }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}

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
 * Shown when the chart chunk failed to load, at the placeholder's size.
 * @param {{
 *   aircraft: import("../types").Aircraft,
 *   units?: import("../types").UnitSystem,
 *   size?: { width: number, height: number },
 *   onRetry: () => void,
 * }} props
 */
function CGEnvelopeChartLoadError({ aircraft, units, size, onRetry }) {
  return (
    <div className="w-full bg-white border-2 border-black">
      <EnvelopeChartHeader aircraft={aircraft} units={units} />
      <div
        role="alert"
        className={`flex flex-col items-center justify-center gap-3 p-4 text-center ${size ? "" : "h-80"}`}
        style={size ? { minHeight: size.height } : undefined}
      >
        <p className="text-sm text-gray-700">{m.chart.loadError}</p>
        <button
          type="button"
          onClick={onRetry}
          className="bg-blue-600 text-white rounded-md px-4 py-2 text-sm font-medium hover:bg-blue-700 print:hidden"
        >
          {m.chart.retry}
        </button>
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
  const [attempt, setAttempt] = useState(0)
  const retry = () => {
    retryChartLoad()
    setAttempt((n) => n + 1)
  }
  return (
    <ChartLoadBoundary
      key={attempt}
      fallback={
        <CGEnvelopeChartLoadError
          aircraft={props.aircraft}
          units={props.units}
          size={props.size}
          onRetry={retry}
        />
      }
    >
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
    </ChartLoadBoundary>
  )
}
