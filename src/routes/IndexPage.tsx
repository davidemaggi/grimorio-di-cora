// Indice: una rubrica di codice miniato. Ogni materia è una riga con il suo capolettera
// e le stelle d'oro delle magie fatte. Gli anni futuri compaiono bloccati ("prossimamente").
import type { CSSProperties } from 'react'
import { book } from '../content'
import { BookPage } from '../components/BookPage'
import { ReadAloudButton } from '../components/ReadAloudButton'
import { SoundToggle } from '../components/SoundToggle'
import { IlluminatedTitle, Fleuron } from '../components/ornaments/Illuminated'
import { Icon } from '../components/ornaments/Icon'
import { Piumino } from '../components/ornaments/Piumino'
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
      className="index-page"
    >
      <header className="index-head">
        <div className="index-head__title">
          <IlluminatedTitle text="indice" size="hero" />
        </div>
        <div className="index-head__owl">
          <Piumino pose="peek" />
        </div>
      </header>

      {book.years.map((year) => (
        <section key={year.year} className="index-year" aria-labelledby={`year-${year.year}`}>
          <h2 id={`year-${year.year}`} className="index-year__title">
            {year.title}
          </h2>
          {year.status === 'comingSoon' ? (
            <div className="index-locked kid-text">
              <Icon name="lock" /> prossimamente
            </div>
          ) : (
            <ol className="index-rubric">
              {year.subjects.map((s) => {
                const done = s.exercises.filter((e) => progress.completed[e.key]).length
                return (
                  <li key={s.id}>
                    <button
                      type="button"
                      className="rubric-row"
                      style={{ '--subject-color': s.color } as CSSProperties}
                      onClick={() => turn(`/year/${year.year}/${s.id}`)}
                      aria-label={`${s.title}: ${done} magie fatte su ${s.exercises.length}`}
                    >
                      <span className="rubric-row__initial" aria-hidden="true">
                        {s.title.charAt(0)}
                      </span>
                      <span className="rubric-row__body" aria-hidden="true">
                        <span className="rubric-row__title kid-text">{s.title}</span>
                        <span className="rubric-row__stars">
                          {s.exercises.map((e) => (
                            <Icon
                              key={e.id}
                              name="star"
                              className={
                                progress.completed[e.key] ? 'gold-star gold-star--lit' : 'gold-star'
                              }
                            />
                          ))}
                        </span>
                      </span>
                    </button>
                  </li>
                )
              })}
            </ol>
          )}
        </section>
      ))}

      <Fleuron />

      <div className="index-foot">
        <button type="button" className="big-button" onClick={() => turn('/stickers')}>
          <Icon name="star" /> i miei adesivi
        </button>
        <SoundToggle />
      </div>
    </BookPage>
  )
}
