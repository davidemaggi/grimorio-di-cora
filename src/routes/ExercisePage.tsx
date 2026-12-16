// Un esercizio, una pagina per passo. Girando l'ultima pagina: "magia riuscita!" e un adesivo.
import { Suspense, useEffect } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import { motion, useReducedMotion } from 'motion/react'
import { findExercise, findSubject, type Exercise } from '../content'
import { BookPage, type PageTarget } from '../components/BookPage'
import { MagicImage } from '../components/MagicImage'
import { ExerciseMeta } from '../components/ExerciseMeta'
import { AdultBox } from '../components/AdultBox'
import { ReadAloudButton } from '../components/ReadAloudButton'
import { Sticker } from '../components/Sticker'
import { buildExercisePages, type ExercisePageModel } from '../lib/exercisePages'
import { markCompleted, toggleDiaryDay, useProgress } from '../lib/progress'
import { useTurnPage } from '../lib/navigation'
import { playChime } from '../lib/sound'
import { interactiveRegistry } from '../interactive/registry'
import { Icon } from '../components/ornaments/Icon'
import { IlluminatedTitle, Fleuron } from '../components/ornaments/Illuminated'
import { Piumino } from '../components/ornaments/Piumino'
import './ExercisePage.css'

export function ExercisePage() {
  const params = useParams()
  const year = Number(params.year)
  const exercise = findExercise(year, params.subject ?? '', params.exercise ?? '')
  const subject = findSubject(year, params.subject ?? '')
  if (!exercise || !subject) return <Navigate to="/index" replace />

  const pages = buildExercisePages(exercise)
  const index = Number(params.page ?? 0)
  const base = `/year/${exercise.year}/${exercise.subjectId}/${exercise.id}`
  if (!Number.isInteger(index) || index < 0 || index >= pages.length) {
    return <Navigate to={`${base}/0`} replace />
  }
  const page = pages[index]!
  const subjectPage = `/year/${subject.year}/${subject.id}`

  const prev: PageTarget =
    index > 0
      ? { to: `${base}/${index - 1}`, label: 'pagina precedente' }
      : { to: subjectPage, label: subject.title }
  const next: PageTarget =
    index < pages.length - 1
      ? { to: `${base}/${index + 1}`, label: 'pagina successiva' }
      : { to: subjectPage, label: subject.title }

  return (
    <BookPage
      prev={prev}
      next={page.kind === 'done' ? undefined : next}
      center={<ReadAloudButton text={readText(exercise, page)} />}
      className="exercise"
    >
      <PageDots count={pages.length} current={index} />
      <ExercisePageBody exercise={exercise} page={page} next={next} subjectPage={subjectPage} />
    </BookPage>
  )
}

function readText(exercise: Exercise, page: ExercisePageModel): string {
  switch (page.kind) {
    case 'opening':
      return `${exercise.title}. ${exercise.subtitle} ti serve: ${exercise.materials.join(', ')}.`
    case 'step':
      return page.step.day ? `giorno ${page.step.day}. ${page.step.text}` : page.step.text
    case 'game':
      return interactiveRegistry[page.component].instructions
    case 'done':
      return `magia riuscita! ${exercise.finalMessage}`
  }
}

function PageDots({ count, current }: { count: number; current: number }) {
  return (
    <div className="page-dots" aria-label={`pagina ${current + 1} di ${count}`} role="img">
      {Array.from({ length: count }, (_, i) => (
        <span key={i} className={i === current ? 'page-dot page-dot--on' : 'page-dot'} />
      ))}
    </div>
  )
}

interface BodyProps {
  exercise: Exercise
  page: ExercisePageModel
  next: PageTarget
  subjectPage: string
}

