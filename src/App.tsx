import { Routes, Route } from 'react-router-dom'
import { NavigationBar } from './components/NavigationBar'
import { HomePage } from './pages/HomePage'
import { AboutPage } from './pages/AboutPage'

function App() {
  return (
    <>
      <NavigationBar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/about/:projectId" element={<AboutPage />} />
      </Routes>
    </>
  )
}

export default App
