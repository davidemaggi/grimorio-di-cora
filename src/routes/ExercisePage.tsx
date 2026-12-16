import { Link, Navigate, useParams } from 'react-router-dom'
import { findExercise } from '../content'
import { MagicImage } from '../components/MagicImage'

export function ExercisePage() {
  const params = useParams()
  const exercise = findExercise(Number(params.year), params.subject ?? '', params.exercise ?? '')
  if (!exercise) return <Navigate to="/index" replace />
  return (
    <main className="kid-text">
      <h1>{exercise.title}</h1>
      {exercise.steps.map((s) => (
        <section key={s.number}>
          <MagicImage src={s.image} alt={s.imageAlt} />
          <p>{s.text}</p>
        </section>
      ))}
      <Link to="/index">indice</Link>
    </main>
  )
}
