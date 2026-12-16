// Intro magica: luce di candela, polvere dorata e scintille, poi il libro chiuso.
// Si vede una volta per sessione; un tocco la salta.
import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { useTurnPage } from '../lib/navigation'
import { assetUrl } from '../lib/assets'
import { imagePaths } from '../content/paths'
import { Icon } from '../components/ornaments/Icon'
import './IntroPage.css'

const SEEN_KEY = 'grimorio:intro-seen'
const DURATION_MS = 4200

// Polvere dorata: posizioni casuali calcolate una volta sola, fuori dal render.
const particles = Array.from({ length: 36 }, (_, i) => ({
  id: i,
  left: Math.random() * 100,
  size: 3 + Math.random() * 6,
  delay: Math.random() * 2.4,
  duration: 2.6 + Math.random() * 2,
  drift: (Math.random() - 0.5) * 80,
}))

function introSeen(): boolean {
  try {
    return sessionStorage.getItem(SEEN_KEY) === '1'
  } catch {
    return false
  }
}

function markSeen() {
  try {
    sessionStorage.setItem(SEEN_KEY, '1')
  } catch {
    // Senza sessionStorage l'intro si rivede: nessun problema.
  }
}

export function IntroPage() {
  const turn = useTurnPage()
  const reduceMotion = useReducedMotion()
  const [skip] = useState(introSeen)

  useEffect(() => {
    if (skip) {
      turn('/cover', 0, true)
      return
    }
    markSeen()
    const t = setTimeout(() => turn('/cover', 0, true), reduceMotion ? 1500 : DURATION_MS)
    return () => clearTimeout(t)
  }, [skip, turn, reduceMotion])

  if (skip) return null

  return (
    <motion.div
      className="intro"
      style={{ '--intro-image': `url(${assetUrl(imagePaths.ui.intro)})` } as React.CSSProperties}
      role="button"
      tabIndex={0}
      onClick={() => turn('/cover', 0, true)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') turn('/cover', 0, true)
      }}
      aria-label="intro magica: tocca per continuare"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <div className="intro__image" aria-hidden="true" />
      <div className="intro__candle" aria-hidden="true" />
      {!reduceMotion &&
        particles.map((p) => (
          <motion.span
            key={p.id}
            className="intro__dust"
            style={{ left: `${p.left}%`, width: p.size, height: p.size }}
            initial={{ y: '20vh', opacity: 0 }}
            animate={{ y: '-90vh', x: p.drift, opacity: [0, 1, 1, 0] }}
            transition={{ delay: p.delay, duration: p.duration, ease: 'easeOut' }}
          />
        ))}
      <motion.div
        className="intro__sparkle"
        initial={{ scale: 0.4, opacity: 0, rotate: -20 }}
        animate={{ scale: [0.4, 1.15, 1], opacity: [0, 1, 1], rotate: 0 }}
        transition={{ delay: 1.2, duration: 1.4 }}
        aria-hidden="true"
      >
        <Icon name="sparkle" />
      </motion.div>
      <motion.div
        className="intro__flash"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0, 0.9, 0] }}
        transition={{ duration: DURATION_MS / 1000, times: [0, 0.75, 0.9, 1] }}
        aria-hidden="true"
      />
    </motion.div>
  )
}
