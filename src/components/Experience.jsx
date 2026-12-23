import { experience } from '../data'
import { period } from '../utils'

export default function Experience({ t }) {
  const e = t.experience
  return (
    <section id="experience" className="wrap experience">
      <h2>{e.title}</h2>
      <ol>
        {experience.map((job) => {
          const item = e.items[job.id]
          return (
            <li key={job.id}>
              <span className="when">{period(job.start, job.end, t)}</span>
              <div>
                <h3>
                  {item.role},{' '}
                  {job.url ? (
                    <a href={job.url} target="_blank" rel="noreferrer">
                      {item.org}
                    </a>
                  ) : (
                    item.org
                  )}
                </h3>
                <p>{item.did}</p>
              </div>
            </li>
          )
        })}
      </ol>
      <p className="tools-line">{e.tools}</p>
      <p className="tools-line">{e.languages}</p>
    </section>
  )
}
