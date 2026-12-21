import { useEffect, useRef } from 'react'

const COLORS = ['#D9A7A7', '#EBD4D3', '#814B58', '#F5EDE3', '#d8b07a', '#B8A99A']

/**
 * A one-shot canvas burst of confetti and soft petals.
 * Increment `fire` to trigger; `origin` is a viewport point { x, y }.
 */
export default function Confetti({ fire, origin, petalsOnly = false }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    if (!fire) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const resize = () => {
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const ox = origin?.x ?? window.innerWidth / 2
    const oy = origin?.y ?? window.innerHeight / 2
    const small = window.innerWidth < 640
    const count = small ? 110 : 180
    const parts = Array.from({ length: count }, (_, i) => {
      const petal = petalsOnly || i % 3 === 0
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.25
      const speed = (petal ? 6 : 9) + Math.random() * (small ? 7 : 10)
      return {
        petal,
        x: ox,
        y: oy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        w: petal ? 7 + Math.random() * 6 : 5 + Math.random() * 5,
        h: petal ? 10 + Math.random() * 8 : 8 + Math.random() * 8,
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.25,
        tilt: Math.random() * Math.PI * 2,
        color: petal ? (Math.random() > 0.5 ? '#D9A7A7' : '#EBD4D3') : COLORS[i % COLORS.length],
        life: 0,
      }
    })

    // a second, gentle shower of petals from the top
    for (let i = 0; i < (small ? 24 : 40); i++) {
      parts.push({
        petal: true,
        x: Math.random() * window.innerWidth,
        y: -20 - Math.random() * window.innerHeight * 0.6,
        vx: (Math.random() - 0.5) * 1.2,
        vy: 1 + Math.random() * 1.5,
        w: 8 + Math.random() * 6,
        h: 11 + Math.random() * 7,
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.08,
        tilt: Math.random() * Math.PI * 2,
        color: Math.random() > 0.5 ? '#D9A7A7' : '#EBD4D3',
        life: 0,
      })
    }

    let raf = 0
    const start = performance.now()
    let last = 0
    const tick = (now) => {
      const dt = last ? Math.min(3, Math.max(0.25, (now - last) / 16.667)) : 1
      last = now
      const elapsed = now - start
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)
      let alive = 0
      for (const p of parts) {
        p.life += dt
        p.vy += (p.petal ? 0.06 : 0.22) * dt
        p.vx *= Math.pow(p.petal ? 0.985 : 0.99, dt)
        p.vy *= Math.pow(p.petal ? 0.97 : 0.99, dt)
        if (p.petal) p.vy = Math.min(p.vy, 2.2)
        p.tilt += 0.06 * dt
        p.x += (p.vx + (p.petal ? Math.sin(p.tilt) * 0.9 : 0)) * dt
        p.y += p.vy * dt
        p.rot += p.vr * dt
        if (p.y > window.innerHeight + 40) continue
        alive += 1
        const fade = elapsed > 7000 ? Math.max(0, 1 - (elapsed - 7000) / 1500) : 1
        ctx.save()
        ctx.globalAlpha = 0.9 * fade
        ctx.translate(p.x, p.y)
        ctx.rotate(p.rot)
        ctx.fillStyle = p.color
        if (p.petal) {
          ctx.scale(1, Math.abs(Math.cos(p.tilt)) * 0.6 + 0.4)
          ctx.beginPath()
          ctx.moveTo(0, -p.h / 2)
          ctx.bezierCurveTo(p.w / 1.4, -p.h / 4, p.w / 2, p.h / 3, 0, p.h / 2)
          ctx.bezierCurveTo(-p.w / 2, p.h / 3, -p.w / 1.4, -p.h / 4, 0, -p.h / 2)
          ctx.fill()
        } else {
          ctx.scale(1, Math.cos(p.tilt))
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h)
        }
        ctx.restore()
      }
      if (alive > 0 && elapsed < 8500) raf = requestAnimationFrame(tick)
      else ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)
    }
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      ctx.clearRect(0, 0, canvas.width, canvas.height)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fire])

  return <canvas ref={canvasRef} className="pointer-events-none fixed inset-0 z-[70] h-full w-full" aria-hidden="true" />
}
