import { Link, Navigate, useParams } from 'react-router-dom'
import { findSubject } from '../content'
import { MagicImage } from '../components/MagicImage'

export function SubjectPage() {
  const params = useParams()
  const subject = findSubject(Number(params.year), params.subject ?? '')
  if (!subject) return <Navigate to="/index" replace />
  return (
    <main className="kid-text">
      <h1>{subject.title}</h1>
      {subject.exercises.map((e) => (
        <Link key={e.id} to={`/year/${subject.year}/${subject.id}/${e.id}/0`}>
          <MagicImage src={e.coverImage} alt={e.title} />
          {e.title}
        </Link>
      ))}
    </main>
  )
}
