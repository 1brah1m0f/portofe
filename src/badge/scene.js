import {
  AmbientLight, BufferAttribute, BufferGeometry, CanvasTexture, CylinderGeometry, DirectionalLight, DoubleSide,
  ExtrudeGeometry, Group, Matrix4, Mesh, MeshPhysicalMaterial, MeshStandardMaterial, Path, PerspectiveCamera, Plane,
  PMREMGenerator, Raycaster, RepeatWrapping, Scene, Shape, ShapeGeometry, SRGBColorSpace, TorusGeometry, Vector2,
  Vector3, WebGLRenderer,
} from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { drawBack, drawFront, drawStrap } from './textures'

// A conference badge hanging on a lanyard. The strap is a verlet rope; the badge is one
// heavy particle below its end, plus a spring that turns the card around its own axis.
const W = 3
const H = W * (1456 / 1024)
const DEPTH = 0.07
const NODES = 12
const STEP = 1 / 120
const GRAVITY = -42
const REACH = H * 0.55

function cardShape() {
  const r = 0.17
  const x = W / 2
  const s = new Shape()
  s.moveTo(-x + r, -H)
  s.lineTo(x - r, -H)
  s.quadraticCurveTo(x, -H, x, -H + r)
  s.lineTo(x, -r)
  s.quadraticCurveTo(x, 0, x - r, 0)
  s.lineTo(-x + r, 0)
  s.quadraticCurveTo(-x, 0, -x, -r)
  s.lineTo(-x, -H + r)
  s.quadraticCurveTo(-x, -H, -x + r, -H)
  const slot = new Path()
  slot.moveTo(-0.32, -0.325)
  slot.lineTo(0.32, -0.325)
  slot.absarc(0.32, -0.25, 0.075, -Math.PI / 2, Math.PI / 2, false)
  slot.lineTo(-0.32, -0.175)
  slot.absarc(-0.32, -0.25, 0.075, Math.PI / 2, Math.PI * 1.5, false)
  s.holes.push(slot)
  return s
}

function faceGeometry(shape) {
  const g = new ShapeGeometry(shape, 12)
  const p = g.attributes.position
  const uv = new Float32Array(p.count * 2)
  for (let i = 0; i < p.count; i++) uv.set([p.getX(i) / W + 0.5, p.getY(i) / H + 1], i * 2)
  g.setAttribute('uv', new BufferAttribute(uv, 2))
  return g
}

function strapRibbon(material) {
  const g = new BufferGeometry()
  const uv = new Float32Array(NODES * 4)
  const idx = []
  for (let i = 0; i < NODES; i++) {
    const v = 1 - (i / (NODES - 1)) * 1.6
    uv.set([0, v, 1, v], i * 4)
    if (i < NODES - 1) idx.push(i * 2, i * 2 + 2, i * 2 + 1, i * 2 + 1, i * 2 + 2, i * 2 + 3)
  }
  g.setAttribute('position', new BufferAttribute(new Float32Array(NODES * 6), 3))
  g.setAttribute('normal', new BufferAttribute(new Float32Array(NODES * 6), 3))
  g.setAttribute('uv', new BufferAttribute(uv, 2))
  g.setIndex(idx)
  const mesh = new Mesh(g, material)
  mesh.frustumCulled = false
  return mesh
}

