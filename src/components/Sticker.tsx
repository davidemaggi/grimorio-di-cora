// Un adesivo guadagnato: immagine di Codex o, se manca, una stella con il nome.
import type { Exercise } from '../content'
import { MagicImage } from './MagicImage'
import './Sticker.css'

export function Sticker({ exercise, locked = false }: { exercise: Exercise; locked?: boolean }) {
  if (locked) {
    return (
      <div className="sticker sticker--locked" role="img" aria-label="adesivo ancora da guadagnare">
        <span aria-hidden="true">?</span>
      </div>
    )
  }
  return (
    <MagicImage
      src={exercise.stickerImage}
      alt={exercise.sticker.label}
      ratio="1 / 1"
      className="sticker sticker--image"
      fallback={
        <div className="sticker sticker--css" role="img" aria-label={exercise.sticker.label}>
          <span className="sticker__star" aria-hidden="true">
            ★
          </span>
          <span className="sticker__label kid-text">{exercise.sticker.label}</span>
        </div>
      }
    />
  )
}
