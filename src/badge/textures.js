import { awards } from '../data'
import { formatDate, placeNumber } from '../utils'

// Everything printed on the badges and straps, drawn on canvas.
const FACE_W = 1024
const FACE_H = 1456
const BLUE = '#1b45f5'
const NAVY = '#0a1f8f'
const ICE = '#eaf0ff'
const SKY = '#8fb0ff'
const FONT = '"Archivo Variable", Archivo, Arial, sans-serif'

function canvas(w, h, scale = 1) {
  const c = document.createElement('canvas')
  c.width = w * scale
  c.height = h * scale
  const ctx = c.getContext('2d')
  ctx.scale(scale, scale)
  return [c, ctx]
}

function setType(ctx, size, weight = 800, stretch = 'extra-condensed') {
  ctx.font = `${weight} ${size}px ${FONT}`
  ctx.fontStretch = stretch
}

// Shrinks the type until the line fits.
function fitText(ctx, text, x, y, max, size, weight, stretch) {
  let s = size
  setType(ctx, s, weight, stretch)
  while (ctx.measureText(text).width > max && s > 20) {
    s -= 2
    setType(ctx, s, weight, stretch)
  }
  ctx.fillText(text, x, y)
}

function wrap(ctx, text, max) {
  const lines = ['']
  text.split(' ').forEach((w) => {
    const next = lines.at(-1) ? `${lines.at(-1)} ${w}` : w
    if (ctx.measureText(next).width > max && lines.at(-1)) lines.push(w)
    else lines[lines.length - 1] = next
  })
  return lines
}

const plain = (s) => s.replace(/[“”]/g, '')

export function drawFront(t, photo) {
  const [c, ctx] = canvas(FACE_W, FACE_H)
  ctx.fillStyle = BLUE
  ctx.fillRect(0, 0, FACE_W, FACE_H)

  const size = 760
  ctx.save()
  ctx.beginPath()
  ctx.arc(FACE_W / 2, 190 + size / 2, size / 2, 0, Math.PI * 2)
  ctx.fillStyle = '#000'
  ctx.fill()
  ctx.clip()
  if (photo) ctx.drawImage(photo, (FACE_W - size) / 2 - 8, 182, size + 16, size + 16)
  ctx.restore()

  const [first, ...rest] = t.hero.name.split(' ')
  ctx.fillStyle = '#fff'
  fitText(ctx, first, 72, 1122, 880, 186)
  fitText(ctx, rest.join(' '), 72, 1290, 880, 186)
  ctx.fillStyle = '#d5dfff'
  fitText(ctx, `${t.hero.role}, ${t.hero.place}`, 74, 1384, 880, 54, 500, 'normal')
  return c
}

export function drawBack(t, email) {
  const [c, ctx] = canvas(FACE_W, FACE_H)
  ctx.fillStyle = ICE
  ctx.fillRect(0, 0, FACE_W, FACE_H)
  ctx.fillStyle = '#000'
  fitText(ctx, t.awards.title, 72, 300, 880, 150)

  let y = 398
  awards.forEach((a) => {
    ctx.fillStyle = BLUE
    setType(ctx, 74)
    ctx.fillText(String(placeNumber(a.place)), 74, y)
    ctx.fillStyle = '#04081a'
    const item = t.awards.items[a.id]
    const date = formatDate(a.date, t)
    setType(ctx, 40, 500, 'normal')
    const dw = ctx.measureText(date).width
    ctx.fillText(date, 952 - dw, y - 6)
    fitText(ctx, plain(item.short ?? item.title), 150, y - 6, 772 - dw, 44, 600, 'semi-condensed')
    y += 88
  })

  ctx.fillStyle = BLUE
  ctx.fillRect(0, FACE_H - 150, FACE_W, 150)
  ctx.fillStyle = '#fff'
  fitText(ctx, email, 72, FACE_H - 56, 880, 62, 600, 'semi-condensed')
  return c
}

// Paper, numeral, text. Photo badges use the paper colour for the strip under the photo.
const LOOK = {
  netty: [BLUE, '#fff', '#fff'],
  healthtech: [SKY, '#000', '#04081a'],
  humancities: [ICE, BLUE, '#04081a'],
  replit: ['#fff', '#000', '#04081a'],
  gamejam: [NAVY, SKY, '#fff'],
  farm2tour: [ICE, BLUE, '#04081a'],
  rccode: [NAVY, '#fff', '#fff'],
  azcon: [BLUE, '#fff', '#fff'],
  gencvizyon: [SKY, NAVY, '#04081a'],
  ai4cyber: ['#fff', BLUE, '#04081a'],
}

