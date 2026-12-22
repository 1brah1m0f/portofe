import { links, projects } from '../data'
import { formatDate, period } from '../utils'

const when = (p, t) => (p.end === undefined ? formatDate(p.start, t) : period(p.start, p.end, t))

function Shot({ project, title }) {
  const img = <img src={project.image} alt={title} loading="lazy" width="1280" height="800" />
  return project.live ? (
    <a className="shot" href={project.live} target="_blank" rel="noreferrer">
      {img}
    </a>
  ) : (
    <div className="shot">{img}</div>
  )
}

function ProjectLinks({ project, p }) {
  return (
    <p className="links">
      {[['live', project.live], ['video', project.video], ['code', project.code]].map(
        ([k, href]) =>
          href && (
            <a key={k} href={href} target="_blank" rel="noreferrer">
              {p[k]}
            </a>
          ),
      )}
    </p>
  )
}

export default function Projects({ t }) {
  const p = t.projects
  return (
    <section id="projects" className="wrap block">
      <h2>{p.title}</h2>
      {projects
        .filter((x) => x.featured)
        .map((x) => {
          const item = p.items[x.id]
          return (
            <article key={x.id} className="feature">
              <Shot project={x} title={item.title} />
              <div className="feature-text">
                <h3>{item.title}</h3>
                <p className="date">{when(x, t)}</p>
                <p>{item.desc}</p>
                <ul className="points">
                  {item.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
                <p className="tech">{x.tags.join(', ')}</p>
                <ProjectLinks project={x} p={p} />
              </div>
            </article>
          )
        })}
      <div className="project-grid">
        {projects
          .filter((x) => !x.featured)
          .map((x) => {
            const item = p.items[x.id]
            return (
              <article key={x.id}>
                <Shot project={x} title={item.title} />
                <h3>{item.title}</h3>
                <p className="date">{when(x, t)}</p>
                <p>{item.desc}</p>
                <p className="tech">{x.tags.join(', ')}</p>
                <ProjectLinks project={x} p={p} />
              </article>
            )
          })}
      </div>
      <p className="links more">
        <a href={`${links.github}?tab=repositories`} target="_blank" rel="noreferrer">
          {p.more}
        </a>
      </p>
    </section>
  )
}
