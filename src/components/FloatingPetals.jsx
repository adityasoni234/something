import { useMemo } from 'react'
import { PetalShape } from './Decorations'

const COLORS = ['#D9A7A7', '#EBD4D3', '#E3C1BE', '#F0DCD9']

/** A handful of petals drifting down the page — pure CSS, very light. */
export default function FloatingPetals({ count = 10 }) {
  const petals = useMemo(() => {
    let seed = 7
    const rand = () => {
      seed = (seed * 16807) % 2147483647
      return seed / 2147483647
    }
    return Array.from({ length: count }, (_, i) => {
      const dur = 18 + rand() * 16
      return {
        left: `${rand() * 100}%`,
        size: 10 + rand() * 10,
        style: {
          '--dur': `${dur}s`,
          '--delay': `${-rand() * dur}s`,
          '--drift': `${(rand() - 0.5) * 220}px`,
          '--spin': `${360 + rand() * 540}deg`,
          '--o': (0.35 + rand() * 0.35).toFixed(2),
        },
        color: COLORS[i % COLORS.length],
      }
    })
  }, [count])

  return (
    <div className="pointer-events-none fixed inset-0 z-[5] overflow-hidden" aria-hidden="true">
      {petals.map((p, i) => (
        <span key={i} className="petal" style={{ left: p.left, ...p.style }}>
          <PetalShape color={p.color} style={{ width: p.size, height: p.size * 1.3 }} />
        </span>
      ))}
    </div>
  )
}
