import { useEffect, useState } from 'react'
import type { PageId } from './data'
import { Nav } from './components/Nav'
import { ThemeToggle } from './components/ThemeToggle'
import { AboutPage } from './pages/About'
import { PublicationPage } from './pages/Publication'
import './App.css'

type Theme = 'light' | 'dark'

function getInitialTheme(): Theme {
  const saved = localStorage.getItem('theme')
  if (saved === 'light' || saved === 'dark') return saved
  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light'
}

function App() {
  const [active, setActive] = useState<PageId>('about')
  const [theme, setTheme] = useState<Theme>(() => getInitialTheme())

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  useEffect(() => {
    const updateActive = () => {
      const pub = document.getElementById('publication')
      if (!pub) return
      const reachedPub = pub.getBoundingClientRect().top <= window.innerHeight * 0.4
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2
      setActive(reachedPub || atBottom ? 'publication' : 'about')
    }

    updateActive()
    window.addEventListener('scroll', updateActive, { passive: true })
    window.addEventListener('resize', updateActive)
    return () => {
      window.removeEventListener('scroll', updateActive)
      window.removeEventListener('resize', updateActive)
    }
  }, [])

  const handleNavigate = (id: PageId) => {
    if (id === 'about') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="app">
      <header className="app__top">
        <Nav active={active} onNavigate={handleNavigate} />
        <ThemeToggle
          theme={theme}
          onToggle={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
        />
      </header>
      <main className="app__main">
        <AboutPage />
        <PublicationPage />
      </main>
      <footer className="app__footer">
        <p>© {new Date().getFullYear()}</p>
      </footer>
    </div>
  )
}

export default App
