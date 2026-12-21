import { useEffect, useRef } from 'react'

const COLORS = ['#d8b07a', '#D9A7A7', '#814B58', '#EBD4D3']

/**
 * Subtle sparkles that trail the mouse. Desktop only, off for reduced motion,
 * and the animation loop sleeps whenever there is nothing to draw.
 */
export default function SparkleCursor() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduce) return undefined

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const resize = () => {
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()

    const sparks = []
    let raf = 0
    let running = false
    let last = { x: 0, y: 0, t: 0 }

    const star = (x, y, r) => {
      ctx.beginPath()
      ctx.moveTo(x, y - r)
      ctx.quadraticCurveTo(x, y, x + r, y)
      ctx.quadraticCurveTo(x, y, x, y + r)
      ctx.quadraticCurveTo(x, y, x - r, y)
      ctx.quadraticCurveTo(x, y, x, y - r)
      ctx.fill()
    }

    const tick = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i]
        s.life -= 1
        s.x += s.vx
        s.y += s.vy
        s.vy += 0.015
        if (s.life <= 0) {
          sparks.splice(i, 1)
          continue
        }
        const k = s.life / s.max
        ctx.globalAlpha = k * 0.85
        ctx.fillStyle = s.color
        if (s.round) {
          ctx.beginPath()
          ctx.arc(s.x, s.y, s.r * 0.45 * k + 0.4, 0, Math.PI * 2)
          ctx.fill()
        } else {
          star(s.x, s.y, s.r * (0.4 + k * 0.6))
        }
      }
      ctx.globalAlpha = 1
      if (sparks.length) raf = requestAnimationFrame(tick)
      else running = false
    }

    const onMove = (e) => {
      if (e.pointerType !== 'mouse') return
      const now = performance.now()
      const dist = Math.hypot(e.clientX - last.x, e.clientY - last.y)
      if (now - last.t < 28 || dist < 10) return
      last = { x: e.clientX, y: e.clientY, t: now }
      const max = 40 + Math.random() * 25
      sparks.push({
        x: e.clientX + (Math.random() - 0.5) * 10,
        y: e.clientY + (Math.random() - 0.5) * 10,
        vx: (Math.random() - 0.5) * 0.5,
        vy: -0.3 - Math.random() * 0.4,
        r: 3 + Math.random() * 4,
        life: max,
        max,
        round: Math.random() > 0.6,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
      })
      if (sparks.length > 60) sparks.shift()
      if (!running) {
        running = true
        raf = requestAnimationFrame(tick)
      }
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={canvasRef} className="pointer-events-none fixed inset-0 z-[95] h-full w-full" aria-hidden="true" />
}
