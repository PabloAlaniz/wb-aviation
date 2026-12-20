import { messages as m } from "../i18n"

/**
 * Title bar of the CG envelope chart, shared with its loading placeholder so
 * both take the same height. Kept apart from the chart so it doesn't pull
 * Recharts into the main chunk.
 * @param {{ aircraft: import("../types").Aircraft, units?: import("../types").UnitSystem }} props
 */
export function EnvelopeChartHeader({ aircraft, units = "imperial" }) {
  return (
    <div className="text-center py-2 border-b border-gray-300">
      <h3 className="text-sm font-bold text-black">{m.chart.title(aircraft.tcds)}</h3>
      <p className="text-xs text-black mt-1">
        {units === "metric" ? m.units.axisNoteMetric : m.chart.axisNote}
      </p>
    </div>
  )
}
