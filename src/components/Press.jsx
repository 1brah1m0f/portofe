import { links, press } from '../data'
import { formatDate, pick } from '../utils'

export default function Press({ t }) {
  const p = t.press
  const r = t.recommendation
  return (
    <>
      <section id="recommendation" className="wrap quote" aria-label={r.label}>
        <figure>
          <blockquote>
            <p lang="en">{r.quote}</p>
            {r.translation && <p className="translation">{r.translation}</p>}
          </blockquote>
          <figcaption>
            <b>{r.name}</b>
            <span>{r.role.replace(' · ', ', ')}</span>
            <a href={links.recommendation} target="_blank" rel="noreferrer">
              {r.read}
            </a>
          </figcaption>
        </figure>
      </section>
      <section id="press" className="wrap block">
        <h2>{p.title}</h2>
        <p className="press-intro">{p.intro}</p>
        <ul className="press-grid">
          {press
            .filter((x) => x.kind === 'mention')
            .map((x) => (
              <li key={x.id}>
                <a href={pick(x.url, t)} target="_blank" rel="noreferrer">
                  <img src={x.image} alt="" loading="lazy" width="800" height="500" />
                  <h3>{pick(x.title, t)}</h3>
                </a>
                <p className="date">
                  {x.source.replace(' · ', ', ')}, <time dateTime={x.date}>{formatDate(x.date, t)}</time>
                </p>
              </li>
            ))}
        </ul>
        <h3 className="events-h">{p.eventsTitle}</h3>
        <ul className="events">
          {press
            .filter((x) => x.kind === 'event')
            .map((x) => (
              <li key={x.id}>
                <a href={pick(x.url, t)} target="_blank" rel="noreferrer">
                  {pick(x.title, t)}
                </a>
                <p className="date">
                  {x.source}, <time dateTime={x.date}>{formatDate(x.date, t)}</time>
                </p>
              </li>
            ))}
        </ul>
      </section>
    </>
  )
}
