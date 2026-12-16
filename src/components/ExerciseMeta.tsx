// Etichette di un esercizio: da sola / con un adulto, difficoltà, durata.
import { Icon } from './ornaments/Icon'
import './ExerciseMeta.css'

export function AdultBadge({ withAdult }: { withAdult: boolean }) {
  return withAdult ? (
    <span className="badge badge--adult kid-text">
      <Icon name="adult" /> con un adulto
    </span>
  ) : (
    <span className="badge badge--alone kid-text">
      <Icon name="child" /> da sola
    </span>
  )
}

export function Difficulty({ level }: { level: 1 | 2 | 3 }) {
  const label = ['facile', 'media', 'difficile'][level - 1]
  return (
    <span className="meta meta--stars" role="img" aria-label={`difficoltà: ${label}`}>
      {[1, 2, 3].map((i) => (
        <Icon
          key={i}
          name="star"
          className={i <= level ? 'gold-star gold-star--lit' : 'gold-star'}
        />
      ))}
    </span>
  )
}

export function Duration({ minutes }: { minutes: number }) {
  return (
    <span className="meta kid-text" role="img" aria-label={`durata: ${minutes} minuti`}>
      <Icon name="hourglass" /> {minutes} min
    </span>
  )
}

export function ExerciseMeta(props: {
  withAdult: boolean
  difficulty: 1 | 2 | 3
  durationMin: number
}) {
  return (
    <div className="exercise-meta">
      <AdultBadge withAdult={props.withAdult} />
      <Difficulty level={props.difficulty} />
      <Duration minutes={props.durationMin} />
    </div>
  )
}
