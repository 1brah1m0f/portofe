import { useEffect, useState } from 'react'
import { content } from './content'
import Header from './components/Header'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Awards from './components/Awards'
import Education from './components/Education'
import Experience from './components/Experience'
import Press from './components/Press'
import Contact from './components/Contact'

function readStored(key, allowed, fallback) {
  try {
    const v = localStorage.getItem(key)
    return allowed.includes(v) ? v : fallback
  } catch {
    return fallback
  }
}

function store(key, value) {
  try {
    localStorage.setItem(key, value)
  } catch {
    /* storage unavailable (private mode) — keep in memory only */
  }
}

export default function App() {
  const [lang, setLang] = useState(() => readStored('lang', ['en', 'az'], 'en'))
  const [theme, setTheme] = useState(() => readStored('theme', ['dark', 'light'], 'dark'))
  const t = content[lang]

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = lang === 'az' ? 'Şıxı İbrahimov — Proqram mühəndisi' : 'Shikhi Ibrahimov — Software Engineer'
    store('lang', lang)
  }, [lang])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#000000' : '#e4ecff')
    store('theme', theme)
  }, [theme])

  return (
    <>
      <a href="#main" className="skip">
        {t.nav.skip}
      </a>
      <Header t={t} lang={lang} setLang={setLang} theme={theme} setTheme={setTheme} />
      <main id="main">
        <Hero t={t} />
        <Projects t={t} />
        <Awards t={t} />
        <Education t={t} />
        <Experience t={t} />
        <Press t={t} />
      </main>
      <Contact t={t} />
    </>
  )
}
