// Elenco dei mini-giochi disponibili. Lo schema dei contenuti accetta solo questi nomi
// e il registro in registry.tsx deve implementarli tutti (lo verifica TypeScript).
export const interactiveIds = ['cauldron-ingredients'] as const
export type InteractiveId = (typeof interactiveIds)[number]
