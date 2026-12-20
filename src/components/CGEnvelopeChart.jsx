import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceLine,
  ResponsiveContainer,
  useXAxisScale,
  useYAxisScale,
} from "recharts"
import { messages as m } from "../i18n"
import { niceScale } from "../utils/chartScale"
import { resolveStationLabel } from "../utils/stationLabel"
import { armSuffix, armToDisplay, trimNumber, unitSymbols, weightToDisplay } from "../utils/units"

const ENVELOPE_COLOR = "#8884d8"
const BURN_COLOR = "#f97316"
const LOADING_COLOR = "#64748b"
const LIMIT_COLOR = "#9ca3af"

/** Space reserved above the plot for the legend in fixed-size (print) mode. */
const PRINT_LEGEND_HEIGHT = 24

/**
 * @param {{
 *   aircraft: import("../types").Aircraft,
 *   currentCG: number,
 *   currentWeight: number,
 *   landingCG?: number,
 *   landingWeight?: number,
 *   zeroFuelCG?: number,
 *   zeroFuelWeight?: number,
 *   travel?: ReturnType<typeof import("../utils/cgTravel").buildCgTravel>,
 *   showLoadingPath?: boolean,
 *   units?: import("../types").UnitSystem,
 *   size?: { width: number, height: number },
 * }} props - `size` renders at a fixed size without animation (e.g. for
 *   printing, where ResponsiveContainer can't measure a hidden parent).
 *   `travel` adds the real (curved) fuel burn path and, with
 *   `showLoadingPath`, the station-by-station loading path.
 */
