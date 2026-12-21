import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronUp, Pause, Play, Volume2, VolumeX } from 'lucide-react'
import { siteConfig } from '../data/siteConfig'
import { useMusic } from '../hooks/useMusic'

const fmt = (s) => {
  if (!Number.isFinite(s)) return '0:00'
  const m = Math.floor(s / 60)
  return `${m}:${String(Math.floor(s % 60)).padStart(2, '0')}`
}

/** Compact floating player: play/pause, progress, volume. */
export default function MusicPlayer() {
  const { available, playing, toggle, time, duration, seek, volume, setVolume, muted, setMuted } = useMusic()
  const [expanded, setExpanded] = useState(false)
  if (!available) return null

  const progress = duration ? (time / duration) * 100 : 0
  const shownVolume = muted ? 0 : volume

  return (
    <motion.div
      className="fixed bottom-4 left-4 z-[80] sm:bottom-6 sm:left-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1, duration: 0.8 }}
    >
      <AnimatePresence>
        {expanded && (
          <motion.div
            id="music-panel"
            className="paper mb-3 w-64 rounded-2xl border border-taupe/30 p-4 shadow-[0_20px_50px_-24px_rgba(73,59,55,.6)]"
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.35 }}
          >
            <p className="font-serif text-lg leading-tight text-espresso">{siteConfig.music.title}</p>
            <p className="text-[0.62rem] uppercase tracking-[0.22em] text-taupe">{siteConfig.music.artist}</p>

            <label className="mt-4 block">
              <span className="sr-only">Song progress</span>
              <input
                type="range"
                className="range"
                min={0}
                max={duration || 0}
                step={0.1}
                value={time}
                onChange={(e) => seek(Number(e.target.value))}
                style={{ '--fill': `${progress}%` }}
              />
            </label>
            <div className="mt-1 flex justify-between text-[0.62rem] tabular-nums text-espresso/55">
              <span>{fmt(time)}</span>
              <span>{fmt(duration)}</span>
            </div>

            <div className="mt-3 flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMuted(!muted)}
                className="text-espresso/70 transition hover:text-burgundy"
                aria-label={muted ? 'Unmute' : 'Mute'}
              >
                {muted || volume === 0 ? <VolumeX size={16} strokeWidth={1.5} /> : <Volume2 size={16} strokeWidth={1.5} />}
              </button>
              <label className="flex-1">
                <span className="sr-only">Volume</span>
                <input
                  type="range"
                  className="range"
                  min={0}
                  max={1}
                  step={0.01}
                  value={shownVolume}
                  onChange={(e) => {
                    setVolume(Number(e.target.value))
                    if (muted) setMuted(false)
                  }}
                  style={{ '--fill': `${shownVolume * 100}%` }}
                />
              </label>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex items-center gap-1 rounded-full border border-taupe/35 bg-ivory/85 p-1.5 pr-3 shadow-[0_14px_34px_-18px_rgba(73,59,55,.6)] backdrop-blur-md">
        <button
          type="button"
          onClick={toggle}
          className="relative grid h-10 w-10 place-items-center rounded-full bg-burgundy text-ivory transition hover:bg-espresso"
          aria-label={playing ? 'Pause music' : 'Play music'}
        >
          <span className={`absolute inset-1 rounded-full border border-dashed border-ivory/25 ${playing ? 'spin-slow' : ''}`} aria-hidden="true" />
          {playing ? <Pause size={15} strokeWidth={1.6} /> : <Play size={15} strokeWidth={1.6} className="translate-x-[1px]" />}
        </button>

        <div className="ml-2 hidden min-w-0 sm:block">
          <p className="max-w-[9rem] truncate font-serif text-[0.95rem] leading-none text-espresso">{siteConfig.music.title}</p>
          <div className="mt-1.5 flex h-2.5 items-end gap-[3px]" aria-hidden="true">
            {[0, 1, 2, 3].map((i) => (
              <motion.span
                key={i}
                className="w-[2px] rounded-full bg-burgundy/70"
                animate={playing ? { height: ['30%', '100%', '45%', '80%', '30%'] } : { height: '30%' }}
                transition={playing ? { duration: 1.4 + i * 0.2, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.3 }}
              />
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setExpanded((e) => !e)}
          className="ml-1 grid h-8 w-8 place-items-center rounded-full text-espresso/70 transition hover:text-burgundy"
          aria-label={expanded ? 'Hide music controls' : 'Show music controls'}
          aria-expanded={expanded}
          aria-controls="music-panel"
        >
          <ChevronUp size={16} strokeWidth={1.5} className={`transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`} />
        </button>
      </div>
    </motion.div>
  )
}
