import { useState } from 'react'

const STORAGE_KEY = 'lumio:snow'
const FLAKE_COUNT = 40
const flakePath = 'M12 2v20M3.3 7l17.4 10M20.7 7 3.3 17'

const between = (min, max) => min + Math.random() * (max - min)

// A negative delay starts each flake part of the way down, so the snow is spread out from the start.
const flakes = Array.from({ length: FLAKE_COUNT }, (_, id) => {
  const seconds = between(9, 20)
  return {
    id,
    style: {
      left: `${((id + Math.random()) / FLAKE_COUNT) * 100}%`,
      width: `${between(0.5, 1.125)}rem`,
      opacity: between(0.45, 0.9),
      animationDuration: `${seconds}s`,
      animationDelay: `${-Math.random() * seconds}s`,
      '--drift': `${between(-4, 4)}rem`,
    },
  }
})

function loadSnow() {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'on'
  } catch {
    return false
  }
}

// The button that turns the snow on and off, and the snow itself.
function Snow() {
  const [snowing, setSnowing] = useState(loadSnow)

  function toggleSnow() {
    setSnowing(!snowing)
    try {
      localStorage.setItem(STORAGE_KEY, snowing ? 'off' : 'on')
    } catch {
      // Storage can be blocked. The snow still changes for this visit.
    }
  }

  return (
    <>
      <button type="button" className="header-button" onClick={toggleSnow}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d={flakePath} />
        </svg>
        Snow: {snowing ? 'on' : 'off'}
      </button>
      {snowing && (
        <div className="snow" aria-hidden="true">
          {flakes.map(({ id, style }) => (
            <svg viewBox="0 0 24 24" key={id} style={style}>
              <path d={flakePath} />
            </svg>
          ))}
        </div>
      )}
    </>
  )
}

export default Snow