function ExercisePageBody({ exercise, page, next, subjectPage }: BodyProps) {
  const turn = useTurnPage()
  switch (page.kind) {
    case 'opening':
      return (
        <div className="ex-opening">
          <IlluminatedTitle text={exercise.title} />
          <p className="kid-text ex-subtitle">{exercise.subtitle}</p>
          <MagicImage
            src={exercise.coverImage}
            alt={exercise.title}
            ratio="16 / 10"
            className="miniature"
          />
          <ExerciseMeta
            withAdult={exercise.withAdult}
            difficulty={exercise.difficulty}
            durationMin={exercise.durationMin}
          />
          <Fleuron />
          <h2 className="ex-materials-title">ti serve:</h2>
          <ul className="ex-materials kid-text">
            {exercise.materials.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
          <AdultBox notes={exercise.adultNotes} />
          <button type="button" className="big-button ex-start" onClick={() => turn(next.to)}>
            <Icon name="sparkle" /> iniziamo!
          </button>
        </div>
      )
    case 'step':
      return <StepBody exercise={exercise} step={page.step} />
    case 'game': {
      const Game = interactiveRegistry[page.component].component
      return (
        <Suspense fallback={<p className="kid-text">un momento…</p>}>
          <Game
            onComplete={() => {
              playChime()
              turn(next.to)
            }}
          />
        </Suspense>
      )
    }
    case 'done':
      return <DoneBody exercise={exercise} subjectPage={subjectPage} />
  }
}

function StepBody({ exercise, step }: { exercise: Exercise; step: Exercise['steps'][number] }) {
  const progress = useProgress()
  const doneToday = step.day !== undefined && !!progress.diary[exercise.key]?.[step.day]
  return (
    <div className="ex-step">
      <MagicImage
        src={step.image}
        alt={step.imageAlt}
        ratio="4 / 3"
        className="ex-step__image miniature"
      />
      <div className="ex-step__text">
        {step.day !== undefined && (
          <p className="ex-day kid-text">
            <Icon name="calendar" /> giorno {step.day}
          </p>
        )}
        <p className="kid-text ex-step__sentence">{step.text}</p>
        {exercise.diary && step.day !== undefined && (
          <button
            type="button"
            className={`big-button ${doneToday ? '' : 'big-button--ghost'} ex-diary`}
            aria-pressed={doneToday}
            onClick={() => toggleDiaryDay(exercise.key, step.day!)}
          >
            <span className={`ex-diary__box ${doneToday ? 'ex-diary__box--on' : ''}`}>
              {doneToday && <Icon name="check" />}
            </span>
            oggi fatto!
          </button>
        )}
      </div>
    </div>
  )
}

function DoneBody({ exercise, subjectPage }: { exercise: Exercise; subjectPage: string }) {
  const turn = useTurnPage()
  const reduceMotion = useReducedMotion()
  useEffect(() => {
    markCompleted(exercise.key)
    playChime()
  }, [exercise.key])

  return (
    <div className="ex-done">
      <div className="ex-done__head">
        <IlluminatedTitle text="magia riuscita!" size="hero" />
        <Piumino pose="cheer" className="ex-done__owl" />
      </div>
      <div className="ex-done__stage">
        {/* L'adesivo cade dall'alto e si "timbra" sulla pagina, come un sigillo. */}
        <motion.div
          className="ex-done__sticker"
          initial={reduceMotion ? { opacity: 0 } : { scale: 1.9, opacity: 0, rotate: -18, y: -40 }}
          animate={{ scale: 1, opacity: 1, rotate: -6, y: 0 }}
          transition={
            reduceMotion
              ? { duration: 0.4, delay: 0.5 }
              : { duration: 0.42, delay: 0.8, ease: [0.5, 0, 0.75, 0] }
          }
        >
          <Sticker exercise={exercise} />
        </motion.div>
        {!reduceMotion && <StampRing />}
        {!reduceMotion && <Sparkles />}
      </div>
      <p className="kid-text ex-done__message">{exercise.finalMessage}</p>
      <div className="ex-done__actions">
        <button type="button" className="big-button" onClick={() => turn('/stickers')}>
          <Icon name="star" /> i miei adesivi
        </button>
        <button
          type="button"
          className="big-button big-button--ghost"
          onClick={() => turn(subjectPage)}
        >
          <Icon name="book" /> altre magie
        </button>
      </div>
    </div>
  )
}

function Sparkles() {
  return (
    <div className="sparkles" aria-hidden="true">
      {Array.from({ length: 12 }, (_, i) => {
        const angle = (i / 12) * Math.PI * 2
        const dist = i % 2 === 0 ? 170 : 120
        return (
          <motion.span
            key={i}
            className="sparkle"
            initial={{ x: 0, y: 0, opacity: 0, scale: 0.4 }}
            animate={{
              x: Math.cos(angle) * dist,
              y: Math.sin(angle) * dist,
              opacity: [0, 1, 0],
              scale: [0.4, 1.2, 0.6],
            }}
            transition={{ delay: 1.22, duration: 1.1, ease: 'easeOut' }}
          >
            <Icon name="sparkle" />
          </motion.span>
        )
      })}
    </div>
  )
}

// Anello di polvere d'oro che si allarga quando l'adesivo tocca la pagina.
function StampRing() {
  return (
    <motion.span
      className="stamp-ring"
      aria-hidden="true"
      initial={{ scale: 0.7, opacity: 0 }}
      animate={{ scale: [0.7, 1.35], opacity: [0, 0.9, 0] }}
      transition={{ delay: 1.2, duration: 0.7, ease: 'easeOut' }}
    />
  )
}
