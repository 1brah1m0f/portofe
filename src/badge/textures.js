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

// Paper, numeral, text, second colour of the drawing.
const LOOK = {
  netty: [BLUE, '#fff', '#fff', SKY],
  healthtech: [SKY, '#04081a', '#04081a', '#fff'],
  humancities: [ICE, BLUE, '#04081a', SKY],
  replit: ['#04081a', '#fff', '#fff', '#3f68ff'],
  gamejam: [NAVY, SKY, '#fff', '#fff'],
  farm2tour: [ICE, NAVY, '#04081a', BLUE],
  rccode: [BLUE, '#fff', '#fff', SKY],
  azcon: ['#fff', '#04081a', '#04081a', BLUE],
  gencvizyon: [SKY, NAVY, '#04081a', '#fff'],
  ai4cyber: [NAVY, '#fff', '#fff', '#3f68ff'],
}

const disc = (c, x, y, r) => {
  c.beginPath()
  c.arc(x, y, r, 0, Math.PI * 2)
}
const path = (c, pts, close) => {
  c.beginPath()
  pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)))
  if (close) c.closePath()
}

// One drawing per competition, about 1024 wide, between y 170 (below the slot) and 900.
const DRAW = {
  // The internet, as a globe.
  netty(c, ink, two) {
    c.lineWidth = 20
    disc(c, 512, 545, 330)
    c.fillStyle = two
    c.fill()
    c.save()
    c.clip()
    c.strokeStyle = BLUE
    ;[-190, 0, 190].forEach((d) => {
      c.beginPath()
      c.ellipse(512, 545 + d * 1.25, 380, 70, 0, 0, Math.PI * 2)
      c.stroke()
    })
    ;[110, 250].forEach((r) => {
      c.beginPath()
      c.ellipse(512, 545, r, 330, 0, 0, Math.PI * 2)
      c.stroke()
    })
    c.restore()
    path(c, [[600, 560], [890, 690], [765, 735], [835, 860], [770, 895], [700, 770], [620, 860]], true)
    c.fillStyle = ink
    c.strokeStyle = BLUE
    c.lineWidth = 22
    c.stroke()
    c.fill()
  },
  // A heartbeat across the whole badge.
  healthtech(c, ink, two) {
    c.fillStyle = two
    c.fillRect(400, 270, 224, 560)
    c.fillRect(232, 438, 560, 224)
    path(c, [[-40, 550], [230, 550], [310, 430], [400, 720], [510, 290], [610, 660], [680, 550], [1064, 550]])
    c.strokeStyle = ink
    c.lineWidth = 40
    c.stroke()
  },
  // A street of houses with a person as tall as them.
  humancities(c, ink, two) {
    ;[[40, 520, 180], [240, 340, 170], [650, 430, 160], [830, 270, 160]].forEach(([x, y, w], i) => {
      c.fillStyle = i % 2 ? ink : two
      c.fillRect(x, y, w, 900 - y)
      c.fillStyle = ICE
      for (let a = y + 50; a < 830; a += 95) for (let b = 0; b < 2; b++) c.fillRect(x + w * (0.2 + b * 0.36), a, w * 0.22, 46)
    })
    c.fillStyle = '#04081a'
    disc(c, 530, 330, 76)
    c.fill()
    c.beginPath()
    c.roundRect(440, 430, 180, 470, [90, 90, 0, 0])
    c.fill()
  },
  // A prompt waiting for input.
  replit(c, ink, two) {
    path(c, [[180, 300], [470, 560], [180, 820]])
    c.strokeStyle = two
    c.lineWidth = 120
    c.lineJoin = 'miter'
    c.stroke()
    c.fillStyle = ink
    c.fillRect(530, 750, 330, 120)
  },
  gamejam(c, ink, two) {
    c.fillStyle = ink
    c.beginPath()
    c.roundRect(110, 340, 804, 450, 210)
    c.fill()
    c.fillStyle = NAVY
    c.fillRect(268, 465, 76, 212)
    c.fillRect(200, 533, 212, 76)
    disc(c, 690, 620, 52)
    c.fill()
    c.fillStyle = two
    disc(c, 800, 520, 52)
    c.fill()
  },
  // Furrows running to the horizon.
  farm2tour(c, ink, two) {
    c.fillStyle = two
    disc(c, 690, 470, 170)
    c.fill()
    c.fillStyle = ink
    c.fillRect(0, 500, 1024, 400)
    c.strokeStyle = ICE
    c.lineWidth = 26
    for (let i = -6; i <= 6; i++) {
      path(c, [[512 + i * 34, 500], [512 + i * 230, 910]])
      c.stroke()
    }
  },
  rccode(c, ink, two) {
    c.textAlign = 'center'
    setType(c, 700, 700, 'normal')
    c.fillStyle = two
    c.fillText('{', 250, 770)
    c.fillText('}', 774, 770)
    c.fillStyle = ink
    c.fillText(';', 512, 730)
    c.textAlign = 'left'
  },
  // Three lines of a transport map.
  azcon(c, ink, two) {
    c.lineWidth = 58
    c.lineJoin = 'round'
    ;[
      [SKY, [[-40, 740], [300, 740], [560, 480], [560, 250], [1064, 250]]],
      [ink, [[-40, 400], [260, 400], [700, 840], [1064, 840]]],
      [two, [[160, 940], [160, 610], [420, 350], [800, 350], [800, 940]]],
    ].forEach(([col, pts]) => {
      path(c, pts)
      c.strokeStyle = col
      c.stroke()
    })
    c.lineWidth = 22
    ;[[430, 610], [600, 740], [280, 490], [800, 600]].forEach(([x, y]) => {
      disc(c, x, y, 50)
      c.fillStyle = '#fff'
      c.fill()
      c.strokeStyle = '#04081a'
      c.stroke()
    })
  },
  // Vision.
  gencvizyon(c, ink, two) {
    c.beginPath()
    c.moveTo(60, 560)
    c.quadraticCurveTo(512, 60, 964, 560)
    c.quadraticCurveTo(512, 1060, 60, 560)
    c.fillStyle = two
    c.fill()
    ;[[ink, 215], [SKY, 140], [ink, 78]].forEach(([col, r]) => {
      disc(c, 512, 560, r)
      c.fillStyle = col
      c.fill()
    })
    c.fillStyle = '#fff'
    disc(c, 590, 480, 34)
    c.fill()
  },
  ai4cyber(c, ink, two) {
    c.beginPath()
    c.moveTo(512, 230)
    c.quadraticCurveTo(680, 330, 840, 330)
    c.quadraticCurveTo(850, 740, 512, 900)
    c.quadraticCurveTo(174, 740, 184, 330)
    c.quadraticCurveTo(344, 330, 512, 230)
    c.fillStyle = two
    c.fill()
    c.fillStyle = ink
    disc(c, 512, 510, 92)
    c.fill()
    path(c, [[470, 540], [554, 540], [590, 740], [434, 740]], true)
    c.fill()
  },
}

