// "Questo libro appartiene a: …" — il nome viene da content/config.json e si scrive da solo.
import { motion, useReducedMotion } from 'motion/react'
import { book } from '../content'
import { BookPage } from '../components/BookPage'
import { WaxSeal } from '../components/WaxSeal'
import { ReadAloudButton } from '../components/ReadAloudButton'
import { CornerOrnament, Fleuron } from '../components/ornaments/Illuminated'
import { Piumino } from '../components/ornaments/Piumino'
import './OwnerPage.css'

interface Props {
  /** false quando la pagina è solo intravista sotto la copertina che si apre. */
  write?: boolean
}

export function OwnerPage({ write = true }: Props) {
  const reduceMotion = useReducedMotion()
  const { ownerName } = book.config
  const inkStart = reduceMotion ? 'inset(0 0% 0 0)' : 'inset(0 100% 0 0)'

  return (
    <BookPage
      ribbon={false}
      prev={{ to: '/cover', label: 'chiudi il libro' }}
      next={{ to: '/index', label: 'vai all’indice' }}
      center={<ReadAloudButton text={`questo libro appartiene a: ${ownerName}`} />}
    >
      <div className="owner">
        <CornerOrnament className="owner__corner owner__corner--tl" />
        <CornerOrnament className="owner__corner owner__corner--tr" />
        <CornerOrnament className="owner__corner owner__corner--bl" />
        <CornerOrnament className="owner__corner owner__corner--br" />
        <span className="owner__exlibris">ex libris</span>
        <Piumino pose="perch" className="owner__owl" />
        <p className="owner__label kid-text">questo libro appartiene a:</p>
        <motion.p
          className="owner__name"
          initial={{ clipPath: inkStart }}
          animate={write ? { clipPath: 'inset(0 0% 0 0)' } : { clipPath: inkStart }}
          transition={{ delay: 0.5, duration: 1.6, ease: 'easeInOut' }}
        >
          {ownerName}
        </motion.p>
        <Fleuron className="owner__fleuron" />
        <motion.div
          className="owner__seal"
          initial={{ scale: reduceMotion ? 1 : 0, rotate: -30 }}
          animate={write ? { scale: 1, rotate: -8 } : {}}
          transition={{ delay: 2.1, type: 'spring', stiffness: 260, damping: 14 }}
        >
          <WaxSeal />
        </motion.div>
      </div>
    </BookPage>
  )
}
