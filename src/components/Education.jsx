import { education } from '../data'
import { ArrowUpRight } from './Icons'
import Section, { Row, RowList, period } from './Section'

export default function Education({ t }) {
  const e = t.education

  return (
    <Section id="education" index="06" label={e.label} title={e.title}>
      <RowList>
        {education.map((ed) => {
          const item = e.items[ed.id]
          return (
            <Row key={ed.id} aside={period(ed.start, ed.end, t)}>
              <a href={ed.url} target="_blank" rel="noreferrer" className="block">
                <h3 className="inline-flex items-baseline gap-1 leading-snug font-medium transition-colors group-hover:text-accent">
                  {item.title}
                  <ArrowUpRight className="size-3.5 shrink-0 translate-y-px transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </h3>
                <p className="mt-1 text-[15px] text-fg/80">{item.org}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.note}</p>
              </a>
            </Row>
          )
        })}
      </RowList>
    </Section>
  )
}
