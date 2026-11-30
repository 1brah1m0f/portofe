import { links } from '../data'
import { ArrowUpRight } from './Icons'

export default function Recommendation({ t }) {
  const r = t.recommendation

  return (
    <section id="recommendation" aria-label={r.label} className="py-10 sm:py-14">
      <figure className="reveal relative overflow-hidden rounded-2xl border border-line bg-surface/70 p-6 sm:p-9">
        <div className="pointer-events-none absolute -bottom-28 -left-24 size-72 rounded-full bg-accent/10 blur-3xl" />
        <div className="relative flex items-center justify-between gap-4">
          <p className="text-xs font-semibold tracking-[0.16em] text-subtle uppercase">{r.title}</p>
          <span aria-hidden="true" className="font-display text-6xl leading-[0.6] font-extrabold text-accent select-none">
            ”
          </span>
        </div>
        <blockquote className="relative mt-6">
          <p className="font-display text-[1.3rem] leading-[1.45] font-semibold tracking-[-0.015em] text-balance sm:text-[1.45rem]">{r.quote}</p>
          <p className="mt-5 leading-relaxed text-muted">{r.quote2}</p>
          {r.translation && <p className="mt-5 border-l-2 border-accent/50 pl-4 text-[15px] leading-relaxed text-muted">{r.translation}</p>}
        </blockquote>
        <figcaption className="relative mt-8 flex flex-wrap items-center justify-between gap-5 border-t border-line pt-6">
          <div className="flex items-center gap-3">
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-accent font-display text-sm font-bold text-accent-fg">RI</span>
            <div>
              <p className="text-sm font-semibold">{r.name}</p>
              <p className="text-xs text-subtle">
                {r.role} · {r.context}
              </p>
            </div>
          </div>
          <a
            href={links.recommendation}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-2 text-sm font-semibold transition-colors hover:border-accent hover:text-accent"
          >
            {r.read}
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </figcaption>
      </figure>
    </section>
  )
}
