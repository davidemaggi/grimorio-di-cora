// Sigillo magico della pagina del proprietario: immagine di Codex o, se manca, ceralacca in CSS.
import { MagicImage } from './MagicImage'
import { imagePaths } from '../content/paths'
import './WaxSeal.css'

export function WaxSeal() {
  return (
    <MagicImage
      src={imagePaths.ui.seal}
      alt="sigillo magico"
      ratio="1 / 1"
      className="wax-seal"
      fallback={
        <div className="wax-seal wax-seal--css" role="img" aria-label="sigillo magico">
          <span aria-hidden="true">✦</span>
        </div>
      }
    />
  )
}
