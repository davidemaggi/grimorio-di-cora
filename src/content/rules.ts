// Regole di sicurezza e di leggibilità dei contenuti.
// Le usano i test (tests/safety.test.ts, tests/content.test.ts) e il plugin di build:
// se una regola non è rispettata la build fallisce.
import type { ExerciseData } from './schema'

interface Rule {
  pattern: RegExp
  reason: string
}

/**
 * Parole vietate nei testi che legge la bambina (titoli, passi, materiali, alt, messaggi).
 * Sono radici con confini di parola, per evitare falsi positivi (es. "ago" ≠ "lago").
 */
export const forbiddenKidWords: Rule[] = [
  { pattern: /\bfuoc/i, reason: 'fuoco' },
  { pattern: /\bfiamm/i, reason: 'fiamme o fiammiferi' },
  { pattern: /\bcandel/i, reason: 'candele' },
  { pattern: /\baccend/i, reason: 'accendere / accendino' },
  { pattern: /\bbollent|\bbollir|\bbollit/i, reason: 'liquidi bollenti' },
  { pattern: /\bcald[oaie]\b/i, reason: 'liquidi o oggetti caldi' },
  { pattern: /\bforn[oi]\b|\bfornell/i, reason: 'forno / fornelli' },
  { pattern: /\bmicroonde/i, reason: 'microonde' },
  { pattern: /\bferro da stiro/i, reason: 'ferro da stiro' },
  { pattern: /\bcoltell/i, reason: 'coltelli' },
  { pattern: /\bforbic/i, reason: 'forbici' },
  { pattern: /\btaglierin|\bcutter\b/i, reason: 'taglierini' },
  { pattern: /\blam[ae]\b/i, reason: 'lame' },
  { pattern: /\bag(o|hi)\b/i, reason: 'aghi' },
  { pattern: /\bspill/i, reason: 'spilli' },
  { pattern: /\bpuntin[ae]\b/i, reason: 'puntine' },
  { pattern: /\bchiod/i, reason: 'chiodi' },
  { pattern: /\bborac/i, reason: 'borace' },
  { pattern: /\bcandeggin/i, reason: 'candeggina' },
  { pattern: /\bvarechin/i, reason: 'varechina' },
  { pattern: /\bammoniac/i, reason: 'ammoniaca' },
  { pattern: /\bbev[ieoa]|\bbere\b|\bberl[aoei]\b/i, reason: 'pozioni da bere' },
  { pattern: /\bmangi/i, reason: 'cose da mangiare' },
  { pattern: /\bassaggi/i, reason: 'assaggiare' },
  { pattern: /\bin bocca\b/i, reason: 'mettere in bocca' },
  { pattern: /\bpalloncin/i, reason: 'palloncini' },
  { pattern: /\bocch/i, reason: 'occhi' },
  { pattern: /\bbigli[ae]\b/i, reason: 'biglie' },
  { pattern: /\bperlin/i, reason: 'perline' },
]

/**
 * Materiali e attrezzi vietati anche nelle note per l'adulto e nei prompt delle immagini.
 * Qui "occhi", "bocca", "non bere" sono ammessi, perché servono nelle note di sicurezza.
 */
export const forbiddenAnywhere: Rule[] = [
  { pattern: /\bborac/i, reason: 'borace' },
  { pattern: /\bcandeggin/i, reason: 'candeggina' },
  { pattern: /\bvarechin/i, reason: 'varechina' },
  { pattern: /\bammoniac/i, reason: 'ammoniaca' },
  { pattern: /\bcoltell/i, reason: 'coltelli' },
  { pattern: /\btaglierin|\bcutter\b/i, reason: 'taglierini' },
  { pattern: /\bforbic/i, reason: 'forbici' },
  { pattern: /\baccendin/i, reason: 'accendino' },
  { pattern: /\bfiammifer/i, reason: 'fiammiferi' },
  { pattern: /\bcandel[ae] accese?/i, reason: 'candele accese' },
  { pattern: /\bpalloncin/i, reason: 'palloncini' },
  { pattern: /\bforn[oi]\b|\bmicroonde/i, reason: 'forno / microonde' },
  { pattern: /\bbollent|\bacqua calda/i, reason: 'liquidi caldi' },
]

/** Parole che indicano liquidi, sporco o trucco: l'esercizio deve essere withAdult. */
const needsAdultWords =
  /\baceto\b|\blatte\b|\bacqua\b|\bcolorant|\bamido\b|\btrucc|\bdetersiv|\bsapon|\bfango\b/i

export const MAX_WORDS_PER_SENTENCE = 12
export const MAX_SENTENCES_PER_STEP = 3

