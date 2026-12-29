import { Link } from 'react-router'
import Doodles from '../components/Doodles.jsx'
import SideSketches from '../components/SideSketches.jsx'
import { lessons } from '../data/mis/lessons.js'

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
        <div className="cards">
          <Link to="/mis" className="card module-card">
            <span className="module-code">MIS</span>
            <span className="card-text">Management Information Systems</span>
            <span className="module-lessons">
              {lessons.map(({ number }) => (
                <span className="lesson-dot" data-lesson={number} key={number} aria-hidden="true" />
              ))}
              {lessons.length} lessons
            </span>
          </Link>
          <Link to="/network-programming" className="card module-card">
            <span className="module-code">NP</span>
            <span className="card-text">Network Programming</span>
            <span className="module-lessons">Coming soon</span>
          </Link>
        </div>
      </section>
    </>
  )
}

export default Home
