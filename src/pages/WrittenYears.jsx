import ExamAreas from '../components/ExamAreas.jsx'
import PageHeader from '../components/PageHeader.jsx'
import SectionCard from '../components/SectionCard.jsx'
import { writtenPapers, writtenTypes } from '../data/mis/written.js'

const trail = [
  { to: '/', label: 'Modules' },
  { to: '/mis', label: 'MIS' },
  { to: '/mis/past-papers', label: 'Past papers' },
]

// type: 'case' or 'essay'
function WrittenYears({ type }) {
  const { path, title } = writtenTypes[type]

  return (
    <>
      <PageHeader title={`${title} questions`} trail={trail}>
        Choose a year to see the questions and model answers.
      </PageHeader>
      <div className="cards">
        {writtenPapers.map((paper) => (
          <SectionCard key={paper.id} to={`${path}/${paper.id}`} title={paper.year}>
            {type === 'case'
              ? paper.case.map((item) => item.title).join(', ')
              : `${paper.essay.flatMap(({ parts }) => parts).length} questions`}
          </SectionCard>
        ))}
      </div>
      <ExamAreas type={type} />
    </>
  )
}

export default WrittenYears
