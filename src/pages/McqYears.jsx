import PageHeader from '../components/PageHeader.jsx'
import SectionCard from '../components/SectionCard.jsx'
import { papers } from '../data/mis/papers.js'

function McqYears() {
  return (
    <>
      <PageHeader
        title="Past paper MCQs"
        trail={[
          { to: '/', label: 'Modules' },
          { to: '/mis', label: 'MIS' },
          { to: '/mis/past-papers', label: 'Past papers' },
        ]}
      >
        Choose a year.
      </PageHeader>
      <div className="cards">
        {papers.map(({ id, year, month, questions, note }) => (
          <SectionCard
            key={id}
            to={questions.length > 0 ? `/mis/past-papers/mcq/${id}` : undefined}
            title={year}
            status={note}
          >
            {month}
            {questions.length > 0 && `, ${questions.length} questions`}
          </SectionCard>
        ))}
      </div>
    </>
  )
}

export default McqYears
