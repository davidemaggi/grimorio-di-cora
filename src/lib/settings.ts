// Impostazioni del libro (per ora solo il suono delle pagine, spento di default).
import { z } from 'zod'
import { createStoredState, useStoredState } from './storage'

const settingsSchema = z.object({ pageSound: z.boolean() })
export type Settings = z.infer<typeof settingsSchema>

export const settingsState = createStoredState<Settings>('settings', settingsSchema, {
  pageSound: false,
})

export function useSettings(): Settings {
  return useStoredState(settingsState)
}

export function togglePageSound(): void {
  settingsState.set((s) => ({ ...s, pageSound: !s.pageSound }))
}
