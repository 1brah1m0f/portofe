import { press } from '../data'
import { formatDate, pick } from '../utils'

export default function Press({ t }) {
  const p = t.press
  return (
    <section id="press" className="press">
      <h2 className="wrap">{p.title}</h2>
      <ul className="strip" tabIndex={0} aria-label={p.title}>
        {press
          .filter((x) => x.kind === 'mention')
          .map((x) => (
            <li key={x.id}>
              <a href={pick(x.url, t)} target="_blank" rel="noreferrer">
                <img src={x.image} alt="" loading="lazy" width={x.size[0]} height={x.size[1]} />
                <span>{pick(x.title, t)}</span>
              </a>
              <small>
                {x.source.replace(' · ', ', ')}, <time dateTime={x.date}>{formatDate(x.date, t)}</time>
              </small>
            </li>
          ))}
      </ul>
      <div className="wrap events">
        <h3>{p.events}</h3>
        <ul>
          {press
            .filter((x) => x.kind === 'event')
            .map((x) => (
              <li key={x.id}>
                <a href={pick(x.url, t)} target="_blank" rel="noreferrer">
                  {pick(x.title, t)}
                </a>{' '}
                <small>
                  {x.source}, <time dateTime={x.date}>{formatDate(x.date, t)}</time>
                </small>
              </li>
            ))}
        </ul>
      </div>
    </section>
  )
}
