import { lessons } from '../data/mis/lessons.js'

function LessonTag({ lesson }) {
  const details = lessons.find(({ number }) => number === lesson)

  return (
    <span
      className="lesson-tag"
      title={details ? details.title : 'This topic is not in the lecture notes'}
    >
      <span className="lesson-dot" data-lesson={lesson ?? 'none'} aria-hidden="true" />
      {details ? `Lesson ${lesson}` : 'Not in notes'}
    </span>
  )
}

export default LessonTag
