// Etichette di un esercizio: da sola / con un adulto, difficoltà, durata.
import './ExerciseMeta.css'

export function AdultBadge({ withAdult }: { withAdult: boolean }) {
  return withAdult ? (
    <span className="badge badge--adult kid-text">
      <span aria-hidden="true">🧑‍🤝‍🧑</span> con un adulto
    </span>
  ) : (
    <span className="badge badge--alone kid-text">
      <span aria-hidden="true">🧒</span> da sola
    </span>
  )
}

export function Difficulty({ level }: { level: 1 | 2 | 3 }) {
  const label = ['facile', 'media', 'difficile'][level - 1]
  return (
    <span className="meta kid-text" role="img" aria-label={`difficoltà: ${label}`}>
      {[1, 2, 3].map((i) => (
        <span key={i} className={i <= level ? 'meta__star meta__star--on' : 'meta__star'}>
          ★
        </span>
      ))}
    </span>
  )
}

export function Duration({ minutes }: { minutes: number }) {
  return (
    <span className="meta kid-text" role="img" aria-label={`durata: ${minutes} minuti`}>
      <span aria-hidden="true">⏳</span> {minutes} min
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
