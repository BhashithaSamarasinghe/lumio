import Blocks from './Blocks.jsx'
import LessonTag from './LessonTag.jsx'

function WrittenQuestion({ question }) {
  const { part, marks, lessons, question: lines, answer, caution } = question

  return (
    <section className="written-question">
      <div className="written-top">
        <h3>
          Part ({part}) <span>{marks} marks</span>
        </h3>
        <div className="lesson-tags">
          {lessons.map(({ lesson }) => (
            <LessonTag lesson={lesson} key={lesson} />
          ))}
        </div>
      </div>
      {lines.map((line) => (
        <p className="question-text" key={line}>
          {line}
        </p>
      ))}

      <details className="answer">
        <summary>Model answer</summary>
        <div className="prose">
          {caution && <p className="caution">{caution}</p>}
          <Blocks blocks={answer} />
          <p className="explanation-source">
            Related slides:{' '}
            {lessons.map(({ lesson, slides }) => `Lesson ${lesson} (${slides})`).join('; ')}
          </p>
        </div>
      </details>
    </section>
  )
}

export default WrittenQuestion
