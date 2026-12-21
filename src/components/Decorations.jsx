/* Hand-drawn style botanical & paper decorations, as lightweight inline SVG. */

export function Star({ className = '', style }) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={style} aria-hidden="true" fill="currentColor">
      <path d="M12 0c1 7.6 4.4 11 12 12-7.6 1-11 4.4-12 12-1-7.6-4.4-11-12-12 7.6-1 11-4.4 12-12z" />
    </svg>
  )
}

export function Stars({ className = '' }) {
  const stars = [
    { top: '12%', left: '14%', size: 10, delay: '0s' },
    { top: '22%', left: '82%', size: 14, delay: '1.1s' },
    { top: '68%', left: '9%', size: 8, delay: '2.2s' },
    { top: '78%', left: '88%', size: 11, delay: '0.6s' },
    { top: '40%', left: '92%', size: 7, delay: '1.7s' },
    { top: '8%', left: '55%', size: 6, delay: '2.8s' },
  ]
  return (
    <div className={`pointer-events-none absolute inset-0 ${className}`} aria-hidden="true">
      {stars.map((s, i) => (
        <Star
          key={i}
          className="twinkle absolute text-rose"
          style={{ top: s.top, left: s.left, width: s.size, height: s.size, animationDelay: s.delay }}
        />
      ))}
    </div>
  )
}

/** A single line-art stem; add className="draw" to animate the strokes. */
export function FloralSprig({ className = '', style }) {
  return (
    <svg
      viewBox="0 0 120 160"
      className={className}
      style={style}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M60 158C58 122 62 92 60 54" />
      <path d="M60 122c-16-8-24-22-22-34 12 6 20 18 22 34z" />
      <path d="M60 100c16-6 24-20 22-32-12 6-20 18-22 32z" />
      <path d="M60 54c-8-8-10-20-4-28 4 8 6 18 4 28z" />
      <path d="M60 54c8-8 12-18 8-28-6 8-10 18-8 28z" />
      <path d="M60 54c-10-2-20-10-20-20 10 2 16 10 20 20z" />
      <path d="M60 54c10-2 20-10 20-20-10 2-16 10-20 20z" />
      <path d="M59 140c-8-2-14-8-16-14" />
      <circle cx="60" cy="50" r="2.4" />
    </svg>
  )
}

function Leaf({ x, y, r, s = 1 }) {
  return <path transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} d="M0 0C6-8 18-10 30-4 18 3 6 4 0 0z" />
}

function Blossom({ x, y, s = 1, fill }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse key={a} cx="0" cy="-8" rx="5.2" ry="8" transform={`rotate(${a})`} fill={fill} />
      ))}
      <circle r="2.6" fill="#814B58" stroke="none" />
    </g>
  )
}

/** A larger botanical cluster for corners and editorial backdrops. */
export function FloralCluster({ className = '', style, tint = '#D9A7A7' }) {
  return (
    <svg viewBox="0 0 220 260" className={className} style={style} aria-hidden="true">
      <g fill="none" stroke="#B8A99A" strokeWidth="1.1" strokeLinecap="round">
        <path d="M40 258C60 200 90 150 150 92" />
        <path d="M86 176c20-16 48-24 76-22" />
        <path d="M70 206c-14-26-16-52-6-80" />
        <path d="M118 126c-8-22-6-44 6-62" />
      </g>
      <g fill="#C9B9A6" fillOpacity=".55" stroke="#B8A99A" strokeWidth=".8">
        <Leaf x={58} y={222} r={-70} s={1.1} />
        <Leaf x={78} y={190} r={-20} />
        <Leaf x={104} y={150} r={-60} s={0.9} />
        <Leaf x={120} y={168} r={10} s={0.8} />
        <Leaf x={66} y={160} r={-110} s={0.8} />
        <Leaf x={132} y={110} r={-30} s={0.8} />
        <Leaf x={140} y={156} r={20} s={0.7} />
      </g>
      <g stroke="#814B58" strokeWidth=".6" strokeOpacity=".35">
        <Blossom x={152} y={90} s={1.25} fill={tint} />
        <Blossom x={164} y={152} s={0.9} fill="#EBD4D3" />
        <Blossom x={64} y={124} s={1} fill="#EBD4D3" />
        <Blossom x={124} y={62} s={0.7} fill={tint} />
      </g>
      <g fill="#814B58" fillOpacity=".5">
        <circle cx="96" cy="120" r="2" />
        <circle cx="180" cy="118" r="1.6" />
        <circle cx="46" cy="190" r="1.8" />
      </g>
    </svg>
  )
}

export function PetalShape({ className = '', style, color = '#D9A7A7' }) {
  return (
    <svg viewBox="0 0 20 26" className={className} style={style} aria-hidden="true">
      <path d="M10 0c6 6 9 15 0 26C1 15 4 6 10 0z" fill={color} />
      <path d="M10 4v18" stroke="#fff" strokeOpacity=".35" strokeWidth=".8" />
    </svg>
  )
}

/** Poured wax seal with a little heart. */
export function WaxSeal({ color = '#814B58', className = '', initial }) {
  const blobs = Array.from({ length: 14 }, (_, i) => {
    const a = (i / 14) * Math.PI * 2
    const r = 41 + (i % 3) * 1.6
    return { cx: 50 + Math.cos(a) * r, cy: 50 + Math.sin(a) * r, r: 6 + (i % 2) * 1.5 }
  })
  const id = `seal-${color.replace('#', '')}`
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <defs>
        <radialGradient id={id} cx="38%" cy="32%" r="75%">
          <stop offset="0%" stopColor="#fff" stopOpacity=".28" />
          <stop offset="45%" stopColor={color} stopOpacity="1" />
          <stop offset="100%" stopColor="#000" stopOpacity=".25" />
        </radialGradient>
      </defs>
      <g fill={color}>
        <circle cx="50" cy="50" r="42" />
        {blobs.map((b, i) => (
          <circle key={i} {...b} />
        ))}
      </g>
      <circle cx="50" cy="50" r="44" fill={`url(#${id})`} />
      <circle cx="50" cy="50" r="30" fill="none" stroke="#fff" strokeOpacity=".28" strokeWidth="1.4" />
      <circle cx="50" cy="50" r="26" fill="none" stroke="#000" strokeOpacity=".12" strokeWidth="1" />
      {initial ? (
        <text x="50" y="60" textAnchor="middle" fontFamily="Allura, cursive" fontSize="30" fill="#fff" fillOpacity=".75">
          {initial}
        </text>
      ) : (
        <path
          d="M50 64S36 55.6 36 46.2a7.6 7.6 0 0 1 14-4.2 7.6 7.6 0 0 1 14 4.2C64 55.6 50 64 50 64z"
          fill="#fff"
          fillOpacity=".55"
        />
      )}
    </svg>
  )
}

/** Small typographic ornament used between headings. */
export function Ornament({ className = '' }) {
  return (
    <div className={`flex items-center justify-center gap-3 text-taupe ${className}`} aria-hidden="true">
      <span className="h-px w-12 bg-current opacity-60" />
      <Star className="h-2.5 w-2.5 text-rose" />
      <span className="h-px w-12 bg-current opacity-60" />
    </div>
  )
}

/** Hand-drawn curved arrow for annotations. */
export function ScribbleArrow({ className = '' }) {
  return (
    <svg viewBox="0 0 80 50" className={className} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" aria-hidden="true">
      <path d="M4 8c18-6 44 0 58 24" />
      <path d="M52 30l10 4 2-11" />
    </svg>
  )
}
