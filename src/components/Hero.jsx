import { useEffect, useRef, useState } from 'react'
import { links } from '../data'
import { reducedMotion } from '../utils'

const loadImage = (src) =>
  new Promise((done) => {
    const img = new Image()
    img.onload = () => done(img)
    img.onerror = () => done(null)
    img.src = src
  })

export default function Hero({ t }) {
  const h = t.hero
  const canvas = useRef(null)
  const badge = useRef(null)
  const text = useRef(t)
  const [state, setState] = useState('loading') // loading, ready, flat (no WebGL)
  const [cursor, setCursor] = useState('')
  text.current = t

  useEffect(() => {
    let gone = false
    let made = null
    Promise.all([
      import('../badge/scene'),
      loadImage('/shikhi.png'),
      document.fonts.load('800 80px "Archivo Variable"', 'Şə'),
      document.fonts.load('500 80px "Archivo Variable"', 'aə'),
    ])
      .then(([{ createBadge }, photo]) => {
        if (gone) return
        made = createBadge(canvas.current, { photo, onHover: setCursor, still: reducedMotion() })
        made.setContent(text.current, links.email)
        badge.current = made
        setState('ready')
      })
      .catch(() => !gone && setState('flat'))
    return () => {
      gone = true
      made?.dispose()
      badge.current = null
    }
  }, [])

  useEffect(() => {
    badge.current?.setContent(t, links.email)
  }, [t])

  return (
    <section id="top" className="hero" style={{ cursor }}>
      <canvas ref={canvas} className="hero-canvas" aria-hidden="true" />
      {state === 'flat' && (
        <div className="flat-badge">
          <img src="/shikhi.png" alt={h.photoAlt} width="520" height="520" />
        </div>
      )}
      <div className="wrap hero-text">
        <h1>
          {h.name.split(' ').map((w) => (
            <span key={w}>{w}</span>
          ))}
        </h1>
        <p className="hero-intro">{h.intro}</p>
        <div className="actions">
          <a className="btn" href={links.cv} download>
            {h.ctaCv}
          </a>
          <a className="btn quiet" href="#contact">
            {h.ctaContact}
          </a>
          {state === 'ready' && (
            <button type="button" className="text-btn" onClick={() => badge.current?.flip()}>
              {h.flip}
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
