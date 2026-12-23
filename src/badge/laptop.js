import {
  AdditiveBlending, CanvasTexture, CylinderGeometry, ExtrudeGeometry, Group, Matrix4, Mesh, MeshBasicMaterial,
  MeshStandardMaterial, PlaneGeometry, ShaderMaterial, Shape, ShapeGeometry, SRGBColorSpace, Texture, Vector3,
} from 'three'
import { createStage, listen } from './stage'
import { STEP } from './lanyard'
import { drawKeyboard, drawShadow, drawSpill } from './textures'

// His laptop, seen from behind first: stickers on the lid. Scrolling turns it around,
// and the screen then shows the real pages of the projects, scrolled by the same movement.
const W = 10
const D = 6.9
const SCREEN_W = 9.42
const SCREEN_H = SCREEN_W * 0.625
const BACK = { yaw: Math.PI - 0.34, tilt: 0.1, lid: 1.5, y: -3 }
const FRONT = { yaw: -0.26, tilt: 0.2, lid: 1.84, y: -2.35 }

const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v))
const smooth = (v) => v * v * (3 - 2 * v)

function rounded(w, h, r) {
  const x = w / 2
  const y = h / 2
  const s = new Shape()
  s.moveTo(-x + r, -y)
  s.lineTo(x - r, -y)
  s.absarc(x - r, -y + r, r, -Math.PI / 2, 0)
  s.lineTo(x, y - r)
  s.absarc(x - r, y - r, r, 0, Math.PI / 2)
  s.lineTo(-x + r, y)
  s.absarc(-x + r, y - r, r, Math.PI / 2, Math.PI)
  s.lineTo(-x, -y + r)
  s.absarc(-x + r, -y + r, r, Math.PI, Math.PI * 1.5)
  return s
}

// A flat slab lying on the floor, its bottom at y = 0.
function slab(w, d, h, r) {
  const b = Math.min(0.045, h / 3)
  const g = new ExtrudeGeometry(rounded(w - b * 2, d - b * 2, r), {
    depth: h - b * 2, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelSegments: 3, curveSegments: 10,
  })
  g.rotateX(-Math.PI / 2)
  g.translate(0, b, 0)
  return g
}

// Phones do not need the full size on the graphics card.
function shrink(img, w) {
  if (img.width <= w) return img
  const c = document.createElement('canvas')
  c.width = w
  c.height = Math.round((img.height * w) / img.width)
  c.getContext('2d').drawImage(img, 0, 0, c.width, c.height)
  return c
}

const face = (mesh, right, up, normal) => {
  mesh.setRotationFromMatrix(new Matrix4().makeBasis(new Vector3(...right), new Vector3(...up), new Vector3(...normal)))
  return mesh
}

