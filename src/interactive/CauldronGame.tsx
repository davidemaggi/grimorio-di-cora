// Mini-gioco del calderone (implementato nella fase 3).
import type { InteractiveProps } from './registry'

export default function CauldronGame({ onComplete }: InteractiveProps) {
  return (
    <button className="big-button" onClick={onComplete}>
      fatto
    </button>
  )
}
