import { useParams } from 'react-router'
import Quiz from '../components/Quiz.jsx'
import { quizzes } from '../data/mis/quizzes.js'
import NotFound from './NotFound.jsx'

const trail = [
  { to: '/', label: 'Modules' },
  { to: '/mis', label: 'MIS' },
  { to: '/mis/practice-quiz', label: 'Practice quiz' },
]

function PracticeQuiz() {
  const { quizId } = useParams()
  const quiz = quizzes.find(({ id }) => id === quizId)

  if (!quiz) return <NotFound />

  return (
    <Quiz
      key={quiz.id}
      storageKey={`lumio:mis:practice-quizzes:${quiz.id}`}
      title={quiz.title}
      trail={trail}
      questions={quiz.questions}
    >
      These are sample questions based on the lecture notes, not real exam questions.
    </Quiz>
  )
}

export default PracticeQuiz
