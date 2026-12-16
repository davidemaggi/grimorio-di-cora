// Schema dei contenuti del Grimorio: unica fonte di verità, usata dall'app,
// dal plugin di validazione in build, dagli script e dai test.
import { z } from 'zod'
import { interactiveIds } from '../interactive/ids'

const slug = z
  .string()
  .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'deve essere uno slug: minuscole, numeri e trattini')
const text = z.string().trim().min(1, 'non può essere vuoto')
const prompt = z.string().trim().min(20, 'il prompt per l’immagine è troppo corto')

export const configSchema = z.strictObject({
  ownerName: text,
  bookTitle: text,
})

export const yearSchema = z.strictObject({
  year: z.number().int().positive(),
  title: text,
  status: z.enum(['open', 'comingSoon']),
  headerPrompt: prompt.optional(),
})

export const subjectSchema = z.strictObject({
  id: slug,
  title: text,
  spell: text,
  description: text,
  order: z.number().int().positive(),
  color: z.string().regex(/^#[0-9a-fA-F]{6}$/, 'colore esadecimale tipo #5b1a1a'),
  headerPrompt: prompt,
})

export const stepSchema = z.strictObject({
  text,
  imageAlt: text,
  imagePrompt: prompt,
  /** Percorso relativo a public/ che sostituisce quello convenzionale. Di solito si omette. */
  image: z.string().optional(),
  /** Giorno del diario (solo esercizi su più giorni). */
  day: z.number().int().positive().optional(),
})

export const hazardSchema = z.enum(['liquid', 'mess', 'facePaint'])

export const exerciseSchema = z
  .strictObject({
    id: slug,
    title: text,
    subtitle: text,
    withAdult: z.boolean({ error: 'withAdult è obbligatorio (true/false)' }),
    durationMin: z.number().int().min(1).max(240),
    difficulty: z.union([z.literal(1), z.literal(2), z.literal(3)]),
    hazards: z.array(hazardSchema),
    materials: z.array(text).min(1),
    adultNotes: z.strictObject({
      materials: z.array(text).min(1),
      safety: z.array(text).min(1, 'servono note di sicurezza per l’adulto'),
      secret: text,
    }),
    coverPrompt: prompt,
    steps: z.array(stepSchema).min(1),
    finalMessage: text,
    sticker: z.strictObject({ id: slug, label: text, prompt }),
    interactive: z
      .strictObject({
        component: z.enum(interactiveIds),
        afterStep: z.number().int().min(1),
      })
      .optional(),
    diary: z.boolean().optional(),
  })
  .superRefine((ex, ctx) => {
    if (ex.interactive && ex.interactive.afterStep > ex.steps.length) {
      ctx.addIssue({
        code: 'custom',
        path: ['interactive', 'afterStep'],
        message: `afterStep (${ex.interactive.afterStep}) supera il numero di passi (${ex.steps.length})`,
      })
    }
    if (ex.diary && !ex.steps.some((s) => s.day !== undefined)) {
      ctx.addIssue({
        code: 'custom',
        path: ['steps'],
        message: 'un diario deve avere passi con "day"',
      })
    }
  })

export type ContentConfig = z.infer<typeof configSchema>
export type YearData = z.infer<typeof yearSchema>
export type SubjectData = z.infer<typeof subjectSchema>
export type StepData = z.infer<typeof stepSchema>
export type ExerciseData = z.infer<typeof exerciseSchema>
export type Hazard = z.infer<typeof hazardSchema>
