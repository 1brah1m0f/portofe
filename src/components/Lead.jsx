import { useEffect, useRef, useState } from 'react'

const PHOTOS = {
  seasentry: ['/projects/seasentry.webp', 1394, 864],
  farm2tour: ['/press/farm2tour.webp', 1600, 1200],
  shanghai: ['/shikhi.png', 520, 520],
  aws: ['/press/aws.webp', 1600, 1200],
  diploma: ['/diploma.jpg', 1220, 1734],
}

// A paragraph whose underlined words hold photos: they follow the mouse, or open below on touch and keyboard.
export default function Lead({ t }) {
  const [near, setNear] = useState(false)
  const [hover, setHover] = useState(null)
  const [pinned, setPinned] = useState(null)
  const box = useRef(null)
  const float = useRef(null)

  useEffect(() => {
    const io = new IntersectionObserver((entries) => entries.some((e) => e.isIntersecting) && setNear(true), { rootMargin: '400px' })
    io.observe(box.current)
    return () => io.disconnect()
  }, [])

  const follow = (e) => {
    if (e.pointerType !== 'mouse' || !float.current) return
    const w = float.current.offsetWidth
    const h = float.current.offsetHeight
    const x = Math.max(12, Math.min(window.innerWidth - w - 12, e.clientX - w * 0.35))
    const y = e.clientY + 28 + h > window.innerHeight ? e.clientY - h - 28 : e.clientY + 28
    float.current.style.translate = `${x}px ${Math.max(76, y)}px`
  }

  return (
    <section className="wrap lead" ref={box}>
      <p onPointerMove={follow}>
        {t.lead.map((part) =>
          typeof part === 'string' ? (
            part
          ) : (
            <button
              key={part[1]}
              type="button"
              aria-expanded={pinned === part[1]}
              aria-controls="lead-photo"
              onPointerEnter={(e) => e.pointerType === 'mouse' && setHover(part[1])}
              onPointerLeave={() => setHover(null)}
              onClick={() => {
                if (!hover) setPinned(pinned === part[1] ? null : part[1])
              }}
            >
              {part[0]}
            </button>
          ),
        )}
      </p>
      <div id="lead-photo" aria-live="polite">
        {pinned && (
          <figure className={`lead-photo is-${pinned}`}>
            <img src={PHOTOS[pinned][0]} width={PHOTOS[pinned][1]} height={PHOTOS[pinned][2]} alt="" />
            <figcaption>{t.peeks[pinned]}</figcaption>
          </figure>
        )}
      </div>
      <div className="lead-float" ref={float} aria-hidden="true">
        {near &&
          Object.entries(PHOTOS).map(([id, [src, w, h]]) => (
            <img key={id} src={src} width={w} height={h} alt="" className={`is-${id} ${hover === id ? 'on' : ''}`} />
          ))}
      </div>
    </section>
  )
}
