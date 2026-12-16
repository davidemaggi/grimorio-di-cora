// Una pagina del libro: cornice miniata, contenuto scorrevole, sigilli per girare, swipe, nastro.
import type { ReactNode } from 'react'
import { motion } from 'motion/react'
import { useTurnPage } from '../lib/navigation'
import { BookmarkRibbon } from './BookmarkRibbon'
import { CornerOrnament } from './ornaments/Illuminated'
import { Icon } from './ornaments/Icon'
import './BookPage.css'

export interface PageTarget {
  to: string
  label: string
}

interface Props {
  prev?: PageTarget
  next?: PageTarget
  /** Contenuto al centro in basso (es. pulsante di lettura ad alta voce). */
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
      <PageFrame />
      {ribbon && <BookmarkRibbon />}
      <div className="page__content">
        <div className="page__inner">{children}</div>
      </div>
      <nav className="page__nav" aria-label="girare pagina">
        {prev ? (
          <button
            type="button"
            className="page__seal page__seal--prev"
            aria-label={prev.label}
            onClick={() => turn(prev.to, -1)}
          >
            <Icon name="arrowLeft" />
          </button>
        ) : (
          <span className="page__seal-spacer" />
        )}
        <div className="page__nav-center">{center}</div>
        {next ? (
          <button
            type="button"
            className="page__seal page__seal--next"
            aria-label={next.label}
            onClick={() => turn(next.to, 1)}
          >
            <Icon name="arrowRight" />
          </button>
        ) : (
          <span className="page__seal-spacer" />
        )}
      </nav>
    </motion.section>
  )
}

/** Cornice a doppio filetto con quattro angolari a foglia. */
function PageFrame() {
  return (
    <div className="page-frame" aria-hidden="true">
      <CornerOrnament className="page-frame__corner page-frame__corner--tl" />
      <CornerOrnament className="page-frame__corner page-frame__corner--tr" />
      <CornerOrnament className="page-frame__corner page-frame__corner--bl" />
      <CornerOrnament className="page-frame__corner page-frame__corner--br" />
    </div>
  )
}
