import { awards } from '../data'
import { ArrowUpRight, Globe, MapPin } from './Icons'
import Section, { Row, RowList, formatDate, pick } from './Section'

// Gold / silver / bronze discs; the RC Code "Second Prize" counts as silver.
const medalTone = {
  1: 'from-[#fff1b8] via-[#f2c94c] to-[#b8860b] text-[#3d2c00]',
  2: 'from-[#ffffff] via-[#d4d8de] to-[#8e959f] text-[#252a31]',
  3: 'from-[#ffd9bd] via-[#d9915f] to-[#93512b] text-[#3a1a07]',
}

function Medal({ place, label }) {
  const n = place === 'secondPrize' ? 2 : place
  return (
    <span
      title={label}
      className={`grid size-10 shrink-0 place-items-center rounded-full bg-linear-to-br font-display text-base font-extrabold shadow-[inset_0_-2px_4px_rgba(0,0,0,0.25),0_4px_14px_-4px_rgba(0,0,0,0.5)] ring-1 ring-black/10 ${medalTone[n]}`}
    >
      {n}
    </span>
  )
}

const placeStyle = {
  1: 'bg-accent/15 text-accent',
  2: 'bg-accent/15 text-accent',
  3: 'bg-accent/15 text-accent',
  secondPrize: 'bg-surface-2 text-muted',
}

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
                <span className="flex items-center gap-3 sm:flex-col sm:items-start sm:gap-2.5">
                  <Medal place={aw.place} label={a.places[aw.place]} />
                  <time dateTime={aw.date}>{formatDate(aw.date, t)}</time>
                </span>
              }
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${placeStyle[aw.place]}`}>{a.places[aw.place]}</span>
                {aw.isNew && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-semibold text-emerald-500">
                    <span className="size-1.5 rounded-full bg-emerald-500" />
                    {a.new}
                  </span>
                )}
              </div>
              <h3 className="mt-2.5 font-display text-[17px] leading-snug font-semibold tracking-[-0.01em] transition-colors group-hover:text-accent">
                {item.title}
              </h3>
              <p className="mt-1 text-sm text-muted">{item.org}</p>
              {aw.news?.length > 0 && (
                <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs">
                  <span className="font-semibold tracking-[0.12em] text-subtle uppercase">{a.news}</span>
                  {aw.news.map((n) => (
                    <a
                      key={n.source}
                      href={pick(n.url, t)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-0.5 font-medium text-fg/80 underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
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
        <p className="relative flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-accent uppercase">
          <Globe className="size-4" />
          {s.kicker}
        </p>
        <h3 className="relative mt-4 font-display text-[1.75rem] leading-tight font-bold tracking-[-0.03em] sm:text-3xl">{s.title}</h3>
        <p className="relative mt-4 text-[15px] leading-relaxed text-muted">{s.text}</p>
        <p className="relative mt-6 inline-flex items-center gap-1.5 text-sm text-subtle">
          <MapPin className="size-4" />
          {s.place}
        </p>
      </article>
    </Section>
  )
}
