// Genera IMAGES.md e images.manifest.json con tutte le immagini da far creare a Codex.
// Uso: npm run images:manifest
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { loadAndCheckBook } from './lib/content'
import { buildImageManifest, renderImagesMarkdown } from './lib/manifest'
import { imagePaths } from '../src/content/paths'
import { isPlaceholderIcon } from './lib/placeholder-icon'

const root = resolve(import.meta.dirname, '..')

const book = loadAndCheckBook()
const exists = (p: string) =>
  p === imagePaths.iconMaster
    ? existsSync(resolve(root, p))
    : existsSync(resolve(root, 'public', p))

const entries = buildImageManifest(book, exists)
const styleGuide = readFileSync(resolve(root, 'scripts/images-style-guide.md'), 'utf8')
const placeholderIcon = isPlaceholderIcon(resolve(root, imagePaths.iconMaster))

writeFileSync(
  resolve(root, 'images.manifest.json'),
  JSON.stringify({ placeholderIcon, images: entries }, null, 2) + '\n',
)
writeFileSync(
  resolve(root, 'IMAGES.md'),
  renderImagesMarkdown(entries, styleGuide, { placeholderIcon }),
)

const missing = entries.filter((e) => !e.present).length
console.log(
  `Manifest aggiornato: ${entries.length} immagini, ${missing} mancanti` +
    (placeholderIcon ? ' (più l’icona, che è ancora un segnaposto).' : '.'),
)
console.log('Scritti IMAGES.md e images.manifest.json.')
