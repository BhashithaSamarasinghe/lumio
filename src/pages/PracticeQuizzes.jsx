import PageHeader from '../components/PageHeader.jsx'
import SectionCard from '../components/SectionCard.jsx'
import { quizzes } from '../data/mis/quizzes.js'

function PracticeQuizzes() {
  return (
    <>
      <PageHeader
        title="Practice quiz"
        trail={[
          { to: '/', label: 'Modules' },
          { to: '/mis', label: 'MIS' },
        ]}
      >
        New questions in the style of the past papers. Each quiz covers all 7 lessons.
      </PageHeader>
      <div className="cards">
        {quizzes.map(({ id, title, questions }) => (
          <SectionCard key={id} to={`/mis/practice-quiz/${id}`} title={title}>
            {questions.length} questions
          </SectionCard>
        ))}
      </div>
    </>
  )
}

export default PracticeQuizzes
