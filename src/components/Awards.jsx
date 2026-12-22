import { useEffect, useRef } from 'react'
import { awards } from '../data'
import { formatDate, pick, placeNumber, reducedMotion } from '../utils'

// Badges on a rail. Scrolling the rail (or the page past it) pushes them, and they swing back.
function useSwing(rail) {
  useEffect(() => {
    const el = rail.current
    if (!el || reducedMotion()) return
    let raf = 0
    let last = 0
    let x = el.scrollLeft
    let y = window.scrollY
    const s = { a: 0, av: 0, b: 0, bv: 0 }
    const tick = (now) => {
      const dt = Math.min((now - last) / 1000, 0.032)
      last = now
      s.av += (-s.a * 60 - s.av * 3.4) * dt
      s.a += s.av * dt
      s.bv += (-s.b * 70 - s.bv * 4) * dt
      s.b += s.bv * dt
      el.style.setProperty('--sway', s.a.toFixed(3))
      el.style.setProperty('--tilt', s.b.toFixed(3))
      raf = Math.abs(s.a) + Math.abs(s.av) + Math.abs(s.b) + Math.abs(s.bv) > 0.05 ? requestAnimationFrame(tick) : 0
    }
    const wake = () => {
      if (raf) return
      last = performance.now()
      raf = requestAnimationFrame(tick)
    }
    const clamp = (v, m) => Math.max(-m, Math.min(m, v))
    const onRail = () => {
      s.av = clamp(s.av + (el.scrollLeft - x) * 0.8, 48)
      x = el.scrollLeft
      wake()
    }
    const onPage = () => {
      const d = window.scrollY - y
      y = window.scrollY
      const r = el.getBoundingClientRect()
      if (r.bottom < 0 || r.top > window.innerHeight) return
      s.bv = clamp(s.bv + d * 0.7, 70)
      wake()
    }
    el.addEventListener('scroll', onRail, { passive: true })
    window.addEventListener('scroll', onPage, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      el.removeEventListener('scroll', onRail)
      window.removeEventListener('scroll', onPage)
    }
  }, [rail])
}

export default function Awards({ t }) {
  const a = t.awards
  const rail = useRef(null)
  useSwing(rail)
  const move = (d) => rail.current.scrollBy({ left: d * Math.min(rail.current.clientWidth * 0.8, 900), behavior: reducedMotion() ? 'auto' : 'smooth' })

  return (
    <section id="awards" className="awards">
      <div className="wrap awards-head">
        <h2>{a.title}</h2>
        <div className="rail-nav">
          <button type="button" aria-label={a.prev} onClick={() => move(-1)}>
            <svg viewBox="0 0 20 20" width="22" height="22" aria-hidden="true"><path d="M12.5 4L6.5 10l6 6" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
          </button>
          <button type="button" aria-label={a.next} onClick={() => move(1)}>
            <svg viewBox="0 0 20 20" width="22" height="22" aria-hidden="true"><path d="M7.5 4l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
          </button>
        </div>
      </div>
      <ul className="rail" ref={rail} tabIndex={0} aria-label={a.title}>
        {awards.map((aw, i) => {
          const item = a.items[aw.id]
          return (
            <li key={aw.id} className={`pass ${aw.place === 1 ? 'first' : ''}`} style={{ '--k': 0.75 + ((i * 7) % 5) * 0.14 }}>
              <span className="strap" aria-hidden="true" />
              <div className="pass-card">
                <span className="slot" aria-hidden="true" />
                <p className="place">
                  <span aria-hidden="true">{placeNumber(aw.place)}</span>
                  <b>{a.places[aw.place]}</b>
                </p>
                <h3>{item.title}</h3>
                <p className="org">{item.org}</p>
                {aw.news && (
                  <p className="news">
                    {aw.news.map((n) => (
                      <a key={n.source} href={pick(n.url, t)} target="_blank" rel="noreferrer">
                        {n.source}
                      </a>
                    ))}
                  </p>
                )}
                <time dateTime={aw.date}>{formatDate(aw.date, t)}</time>
              </div>
            </li>
          )
        })}
      </ul>
      <div className="wrap shanghai">
        <h3>{a.spotlight.title}</h3>
        <p>{a.spotlight.text}</p>
      </div>
    </section>
  )
}