export function createBadge(canvas, { photo, onHover, still = false }) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  const scene = new Scene()
  const camera = new PerspectiveCamera(28, 1, 0.1, 100)
  const pmrem = new PMREMGenerator(renderer)
  const env = pmrem.fromScene(new RoomEnvironment(), 0.04)
  scene.environment = env.texture
  scene.environmentIntensity = 0.22
  const key = new DirectionalLight(0xffffff, 1.7)
  key.position.set(-3, 5, 9)
  scene.add(new AmbientLight(0xffffff, 1.15), key)

  const texture = (c) => {
    const tx = new CanvasTexture(c)
    tx.colorSpace = SRGBColorSpace
    tx.anisotropy = renderer.capabilities.getMaxAnisotropy()
    return tx
  }

  const card = new Group()
  const shape = cardShape()
  const body = new Mesh(
    new ExtrudeGeometry(shape, { depth: DEPTH, bevelEnabled: false, curveSegments: 12 }),
    new MeshStandardMaterial({ color: 0x8fb0ff, roughness: 0.4 }),
  )
  body.position.z = -DEPTH / 2
  const face = faceGeometry(shape)
  const faceMat = () => new MeshPhysicalMaterial({ roughness: 0.6, clearcoat: 0.25, clearcoatRoughness: 0.3, envMapIntensity: 0.4 })
  const front = new Mesh(face, faceMat())
  front.position.z = DEPTH / 2 + 0.002
  const back = new Mesh(face, faceMat())
  back.rotation.y = Math.PI
  back.position.z = -DEPTH / 2 - 0.002
  const metal = new MeshStandardMaterial({ color: 0xdfe6fb, metalness: 0.95, roughness: 0.22, envMapIntensity: 3 })
  const ring = new Mesh(new TorusGeometry(0.2, 0.036, 12, 32), metal)
  ring.position.y = -0.08
  ring.rotation.y = Math.PI / 2
  const swivel = new Mesh(new CylinderGeometry(0.09, 0.13, 0.3, 20), metal)
  swivel.position.y = 0.22
  const crimp = new Group()
  const crimpMesh = new Mesh(new CylinderGeometry(0.3, 0.3, 0.22, 4, 1), metal)
  crimpMesh.rotation.y = Math.PI / 4
  crimp.add(crimpMesh)
  crimp.scale.z = 0.4
  crimp.position.y = 0.45
  card.add(body, front, back, ring, swivel, crimp)
  scene.add(card)

  // Two halves of the strap, spread at the shoulders and meeting at the clip.
  const strapTex = texture(drawStrap())
  strapTex.wrapT = RepeatWrapping
  const strapMat = new MeshStandardMaterial({ map: strapTex, side: DoubleSide, roughness: 0.75 })
  const ribbons = [-1, 1].map((side) => ({ side, mesh: strapRibbon(strapMat) }))
  ribbons.forEach((r) => scene.add(r.mesh))

  const anchor = new Vector3()
  let ropeLen = 3
  const pts = Array.from({ length: NODES + 1 }, () => ({ p: new Vector3(), o: new Vector3(), w: 1 }))
  const tip = pts[NODES]
  const clip = pts[NODES - 1]
  pts[0].w = 0
  tip.w = 0.12
  let yaw = still ? 0 : -1.4
  let yawV = 0
  let flips = 0
  let dragTo = null
  const a1 = new Vector3()
  const a2 = new Vector3()

  function rest() {
    pts.forEach((q, i) => {
      const d = i === NODES ? ropeLen + REACH : (ropeLen * i) / (NODES - 1)
      q.p.set(anchor.x, anchor.y - d, 0)
      q.o.copy(q.p)
    })
  }

  function physics() {
    for (const q of pts) {
      if (!q.w || (dragTo && q === tip)) continue
      a1.subVectors(q.p, q.o).multiplyScalar(0.9945)
      q.o.copy(q.p)
      q.p.add(a1)
      q.p.y += GRAVITY * STEP * STEP
      q.p.z *= 0.996
    }
    if (dragTo) {
      tip.o.copy(tip.p)
      tip.p.lerp(dragTo, 0.22)
    }
    for (let k = 0; k < 24; k++) {
      for (let i = 0; i < NODES; i++) {
        const p = pts[i]
        const q = pts[i + 1]
        const len = i === NODES - 1 ? REACH : ropeLen / (NODES - 1)
        const wq = dragTo && q === tip ? 0.02 : q.w
        a1.subVectors(q.p, p.p)
        const d = a1.length() || 1e-5
        a1.multiplyScalar((d - len) / d / (p.w + wq))
        p.p.addScaledVector(a1, p.w)
        q.p.addScaledVector(a1, -wq)
      }
    }
    const vx = (tip.p.x - tip.o.x) / STEP
    const target = flips * Math.PI + Math.max(-0.9, Math.min(0.9, vx * 0.07))
    yawV += ((target - yaw) * 38 - yawV * 5.2) * STEP
    yaw += yawV * STEP
  }

  const up = new Vector3()
  const right = new Vector3()
  const fwd = new Vector3()
  const basis = new Matrix4()

  function pose() {
    up.subVectors(clip.p, tip.p).normalize()
    fwd.set(0, 0, 1).addScaledVector(up, -up.z).normalize()
    right.crossVectors(up, fwd)
    a1.copy(right).multiplyScalar(Math.cos(yaw)).addScaledVector(fwd, -Math.sin(yaw))
    a2.crossVectors(a1, up)
    card.quaternion.setFromRotationMatrix(basis.makeBasis(a1, up, a2))
    card.position.copy(clip.p).addScaledVector(up, -0.5)

    for (const { side, mesh } of ribbons) {
      const { position, normal } = mesh.geometry.attributes
      for (let i = 0; i < NODES; i++) {
        const f = i / (NODES - 1)
        const q = pts[i].p
        a1.subVectors(pts[Math.min(NODES - 1, i + 1)].p, pts[Math.max(0, i - 1)].p)
        a1.x -= (side * 0.95 * 2) / (NODES - 1)
        a1.normalize()
        right.set(-a1.y, a1.x, 0).normalize()
        const spread = side * (1 - f) * 0.95
        for (const e of [-1, 1]) {
          const n = i * 2 + (e + 1) / 2
          position.setXYZ(n, q.x + spread + right.x * e * 0.17, q.y + right.y * e * 0.17, q.z + side * 0.025)
          normal.setXYZ(n, 0, 0, 1)
        }
      }
      position.needsUpdate = true
      normal.needsUpdate = true
    }
  }

  let raf = 0
  let last = 0
  let acc = 0
  let quiet = 0
  let visible = true
  const draw = () => {
    pose()
    renderer.render(scene, camera)
  }

  function frame(now) {
    raf = 0
    acc += Math.max(0, Math.min((now - last) / 1000, 0.05))
    last = now
    while (acc >= STEP) {
      physics()
      acc -= STEP
    }
    draw()
    // Stop drawing once everything has settled; any touch wakes it again.
    const moving = dragTo || Math.abs(yawV) > 0.01 || tip.p.distanceTo(tip.o) / STEP > 0.012
    quiet = moving ? 0 : quiet + 1
    if (visible && quiet < 40) raf = requestAnimationFrame(frame)
  }

  function wake() {
    quiet = 0
    if (raf || !visible) return
    last = performance.now()
    raf = requestAnimationFrame(frame)
  }

  let sized = ''
  function resize() {
    const w = canvas.clientWidth
    const h = canvas.clientHeight
    if (!w || !h || sized === `${w}x${h}`) return
    const first = !sized
    sized = `${w}x${h}`
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    // Units visible from top to bottom; the card is about 4.3 of them.
    const wide = w > 900
    const viewH = wide ? 7.7 : 7.2
    camera.position.z = viewH / 2 / Math.tan((camera.fov * Math.PI) / 360)
    camera.updateProjectionMatrix()
    const x = viewH * camera.aspect * (wide ? 0.27 : 0.14)
    const shift = x - anchor.x
    anchor.set(x, viewH / 2 + 1.2, 0)
    ropeLen = wide ? 2.75 : 2.3
    if (first) {
      rest()
      // Arrive already swinging.
      if (!still) {
        pts.forEach((q, i) => {
          q.p.x += (i / NODES) * 2.6
          q.p.y += (i / NODES) ** 2 * 1.2
          q.o.copy(q.p)
        })
      }
    } else {
      for (const q of pts) {
        q.p.x += shift
        q.o.x += shift
      }
      pts[0].p.copy(anchor)
      pts[0].o.copy(anchor)
    }
    draw()
    if (!still || !first) wake()
  }

  const ray = new Raycaster()
  const plane = new Plane(new Vector3(0, 0, 1), 0)
  const ndc = new Vector2()
  const aim = (e) => {
    const r = canvas.getBoundingClientRect()
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2)
    ray.setFromCamera(ndc, camera)
  }
  const hits = (e) => {
    if (e.target.closest('a, button')) return false
    aim(e)
    return ray.intersectObject(body).length > 0
  }

  const host = canvas.parentElement
  let grab = null
  let hovering = false
  const on = {
    pointerdown(e) {
      if (e.button || !hits(e) || !ray.ray.intersectPlane(plane, a1)) return
      grab = { x: e.clientX, y: e.clientY, off: tip.p.clone().sub(a1), moved: false }
      dragTo = tip.p.clone()
      host.setPointerCapture(e.pointerId)
      onHover('grabbing')
      wake()
    },
    pointermove(e) {
      if (grab) {
        aim(e)
        if (ray.ray.intersectPlane(plane, a1)) dragTo.copy(a1).add(grab.off)
        if (Math.hypot(e.clientX - grab.x, e.clientY - grab.y) > 6) grab.moved = true
        wake()
      } else if (e.pointerType === 'mouse') {
        const over = hits(e)
        if (over !== hovering) onHover(over ? 'grab' : '')
        hovering = over
      }
    },
    pointerup(e) {
      if (!grab) return
      if (!grab.moved && e.type === 'pointerup') flips += 1
      grab = null
      dragTo = null
      hovering = false
      onHover('')
      wake()
    },
  }
  on.pointercancel = on.pointerup
  for (const [type, fn] of Object.entries(on)) host.addEventListener(type, fn)

  const ro = new ResizeObserver(resize)
  ro.observe(canvas)
  const io = new IntersectionObserver(([en]) => {
    visible = en.isIntersecting
    if (visible && !still) wake()
  })
  io.observe(canvas)

  return {
    setContent(t, email) {
      for (const [mesh, art] of [[front, drawFront(t, photo)], [back, drawBack(t, email)]]) {
        mesh.material.map?.dispose()
        mesh.material.map = texture(art)
        mesh.material.needsUpdate = true
      }
      resize()
      if (sized) draw()
    },
    flip() {
      flips += 1
      if (still) {
        yaw = flips * Math.PI
        draw()
      } else wake()
    },
    dispose() {
      cancelAnimationFrame(raf)
      visible = false
      ro.disconnect()
      io.disconnect()
      for (const [type, fn] of Object.entries(on)) host.removeEventListener(type, fn)
      scene.traverse((o) => {
        o.geometry?.dispose()
        o.material?.map?.dispose()
        o.material?.dispose()
      })
      env.dispose()
      pmrem.dispose()
      renderer.dispose()
    },
  }
}
