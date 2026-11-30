import { useState } from 'react'
import { links } from '../data'
import { ArrowUpRight, Check, Copy } from './Icons'

export default function Contact({ t }) {
  const c = t.contact
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(links.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${links.email}`
    }
  }

  return (
    <section id="contact" aria-label={c.label} className="scroll-mt-20 py-14 sm:py-16 lg:scroll-mt-16 lg:py-20">
      <p className="reveal flex items-center gap-3 font-mono text-xs tracking-[0.18em] text-subtle uppercase">
        <span className="text-accent">08</span>
        {c.label}
        <span className="h-px flex-1 bg-line" />
      </p>
      <h2 className="reveal mt-6 font-serif text-5xl leading-[1.02] tracking-tight text-balance sm:text-6xl">{c.title}</h2>
      <p className="reveal mt-5 leading-relaxed text-muted">{c.text}</p>

      <div className="reveal mt-10 flex flex-wrap items-center gap-3">
        <a
          href={`mailto:${links.email}`}
          className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-medium text-accent-fg transition-transform hover:-translate-y-0.5"
        >
          {c.email}
          <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
        <button
          type="button"
          onClick={copyEmail}
          className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 font-mono text-sm text-muted transition-colors hover:border-subtle hover:text-fg"
        >
          {copied ? <Check className="size-4 text-emerald-500" /> : <Copy className="size-4" />}
          <span aria-live="polite">{copied ? c.copied : links.email}</span>
        </button>
      </div>

      <ul className="reveal mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm">
        {[
          ['LinkedIn', links.linkedin],
          ['GitHub', links.github],
          ['Instagram', links.instagram],
        ].map(([label, href]) => (
          <li key={label}>
            <a href={href} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-1 text-muted transition-colors hover:text-fg">
              {label}
              <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function Footer({ t }) {
  return (
    <footer className="border-t border-line py-10 text-sm text-subtle">
      <p>
        © {new Date().getFullYear()} {t.hero.name}. {t.footer.built}
      </p>
    </footer>
  )
}
