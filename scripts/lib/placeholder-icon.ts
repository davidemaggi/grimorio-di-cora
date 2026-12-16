// Il master dell'icona segnaposto porta questa firma nei metadati PNG,
// così il manifest sa distinguerlo da un'icona vera generata da Codex.
import { existsSync, readFileSync } from 'node:fs'

export const PLACEHOLDER_SIGNATURE = 'grimorio-segnaposto'

export function isPlaceholderIcon(file: string): boolean {
  if (!existsSync(file)) return false
  return readFileSync(file).includes(PLACEHOLDER_SIGNATURE, 0, 'latin1')
}
