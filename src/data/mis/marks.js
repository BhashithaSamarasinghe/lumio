import { lessons } from './lessons.js'
import { papers } from './papers.js'
import { writtenPapers } from './written.js'

const sum = (numbers) => numbers.reduce((total, number) => total + number, 0)

// Marks for each lesson in one paper. A null lesson means the topic is not in the notes.
// A written question counts towards its main (first) lesson.
function marksForPaper({ id, year, questions, mcqMarks = 0 }) {
  const written = writtenPapers.find((paper) => paper.id === id)
  const marksPerMcq = questions.length > 0 ? mcqMarks / questions.length : 0

  const writtenMarks = (type, lesson) =>
    sum(
      written[type]
        .flatMap(({ parts }) => parts)
        .filter((part) => part.lessons[0].lesson === lesson)
        .map(({ marks }) => marks),
    )

  const rows = [...lessons.map(({ number }) => number), null]
    .map((lesson) => {
      const mcq = questions.filter((question) => question.lesson === lesson).length * marksPerMcq
      const caseStudy = writtenMarks('case', lesson)
      const essay = writtenMarks('essay', lesson)
      return { lesson, mcq, caseStudy, essay, total: mcq + caseStudy + essay }
    })
    .filter(({ lesson, total }) => lesson !== null || total > 0)

  const column = (name) => sum(rows.map((row) => row[name]))

  return {
    id,
    year,
    hasMcqs: questions.length > 0,
    rows,
    totals: {
      mcq: column('mcq'),
      caseStudy: column('caseStudy'),
      essay: column('essay'),
      total: column('total'),
    },
  }
}

export const marksByPaper = papers.map(marksForPaper)
