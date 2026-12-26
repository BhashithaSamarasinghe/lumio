import MarksSummary from '../components/MarksSummary.jsx'
import PageHeader from '../components/PageHeader.jsx'
import SectionCard from '../components/SectionCard.jsx'
import { lessons } from '../data/mis/lessons.js'

function ModuleHome() {
  return (
    <>
      <PageHeader title="Management Information Systems" trail={[{ to: '/', label: 'Modules' }]} />
      <div className="cards">
        <SectionCard to="/mis/past-papers" title="Past papers">
          Answer questions from previous exams, year by year.
        </SectionCard>
        <SectionCard to="/mis/practice-quiz" title="Practice quiz">
          New sample questions to test yourself.
        </SectionCard>
      </div>

      <section className="lesson-key">
        <h2>Lesson colours</h2>
        <p>Each question has a coloured dot in its corner that shows which lesson it comes from.</p>
        <ul>
          {lessons.map(({ number, title }) => (
            <li key={number}>
              <span className="lesson-dot" data-lesson={number} aria-hidden="true" />
              <span className="lesson-number">Lesson {number}</span>
              <span>{title}</span>
            </li>
          ))}
          <li>
            <span className="lesson-dot" data-lesson="none" aria-hidden="true" />
            <span className="lesson-number">Grey</span>
            <span>The topic is not in the lecture notes</span>
          </li>
        </ul>
      </section>

      <MarksSummary />
    </>
  )
}

export default ModuleHome
