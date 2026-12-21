import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { siteConfig } from '../data/siteConfig'

const MusicContext = createContext(null)

const VOLUME_KEY = 'uwma:volume'
const MUTED_KEY = 'uwma:muted'

function readStored(key, fallback) {
  try {
    const value = localStorage.getItem(key)
    return value === null ? fallback : JSON.parse(value)
  } catch {
    return fallback
  }
}

/**
 * One shared <audio> for the whole site. Audio never starts by itself: it only
 * plays after a click (opening the envelope or pressing play).
 */
export function MusicProvider({ children }) {
  const { src, volume: defaultVolume = 0.5 } = siteConfig.music
  const audioRef = useRef(null)
  const gainRef = useRef(1) // used for fades, multiplied with the user volume
  const fadeRef = useRef(0)
  const [available, setAvailable] = useState(Boolean(src))
  const [playing, setPlaying] = useState(false)
  const [volume, setVolume] = useState(() => readStored(VOLUME_KEY, defaultVolume))
  const [muted, setMuted] = useState(() => readStored(MUTED_KEY, false))
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(0)

  const volumeRef = useRef(volume)
  const mutedRef = useRef(muted)

  const apply = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.volume = Math.max(0, Math.min(1, mutedRef.current ? 0 : volumeRef.current * gainRef.current))
  }, [])

  useEffect(() => {
    if (!src) return undefined
    const audio = new Audio()
    audio.preload = 'metadata'
    audio.loop = true
    audio.src = src
    audioRef.current = audio
    const onTime = () => setTime(audio.currentTime)
    const onMeta = () => setDuration(audio.duration || 0)
    const onPlay = () => setPlaying(true)
    const onPause = () => setPlaying(false)
    const onError = () => setAvailable(false)
    audio.addEventListener('timeupdate', onTime)
    audio.addEventListener('loadedmetadata', onMeta)
    audio.addEventListener('play', onPlay)
    audio.addEventListener('pause', onPause)
    audio.addEventListener('error', onError)
    apply()
    return () => {
      cancelAnimationFrame(fadeRef.current)
      audio.pause()
      audio.removeEventListener('timeupdate', onTime)
      audio.removeEventListener('loadedmetadata', onMeta)
      audio.removeEventListener('play', onPlay)
      audio.removeEventListener('pause', onPause)
      audio.removeEventListener('error', onError)
      audio.removeAttribute('src')
      audioRef.current = null
    }
  }, [src, apply])

  useEffect(() => {
    volumeRef.current = volume
    apply()
    try {
      localStorage.setItem(VOLUME_KEY, JSON.stringify(volume))
    } catch {
      /* storage unavailable — fine */
    }
  }, [volume, apply])

  useEffect(() => {
    mutedRef.current = muted
    apply()
    try {
      localStorage.setItem(MUTED_KEY, JSON.stringify(muted))
    } catch {
      /* storage unavailable — fine */
    }
  }, [muted, apply])

  const ramp = useCallback(
    (to, ms, done) => {
      cancelAnimationFrame(fadeRef.current)
      const from = gainRef.current
      const start = performance.now()
      const step = (now) => {
        const t = Math.min(1, (now - start) / ms)
        const eased = t * t * (3 - 2 * t)
        gainRef.current = from + (to - from) * eased
        apply()
        if (t < 1) fadeRef.current = requestAnimationFrame(step)
        else done?.()
      }
      fadeRef.current = requestAnimationFrame(step)
    },
    [apply],
  )

  const play = useCallback(
    ({ fadeIn = 1800 } = {}) => {
      const audio = audioRef.current
      if (!audio) return
      audio.loop = true
      gainRef.current = fadeIn ? 0 : 1
      apply()
      const attempt = audio.play()
      if (attempt?.catch) attempt.catch(() => setPlaying(false))
      if (fadeIn) ramp(1, fadeIn)
    },
    [apply, ramp],
  )

  const pause = useCallback(() => {
    cancelAnimationFrame(fadeRef.current)
    audioRef.current?.pause()
  }, [])

  const toggle = useCallback(() => {
    if (audioRef.current?.paused) play({ fadeIn: 600 })
    else pause()
  }, [play, pause])

  /** Lets the song drift to a gentle stop (used by the final surprise). */
  const fadeOut = useCallback(
    (ms = 12000) => {
      const audio = audioRef.current
      if (!audio || audio.paused) return
      audio.loop = false
      ramp(0, ms, () => {
        audio.pause()
        gainRef.current = 1
        apply()
      })
    },
    [ramp, apply],
  )

  const seek = useCallback((seconds) => {
    const audio = audioRef.current
    if (audio && Number.isFinite(seconds)) audio.currentTime = seconds
  }, [])

  const value = useMemo(
    () => ({ available, playing, volume, muted, time, duration, play, pause, toggle, fadeOut, seek, setVolume, setMuted }),
    [available, playing, volume, muted, time, duration, play, pause, toggle, fadeOut, seek],
  )

  return <MusicContext.Provider value={value}>{children}</MusicContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useMusic() {
  const ctx = useContext(MusicContext)
  if (!ctx) throw new Error('useMusic must be used inside <MusicProvider>')
  return ctx
}