export function CGEnvelopeChart({
  aircraft,
  currentCG,
  currentWeight,
  landingCG,
  landingWeight,
  zeroFuelCG,
  zeroFuelWeight,
  travel,
  showLoadingPath = false,
  units = "imperial",
  size,
}) {
  const animate = !size
  // Narrow fixed-size chart (print, half a page): fewer X ticks, tick values
  // without units (the axis titles carry them), tighter margins and room for
  // a legend that wraps to two lines
  const compact = size !== undefined && size.width < 480
  const legendHeight = compact ? PRINT_LEGEND_HEIGHT + 12 : PRINT_LEGEND_HEIGHT
  // Datos en lbs/pulgadas; solo se convierten para mostrar (units)
  const x = (/** @type {number} */ inches) => armToDisplay(inches, units)
  const y = (/** @type {number} */ lbs) => weightToDisplay(lbs, units)
  const metric = units === "metric"

  // Preparar datos del envolvente para formar un polígono cerrado
  const envelopePoints = aircraft.cgEnvelope.points

  // Crear el polígono del envolvente (cerrado)
  const envelopeData = [
    ...envelopePoints.map((point) => ({ x: x(point.arm), y: y(point.weight) })),
    // Cerrar el polígono conectando con el primer punto
    { x: x(envelopePoints[0].arm), y: y(envelopePoints[0].weight) },
  ]

  // Datos para el punto de operación actual
  const currentPointData = [{ x: x(currentCG), y: y(currentWeight), label: m.chart.operatingPoint }]

  // Fases de vuelo opcionales (aterrizaje y peso sin combustible)
  const hasLanding = landingCG !== undefined && landingWeight !== undefined
  const hasZeroFuel = zeroFuelCG !== undefined && zeroFuelWeight !== undefined
  const toPoint = (/** @type {{ cg: number, weight: number }} */ point) => ({
    x: x(point.cg),
    y: y(point.weight),
  })
  // Curva real de consumo (el CG no se mueve en línea recta); sin `travel`,
  // el tramo recto despegue -> aterrizaje
  const burnPathData = !hasLanding
    ? []
    : travel && travel.burn.length > 1
      ? travel.burn.map(toPoint)
      : [
          { x: x(currentCG), y: y(currentWeight) },
          { x: x(landingCG), y: y(landingWeight) },
        ]
  // Combustible restante: aterrizaje -> sin combustible
  const reservePathData = hasZeroFuel && travel ? travel.reserve.map(toPoint) : []
  // Recorrido de carga: peso vacío + cada estación cargada
  const weightUnit = unitSymbols(units).weight
  const loadingPathData =
    showLoadingPath && travel && travel.loading.length > 1
      ? travel.loading.map((step, index) => ({
          ...toPoint(step),
          // the last step is the operating point, drawn on its own
          last: index === travel.loading.length - 1,
          label: step.station
            ? m.chart.addedStation(
                resolveStationLabel(step.station, m),
                trimNumber(weightToDisplay(step.added, units), 1),
                weightUnit
              )
            : m.chart.emptyPoint,
        }))
      : []

  // Escalas "lindas" (pasos 1/2/5 × 10^n) en la unidad mostrada, derivadas de
  // la envolvente y de los puntos graficados para que todo quede visible
  const plotted = [...envelopeData, ...currentPointData, ...loadingPathData]
  if (hasLanding) plotted.push({ x: x(landingCG), y: y(landingWeight) })
  if (hasZeroFuel) plotted.push({ x: x(zeroFuelCG), y: y(zeroFuelWeight) })
  const xScale = niceScale(
    plotted.map((point) => point.x),
    { count: compact ? 5 : 10 }
  )
  const yScale = niceScale(
    plotted.map((point) => point.y),
    { count: 6 }
  )

  // Pesos máximos de aterrizaje y sin combustible, si caen dentro del gráfico
  const weightLimits = [
    { label: "MLW", value: aircraft.maxLandingWeight },
    { label: "MZFW", value: aircraft.maxZeroFuelWeight },
  ]
    .filter(
      /** @returns {limit is { label: string, value: number }} */
      (limit) => limit.value !== undefined && limit.value < aircraft.maxWeight
    )
    .map((limit) => ({ label: limit.label, y: y(limit.value) }))
    .filter((limit) => limit.y > yScale.domain[0] && limit.y < yScale.domain[1])

  return (
    <div className="w-full bg-white border-2 border-black">
      {/* Título superior como el documento original */}
      <div className="text-center py-2 border-b border-gray-300">
        <h3 className="text-sm font-bold text-black">{m.chart.title(aircraft.tcds)}</h3>
        <p className="text-xs text-black mt-1">
          {metric ? m.units.axisNoteMetric : m.chart.axisNote}
        </p>
      </div>

      {/* Gráfico principal */}
      <div className={size ? "flex justify-center bg-white" : "h-80 bg-white"}>
        <ChartFrame size={size}>
          <ScatterChart
            width={size?.width}
            height={size?.height}
            margin={{
              // Fixed size (print): the chart is rendered hidden, so Recharts
              // measures the legend as 0 px tall; reserve its space explicitly
              top: size ? 20 + legendHeight : 20,
              right: compact ? 15 : 30,
              bottom: 40,
              left: compact ? 10 : 50,
            }}
          >
            {/* Rejilla cartesiana de fondo */}
            <CartesianGrid strokeDasharray="3 3" stroke="#ccc" />

            {/* Eje X (Arm - inches) */}
            <XAxis
              type="number"
              dataKey="x"
              name="Arm"
              unit={compact ? undefined : metric ? " mm" : " inches"}
              domain={xScale.domain}
              ticks={xScale.ticks}
              allowDataOverflow
              fontSize={10}
              stroke="#000"
              label={{
                value: metric ? m.units.millimeters : m.chart.xUnit,
                position: "insideBottom",
                offset: -10,
                style: { textAnchor: "middle", fontSize: "11px", fontWeight: "bold" },
              }}
            />

            {/* Eje Y (Weight - pounds) */}
            <YAxis
              type="number"
              dataKey="y"
              name="Weight"
              unit={compact ? undefined : metric ? " kg" : " lbs"}
              domain={yScale.domain}
              ticks={yScale.ticks}
              allowDataOverflow
              width={compact ? 60 : 80}
              fontSize={10}
              stroke="#000"
              tickFormatter={(value) => value.toLocaleString()}
              label={{
                value: metric ? m.units.kilograms : m.chart.yUnit,
                angle: -90,
                position: "insideLeft",
                style: { textAnchor: "middle", fontSize: "11px", fontWeight: "bold" },
              }}
            />

            {/* Tooltip para mostrar datos al pasar el mouse */}
            <Tooltip content={<CustomTooltip units={units} />} />

            {/* Leyenda arriba: no compite con los ticks ni el título del eje X */}
            {/* Print: pinned 8px from the top (its height is reserved in the margin);
                `position` anchors the legend by its bottom edge (translate -100%),
                so keep only the horizontal centering. */}
            <Legend
              position="top"
              wrapperStyle={
                size
                  ? { top: 8, transform: "translateX(-50%)", fontSize: 11, lineHeight: "16px" }
                  : { paddingBottom: 8, fontSize: 11 }
              }
            />

            {/* Área permitida sombreada, debajo de todo lo demás */}
            <EnvelopeArea points={envelopeData} />

            {weightLimits.map((limit) => (
              <ReferenceLine
                key={limit.label}
                y={limit.y}
                stroke={LIMIT_COLOR}
                strokeDasharray="2 4"
                label={{
                  value: limit.label,
                  position: "insideBottomRight",
                  fontSize: 9,
                  fill: "#6b7280",
                }}
              />
            ))}

            {/* Polígono del envolvente como línea conectada */}
            <Scatter
              isAnimationActive={animate}
              name={m.chart.envelopeLimit}
              data={envelopeData}
              line={{ stroke: ENVELOPE_COLOR, strokeWidth: 2 }}
              fill={ENVELOPE_COLOR}
              shape={() => null}
              legendType="plainline"
            />

            {/* Recorrido de carga: peso vacío -> despegue, estación por estación */}
            {loadingPathData.length > 0 && (
              <Scatter
                isAnimationActive={animate}
                name={m.chart.loadingPath}
                data={loadingPathData}
                line={{ stroke: LOADING_COLOR, strokeWidth: 1.5 }}
                fill={LOADING_COLOR}
                shape={LoadingDot}
                legendType="plainline"
              />
            )}

            {/* Combustible restante: aterrizaje -> sin combustible */}
            {reservePathData.length > 1 && (
              <Scatter
                isAnimationActive={animate}
                name={m.flightPhases.chartZeroFuel}
                data={reservePathData}
                line={{ stroke: LIMIT_COLOR, strokeWidth: 1.5, strokeDasharray: "2 3" }}
                fill="transparent"
                shape={() => null}
                legendType="none"
                tooltipType="none"
              />
            )}

            {/* Trayectoria de consumo: despegue -> aterrizaje */}
            {hasLanding && (
              <Scatter
                isAnimationActive={animate}
                name={m.flightPhases.chartBurnPath}
                data={burnPathData}
                line={{ stroke: BURN_COLOR, strokeWidth: 2, strokeDasharray: "5 3" }}
                fill="transparent"
                shape={() => null}
                legendType="none"
                tooltipType="none"
              />
            )}
            {hasLanding && (
              <Scatter
                isAnimationActive={animate}
                name={m.flightPhases.chartLanding}
                data={[{ x: x(landingCG), y: y(landingWeight) }]}
                fill={BURN_COLOR}
                shape="triangle"
              />
            )}
            {hasZeroFuel && (
              <Scatter
                isAnimationActive={animate}
                name={m.flightPhases.chartZeroFuel}
                data={[{ x: x(zeroFuelCG), y: y(zeroFuelWeight) }]}
                fill="#6b7280"
                shape="square"
              />
            )}

            {/* Punto de operación actual, encima de los recorridos */}
            <Scatter
              isAnimationActive={animate}
              name={m.chart.operatingPoint}
              data={currentPointData}
              fill="#ff0000"
              shape="circle"
            />
          </ScatterChart>
        </ChartFrame>
      </div>
    </div>
  )
}

