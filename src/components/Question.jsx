import LessonTag from './LessonTag.jsx'

const letters = ['a', 'b', 'c', 'd']

function Question({ question, name, selected, submitted, onSelect }) {
  const { number, text, options, answer, lesson, slide, reason, uncertain } = question
  const answered = selected !== undefined
  const correct = selected === answer
  const result = correct ? 'correct' : answered ? 'wrong' : 'unanswered'

  function optionState(index) {
    if (!submitted) return undefined
    if (index === answer) return 'correct'
    return index === selected ? 'wrong' : undefined
  }

  return (
    <fieldset className="question" data-result={submitted ? result : undefined}>
      <legend>
        <span className="question-number">Question {number}</span>
        {text.map((paragraph) => (
          <span className="question-text" key={paragraph}>
            {paragraph}
          </span>
        ))}
      </legend>
      <LessonTag lesson={lesson} />

      <div className="options">
        {options.map((option, index) => {
          const state = optionState(index)
          return (
            <label className="option" data-state={state} key={option}>
              <input
                type="radio"
                name={name}
                checked={selected === index}
                disabled={submitted}
                onChange={() => onSelect(index)}
              />
              <span className="option-letter">{letters[index]}</span>
              <span className="option-text">{option}</span>
              {state === 'correct' && <span className="option-mark">✓ Correct answer</span>}
              {state === 'wrong' && <span className="option-mark">✗ Your answer</span>}
            </label>
          )
        })}
      </div>

      {submitted && (
        <div className="explanation">
          <p>
            <strong>
              {correct && 'Correct. '}
              {result === 'wrong' && `Wrong. The correct answer is (${letters[answer]}). `}
              {result === 'unanswered' && `Not answered. The correct answer is (${letters[answer]}). `}
            </strong>
            {reason}
          </p>
          {lesson && (
            <p className="explanation-source">
              Related slide: Lesson {lesson}, slide {slide}
            </p>
          )}
          {uncertain && (
            <p className="explanation-check">
              Check this one with your lecturer. The lecture notes don’t fully settle the answer.
            </p>
          )}
        </div>
      )}
    </fieldset>
  )
}

export default Question
