// Mini-gioco del calderone: tra sei oggetti, Cora tocca i tre ingredienti giusti della pozione.
// Quelli sbagliati rimbalzano via con una vibrazione gentile; dopo i tre giusti la pozione è pronta.
import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import type { InteractiveProps } from './registry'
import { Icon } from '../components/ornaments/Icon'
import './CauldronGame.css'

type ItemId = 'bicarbonato' | 'aceto' | 'colorante' | 'calzino' | 'piuma' | 'sasso'

interface Item {
  id: ItemId
  label: string
  good: boolean
}

// Ordine misto, così i giusti non sono tutti in fila.
const ITEMS: Item[] = [
  { id: 'calzino', label: 'calzino', good: false },
  { id: 'bicarbonato', label: 'bicarbonato', good: true },
  { id: 'piuma', label: 'piuma', good: false },
  { id: 'aceto', label: 'aceto', good: true },
  { id: 'sasso', label: 'sasso', good: false },
  { id: 'colorante', label: 'colorante', good: true },
]

const GOOD_COUNT = ITEMS.filter((i) => i.good).length

function buzz() {
  try {
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) navigator.vibrate(60)
  } catch {
    // Alcuni browser non permettono la vibrazione: pazienza.
  }
}

export default function CauldronGame({ onComplete }: InteractiveProps) {
  const reduceMotion = useReducedMotion()
  const [added, setAdded] = useState<ItemId[]>([])
  const [bounce, setBounce] = useState<{ id: ItemId; n: number } | null>(null)
  const done = added.length === GOOD_COUNT

  useEffect(() => {
    if (!done) return
    const t = setTimeout(onComplete, reduceMotion ? 900 : 1800)
    return () => clearTimeout(t)
  }, [done, onComplete, reduceMotion])

  const tap = (item: Item) => {
    if (done || added.includes(item.id)) return
    if (item.good) {
      setAdded((a) => [...a, item.id])
    } else {
      buzz()
      setBounce((b) => ({ id: item.id, n: (b?.n ?? 0) + 1 }))
    }
  }

  return (
    <div className="cauldron-game">
      <p className="kid-text cauldron-game__task">
        tocca i <strong>3</strong> ingredienti giusti!
      </p>

      <div className="cauldron-game__pot" aria-live="polite">
        <Cauldron level={added.length} done={done} reduceMotion={!!reduceMotion} />
        <p className="kid-text cauldron-game__count">
          {done ? 'la pozione è pronta!' : `${added.length} su ${GOOD_COUNT}`}
        </p>
      </div>

      <ul className="cauldron-game__items">
        {ITEMS.map((item) => {
          const isIn = added.includes(item.id)
          const isBouncing = bounce?.id === item.id
          return (
            <li key={item.id}>
              <motion.button
                key={isBouncing ? `${item.id}-${bounce.n}` : item.id}
                type="button"
                className={`ingredient ${isIn ? 'ingredient--in' : ''}`}
                onClick={() => tap(item)}
                disabled={isIn}
                aria-label={isIn ? `${item.label}: nel calderone` : item.label}
                animate={
                  isBouncing && !reduceMotion
                    ? { x: [0, -14, 12, -8, 6, 0], rotate: [0, -6, 5, -3, 0] }
                    : isIn && !reduceMotion
                      ? { scale: [1, 1.12, 0.94], opacity: 0.75 }
                      : { opacity: isIn ? 0.75 : 1 }
                }
                transition={{ duration: 0.5 }}
              >
                <span className="ingredient__art">
                  <IngredientArt id={item.id} />
                </span>
                <span className="ingredient__label kid-text">{item.label}</span>
                {isIn && <Icon name="check" className="ingredient__check" />}
              </motion.button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

const POTION_COLORS = ['#3a4a3a', '#4f6b3a', '#7a4a8a', '#a8407a']

function Cauldron({
  level,
  done,
  reduceMotion,
}: {
  level: number
  done: boolean
  reduceMotion: boolean
}) {
  const liquid = POTION_COLORS[Math.min(level, POTION_COLORS.length - 1)]!
  return (
    <svg className="cauldron" viewBox="0 0 200 170" aria-hidden="true" focusable="false">
      {/* Schiuma che trabocca quando la pozione è pronta */}
      {done && (
        <motion.g
          initial={{ scaleY: 0.2, opacity: 0 }}
          animate={{ scaleY: 1, opacity: 1 }}
          transition={{ duration: reduceMotion ? 0 : 0.8, ease: 'easeOut' }}
          style={{ transformOrigin: '100px 62px' }}
        >
          <path
            d="M44 62 C40 30 70 18 82 34 C88 12 120 12 124 32 C136 18 164 28 156 62 Z"
            fill={liquid}
            stroke="#2b1a10"
            strokeWidth="2.5"
          />
          <circle cx="78" cy="38" r="5" fill="#fffaf0" opacity="0.7" />
          <circle cx="126" cy="44" r="4" fill="#fffaf0" opacity="0.6" />
        </motion.g>
      )}
      {/* Bolle */}
      {!reduceMotion &&
        level > 0 &&
        [0, 1, 2].map((i) => (
          <motion.circle
            key={i}
            cx={78 + i * 22}
            cy={60}
            r={4 + i}
            fill={liquid}
            stroke="#2b1a10"
            strokeWidth="1.5"
            animate={{ cy: [62, 30 - i * 6], opacity: [1, 0] }}
            transition={{ duration: 1.4, repeat: Infinity, delay: i * 0.45, ease: 'easeOut' }}
          />
        ))}
      {/* Pentolone */}
      <path
        d="M30 66 H170 C176 118 150 150 100 150 C50 150 24 118 30 66 Z"
        fill="#2a2420"
        stroke="#14100c"
        strokeWidth="3"
      />
      <path
        d="M44 84 C46 120 66 138 96 142"
        fill="none"
        stroke="#5a4e44"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <ellipse cx="100" cy="66" rx="72" ry="13" fill="#3b332c" stroke="#14100c" strokeWidth="3" />
      <motion.ellipse
        cx="100"
        cy="67"
        rx="62"
        ry="8"
        animate={{ fill: liquid }}
        transition={{ duration: 0.6 }}
      />
      {/* Zampe */}
      <path
        d="M56 144 L48 162 M144 144 L152 162 M100 150 V164"
        stroke="#14100c"
        strokeWidth="6"
        strokeLinecap="round"
      />
    </svg>
  )
}

function IngredientArt({ id }: { id: ItemId }) {
  const ink = {
    stroke: '#2b1a10',
    strokeWidth: 2.5,
    strokeLinejoin: 'round' as const,
    strokeLinecap: 'round' as const,
  }
  switch (id) {
    case 'bicarbonato':
      return (
        <svg viewBox="0 0 64 64" aria-hidden="true">
          <path d="M16 18 L32 10 L48 18 V54 H16 Z" fill="#f8eed3" {...ink} />
          <path d="M16 18 H48" fill="none" {...ink} />
          <rect x="21" y="28" width="22" height="14" rx="2" fill="#1f3a5f" {...ink} />
          <path d="M26 35 H38" stroke="#f8eed3" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      )
    case 'aceto':
      return (
        <svg viewBox="0 0 64 64" aria-hidden="true">
          <path
            d="M27 6 H37 V18 C46 22 48 28 48 34 V56 H16 V34 C16 28 18 22 27 18 Z"
            fill="#e9d9a8"
            {...ink}
          />
          <path d="M17 38 H47 V56 H17 Z" fill="#c9952c" opacity="0.55" />
          <rect x="22" y="38" width="20" height="10" rx="2" fill="#f8eed3" {...ink} />
          <path d="M27 6 H37" {...ink} />
        </svg>
      )
    case 'colorante':
      return (
        <svg viewBox="0 0 64 64" aria-hidden="true">
          <path
            d="M32 6 C24 20 14 30 14 40 A18 18 0 0 0 50 40 C50 30 40 20 32 6 Z"
            fill="#a8407a"
            {...ink}
          />
          <path
            d="M24 40 A8 8 0 0 0 32 48"
            fill="none"
            stroke="#fffaf0"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.7"
          />
        </svg>
      )
    case 'calzino':
      return (
        <svg viewBox="0 0 64 64" aria-hidden="true">
          <path
            d="M22 6 H40 V34 L50 42 C56 48 50 58 42 56 L20 48 C14 46 22 40 22 34 Z"
            fill="#2f4a2c"
            {...ink}
          />
          <path d="M22 14 H40 M22 22 H40" stroke="#e9bf55" strokeWidth="3" />
        </svg>
      )
    case 'piuma':
      return (
        <svg viewBox="0 0 64 64" aria-hidden="true">
          <path d="M14 56 C22 40 36 18 54 8 C54 26 40 44 22 50 Z" fill="#f8eed3" {...ink} />
          <path d="M12 58 L44 22" fill="none" {...ink} />
        </svg>
      )
    case 'sasso':
      return (
        <svg viewBox="0 0 64 64" aria-hidden="true">
          <path
            d="M10 44 C8 30 20 20 32 20 C46 20 56 30 54 42 C52 52 40 54 30 54 C18 54 11 52 10 44 Z"
            fill="#8a8478"
            {...ink}
          />
          <path
            d="M22 32 C26 28 30 28 34 30"
            fill="none"
            stroke="#fffaf0"
            strokeWidth="2.5"
            strokeLinecap="round"
            opacity="0.5"
          />
        </svg>
      )
  }
}
