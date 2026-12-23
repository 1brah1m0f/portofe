import {
  AmbientLight, DirectionalLight, PerspectiveCamera, PMREMGenerator, Raycaster, Scene, Vector2, WebGLRenderer,
} from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { STEP } from './lanyard'

// Renderer, light, camera and a loop that sleeps when nothing moves.
export function createStage(canvas, { update, draw, moving, resize }) {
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

  let raf = 0
  let last = 0
  let acc = 0
  let quiet = 0
  let visible = false
  let size = ''

  const paint = () => {
    draw()
    renderer.render(scene, camera)
  }
  const frame = (now) => {
    raf = 0
    acc += Math.max(0, Math.min((now - last) / 1000, 0.05))
    last = now
    while (acc >= STEP) {
      update()
      acc -= STEP
    }
    paint()
    quiet = moving() ? 0 : quiet + 1
    if (visible && quiet < 40) raf = requestAnimationFrame(frame)
  }
  const wake = () => {
    quiet = 0
    if (raf || !visible) return
    last = performance.now()
    raf = requestAnimationFrame(frame)
  }
  // height: how many scene units fit from top to bottom.
  const fit = () => {
    const w = canvas.clientWidth
    const h = canvas.clientHeight
    if (!w || !h || size === `${w}x${h}`) return
    const first = !size
    size = `${w}x${h}`
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    const height = resize({ w, h, aspect: camera.aspect, first })
    camera.position.z = height / 2 / Math.tan((camera.fov * Math.PI) / 360)
    camera.updateProjectionMatrix()
    paint()
    wake()
  }

  const ray = new Raycaster()
  const ndc = new Vector2()
  const aim = (e) => {
    const r = canvas.getBoundingClientRect()
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2)
    ray.setFromCamera(ndc, camera)
    return ray
  }

  const ro = new ResizeObserver(fit)
  // Several changes can arrive in one call; only the last one is still true.
  const io = new IntersectionObserver((entries) => {
    visible = entries.at(-1).isIntersecting
    if (visible) wake()
  })

  return {
    renderer,
    scene,
    camera,
    aim,
    wake,
    paint,
    start() {
      fit()
      ro.observe(canvas)
      io.observe(canvas)
    },
    dispose() {
      cancelAnimationFrame(raf)
      visible = false
      ro.disconnect()
      io.disconnect()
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

export function listen(target, handlers) {
  for (const [type, fn] of Object.entries(handlers)) target.addEventListener(type, fn, { passive: type !== 'wheel' })
  return () => {
    for (const [type, fn] of Object.entries(handlers)) target.removeEventListener(type, fn)
  }
}
