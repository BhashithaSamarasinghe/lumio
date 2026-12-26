import { Link } from 'react-router'

// Without a "to" link the card is shown as not available yet.
function SectionCard({ to, title, status, children }) {
  const content = (
    <>
      <span className="card-title">{title}</span>
      <span className="card-text">{children}</span>
      {status && <span className="card-status">{status}</span>}
    </>
  )

  return to ? (
    <Link to={to} className="card">
      {content}
    </Link>
  ) : (
    <div className="card card-disabled">{content}</div>
  )
}

export default SectionCard
