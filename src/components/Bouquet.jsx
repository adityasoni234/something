import { motion } from 'framer-motion'

/*
 * A hand-built SVG bouquet that grows and blooms:
 *   wrap rises → stems grow → greenery unfurls → flowers open petal by
 *   petal → baby's breath pops → ribbon ties → the little tag swings in.
 * Everything is vector, so it stays crisp on any screen.
 */

const ease = [0.22, 1, 0.36, 1]
const CX = 300 // where every stem meets, under the ribbon
const TIE_Y = 585

/* --------------------------------------------------------------- colours */
const PALETTES = {
  blush: ['#F9DADB', '#F2C2C5', '#E7A6AE', '#D98D98', '#B9667A'],
  dusty: ['#EFC9C7', '#E2AEAE', '#D39497', '#BF7A82', '#9A5663'],
  cream: ['#FFF8EE', '#FBEBD9', '#F3DCC3', '#E8C9A8', '#C9A27C'],
  wine: ['#C77D8E', '#A9606F', '#8E4A5B', '#763A4A', '#5C2A37'],
  peach: ['#FFE6D6', '#FBD0BA', '#F3B9A0', '#E6A086', '#C97E66'],
}
const GREEN = { sage: '#A9B9A2', sageDark: '#8DA286', leaf: '#7F9677', leafDark: '#64795E', stem: '#7A8C6E' }

