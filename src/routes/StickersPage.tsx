// "I miei adesivi": in fondo al libro, gli adesivi raccolti e le sagome di quelli ancora da guadagnare.
import { book } from '../content'
import { BookPage } from '../components/BookPage'
import { ReadAloudButton } from '../components/ReadAloudButton'
import { Sticker } from '../components/Sticker'
import { useProgress } from '../lib/progress'
import { IlluminatedTitle } from '../components/ornaments/Illuminated'
import { Icon } from '../components/ornaments/Icon'
import './StickersPage.css'

export function StickersPage() {
  const progress = useProgress()
  const openYears = book.years.filter((y) => y.status === 'open')
  const all = openYears.flatMap((y) => y.subjects.flatMap((s) => s.exercises))
  const earned = all.filter((e) => progress.completed[e.key])

  const readText =
    earned.length === 0
      ? 'i miei adesivi. fai una magia per vincere il primo adesivo!'
      : `i miei adesivi. ne hai ${earned.length}: ${earned.map((e) => e.sticker.label).join(', ')}.`

  return (
    <BookPage prev={{ to: '/index', label: 'indice' }} center={<ReadAloudButton text={readText} />}>
      <header className="stickers-head">
        <IlluminatedTitle text="i miei adesivi" />
        <p className="kid-text stickers-count">
          <Icon name="star" className="gold-star gold-star--lit" /> {earned.length} / {all.length}
        </p>
      </header>
      {openYears.map((year) => (
        <section key={year.year} className="stickers-year">
          <h2 className="stickers-year__title">{year.title}</h2>
          {year.subjects.map((s) => (
            <div key={s.id} className="stickers-subject">
              <h3 className="stickers-subject__title" style={{ color: s.color }}>
                {s.title}
              </h3>
              <ul className="stickers-grid">
                {s.exercises.map((e) => (
                  <li key={e.id}>
                    <Sticker exercise={e} locked={!progress.completed[e.key]} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      ))}
    </BookPage>
  )
}
