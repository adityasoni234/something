import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react'
import { siteConfig, fill } from '../data/siteConfig'
import { useDialog } from '../hooks/useDialog'
import ChapterSection from './ChapterSection'
import Photo from './Photo'
import { Star } from './Decorations'

const ease = [0.22, 1, 0.36, 1]

export default function MemoryTimeline() {
  const { timeline } = siteConfig
  const events = timeline.events.map((e) => ({
    ...e,
    title: fill(e.title),
    description: fill(e.description),
    note: fill(e.note || ''),
  }))
  const trackRef = useRef(null)
  const [progress, setProgress] = useState(0)
  const [edges, setEdges] = useState({ start: true, end: false })
  const [active, setActive] = useState(null)

  const measure = useCallback(() => {
    const el = trackRef.current
    if (!el) return
    const max = el.scrollWidth - el.clientWidth
    const p = max > 0 ? el.scrollLeft / max : 1
    setProgress(p)
    setEdges({ start: el.scrollLeft < 8, end: el.scrollLeft > max - 8 })
  }, [])

  useEffect(() => {
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [measure])

  const scrollByCard = (dir) => {
    const el = trackRef.current
    if (!el) return
    const card = el.querySelector('li')
    const step = card ? card.getBoundingClientRect().width + 40 : el.clientWidth * 0.8
    el.scrollBy({ left: dir * step, behavior: 'smooth' })
  }

  return (
    <ChapterSection
      id="chapter-two"
      number="02"
      chapter={timeline.chapter}
      label={timeline.label}
      title={timeline.title}
      intro={timeline.intro}
      tone="champagne"
    >
      {/* controls */}
      <div className="mb-8 flex items-center gap-6">
        <div className="relative h-px flex-1 bg-taupe/40" aria-hidden="true">
          <div className="absolute inset-y-0 left-0 bg-burgundy transition-[width] duration-300" style={{ width: `${Math.max(6, progress * 100)}%` }} />
        </div>
        <div className="flex gap-2">
          <button type="button" className="icon-btn text-espresso disabled:opacity-30" onClick={() => scrollByCard(-1)} disabled={edges.start} aria-label="Previous memories">
            <ChevronLeft size={18} strokeWidth={1.3} />
          </button>
          <button type="button" className="icon-btn text-espresso disabled:opacity-30" onClick={() => scrollByCard(1)} disabled={edges.end} aria-label="More memories">
            <ChevronRight size={18} strokeWidth={1.3} />
          </button>
        </div>
      </div>

      <div className="-mx-6 md:-mx-10">
        <ol
          ref={trackRef}
          onScroll={measure}
          className="no-scrollbar flex snap-x snap-mandatory scroll-px-6 gap-10 overflow-x-auto px-6 pb-6 md:scroll-px-10 md:px-10"
          aria-label="Memory timeline"
        >
          {events.map((event, i) => (
            <motion.li
              key={i}
              className="w-[78vw] shrink-0 snap-start sm:w-[22rem] lg:w-[24rem]"
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1, ease, delay: Math.min(i, 3) * 0.12 }}
            >
              {/* line + node */}
              <div className="relative mb-7 flex items-center" aria-hidden="true">
                <span className="relative z-10 grid h-4 w-4 place-items-center rounded-full border border-burgundy bg-champagne">
                  <span className="h-1.5 w-1.5 rounded-full bg-burgundy" />
                </span>
                <span className="absolute left-4 right-[-2.5rem] h-px bg-taupe/60" />
              </div>

              <p className="text-[0.62rem] uppercase tracking-[0.3em] text-burgundy/80">{event.date}</p>
              <button type="button" onClick={() => setActive(i)} className="group mt-3 block w-full text-left" aria-label={`Open memory: ${event.title}`}>
                <div className="relative overflow-hidden">
                  <Photo src={event.image} alt="" ratio="4/3" imgClassName="group-hover:scale-[1.06]" />
                  <span
                    className="display absolute -bottom-2 left-3 text-7xl text-ivory/90 mix-blend-soft-light"
                    aria-hidden="true"
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="mt-5 font-serif text-[1.9rem] leading-tight text-espresso transition-colors group-hover:text-burgundy">{event.title}</h3>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-espresso/65">{event.description}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-[0.62rem] uppercase tracking-[0.28em] text-espresso/70 transition-colors group-hover:text-burgundy">
                  Open memory <ArrowRight size={13} strokeWidth={1.4} className="transition-transform group-hover:translate-x-1" />
                </span>
              </button>
            </motion.li>
          ))}
          <li className="w-6 shrink-0 md:w-24" aria-hidden="true" />
        </ol>
      </div>

      <MemoryPanel events={events} index={active} onChange={setActive} onClose={() => setActive(null)} />
    </ChapterSection>
  )
}

