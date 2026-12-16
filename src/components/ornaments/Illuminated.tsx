// Titolo miniato: la prima lettera diventa un capolettera in foglia d'oro su un riquadro colorato,
// con un viticcio che esce dall'angolo. Il resto della parola resta attaccato per non spezzarne
// la lettura; gli screen reader leggono la parola intera.
import type { CSSProperties } from 'react'
import './Illuminated.css'

interface Props {
  text: string
  as?: 'h1' | 'h2'
  /** Colore del riquadro del capolettera (di default lapislazzuli). */
  field?: string
  size?: 'page' | 'hero'
  className?: string
}

export function IlluminatedTitle({
  text,
  as: Tag = 'h1',
  field,
  size = 'page',
  className = '',
}: Props) {
  const first = text.charAt(0)
  const rest = text.slice(1)
  // La parola più lunga decide quanto può essere grande il titolo senza uscire dalla pagina.
  const longest = Math.max(...text.split(/\s+/).map((w) => w.length))
  return (
    <Tag
      className={`illum illum--${size} ${className}`}
      aria-label={text}
      style={
        {
          '--longest': longest,
          ...(field ? { '--illum-field': field } : {}),
        } as CSSProperties
      }
    >
      <span className="illum__initial" aria-hidden="true">
        <Vine />
        <span className="illum__letter">{first}</span>
      </span>
      <span className="illum__rest" aria-hidden="true">
        {rest}
      </span>
    </Tag>
  )
}

/** Viticcio verde con foglie e bacche rosse che si arrampica fuori dal capolettera. */
function Vine() {
  return (
    <svg className="illum__vine" viewBox="0 0 60 60" aria-hidden="true" focusable="false">
      <g fill="none" stroke="#2f4a2c" strokeWidth="2.6" strokeLinecap="round">
        <path d="M6 54 C6 36 14 28 26 26 C36 24 40 16 36 8" />
        <path d="M26 26 C30 34 40 36 46 30" />
      </g>
      <path d="M36 8 C30 4 26 10 30 14 C34 14 38 12 36 8 Z" fill="#2f4a2c" />
      <path d="M46 30 C52 26 56 32 52 36 C48 38 44 34 46 30 Z" fill="#2f4a2c" />
      <path d="M14 36 C8 32 4 38 8 42 C12 42 16 40 14 36 Z" fill="#2f4a2c" />
      <circle cx="20" cy="22" r="3" fill="#7a1f1f" />
      <circle cx="42" cy="20" r="2.4" fill="#7a1f1f" />
    </svg>
  )
}

/** Angolare della cornice miniata: doppio filetto, foglia e ricciolo. */
export function CornerOrnament({ className = '' }: { className?: string }) {
  return (
    <svg
      className={`corner-ornament ${className}`}
      viewBox="0 0 64 64"
      aria-hidden="true"
      focusable="false"
    >
      <g fill="none" stroke="currentColor" strokeLinecap="round">
        <path d="M4 60 V14 Q4 4 14 4 H60" strokeWidth="2.4" />
        <path d="M11 60 V20 Q11 11 20 11 H60" strokeWidth="1.2" />
        <path d="M11 30 C22 30 30 22 30 11" strokeWidth="1.6" />
        <path d="M20 20 C26 26 34 26 38 20" strokeWidth="1.4" />
      </g>
      <path d="M30 11 C34 2 44 4 42 12 C38 16 32 15 30 11 Z" fill="currentColor" />
      <path d="M11 30 C2 34 4 44 12 42 C16 38 15 32 11 30 Z" fill="currentColor" />
      <circle cx="20" cy="20" r="3.2" fill="#7a1f1f" />
    </svg>
  )
}

/** Fregio separatore: filetto d'oro con un rombo al centro. */
export function Fleuron({ className = '' }: { className?: string }) {
  return (
    <div className={`fleuron ${className}`} aria-hidden="true">
      <svg viewBox="0 0 40 16" focusable="false">
        <path d="M20 1 L27 8 L20 15 L13 8 Z" fill="currentColor" />
        <circle cx="5" cy="8" r="2.2" fill="#7a1f1f" />
        <circle cx="35" cy="8" r="2.2" fill="#7a1f1f" />
      </svg>
    </div>
  )
}
