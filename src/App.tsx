// Radice dell'app. HashRouter: su GitHub Pages ogni URL è servito da index.html,
// funziona offline e non serve il trucco del 404.html.
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import { BookLayout } from './components/BookLayout'
import { IntroPage } from './routes/IntroPage'
import { CoverPage } from './routes/CoverPage'
import { OwnerPage } from './routes/OwnerPage'
import { IndexPage } from './routes/IndexPage'
import { SubjectPage } from './routes/SubjectPage'
import { ExercisePage } from './routes/ExercisePage'
import { StickersPage } from './routes/StickersPage'

export function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<IntroPage />} />
        <Route path="/cover" element={<CoverPage />} />
        <Route element={<BookLayout />}>
          <Route path="/owner" element={<OwnerPage />} />
          <Route path="/index" element={<IndexPage />} />
          <Route path="/year/:year/:subject" element={<SubjectPage />} />
          <Route path="/year/:year/:subject/:exercise/:page" element={<ExercisePage />} />
          <Route path="/stickers" element={<StickersPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/index" replace />} />
      </Routes>
    </HashRouter>
  )
}
