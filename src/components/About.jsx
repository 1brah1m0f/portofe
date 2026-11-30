import { stats } from '../data'
import CountUp from './CountUp'
import Section from './Section'

export default function About({ t }) {
  const a = t.about

  return (
    <Section id="about" index="01" label={a.label} title={a.title}>
      <div className="reveal space-y-5 leading-relaxed text-muted sm:text-[17px]">
        {a.paragraphs.map((p) => (
          <p key={p.slice(0, 24)}>{p}</p>
        ))}
      </div>

      <dl className="reveal mt-12 hidden grid-cols-4 divide-x divide-line rounded-2xl border border-line bg-surface/60 lg:grid" style={{ '--d': 1 }}>
        {stats.map((s) => (
          <div key={s.id} className="flex flex-col-reverse justify-end px-5 py-5">
            <dt className="mt-2 text-xs leading-snug text-subtle">{t.stats[s.id]}</dt>
            <dd className="font-display text-[2.6rem] leading-none font-bold tracking-[-0.04em]">
              <CountUp value={s.value} />
            </dd>
          </div>
        ))}
      </dl>

      <div className="reveal mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3" style={{ '--d': 2 }}>
        {a.facts.map((f) => (
          <div key={f.label} className="bg-bg px-5 py-4">
            <p className="text-[11px] font-semibold tracking-[0.14em] text-subtle uppercase">{f.label}</p>
            <p className="mt-1.5 text-sm leading-snug">{f.value}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}
