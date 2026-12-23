import { press } from '../data'
import { formatDate, pick } from '../utils'

export default function Press({ t }) {
  const p = t.press
  const group = (kind) => (
    <ul>
      {press
        .filter((x) => x.kind === kind)
        .map((x) => (
          <li key={x.id}>
            <a href={pick(x.url, t)} target="_blank" rel="noreferrer">
              {pick(x.title, t)}
            </a>{' '}
            <small>
              {x.source.replace(' · ', ', ')}, <time dateTime={x.date}>{formatDate(x.date, t)}</time>
            </small>
          </li>
        ))}
    </ul>
  )
  return (
    <section id="press" className="wrap press">
      <h2>{p.title}</h2>
      {group('mention')}
      <h3>{p.events}</h3>
      {group('event')}
    </section>
  )
}
