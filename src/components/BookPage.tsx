// Una pagina del libro: contenuto scorrevole, frecce grandi per girare, swipe, nastro segnalibro.
import type { ReactNode } from 'react'
import { motion } from 'motion/react'
import { useTurnPage } from '../lib/navigation'
import { BookmarkRibbon } from './BookmarkRibbon'
import './BookPage.css'

export interface PageTarget {
  to: string
  label: string
}

interface Props {
  prev?: PageTarget
  next?: PageTarget
  /** Contenuto al centro della barra in basso (es. pulsante 🔊). */
  center?: ReactNode
  ribbon?: boolean
  className?: string
  children: ReactNode
}

const SWIPE_DISTANCE = 60

export function BookPage({ prev, next, center, ribbon = true, className = '', children }: Props) {
  const turn = useTurnPage()

  return (
    <motion.section
      className={`page ${ribbon ? 'page--ribbon' : ''} ${className}`}
      onPanEnd={(_, info) => {
        const { x, y } = info.offset
        if (Math.abs(x) < SWIPE_DISTANCE || Math.abs(x) < Math.abs(y) * 1.2) return
        if (x < 0 && next) turn(next.to, 1)
        if (x > 0 && prev) turn(prev.to, -1)
      }}
    >
      {ribbon && <BookmarkRibbon />}
      <div className="page__content">{children}</div>
      <nav className="page__nav" aria-label="girare pagina">
        {prev ? (
          <button
            type="button"
            className="page__arrow page__arrow--prev"
            aria-label={prev.label}
            onClick={() => turn(prev.to, -1)}
          >
            <span aria-hidden="true">◀</span>
          </button>
        ) : (
          <span className="page__arrow-spacer" />
        )}
        <div className="page__nav-center">{center}</div>
        {next ? (
          <button
            type="button"
            className="page__arrow page__arrow--next"
            aria-label={next.label}
            onClick={() => turn(next.to, 1)}
          >
            <span aria-hidden="true">▶</span>
          </button>
        ) : (
          <span className="page__arrow-spacer" />
        )}
      </nav>
    </motion.section>
  )
}