/* ------------------------------------------------------------- geometry */
const qpt = (p0, p1, p2, t) => [
  (1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * p1[0] + t ** 2 * p2[0],
  (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * p1[1] + t ** 2 * p2[1],
]
const qangle = (p0, p1, p2, t) => {
  const dx = 2 * (1 - t) * (p1[0] - p0[0]) + 2 * t * (p2[0] - p1[0])
  const dy = 2 * (1 - t) * (p1[1] - p0[1]) + 2 * t * (p2[1] - p1[1])
  return (Math.atan2(dy, dx) * 180) / Math.PI
}

/** Rounded, slightly scalloped petal pointing up from (0,0). */
const petalPath = (l, w) =>
  `M0 0 C${w} ${-l * 0.18} ${w * 1.05} ${-l * 0.82} ${w * 0.38} ${-l} Q0 ${-l * 1.09} ${-w * 0.38} ${-l} C${-w * 1.05} ${-l * 0.82} ${-w} ${-l * 0.18} 0 0Z`
const leafPath = (l, w) => `M0 0 C${w} ${-l * 0.28} ${w * 0.62} ${-l * 0.82} 0 ${-l} C${-w * 0.62} ${-l * 0.82} ${-w} ${-l * 0.28} 0 0Z`

/* ---------------------------------------------------------- gradients */
function Defs() {
  return (
    <defs>
      {Object.entries(PALETTES).map(([name, c]) =>
        [0, 1, 2, 3].map((layer) => (
          <linearGradient key={`${name}-${layer}`} id={`p-${name}-${layer}`} x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor={c[Math.min(4, layer + 1)]} />
            <stop offset="70%" stopColor={c[layer]} />
            <stop offset="100%" stopColor={c[Math.max(0, layer - 1)]} />
          </linearGradient>
        )),
      )}
      <linearGradient id="wrap-left" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#EBC8C6" />
        <stop offset="100%" stopColor="#D9A9AA" />
      </linearGradient>
      <linearGradient id="wrap-right" x1="1" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#F6DEDB" />
        <stop offset="100%" stopColor="#E6BDBB" />
      </linearGradient>
      <linearGradient id="wrap-back" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#F3DDD8" />
        <stop offset="100%" stopColor="#E2C1BD" />
      </linearGradient>
      <linearGradient id="ribbon" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#97596A" />
        <stop offset="100%" stopColor="#6E3B48" />
      </linearGradient>
      <radialGradient id="glow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FFF4E4" stopOpacity=".95" />
        <stop offset="100%" stopColor="#FFF4E4" stopOpacity="0" />
      </radialGradient>
    </defs>
  )
}

/* --------------------------------------------------------------- flowers */
function Bloom({ x, y, r, palette = 'blush', kind = 'peony', rotate = 0, delay = 0 }) {
  const layers =
    kind === 'rose'
      ? [
          { n: 6, l: 1, w: 0.62, off: 0 },
          { n: 5, l: 0.78, w: 0.56, off: 30 },
          { n: 5, l: 0.56, w: 0.48, off: 8 },
          { n: 4, l: 0.34, w: 0.36, off: 40 },
        ]
      : [
          { n: 9, l: 1, w: 0.5, off: 0 },
          { n: 8, l: 0.8, w: 0.46, off: 22 },
          { n: 7, l: 0.58, w: 0.42, off: 8 },
          { n: 6, l: 0.36, w: 0.36, off: 30 },
        ]
  const c = PALETTES[palette]
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
    <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay, duration: 0.4 }}>
      <motion.g whileHover={{ scale: 1.07, rotate: 4 }} transition={{ type: 'spring', stiffness: 200, damping: 12 }}>
        {/* soft shadow */}
        <circle r={r * 0.95} cy={r * 0.12} fill="#5c2a37" opacity=".08" />
        {layers.map((layer, li) =>
          Array.from({ length: layer.n }, (_, pi) => {
            const a = (pi * 360) / layer.n + layer.off
            return (
              <g key={`${li}-${pi}`} transform={`rotate(${a})`}>
                <motion.path
                  d={petalPath(r * layer.l, r * layer.l * layer.w)}
                  fill={`url(#p-${palette}-${li})`}
                  stroke={c[4]}
                  strokeOpacity=".22"
                  strokeWidth=".7"
                  style={{ originX: 0.5, originY: 1 }}
                  initial={{ scale: 0.05, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: delay + 0.15 + li * 0.22 + pi * 0.03, duration: 1.1, ease }}
                />
              </g>
            )
          }),
        )}
        {/* centre */}
        <motion.g
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          style={{ originX: 0.5, originY: 0.5 }}
          transition={{ delay: delay + 1.05, duration: 0.7, ease }}
        >
          {kind === 'rose' ? (
            <path
              d={`M0 ${-r * 0.05} a${r * 0.08} ${r * 0.08} 0 1 1 ${-r * 0.1} ${r * 0.1} a${r * 0.16} ${r * 0.16} 0 1 1 ${r * 0.2} ${-r * 0.18} a${r * 0.22} ${r * 0.22} 0 0 1 ${-r * 0.02} ${r * 0.3}`}
              fill="none"
              stroke={c[4]}
              strokeOpacity=".55"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          ) : (
            <>
              <circle r={r * 0.16} fill={c[2]} />
              {Array.from({ length: 7 }, (_, i) => {
                const a = (i / 7) * Math.PI * 2
                return <circle key={i} cx={Math.cos(a) * r * 0.1} cy={Math.sin(a) * r * 0.1} r={r * 0.06} fill={c[3]} opacity=".8" />
              })}
              <circle r={r * 0.05} fill={c[4]} />
            </>
          )}
        </motion.g>
      </motion.g>
    </motion.g>
    </g>
  )
}

function Tulip({ x, y, r, palette = 'blush', rotate = 0, delay = 0 }) {
  const c = PALETTES[palette]
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      <motion.g
        style={{ originX: 0.5, originY: 1 }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay, duration: 1.2, ease }}
        whileHover={{ rotate: 6 }}
      >
        <g transform="rotate(-20)">
          <path d={petalPath(r * 1.25, r * 0.42)} fill={`url(#p-${palette}-2)`} stroke={c[4]} strokeOpacity=".25" strokeWidth=".7" />
        </g>
        <g transform="rotate(20)">
          <path d={petalPath(r * 1.25, r * 0.42)} fill={`url(#p-${palette}-2)`} stroke={c[4]} strokeOpacity=".25" strokeWidth=".7" />
        </g>
        <path d={petalPath(r * 1.35, r * 0.5)} fill={`url(#p-${palette}-1)`} stroke={c[4]} strokeOpacity=".25" strokeWidth=".7" />
        <path d={`M0 ${-r * 0.2} Q${r * 0.05} ${-r * 0.8} 0 ${-r * 1.2}`} stroke="#fff" strokeOpacity=".35" fill="none" />
      </motion.g>
    </g>
  )
}

