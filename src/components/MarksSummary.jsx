import { useState } from 'react'
import { marksByPaper } from '../data/mis/marks.js'

// The newest paper that has all its sections is shown first.
const firstPaper = marksByPaper.find(({ hasMcqs }) => hasMcqs)

function MarksSummary() {
  const [selectedId, setSelectedId] = useState(firstPaper.id)
  const { year, hasMcqs, rows, totals } = marksByPaper.find(({ id }) => id === selectedId)
  const showMcq = (marks) => (hasMcqs ? marks || '–' : '?')

  return (
    <section className="marks-summary">
      <h2>Marks by lesson</h2>
      <p>How the marks were divided between the lessons in each past paper.</p>

      <div className="choice-buttons" role="group" aria-label="Year">
        {marksByPaper.map((paper) => (
          <button
            type="button"
            key={paper.id}
            aria-pressed={paper.id === selectedId}
            onClick={() => setSelectedId(paper.id)}
          >
            {paper.year}
          </button>
        ))}
      </div>

      <table>
        <caption className="visually-hidden">Marks by lesson in {year}</caption>
        <thead>
          <tr>
            <th scope="col">Lesson</th>
            <th scope="col">MCQ</th>
            <th scope="col">Case study</th>
            <th scope="col">Essay</th>
            <th scope="col">Total</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(({ lesson, mcq, caseStudy, essay, total }) => (
            <tr key={lesson ?? 'none'}>
              <th scope="row">
                <span className="marks-lesson">
                  <span className="lesson-dot" data-lesson={lesson ?? 'none'} aria-hidden="true" />
                  {lesson ? `Lesson ${lesson}` : 'Not in notes'}
                </span>
              </th>
              <td>{showMcq(mcq)}</td>
              <td>{caseStudy || '–'}</td>
              <td>{essay || '–'}</td>
              <td>{total || '–'}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <th scope="row">Total</th>
            <td>{showMcq(totals.mcq)}</td>
            <td>{totals.caseStudy}</td>
            <td>{totals.essay}</td>
            <td>{totals.total}</td>
          </tr>
        </tfoot>
      </table>

      {!hasMcqs && (
        <p>The MCQ pages are missing from the {year} paper, so MCQ marks are not included.</p>
      )}
      <p>A case study or essay question that uses several lessons is counted under its main lesson.</p>
    </section>
  )
}

export default MarksSummary
