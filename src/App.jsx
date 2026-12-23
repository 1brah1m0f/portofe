import { useEffect, useState } from 'react'
import { content } from './content'
import Header from './components/Header'
import Hero from './components/Hero'
import Lead from './components/Lead'
import Projects from './components/Projects'
import Awards from './components/Awards'
import Education from './components/Education'
import Experience from './components/Experience'
import Press from './components/Press'
import Contact from './components/Contact'

// Only what the visitor picked is remembered; everyone else gets Azerbaijani and the dark theme.
function useChoice(key, allowed, fallback) {
  const [value, setValue] = useState(() => {
    try {
      const v = localStorage.getItem(key)
      return allowed.includes(v) ? v : fallback
    } catch {
      return fallback
    }
  })
  const choose = (v) => {
    setValue(v)
    try {
      localStorage.setItem(key, v)
    } catch {
      /* private mode: keep it for this visit only */
    }
  }
  return [value, choose]
}

export default function App() {
  const [lang, setLang] = useChoice('site-lang', ['az', 'en'], 'az')
  const [theme, setTheme] = useChoice('site-theme', ['dark', 'light'], 'dark')
  const t = content[lang]

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = t.title
  }, [lang, t])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#000000' : '#e4ecff')
  }, [theme])

  return (
    <>
      <a href="#projects" className="skip">
        {t.nav.skip}
      </a>
      <Header t={t} lang={lang} setLang={setLang} theme={theme} setTheme={setTheme} />
      <main>
        <Hero t={t} />
        <Lead t={t} />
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
