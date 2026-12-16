// Il salvataggio non deve mai rompere l'app: navigazione privata, spazio pieno, dati corrotti.
import { afterEach, describe, expect, it, vi } from 'vitest'
import { z } from 'zod'
import { createStoredState, readStored, writeStored } from '../src/lib/storage'

const schema = z.object({ n: z.number() })

function fakeStorage(overrides: Partial<Storage> = {}): Storage {
  const data = new Map<string, string>()
  return {
    get length() {
      return data.size
    },
    clear: () => data.clear(),
    key: (i) => [...data.keys()][i] ?? null,
    getItem: (k) => data.get(k) ?? null,
    setItem: (k, v) => void data.set(k, v),
    removeItem: (k) => void data.delete(k),
    ...overrides,
  }
}

afterEach(() => vi.unstubAllGlobals())

describe('storage', () => {
  it('salva e rilegge un valore', () => {
    vi.stubGlobal('localStorage', fakeStorage())
    expect(writeStored('prova', { n: 3 })).toBe(true)
    expect(readStored('prova', schema, { n: 0 })).toEqual({ n: 3 })
  })

  it('usa il valore di riserva se localStorage lancia eccezioni', () => {
    const boom = () => {
      throw new Error('SecurityError')
    }
    vi.stubGlobal('localStorage', fakeStorage({ getItem: boom, setItem: boom }))
    expect(readStored('prova', schema, { n: 7 })).toEqual({ n: 7 })
    expect(writeStored('prova', { n: 1 })).toBe(false)
  })

  it('usa il valore di riserva con dati corrotti o di forma sbagliata', () => {
    const storage = fakeStorage()
    vi.stubGlobal('localStorage', storage)
    storage.setItem('grimorio:v1:rotto', '{non è json')
    storage.setItem('grimorio:v1:forma', '{"n":"tre"}')
    expect(readStored('rotto', schema, { n: 0 })).toEqual({ n: 0 })
    expect(readStored('forma', schema, { n: 0 })).toEqual({ n: 0 })
  })

  it('lo stato in memoria funziona anche se il salvataggio fallisce', () => {
    vi.stubGlobal(
      'localStorage',
      fakeStorage({
        setItem: () => {
          throw new Error('QuotaExceededError')
        },
      }),
    )
    const state = createStoredState('contatore', schema, { n: 0 })
    const seen: number[] = []
    state.subscribe(() => seen.push(state.get().n))
    state.set((p) => ({ n: p.n + 1 }))
    expect(state.get()).toEqual({ n: 1 })
    expect(seen).toEqual([1])
  })
})
