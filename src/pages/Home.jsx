import { Link } from 'react-router'
import Doodles from '../components/Doodles.jsx'
import SideSketches from '../components/SideSketches.jsx'
import { semesters } from '../data/modules.js'

function ModuleCard({ module: { code, title, path, lessons } }) {
  return (
    <Link to={path} className="card">
      <span className="module-code">{code}</span>
      <span className="card-text">{title}</span>
      <span className="module-lessons">
        {lessons?.map(({ number }) => (
          <span className="lesson-dot" data-lesson={number} key={number} aria-hidden="true" />
        ))}
        {lessons ? `${lessons.length} lessons` : 'Coming soon'}
      </span>
    </Link>
  )
}

function Home() {
  return (
    <>
      <SideSketches />
      <section className="hero">
        <Doodles />
        <h1>Practise today, walk into your exam ready</h1>
        <p>Answer past paper MCQs and see the correct answers straight away.</p>
        <Link to="/mis" className="button">
          Start with MIS
        </Link>
      </section>

      <section>
        <h2>Modules</h2>
        {semesters.map(({ name, modules }) => (
          <section className="semester" key={name}>
            <h3>{name}</h3>
            <div className="cards">
              {modules.map((module) => (
                <ModuleCard module={module} key={module.code} />
              ))}
            </div>
          </section>
        ))}
      </section>
    </>
  )
}

export default Home
