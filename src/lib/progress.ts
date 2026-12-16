// Progressi della bambina: esercizi completati (e quindi adesivi) e giorni del diario.
// Le chiavi sono le chiavi stabili degli esercizi ("y1/pozioni/vulcano-nel-calderone").
import { z } from 'zod'
import { createStoredState, useStoredState } from './storage'

const progressSchema = z.object({
  /** chiave esercizio → data ISO del completamento */
  completed: z.record(z.string(), z.string()),
  /** chiave esercizio → giorno → data ISO */
  diary: z.record(z.string(), z.record(z.string(), z.string())),
})
export type Progress = z.infer<typeof progressSchema>

export const emptyProgress: Progress = { completed: {}, diary: {} }

export const progressState = createStoredState<Progress>('progress', progressSchema, emptyProgress)

export function useProgress(): Progress {
  return useStoredState(progressState)
}

export function markCompleted(key: string, now = new Date()): void {
  progressState.set((p) =>
    p.completed[key] ? p : { ...p, completed: { ...p.completed, [key]: now.toISOString() } },
  )
}

export function toggleDiaryDay(key: string, day: number, now = new Date()): void {
  progressState.set((p) => {
    const days = { ...p.diary[key] }
    if (days[day]) delete days[day]
    else days[day] = now.toISOString()
    return { ...p, diary: { ...p.diary, [key]: days } }
  })
}