// Where to centre the crop of each photo (0 to 1).
const FOCUS = { farm2tour: [0.48, 0.42], azcon: [0.5, 0.62], gencvizyon: [0.5, 0.62], ai4cyber: [0.45, 0.35], gamejam: [0.55, 0.5] }

export function drawAwardFront(a, t, photo) {
  const [c, ctx] = canvas(FACE_W, FACE_H, 0.5)
  const [paper, ink, text] = LOOK[a.id] ?? [ICE, BLUE, '#04081a']
  const item = t.awards.items[a.id]
  ctx.fillStyle = paper
  ctx.fillRect(0, 0, FACE_W, FACE_H)

  if (photo) {
    const h = 900
    const [fx, fy] = FOCUS[a.id] ?? [0.5, 0.5]
    const s = Math.max(FACE_W / photo.width, h / photo.height)
    const sw = FACE_W / s
    const sh = h / s
    const sx = Math.max(0, Math.min(photo.width - sw, photo.width * fx - sw / 2))
    const sy = Math.max(0, Math.min(photo.height - sh, photo.height * fy - sh / 2))
    ctx.drawImage(photo, sx, sy, sw, sh, 0, 0, FACE_W, h)
    ctx.fillStyle = ink
    setType(ctx, 460)
    ctx.fillText(String(placeNumber(a.place)), 64, 1290)
    ctx.fillStyle = text
    setType(ctx, 66, 650, 'semi-condensed')
    const lines = wrap(ctx, plain(item.short ?? item.title), 640)
    lines.forEach((l, i) => ctx.fillText(l, 312, 1012 + i * 72))
    setType(ctx, 46, 500, 'normal')
    ctx.fillText(formatDate(a.date, t), 312, 1012 + lines.length * 72 + 6)
    ctx.fillText(t.awards.places[a.place], 72, 1386)
  } else {
    ctx.fillStyle = ink
    setType(ctx, 1080)
    ctx.fillText(String(placeNumber(a.place)), 40, 1010)
    ctx.fillStyle = text
    setType(ctx, 84, 650, 'semi-condensed')
    const lines = wrap(ctx, plain(item.short ?? item.title), 880)
    lines.forEach((l, i) => ctx.fillText(l, 72, 1160 + i * 90))
    setType(ctx, 50, 500, 'normal')
    ctx.fillText(formatDate(a.date, t), 72, 1386)
    const p = t.awards.places[a.place]
    ctx.fillText(p, 952 - ctx.measureText(p).width, 1386)
  }
  return c
}

export function drawAwardBack(a, t) {
  const [c, ctx] = canvas(FACE_W, FACE_H, 0.5)
  const item = t.awards.items[a.id]
  ctx.fillStyle = '#04081a'
  ctx.fillRect(0, 0, FACE_W, FACE_H)
  ctx.fillStyle = '#fff'
  setType(ctx, 118, 750, 'condensed')
  const lines = wrap(ctx, plain(item.title), 880)
  lines.forEach((l, i) => ctx.fillText(l, 72, 330 + i * 124))
  ctx.fillStyle = SKY
  setType(ctx, 60, 500, 'normal')
  wrap(ctx, item.org, 880).forEach((l, i) => ctx.fillText(l, 72, 330 + lines.length * 124 + 20 + i * 76))
  ctx.fillText(`${t.awards.places[a.place]}, ${formatDate(a.date, t)}`, 72, 1380)
  return c
}

// Strap colour, border, lettering.
export const STRAPS = [
  ['#3f68ff', NAVY, '#fff'],
  ['#eaf0ff', '#b8c9f7', BLUE],
  [NAVY, '#3f68ff', '#fff'],
  ['#8fb0ff', '#5f86ea', '#04081a'],
]

export function drawStrap(cloth, border, ink) {
  const [c, ctx] = canvas(128, 1024)
  ctx.fillStyle = cloth
  ctx.fillRect(0, 0, 128, 1024)
  ctx.fillStyle = border
  ctx.fillRect(0, 0, 12, 1024)
  ctx.fillRect(116, 0, 12, 1024)
  ctx.translate(64, 512)
  ctx.rotate(Math.PI / 2)
  ctx.fillStyle = ink
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  setType(ctx, 80, 800, 'semi-condensed')
  ctx.fillText('1brah1m0f', 0, 6)
  return c
}
