import { describe, it, expect, vi } from "vitest"
import { render, screen, fireEvent } from "@testing-library/react"
import { LazyCGEnvelopeChart } from "./LazyCGEnvelopeChart"
import { preloadCGEnvelopeChart } from "./preloadCGEnvelopeChart"
import { aircraftData } from "../data/aircraft"
import { messages as m } from "../i18n"

vi.mock("./preloadCGEnvelopeChart", () => ({ preloadCGEnvelopeChart: vi.fn() }))

const aircraft = aircraftData["cessna-172s"]

describe("LazyCGEnvelopeChart when the chart chunk fails to load", () => {
  it("keeps the error inside the chart frame and loads it again on retry", async () => {
    const preload = vi.mocked(preloadCGEnvelopeChart)
    preload.mockRejectedValueOnce(new Error("Failed to fetch dynamically imported module"))
    // React logs errors caught by a boundary
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {})

    render(
      <LazyCGEnvelopeChart
        aircraft={aircraft}
        currentCG={40}
        currentWeight={2200}
        size={{ width: 330, height: 330 }}
      />
    )

    expect(await screen.findByRole("alert")).toHaveTextContent(m.chart.loadError)
    expect(screen.getByText(m.chart.title(aircraft.tcds))).toBeInTheDocument()

    preload.mockImplementation(() => import("./CGEnvelopeChart"))
    fireEvent.click(screen.getByRole("button", { name: m.chart.retry }))

    // First import of Recharts can be slow in the test runner
    await screen.findByText(m.chart.operatingPoint, {}, { timeout: 10_000 })
    expect(screen.queryByRole("alert")).toBeNull()
    expect(preload).toHaveBeenCalledTimes(2)
    consoleError.mockRestore()
  }, 15_000)
})
