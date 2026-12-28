import { useEffect, useState } from 'react'

const STORAGE_KEY = 'lumio:theme'
const pageColors = { light: '#fbf8f1', dark: '#0e1229' }

function ThemeToggle() {
  // index.html sets the first theme before the page is drawn.
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme ?? 'light')
  const nextTheme = theme === 'dark' ? 'light' : 'dark'

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', pageColors[theme])
  }, [theme])

  function changeTheme() {
    setTheme(nextTheme)
    try {
      localStorage.setItem(STORAGE_KEY, nextTheme)
    } catch {
      // Storage can be blocked. The theme still changes for this visit.
    }
  }

  return (
    <button type="button" className="header-button" onClick={changeTheme}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        {nextTheme === 'light' ? (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4" />
          </>
        ) : (
          <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />
        )}
      </svg>
      {nextTheme === 'light' ? 'Light mode' : 'Dark mode'}
    </button>
  )
}

export default ThemeToggle
