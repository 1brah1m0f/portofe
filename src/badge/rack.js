import { CylinderGeometry, Mesh } from 'three'
import { awards as list } from '../data'
import { createKit, Lanyard, STEP, W } from './lanyard'
import { createStage, listen } from './stage'
import { drawAwardBack, drawAwardFront, drawStrap, STRAPS } from './textures'

// Ten award badges on one rail. Pulling the rail moves the hooks; the badges follow on their own.
const GAP = 3.55
const HEIGHT = 6.7
// Photo badges hang between the plain ones; the list under the rack is in date order.
const ORDER = ['netty', 'azcon', 'healthtech', 'farm2tour', 'humancities', 'gencvizyon', 'replit', 'ai4cyber', 'rccode', 'gamejam']
const rank = (a) => (ORDER.indexOf(a.id) + 1 || 99)
const awards = [...list].sort((a, b) => rank(a) - rank(b))

export function createRack(canvas, { photos, onCursor, onEdge, still }) {
  let viewW = 10
  let pos = 0
  let vel = 0
  let goal = null
  let hold = null
  const badges = []
  const limits = () => {
    const pad = Math.max(0.35, (viewW - Math.min(viewW, (HEIGHT * 1280) / canvas.clientHeight)) / 2)
    const min = viewW / 2 - pad - W / 2
    const max = (awards.length - 1) * GAP - min
    return [min, Math.max(min, max)]
  }
  const near = (b, i) => Math.abs(i * GAP - pos) < viewW / 2 + 5

  const stage = createStage(canvas, {
    update() {
      const [min, max] = limits()
      if (hold) {
        const next = pos + (hold.want - pos) * 0.35
        vel = vel * 0.8 + ((next - pos) / STEP) * 0.2
        pos = next
      } else if (goal !== null) {
        vel += ((goal - pos) * 60 - vel * 14) * STEP
        pos += vel * STEP
        if (Math.abs(goal - pos) < 0.004 && Math.abs(vel) < 0.02) goal = null
      } else {
        vel *= 0.982
        const past = pos < min ? min - pos : pos > max ? max - pos : 0
        vel += (past * 90 - (past ? vel * 10 : 0)) * STEP
        pos += vel * STEP
        if (Math.abs(vel) < 0.01 && !past) vel = 0
      }
      badges.forEach((b, i) => {
        const x = i * GAP - pos
        const on = near(b, i)
        if (on && !b.group.visible) {
          b.anchor.x = x
          b.rest()
        }
        b.group.visible = on
        b.anchor.x = x
        if (on) b.step()
      })
    },
    draw() {
      badges.forEach((b) => b.group.visible && b.pose())
      const [min, max] = limits()
      onEdge(pos <= min + 0.1, pos >= max - 0.1)
    },
    moving: () => Boolean(hold) || goal !== null || vel !== 0 || badges.some((b) => b.group.visible && b.moving),
    resize({ aspect, first }) {
      viewW = HEIGHT * aspect
      const [min, max] = limits()
      pos = first ? (still ? min : min - 5) : Math.max(min, Math.min(max, pos))
      if (first && !still) goal = min
      rail.position.y = HEIGHT / 2 - 0.42
      badges.forEach((b, i) => {
        b.anchor.set(i * GAP - pos, HEIGHT / 2 - 0.34, 0)
        b.rest()
        b.group.visible = near(b, i)
      })
      return HEIGHT
    },
  })

  const kit = createKit(stage.renderer)
  const rail = new Mesh(new CylinderGeometry(0.085, 0.085, 200, 20), kit.metal)
  rail.rotation.z = Math.PI / 2
  stage.scene.add(rail)
  awards.forEach((a, i) => {
    const b = new Lanyard(kit, { nodes: 5, length: 0.72, spread: 0.02, fold: 0.13, strap: drawStrap(...STRAPS[i % STRAPS.length]), strapRepeat: 0.35 })
    badges.push(b)
    stage.scene.add(b.group)
  })

  const unit = () => HEIGHT / canvas.clientHeight
  const at = (e) => stage.aim(e).intersectObjects(badges.filter((b) => b.group.visible).map((b) => b.body))[0]?.object.userData.lanyard
  let mouseX = null
  const release = (e) => {
    if (!hold) return
    if (!hold.moved && e.type === 'pointerup') {
      const b = at(e)
      if (b) b.flips += 1
    }
    if (!hold.moved) vel = 0
    hold = null
    onCursor('grab')
    stage.wake()
  }
  const unlisten = listen(canvas, {
    pointerdown(e) {
      if (e.button) return
      hold = { x: e.clientX, from: pos, want: pos, moved: false }
      goal = null
      canvas.setPointerCapture(e.pointerId)
      onCursor('grabbing')
      stage.wake()
    },
    pointermove(e) {
      if (hold) {
        const dx = e.clientX - hold.x
        if (Math.abs(dx) > 6) hold.moved = true
        const [min, max] = limits()
        let want = hold.from - dx * unit()
        if (want < min) want = min - (min - want) * 0.35
        if (want > max) want = max + (want - max) * 0.35
        hold.want = want
        stage.wake()
      } else if (e.pointerType === 'mouse') {
        // Brushing past a badge with the mouse nudges it.
        const dx = mouseX === null ? 0 : e.clientX - mouseX
        mouseX = e.clientX
        const b = Math.abs(dx) > 2 && at(e)
        if (b) {
          b.push(Math.max(-0.05, Math.min(0.05, dx * 0.0016)))
          stage.wake()
        }
      }
    },
    pointerleave() {
      mouseX = null
    },
    pointerup: release,
    pointercancel: release,
    wheel(e) {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return
      e.preventDefault()
      const [min, max] = limits()
      goal = Math.max(min, Math.min(max, (goal ?? pos) + e.deltaX * unit()))
      stage.wake()
    },
  })

  return {
    setContent(t) {
      awards.forEach((a, i) => badges[i].print(drawAwardFront(a, t, photos[a.id]), drawAwardBack(a, t)))
      stage.start()
      stage.paint()
    },
    move(dir) {
      const [min, max] = limits()
      const page = Math.max(1, Math.floor(viewW / GAP) - 1) * GAP
      goal = Math.max(min, Math.min(max, (goal ?? pos) + dir * page))
      stage.wake()
    },
    dispose() {
      unlisten()
      stage.dispose()
    },
  }
}
