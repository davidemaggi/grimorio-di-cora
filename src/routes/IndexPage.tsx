import { Link } from 'react-router-dom'
import { book } from '../content'

export function IndexPage() {
  return (
    <main className="kid-text">
      {book.years.map((y) => (
        <section key={y.year}>
          <h2>{y.title}</h2>
          {y.status === 'comingSoon' ? (
            <p>prossimamente</p>
          ) : (
            y.subjects.map((s) => (
              <p key={s.id}>
                <Link to={`/year/${y.year}/${s.id}`}>{s.title}</Link>
              </p>
            ))
          )}
        </section>
      ))}
      <Link to="/stickers">i miei adesivi</Link>
    </main>
  )
}
