// Copertina: libro chiuso rilegato in pelle. Un tocco lo apre e sotto c'è già la pagina del proprietario.
import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { book } from '../content'
import { imagePaths } from '../content/paths'
import { assetUrl } from '../lib/assets'
import { useTurnPage } from '../lib/navigation'
import { playPageTurn } from '../lib/sound'
import { OwnerPage } from './OwnerPage'
import { CornerOrnament } from '../components/ornaments/Illuminated'
import { Piumino } from '../components/ornaments/Piumino'
import { Icon } from '../components/ornaments/Icon'
import '../components/Book.css'
import './CoverPage.css'

export function CoverPage() {
  const [opening, setOpening] = useState(false)
  const reduceMotion = useReducedMotion()
  const turn = useTurnPage()

  const open = () => {
    if (opening) return
    setOpening(true)
    playPageTurn()
  }

  return (
    <main
      className="book cover-scene"
      style={
        {
          '--cover-image': `url(${assetUrl(imagePaths.ui.coverClosed)})`,
          '--cover-open-image': `url(${assetUrl(imagePaths.ui.coverOpen)})`,
        } as React.CSSProperties
      }
    >
      <div className="book__pages">
        <div className="leaf" inert>
          <div className="leaf__front">
            <OwnerPage write={false} />
          </div>
        </div>
        <motion.button
          type="button"
          className="cover"
          aria-label={`${book.config.bookTitle}: tocca per aprire`}
          onClick={open}
          initial={{ rotateY: 0, opacity: 1 }}
          animate={opening ? (reduceMotion ? { opacity: 0 } : { rotateY: -178 }) : { rotateY: 0 }}
          transition={
            reduceMotion ? { duration: 0.3 } : { duration: 1.3, ease: [0.45, 0.05, 0.2, 1] }
          }
          onAnimationComplete={() => {
            if (opening) turn('/owner', 0, true)
          }}
        >
          <div className="cover__front">
            <div className="cover__frame">
              <CornerOrnament className="cover__corner cover__corner--tl" />
              <CornerOrnament className="cover__corner cover__corner--tr" />
              <CornerOrnament className="cover__corner cover__corner--bl" />
              <CornerOrnament className="cover__corner cover__corner--br" />
              <div className="cover__medallion" aria-hidden="true">
                <Piumino pose="perch" />
              </div>
              <h1 className="cover__title">{book.config.bookTitle}</h1>
              <span className="cover__rule" aria-hidden="true" />
              <motion.p
                className="cover__hint kid-text"
                animate={reduceMotion ? {} : { opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              >
                <Icon name="sparkle" /> tocca per aprire
              </motion.p>
            </div>
          </div>
          <div className="cover__inside" aria-hidden="true" />
        </motion.button>
      </div>
    </main>
  )
}
