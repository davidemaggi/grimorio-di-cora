// Test del modello dei contenuti: i contenuti reali devono essere validi
// e i contenuti rotti devono essere rifiutati con un messaggio chiaro.
import { describe, expect, it } from 'vitest'
import { assembleBook, allExercises, ContentError } from '../src/content/assemble'
import { loadAndCheckBook } from '../scripts/lib/content'
import { firstExerciseFile, realContent } from './helpers'

function expectContentError(files: Record<string, unknown>, fragment: string) {
  try {
    assembleBook(files)
  } catch (e) {
    expect(e).toBeInstanceOf(ContentError)
    expect((e as ContentError).problems.join('\n')).toContain(fragment)
    return
  }
  throw new Error(`mi aspettavo un errore contenente "${fragment}"`)
}

describe('contenuti reali', () => {
  it('sono validi (schema + sicurezza + leggibilità)', () => {
    expect(() => loadAndCheckBook()).not.toThrow()
  })

  it('hanno chiavi stabili e uniche nel formato y<anno>/<materia>/<id>', () => {
    const keys = allExercises(loadAndCheckBook()).map((e) => e.key)
    expect(new Set(keys).size).toBe(keys.length)
    for (const k of keys) expect(k).toMatch(/^y\d+\/[a-z0-9-]+\/[a-z0-9-]+$/)
  })

  it('derivano i percorsi delle immagini dalla convenzione', () => {
    const ex = allExercises(loadAndCheckBook())[0]!
    expect(ex.steps[0]!.image).toBe(`images/y${ex.year}/${ex.subjectId}/${ex.id}/step-01.webp`)
    expect(ex.coverImage).toBe(`images/y${ex.year}/${ex.subjectId}/${ex.id}/cover.webp`)
    expect(ex.stickerImage).toBe(`images/stickers/${ex.sticker.id}.webp`)
  })

  it('ordina gli esercizi secondo il numero nel nome del file', () => {
    for (const year of loadAndCheckBook().years) {
      for (const s of year.subjects) {
        const orders = s.exercises.map((e) => e.order)
        expect(orders).toEqual([...orders].sort((a, b) => a - b))
      }
    }
  })
})

describe('contenuti non validi', () => {
  it('rifiuta un esercizio senza withAdult', () => {
    const files = realContent()
    const f = firstExerciseFile(files)
    delete (files[f] as Record<string, unknown>).withAdult
    expectContentError(files, 'withAdult')
  })

  it('rifiuta un esercizio senza note di sicurezza', () => {
    const files = realContent()
    const f = firstExerciseFile(files)
    ;(files[f] as { adultNotes: { safety: string[] } }).adultNotes.safety = []
    expectContentError(files, 'adultNotes.safety')
  })

  it('rifiuta una difficoltà fuori scala', () => {
    const files = realContent()
    const f = firstExerciseFile(files)
    ;(files[f] as Record<string, unknown>).difficulty = 4
    expectContentError(files, 'difficulty')
  })

  it('rifiuta un id che non corrisponde al nome del file', () => {
    const files = realContent()
    const f = firstExerciseFile(files)
    ;(files[f] as Record<string, unknown>).id = 'altro-nome'
    expectContentError(files, 'il file dice')
  })

  it('rifiuta un nome file senza numero', () => {
    const files = realContent()
    const f = firstExerciseFile(files)
    files[f.replace(/\d{2}-/, '')] = files[f]
    delete files[f]
    expectContentError(files, '<nn>-<id>.json')
  })

  it('rifiuta un mini-gioco sconosciuto', () => {
    const files = realContent()
    const f = firstExerciseFile(files)
    ;(files[f] as Record<string, unknown>).interactive = { component: 'inesistente', afterStep: 1 }
    expectContentError(files, 'interactive.component')
  })

  it('rifiuta campi sconosciuti (errori di battitura)', () => {
    const files = realContent()
    const f = firstExerciseFile(files)
    ;(files[f] as Record<string, unknown>).withAdlut = true
    expectContentError(files, 'withAdlut')
  })

  it('rifiuta adesivi duplicati', () => {
    const files = realContent()
    const f = firstExerciseFile(files)
    const copy = structuredClone(files[f]) as Record<string, unknown>
    copy.id = 'copia'
    files[f.replace(/\d{2}-[^/]+\.json$/, '99-copia.json')] = copy
    expectContentError(files, 'è già usato')
  })

  it('rifiuta un libro senza config.json', () => {
    const files = realContent()
    delete files['config.json']
    expectContentError(files, 'config.json')
  })
})
