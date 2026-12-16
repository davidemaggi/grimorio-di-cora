// Utilità condivise dai test.
import { readRawContent } from '../scripts/lib/content'
import type { RawContentFiles } from '../src/content/assemble'

/** Copia profonda dei contenuti reali, da modificare nei casi negativi. */
export function realContent(): RawContentFiles {
  return structuredClone(readRawContent())
}

export const VULCANO = 'years/1/subjects/pozioni/exercises/01-vulcano-nel-calderone.json'

export function firstExerciseFile(files: RawContentFiles): string {
  const f = Object.keys(files).find((k) => k.includes('/exercises/'))
  if (!f) throw new Error('nessun esercizio trovato')
  return f
}
