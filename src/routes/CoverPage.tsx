import { Link } from 'react-router-dom'
import { book } from '../content'

export function CoverPage() {
  return (
    <main>
      <h1>{book.config.bookTitle}</h1>
      <Link className="big-button" to="/owner">
        apri
      </Link>
    </main>
  )
}
