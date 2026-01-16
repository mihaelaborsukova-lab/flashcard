import { Routes, Route } from 'react-router-dom'
import './App.css'
import { HomePage } from './pages/HomePage'
import { CategorySelectionPage } from './pages/CategorySelectionPage'
import { StudyPage } from './pages/StudyPage'
import { StatsPage } from './pages/StatsPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/study/categories" element={<CategorySelectionPage mode="study" />} />
      <Route path="/study/:category" element={<StudyPage />} />
      <Route path="/quiz/categories" element={<CategorySelectionPage mode="quiz" />} />
      <Route path="/stats" element={<StatsPage />} />
    </Routes>
  )
}

export default App
