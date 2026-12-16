// Elenco di tutte le immagini che l'app mostra, con dimensioni e prompt per Codex.
// Funzione pura: chi la chiama decide come verificare se un file esiste (test e script).
import type { Book } from '../../src/content/assemble'
import { imagePaths } from '../../src/content/paths'

export type ImageKind = 'step' | 'cover' | 'header' | 'sticker' | 'ui' | 'icon'

export interface ManifestEntry {
  /** Percorso relativo a public/ (o alla radice del progetto per l'icona). */
  path: string
  kind: ImageKind
  width: number
  height: number
  aspect: string
  transparent: boolean
  prompt: string
  /** Contesto utile a chi genera: esercizio, passo, presenza dell'adulto. */
  context: string
  present: boolean
}

interface Size {
  width: number
  height: number
  aspect: string
  transparent?: boolean
}

export const SIZES = {
  step: { width: 1200, height: 900, aspect: '4:3' },
  cover: { width: 1200, height: 750, aspect: '16:10' },
  header: { width: 1600, height: 700, aspect: '16:7' },
  sticker: { width: 512, height: 512, aspect: '1:1', transparent: true },
} satisfies Record<string, Size>

/** Immagini dell'interfaccia: non dipendono dai contenuti. */
export const UI_IMAGES: { path: string; size: Size; prompt: string; context: string }[] = [
  {
    path: imagePaths.ui.intro,
    size: { width: 1080, height: 1920, aspect: '9:16' },
    prompt:
      'Una scrivania di legno scuro di notte, vista dall’alto. Al centro un grosso libro chiuso rilegato in tela rosso scuro con angoli dorati. Una luce calda e dorata arriva da fuori inquadratura, nessuna fiamma visibile. Polvere d’oro che fluttua nell’aria. Molto spazio scuro attorno al libro.',
    context: 'Sfondo dell’intro animata: l’app ci mette sopra luce e scintille.',
  },
  {
    path: imagePaths.ui.coverClosed,
    size: { width: 1080, height: 1620, aspect: '2:3' },
    prompt:
      'Texture piena di tela da legatoria rosso scuro (#4a1414), leggermente consumata sui bordi, trama del tessuto visibile, luce morbida dall’alto a sinistra. Nessuna scritta, nessuna cornice, nessun disegno: solo il materiale.',
    context:
      'Copertina chiusa. Cornice, gufetto e titolo in oro li disegna l’app sopra questa texture.',
  },
  {
    path: imagePaths.ui.coverOpen,
    size: { width: 1620, height: 1080, aspect: '3:2' },
    prompt:
      'Carta marmorizzata da risguardo di libro antico, motivi a pettine in blu lapislazzuli e blu notte con venature d’oro. Nessuna scritta.',
    context: 'Interno della copertina, visibile mentre il libro si apre.',
  },
  {
    path: imagePaths.ui.seal,
    size: { width: 512, height: 512, aspect: '1:1', transparent: true },
    prompt:
      'Sigillo di ceralacca rosso vermiglio visto dall’alto, bordo irregolare, al centro impressa in rilievo la sagoma del gufetto Piumino con il cappellino a punta. Sfondo trasparente.',
    context: 'Sigillo della pagina “questo libro appartiene a”.',
  },
  {
    path: imagePaths.ui.parchment,
    size: { width: 1024, height: 1024, aspect: '1:1' },
    prompt:
      'Texture di vello chiaro (#f1e2bd), ripetibile senza giunture su tutti i lati, fibre sottili e macchie leggerissime. Molto chiara e uniforme, senza bordi scuri né vignettatura.',
    context: 'Carta di tutte le pagine, ripetuta a mosaico: deve essere seamless.',
  },
  {
    path: imagePaths.ui.piumino,
    size: { width: 548, height: 624, aspect: '7:8', transparent: true },
    prompt:
      'Il gufetto Piumino di fronte, a figura intera, come nel foglio di riferimento assets/reference/piumino.png: tondo e soffice, piume marroni, pancia e faccia color crema, grandi occhi ambra, cappellino a punta blu notte con bordo e stellina d’oro. Sguardo dolce verso chi guarda. Nessuna ombra a terra, sfondo trasparente.',
    context:
      'Mascotte nelle prime pagine (copertina, “questo libro appartiene a”, indice, “magia riuscita”). La versione attuale è ritagliata dal foglio di riferimento.',
  },
]

const sizeFields = (s: Size) => ({
  width: s.width,
  height: s.height,
  aspect: s.aspect,
  transparent: s.transparent ?? false,
})

