import { useEffect, useState } from 'react'

const SECTIONS = ['projects', 'awards', 'education', 'experience', 'press', 'contact']

export default function Header({ t, lang, setLang, theme, setTheme }) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className={`top ${open ? 'is-open' : ''}`}>
      <div className="wrap top-row">
        <a className="logo" href="#top" onClick={() => setOpen(false)}>
          {t.nav.logo}
        </a>
        <nav id="menu" aria-label={t.nav.sections}>
          {SECTIONS.map((id) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
              {t.nav[id]}
            </a>
          ))}
        </nav>
        <div className="tools">
          <button type="button" onClick={() => setLang(lang === 'en' ? 'az' : 'en')} lang={lang === 'en' ? 'az' : 'en'}>
            {lang === 'en' ? 'Azərbaycanca' : 'English'}
          </button>
          <button type="button" className="icon" aria-label={t.nav.theme} onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
            <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
              <circle cx="10" cy="10" r="7.2" fill="none" stroke="currentColor" strokeWidth="1.6" />
              <path d="M10 2.8a7.2 7.2 0 0 1 0 14.4z" fill="currentColor" />
            </svg>
          </button>
          <button type="button" className="icon burger" aria-label={open ? t.nav.close : t.nav.menu} aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
            <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              {open ? <path d="M4 4l12 12M16 4L4 16" /> : <path d="M2.5 6.5h15M2.5 13.5h15" />}
            </svg>
          </button>
        </div>
      </div>
    </header>
  )
}
