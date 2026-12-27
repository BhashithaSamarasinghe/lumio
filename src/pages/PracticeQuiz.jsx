import { useParams } from 'react-router'
import PageHeader from '../components/PageHeader.jsx'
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
    <>
      <PageHeader title={quiz.title} trail={trail}>
        These are sample questions based on the lecture notes, not real exam questions.
      </PageHeader>
      <Quiz
        key={quiz.id}
        storageKey={`lumio:mis:practice-quizzes:${quiz.id}`}
        questions={quiz.questions}
      />
    </>
  )
}

export default PracticeQuiz