/** Testi che la bambina vede o sente. */
export function kidTexts(ex: ExerciseData): { field: string; value: string }[] {
  return [
    { field: 'title', value: ex.title },
    { field: 'subtitle', value: ex.subtitle },
    { field: 'finalMessage', value: ex.finalMessage },
    { field: 'sticker.label', value: ex.sticker.label },
    ...ex.materials.map((value, i) => ({ field: `materials[${i}]`, value })),
    ...ex.steps.flatMap((s, i) => [
      { field: `steps[${i}].text`, value: s.text },
      { field: `steps[${i}].imageAlt`, value: s.imageAlt },
    ]),
  ]
}

/** Testi per l'adulto e per Codex. */
function otherTexts(ex: ExerciseData): { field: string; value: string }[] {
  return [
    ...ex.adultNotes.materials.map((value, i) => ({ field: `adultNotes.materials[${i}]`, value })),
    ...ex.adultNotes.safety.map((value, i) => ({ field: `adultNotes.safety[${i}]`, value })),
    { field: 'adultNotes.secret', value: ex.adultNotes.secret },
    { field: 'coverPrompt', value: ex.coverPrompt },
    { field: 'sticker.prompt', value: ex.sticker.prompt },
    ...ex.steps.map((s, i) => ({ field: `steps[${i}].imagePrompt`, value: s.imagePrompt })),
  ]
}

/** Regole di sicurezza. Restituisce l'elenco dei problemi (vuoto = tutto ok). */
export function checkSafety(ex: ExerciseData): string[] {
  const problems: string[] = []
  for (const { field, value } of kidTexts(ex)) {
    for (const rule of forbiddenKidWords) {
      if (rule.pattern.test(value))
        problems.push(`${field}: parola vietata (${rule.reason}) in "${value}"`)
    }
  }
  for (const { field, value } of otherTexts(ex)) {
    for (const rule of forbiddenAnywhere) {
      if (rule.pattern.test(value))
        problems.push(`${field}: parola vietata (${rule.reason}) in "${value}"`)
    }
  }

  if (typeof ex.withAdult !== 'boolean') problems.push('withAdult mancante')
  if (!ex.adultNotes?.safety?.length) problems.push('adultNotes.safety mancante o vuoto')
  if (!ex.adultNotes?.secret?.trim()) problems.push('adultNotes.secret mancante')

  if (ex.hazards.length > 0 && !ex.withAdult) {
    problems.push(`hazards [${ex.hazards.join(', ')}] richiede withAdult: true`)
  }
  const kidAll = kidTexts(ex)
    .map((t) => t.value)
    .join(' ')
  const trigger = needsAdultWords.exec(kidAll)
  if (trigger) {
    if (!ex.withAdult)
      problems.push(`"${trigger[0]}" (liquidi/sporco/trucco) richiede withAdult: true`)
    if (ex.hazards.length === 0)
      problems.push(`"${trigger[0]}" richiede almeno un valore in hazards`)
  }
  if (/\btrucc/i.test(kidAll) && !ex.hazards.includes('facePaint')) {
    problems.push('un esercizio con il trucco deve avere hazards: ["facePaint"]')
  }
  if (ex.hazards.includes('facePaint')) {
    const notes = ex.adultNotes.safety.join(' ').toLowerCase()
    if (!/prova/.test(notes) || !/pelle/.test(notes)) {
      problems.push('trucco: serve la nota di fare una prova su un piccolo punto della pelle')
    }
    if (!/per bambini/.test(notes)) {
      problems.push('trucco: serve la nota di usare solo cosmetici per bambini')
    }
  }
  return problems
}

export function splitSentences(value: string): string[] {
  return value
    .split(/(?<=[.!?…])\s+/)
    .map((s) => s.trim())
    .filter((s) => /\p{L}/u.test(s))
}

export function countWords(sentence: string): number {
  return sentence.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length
}

/** Regole di leggibilità per una bambina di 6 anni. */
export function checkReadability(ex: ExerciseData): string[] {
  const problems: string[] = []
  for (const { field, value } of kidTexts(ex)) {
    if (/\b\p{Lu}{2,}\b/u.test(value)) {
      problems.push(`${field}: scrivi in minuscolo, il maiuscolo lo applica il CSS ("${value}")`)
    }
    for (const sentence of splitSentences(value)) {
      const n = countWords(sentence)
      if (n > MAX_WORDS_PER_SENTENCE) {
        problems.push(
          `${field}: frase di ${n} parole (max ${MAX_WORDS_PER_SENTENCE}): "${sentence}"`,
        )
      }
    }
  }
  ex.steps.forEach((s, i) => {
    const n = splitSentences(s.text).length
    if (n > MAX_SENTENCES_PER_STEP) {
      problems.push(`steps[${i}].text: ${n} frasi (max ${MAX_SENTENCES_PER_STEP})`)
    }
  })
  return problems
}

/** Tutte le regole su un esercizio. */
export function checkExercise(ex: ExerciseData): string[] {
  return [...checkSafety(ex), ...checkReadability(ex)]
}
