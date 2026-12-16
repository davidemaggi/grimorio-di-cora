// Pagina della materia: elenco degli esercizi con illustrazione, difficoltà, durata ed etichetta.
import { Navigate, useParams } from 'react-router-dom'
import { findSubject, findYear } from '../content'
import { BookPage, type PageTarget } from '../components/BookPage'
import { MagicImage } from '../components/MagicImage'
import { ExerciseMeta } from '../components/ExerciseMeta'
import { ReadAloudButton } from '../components/ReadAloudButton'
import { useTurnPage } from '../lib/navigation'
import { useProgress } from '../lib/progress'
import './SubjectPage.css'

export function SubjectPage() {
  const params = useParams()
  const yearNumber = Number(params.year)
  const subject = findSubject(yearNumber, params.subject ?? '')
  const turn = useTurnPage()
  const progress = useProgress()
  if (!subject) return <Navigate to="/index" replace />

  // Girando le pagine si passa alla materia successiva, come in un libro vero.
  const subjects = findYear(yearNumber)?.subjects ?? []
  const i = subjects.findIndex((s) => s.id === subject.id)
  const before = subjects[i - 1]
  const after = subjects[i + 1]
  const prev: PageTarget = before
    ? { to: `/year/${yearNumber}/${before.id}`, label: before.title }
    : { to: '/index', label: 'indice' }
  const next: PageTarget | undefined = after
    ? { to: `/year/${yearNumber}/${after.id}`, label: after.title }
    : undefined

  const readText = `${subject.title}. ${subject.description} ${subject.exercises.map((e) => e.title).join('. ')}.`

  return (
    <BookPage prev={prev} next={next} center={<ReadAloudButton text={readText} />}>
      <header
        className="subject-head"
        style={{ '--subject-color': subject.color } as React.CSSProperties}
      >
        <h1>{subject.title}</h1>
        <p className="subject-head__spell kid-text">{subject.spell}</p>
      </header>
      <MagicImage src={subject.headerImage} alt={subject.title} ratio="16 / 7" />
      <p className="kid-text">{subject.description}</p>

      <ul className="exercise-list">
        {subject.exercises.map((e) => {
          const done = !!progress.completed[e.key]
          return (
            <li key={e.id}>
              <button
                type="button"
                className="exercise-card"
                style={{ '--subject-color': subject.color } as React.CSSProperties}
                onClick={() => turn(`/year/${subject.year}/${subject.id}/${e.id}/0`)}
              >
                <MagicImage src={e.coverImage} alt={e.title} ratio="16 / 10" compact />
                <span className="exercise-card__title kid-text">{e.title}</span>
                <ExerciseMeta
                  withAdult={e.withAdult}
                  difficulty={e.difficulty}
                  durationMin={e.durationMin}
                />
                {done && (
                  <span className="exercise-card__done kid-text">
                    <span aria-hidden="true">✓</span> fatto!
                  </span>
                )}
              </button>
            </li>
          )
        })}
      </ul>
    </BookPage>
  )
}
