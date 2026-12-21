import { useState } from 'react'

const FALLBACK = '/images/placeholder.svg'

/**
 * Lazy-loaded photograph with a fixed aspect ratio (no layout shift),
 * a soft fade-in, the "film" colour grade and a graceful fallback image.
 */
export default function Photo({ src, alt = '', ratio, className = '', imgClassName = '', eager = false, film = true }) {
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(false)

  return (
    <div
      className={`relative overflow-hidden bg-blush/40 ${className}`}
      style={ratio ? { aspectRatio: ratio } : undefined}
    >
      <img
        src={failed || !src ? FALLBACK : src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        draggable="false"
        onLoad={() => setLoaded(true)}
        onError={() => {
          if (!failed) setFailed(true)
        }}
        className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-[1400ms] ease-[cubic-bezier(.22,1,.36,1)] ${
          film ? 'film' : ''
        } ${loaded ? 'opacity-100' : 'opacity-0'} ${imgClassName}`}
      />
    </div>
  )
}
