import {
  BufferAttribute, BufferGeometry, CanvasTexture, CylinderGeometry, DoubleSide, ExtrudeGeometry, Group, Matrix4, Mesh,
  MeshPhysicalMaterial, MeshStandardMaterial, Path, RepeatWrapping, Shape, ShapeGeometry, SRGBColorSpace,
  TorusGeometry, Vector3,
} from 'three'

// A conference badge on a strap, used by the hero and by the rack of awards.
// The strap is a verlet rope; the badge is one heavy particle below its end,
// plus a spring that turns the card around its own axis.
export const W = 3
export const H = W * (1456 / 1024)
export const STEP = 1 / 120
const DEPTH = 0.07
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

// Geometry and materials that every badge in a scene shares.
export function createKit(renderer) {
  const shape = cardShape()
  return {
    body: new ExtrudeGeometry(shape, { depth: DEPTH, bevelEnabled: false, curveSegments: 12 }),
    face: faceGeometry(shape),
    ring: new TorusGeometry(0.2, 0.036, 12, 32),
    swivel: new CylinderGeometry(0.09, 0.13, 0.3, 20),
    crimp: new CylinderGeometry(0.3, 0.3, 0.22, 4, 1),
    metal: new MeshStandardMaterial({ color: 0xdfe6fb, metalness: 0.95, roughness: 0.22, envMapIntensity: 3 }),
    edge: new MeshStandardMaterial({ color: 0x8fb0ff, roughness: 0.4 }),
    texture(canvas) {
      const tx = new CanvasTexture(canvas)
      tx.colorSpace = SRGBColorSpace
      tx.anisotropy = renderer.capabilities.getMaxAnisotropy()
      return tx
    },
  }
}

const a1 = new Vector3()
const a2 = new Vector3()
const up = new Vector3()
const right = new Vector3()
const fwd = new Vector3()
const basis = new Matrix4()

export class Lanyard {
  // spread: how far apart the two halves of the strap are at the top. fold: how far apart in depth.
  constructor(kit, { nodes = 12, length = 3, spread = 0.95, fold = 0.025, strap, strapRepeat = 1.6, yaw = 0 }) {
    this.kit = kit
    this.n = nodes
    this.length = length
    this.spread = spread
    this.fold = fold
    this.anchor = new Vector3()
    this.yaw = yaw
    this.yawV = 0
    this.flips = 0
    this.dragTo = null
    this.pts = Array.from({ length: nodes + 1 }, () => ({ p: new Vector3(), o: new Vector3(), w: 1 }))
    this.tip = this.pts[nodes]
    this.clip = this.pts[nodes - 1]
    this.pts[0].w = 0
    this.tip.w = 0.12

    const card = new Group()
    this.body = new Mesh(kit.body, kit.edge)
    this.body.position.z = -DEPTH / 2
    this.body.userData.lanyard = this
    const paper = () => new MeshPhysicalMaterial({ roughness: 0.85, clearcoat: 0.12, clearcoatRoughness: 0.35, envMapIntensity: 0.25, specularIntensity: 0.3 })
    this.front = new Mesh(kit.face, paper())
    this.front.position.z = DEPTH / 2 + 0.002
    this.back = new Mesh(kit.face, paper())
    this.back.rotation.y = Math.PI
    this.back.position.z = -DEPTH / 2 - 0.002
    const ring = new Mesh(kit.ring, kit.metal)
    ring.position.y = -0.08
    ring.rotation.y = Math.PI / 2
    const swivel = new Mesh(kit.swivel, kit.metal)
    swivel.position.y = 0.22
    const crimp = new Group()
    const crimpMesh = new Mesh(kit.crimp, kit.metal)
    crimpMesh.rotation.y = Math.PI / 4
    crimp.add(crimpMesh)
    crimp.scale.z = 0.4
    crimp.position.y = 0.45
    card.add(this.body, this.front, this.back, ring, swivel, crimp)
    this.card = card

    const map = kit.texture(strap)
    map.wrapT = RepeatWrapping
    const cloth = new MeshStandardMaterial({ map, side: DoubleSide, roughness: 0.75 })
    this.ribbons = [-1, 1].map((side) => ({ side, mesh: this.ribbon(cloth, strapRepeat) }))
    this.group = new Group()
    this.group.add(card, ...this.ribbons.map((r) => r.mesh))
  }

