import { links, projects } from '../data'
import { formatDate, period } from '../utils'

const when = (p, t) => (p.end === undefined ? formatDate(p.start, t) : period(p.start, p.end, t))

export default function Projects({ t }) {
  const p = t.projects
  return (
    <section id="projects" aria-label={p.title}>
      {projects.map((x) => {
        const item = p.items[x.id]
        return (
          <article key={x.id} className={`panel panel-${x.id}`} style={{ '--paper': x.paper, '--ink': x.ink }}>
            <div className="panel-text">
              <h2>{item.title}</h2>
              <p>{item.desc}</p>
              {item.note && <p>{item.note}</p>}
              <p className="panel-links">
                {[['live', x.live], ['video', x.video], ['code', x.code]].map(
                  ([k, href]) =>
                    href && (
                      <a key={k} href={href} target="_blank" rel="noreferrer">
                        {p[k]}
                      </a>
                    ),
                )}
              </p>
              <p className="panel-meta">
                {when(x, t)}
                <br />
                {item.tech}
              </p>
            </div>
            <a className="panel-shot" href={x.live} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden="true">
              <img src={x.image} alt="" loading="lazy" width={x.size[0]} height={x.size[1]} />
            </a>
          </article>
        )
      })}
      <p className="wrap more">
        <a href={`${links.github}?tab=repositories`} target="_blank" rel="noreferrer">
          {p.more}
        </a>
      </p>
    </section>
  )
}
