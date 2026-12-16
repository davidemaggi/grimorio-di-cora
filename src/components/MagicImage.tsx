// Immagine del libro. Se il file non esiste ancora (404, offline o non ancora generato da Codex)
// mostra un segnaposto in stile pergamena con il testo alternativo.
import { useState, type ReactNode } from 'react'
import { assetUrl } from '../lib/assets'
import { Icon } from './ornaments/Icon'
import './MagicImage.css'

interface Props {
  /** Percorso relativo a public/, es. "images/y1/pozioni/header.webp". */
  src: string
  alt: string
  /** Proporzioni CSS, es. "4 / 3". */
  ratio?: string
  /** Nasconde il testo nel segnaposto (per miniature piccole). */
  compact?: boolean
  className?: string
  /** Segnaposto personalizzato al posto di quello standard. */
  fallback?: ReactNode
}

export function MagicImage({
  src,
  alt,
  ratio = '4 / 3',
  compact = false,
  className = '',
  fallback,
}: Props) {
  // La chiave su src azzera lo stato quando cambia immagine.
  return <MagicImageInner key={src} {...{ src, alt, ratio, compact, className, fallback }} />
}

function MagicImageInner({
  src,
  alt,
  ratio,
  compact,
  className,
  fallback,
}: Required<Omit<Props, 'fallback'>> & Pick<Props, 'fallback'>) {
  const [missing, setMissing] = useState(false)

  if (missing && fallback) return <>{fallback}</>
  if (missing) {
    return (
      <div
        className={`magic-image magic-image--missing ${className}`}
        style={{ aspectRatio: ratio }}
        role="img"
        aria-label={alt}
        data-missing-image={src}
      >
        <Icon name="sparkle" className="magic-image__star" />
        {!compact && <span className="magic-image__alt">{alt}</span>}
      </div>
    )
  }
  return (
    <img
      className={`magic-image ${className}`}
      style={{ aspectRatio: ratio }}
      src={assetUrl(src)}
      alt={alt}
      draggable={false}
      onError={() => setMissing(true)}
    />
  )
}
