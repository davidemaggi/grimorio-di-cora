// Pagina della materia: titolo miniato, formula, miniatura, poi le magie come voci del codice.
import type { CSSProperties } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import { findSubject, findYear } from '../content'
import { BookPage, type PageTarget } from '../components/BookPage'
import { MagicImage } from '../components/MagicImage'
import { ExerciseMeta } from '../components/ExerciseMeta'
import { ReadAloudButton } from '../components/ReadAloudButton'
import { IlluminatedTitle, Fleuron } from '../components/ornaments/Illuminated'
import { Icon } from '../components/ornaments/Icon'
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
        style={{ '--subject-color': subject.color } as CSSProperties}
      >
        <IlluminatedTitle text={subject.title} field={subject.color} />
        <p className="subject-head__spell kid-text">{subject.spell}</p>
      </header>
      <MagicImage
        src={subject.headerImage}
        alt={subject.title}
        ratio="16 / 7"
        className="miniature"
      />
      <p className="kid-text subject-desc">{subject.description}</p>

      <Fleuron />

      <ol className="exercise-list">
        {subject.exercises.map((e) => {
          const done = !!progress.completed[e.key]
          return (
            <li key={e.id}>
              <button
                type="button"
                className="exercise-entry"
                onClick={() => turn(`/year/${subject.year}/${subject.id}/${e.id}/0`)}
              >
                <span className="exercise-entry__thumb">
                  <MagicImage
                    src={e.coverImage}
                    alt={e.title}
                    ratio="1 / 1"
                    compact
                    className="miniature"
                  />
                  {done && (
                    <span className="exercise-entry__done" aria-label="fatto!" role="img">
                      <Icon name="check" />
                    </span>
                  )}
                </span>
                <span className="exercise-entry__body">
                  <span className="exercise-entry__title kid-text">{e.title}</span>
                  <ExerciseMeta
                    withAdult={e.withAdult}
                    difficulty={e.difficulty}
                    durationMin={e.durationMin}
                  />
                </span>
              </button>
            </li>
          )
        })}
      </ol>
    </BookPage>
  )
}
