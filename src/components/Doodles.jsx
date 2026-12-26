// Decorative stationery drawings behind the home page heading.
function Doodles() {
  return (
    <div className="doodles" aria-hidden="true">
      <svg className="doodle doodle-protractor" viewBox="0 0 120 68">
        <path d="M6 58a54 54 0 0 1 108 0ZM34 58a26 26 0 0 1 52 0" />
        <path d="M60 4v9M33 11l4 8M87 11l-4 8M13 31l8 5M107 31l-8 5" />
      </svg>
      <svg className="doodle doodle-pencils" viewBox="0 0 90 120">
        <path d="M18 56h54l-5 58H23ZM20 72h50" />
        <path d="M28 56 20 22l5-12 9 9 7 37M44 56V16l6-12 6 12v40M44 16h12M61 56l7-30 11 3-9 27M68 26l8-9 3 12" />
      </svg>
      <svg className="doodle doodle-book" viewBox="0 0 120 90">
        <path d="M60 20C46 9 26 8 8 13v62c18-5 38-4 52 7 14-11 34-12 52-7V13C94 8 74 9 60 20ZM60 20v62" />
        <path d="M20 28c10-2 20-1 28 3M20 42c10-2 20-1 28 3M72 31c8-4 18-5 28-3M72 45c8-4 18-5 28-3" />
      </svg>
      <svg className="doodle doodle-ruler" viewBox="0 0 110 110">
        <path d="M8 80 80 8l22 22-72 72ZM22 66l8 8M34 54l12 12M46 42l8 8M58 30l12 12M70 18l8 8" />
      </svg>
      <svg className="doodle doodle-spark doodle-spark-1" viewBox="0 0 24 24">
        <path d="M12 2v20M2 12h20M5 5l14 14M19 5 5 19" />
      </svg>
      <svg className="doodle doodle-spark doodle-spark-2" viewBox="0 0 24 24">
        <path d="M12 2v20M2 12h20M5 5l14 14M19 5 5 19" />
      </svg>
    </div>
  )
}

export default Doodles
