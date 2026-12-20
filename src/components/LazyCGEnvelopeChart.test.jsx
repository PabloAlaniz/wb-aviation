import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import { CGEnvelopeChartPlaceholder, LazyCGEnvelopeChart } from "./LazyCGEnvelopeChart"
import { aircraftData } from "../data/aircraft"
import { messages as m } from "../i18n"

const aircraft = aircraftData["cessna-172s"]

describe("CGEnvelopeChartPlaceholder", () => {
  it("reserves the chart's title and plot height on screen", () => {
    render(<CGEnvelopeChartPlaceholder aircraft={aircraft} />)

    expect(screen.getByText(m.chart.title(aircraft.tcds))).toBeInTheDocument()
    expect(screen.getByText("C.G. Arm - Inches aft of Datum STA 0.0")).toBeInTheDocument()
    expect(screen.getByTestId("cg-envelope-placeholder")).toHaveClass("h-80")
  })

  it("reserves the fixed print size and the metric axis note", () => {
    render(
      <CGEnvelopeChartPlaceholder
        aircraft={aircraft}
        units="metric"
        size={{ width: 330, height: 330 }}
      />
    )

    expect(screen.getByText("Brazo C.G. - mm detrás del Datum STA 0.0")).toBeInTheDocument()
    const box = /** @type {HTMLElement} */ (
      screen.getByTestId("cg-envelope-placeholder").firstElementChild
    )
    expect(box.style.width).toBe("330px")
    expect(box.style.height).toBe("330px")
  })
})

describe("LazyCGEnvelopeChart", () => {
  it("swaps the placeholder for the chart once its chunk loads", async () => {
    const { container } = render(
      <LazyCGEnvelopeChart
        aircraft={aircraft}
        currentCG={40}
        currentWeight={2200}
        size={{ width: 330, height: 330 }}
      />
    )

    // First import of Recharts can be slow in the test runner
    await screen.findByText(m.chart.operatingPoint, {}, { timeout: 10_000 })
    expect(screen.queryByTestId("cg-envelope-placeholder")).toBeNull()
    expect(container.querySelector(".recharts-wrapper")).not.toBeNull()
    expect(screen.getAllByText(m.chart.title(aircraft.tcds))).toHaveLength(1)
  })
})
