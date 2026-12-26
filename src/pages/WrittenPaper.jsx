import { useParams } from 'react-router'
import Blocks from '../components/Blocks.jsx'
import PageHeader from '../components/PageHeader.jsx'
import WrittenQuestion from '../components/WrittenQuestion.jsx'
import { writtenPapers, writtenTypes } from '../data/mis/written.js'
import NotFound from './NotFound.jsx'

// type: 'case' or 'essay'
function WrittenPaper({ type }) {
  const { paperId } = useParams()
  const paper = writtenPapers.find(({ id }) => id === paperId)

  if (!paper) return <NotFound />

  const { path, title } = writtenTypes[type]

  return (
    <div key={paper.id}>
      <PageHeader
        title={`${paper.month} ${paper.year} ${title.toLowerCase()}`}
        trail={[
          { to: '/', label: 'Modules' },
          { to: '/mis', label: 'MIS' },
          { to: '/mis/past-papers', label: 'Past papers' },
          { to: path, label: title },
        ]}
      >
        Try each question first, then open the model answer. The paper has no official answers, so
        these were written from the lecture notes.
      </PageHeader>

      {paper[type].map((group) => (
        <section className="written-group" key={group.label}>
          <h2>{group.title ?? group.label}</h2>
          <p className="written-label">
            {group.title && `${group.label}, `}
            {group.marks} marks
          </p>
          {group.note && <p className="caution">{group.note}</p>}
          {group.text && (
            <details className="case-text" open>
              <summary>Case study summary</summary>
              <div className="prose">
                <Blocks blocks={group.text} />
                <p className="explanation-source">
                  This is a short summary. The full case is in the past paper.
                  {group.source && ` Source: ${group.source}`}
                </p>
              </div>
            </details>
          )}
          {group.parts.map((question) => (
            <WrittenQuestion question={question} key={question.part} />
          ))}
        </section>
      ))}
    </div>
  )
}

export default WrittenPaper
