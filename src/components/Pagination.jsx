function Pagination({ page, pageCount, submittedPages, onChange }) {
  const pages = Array.from({ length: pageCount }, (_, index) => index + 1)

  return (
    <nav className="pagination" aria-label="Question pages">
      <button type="button" disabled={page === 1} onClick={() => onChange(page - 1)}>
        Previous
      </button>
      {pages.map((number) => {
        const done = submittedPages.includes(number)
        return (
          <button
            type="button"
            key={number}
            aria-current={number === page ? 'page' : undefined}
            aria-label={`Page ${number}${done ? ', submitted' : ''}`}
            onClick={() => onChange(number)}
          >
            {number}
            {done && ' ✓'}
          </button>
        )
      })}
      <button type="button" disabled={page === pageCount} onClick={() => onChange(page + 1)}>
        Next
      </button>
    </nav>
  )
}

export default Pagination
