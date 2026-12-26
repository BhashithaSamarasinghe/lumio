import { papers } from './papers.js'
import nov2022 from './written/2022-nov.json'
import nov2023 from './written/2023-nov.json'
import jan2025 from './written/2025-jan.json'
import jan2026 from './written/2026-jan.json'

const questionsByPaper = {
  '2022-nov': nov2022,
  '2023-nov': nov2023,
  '2025-jan': jan2025,
  '2026-jan': jan2026,
}

// The key is also the name used in the data files.
export const writtenTypes = {
  case: { path: '/mis/past-papers/case-study', title: 'Case study' },
  essay: { path: '/mis/past-papers/essay', title: 'Essay' },
}

// Newest first, in the same order as the MCQ papers.
export const writtenPapers = papers.map(({ id, year, month }) => ({
  id,
  year,
  month,
  ...questionsByPaper[id],
}))

function partsOf(type) {
  return writtenPapers.flatMap((paper) =>
    paper[type].flatMap(({ parts }) => parts.map((part) => ({ ...part, year: paper.year }))),
  )
}

function groupBy(parts, getKey) {
  const groups = new Map()
  parts.forEach((part) => {
    const key = getKey(part)
    groups.set(key, [...(groups.get(key) ?? []), part])
  })
  return [...groups]
}

const totalMarks = (parts) => parts.reduce((total, { marks }) => total + marks, 0)
const yearsOf = (parts) => [...new Set(parts.map(({ year }) => year))].sort()

// Marks per lesson, highest first. All marks go to the main (first) lesson of a question.
export function lessonAreas(type) {
  const parts = partsOf(type)
  const total = totalMarks(parts)

  return groupBy(parts, ({ lessons }) => lessons[0].lesson)
    .map(([lesson, group]) => ({
      lesson,
      marks: totalMarks(group),
      share: Math.round((totalMarks(group) / total) * 100),
      years: yearsOf(group),
      topics: [...new Set(group.map(({ topic }) => topic))],
    }))
    .sort((a, b) => b.marks - a.marks)
}

// Topics that came up in two or more years, in either section.
export function repeatedTopics() {
  return groupBy([...partsOf('case'), ...partsOf('essay')], ({ topic }) => topic)
    .map(([topic, group]) => ({
      topic,
      lesson: group[0].lessons[0].lesson,
      years: yearsOf(group),
      marks: totalMarks(group),
    }))
    .filter(({ years }) => years.length > 1)
    .sort((a, b) => b.years.length - a.years.length || b.marks - a.marks)
}
