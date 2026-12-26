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
        <SectionCard to="/mis/past-papers/case-study" title="Case study">
          Business cases with model answers and main exam areas.
        </SectionCard>
        <SectionCard to="/mis/past-papers/essay" title="Essay">
          Essay questions with model answers and main exam areas.
        </SectionCard>
      </div>
    </>
  )
}

export default PastPapers
