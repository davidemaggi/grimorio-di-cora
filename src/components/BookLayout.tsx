// Il libro aperto: contiene tutte le pagine interne e anima la girata tra una pagina e l'altra.
import { useEffect, useRef } from 'react'
import { useLocation, useOutlet } from 'react-router-dom'
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useTransform,
  useMotionValue,
} from 'motion/react'
import type { TargetAndTransition, Variants } from 'motion/react'
import { useTurnDirection, type TurnDirection } from '../lib/navigation'
import { playPageTurn } from '../lib/sound'
import './Book.css'

const TURN = { duration: 0.75, ease: [0.32, 0.08, 0.24, 1] as const }
const FADE = { duration: 0.25 }

const turnVariants: Variants = {
  enter: (dir: TurnDirection): TargetAndTransition =>
    dir === -1
      ? { rotateY: -180, zIndex: 3, '--dim': 0 }
      : { rotateY: 0, zIndex: 1, '--dim': dir === 0 ? 0 : 0.5 },
  center: { rotateY: 0, zIndex: 2, '--dim': 0, transition: { ...TURN, zIndex: { duration: 0 } } },
  exit: (dir: TurnDirection): TargetAndTransition =>
    dir === -1
      ? { rotateY: 0, zIndex: 1, '--dim': 0.5, pointerEvents: 'none', transition: TURN }
      : dir === 0
        ? { opacity: 0, pointerEvents: 'none', transition: { duration: 0 } }
        : {
            rotateY: -180,
            zIndex: 3,
            '--dim': 0,
            pointerEvents: 'none',
            transition: { ...TURN, zIndex: { duration: 0 } },
          },
}

const fadeVariants: Variants = {
  enter: { opacity: 0 },
  center: { opacity: 1, transition: FADE },
  exit: { opacity: 0, pointerEvents: 'none', transition: FADE },
}

export function BookLayout() {
  const location = useLocation()
  const outlet = useOutlet()
  const dir = useTurnDirection()
  const reduceMotion = useReducedMotion()
  const first = useRef(true)

  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    if (dir !== 0) playPageTurn()
  }, [location.key, dir])

  return (
    <div className="book">
      <div className="book__pages">
        <AnimatePresence initial={false} custom={dir}>
          <Leaf
            key={location.pathname}
            dir={dir}
            variants={reduceMotion ? fadeVariants : turnVariants}
          >
            {outlet}
          </Leaf>
        </AnimatePresence>
      </div>
    </div>
  )
}

interface LeafProps {
  dir: TurnDirection
  variants: Variants
  children: React.ReactNode
}

/** Un foglio: fronte con la pagina, retro di carta, ombra che cresce mentre gira. */
function Leaf({ dir, variants, children }: LeafProps) {
  const rotateY = useMotionValue(0)
  // L'ombra sul fronte cresce mentre il foglio si alza; il retro schiarisce quando si appoggia.
  const frontShade = useTransform(rotateY, [0, -90], [0, 0.55])
  const backShade = useTransform(rotateY, [-90, -180], [0.55, 0.1])
  return (
    <motion.div
      className="leaf"
      custom={dir}
      variants={variants}
      initial="enter"
      animate="center"
      exit="exit"
      style={{ rotateY }}
    >
      <div className="leaf__front">
        {children}
        <motion.div className="leaf__shade" style={{ opacity: frontShade }} aria-hidden="true" />
        <div className="leaf__dim" aria-hidden="true" />
      </div>
      <div className="leaf__back" aria-hidden="true">
        <motion.div className="leaf__shade leaf__shade--back" style={{ opacity: backShade }} />
      </div>
    </motion.div>
  )
}
