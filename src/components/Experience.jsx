import { experience } from '../data'
import { ArrowUpRight } from './Icons'
import Section, { Row, RowList, Tags, period } from './Section'

export default function Experience({ t }) {
  const e = t.experience

  return (
    <Section id="experience" index="02" label={e.label} title={e.title}>
      <RowList>
        {experience.map((job) => {
          const item = e.items[job.id]
          const Org = job.url ? 'a' : 'span'
          return (
            <Row key={job.id} aside={period(job.start, job.end, t)}>
              <h3 className="leading-snug font-medium">
                {item.role}
                <span className="text-subtle"> · </span>
                <Org
                  {...(job.url ? { href: job.url, target: '_blank', rel: 'noreferrer' } : {})}
                  className={`inline-flex items-baseline gap-1 ${job.url ? 'transition-colors hover:text-accent' : ''} group-hover:text-accent`}
                >
                  {item.org}
                  {job.url && <ArrowUpRight className="size-3.5 translate-y-px" />}
                </Org>
              </h3>
              {!job.end && (
                <span className="mt-2 inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald-500">
                  <span className="size-1.5 rounded-full bg-emerald-500" />
                  {t.present}
                </span>
              )}
              <ul className="mt-3 space-y-2 text-[15px] leading-relaxed text-muted">
                {item.points.map((pt) => (
                  <li key={pt.slice(0, 24)} className="flex gap-3">
                    <span className="mt-[0.7em] h-px w-2.5 shrink-0 bg-subtle" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <Tags items={job.tags} className="mt-4" />
            </Row>
          )
        })}
      </RowList>
    </Section>
  )
}
