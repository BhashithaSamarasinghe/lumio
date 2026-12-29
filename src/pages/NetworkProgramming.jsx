import PageHeader from '../components/PageHeader.jsx'
import SectionCard from '../components/SectionCard.jsx'

// There are no questions for this module yet, so the cards have no links.
function NetworkProgramming() {
  return (
    <>
      <PageHeader title="Network Programming" trail={[{ to: '/', label: 'Modules' }]} />
      <div className="cards">
        <SectionCard title="Past papers" status="Coming soon">
          Answer questions from previous exams, year by year.
        </SectionCard>
        <SectionCard title="Practice quiz" status="Coming soon">
          New sample questions to test yourself.
        </SectionCard>
      </div>
    </>
  )
}

export default NetworkProgramming
