import { useEffect, useState } from "react"

/**
 * Read and validate a persisted value.
 * @template T
 * @param {string} key
 * @param {T} initialValue
 * @param {((value: unknown) => boolean) | undefined} validate
 * @returns {T}
 */
function readStored(key, initialValue, validate) {
  let stored
  try {
    stored = window.localStorage.getItem(key)
  } catch {
    return initialValue
  }
  if (stored === null) return initialValue
  let parsed
  let valid = true
  try {
    parsed = JSON.parse(stored)
    if (validate) valid = validate(parsed)
  } catch {
    return initialValue
  }
  return valid ? parsed : initialValue
}

/**
 * useState variant persisted in localStorage.
 * Falls back to initialValue when storage is empty, corrupt or unavailable,
 * and when the stored value fails the optional validator.
 * @template T
 * @param {string} key - localStorage key
 * @param {T} initialValue - Default value
 * @param {(value: unknown) => boolean} [validate] - Optional predicate; stored values that fail it are discarded
 * @returns {[T, (next: T | ((prev: T) => T)) => void, () => void]} - [value, setValue, reset]
 */
export function useLocalStorage(key, initialValue, validate) {
  // `persist` marks values set through the setter: only those are written,
  // so mounting (or resetting) never writes the initial value to storage.
  const [state, setState] = useState(
    /** @returns {{ value: T, persist: boolean }} */ () => ({
      value: readStored(key, initialValue, validate),
      persist: false,
    })
  )

  // Writing from an effect keeps the state updater pure (it may run twice in
  // StrictMode) and writes once per commit, even after batched updates.
  useEffect(() => {
    if (!state.persist) return
    try {
      window.localStorage.setItem(key, JSON.stringify(state.value))
    } catch {
      // storage full or blocked: keep working in memory only
    }
  }, [key, state])

  const setAndStore = (/** @type {T | ((prev: T) => T)} */ next) => {
    setState((prev) => ({
      value: typeof next === "function" ? /** @type {(prev: T) => T} */ (next)(prev.value) : next,
      persist: true,
    }))
  }

  const reset = () => {
    try {
      window.localStorage.removeItem(key)
    } catch {
      // ignore: nothing to clean if storage is unavailable
    }
    setState({ value: initialValue, persist: false })
  }

  return [state.value, setAndStore, reset]
}
