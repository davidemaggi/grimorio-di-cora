// Assembla il libro a partire dai file JSON grezzi.
// È una funzione pura: il browser le passa i file di import.meta.glob,
// Node (plugin di build, script, test) le passa i file letti dal disco.
import type { z } from 'zod'
import {
  configSchema,
  exerciseSchema,
  subjectSchema,
  yearSchema,
  type ContentConfig,
  type ExerciseData,
  type StepData,
  type SubjectData,
  type YearData,
} from './schema'
import { imagePaths } from './paths'

/** Mappa percorso-relativo-a-content/ → contenuto JSON già letto. */
export type RawContentFiles = Record<string, unknown>

export interface Step extends StepData {
  number: number
  image: string
}

export interface Exercise extends ExerciseData {
  /** Chiave globale e stabile, usata per i progressi: "y1/pozioni/vulcano-nel-calderone". */
  key: string
  year: number
  subjectId: string
  order: number
  file: string
  coverImage: string
  stickerImage: string
  steps: Step[]
}

export interface Subject extends SubjectData {
  year: number
  headerImage: string
  exercises: Exercise[]
}

export interface Year extends YearData {
  headerImage: string
  subjects: Subject[]
}

export interface Book {
  config: ContentConfig
  years: Year[]
}

export class ContentError extends Error {
  constructor(public readonly problems: string[]) {
    super(`Contenuti non validi (${problems.length} problemi):\n- ${problems.join('\n- ')}`)
    this.name = 'ContentError'
  }
}

const YEAR_RE = /^years\/(\d+)\/year\.json$/
const SUBJECT_RE = /^years\/(\d+)\/subjects\/([^/]+)\/subject\.json$/
const EXERCISE_RE = /^years\/(\d+)\/subjects\/([^/]+)\/exercises\/([^/]+)\.json$/
const EXERCISE_FILE_RE = /^(\d{2})-([a-z0-9]+(?:-[a-z0-9]+)*)$/

/** Normalizza le chiavi ("/content/years/…", "content/years/…") in "years/…". */
export function normalizeContentPath(path: string): string {
  return path.replace(/\\/g, '/').replace(/^.*?content\//, '')
}

function formatIssues(file: string, error: z.ZodError): string[] {
  return error.issues.map((i) => `${file} → ${i.path.join('.') || '(radice)'}: ${i.message}`)
}

export function assembleBook(rawFiles: RawContentFiles): Book {
  const problems: string[] = []
  const files = Object.fromEntries(
    Object.entries(rawFiles).map(([k, v]) => [normalizeContentPath(k), v]),
  )

  function parse<T>(schema: z.ZodType<T>, file: string): T | undefined {
    const result = schema.safeParse(files[file])
    if (!result.success) {
      problems.push(...formatIssues(file, result.error))
      return undefined
    }
    return result.data
  }

  if (!('config.json' in files)) problems.push('manca content/config.json')
  const config = parse(configSchema, 'config.json')

  const years = new Map<number, Year>()
  const subjects = new Map<string, Subject>()

  for (const file of Object.keys(files).sort()) {
    const m = YEAR_RE.exec(file)
    if (!m) continue
    const data = parse(yearSchema, file)
    if (!data) continue
    const dirYear = Number(m[1])
    if (data.year !== dirYear) {
      problems.push(`${file}: "year" vale ${data.year} ma la cartella è ${dirYear}`)
      continue
    }
    years.set(dirYear, { ...data, headerImage: imagePaths.yearHeader(dirYear), subjects: [] })
  }

  for (const file of Object.keys(files).sort()) {
    const m = SUBJECT_RE.exec(file)
    if (!m) continue
    const dirYear = Number(m[1])
    const dirSubject = m[2]!
    const year = years.get(dirYear)
    if (!year) {
      problems.push(`${file}: manca years/${dirYear}/year.json`)
      continue
    }
    const data = parse(subjectSchema, file)
    if (!data) continue
    if (data.id !== dirSubject) {
      problems.push(`${file}: "id" vale "${data.id}" ma la cartella è "${dirSubject}"`)
      continue
    }
    const subject: Subject = {
      ...data,
      year: dirYear,
      headerImage: imagePaths.subjectHeader(dirYear, data.id),
      exercises: [],
    }
    subjects.set(`${dirYear}/${dirSubject}`, subject)
    year.subjects.push(subject)
  }

  const exerciseKeys = new Set<string>()
  const stickerIds = new Map<string, string>()

  for (const file of Object.keys(files).sort()) {
    const m = EXERCISE_RE.exec(file)
    if (!m) continue
    const dirYear = Number(m[1])
    const dirSubject = m[2]!
    const subject = subjects.get(`${dirYear}/${dirSubject}`)
    if (!subject) {
      problems.push(`${file}: manca il subject.json della materia "${dirSubject}"`)
      continue
    }
    const nameMatch = EXERCISE_FILE_RE.exec(m[3]!)
    if (!nameMatch) {
      problems.push(`${file}: il nome del file deve essere <nn>-<id>.json (es. 01-vulcano.json)`)
      continue
    }
    const data: ExerciseData | undefined = parse(exerciseSchema, file)
    if (!data) continue
    if (data.id !== nameMatch[2]) {
      problems.push(`${file}: "id" vale "${data.id}" ma il file dice "${nameMatch[2]}"`)
      continue
    }
    const key = `y${dirYear}/${dirSubject}/${data.id}`
    if (exerciseKeys.has(key)) problems.push(`${file}: id duplicato "${key}"`)
    exerciseKeys.add(key)
    const previousSticker = stickerIds.get(data.sticker.id)
    if (previousSticker) {
      problems.push(`${file}: l'adesivo "${data.sticker.id}" è già usato da ${previousSticker}`)
    }
    stickerIds.set(data.sticker.id, file)

    subject.exercises.push({
      ...data,
      key,
      year: dirYear,
      subjectId: dirSubject,
      order: Number(nameMatch[1]),
      file,
      coverImage: imagePaths.exerciseCover(dirYear, dirSubject, data.id),
      stickerImage: imagePaths.sticker(data.sticker.id),
      steps: data.steps.map((s, i) => ({
        ...s,
        number: i + 1,
        image: s.image ?? imagePaths.step(dirYear, dirSubject, data.id, i + 1),
      })),
    })
  }

  for (const subject of subjects.values()) {
    const orders = subject.exercises.map((e) => e.order)
    const dup = orders.find((o, i) => orders.indexOf(o) !== i)
    if (dup !== undefined) {
      problems.push(
        `materia "${subject.id}" (anno ${subject.year}): due esercizi con numero ${dup}`,
      )
    }
    subject.exercises.sort((a, b) => a.order - b.order)
  }
  for (const year of years.values()) {
    year.subjects.sort((a, b) => a.order - b.order)
    if (year.status === 'open' && year.subjects.length === 0) {
      problems.push(`anno ${year.year}: è "open" ma non ha materie`)
    }
  }
  if (years.size === 0) problems.push('non c’è nessun anno in content/years/')

  if (problems.length > 0 || !config) throw new ContentError(problems)
  return { config, years: [...years.values()].sort((a, b) => a.year - b.year) }
}

/** Elenco piatto di tutti gli esercizi del libro. */
export function allExercises(book: Book): Exercise[] {
  return book.years.flatMap((y) => y.subjects.flatMap((s) => s.exercises))
}
