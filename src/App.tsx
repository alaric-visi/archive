import { Routes, Route } from 'react-router-dom'
import { NavigationBar } from './components/NavigationBar'
import { HomePage } from './pages/HomePage'
import { NotesPage } from './pages/NotesPage'
import { NotFoundPage } from './pages/NotFoundPage'

function App() {
  return (
    <>
      <NavigationBar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/notes" element={<NotesPage />} />
        <Route path="/notes/:projectId" element={<NotesPage />} />
        <Route path="/notes/:projectId/:subId" element={<NotesPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  )
}

export default App
