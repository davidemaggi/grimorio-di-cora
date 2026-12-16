// Test di sicurezza: ogni esercizio reale rispetta le regole, e un esercizio "finto"
// con materiali vietati o campi mancanti deve essere bloccato.
import { describe, expect, it } from 'vitest'
import { allExercises } from '../src/content/assemble'
import { checkExercise, checkReadability, checkSafety } from '../src/content/rules'
import type { ExerciseData } from '../src/content/schema'
import { loadAndCheckBook } from '../scripts/lib/content'
import { realContent, VULCANO } from './helpers'

function base(): ExerciseData {
  return structuredClone(realContent()[VULCANO]) as ExerciseData
}

describe('esercizi reali', () => {
  const exercises = allExercises(loadAndCheckBook())

  it('sono 4 per ogni materia del primo anno', () => {
    expect(exercises.length).toBe(28)
  })

  it.each(exercises.map((e) => [e.key, e] as const))('%s rispetta tutte le regole', (_k, ex) => {
    expect(checkExercise(ex)).toEqual([])
  })

  it('liquidi, sporco e trucco sono sempre con un adulto', () => {
    for (const ex of exercises) {
      if (ex.hazards.length > 0) expect(ex.withAdult, ex.key).toBe(true)
    }
  })

  it('ogni trucco per il viso ha la prova sulla pelle e i cosmetici per bambini', () => {
    for (const ex of exercises.filter((e) => e.hazards.includes('facePaint'))) {
      const notes = ex.adultNotes.safety.join(' ').toLowerCase()
      expect(notes, ex.key).toContain('prova')
      expect(notes, ex.key).toContain('pelle')
      expect(notes, ex.key).toContain('per bambini')
    }
  })
})

describe('esercizio finto vietato', () => {
  it.each([
    ['accendi la candela con il papà.', 'candele'],
    ['versa l’acqua bollente nel bicchiere.', 'liquidi bollenti'],
    ['taglia la carta con le forbici.', 'forbici'],
    ['aggiungi un cucchiaio di borace.', 'borace'],
    ['ora bevi la pozione magica!', 'pozioni da bere'],
    ['gonfia un palloncino rosso.', 'palloncini'],
    ['metti il colore vicino agli occhi.', 'occhi'],
    ['infila le perline nel filo.', 'perline'],
  ])('blocca "%s"', (text, reason) => {
    const ex = base()
    ex.steps[0]!.text = text
    expect(checkSafety(ex).join('\n')).toContain(reason)
  })

  it('blocca la candeggina anche nelle note per l’adulto', () => {
    const ex = base()
    ex.adultNotes.materials.push('un goccio di candeggina')
    expect(checkSafety(ex).join('\n')).toContain('candeggina')
  })

  it('blocca un esercizio con liquidi senza adulto', () => {
    const ex = base()
    ex.withAdult = false
    expect(checkSafety(ex).join('\n')).toContain('withAdult: true')
  })

  it('blocca un esercizio senza note di sicurezza o senza segreto', () => {
    const ex = base()
    ex.adultNotes.safety = []
    ex.adultNotes.secret = ' '
    const problems = checkSafety(ex).join('\n')
    expect(problems).toContain('adultNotes.safety')
    expect(problems).toContain('adultNotes.secret')
  })

  it('blocca il trucco senza la nota sulla prova della pelle', () => {
    const ex = base()
    ex.hazards = ['facePaint']
    ex.adultNotes.safety = ['usa solo colori per bambini.']
    expect(checkSafety(ex).join('\n')).toContain('piccolo punto della pelle')
  })
})

describe('leggibilità', () => {
  it('blocca frasi troppo lunghe', () => {
    const ex = base()
    ex.steps[0]!.text =
      'uno due tre quattro cinque sei sette otto nove dieci undici dodici tredici.'
    expect(checkReadability(ex).join('\n')).toContain('13 parole')
  })

  it('blocca più di tre frasi per passo', () => {
    const ex = base()
    ex.steps[0]!.text = 'uno. due. tre. quattro.'
    expect(checkReadability(ex).join('\n')).toContain('4 frasi')
  })

  it('blocca il testo scritto in maiuscolo', () => {
    const ex = base()
    ex.steps[0]!.text = 'MESCOLA piano.'
    expect(checkReadability(ex).join('\n')).toContain('minuscolo')
  })
})
