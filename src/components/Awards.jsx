import { useEffect, useRef, useState } from 'react'
import { awards } from '../data'
import { formatDate, loadFonts, loadImage, pick, placeNumber, reducedMotion } from '../utils'

export default function Awards({ t }) {
  const a = t.awards
  const canvas = useRef(null)
  const rack = useRef(null)
  const text = useRef(t)
  const [state, setState] = useState('waiting') // waiting, ready, none (no WebGL: the list below says it all)
  const [edge, setEdge] = useState('start')
  text.current = t

  useEffect(() => {
    let gone = false
    let made = null
    const build = async () => {
      const withPhoto = awards.filter((x) => x.photo)
      const [{ createRack }, images] = await Promise.all([
        import('../badge/rack'),
        Promise.all(withPhoto.map((x) => loadImage(x.photo))),
        loadFonts(),
      ])
      if (gone) return
      made = createRack(canvas.current, {
        photos: Object.fromEntries(withPhoto.map((x, i) => [x.id, images[i]])),
        onCursor: (c) => {
          if (canvas.current) canvas.current.style.cursor = c
        },
        onEdge: (start, end) => setEdge(start ? 'start' : end ? 'end' : ''),
        still: reducedMotion(),
      })
      made.setContent(text.current)
      rack.current = made
      setState('ready')
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        io.disconnect()
        build().catch(() => !gone && setState('none'))
      },
      { rootMargin: '900px' },
    )
    io.observe(canvas.current)
    return () => {
      gone = true
      io.disconnect()
      made?.dispose()
      rack.current = null
    }
  }, [])

  useEffect(() => {
    rack.current?.setContent(t)
  }, [t])

  return (
    <section id="awards" className={`awards is-${state}`}>
      <div className="wrap awards-head">
        <h2>{a.title}</h2>
        {state === 'ready' && (
          <>
            <p>{a.hint}</p>
            <div className="rack-nav">
              <button type="button" aria-label={a.prev} disabled={edge === 'start'} onClick={() => rack.current.move(-1)}>
                <svg viewBox="0 0 20 20" width="22" height="22" aria-hidden="true"><path d="M12.5 4l-6 6 6 6" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
              </button>
              <button type="button" aria-label={a.next} disabled={edge === 'end'} onClick={() => rack.current.move(1)}>
                <svg viewBox="0 0 20 20" width="22" height="22" aria-hidden="true"><path d="M7.5 4l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
              </button>
            </div>
          </>
        )}
      </div>
      <canvas ref={canvas} className="rack" aria-hidden="true" />
      <ol className="wrap award-list" aria-label={a.list}>
        {awards.map((x) => (
          <li key={x.id}>
            <span className="num" title={a.places[x.place]}>
              <span aria-hidden="true">{placeNumber(x.place)}</span>
              <span className="sr">{a.places[x.place]}</span>
            </span>
            <span className="what">
              {a.items[x.id].title}
              <small>{a.items[x.id].org}</small>
            </span>
            <span className="src">
              {x.news?.map((n) => (
                <a key={n.source} href={pick(n.url, t)} target="_blank" rel="noreferrer">
                  {n.source}
                </a>
              ))}
            </span>
            <time dateTime={x.date}>{formatDate(x.date, t)}</time>
          </li>
        ))}
      </ol>
    </section>
  )
}