function MemoryPanel({ events, index, onChange, onClose }) {
  const open = index !== null
  const ref = useDialog(open, onClose, {
    onKey: (e) => {
      if (e.key === 'ArrowRight' && index < events.length - 1) onChange(index + 1)
      if (e.key === 'ArrowLeft' && index > 0) onChange(index - 1)
    },
  })
  const event = open ? events[index] : null
  const wide = typeof window !== 'undefined' && window.matchMedia('(min-width: 768px)').matches

  return (
    <AnimatePresence>
      {open && (
        <motion.div key="panel" className="fixed inset-0 z-[85]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
          <button type="button" className="absolute inset-0 h-full w-full cursor-default bg-espresso/45 backdrop-blur-[3px]" onClick={onClose} aria-label="Close memory" tabIndex={-1} />
          <motion.aside
            ref={ref}
            role="dialog"
            aria-modal="true"
            aria-label={event.title}
            className="paper absolute inset-x-0 bottom-0 max-h-[92svh] overflow-y-auto rounded-t-2xl shadow-2xl md:inset-y-0 md:left-auto md:right-0 md:max-h-none md:w-[34rem] md:rounded-none"
            initial={wide ? { x: '100%' } : { y: '100%' }}
            animate={{ x: 0, y: 0 }}
            exit={wide ? { x: '100%' } : { y: '100%' }}
            transition={{ duration: 0.7, ease }}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-taupe/25 bg-paper/90 px-6 py-4 backdrop-blur md:px-10">
              <span className="font-serif text-sm italic text-espresso/60">
                Memory {String(index + 1).padStart(2, '0')} of {String(events.length).padStart(2, '0')}
              </span>
              <button type="button" onClick={onClose} className="icon-btn text-espresso" aria-label="Close memory" data-autofocus>
                <X size={17} strokeWidth={1.4} />
              </button>
            </div>

            <AnimatePresence mode="wait">
              <motion.article
                key={index}
                className="px-6 pb-10 pt-8 md:px-10"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.55, ease }}
              >
                {event.image && <Photo src={event.image} alt={event.title} ratio="4/3" eager />}
                <p className="mt-8 text-[0.62rem] uppercase tracking-[0.3em] text-burgundy">{event.date}</p>
                <h3 className="display mt-3 text-5xl text-espresso">{event.title}</h3>
                <p className="mt-5 font-serif text-xl leading-relaxed text-espresso/80">{event.description}</p>

                {event.note && (
                  <div className="relative mt-10 rotate-[-1.2deg] bg-ivory px-6 pb-6 pt-7 shadow-[0_14px_30px_-20px_rgba(73,59,55,.5)]">
                    <span className="tape -top-3 left-8 rotate-[-6deg]" />
                    <Star className="absolute right-4 top-4 h-3 w-3 text-rose" />
                    <p className="font-hand text-[1.7rem] leading-snug text-burgundy">{event.note}</p>
                  </div>
                )}

                <div className="mt-12 flex items-center justify-between gap-4 border-t border-taupe/30 pt-6">
                  <button
                    type="button"
                    className="btn-ghost disabled:pointer-events-none disabled:opacity-30"
                    disabled={index === 0}
                    onClick={() => onChange(index - 1)}
                  >
                    <ChevronLeft size={14} /> Previous
                  </button>
                  <button
                    type="button"
                    className="btn-ghost disabled:pointer-events-none disabled:opacity-30"
                    disabled={index === events.length - 1}
                    onClick={() => onChange(index + 1)}
                  >
                    Next <ChevronRight size={14} />
                  </button>
                </div>
              </motion.article>
            </AnimatePresence>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
