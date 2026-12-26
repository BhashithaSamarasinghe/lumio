import { lessons } from '../data/mis/lessons.js'
import { lessonAreas, repeatedTopics } from '../data/mis/written.js'
import LessonTag from './LessonTag.jsx'

function ExamAreas({ type }) {
  const areas = lessonAreas(type)
  const asked = areas.map(({ lesson }) => lesson)
  const notAsked = lessons.filter(({ number }) => !asked.includes(number))

  return (
    <>
      <section className="exam-areas">
        <h2>Main areas asked in the exam</h2>
        <p>Marks for each lesson across the four papers, highest first.</p>
        <ul>
          {areas.map(({ lesson, marks, share, years, topics }) => (
            <li key={lesson}>
              <div className="area-top">
                <LessonTag lesson={lesson} />
                <span>
                  <strong>{marks} marks</strong> ({share}%)
                </span>
              </div>
              <div className="area-bar" aria-hidden="true">
                <span data-lesson={lesson} style={{ width: `${(marks / areas[0].marks) * 100}%` }} />
              </div>
              <p className="area-topics">{topics.join(', ')}</p>
              <p className="area-years">Asked in {years.join(', ')}</p>
            </li>
          ))}
        </ul>
        {notAsked.length > 0 && (
          <p>
            Not a main area so far: {notAsked.map(({ number }) => `Lesson ${number}`).join(', ')}.
          </p>
        )}
      </section>

      <section className="exam-areas">
        <h2>Topics asked more than once</h2>
        <p>These came up in two or more years, counting case study and essay questions together.</p>
        <ul>
          {repeatedTopics().map(({ topic, lesson, years, marks }) => (
            <li key={topic}>
              <div className="area-top">
                <strong>{topic}</strong>
                <LessonTag lesson={lesson} />
              </div>
              <p className="area-years">
                {years.join(', ')} ({marks} marks in total)
              </p>
            </li>
          ))}
        </ul>
        <p>
          This is a guide from only four papers. Any topic in the lectures can still be asked in the
          exam.
        </p>
      </section>
    </>
  )
}

export default ExamAreas
