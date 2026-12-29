import PageHeader from '../components/PageHeader.jsx'
import SectionCard from '../components/SectionCard.jsx'

// For a module that has no questions yet, so the cards have no links.
function EmptyModule({ title }) {
  return (
    <>
      <PageHeader title={title} trail={[{ to: '/', label: 'Modules' }]} />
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

export default EmptyModule
