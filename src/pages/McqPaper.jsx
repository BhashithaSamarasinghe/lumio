import { useParams, useSearchParams } from 'react-router'
import LessonFilter from '../components/LessonFilter.jsx'
import PageHeader from '../components/PageHeader.jsx'
import Quiz from '../components/Quiz.jsx'
import { filterByLessons, readLessons, writeLessons } from '../data/mis/lessonFilter.js'
import { papers } from '../data/mis/papers.js'
import NotFound from './NotFound.jsx'

const trail = [
  { to: '/', label: 'Modules' },
  { to: '/mis', label: 'MIS' },
  { to: '/mis/past-papers', label: 'Past papers' },
  { to: '/mis/past-papers/mcq', label: 'MCQ' },
]

function McqPaper() {
  const { paperId } = useParams()
  const [searchParams, setSearchParams] = useSearchParams()
  const paper = papers.find(({ id, questions }) => id === paperId && questions.length > 0)

  if (!paper) return <NotFound />

  const lessons = readLessons(searchParams.get('lessons'), paper.questions)
  // Each choice of lessons is its own attempt, with its own answers and score.
  const paperKey = `lumio:mis:past-papers:${paper.id}`
  const storageKey = lessons.length > 0 ? `${paperKey}:lessons-${writeLessons(lessons)}` : paperKey

  // Changing the lessons also goes back to page 1.
  function changeLessons(next) {
    setSearchParams(next.length > 0 ? { lessons: writeLessons(next) } : {}, { replace: true })
  }

  return (
    <>
      <PageHeader title={`${paper.month} ${paper.year} MCQs`} trail={trail}>
        The paper has no official answers, so these were worked out from the lecture notes.
      </PageHeader>
      <LessonFilter questions={paper.questions} selected={lessons} onChange={changeLessons} />
      <Quiz
        key={storageKey}
        storageKey={storageKey}
        questions={filterByLessons(paper.questions, lessons)}
      />
    </>
  )
}

export default McqPaper