/* ------------------------------------------------------------- greenery */
function Eucalyptus({ from, ctrl, to, delay = 0, leaves = 9, size = 13, tone = GREEN.sage }) {
  const d = `M${from[0]} ${from[1]} Q${ctrl[0]} ${ctrl[1]} ${to[0]} ${to[1]}`
  return (
    <g>
      <motion.path
        d={d}
        stroke={GREEN.stem}
        strokeWidth="1.8"
        fill="none"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ delay, duration: 1.2, ease }}
      />
      {Array.from({ length: leaves }, (_, i) => {
        const t = 0.25 + (i / leaves) * 0.78
        const [px, py] = qpt(from, ctrl, to, Math.min(t, 1))
        const ang = qangle(from, ctrl, to, Math.min(t, 1))
        const side = i % 2 ? 1 : -1
        const s = size * (1.15 - t * 0.45)
        return (
          <g key={i} transform={`translate(${px} ${py}) rotate(${ang + 90 * side})`}>
            <motion.ellipse
              cx="0"
              cy={-s * 0.9}
              rx={s * 0.78}
              ry={s}
              fill={i % 3 ? tone : GREEN.sageDark}
              stroke={GREEN.leafDark}
              strokeOpacity=".3"
              strokeWidth=".6"
              style={{ originX: 0.5, originY: 1 }}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: delay + 0.35 + t * 0.9, duration: 0.7, ease }}
            />
          </g>
        )
      })}
    </g>
  )
}

function Fern({ from, ctrl, to, delay = 0, pairs = 12, size = 18 }) {
  const d = `M${from[0]} ${from[1]} Q${ctrl[0]} ${ctrl[1]} ${to[0]} ${to[1]}`
  return (
    <g>
      <motion.path
        d={d}
        stroke={GREEN.leafDark}
        strokeWidth="1.4"
        fill="none"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ delay, duration: 1.3, ease }}
      />
      {Array.from({ length: pairs }, (_, i) => {
        const t = 0.3 + (i / pairs) * 0.68
        const [px, py] = qpt(from, ctrl, to, t)
        const ang = qangle(from, ctrl, to, t)
        const s = size * (1.1 - t * 0.75)
        return [-1, 1].map((side) => (
          <g key={`${i}${side}`} transform={`translate(${px} ${py}) rotate(${ang + 90 + side * 55})`}>
            <motion.path
              d={leafPath(s, s * 0.28)}
              fill={GREEN.leaf}
              style={{ originX: 0.5, originY: 1 }}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: delay + 0.3 + t * 1, duration: 0.6, ease }}
            />
          </g>
        ))
      })}
    </g>
  )
}

function Lavender({ from, ctrl, to, delay = 0 }) {
  const d = `M${from[0]} ${from[1]} Q${ctrl[0]} ${ctrl[1]} ${to[0]} ${to[1]}`
  return (
    <g>
      <motion.path d={d} stroke={GREEN.stem} strokeWidth="1.3" fill="none" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay, duration: 1.2, ease }} />
      {Array.from({ length: 14 }, (_, i) => {
        const t = 0.62 + (i / 14) * 0.38
        const [px, py] = qpt(from, ctrl, to, t)
        const ang = qangle(from, ctrl, to, t)
        return (
          <g key={i} transform={`translate(${px} ${py}) rotate(${ang + 90 + (i % 2 ? 28 : -28)})`}>
            <motion.ellipse
              cy="-3"
              rx="2.6"
              ry="4.4"
              fill={i % 3 ? '#B9A3CB' : '#A38BB8'}
              style={{ originX: 0.5, originY: 1 }}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: delay + 0.9 + i * 0.04, duration: 0.5 }}
            />
          </g>
        )
      })}
    </g>
  )
}

