import { useState } from 'react'
import { links } from '../data'

export default function Contact({ t }) {
  const c = t.contact
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(links.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${links.email}`
    }
  }
  return (
    <footer id="contact" className="contact">
      <div className="wrap">
        <h2>{c.title}</h2>
        <p>{c.text}</p>
        <a className="mail" href={`mailto:${links.email}`}>
          {links.email}
        </a>
        <div className="actions">
          <button type="button" className="btn dark" onClick={copy}>
            <span aria-live="polite">{copied ? c.copied : c.copy}</span>
          </button>
          <a href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={links.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={links.instagram} target="_blank" rel="noreferrer">Instagram</a>
        </div>
        <p className="colophon">
          © {new Date().getFullYear()} {t.hero.name}. {t.footer.built}
        </p>
      </div>
    </footer>
  )
}
