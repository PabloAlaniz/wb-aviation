import { StrictMode } from "react"
import { describe, it, expect, beforeEach, vi } from "vitest"
import { renderHook, act } from "@testing-library/react"
import { useLocalStorage } from "./useLocalStorage"

describe("useLocalStorage", () => {
  beforeEach(() => {
    window.localStorage.clear()
  })

  it("returns initial value when storage is empty", () => {
    const { result } = renderHook(() => useLocalStorage("key", "default"))

    expect(result.current[0]).toBe("default")
  })

  it("persists values to localStorage", () => {
    const { result } = renderHook(() => useLocalStorage("key", "default"))

    act(() => result.current[1]("nuevo"))

    expect(result.current[0]).toBe("nuevo")
    expect(JSON.parse(window.localStorage.getItem("key"))).toBe("nuevo")
  })

  it("restores previously stored values", () => {
    window.localStorage.setItem("key", JSON.stringify({ pilot: "180" }))

    const { result } = renderHook(() => useLocalStorage("key", {}))

    expect(result.current[0]).toEqual({ pilot: "180" })
  })

  it("supports functional updates", () => {
    const { result } = renderHook(() => useLocalStorage("key", { a: 1 }))

    act(() => result.current[1]((prev) => ({ ...prev, b: 2 })))

    expect(result.current[0]).toEqual({ a: 1, b: 2 })
  })

  it("falls back to initial value on corrupt JSON", () => {
    window.localStorage.setItem("key", "{not-json")

    const { result } = renderHook(() => useLocalStorage("key", "default"))

    expect(result.current[0]).toBe("default")
  })

  it("discards stored values that fail validation", () => {
    window.localStorage.setItem("key", JSON.stringify("una-string"))

    const { result } = renderHook(() =>
      useLocalStorage("key", { a: 1 }, (v) => typeof v === "object" && v !== null)
    )

    expect(result.current[0]).toEqual({ a: 1 })
  })

  it("reset clears storage and restores initial value", () => {
    const { result } = renderHook(() => useLocalStorage("key", "default"))

    act(() => result.current[1]("nuevo"))
    act(() => result.current[2]())

    expect(result.current[0]).toBe("default")
    expect(window.localStorage.getItem("key")).toBeNull()
  })
})

describe("useLocalStorage writes", () => {
  beforeEach(() => {
    window.localStorage.clear()
    vi.restoreAllMocks()
  })

  it("does not write the initial value on mount", () => {
    const setItem = vi.spyOn(Storage.prototype, "setItem")

    renderHook(() => useLocalStorage("key", "default"))

    expect(setItem).not.toHaveBeenCalled()
    expect(window.localStorage.getItem("key")).toBeNull()
  })

  it("runs functional updaters purely and writes once in StrictMode", () => {
    const setItem = vi.spyOn(Storage.prototype, "setItem")
    const { result } = renderHook(() => useLocalStorage("key", 1), { wrapper: StrictMode })

    act(() => result.current[1]((prev) => prev + 1))

    expect(result.current[0]).toBe(2)
    expect(setItem).toHaveBeenCalledTimes(1)
    expect(setItem).toHaveBeenCalledWith("key", "2")
  })

  it("applies batched functional updates and stores the final value", () => {
    const { result } = renderHook(() => useLocalStorage("key", 0))

    act(() => {
      result.current[1]((prev) => prev + 1)
      result.current[1]((prev) => prev + 1)
    })

    expect(result.current[0]).toBe(2)
    expect(window.localStorage.getItem("key")).toBe("2")
  })

  it("keeps working in memory when storage throws (quota/private mode)", () => {
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new DOMException("full", "QuotaExceededError")
    })
    const { result } = renderHook(() => useLocalStorage("key", "default"))

    act(() => result.current[1]("nuevo"))

    expect(result.current[0]).toBe("nuevo")
  })

  it("does not re-write the value after reset", () => {
    const { result } = renderHook(() => useLocalStorage("key", "default"))

    act(() => result.current[1]("nuevo"))
    act(() => result.current[2]())
    act(() => result.current[1]((prev) => prev))
    act(() => result.current[2]())

    expect(window.localStorage.getItem("key")).toBeNull()
  })

  it("falls back to the initial value when the validator throws", () => {
    window.localStorage.setItem("key", JSON.stringify(1))
    const { result } = renderHook(() =>
      useLocalStorage("key", "default", () => {
        throw new Error("bad")
      })
    )

    expect(result.current[0]).toBe("default")
  })
})
