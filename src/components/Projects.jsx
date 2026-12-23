import { useEffect, useRef, useState } from 'react'
import { links, projects } from '../data'
import { formatDate, loadFonts, loadImage, period, reducedMotion } from '../utils'

const when = (p, t) => (p.end === undefined ? formatDate(p.start, t) : period(p.start, p.end, t))

export default function Projects({ t }) {
  const p = t.projects
  const desk = useRef(null)
  const canvas = useRef(null)
  const list = useRef(null)
  const [state, setState] = useState('waiting') // waiting, ready, none (no WebGL: plain screenshots)

  useEffect(() => {
    let gone = false
    let laptop = null
    let raf = 0

    // Which block of text is next to the laptop, as a number: 0 the introduction, 1.5 halfway from the first project to the second.
    const place = () => {
      raf = 0
      if (!laptop) return
      const d = desk.current.getBoundingClientRect()
      const beside = d.width < window.innerWidth * 0.9
      const line = beside ? window.innerHeight / 2 : (Math.max(d.bottom, 0) + window.innerHeight) / 2
      const mid = [...list.current.children].map((el) => {
        const r = el.getBoundingClientRect()
        return [r.top + r.height / 2, r.height]
      })
      const last = mid.length - 1
      let f = 0
      if (line <= mid[0][0]) f = (line - mid[0][0]) / mid[0][1]
      else if (line >= mid[last][0]) f = last + (line - mid[last][0]) / mid[last][1]
      else {
        const i = mid.findIndex(([y], k) => y <= line && mid[k + 1][0] > line)
        f = i + (line - mid[i][0]) / (mid[i + 1][0] - mid[i][0])
      }
      laptop.go(f)
    }
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(place)
    }

    const build = async () => {
      const [{ createLaptop }, stickers, pages] = await Promise.all([
        import('../badge/laptop'),
        loadImage('/lid.webp'),
        Promise.all(projects.map((x) => loadImage(x.page))),
        loadFonts(),
      ])
      if (gone) return
      if (!stickers || pages.some((x) => !x)) throw new Error('image')
      laptop = createLaptop(canvas.current, {
        pages,
        stickers,
        glow: projects.map((x) => x.glow),
        onCursor: (c) => {
          if (canvas.current) canvas.current.style.cursor = c
        },
        onOpen: (i) => window.open(projects[i].live, '_blank', 'noopener'),
        still: reducedMotion(),
      })
      place()
      laptop.start()
      window.addEventListener('scroll', queue, { passive: true })
      window.addEventListener('resize', queue)
      setState('ready')
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return
        io.disconnect()
        build().catch(() => !gone && setState('none'))
      },
      { rootMargin: '1200px' },
    )
    io.observe(desk.current)
    return () => {
      gone = true
      io.disconnect()
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', queue)
      window.removeEventListener('resize', queue)
      laptop?.dispose()
    }
  }, [])

  return (
    <section id="projects" className={`projects is-${state}`} aria-label={p.title}>
      <div className="desk" ref={desk}>
        <canvas ref={canvas} aria-hidden="true" />
      </div>
      <div className="proj-list" ref={list}>
        <div className="proj proj-intro">
          <h2>{p.title}</h2>
          {state !== 'none' && <p>{p.hint}</p>}
        </div>
        {projects.map((x) => {
          const item = p.items[x.id]
          return (
            <article key={x.id} className="proj">
              <h3>{item.title}</h3>
              {state === 'none' && <img src={x.image} alt="" loading="lazy" width={x.size[0]} height={x.size[1]} />}
              <p>{item.desc}</p>
              {item.note && <p>{item.note}</p>}
              <p className="proj-links">
                {[['live', x.live], ['video', x.video], ['code', x.code]].map(
                  ([k, href]) =>
                    href && (
                      <a key={k} href={href} target="_blank" rel="noreferrer">
                        {p[k]}
                      </a>
                    ),
                )}
              </p>
              <p className="proj-meta">
                {when(x, t)}
                <br />
                {item.tech}
              </p>
            </article>
          )
        })}
      </div>
      <p className="more">
        <a href={`${links.github}?tab=repositories`} target="_blank" rel="noreferrer">
          {p.more}
        </a>
      </p>
    </section>
  )
}
