// Indice: materie raggruppate per anno. Gli anni futuri compaiono bloccati ("prossimamente").
import { book } from '../content'
import { imagePaths } from '../content/paths'
import { BookPage } from '../components/BookPage'
import { MagicImage } from '../components/MagicImage'
import { ReadAloudButton } from '../components/ReadAloudButton'
import { SoundToggle } from '../components/SoundToggle'
import { useTurnPage } from '../lib/navigation'
import { useProgress } from '../lib/progress'
import './IndexPage.css'

export function IndexPage() {
  const turn = useTurnPage()
  const progress = useProgress()

  const readText = [
    'indice.',
    ...book.years.map((y) =>
      y.status === 'open'
        ? `${y.title}: ${y.subjects.map((s) => s.title).join(', ')}.`
        : `${y.title}: prossimamente.`,
    ),
  ].join(' ')

  return (
    <BookPage
      ribbon={false}
      prev={{ to: '/owner', label: 'pagina precedente' }}
      next={{ to: '/stickers', label: 'i miei adesivi' }}
      center={<ReadAloudButton text={readText} />}
    >
      <header className="index-head">
        <MagicImage
          src={imagePaths.ui.indexHeader}
          alt="la mensola degli oggetti magici"
          ratio="16 / 6"
          compact
        />
        <h1>indice</h1>
      </header>

      {book.years.map((year) => (
        <section key={year.year} className="index-year" aria-labelledby={`year-${year.year}`}>
          <h2 id={`year-${year.year}`}>{year.title}</h2>
          {year.status === 'comingSoon' ? (
            <div className="index-locked kid-text">
              <span aria-hidden="true">🔒</span> prossimamente
            </div>
          ) : (
            <ul className="index-subjects">
              {year.subjects.map((s) => {
                const done = s.exercises.filter((e) => progress.completed[e.key]).length
                return (
                  <li key={s.id}>
                    <button
                      type="button"
                      className="subject-card"
                      style={{ '--subject-color': s.color } as React.CSSProperties}
                      onClick={() => turn(`/year/${year.year}/${s.id}`)}
                    >
                      <MagicImage src={s.headerImage} alt={s.title} ratio="16 / 7" compact />
                      <span className="subject-card__title kid-text">{s.title}</span>
                      <span
                        className="subject-card__progress kid-text"
                        aria-label={`${done} esercizi su ${s.exercises.length}`}
                      >
                        {s.exercises.map((e) => (
                          <span
                            key={e.id}
                            aria-hidden="true"
                            className={progress.completed[e.key] ? 'dot dot--done' : 'dot'}
                          >
                            ★
                          </span>
                        ))}
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
          )}
        </section>
      ))}

      <button type="button" className="index-stickers big-button" onClick={() => turn('/stickers')}>
        <span aria-hidden="true">⭐</span> i miei adesivi
      </button>

      <SoundToggle />
    </BookPage>
  )
}
