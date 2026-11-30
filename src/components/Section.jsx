// Shared section shell: a numbered kicker, a display title, then content.
export default function Section({ id, index, label, title, children }) {
  return (
    <section id={id} aria-label={label} className="scroll-mt-20 py-14 sm:py-16 lg:scroll-mt-16 lg:py-20">
      <header className="reveal mb-10">
        <Kicker index={index}>{label}</Kicker>
        {title && (
          <h2 className="mt-4 font-display text-[1.75rem] leading-[1.15] font-bold tracking-[-0.025em] text-balance sm:text-[2.15rem]">
            {title}
          </h2>
        )}
      </header>
      {children}
    </section>
  )
}

export function Kicker({ index, children, className = '' }) {
  return (
    <p className={`flex items-center gap-3 text-xs font-semibold tracking-[0.16em] text-subtle uppercase ${className}`}>
      <span className="text-accent tabular-nums">{index}</span>
      {children}
      <span className="h-px flex-1 bg-line" />
    </p>
  )
}

export function Tag({ children }) {
  return (
    <span className="inline-flex items-center rounded-full border border-line bg-surface-2/70 px-2.5 py-1 text-xs leading-none font-medium text-fg/70">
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

// Small muted meta text (dates, sources).
export const metaText = 'text-[13px] font-medium text-subtle tabular-nums'

// Row with a date column on the left and content on the right; hovering one row dims its siblings on desktop.
export function Row({ aside, children, className = '' }) {
  return (
    <li className={`reveal ${className}`}>
      <div className="group relative grid gap-2 transition-all duration-300 sm:grid-cols-8 sm:gap-6 lg:group-hover/list:opacity-50 lg:hover:opacity-100!">
        <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-xl transition lg:-inset-x-5 lg:block lg:group-hover:bg-surface/80 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)] light:lg:group-hover:shadow-sm" />
        <div className={`relative z-10 sm:col-span-2 sm:pt-0.5 ${metaText}`}>{aside}</div>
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

// Same as period(), but if it has to wrap it breaks before the dash: "May 2026 / — Present".
export function Period({ start, end, t }) {
  return (
    <>
      {formatDate(start, t)} <span className="whitespace-nowrap">— {end ? formatDate(end, t) : t.present}</span>
    </>
  )
}

// Values that differ by language are stored as { en, az }; plain strings are shared.
export function pick(value, t) {
  return value && typeof value === 'object' ? value[t.lang] ?? value.en : value
}
