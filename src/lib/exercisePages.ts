// Le pagine di un esercizio: apertura, un passo per pagina, eventuale mini-gioco, pagina finale.
import type { Exercise, Step } from '../content'
import type { InteractiveId } from '../interactive/ids'

export type ExercisePageModel =
  | { kind: 'opening' }
  | { kind: 'step'; step: Step }
  | { kind: 'game'; component: InteractiveId }
  | { kind: 'done' }

export function buildExercisePages(exercise: Exercise): ExercisePageModel[] {
  const pages: ExercisePageModel[] = [{ kind: 'opening' }]
  for (const step of exercise.steps) {
    pages.push({ kind: 'step', step })
    if (exercise.interactive?.afterStep === step.number) {
      pages.push({ kind: 'game', component: exercise.interactive.component })
    }
  }
  pages.push({ kind: 'done' })
  return pages
}
