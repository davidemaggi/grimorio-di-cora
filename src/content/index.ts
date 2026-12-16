// Contenuti del libro per l'app: caricati con import.meta.glob e validati con lo stesso schema
// usato in build. Sono inclusi nel bundle, quindi funzionano offline.
import {
  assembleBook,
  allExercises,
  type Book,
  type Exercise,
  type Subject,
  type Year,
} from './assemble'

const raw = import.meta.glob('/content/**/*.json', { eager: true, import: 'default' })

export const book: Book = assembleBook(raw)
export const exercises: Exercise[] = allExercises(book)

export function findYear(year: number): Year | undefined {
  return book.years.find((y) => y.year === year)
}

export function findSubject(year: number, subjectId: string): Subject | undefined {
  return findYear(year)?.subjects.find((s) => s.id === subjectId)
}

export function findExercise(
  year: number,
  subjectId: string,
  exerciseId: string,
): Exercise | undefined {
  return findSubject(year, subjectId)?.exercises.find((e) => e.id === exerciseId)
}

export type { Book, Exercise, Subject, Year, Step } from './assemble'
