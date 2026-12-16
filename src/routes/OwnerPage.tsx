import { Link } from 'react-router-dom'
import { book } from '../content'

export function OwnerPage() {
  return (
    <main className="kid-text">
      <p>questo libro appartiene a:</p>
      <h1>{book.config.ownerName}</h1>
      <Link className="big-button" to="/index">
        avanti
      </Link>
    </main>
  )
}
