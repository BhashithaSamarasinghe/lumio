import { useParams } from 'react-router'
import Quiz from '../components/Quiz.jsx'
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
  const paper = papers.find(({ id, questions }) => id === paperId && questions.length > 0)

  if (!paper) return <NotFound />

  return (
    <Quiz
      key={paper.id}
      storageKey={`lumio:mis:past-papers:${paper.id}`}
      title={`${paper.month} ${paper.year} MCQs`}
      trail={trail}
      questions={paper.questions}
    >
      The paper has no official answers, so these were worked out from the lecture notes.
    </Quiz>
  )
}

export default McqPaper
