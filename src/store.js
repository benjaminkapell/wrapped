/* Persistence. The "remembers your progress" premium feature, in full. */

import { useCallback, useEffect, useState } from 'react'

const NS = 'wrapped:v1'
const read = (k, fallback) => {
  try {
    const v = localStorage.getItem(`${NS}:${k}`)
    return v ? JSON.parse(v) : fallback
  } catch {
    return fallback
  }
}
const write = (k, v) => {
  try {
    localStorage.setItem(`${NS}:${k}`, JSON.stringify(v))
  } catch {
    /* private browsing, quota, whatever — the app still works this session */
  }
}

export function usePersisted(key, initial) {
  const [value, setValue] = useState(() => read(key, initial))
  useEffect(() => write(key, value), [key, value])
  return [value, setValue]
}

const EMPTY = { goal: '', plan: null, done: {}, messages: [] }

/** One independent save slot per pack, so switching apps never loses work. */
export function usePackState(packId) {
  const [all, setAll] = usePersisted('packs', {})
  const state = all[packId] ?? EMPTY

  const patch = useCallback(
    (changes) =>
      setAll((prev) => ({
        ...prev,
        [packId]: { ...(prev[packId] ?? EMPTY), ...changes },
      })),
    [packId, setAll]
  )

  const reset = useCallback(() => patch(EMPTY), [patch])

  return [state, patch, reset]
}

export function useConfig() {
  return usePersisted('config', { provider: 'demo', key: '', model: 'canned' })
}
