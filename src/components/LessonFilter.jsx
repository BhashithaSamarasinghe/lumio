import { lessonCounts } from '../data/mis/lessonFilter.js'

// selected: the chosen lesson numbers. An empty list means all lessons.
function LessonFilter({ questions, selected, onChange }) {
  const counts = lessonCounts(questions)

  function toggle(lesson) {
    onChange(
      counts
        .map((item) => item.lesson)
        .filter((item) => (item === lesson) !== selected.includes(item)),
    )
  }

  return (
    <section className="lesson-filter">
      <h2 id="lesson-filter-title">Filter by lesson</h2>
      <p>Choose one or more lessons.</p>
      <div className="choice-buttons" role="group" aria-labelledby="lesson-filter-title">
        <button type="button" aria-pressed={selected.length === 0} onClick={() => onChange([])}>
          All ({questions.length})
        </button>
        {counts.map(({ lesson, count }) => (
          <button
            type="button"
            key={lesson ?? 'none'}
            aria-pressed={selected.includes(lesson)}
            onClick={() => toggle(lesson)}
          >
            <span className="lesson-dot" data-lesson={lesson ?? 'none'} aria-hidden="true" />
            {lesson ? `Lesson ${lesson}` : 'Not in notes'} ({count})
          </button>
        ))}
      </div>
    </section>
  )
}

export default LessonFilter
