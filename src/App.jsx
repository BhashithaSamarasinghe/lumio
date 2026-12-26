import { useEffect } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router'
import ThemeToggle from './components/ThemeToggle.jsx'
import Home from './pages/Home.jsx'
import McqPaper from './pages/McqPaper.jsx'
import McqYears from './pages/McqYears.jsx'
import ModuleHome from './pages/ModuleHome.jsx'
import NotFound from './pages/NotFound.jsx'
import PastPapers from './pages/PastPapers.jsx'
import PracticeQuiz from './pages/PracticeQuiz.jsx'
import PracticeQuizzes from './pages/PracticeQuizzes.jsx'

function App() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <>
      <header className="site-header">
        <Link to="/" className="brand">
          Lumio
        </Link>
        <ThemeToggle />
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/mis" element={<ModuleHome />} />
          <Route path="/mis/past-papers" element={<PastPapers />} />
          <Route path="/mis/past-papers/mcq" element={<McqYears />} />
          <Route path="/mis/past-papers/mcq/:paperId" element={<McqPaper />} />
          <Route path="/mis/practice-quiz" element={<PracticeQuizzes />} />
          <Route path="/mis/practice-quiz/:quizId" element={<PracticeQuiz />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  )
}

export default App
