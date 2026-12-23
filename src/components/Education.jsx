import { useEffect, useRef } from 'react'
import { education, links } from '../data'
import { period, reducedMotion } from '../utils'

// The diploma came in a folder. Scrolling opens the cover.
export default function Education({ t }) {
  const e = t.education
  const r = t.recommendation
  const folder = useRef(null)
  const dialog = useRef(null)

  useEffect(() => {
    const el = folder.current
    if (reducedMotion()) {
      el.style.setProperty('--open', 1)
      return
    }
    let raf = 0
    const update = () => {
      raf = 0
      const vh = window.innerHeight
      const p = (vh * 0.8 - el.getBoundingClientRect().top) / (vh * 0.6)
      const c = Math.max(0, Math.min(1, p))
      el.style.setProperty('--open', (c * c * (3 - 2 * c)).toFixed(4))
    }
    const onScroll = () => {
      raf ||= requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <section id="education" className="education">
      <div className="wrap edu-grid">
        <div className="folder" ref={folder}>
          <button type="button" className="sheet" onClick={() => dialog.current.showModal()} aria-label={e.open}>
            <img src="/diploma.jpg" alt={e.diploma} width="1220" height="1734" loading="lazy" />
          </button>
          <div className="cover" aria-hidden="true">
            <span>{e.cover}</span>
            <i />
          </div>
        </div>
        <div className="edu-text">
          <h2>{e.title}</h2>
          <ul>
            {education.map((s) => {
              const item = e.items[s.id]
              return (
                <li key={s.id}>
                  <h3>{item.title}</h3>
                  <p>
                    <a href={s.url} target="_blank" rel="noreferrer">
                      {item.org}
                    </a>
                    , {period(s.start, s.end, t)}. {item.note}
                  </p>
                </li>
              )
            })}
          </ul>
          <figure className="quote" aria-label={r.label}>
            <blockquote>{r.quote}</blockquote>
            <figcaption>
              {r.name}, {r.role}. <a href={links.recommendation} target="_blank" rel="noreferrer">{r.read}</a>
            </figcaption>
          </figure>
        </div>
      </div>
      <dialog ref={dialog} className="viewer" onClick={() => dialog.current.close()} aria-label={e.diploma}>
        <img src="/diploma.jpg" alt={e.diploma} loading="lazy" />
        <button type="button">{t.nav.closeImage}</button>
      </dialog>
    </section>
  )
}
