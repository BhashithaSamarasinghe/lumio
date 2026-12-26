import { Link } from 'react-router'

// trail: the pages above this one, as [{ to, label }]
function PageHeader({ title, trail = [], children }) {
  return (
    <div className="page-header">
      {trail.length > 0 && (
        <nav aria-label="Breadcrumb">
          <ol className="breadcrumb">
            {trail.map((page) => (
              <li key={page.to}>
                <Link to={page.to}>{page.label}</Link>
              </li>
            ))}
          </ol>
        </nav>
      )}
      <h1>{title}</h1>
      {children && <p>{children}</p>}
    </div>
  )
}

export default PageHeader
