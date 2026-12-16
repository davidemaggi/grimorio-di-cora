import { describe, expect, it } from 'vitest'
import { loadAndCheckBook } from '../scripts/lib/content'
import { buildImageManifest, renderImagesMarkdown, SIZES, UI_IMAGES } from '../scripts/lib/manifest'
import { allExercises } from '../src/content/assemble'
import { imagePaths } from '../src/content/paths'

const book = loadAndCheckBook()
const exercises = allExercises(book)
const none = () => false

describe('manifest delle immagini', () => {
  const entries = buildImageManifest(book, none)

  it('contiene ogni immagine mostrata dall’app, una sola volta', () => {
    const steps = exercises.reduce((n, ex) => n + ex.steps.length, 0)
    const subjects = book.years.filter((y) => y.status === 'open').flatMap((y) => y.subjects).length
    const expected = UI_IMAGES.length + subjects + exercises.length * 2 + steps + 1
    expect(entries).toHaveLength(expected)
    expect(new Set(entries.map((e) => e.path)).size).toBe(entries.length)
  })

  it('usa gli stessi percorsi dell’app', () => {
    const paths = new Set(entries.map((e) => e.path))
    for (const ex of exercises) {
      expect(paths).toContain(ex.coverImage)
      expect(paths).toContain(ex.stickerImage)
      for (const step of ex.steps) expect(paths).toContain(step.image)
    }
    expect(paths).toContain(imagePaths.ui.parchment)
    expect(paths).toContain(imagePaths.iconMaster)
  })

  it('dà a ogni tipo le dimensioni e le proporzioni giuste', () => {
    const step = entries.find((e) => e.kind === 'step')!
    expect([step.width, step.height, step.aspect]).toEqual([1200, 900, '4:3'])
    const sticker = entries.find((e) => e.kind === 'sticker')!
    expect(sticker.transparent).toBe(true)
    expect(sticker.width).toBe(SIZES.sticker.width)
    for (const e of entries) expect(e.prompt.length).toBeGreaterThanOrEqual(20)
  })

  it('segnala l’adulto nel contesto degli esercizi con un adulto', () => {
    const withAdult = exercises.find((ex) => ex.withAdult)!
    const cover = entries.find((e) => e.path === withAdult.coverImage)!
    expect(cover.context).toContain('mani dell’adulto')
  })

  it('usa la funzione exists per lo stato', () => {
    const present = buildImageManifest(book, (p) => p === imagePaths.ui.seal)
    expect(present.filter((e) => e.present).map((e) => e.path)).toEqual([imagePaths.ui.seal])
  })

  it('scrive IMAGES.md con la guida di stile in testa e una scheda per immagine', () => {
    const md = renderImagesMarkdown(entries, '## Guida di stile\n\nprova', {
      placeholderIcon: true,
    })
    expect(md.indexOf('## Guida di stile')).toBeLessThan(md.indexOf('### `'))
    expect(md.match(/^### `/gm)).toHaveLength(entries.length)
    expect(md).toContain('🟨 segnaposto')
    expect(md).toContain(`di cui **${entries.length}** da fare`)
  })
})