/**
 * Tooltip personalizado. Recharts adds `active` and `payload` to the element.
 * @param {{
 *   active?: boolean,
 *   payload?: Array<{ payload: { x: number, y: number, label?: string } }>,
 *   units: import("../types").UnitSystem,
 * }} props
 */
function CustomTooltip({ active, payload, units }) {
  if (active && payload && payload.length) {
    const data = payload[0].payload
    return (
      <div className="bg-white border-2 border-black p-2 shadow-lg">
        <p className="font-bold text-xs">{data.label ?? m.chart.tooltipTitle}</p>
        <p className="text-xs">{m.chart.tooltipCg(data.x?.toFixed(1), armSuffix(units))}</p>
        <p className="text-xs">
          {m.chart.tooltipWeight(
            data.y?.toLocaleString(undefined, { maximumFractionDigits: 1 }),
            unitSymbols(units).weight
          )}
        </p>
      </div>
    )
  }
  return null
}

/**
 * The allowed area, shaded. Recharts has no polygon area for scatter charts,
 * so it is drawn from the axis scales.
 * @param {{ points: Array<{ x: number, y: number }> }} props
 */
function EnvelopeArea({ points }) {
  const xScale = useXAxisScale()
  const yScale = useYAxisScale()
  if (!xScale || !yScale) return null
  const path = points.map((point) => `${xScale(point.x)},${yScale(point.y)}`).join(" ")
  return (
    <polygon
      data-testid="envelope-area"
      points={path}
      fill={ENVELOPE_COLOR}
      fillOpacity={0.1}
      stroke="none"
    />
  )
}

/**
 * Small dot for each step of the loading path.
 * @param {{ cx?: number, cy?: number, payload?: { last?: boolean } }} props
 */
function LoadingDot({ cx, cy, payload }) {
  if (cx === undefined || cy === undefined || payload?.last) return null
  return <circle cx={cx} cy={cy} r={2.5} fill="#fff" stroke={LOADING_COLOR} strokeWidth={1.5} />
}

/**
 * Responsive wrapper on screen; plain (fixed-size chart) when `size` is set.
 * @param {{ size?: { width: number, height: number }, children: import("react").ReactElement }} props
 */
function ChartFrame({ size, children }) {
  if (size) return children
  return (
    <ResponsiveContainer width="100%" height="100%">
      {children}
    </ResponsiveContainer>
  )
}