function BabysBreath({ x, y, delay = 0, spread = 26 }) {
  const dots = Array.from({ length: 11 }, (_, i) => {
    const a = (i / 11) * Math.PI * 2 + i
    const d = spread * (0.35 + ((i * 37) % 10) / 14)
    return [x + Math.cos(a) * d, y + Math.sin(a) * d * 0.8 - 6]
  })
  return (
    <g>
      {dots.map(([dx, dy], i) => (
        <motion.path
          key={`l${i}`}
          d={`M${x} ${y + 16} Q${(x + dx) / 2} ${dy + 10} ${dx} ${dy}`}
          stroke={GREEN.sageDark}
          strokeWidth=".7"
          fill="none"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay, duration: 0.8 }}
        />
      ))}
      {dots.map(([dx, dy], i) => (
        <motion.g
          key={`d${i}`}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          style={{ originX: 0.5, originY: 0.5 }}
          transition={{ delay: delay + 0.6 + i * 0.05, type: 'spring', stiffness: 300, damping: 12 }}
        >
          <circle cx={dx} cy={dy} r={3.4 + (i % 3) * 0.6} fill="#FFFDF8" stroke="#E6DCCF" strokeWidth=".6" />
          <circle cx={dx} cy={dy} r="1" fill="#E9D8B4" />
        </motion.g>
      ))}
    </g>
  )
}

/** Big glossy leaves tucked behind the flowers so the bouquet looks full. */
function BackLeaves({ delay = 0 }) {
  const leaves = [
    [-78, 150, 0], [-52, 170, 1], [-28, 160, 0], [-6, 175, 1], [16, 165, 0], [40, 172, 1], [64, 158, 0], [86, 140, 1], [-96, 130, 1], [104, 128, 0],
  ]
  return (
    <g transform={`translate(${CX} 330)`}>
      {leaves.map(([a, l, dark], i) => (
        <g key={i} transform={`rotate(${a})`}>
          <motion.g
            style={{ originX: 0.5, originY: 1 }}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: delay + i * 0.06, duration: 1, ease }}
          >
            <path d={leafPath(l, l * 0.24)} fill={dark ? GREEN.leafDark : GREEN.leaf} opacity=".9" />
            <path d={`M0 0 L0 ${-l * 0.95}`} stroke="#fff" strokeOpacity=".18" strokeWidth="1" />
          </motion.g>
        </g>
      ))}
    </g>
  )
}

function Stem({ x, y, delay = 0 }) {
  const d = `M${x} ${y} Q${(x + CX) / 2 + (x < CX ? 14 : -14)} ${(y + TIE_Y) / 2 + 30} ${CX + (x - CX) * 0.06} ${TIE_Y + 40}`
  return (
    <motion.path
      d={d}
      stroke={GREEN.stem}
      strokeWidth="2.6"
      fill="none"
      strokeLinecap="round"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ delay, duration: 1, ease }}
    />
  )
}

/* -------------------------------------------------------------- bouquet */
const FLOWERS = [
  // back
  { type: 'tulip', x: 132, y: 318, r: 36, palette: 'peach', rotate: -38, delay: 1.7 },
  { type: 'tulip', x: 470, y: 312, r: 36, palette: 'blush', rotate: 36, delay: 1.8 },
  { type: 'tulip', x: 238, y: 150, r: 30, palette: 'dusty', rotate: -12, delay: 1.9 },
  { type: 'bloom', kind: 'rose', x: 362, y: 150, r: 40, palette: 'wine', rotate: 20, delay: 1.9 },
  { type: 'bloom', kind: 'peony', x: 178, y: 232, r: 54, palette: 'cream', rotate: 10, delay: 1.6 },
  { type: 'bloom', kind: 'rose', x: 420, y: 226, r: 52, palette: 'blush', rotate: -14, delay: 1.7 },
  // middle
  { type: 'bloom', kind: 'rose', x: 228, y: 316, r: 58, palette: 'dusty', rotate: 30, delay: 2.0 },
  { type: 'bloom', kind: 'peony', x: 382, y: 318, r: 60, palette: 'peach', rotate: -8, delay: 2.1 },
  { type: 'bloom', kind: 'peony', x: 296, y: 214, r: 56, palette: 'blush', rotate: 14, delay: 1.8 },
  // front
  { type: 'bloom', kind: 'peony', x: 300, y: 330, r: 74, palette: 'blush', rotate: 0, delay: 2.3 },
  { type: 'bloom', kind: 'rose', x: 196, y: 398, r: 40, palette: 'wine', rotate: -20, delay: 2.5 },
  { type: 'bloom', kind: 'rose', x: 404, y: 402, r: 42, palette: 'cream', rotate: 18, delay: 2.55 },
]

