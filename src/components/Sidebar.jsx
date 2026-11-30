import { useEffect, useState } from 'react'
import { links, stats } from '../data'
import { ArrowUpRight, Close, Download, Github, Instagram, Linkedin, Mail, MapPin, Menu, Moon, Sun } from './Icons'

export const SECTIONS = ['about', 'experience', 'projects', 'awards', 'press', 'education', 'skills', 'contact']

function useActiveSection() {
  const [active, setActive] = useState('about')
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-35% 0px -60% 0px' },
    )
    SECTIONS.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])
  return active
}

function Controls({ t, lang, setLang, theme, setTheme }) {
  return (
    <div className="flex items-center gap-2">
      <div role="group" aria-label={t.nav.language} className="flex rounded-full border border-line p-0.5 font-mono text-xs">
        {['en', 'az'].map((l) => (
          <button
            key={l}
            type="button"
            onClick={() => setLang(l)}
            aria-pressed={lang === l}
            className={`rounded-full px-2.5 py-1.5 uppercase transition-colors ${lang === l ? 'bg-fg text-bg' : 'text-muted hover:text-fg'}`}
          >
            {l}
          </button>
        ))}
      </div>
      <button
        type="button"
        onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
        aria-label={t.nav.theme}
        className="grid size-9 place-items-center rounded-full border border-line text-muted transition-colors hover:text-fg"
      >
        {theme === 'dark' ? <Sun className="size-4" /> : <Moon className="size-4" />}
      </button>
    </div>
  )
}

const socials = [
  { href: links.github, label: 'GitHub', Icon: Github },
  { href: links.linkedin, label: 'LinkedIn', Icon: Linkedin },
  { href: links.instagram, label: 'Instagram', Icon: Instagram },
  { href: `mailto:${links.email}`, label: 'Email', Icon: Mail },
]

// Fixed bar with menu for phones/tablets; the sidebar nav takes over on large screens.
export function MobileBar(props) {
  const { t } = props
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors lg:hidden ${
        scrolled || open ? 'border-line bg-bg/85 backdrop-blur-md' : 'border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-3xl items-center justify-between px-6">
        <a href="#top" onClick={() => setOpen(false)} className="font-serif text-2xl">
          {t.nav.logo}
          <span className="text-accent">.</span>
        </a>
        <div className="flex items-center gap-2">
          <Controls {...props} />
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? t.nav.close : t.nav.menu}
            aria-expanded={open}
            className="grid size-9 place-items-center rounded-full border border-line"
          >
            {open ? <Close className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="mx-auto max-w-3xl px-6 pb-5">
          <ul className="grid grid-cols-2 gap-1">
            {SECTIONS.map((id, i) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline gap-2 rounded-lg px-3 py-3 text-muted transition-colors hover:bg-surface hover:text-fg"
                >
                  <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, '0')}</span>
                  {t.nav[id]}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}

export default function Sidebar(props) {
  const { t } = props
  const h = t.hero
  const active = useActiveSection()

  return (
    <header id="top" className="pt-28 lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-[46%] lg:flex-col lg:justify-between lg:py-14 xl:py-16">
      <div>
        <div className="animate-fade-up flex items-center gap-4">
          <img
            src="/shikhi.png"
            alt={h.photoAlt}
            width="64"
            height="64"
            className="size-16 rounded-full border border-line object-cover"
          />
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 px-3 py-1.5 text-xs text-muted">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
            </span>
            {h.status}
          </p>
        </div>

        <h1 className="animate-fade-up mt-8 text-[2.75rem] leading-[1.02] font-semibold tracking-[-0.035em] sm:text-6xl lg:mt-7 lg:text-[3.5rem]" style={{ '--d': 1 }}>
          {h.name}
        </h1>
        <p className="animate-fade-up mt-3 font-serif text-3xl text-accent italic sm:text-4xl" style={{ '--d': 2 }}>
          {h.role}
        </p>
        <p className="animate-fade-up mt-5 max-w-sm leading-relaxed text-muted" style={{ '--d': 3 }}>
          {h.intro}
        </p>

        <div className="animate-fade-up mt-7 flex flex-wrap items-center gap-3" style={{ '--d': 4 }}>
          <a
            href={links.cv}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 rounded-full bg-fg px-5 py-2.5 text-sm font-medium text-bg transition-transform hover:-translate-y-0.5"
          >
            <Download className="size-4" />
            {h.ctaCv}
          </a>
          <a
            href="#contact"
            className="group inline-flex items-center gap-1.5 rounded-full border border-line px-5 py-2.5 text-sm font-medium transition-colors hover:border-subtle"
          >
            {h.ctaContact}
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        <nav aria-label="Sections" className="animate-fade-up mt-10 hidden lg:block [@media(max-height:760px)]:hidden" style={{ '--d': 5 }}>
          <ul className="w-max space-y-0.5">
            {SECTIONS.map((id, i) => {
              const on = active === id
              return (
                <li key={id}>
                  <a href={`#${id}`} aria-current={on ? 'true' : undefined} className="group flex items-center gap-4 py-[7px]">
                    <span className={`font-mono text-[11px] transition-colors ${on ? 'text-accent' : 'text-subtle'}`}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span
                      className={`h-px transition-all duration-300 ${
                        on ? 'w-16 bg-fg' : 'w-8 bg-subtle/60 group-hover:w-16 group-hover:bg-fg'
                      }`}
                    />
                    <span
                      className={`font-mono text-xs font-medium tracking-[0.16em] uppercase transition-colors ${
                        on ? 'text-fg' : 'text-subtle group-hover:text-fg'
                      }`}
                    >
                      {t.nav[id]}
                    </span>
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>

      <div className="animate-fade-up mt-10 flex flex-wrap items-center justify-between gap-6 lg:mt-8" style={{ '--d': 6 }}>
        <ul className="flex items-center gap-5">
          {socials.map(({ href, label, Icon }) => (
            <li key={label}>
              <a
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                aria-label={label}
                title={label}
                className="block text-subtle transition-colors hover:text-fg"
              >
                <Icon className="size-5" />
              </a>
            </li>
          ))}
          <li className="hidden items-center gap-1.5 text-sm text-subtle sm:flex">
            <span className="h-4 w-px bg-line" />
            <MapPin className="ml-3 size-4" />
            {t.location}
          </li>
        </ul>
        <div className="hidden lg:block">
          <Controls {...props} />
        </div>
      </div>

      <dl className="animate-fade-up mt-10 grid grid-cols-4 gap-2 border-t border-line pt-6 lg:hidden" style={{ '--d': 7 }}>
        {stats.map((s) => (
          <div key={s.id} className="flex flex-col-reverse justify-end">
            <dt className="mt-1 text-[11px] leading-tight text-subtle">{t.stats[s.id]}</dt>
            <dd className="font-serif text-3xl">{s.value}</dd>
          </div>
        ))}
      </dl>
    </header>
  )
}