export function drawAwardFront(a, t) {
  const [c, ctx] = canvas(FACE_W, FACE_H, 0.5)
  const [paper, ink, text, two] = LOOK[a.id] ?? [ICE, BLUE, '#04081a', SKY]
  const item = t.awards.items[a.id]
  ctx.fillStyle = paper
  ctx.fillRect(0, 0, FACE_W, FACE_H)
  ctx.save()
  DRAW[a.id]?.(ctx, ink, two)
  ctx.restore()

  ctx.fillStyle = paper
  ctx.fillRect(0, 900, FACE_W, 556)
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

// The laptop's deck: an Azerbaijani keyboard and the trackpad. 9.5 x 6.4 units.
const KEYS = [
  [['esc', 1.5], ...Array.from({ length: 12 }, (_, i) => [`F${i + 1}`, 1]), ['', 1]],
  [...'`1234567890-='].map((k) => [k, 1]).concat([['⌫', 1.5]]),
  [['tab', 1.5], ...[...'QÜERTYUİOPÖĞ'].map((k) => [k, 1]), ['\\', 1]],
  [['caps', 1.75], ...[...'ASDFGHJKLIƏ'].map((k) => [k, 1]), ['enter', 1.75]],
  [['shift', 2.25], ...[...'ZXCVBNMÇŞ.'].map((k) => [k, 1]), ['shift', 2.25]],
  [['fn', 1], ['ctrl', 1], ['alt', 1], ['cmd', 1.25], ['', 5], ['cmd', 1.25], ['alt', 1], ['◀', 1], ['▲▼', 1], ['▶', 1]],
]

export function drawKeyboard() {
  const [c, ctx] = canvas(1520, 1024)
  ctx.fillStyle = '#070a18'
  ctx.beginPath()
  ctx.roundRect(60, 40, 1400, 560, 26)
  ctx.fill()
  const unit = 1372 / 14.5
  let y = 54
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  KEYS.forEach((row, r) => {
    const h = r ? 96 : 56
    let x = 74
    row.forEach(([k, w]) => {
      ctx.fillStyle = '#1a2142'
      ctx.beginPath()
      ctx.roundRect(x + 4, y + 4, w * unit - 8, h - 8, 10)
      ctx.fill()
      ctx.fillStyle = '#d5defb'
      setType(ctx, k.length > 1 ? 19 : 32, 500, 'normal')
      ctx.fillText(k, x + (w * unit) / 2, y + h / 2 + 1)
      x += w * unit
    })
    y += h
  })
  ctx.strokeStyle = 'rgba(5, 8, 26, 0.55)'
  ctx.lineWidth = 4
  ctx.beginPath()
  ctx.roundRect(485, 640, 550, 350, 22)
  ctx.stroke()
  ctx.fillStyle = 'rgba(255, 255, 255, 0.05)'
  ctx.fill()
  return c
}

export function drawShadow() {
  const [c, ctx] = canvas(256, 256)
  const g = ctx.createRadialGradient(128, 128, 20, 128, 128, 126)
  g.addColorStop(0, 'rgba(4, 8, 26, 0.62)')
  g.addColorStop(0.45, 'rgba(4, 8, 26, 0.34)')
  g.addColorStop(1, 'rgba(4, 8, 26, 0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 256, 256)
  return c
}

export function drawSpill() {
  const [c, ctx] = canvas(128, 128)
  const g = ctx.createRadialGradient(64, -30, 10, 64, -30, 150)
  g.addColorStop(0, '#fff')
  g.addColorStop(0.55, '#555')
  g.addColorStop(1, '#000')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 128, 128)
  return c
}
