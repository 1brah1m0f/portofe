import { awards } from '../data'
import { formatDate, placeNumber } from '../utils'

// The two printed faces of the badge and the woven strap, drawn on canvas.
const FACE_W = 1024
const FACE_H = 1456
const BLUE = '#1b45f5'
const FONT = '"Archivo Variable", Archivo, Arial, sans-serif'

function canvas(w, h) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  return [c, c.getContext('2d')]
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
  fitText(ctx, first, 72, 1128, 880, 190)
  fitText(ctx, rest.join(' '), 72, 1282, 880, 190)
  ctx.fillStyle = '#d5dfff'
  fitText(ctx, `${t.hero.role}, ${t.hero.place}`, 74, 1380, 880, 56, 500, 'normal')
  return c
}

export function drawBack(t, email) {
  const [c, ctx] = canvas(FACE_W, FACE_H)
  ctx.fillStyle = '#eaf0ff'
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
    const name = item.short ?? item.title.replace(/[“”]/g, '').split(/[:,] /)[0]
    const date = formatDate(a.date, t)
    setType(ctx, 40, 500, 'normal')
    const dw = ctx.measureText(date).width
    ctx.fillText(date, 952 - dw, y - 6)
    fitText(ctx, name, 150, y - 6, 772 - dw, 44, 600, 'semi-condensed')
    y += 88
  })

  ctx.fillStyle = BLUE
  ctx.fillRect(0, FACE_H - 150, FACE_W, 150)
  ctx.fillStyle = '#fff'
  fitText(ctx, email, 72, FACE_H - 56, 880, 62, 600, 'semi-condensed')
  return c
}

export function drawStrap() {
  const [c, ctx] = canvas(128, 1024)
  ctx.fillStyle = '#3f68ff'
  ctx.fillRect(0, 0, 128, 1024)
  ctx.fillStyle = '#0a1f8f'
  ctx.fillRect(0, 0, 12, 1024)
  ctx.fillRect(116, 0, 12, 1024)
  ctx.translate(64, 512)
  ctx.rotate(Math.PI / 2)
  ctx.fillStyle = '#fff'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  setType(ctx, 80, 800, 'semi-condensed')
  ctx.fillText('1brah1m0f', 0, 6)
  return c
}