export function buildImageManifest(book: Book, exists: (path: string) => boolean): ManifestEntry[] {
  const entries: Omit<ManifestEntry, 'present'>[] = []

  for (const ui of UI_IMAGES) {
    entries.push({
      path: ui.path,
      kind: 'ui',
      prompt: ui.prompt,
      context: ui.context,
      ...sizeFields(ui.size),
    })
  }

  for (const year of book.years.filter((y) => y.status === 'open')) {
    for (const subject of year.subjects) {
      entries.push({
        path: subject.headerImage,
        kind: 'header',
        prompt: subject.headerPrompt,
        context: `Intestazione della materia “${subject.title}” (${year.title}).`,
        ...sizeFields(SIZES.header),
      })
      for (const ex of subject.exercises) {
        const adult = ex.withAdult
          ? 'con un adulto: si vedono anche le mani dell’adulto'
          : 'da sola'
        entries.push({
          path: ex.coverImage,
          kind: 'cover',
          prompt: ex.coverPrompt,
          context: `Copertina di “${ex.title}” (${subject.title}), ${adult}. Usata anche come miniatura quadrata: soggetto al centro.`,
          ...sizeFields(SIZES.cover),
        })
        for (const step of ex.steps) {
          entries.push({
            path: step.image,
            kind: 'step',
            prompt: step.imagePrompt,
            context: `“${ex.title}”, passo ${step.number} di ${ex.steps.length}, ${adult}. Testo del passo: “${step.text}”`,
            ...sizeFields(SIZES.step),
          })
        }
        entries.push({
          path: ex.stickerImage,
          kind: 'sticker',
          prompt: ex.sticker.prompt,
          context: `Adesivo “${ex.sticker.label}”, vinto finendo “${ex.title}”. Sfondo trasparente, bordo bianco da adesivo.`,
          ...sizeFields(SIZES.sticker),
        })
      }
    }
  }

  entries.push({
    path: imagePaths.iconMaster,
    kind: 'icon',
    width: 1024,
    height: 1024,
    aspect: '1:1',
    transparent: false,
    prompt:
      'Icona di app: il gufetto Piumino con il cappellino a punta blu e la stellina d’oro, a mezzo busto, impresso in oro su tela rosso scuro (#4a1414). Forme semplici e grandi, leggibili a 48 pixel. Soggetto dentro il cerchio centrale (80% del lato), nessuna scritta.',
    context:
      'Master delle icone PWA (va in assets/, non in public/). Le icone vengono generate in build. Ora c’è un segnaposto.',
  })

  return entries.map((e) => ({ ...e, present: exists(e.path) }))
}

const KIND_TITLES: Record<ImageKind, string> = {
  ui: 'Interfaccia',
  header: 'Intestazioni delle materie',
  cover: 'Copertine degli esercizi',
  step: 'Passi degli esercizi',
  sticker: 'Adesivi',
  icon: 'Icona dell’app',
}

/** IMAGES.md: guida di stile in testa, poi una scheda per ogni immagine. */
export function renderImagesMarkdown(
  entries: ManifestEntry[],
  styleGuide: string,
  options: { placeholderIcon: boolean },
): string {
  const missing = entries.filter(
    (e) => !e.present || (e.kind === 'icon' && options.placeholderIcon),
  ).length
  const lines: string[] = [
    '# Immagini del Grimorio',
    '',
    '> File generato da `npm run images:manifest`: non modificarlo a mano.',
    '> Lo stesso elenco, in formato macchina, è in `images.manifest.json`.',
    '',
    `Totale: **${entries.length}** immagini, di cui **${missing}** da fare.`,
    'Ogni immagine mancante è sostituita nell’app da una tavola incisa con la descrizione: niente si rompe.',
    '',
    styleGuide.trim(),
    '',
    '## Come aggiungere un’immagine',
    '',
    '1. Genera l’immagine seguendo la guida di stile e il prompt della sua scheda.',
    '2. Esportala in WebP alle dimensioni indicate.',
    '3. Salvala nel percorso indicato dentro `public/` (l’icona va invece in `assets/`).',
    '4. Esegui `npm run images:manifest` per aggiornare lo stato in questo file.',
    '',
  ]
  for (const kind of Object.keys(KIND_TITLES) as ImageKind[]) {
    const group = entries.filter((e) => e.kind === kind)
    if (group.length === 0) continue
    lines.push(`## ${KIND_TITLES[kind]} (${group.length})`, '')
    for (const e of group) {
      const base = e.kind === 'icon' ? e.path : `public/${e.path}`
      let state = e.present ? '✅ presente' : '⬜ mancante'
      if (e.kind === 'icon' && options.placeholderIcon) state = '🟨 segnaposto'
      lines.push(
        `### \`${base}\``,
        '',
        `- **Stato:** ${state}`,
        `- **Dimensioni:** ${e.width}×${e.height} (${e.aspect})${e.transparent ? ', sfondo trasparente' : ''}`,
        `- **Contesto:** ${e.context}`,
        '',
        '```text',
        e.prompt,
        '```',
        '',
      )
    }
  }
  return lines.join('\n')
}
