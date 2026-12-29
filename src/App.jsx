import { useEffect } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router'
import Snow from './components/Snow.jsx'
import ThemeToggle from './components/ThemeToggle.jsx'
import { emptyModules } from './data/modules.js'
import EmptyModule from './pages/EmptyModule.jsx'
import Home from './pages/Home.jsx'
import McqPaper from './pages/McqPaper.jsx'
import McqYears from './pages/McqYears.jsx'
import ModuleHome from './pages/ModuleHome.jsx'
import NotFound from './pages/NotFound.jsx'
import PastPapers from './pages/PastPapers.jsx'
import PracticeQuiz from './pages/PracticeQuiz.jsx'
import PracticeQuizzes from './pages/PracticeQuizzes.jsx'
import WrittenPaper from './pages/WrittenPaper.jsx'
import WrittenYears from './pages/WrittenYears.jsx'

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
        <div className="header-buttons">
          <Snow />
          <ThemeToggle />
        </div>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/mis" element={<ModuleHome />} />
          <Route path="/mis/past-papers" element={<PastPapers />} />
          <Route path="/mis/past-papers/mcq" element={<McqYears />} />
          <Route path="/mis/past-papers/mcq/:paperId" element={<McqPaper />} />
          <Route path="/mis/past-papers/case-study" element={<WrittenYears type="case" />} />
          <Route path="/mis/past-papers/case-study/:paperId" element={<WrittenPaper type="case" />} />
          <Route path="/mis/past-papers/essay" element={<WrittenYears type="essay" />} />
          <Route path="/mis/past-papers/essay/:paperId" element={<WrittenPaper type="essay" />} />
          <Route path="/mis/practice-quiz" element={<PracticeQuizzes />} />
          <Route path="/mis/practice-quiz/:quizId" element={<PracticeQuiz />} />
          {emptyModules.map(({ path, title }) => (
            <Route path={path} element={<EmptyModule title={title} />} key={path} />
          ))}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  )
}

export default App