export function createLaptop(canvas, { pages, stickers, glow, onCursor, onOpen, still }) {
  const n = pages.length
  const now = { turn: 0, scroll: pages.map(() => 0) }
  const want = { turn: 0, scroll: pages.map(() => 0) }
  let active = 0
  let shown = 0
  let next = 0
  let slide = 1
  let spin = 0
  let spinV = 0
  let hold = null

  const stage = createStage(canvas, {
    update() {
      const k = still ? 1 : 0.055
      now.turn += (want.turn - now.turn) * k
      now.scroll.forEach((s, i) => (now.scroll[i] = s + (want.scroll[i] - s) * k))
      if (slide >= 1 && active !== shown) {
        next = active
        slide = still ? 1 : 0
        if (still) shown = next
      }
      if (slide < 1) {
        slide = Math.min(1, slide + STEP / 0.6)
        if (slide === 1) shown = next
      }
      if (hold) spin += (hold.want - spin) * 0.2
      else {
        spinV += (-spin * 70 - spinV * 11) * STEP
        spin += spinV * STEP
      }
    },
    draw() {
      const t = smooth(clamp(now.turn))
      turn.rotation.y = BACK.yaw + (FRONT.yaw - BACK.yaw) * t + spin
      turn.position.x = 0.3 * (1 - t)
      tilt.position.y = BACK.y + (FRONT.y - BACK.y) * t
      tilt.rotation.x = BACK.tilt + (FRONT.tilt - BACK.tilt) * t
      lid.rotation.x = -(BACK.lid + (FRONT.lid - BACK.lid) * t)
      const u = screen.material.uniforms
      const moving = slide < 1
      u.a.value = maps[shown]
      u.b.value = maps[moving ? next : shown]
      u.fa.value = cover(shown)
      u.fb.value = cover(moving ? next : shown)
      u.sa.value = now.scroll[shown]
      u.sb.value = now.scroll[moving ? next : shown]
      u.dir.value = next >= shown ? 1 : -1
      u.m.value = moving ? smooth(slide) : 0
      spill.material.color.set(glow[moving ? next : shown])
      spill.material.opacity = 0.3 * t
    },
    moving: () =>
      Boolean(hold) || slide < 1 || active !== shown || Math.abs(spin) > 0.001 || Math.abs(spinV) > 0.01 ||
      Math.abs(want.turn - now.turn) > 0.0005 || want.scroll.some((s, i) => Math.abs(s - now.scroll[i]) > 0.0005),
    resize({ aspect }) {
      // Wide enough for the corners while it turns.
      return Math.max(10.8, 13 / aspect)
    },
  })

  const sheet = (img, sharp) => {
    const tx = img instanceof HTMLCanvasElement ? new CanvasTexture(img) : new Texture(img)
    tx.colorSpace = SRGBColorSpace
    tx.anisotropy = sharp ? stage.renderer.capabilities.getMaxAnisotropy() : 4
    tx.needsUpdate = true
    return tx
  }
  const small = canvas.clientWidth * Math.min(window.devicePixelRatio, 2) < 900
  const maps = pages.map((img) => sheet(small ? shrink(img, 800) : img, true))
  // How much of the page fits on the screen at once.
  const cover = (i) => Math.min(1, (0.625 * pages[i].width) / pages[i].height)

  const metal = new MeshStandardMaterial({ color: 0x222a40, metalness: 0.7, roughness: 0.44, envMapIntensity: 2.4 })
  const dark = new MeshStandardMaterial({ color: 0x05070f, metalness: 0.2, roughness: 0.5 })

  const tilt = new Group()
  const turn = new Group()
  tilt.add(turn)
  stage.scene.add(tilt)

  const base = new Mesh(slab(W, D, 0.34, 0.42), metal)
  base.position.y = -0.34
  const deck = face(new Mesh(new PlaneGeometry(9.5, 6.4), new MeshStandardMaterial({ map: sheet(drawKeyboard(), true), transparent: true, roughness: 0.62 })), [1, 0, 0], [0, 0, -1], [0, 1, 0])
  deck.position.y = 0.006
  const shadow = face(new Mesh(new PlaneGeometry(12.6, 10), new MeshBasicMaterial({ map: sheet(drawShadow()), transparent: true, depthWrite: false })), [1, 0, 0], [0, 0, -1], [0, 1, 0])
  shadow.position.y = -0.36
  const hinge = new Mesh(new CylinderGeometry(0.11, 0.11, 7.6, 16), dark)
  hinge.rotation.z = Math.PI / 2
  hinge.position.set(0, 0.03, -D / 2 + 0.12)

  const lid = new Group()
  lid.position.set(0, 0.05, -D / 2 + 0.1)
  const shell = new Mesh(slab(W, D, 0.15, 0.42), metal)
  shell.position.z = D / 2
  const glass = face(new Mesh(new ShapeGeometry(rounded(9.86, 6.76, 0.36), 10), dark), [1, 0, 0], [0, 0, 1], [0, -1, 0])
  glass.position.set(0, -0.004, D / 2)
  const screen = face(
    new Mesh(
      new PlaneGeometry(SCREEN_W, SCREEN_H),
      new ShaderMaterial({
        uniforms: Object.fromEntries(['a', 'b', 'fa', 'fb', 'sa', 'sb', 'm', 'dir'].map((k) => [k, { value: 0 }])),
        vertexShader: 'varying vec2 p; void main(){ p = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
        fragmentShader: `
          uniform sampler2D a; uniform sampler2D b;
          uniform float fa, fb, sa, sb, m, dir;
          varying vec2 p;
          vec4 page(sampler2D t, vec2 q, float f, float s) { return texture2D(t, vec2(q.x, 1.0 - s * (1.0 - f) - (1.0 - q.y) * f)); }
          void main() {
            // Two full-screen spaces side by side, swiped with a dark gap between them.
            float x = p.x + dir * m * 1.05;
            vec4 ca = page(a, vec2(clamp(x, 0.0, 1.0), p.y), fa, sa);
            vec4 cb = page(b, vec2(clamp(x - dir * 1.05, 0.0, 1.0), p.y), fb, sb);
            float ina = step(0.0, x) * step(x, 1.0);
            float inb = step(0.0, x - dir * 1.05) * step(x - dir * 1.05, 1.0);
            gl_FragColor = vec4(ca.rgb * ina + cb.rgb * inb * (1.0 - ina), 1.0);
            #include <colorspace_fragment>
          }`,
      }),
    ),
    [1, 0, 0], [0, 0, 1], [0, -1, 0],
  )
  screen.position.set(0, -0.012, D - 0.32 - SCREEN_H / 2)
  const art = face(new Mesh(new PlaneGeometry(9.7, 9.7 * 0.69), new MeshStandardMaterial({ map: sheet(stickers, true), transparent: true, roughness: 0.8, envMapIntensity: 0.25 })), [-1, 0, 0], [0, 0, 1], [0, 1, 0])
  art.position.set(0, 0.155, D / 2)
  lid.add(shell, glass, screen, art)
  // Light from the screen on the keys.
  const spill = face(new Mesh(new PlaneGeometry(9.7, 6.5), new MeshBasicMaterial({ map: sheet(drawSpill()), transparent: true, blending: AdditiveBlending, depthWrite: false })), [1, 0, 0], [0, 0, -1], [0, 1, 0])
  spill.position.y = 0.014
  turn.add(base, deck, spill, shadow, hinge, lid)

  const overScreen = (e) => now.turn > 0.8 && stage.aim(e).intersectObject(screen).length > 0
  const release = (e) => {
    if (!hold) return
    if (!hold.moved && e.type === 'pointerup' && overScreen(e)) onOpen(active)
    hold = null
    onCursor(overScreen(e) ? 'pointer' : 'grab')
    stage.wake()
  }
  const unlisten = listen(canvas, {
    pointerdown(e) {
      if (e.button) return
      hold = { x: e.clientX, from: spin, want: spin, moved: false }
      spinV = 0
      canvas.setPointerCapture(e.pointerId)
    },
    pointermove(e) {
      if (!hold) {
        if (e.pointerType === 'mouse') onCursor(overScreen(e) ? 'pointer' : 'grab')
        return
      }
      const dx = e.clientX - hold.x
      if (Math.abs(dx) > 6 && !hold.moved) {
        hold.moved = true
        onCursor('grabbing')
      }
      if (hold.moved) hold.want = hold.from + (dx / canvas.clientWidth) * 4.4
      stage.wake()
    },
    pointerup: release,
    pointercancel: release,
  })

  return {
    // 0 is the introduction, 1 to n are the projects.
    go(f) {
      want.turn = clamp((f - 0.22) / 0.5)
      active = Math.round(clamp(f - 1, 0, n - 1))
      // The top of a page stays on the screen until its text has passed the middle.
      want.scroll = pages.map((_, i) => clamp((f - i - 1.04) / 0.42))
      stage.wake()
    },
    start() {
      Object.assign(now, { turn: want.turn, scroll: [...want.scroll] })
      shown = active
      stage.start()
      stage.paint()
    },
    dispose() {
      unlisten()
      maps.forEach((m) => m.dispose())
      stage.dispose()
    },
  }
}
