// Percorso completo di Cora: intro → copertina → proprietario → indice → vulcano →
// mini-gioco del calderone → MAGIA RIUSCITA → adesivo nella pagina degli adesivi.
import { expect, test, type Page } from '@playwright/test'

const MIN_TOUCH = 56

/** Aspetta che la girata di pagina sia finita: un solo foglio, fermo e dritto. */
async function settle(page: Page) {
  await page.waitForFunction(() => {
    const leaves = document.querySelectorAll('.leaf')
    if (leaves.length !== 1) return false
    const t = getComputedStyle(leaves[0]!).transform
    return t === 'none' || t === 'matrix(1, 0, 0, 1, 0, 0)'
  })
}

/** Tocca un bottone che gira pagina e aspetta che la nuova pagina sia ferma. */
async function turnWith(page: Page, button: ReturnType<Page['getByRole']>) {
  await settle(page)
  const oldLeaf = await page.locator('.leaf').elementHandle()
  await button.click()
  // Il foglio vecchio deve sparire davvero, non basta che cambi l'URL.
  await page.waitForFunction((el) => !el?.isConnected, oldLeaf)
  await settle(page)
}

/** Che pagina dell'esercizio è visibile, aspettando che il contenuto (anche quello pigro) ci sia. */
async function exercisePageKind(page: Page): Promise<'game' | 'step' | 'done'> {
  const content = page.locator('.cauldron-game, .ex-step__sentence, .ex-done').first()
  await expect(content).toBeVisible()
  const cls = (await content.getAttribute('class')) ?? ''
  if (cls.includes('cauldron-game')) return 'game'
  return cls.includes('ex-done') ? 'done' : 'step'
}

async function nextPage(page: Page) {
  await turnWith(page, page.getByRole('button', { name: 'pagina successiva' }))
}

/** Ogni bottone visibile deve essere grande almeno 56×56 px. */
async function expectBigTouchTargets(page: Page) {
  await settle(page)
  const small = await page.locator('button:visible, a:visible').evaluateAll(
    (els, min) =>
      els
        .map((el) => {
          const r = el.getBoundingClientRect()
          return {
            name: el.getAttribute('aria-label') ?? el.textContent?.trim(),
            w: r.width,
            h: r.height,
          }
        })
        .filter((b) => b.w > 0 && (b.w < min - 0.5 || b.h < min - 0.5)),
    MIN_TOUCH,
  )
  expect(small, 'bottoni troppo piccoli per un dito').toEqual([])
}

async function expectNoHorizontalScroll(page: Page) {
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)
  expect(overflow).toBeLessThanOrEqual(1)
}

async function fullJourney(page: Page) {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))

  // Intro: si salta con un tocco.
  await page.goto('./')
  await page.getByRole('button', { name: /intro magica/i }).click()

  // Copertina: si apre col tocco.
  await page.getByRole('button', { name: /tocca per aprire/i }).click()

  // Pagina del proprietario: il nome viene dalla configurazione.
  await expect(page.getByText('cora', { exact: false }).first()).toBeVisible()
  await expectBigTouchTargets(page)
  await turnWith(page, page.getByRole('button', { name: 'vai all’indice' }))

  // Indice → Pozioni.
  await expect(page.getByRole('button', { name: /^pozioni:/i })).toBeVisible()
  await expectBigTouchTargets(page)
  await expectNoHorizontalScroll(page)
  await turnWith(page, page.getByRole('button', { name: /^pozioni:/i }))

  // Materia → Vulcano.
  await turnWith(page, page.getByRole('button', { name: /vulcano nel calderone/i }))
  await expect(page.getByText(/da sola|con un adulto/i).first()).toBeVisible()
  await expectBigTouchTargets(page)
  await turnWith(page, page.getByRole('button', { name: /iniziamo/i }))

  // Un passo per pagina fino al calderone.
  const game = page.locator('.cauldron-game')
  for (let i = 0; i < 6 && (await exercisePageKind(page)) !== 'game'; i++) await nextPage(page)
  await expect(game).toBeVisible()
  await expectBigTouchTargets(page)

  // Ingrediente sbagliato: rimbalza via, il conto non cambia.
  await page.getByRole('button', { name: 'sasso', exact: true }).click()
  await expect(page.getByText(/0 su 3/i)).toBeVisible()
  for (const name of ['bicarbonato', 'aceto', 'colorante']) {
    await page.getByRole('button', { name, exact: true }).click()
  }
  await expect(page.getByText(/la pozione è pronta/i)).toBeVisible()

  // Il gioco gira pagina da solo; poi si va avanti fino alla fine.
  await expect(game).toBeHidden({ timeout: 5000 })
  const done = page.getByText(/magia riuscita/i)
  for (let i = 0; i < 8 && (await exercisePageKind(page)) !== 'done'; i++) await nextPage(page)
  await expect(done).toBeVisible()
  await expectBigTouchTargets(page)

  // L'adesivo guadagnato compare nella pagina degli adesivi.
  await turnWith(page, page.getByRole('button', { name: /adesivi/i }).first())
  await expect(page.getByRole('img', { name: 'calderone schiumoso' })).toBeVisible()
  await expectNoHorizontalScroll(page)

  expect(errors, 'errori JavaScript nella pagina').toEqual([])
}

test('il percorso completo funziona', async ({ page }) => {
  await fullJourney(page)
})

test.describe('con movimento ridotto', () => {
  test.use({ reducedMotion: 'reduce' })
  test('il percorso completo funziona anche senza animazioni', async ({ page }) => {
    await fullJourney(page)
  })
})

test('l’adesivo resta dopo aver ricaricato la pagina', async ({ page }) => {
  await fullJourney(page)
  await page.reload()
  await expect(page.getByRole('img', { name: 'calderone schiumoso' })).toBeVisible()
})

test('niente indicizzazione', async ({ page, request }) => {
  await page.goto('./')
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/)
  const robots = await request.get('robots.txt')
  expect(await robots.text()).toMatch(/Disallow: \//)
})
