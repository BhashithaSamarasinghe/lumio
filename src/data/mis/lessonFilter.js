// A lesson of null means the question is not in the lecture notes. The page address uses "none" for it.

export function readLessons(value, questions) {
  const wanted = (value ?? '').split(',')
  return lessonCounts(questions)
    .map(({ lesson }) => lesson)
    .filter((lesson) => wanted.includes(String(lesson ?? 'none')))
}

export function writeLessons(lessons) {
  return lessons.map((lesson) => lesson ?? 'none').join(',')
}

// The lessons that have questions, in order, with null last.
export function lessonCounts(questions) {
  return [1, 2, 3, 4, 5, 6, 7, null]
    .map((lesson) => ({
      lesson,
      count: questions.filter((question) => question.lesson === lesson).length,
    }))
    .filter(({ count }) => count > 0)
}

// No lessons selected means all questions.
// A scenario belongs to several questions, so it moves to the first of them that is still shown.
export function filterByLessons(questions, lessons) {
  if (lessons.length === 0) return questions

  let scenario
  return questions.flatMap((question) => {
    if (question.scenario) scenario = question.scenario
    if (!lessons.includes(question.lesson)) return []

    const shown = { ...question }
    delete shown.scenario
    if (scenario && question.number <= scenario.lastQuestion) shown.scenario = scenario
    scenario = undefined
    return [shown]
  })
}