  ribbon(material, repeat) {
    const g = new BufferGeometry()
    const uv = new Float32Array(this.n * 4)
    const normal = new Float32Array(this.n * 6)
    const idx = []
    for (let i = 0; i < this.n; i++) {
      const v = 1 - (i / (this.n - 1)) * repeat
      uv.set([0, v, 1, v], i * 4)
      normal.set([0, 0, 1, 0, 0, 1], i * 6)
      if (i < this.n - 1) idx.push(i * 2, i * 2 + 2, i * 2 + 1, i * 2 + 1, i * 2 + 2, i * 2 + 3)
    }
    g.setAttribute('position', new BufferAttribute(new Float32Array(this.n * 6), 3))
    g.setAttribute('normal', new BufferAttribute(normal, 3))
    g.setAttribute('uv', new BufferAttribute(uv, 2))
    g.setIndex(idx)
    const mesh = new Mesh(g, material)
    mesh.frustumCulled = false
    return mesh
  }

  print(front, back) {
    for (const [mesh, art] of [[this.front, front], [this.back, back]]) {
      mesh.material.map?.dispose()
      mesh.material.map = this.kit.texture(art)
      mesh.material.needsUpdate = true
    }
  }

  rest() {
    this.pts.forEach((q, i) => {
      const d = i === this.n ? this.length + REACH : (this.length * i) / (this.n - 1)
      q.p.set(this.anchor.x, this.anchor.y - d, this.anchor.z)
      q.o.copy(q.p)
    })
  }

  shift(x) {
    for (const q of this.pts) {
      q.p.x += x
      q.o.x += x
    }
  }

  push(x, z = 0) {
    this.tip.o.x -= x
    this.tip.o.z -= z
  }

  step() {
    const { pts, tip, dragTo } = this
    pts[0].p.copy(this.anchor)
    for (const q of pts) {
      if (!q.w || (dragTo && q === tip)) continue
      a1.subVectors(q.p, q.o).multiplyScalar(0.9945)
      q.o.copy(q.p)
      q.p.add(a1)
      q.p.y += GRAVITY * STEP * STEP
      q.p.z += (this.anchor.z - q.p.z) * 0.004
    }
    if (dragTo) {
      tip.o.copy(tip.p)
      tip.p.lerp(dragTo, 0.22)
    }
    for (let k = 0; k < 24; k++) {
      for (let i = 0; i < this.n; i++) {
        const p = pts[i]
        const q = pts[i + 1]
        const len = i === this.n - 1 ? REACH : this.length / (this.n - 1)
        const wq = dragTo && q === tip ? 0.02 : q.w
        a1.subVectors(q.p, p.p)
        const d = a1.length() || 1e-5
        a1.multiplyScalar((d - len) / d / (p.w + wq))
        p.p.addScaledVector(a1, p.w)
        q.p.addScaledVector(a1, -wq)
      }
    }
    const vx = (tip.p.x - tip.o.x) / STEP
    const target = this.flips * Math.PI + Math.max(-0.9, Math.min(0.9, vx * 0.07))
    this.yawV += ((target - this.yaw) * 38 - this.yawV * 5.2) * STEP
    this.yaw += this.yawV * STEP
  }

  pose() {
    const { pts, clip, tip, yaw } = this
    up.subVectors(clip.p, tip.p).normalize()
    fwd.set(0, 0, 1).addScaledVector(up, -up.z).normalize()
    right.crossVectors(up, fwd)
    a1.copy(right).multiplyScalar(Math.cos(yaw)).addScaledVector(fwd, -Math.sin(yaw))
    a2.crossVectors(a1, up)
    this.card.quaternion.setFromRotationMatrix(basis.makeBasis(a1, up, a2))
    this.card.position.copy(clip.p).addScaledVector(up, -0.5)

    for (const { side, mesh } of this.ribbons) {
      const { position } = mesh.geometry.attributes
      for (let i = 0; i < this.n; i++) {
        const f = i / (this.n - 1)
        const q = pts[i].p
        a1.subVectors(pts[Math.min(this.n - 1, i + 1)].p, pts[Math.max(0, i - 1)].p)
        a1.x -= (side * this.spread * 2) / (this.n - 1)
        a1.normalize()
        right.set(-a1.y, a1.x, 0).normalize()
        const x = q.x + side * (1 - f) * this.spread
        const z = q.z + side * (this.fold * (1 - f) + 0.02)
        position.setXYZ(i * 2, x - right.x * 0.17, q.y - right.y * 0.17, z)
        position.setXYZ(i * 2 + 1, x + right.x * 0.17, q.y + right.y * 0.17, z)
      }
      position.needsUpdate = true
    }
  }

  get moving() {
    return Boolean(this.dragTo) || Math.abs(this.yawV) > 0.01 || this.tip.p.distanceTo(this.tip.o) / STEP > 0.012
  }
}
