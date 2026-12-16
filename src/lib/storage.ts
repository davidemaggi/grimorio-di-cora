// Stato salvato in localStorage. Ogni lettura e scrittura è in try/catch:
// in navigazione privata, con lo spazio pieno o con dati corrotti l'app continua a funzionare.
import { useSyncExternalStore } from 'react'
import type { z } from 'zod'

const PREFIX = 'grimorio:v1:'

export function readStored<T>(key: string, schema: z.ZodType<T>, fallback: T): T {
  try {
    const raw = globalThis.localStorage?.getItem(PREFIX + key)
    if (raw == null) return fallback
    const parsed = schema.safeParse(JSON.parse(raw))
    return parsed.success ? parsed.data : fallback
  } catch {
    return fallback
  }
}

export function writeStored(key: string, value: unknown): boolean {
  try {
    globalThis.localStorage?.setItem(PREFIX + key, JSON.stringify(value))
    return true
  } catch {
    return false
  }
}

export interface StoredState<T> {
  get(): T
  set(update: T | ((previous: T) => T)): void
  subscribe(listener: () => void): () => void
}

/** Stato condiviso, persistente e reattivo (con useStoredState). */
export function createStoredState<T>(
  key: string,
  schema: z.ZodType<T>,
  fallback: T,
): StoredState<T> {
  let value = readStored(key, schema, fallback)
  const listeners = new Set<() => void>()
  return {
    get: () => value,
    set(update) {
      value = typeof update === 'function' ? (update as (p: T) => T)(value) : update
      // Anche se il salvataggio fallisce, lo stato in memoria resta valido per questa sessione.
      writeStored(key, value)
      listeners.forEach((l) => l())
    },
    subscribe(listener) {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
  }
}

export function useStoredState<T>(state: StoredState<T>): T {
  return useSyncExternalStore(state.subscribe, state.get, state.get)
}
