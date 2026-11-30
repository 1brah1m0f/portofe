import { awards } from '../data'
import { ArrowUpRight, Globe, MapPin } from './Icons'
import Section, { Row, RowList, formatDate, pick } from './Section'

const placeStyle = {
  1: 'bg-accent text-accent-fg',
  2: 'bg-accent/90 text-accent-fg',
  3: 'border border-accent/50 text-accent',
  secondPrize: 'border border-line text-muted',
}

// Medal-style number for the date column ("2nd", "3rd") gives the list a quick visual rhythm.
const medal = { 1: '01', 2: '02', 3: '03', secondPrize: '02' }

export default function Awards({ t }) {
  const a = t.awards
  const s = a.spotlight

  return (
    <Section id="awards" index="04" label={a.label} title={a.title}>
      <RowList>
        {awards.map((aw) => {
          const item = a.items[aw.id]
          return (
            <Row
              key={aw.id}
              aside={
                <span className="flex items-center gap-3 sm:flex-col sm:items-start sm:gap-1">
                  <span className="font-serif text-3xl leading-none tracking-normal text-fg normal-case">{medal[aw.place]}</span>
                  <span>{formatDate(aw.date, t)}</span>
                </span>
              }
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium ${placeStyle[aw.place]}`}>{a.places[aw.place]}</span>
                {aw.isNew && (
                  <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-500">{a.new}</span>
                )}
              </div>
              <h3 className="mt-2.5 leading-snug font-medium transition-colors group-hover:text-accent">{item.title}</h3>
              <p className="mt-1 text-sm text-muted">{item.org}</p>
              {aw.news?.length > 0 && (
                <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs">
                  <span className="font-mono text-subtle uppercase">{a.news}</span>
                  {aw.news.map((n) => (
                    <a
                      key={n.source}
                      href={pick(n.url, t)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-0.5 text-fg/80 underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                    >
                      {n.source}
                      <ArrowUpRight className="size-3" />
                    </a>
                  ))}
                </p>
              )}
            </Row>
          )
        })}
      </RowList>

      <article className="reveal relative mt-14 overflow-hidden rounded-2xl border border-line bg-surface/70 p-6 sm:p-8">
        <div className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-accent/15 blur-3xl" />
        <p className="relative flex items-center gap-2 font-mono text-xs tracking-wide text-accent uppercase">
          <Globe className="size-4" />
          {s.kicker}
        </p>
        <h3 className="relative mt-4 font-serif text-4xl leading-none">{s.title}</h3>
        <p className="relative mt-4 text-[15px] leading-relaxed text-muted">{s.text}</p>
        <p className="relative mt-6 inline-flex items-center gap-1.5 text-sm text-subtle">
          <MapPin className="size-4" />
          {s.place}
        </p>
      </article>
    </Section>
  )
}
