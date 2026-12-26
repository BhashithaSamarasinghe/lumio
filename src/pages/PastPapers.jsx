import PageHeader from '../components/PageHeader.jsx'
import SectionCard from '../components/SectionCard.jsx'

function PastPapers() {
  return (
    <>
      <PageHeader
        title="Past papers"
        trail={[
          { to: '/', label: 'Modules' },
          { to: '/mis', label: 'MIS' },
        ]}
      />
      <div className="cards">
        <SectionCard to="/mis/past-papers/mcq" title="MCQ">
          Multiple choice questions with answers.
        </SectionCard>
        <SectionCard title="Case study" status="Coming soon">
          Questions based on a business case.
        </SectionCard>
        <SectionCard title="Essay" status="Coming soon">
          Structured and essay questions.
        </SectionCard>
      </div>
    </>
  )
}

export default PastPapers
