// Lettura dei contenuti dal disco (solo Node: plugin di build, script e test).
import { readFileSync, readdirSync } from 'node:fs'
import { join, relative, resolve } from 'node:path'
import {
  assembleBook,
  ContentError,
  allExercises,
  type Book,
  type RawContentFiles,
} from '../../src/content/assemble'
import { checkExercise } from '../../src/content/rules'

export const CONTENT_DIR = resolve(import.meta.dirname, '../../content')

function walk(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((d) =>
    d.isDirectory() ? walk(join(dir, d.name)) : d.name.endsWith('.json') ? [join(dir, d.name)] : [],
  )
}

export function readRawContent(dir = CONTENT_DIR): RawContentFiles {
  const files: RawContentFiles = {}
  for (const path of walk(dir)) {
    const rel = relative(dir, path).replace(/\\/g, '/')
    try {
      files[rel] = JSON.parse(readFileSync(path, 'utf8'))
    } catch (e) {
      throw new ContentError([`${rel}: JSON non valido (${(e as Error).message})`])
    }
  }
  return files
}

/** Legge, valida schema e regole di sicurezza/leggibilità. Lancia ContentError se qualcosa non va. */
export function loadAndCheckBook(dir = CONTENT_DIR): Book {
  const book = assembleBook(readRawContent(dir))
  const problems = allExercises(book).flatMap((ex) =>
    checkExercise(ex).map((p) => `${ex.file} → ${p}`),
  )
  if (problems.length > 0) throw new ContentError(problems)
  return book
}
