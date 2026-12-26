import { Link } from 'react-router'
import PageHeader from '../components/PageHeader.jsx'
import { lessons } from '../data/mis/lessons.js'

function Home() {
  return (
    <>
      <PageHeader title="Modules">Choose a module to start practising.</PageHeader>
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
      </div>
    </>
  )
}

export default Home
