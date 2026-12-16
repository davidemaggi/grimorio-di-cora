// Piumino, il gufetto con il cappellino a punta che abita i margini del Grimorio.
// Di norma è l'acquerello di images/ui/piumino.webp; se l'immagine manca resta il disegno SVG
// (tre pose). La versione "impressa in oro" per i sigilli è sempre SVG.
import { useState } from 'react'
import { assetUrl } from '../../lib/assets'
import { imagePaths } from '../../content/paths'
import './Piumino.css'

type Pose = 'perch' | 'cheer' | 'peek'

interface Props {
  pose?: Pose
  /** Solo contorni in oro, per la copertina e i sigilli. */
  stamp?: boolean
  className?: string
}

export function Piumino({ pose = 'perch', stamp = false, className = '' }: Props) {
  const [missing, setMissing] = useState(false)
  if (stamp || missing) return <PiuminoDrawing pose={pose} stamp={stamp} className={className} />
  return (
    <img
      src={assetUrl(imagePaths.ui.piumino)}
      alt=""
      aria-hidden="true"
      draggable={false}
      width={548}
      height={624}
      className={`piumino piumino--painted piumino--${pose} ${className}`}
      onError={() => setMissing(true)}
    />
  )
}

function PiuminoDrawing({ pose = 'perch', stamp = false, className = '' }: Props) {
  const c = stamp
    ? {
        body: 'none',
        belly: 'none',
        wing: 'none',
        hat: 'none',
        line: 'currentColor',
        star: 'currentColor',
        eye: 'none',
        pupil: 'currentColor',
        beak: 'currentColor',
      }
    : {
        body: '#8a5a2b',
        belly: '#f1e2bd',
        wing: '#6b4220',
        hat: '#1f3a5f',
        line: '#2b1a10',
        star: '#e0b04a',
        eye: '#fffaf0',
        pupil: '#2b1a10',
        beak: '#d98a2b',
      }
  const wingUp = pose === 'cheer'

  return (
    <svg
      viewBox="0 0 120 140"
      className={`piumino piumino--${pose} ${stamp ? 'piumino--stamp' : ''} ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      <g stroke={c.line} strokeWidth={stamp ? 3 : 2.5} strokeLinejoin="round" strokeLinecap="round">
        {/* Cappellino a punta, un po' storto */}
        <path d="M34 50 L70 6 Q74 30 92 48 Z" fill={c.hat} />
        <path d="M30 50 Q62 40 96 49" fill="none" />
        <path
          d="M64 30 l2.4 4.9 5.4.6-4 3.7 1.1 5.3-4.9-2.7-4.8 2.7 1-5.3-3.9-3.7 5.3-.6z"
          fill={c.star}
          strokeWidth={1.2}
        />
        {/* Corpo tondo */}
        <ellipse cx="62" cy="92" rx="38" ry="40" fill={c.body} />
        <ellipse cx="62" cy="102" rx="22" ry="26" fill={c.belly} />
        {/* Piumette del petto */}
        <path
          d="M52 96 q4 4 8 0 q4 4 8 0 M48 106 q4 4 8 0 q4 4 8 0 q4 4 8 0"
          fill="none"
          strokeWidth={1.8}
        />
        {/* Ali */}
        {wingUp ? (
          <>
            <path d="M26 84 Q6 60 14 40 Q26 60 34 74 Z" fill={c.wing} />
            <path d="M98 84 Q118 60 110 40 Q98 60 90 74 Z" fill={c.wing} />
          </>
        ) : (
          <>
            <path d="M25 80 Q16 104 30 122 Q36 104 34 84 Z" fill={c.wing} />
            <path d="M99 80 Q108 104 94 122 Q88 104 90 84 Z" fill={c.wing} />
          </>
        )}
        {/* Occhi grandi */}
        <g className="piumino__eyes">
          <circle cx="48" cy="70" r="12" fill={c.eye} />
          <circle cx="76" cy="70" r="12" fill={c.eye} />
          <circle cx={pose === 'peek' ? 52 : 49} cy="71" r="5" fill={c.pupil} stroke="none" />
          <circle cx={pose === 'peek' ? 80 : 77} cy="71" r="5" fill={c.pupil} stroke="none" />
        </g>
        {/* Becco */}
        <path d="M58 80 L66 80 L62 88 Z" fill={c.beak} />
        {/* Zampette */}
        <path d="M50 131 v5 M46 136 h8 M74 131 v5 M70 136 h8" fill="none" />
      </g>
    </svg>
  )
}
