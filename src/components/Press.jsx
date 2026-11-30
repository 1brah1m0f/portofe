import { press } from '../data'
import { ArrowUpRight } from './Icons'
import Section, { formatDate, pick } from './Section'

function Mention({ item, t, p }) {
  return (
    <li className="reveal">
      <a
        href={pick(item.url, t)}
        target="_blank"
        rel="noreferrer"
        className="group grid gap-4 transition-opacity duration-300 sm:grid-cols-8 sm:gap-6 lg:group-hover/list:opacity-50 lg:hover:opacity-100!"
      >
        <div className="overflow-hidden rounded-xl border border-line bg-surface-2 sm:col-span-3 sm:mt-1">
          <img
            src={item.image}
            alt=""
            loading="lazy"
            className="aspect-[16/10] size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        </div>
        <div className="sm:col-span-5">
          <p className="flex flex-wrap gap-x-3 font-mono text-[11px] tracking-wide text-subtle uppercase">
            <span className="text-accent">{item.source}</span>
            <time dateTime={item.date}>{formatDate(item.date, t)}</time>
          </p>
          <h3 className="mt-2 leading-snug font-medium transition-colors group-hover:text-accent">
            {pick(item.title, t)}
            <ArrowUpRight className="ml-1 inline size-3.5 -translate-y-px transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">{p.items[item.id]}</p>
        </div>
      </a>
    </li>
  )
}

export default function Press({ t }) {
  const p = t.press
  const mentions = press.filter((x) => x.kind === 'mention')
  const events = press.filter((x) => x.kind === 'event')

  return (
    <Section id="press" index="05" label={p.label} title={p.title}>
      <p className="reveal -mt-4 mb-12 leading-relaxed text-muted">{p.intro}</p>

      <ul className="group/list space-y-10">
        {mentions.map((item) => (
          <Mention key={item.id} item={item} t={t} p={p} />
        ))}
      </ul>

      <h3 className="reveal mt-16 font-mono text-xs tracking-[0.14em] text-subtle uppercase">{p.eventsTitle}</h3>
      <ul className="reveal mt-4 border-t border-line">
        {events.map((item) => (
          <li key={item.id} className="border-b border-line">
            <a href={pick(item.url, t)} target="_blank" rel="noreferrer" className="group grid gap-1 py-4 sm:grid-cols-8 sm:gap-6">
              <span className="font-mono text-[11px] tracking-wide text-subtle uppercase sm:col-span-2 sm:pt-1">
                {formatDate(item.date, t)}
              </span>
              <span className="sm:col-span-6">
                <span className="block text-[15px] leading-snug font-medium transition-colors group-hover:text-accent">
                  {pick(item.title, t)}
                  <ArrowUpRight className="ml-1 inline size-3.5 -translate-y-px" />
                </span>
                <span className="mt-1 block text-xs text-subtle">{item.source}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  )
}
