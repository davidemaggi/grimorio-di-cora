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
          <h1>{exercise.title}</h1>
          <p className="kid-text ex-subtitle">{exercise.subtitle}</p>
          <MagicImage src={exercise.coverImage} alt={exercise.title} ratio="16 / 10" />
          <ExerciseMeta
            withAdult={exercise.withAdult}
            difficulty={exercise.difficulty}
            durationMin={exercise.durationMin}
          />
          <h2 className="ex-materials-title">ti serve:</h2>
          <ul className="ex-materials kid-text">
            {exercise.materials.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
          <AdultBox notes={exercise.adultNotes} />
          <button type="button" className="big-button ex-start" onClick={() => turn(next.to)}>
            <span aria-hidden="true">✨</span> iniziamo!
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
      <MagicImage src={step.image} alt={step.imageAlt} ratio="4 / 3" className="ex-step__image" />
      <div className="ex-step__text">
        {step.day !== undefined && (
          <p className="ex-day kid-text">
            <span aria-hidden="true">📅</span> giorno {step.day}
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
            <span aria-hidden="true">{doneToday ? '✅' : '⬜'}</span> fatto!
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
      <motion.h1
        initial={{ scale: reduceMotion ? 1 : 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 12, delay: 0.4 }}
      >
        magia riuscita!
      </motion.h1>
      <motion.div
        className="ex-done__sticker"
        initial={{ scale: reduceMotion ? 1 : 0, rotate: reduceMotion ? 0 : -200 }}
        animate={{ scale: 1, rotate: -6 }}
        transition={{ type: 'spring', stiffness: 150, damping: 11, delay: 0.9 }}
      >
        <Sticker exercise={exercise} />
        {!reduceMotion && <Sparkles />}
      </motion.div>
      <p className="kid-text ex-done__message">{exercise.finalMessage}</p>
      <div className="ex-done__actions">
        <button type="button" className="big-button" onClick={() => turn('/stickers')}>
          <span aria-hidden="true">⭐</span> i miei adesivi
        </button>
        <button
          type="button"
          className="big-button big-button--ghost"
          onClick={() => turn(subjectPage)}
        >
          <span aria-hidden="true">📖</span> altre magie
        </button>
      </div>
    </div>
  )
}

function Sparkles() {
  return (
    <div className="sparkles" aria-hidden="true">
      {Array.from({ length: 10 }, (_, i) => {
        const angle = (i / 10) * Math.PI * 2
        return (
          <motion.span
            key={i}
            className="sparkle"
            initial={{ x: 0, y: 0, opacity: 0, scale: 0.4 }}
            animate={{
              x: Math.cos(angle) * 150,
              y: Math.sin(angle) * 150,
              opacity: [0, 1, 0],
              scale: [0.4, 1.2, 0.6],
            }}
            transition={{ delay: 1.2, duration: 1.2, ease: 'easeOut' }}
          >
            ✦
          </motion.span>
        )
      })}
    </div>
  )
}
