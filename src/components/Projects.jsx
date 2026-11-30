import { useState } from 'react'
import { links, projects } from '../data'
import { ArrowUpRight, Github, Play, Users } from './Icons'
import Section, { Tags, formatDate, period } from './Section'

// Projects with only a year have no `end` key at all.
const when = (project, t) => (project.end === undefined ? formatDate(project.start, t) : period(project.start, project.end, t))

function Links({ project, p }) {
  const items = [
    project.live && { href: project.live, label: p.live, Icon: ArrowUpRight },
    project.video && { href: project.video, label: p.video, Icon: Play },
    project.code && { href: project.code, label: p.code, Icon: Github },
  ].filter(Boolean)
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium">
      {items.map(({ href, label, Icon }) => (
        <li key={label}>
          <a href={href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-fg/90 transition-colors hover:text-accent">
            <Icon className="size-3.5" />
            {label}
          </a>
        </li>
      ))}
    </ul>
  )
}

// Long descriptions are clamped on phones with a "Read more" toggle; always shown in full on larger screens.
function Description({ text, p, className = '' }) {
  const [open, setOpen] = useState(false)
  const long = text.length > 220
  return (
    <div className={className}>
      <p className={`leading-relaxed text-muted ${long && !open ? 'line-clamp-4 sm:line-clamp-none' : ''}`}>{text}</p>
      {long && (
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className="mt-1.5 text-sm font-semibold text-accent sm:hidden"
        >
          {open ? p.readLess : p.readMore}
        </button>
      )}
    </div>
  )
}

function Meta({ project, t, p }) {
  return (
    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] font-medium text-subtle tabular-nums">
      <span>{when(project, t)}</span>
      {project.end === null && (
        <span className="inline-flex items-center gap-1.5 text-emerald-500">
          <span className="size-1.5 rounded-full bg-emerald-500" />
          {p.active}
        </span>
      )}
      {project.team && (
        <span className="inline-flex items-center gap-1">
          <Users className="size-3" />
          {p.team}
        </span>
      )}
    </p>
  )
}

function Shot({ project, title, className = '' }) {
  const Frame = project.live ? 'a' : 'div'
  const frameProps = project.live ? { href: project.live, target: '_blank', rel: 'noreferrer', 'aria-label': title } : {}
  return (
    <Frame {...frameProps} className={`block overflow-hidden rounded-xl border border-line bg-surface-2 ${className}`}>
      <img
        src={project.image}
        alt={title}
        loading="lazy"
        width="1280"
        height="800"
        className="size-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
      />
    </Frame>
  )
}

function Featured({ project, t, p }) {
  const item = p.items[project.id]
  return (
    <article className="reveal group overflow-hidden rounded-2xl border border-line bg-surface/70 transition-colors hover:border-subtle/50">
      <div className="p-2">
        <Shot project={project} title={item.title} className="aspect-[16/9]" />
      </div>
      <div className="px-5 pt-4 pb-6 sm:px-7 sm:pb-7">
        <Meta project={project} t={t} p={p} />
        <h3 className="mt-3 flex items-center gap-3 font-display text-[1.75rem] leading-none font-bold tracking-[-0.035em]">
          {item.title}
          <span className="rounded-full border border-accent/40 px-2 py-0.5 font-sans text-[11px] font-semibold tracking-normal text-accent">{p.featured}</span>
        </h3>
        <Description text={item.desc} p={p} className="mt-4 text-[15px]" />
        <ul className="mt-5 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
          {item.highlights.map((h) => (
            <li key={h} className="flex gap-2.5">
              <span className="mt-[0.55em] size-1 shrink-0 rounded-full bg-accent" />
              {h}
            </li>
          ))}
        </ul>
        <Tags items={project.tags} className="mt-6" />
        <div className="mt-6 border-t border-line pt-5">
          <Links project={project} p={p} />
        </div>
      </div>
    </article>
  )
}

function Compact({ project, t, p }) {
  const item = p.items[project.id]
  return (
    <li className="reveal">
      <article className="group grid gap-4 transition-opacity duration-300 sm:grid-cols-8 sm:gap-6 lg:group-hover/list:opacity-50 lg:hover:opacity-100!">
        <Shot project={project} title={item.title} className="aspect-[16/10] sm:order-1 sm:col-span-3 sm:mt-1" />
        <div className="sm:order-2 sm:col-span-5">
          <Meta project={project} t={t} p={p} />
          <h3 className="mt-2 font-display text-lg leading-snug font-bold tracking-[-0.02em] transition-colors group-hover:text-accent">{item.title}</h3>
          <Description text={item.desc} p={p} className="mt-2 text-sm" />
          <Tags items={project.tags} className="mt-4" />
          <div className="mt-4">
            <Links project={project} p={p} />
          </div>
        </div>
      </article>
    </li>
  )
}

export default function Projects({ t }) {
  const p = t.projects
  const featured = projects.filter((x) => x.featured)
  const rest = projects.filter((x) => !x.featured)

  return (
    <Section id="projects" index="03" label={p.label} title={p.title}>
      <div className="space-y-6">
        {featured.map((project) => (
          <Featured key={project.id} project={project} t={t} p={p} />
        ))}
      </div>

      <ul className="group/list mt-14 space-y-12">
        {rest.map((project) => (
          <Compact key={project.id} project={project} t={t} p={p} />
        ))}
      </ul>

      <a
        href={`${links.github}?tab=repositories`}
        target="_blank"
        rel="noreferrer"
        className="reveal group mt-12 inline-flex items-center gap-2 border-b border-line pb-1 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
      >
        <Github className="size-4" />
        {p.more}
        <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </a>
    </Section>
  )
}