export default function Bouquet({ tag, onTap, className = '' }) {
  return (
    <motion.svg
      viewBox="0 0 600 780"
      className={`overflow-visible ${className}`}
      role="img"
      aria-label="An animated bouquet of flowers"
      onClick={onTap}
      style={{ cursor: onTap ? 'pointer' : undefined }}
    >
      <Defs />
      {/* warm glow behind */}
      <motion.ellipse cx="300" cy="300" rx="300" ry="280" fill="url(#glow)" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 2 }} />
      {/* ground shadow */}
      <ellipse cx="300" cy="760" rx="120" ry="12" fill="#493B37" opacity=".12" />

      <motion.g
        style={{ originX: 0.5, originY: 1 }}
        animate={{ rotate: [-0.8, 0.8, -0.8] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 4 }}
      >
        {/* back paper */}
        <motion.g initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1.1, ease, delay: 0.2 }}>
          <path d="M300 748 L72 318 C96 262 150 248 206 268 C246 238 352 236 394 262 C452 244 504 262 528 316 Z" fill="url(#wrap-back)" />
          <path d="M72 318 C96 262 150 248 206 268 C246 238 352 236 394 262 C452 244 504 262 528 316" fill="none" stroke="#C99B9C" strokeOpacity=".35" />
        </motion.g>

        {/* greenery */}
        <BackLeaves delay={1.1} />
        <Fern from={[CX, 520]} ctrl={[250, 300]} to={[196, 92]} delay={0.9} />
        <Fern from={[CX, 520]} ctrl={[370, 300]} to={[420, 86]} delay={1.0} />
        <Lavender from={[CX, 520]} ctrl={[230, 330]} to={[150, 130]} delay={1.1} />
        <Lavender from={[CX, 520]} ctrl={[380, 330]} to={[468, 140]} delay={1.2} />
        <Lavender from={[CX, 520]} ctrl={[300, 300]} to={[300, 96]} delay={1.25} />
        <Eucalyptus from={[CX, 520]} ctrl={[170, 420]} to={[64, 236]} delay={0.8} />
        <Eucalyptus from={[CX, 520]} ctrl={[430, 420]} to={[540, 228]} delay={0.85} />
        <Eucalyptus from={[CX, 520]} ctrl={[150, 470]} to={[70, 392]} delay={1.0} leaves={7} size={11} tone="#B8C7B0" />
        <Eucalyptus from={[CX, 520]} ctrl={[450, 470]} to={[532, 386]} delay={1.05} leaves={7} size={11} tone="#B8C7B0" />

        {/* stems */}
        {FLOWERS.map((f, i) => (
          <Stem key={`s${i}`} x={f.x} y={f.y + (f.r || 30) * 0.3} delay={0.7 + i * 0.05} />
        ))}

        {/* baby's breath behind blooms */}
        <BabysBreath x={150} y={170} delay={2.6} />
        <BabysBreath x={455} y={168} delay={2.7} />
        <BabysBreath x={300} y={130} delay={2.8} spread={22} />

        {/* flowers */}
        {FLOWERS.map((f, i) =>
          f.type === 'tulip' ? <Tulip key={i} {...f} /> : <Bloom key={i} {...f} />,
        )}

        <BabysBreath x={118} y={262} delay={2.9} spread={20} />
        <BabysBreath x={486} y={258} delay={3.0} spread={20} />

        {/* front wrap */}
        <motion.g initial={{ y: 120, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1.1, ease, delay: 0.35 }}>
          {/* tissue edges */}
          <path d="M104 432 q14-12 28-2 q14-12 28-1 q14-11 28 0 q14-10 28 2 q14-9 28 3 q14-8 28 4 q12-6 24 5 L300 748 Z" fill="#FFF8F0" />
          <path d="M498 424 q-14-12-28-2 q-14-12-28-1 q-14-11-28 0 q-14-10-28 2 q-14-9-28 3 q-14-8-28 4 q-12-6-24 5 L300 748 Z" fill="#FFF8F0" />
          {/* paper panels */}
          <path d="M300 752 L112 440 C176 456 250 468 330 484 Z" fill="url(#wrap-left)" />
          <path d="M300 752 L490 430 C430 458 352 474 276 492 Z" fill="url(#wrap-right)" />
          {/* folds & highlights */}
          <path d="M300 752 L196 452" stroke="#C48E92" strokeOpacity=".35" strokeWidth="1" />
          <path d="M300 752 L404 452" stroke="#fff" strokeOpacity=".45" strokeWidth="1.2" />
          <path d="M276 492 L300 752" stroke="#B9797F" strokeOpacity=".3" />
          <path d="M490 430 C430 458 352 474 276 492" fill="none" stroke="#fff" strokeOpacity=".6" strokeWidth="1.4" />
          {/* tiny printed hearts on the paper */}
          {[
            [170, 500],
            [232, 560],
            [205, 630],
            [378, 520],
            [420, 470],
            [356, 610],
          ].map(([hx, hy], i) => (
            <path
              key={i}
              d={`M${hx} ${hy + 4}s-6-3.6-6-8a3.4 3.4 0 0 1 6-1.9 3.4 3.4 0 0 1 6 1.9c0 4.4-6 8-6 8z`}
              fill="#fff"
              opacity=".5"
            />
          ))}
        </motion.g>

        {/* ribbon */}
        <motion.g initial={{ opacity: 0, scaleX: 0 }} animate={{ opacity: 1, scaleX: 1 }} style={{ originX: 0.5, originY: 0.5 }} transition={{ delay: 3.2, duration: 0.6, ease }}>
          <path d="M205 572 Q300 594 395 568 L398 590 Q300 616 202 594 Z" fill="url(#ribbon)" />
          <path d="M205 576 Q300 598 395 572" stroke="#fff" strokeOpacity=".18" fill="none" />
        </motion.g>
        <motion.g
          style={{ originX: 0.5, originY: 0.35 }}
          initial={{ opacity: 0, scale: 0.2, rotate: -30 }}
          animate={{ opacity: 1, scale: [0.2, 1.12, 0.96, 1], rotate: 0 }}
          transition={{ delay: 3.6, duration: 0.9, ease: 'easeOut' }}
        >
          {/* tails */}
          <path d="M296 592 C284 630 270 664 246 706 L262 712 C284 676 300 640 306 598 Z" fill="#7A4352" />
          <path d="M304 592 C318 632 330 668 354 708 L338 714 C318 680 300 642 294 598 Z" fill="#8A4C5C" />
          {/* loops */}
          <path d="M300 588 C262 548 214 550 222 584 C228 612 270 606 300 588 Z" fill="url(#ribbon)" />
          <path d="M300 588 C338 548 386 550 378 584 C372 612 330 606 300 588 Z" fill="url(#ribbon)" />
          <path d="M300 588 C270 566 240 566 236 584" stroke="#fff" strokeOpacity=".22" fill="none" />
          <path d="M300 588 C330 566 360 566 364 584" stroke="#fff" strokeOpacity=".22" fill="none" />
          <ellipse cx="300" cy="590" rx="13" ry="11" fill="#8E5163" />
          <ellipse cx="297" cy="586" rx="5" ry="3" fill="#fff" opacity=".18" />
        </motion.g>

        {/* hanging tag */}
        {tag && (
          <motion.g
            style={{ originX: 0.06, originY: 0 }}
            initial={{ rotate: -60, opacity: 0 }}
            animate={{ rotate: [-60, 10, -4, 3, 0], opacity: 1 }}
            transition={{ delay: 4, duration: 2.2, ease: 'easeOut' }}
          >
            <path d="M306 598 C320 628 340 640 362 648" stroke="#B8A99A" strokeWidth="1.2" fill="none" />
            <g transform="translate(352 640) rotate(-8)">
              <path d="M0 10 L14 0 H124 a6 6 0 0 1 6 6 V50 a6 6 0 0 1 -6 6 H14 L0 46 Z" fill="#FFFDF8" stroke="#D8C8B6" strokeWidth="1" />
              <circle cx="13" cy="28" r="3.2" fill="none" stroke="#B8A99A" />
              <text x="72" y="36" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="22" fill="#814B58">
                {tag}
              </text>
            </g>
          </motion.g>
        )}
      </motion.g>
    </motion.svg>
  )
}
