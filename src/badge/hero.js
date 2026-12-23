import { Plane, Vector3 } from 'three'
import { createKit, Lanyard } from './lanyard'
import { createStage, listen } from './stage'
import { drawBack, drawFront, drawStrap } from './textures'

// The big badge at the top of the page: drag it, let go, tap to flip.
export function createHero(canvas, { photo, onCursor, still }) {
  let badge
  const stage = createStage(canvas, {
    update: () => !still && badge.step(),
    draw: () => badge.pose(),
    moving: () => !still && badge.moving,
    resize({ w, aspect, first }) {
      const wide = w > 900
      const height = wide ? 7.7 : 7.2
      const x = height * aspect * (wide ? 0.27 : 0.14)
      const dx = x - badge.anchor.x
      badge.anchor.set(x, height / 2 + 1.2, 0)
      badge.length = wide ? 2.75 : 2.3
      if (first || still) badge.rest()
      else badge.shift(dx)
      if (first && !still) {
        // Arrive already swinging.
        badge.pts.forEach((q, i) => {
          q.p.x += (i / badge.n) * 2.6
          q.p.y += (i / badge.n) ** 2 * 1.2
          q.o.copy(q.p)
        })
      }
      return height
    },
  })
  const kit = createKit(stage.renderer)
  badge = new Lanyard(kit, { strap: drawStrap('#3f68ff', '#0a1f8f', '#fff'), yaw: still ? 0 : -1.4 })
  stage.scene.add(badge.group)

  const plane = new Plane(new Vector3(0, 0, 1), 0)
  const hit = new Vector3()
  const over = (e) => !e.target.closest('a, button') && stage.aim(e).intersectObject(badge.body).length > 0
  const host = canvas.parentElement
  let grab = null
  let hover = false

  const flip = () => {
    badge.flips += 1
    if (still) {
      badge.yaw = badge.flips * Math.PI
      stage.paint()
    } else stage.wake()
  }
  const release = (e) => {
    if (!grab) return
    if (!grab.moved && e.type === 'pointerup') flip()
    grab = null
    hover = false
    badge.dragTo = null
    onCursor('')
    stage.wake()
  }
  const unlisten = listen(host, {
    pointerdown(e) {
      if (e.button || !over(e) || !stage.aim(e).ray.intersectPlane(plane, hit)) return
      grab = { x: e.clientX, y: e.clientY, off: badge.tip.p.clone().sub(hit), moved: false }
      if (!still) badge.dragTo = badge.tip.p.clone()
      host.setPointerCapture(e.pointerId)
      onCursor('grabbing')
      stage.wake()
    },
    pointermove(e) {
      if (grab) {
        if (badge.dragTo && stage.aim(e).ray.intersectPlane(plane, hit)) badge.dragTo.copy(hit).add(grab.off)
        if (Math.hypot(e.clientX - grab.x, e.clientY - grab.y) > 6) grab.moved = true
        stage.wake()
      } else if (e.pointerType === 'mouse') {
        const now = over(e)
        if (now !== hover) onCursor(now ? 'grab' : '')
        hover = now
      }
    },
    pointerup: release,
    pointercancel: release,
  })

  return {
    setContent(t, email) {
      badge.print(drawFront(t, photo), drawBack(t, email))
      stage.start()
      stage.paint()
    },
    flip,
    dispose() {
      unlisten()
      stage.dispose()
    },
  }
}
