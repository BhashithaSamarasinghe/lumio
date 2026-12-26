import { useEffect, useRef, useState } from 'react'
import { useParams, useSearchParams } from 'react-router'
import PageHeader from '../components/PageHeader.jsx'
import Pagination from '../components/Pagination.jsx'
import Question from '../components/Question.jsx'
import { papers } from '../data/mis/papers.js'
import NotFound from './NotFound.jsx'

const PAGE_SIZE = 10
const emptyProgress = { answers: {}, submittedPages: [] }

function loadProgress(key) {
  try {
    return { ...emptyProgress, ...JSON.parse(localStorage.getItem(key)) }
  } catch {
    return emptyProgress
  }
}

function countCorrect(questions, answers) {
  return questions.filter(({ number, answer }) => answers[number] === answer).length
}

function McqPaper() {
  const { paperId } = useParams()
  const paper = papers.find(({ id, questions }) => id === paperId && questions.length > 0)

  // The key gives each paper its own state when the address changes.
  return paper ? <PaperQuiz paper={paper} key={paper.id} /> : <NotFound />
}

function PaperQuiz({ paper }) {
  const { id, year, month, questions } = paper
  const storageKey = `lumio:mis:past-papers:${id}`
  const [progress, setProgress] = useState(() => loadProgress(storageKey))
  const [searchParams, setSearchParams] = useSearchParams()
  const topRef = useRef(null)

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(progress))
    } catch {
      // Storage can be blocked. The quiz still works, but progress is not kept.
    }
  }, [storageKey, progress])

  const { answers, submittedPages } = progress
  const pageCount = Math.ceil(questions.length / PAGE_SIZE)
  const requestedPage = Number(searchParams.get('page'))
  const page =
    Number.isInteger(requestedPage) && requestedPage >= 1 && requestedPage <= pageCount
      ? requestedPage
      : 1

  const questionsOnPage = (number) => questions.slice((number - 1) * PAGE_SIZE, number * PAGE_SIZE)
  const pageQuestions = questionsOnPage(page)
  const submitted = submittedPages.includes(page)
  const answeredCount = pageQuestions.filter(({ number }) => answers[number] !== undefined).length
  const checkedQuestions = submittedPages.flatMap(questionsOnPage)

  function goToTop() {
    topRef.current?.focus({ preventScroll: true })
    window.scrollTo(0, 0)
  }

  function changePage(number) {
    setSearchParams({ page: number })
    goToTop()
  }

  function selectAnswer(number, option) {
    setProgress((current) => ({
      ...current,
      answers: { ...current.answers, [number]: option },
    }))
  }

  function submitPage(event) {
    event.preventDefault()
    setProgress((current) => ({
      ...current,
      submittedPages: [...current.submittedPages, page],
    }))
    goToTop()
  }

  function retryPage() {
    setProgress((current) => {
      const remaining = { ...current.answers }
      pageQuestions.forEach(({ number }) => delete remaining[number])
      return {
        answers: remaining,
        submittedPages: current.submittedPages.filter((number) => number !== page),
      }
    })
    goToTop()
  }

  return (
    <div className="quiz" ref={topRef} tabIndex={-1}>
      <PageHeader
        title={`${month} ${year} MCQs`}
        trail={[
          { to: '/', label: 'Modules' },
          { to: '/mis', label: 'MIS' },
          { to: '/mis/past-papers', label: 'Past papers' },
          { to: '/mis/past-papers/mcq', label: 'MCQ' },
        ]}
      >
        Questions {pageQuestions[0].number} to {pageQuestions.at(-1).number} of {questions.length}.
        The paper has no official answers, so these were worked out from the lecture notes.
      </PageHeader>

      {submitted && (
        <div className="score" role="status">
          <strong>
            {countCorrect(pageQuestions, answers)} out of {pageQuestions.length} correct
          </strong>
          {submittedPages.length > 1 && (
            <span>
              So far in this paper: {countCorrect(checkedQuestions, answers)} out of{' '}
              {checkedQuestions.length}
            </span>
          )}
        </div>
      )}

      <form onSubmit={submitPage}>
        {pageQuestions.map((question) => (
          <div key={question.number}>
            {question.scenario && (
              <aside className="scenario">
                <strong>{question.scenario.title}</strong>
                <p>{question.scenario.text}</p>
              </aside>
            )}
            <Question
              question={question}
              name={`${id}-${question.number}`}
              selected={answers[question.number]}
              submitted={submitted}
              onSelect={(option) => selectAnswer(question.number, option)}
            />
          </div>
        ))}

        <div className="quiz-actions">
          {submitted ? (
            <button type="button" className="button" onClick={retryPage}>
              Try these questions again
            </button>
          ) : (
            <>
              <button type="submit" className="button" disabled={answeredCount === 0}>
                Submit
              </button>
              <span>
                {answeredCount} of {pageQuestions.length} answered
              </span>
            </>
          )}
        </div>
      </form>

      <Pagination
        page={page}
        pageCount={pageCount}
        submittedPages={submittedPages}
        onChange={changePage}
      />
    </div>
  )
}

export default McqPaper
