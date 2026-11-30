// Shared section shell: a numbered mono label, a serif title, then content.
export default function Section({ id, index, label, title, children }) {
  return (
    <section id={id} aria-label={label} className="scroll-mt-20 py-14 sm:py-16 lg:scroll-mt-16 lg:py-20">
      <header className="reveal mb-10">
        <p className="flex items-center gap-3 font-mono text-xs tracking-[0.18em] text-subtle uppercase">
          <span className="text-accent">{index}</span>
          {label}
          <span className="h-px flex-1 bg-line" />
        </p>
        {title && <h2 className="mt-5 font-serif text-[2.1rem] leading-[1.1] tracking-tight text-balance sm:text-[2.6rem]">{title}</h2>}
      </header>
      {children}
    </section>
  )
}

export function Tag({ children }) {
  return (
    <span className="inline-flex items-center rounded-full bg-accent/10 px-2.5 py-1 font-mono text-[11.5px] leading-none font-medium text-accent">
      {children}
    </span>
  )
}

export function Tags({ items, className = '' }) {
  return (
    <ul className={`flex flex-wrap gap-1.5 ${className}`}>
      {items.map((tag) => (
        <li key={tag}>
          <Tag>{tag}</Tag>
        </li>
      ))}
    </ul>
  )
}

// Row with a date column on the left and content on the right; hovering one row dims its siblings on desktop.
export function Row({ aside, children, className = '' }) {
  return (
    <li className={`reveal ${className}`}>
      <div className="group relative grid gap-2 transition-all duration-300 sm:grid-cols-8 sm:gap-6 lg:group-hover/list:opacity-50 lg:hover:opacity-100!">
        <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-xl transition lg:-inset-x-5 lg:block lg:group-hover:bg-surface/80 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)] light:lg:group-hover:shadow-sm" />
        <div className="relative z-10 mt-1 font-mono text-xs tracking-wide text-subtle uppercase sm:col-span-2">{aside}</div>
        <div className="relative z-10 sm:col-span-6">{children}</div>
      </div>
    </li>
  )
}

export function RowList({ children, className = '' }) {
  return <ol className={`group/list space-y-12 ${className}`}>{children}</ol>
}

// 'YYYY' → 2026, 'YYYY-MM' → May 2026, 'YYYY-MM-DD' → 23 May 2026
export function formatDate(value, t) {
  const [y, m, d] = value.split('-')
  if (!m) return y
  const month = t.months[Number(m) - 1]
  return d ? `${Number(d)} ${month} ${y}` : `${month} ${y}`
}

export function period(start, end, t) {
  return `${formatDate(start, t)} — ${end ? formatDate(end, t) : t.present}`
}

// Values that differ by language are stored as { en, az }; plain strings are shared.
export function pick(value, t) {
  return value && typeof value === 'object' ? value[t.lang] ?? value.en : value
}
