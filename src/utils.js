// 'YYYY' → 2026, 'YYYY-MM' → May 2026, 'YYYY-MM-DD' → 23 May 2026
export function formatDate(value, t) {
  const [y, m, d] = value.split('-')
  if (!m) return y
  const month = t.months[Number(m) - 1]
  return d ? `${Number(d)} ${month} ${y}` : `${month} ${y}`
}

export function period(start, end, t) {
  return `${formatDate(start, t)} – ${end ? formatDate(end, t) : t.present}`
}

// Values that differ by language are stored as { en, az }; plain strings are shared.
export function pick(value, t) {
  return value && typeof value === 'object' ? value[t.lang] ?? value.en : value
}

export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// 'secondPrize' (RC Code) is shown with the same numeral as a 2nd place.
export const placeNumber = (place) => (place === 'secondPrize' ? 2 : place)

export const loadImage = (src) =>
  new Promise((done) => {
    const img = new Image()
    img.onload = () => done(img)
    img.onerror = () => done(null)
    img.src = src
  })

// The badges are printed on canvas, so every width of the font has to be ready first.
export const loadFonts = () =>
  Promise.all([800, 650, 500].map((w) => document.fonts.load(`${w} 80px "Archivo Variable"`, 'Şəıa')))
