import { skills } from '../data'
import Section from './Section'

function Line({ title, children, index }) {
  return (
    <div className="reveal grid gap-3 border-t border-line py-5 sm:grid-cols-8 sm:gap-6" style={{ '--d': index % 4 }}>
      <h3 className="text-xs font-semibold tracking-[0.14em] text-subtle uppercase sm:col-span-2 sm:pt-1.5">{title}</h3>
      <div className="sm:col-span-6">{children}</div>
    </div>
  )
}

function Chips({ items }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((s) => (
        <li key={s} className="rounded-md border border-line bg-surface/60 px-2.5 py-1 text-sm transition-colors hover:border-accent/60 hover:text-accent">
          {s}
        </li>
      ))}
    </ul>
  )
}

export default function Skills({ t }) {
  const s = t.skills

  return (
    <Section id="skills" index="07" label={s.label} title={s.title}>
      <div className="border-b border-line">
        {skills.map((g, i) => (
          <Line key={g.id} title={s.groups[g.id]} index={i}>
            <Chips items={g.items} />
          </Line>
        ))}
        <Line title={s.groups.soft} index={skills.length}>
          <Chips items={s.soft} />
        </Line>
        <Line title={s.languagesTitle} index={skills.length + 1}>
          <ul className="grid gap-4 sm:grid-cols-3">
            {s.languages.map((l) => (
              <li key={l.name}>
                <p className="text-sm font-medium">{l.name}</p>
                <p className="text-xs text-subtle">{l.level}</p>
                <div className="mt-2 h-1 overflow-hidden rounded-full bg-surface-2">
                  <div className="h-full rounded-full bg-accent" style={{ width: `${l.value}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </Line>
      </div>
    </Section>
  )
}
