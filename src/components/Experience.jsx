import { experience, skills } from '../data'
import { period } from '../utils'

export default function Experience({ t }) {
  const e = t.experience
  const s = t.skills
  return (
    <section id="experience" className="wrap block">
      <div className="about">
        <h2>{t.about.title}</h2>
        <div>
          {t.about.paragraphs.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
      </div>
      <h2 className="sub-h">{e.title}</h2>
      <ol className="jobs">
        {experience.map((job) => {
          const item = e.items[job.id]
          return (
            <li key={job.id}>
              <div>
                <h3>{item.role}</h3>
                <p>
                  {job.url ? (
                    <a href={job.url} target="_blank" rel="noreferrer">
                      {item.org}
                    </a>
                  ) : (
                    item.org
                  )}
                </p>
                <p className="date">{period(job.start, job.end, t)}</p>
              </div>
              <ul className="points">
                {item.points.map((x) => (
                  <li key={x.slice(0, 24)}>{x}</li>
                ))}
              </ul>
            </li>
          )
        })}
      </ol>
      <h2 className="sub-h" id="skills">{s.title}</h2>
      <dl className="skills">
        {skills.map((g) => (
          <div key={g.id}>
            <dt>{s.groups[g.id]}</dt>
            <dd>{g.items.join(', ')}</dd>
          </div>
        ))}
        <div>
          <dt>{s.languagesTitle}</dt>
          <dd>{s.languages.map((l) => `${l.name} (${l.level})`).join(', ')}</dd>
        </div>
      </dl>
    </section>
  )
}
