import { links } from '../data'
import { ArrowUpRight } from './Icons'

export default function Recommendation({ t }) {
  const r = t.recommendation

  return (
    <section id="recommendation" aria-label={r.label} className="py-10 sm:py-14">
      <figure className="reveal relative">
        <span aria-hidden="true" className="absolute -top-10 -left-2 font-serif text-[9rem] leading-none text-accent/25 select-none">
          “
        </span>
        <p className="relative font-mono text-xs tracking-[0.18em] text-subtle uppercase">{r.title}</p>
        <blockquote className="relative mt-6">
          <p className="font-serif text-[1.75rem] leading-[1.25] text-balance italic sm:text-[2.1rem]">{r.quote}</p>
          <p className="mt-6 leading-relaxed text-muted">{r.quote2}</p>
          {r.translation && <p className="mt-5 border-l-2 border-accent/50 pl-4 text-[15px] leading-relaxed text-muted">{r.translation}</p>}
        </blockquote>
        <figcaption className="mt-8 flex flex-wrap items-center justify-between gap-5">
          <div className="flex items-center gap-3">
            <span className="grid size-11 shrink-0 place-items-center rounded-full border border-line bg-surface font-serif text-lg">RI</span>
            <div>
              <p className="text-sm font-medium">{r.name}</p>
              <p className="text-xs text-subtle">
                {r.role} · {r.context}
              </p>
            </div>
          </div>
          <a
            href={links.recommendation}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-1.5 border-b border-line pb-0.5 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
          >
            {r.read}
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </figcaption>
      </figure>
    </section>
  )
}
