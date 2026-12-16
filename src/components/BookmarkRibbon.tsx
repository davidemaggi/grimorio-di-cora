// Nastro segnalibro: torna all'indice da qualunque pagina. Grande e sempre visibile.
import { useTurnPage } from '../lib/navigation'
import { Icon } from './ornaments/Icon'
import './BookmarkRibbon.css'

export function BookmarkRibbon() {
  const turn = useTurnPage()
  return (
    <button
      type="button"
      className="ribbon"
      aria-label="torna all'indice"
      onClick={() => turn('/index', -1)}
    >
      <Icon name="book" className="ribbon__icon" />
    </button>
  )
}
