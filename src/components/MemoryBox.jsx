import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { RotateCcw, Shuffle, X } from 'lucide-react'
import { siteConfig, fill } from '../data/siteConfig'
import { useDialog } from '../hooks/useDialog'
import ChapterSection from './ChapterSection'
import Photo from './Photo'
import { Star } from './Decorations'

const ease = [0.22, 1, 0.36, 1]
const ROT = [-8, 5, -3, 7, -6, 4, -2, 6]

export default function MemoryBox() {
  const { memoryBox } = siteConfig
  const [open, setOpen] = useState(false)
  const [zoom, setZoom] = useState(null)
  const [memory, setMemory] = useState(null)
  const bag = useRef([])

  const items = memoryBox.items.slice(0, 8)
  const memories = memoryBox.randomMemories.map(fill)

  const randomMemory = () => {
    if (!open) setOpen(true)
    if (!bag.current.length) {
      // shuffle-bag: every memory appears once before any repeats
      bag.current = memories.map((_, i) => i).sort(() => Math.random() - 0.5)
      if (memory && bag.current[0] === memory.index && bag.current.length > 1) bag.current.push(bag.current.shift())
    }
    const index = bag.current.shift()
    setMemory({ index, text: memories[index], key: Date.now() })
  }

  return (
    <ChapterSection
      id="chapter-five"
      number="05"
      chapter={memoryBox.chapter}
      label={memoryBox.label}
      title={memoryBox.title}
      intro={memoryBox.intro}
      tone="champagne"
    >
      <div className="relative mx-auto flex max-w-5xl flex-col items-center">
        {/* floating memories */}
        <div className="relative z-10 flex min-h-[19rem] w-full items-end justify-center sm:min-h-[16rem]">
          <AnimatePresence>
            {open && (
              <ul className="grid w-full grid-cols-3 gap-3 sm:flex sm:flex-wrap sm:items-end sm:justify-center sm:gap-5" role="list" aria-label="Memories from the box">
                {items.map((item, i) => (
                  <motion.li
                    key={i}
                    className="sm:w-28 md:w-36"
                    initial={{ opacity: 0, y: 220, scale: 0.3, rotate: 0 }}
                    animate={{ opacity: 1, y: 0, scale: 1, rotate: ROT[i % ROT.length] }}
                    exit={{ opacity: 0, y: 200, scale: 0.3, transition: { duration: 0.5, delay: (items.length - i) * 0.04 } }}
                    transition={{ duration: 1.1, ease, delay: 0.55 + i * 0.12 }}
                  >
                    <div className="float-soft" style={{ animationDelay: `${i * 0.6}s` }}>
                      <button
                        type="button"
                        onClick={() => setZoom(item)}
                        className="block w-full transition-transform duration-500 hover:-translate-y-2 hover:scale-[1.04]"
                        aria-label={item.type === 'photo' ? `Look closer: ${fill(item.caption)}` : `Read note: ${fill(item.text)}`}
                      >
                        {item.type === 'photo' ? (
                          <div className="polaroid pb-2">
                            <Photo src={item.src} alt="" ratio="1/1" />
                            <p className="truncate px-0.5 pt-1.5 text-left font-hand text-base leading-none text-espresso/80 sm:text-lg">{fill(item.caption)}</p>
                          </div>
                        ) : (
                          <div className="paper flex aspect-square items-center justify-center p-3 shadow-[0_14px_30px_-18px_rgba(73,59,55,.55)]">
                            <p className="line-clamp-5 text-center font-hand text-base leading-tight text-burgundy sm:text-xl">{fill(item.text)}</p>
                          </div>
                        )}
                      </button>
                    </div>
                  </motion.li>
                ))}
              </ul>
            )}
          </AnimatePresence>
        </div>

        {/* the box */}
        <div className="relative mt-8 w-[min(80vw,340px)]">
          <AnimatePresence>
            {open && (
              <motion.div
                className="glow-pulse pointer-events-none absolute bottom-[45%] left-1/2 h-[26rem] w-[26rem] rounded-full"
                style={{ background: 'radial-gradient(circle, rgba(255,214,140,1) 0%, rgba(255,200,130,.55) 30%, rgba(255,214,160,.18) 52%, transparent 68%)' }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.4, ease }}
                aria-hidden="true"
              />
            )}
          </AnimatePresence>

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="group relative block w-full"
            aria-expanded={open}
            aria-label={open ? 'Close the memory box' : 'Open the memory box'}
          >
            <VintageBox open={open} />
          </button>
        </div>

        {/* actions */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
          {!open ? (
            <button type="button" className="btn-elegant" onClick={() => setOpen(true)}>
              {memoryBox.openLabel}
            </button>
          ) : (
            <button type="button" className="btn-ghost" onClick={() => setOpen(false)}>
              <RotateCcw size={13} /> Close the box
            </button>
          )}
          <button type="button" className={open ? 'btn-elegant' : 'btn-ghost'} onClick={randomMemory}>
            <Shuffle size={14} /> {memoryBox.randomButton}
          </button>
        </div>

        {/* random memory card */}
        <div className="mt-10 min-h-[12rem] w-full max-w-md" aria-live="polite">
          <AnimatePresence mode="wait">
            {memory && (
              <motion.div
                key={memory.key}
                className="paper relative px-8 pb-8 pt-10 text-center shadow-[0_24px_50px_-30px_rgba(73,59,55,.6)]"
                style={{ transformPerspective: 900 }}
                initial={{ opacity: 0, rotateX: -70, y: 30 }}
                animate={{ opacity: 1, rotateX: 0, y: 0 }}
                exit={{ opacity: 0, rotateX: 50, y: -20 }}
                transition={{ duration: 0.8, ease }}
              >
                <span className="tape -top-3 left-1/2 -translate-x-1/2 rotate-[3deg]" />
                <p className="text-[0.6rem] uppercase tracking-[0.32em] text-taupe">
                  Memory N° {String(memory.index + 1).padStart(2, '0')} of {String(memories.length).padStart(2, '0')}
                </p>
                <p className="mt-4 font-hand text-[1.9rem] leading-snug text-burgundy">{memory.text}</p>
                <Star className="absolute bottom-4 right-5 h-3 w-3 text-rose" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <ZoomedMemory item={zoom} onClose={() => setZoom(null)} />
    </ChapterSection>
  )
}

function VintageBox({ open }) {
  return (
    <div className="relative" style={{ aspectRatio: '1.35 / 1' }}>
      {/* inner back wall (visible once open) */}
      <div className="absolute inset-x-[2%] top-[26%] h-[12%] rounded-t-sm bg-[#5e4a42]" />
      {/* body */}
      <div
        className="absolute inset-x-0 bottom-0 top-[30%] overflow-hidden rounded-[6px] shadow-[0_40px_60px_-30px_rgba(73,59,55,.75)]"
        style={{ background: 'linear-gradient(180deg, #C9B39C 0%, #B89F87 100%)' }}
      >
        <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'repeating-linear-gradient(90deg, rgba(255,255,255,.08) 0 2px, transparent 2px 9px)' }} />
        <div className="absolute inset-x-0 top-0 h-[10%] bg-gradient-to-b from-black/15 to-transparent" />
        {/* ribbon */}
        <div className="absolute inset-y-0 left-1/2 w-[11%] -translate-x-1/2 bg-burgundy shadow-[inset_0_0_6px_rgba(0,0,0,.25)]" />
        {/* label */}
        <div className="absolute left-[9%] top-1/2 w-[30%] -translate-y-1/2 border border-espresso/25 bg-ivory/90 px-2 py-2.5 text-center">
          <p className="font-script text-[clamp(1.1rem,4vw,1.6rem)] leading-none text-burgundy">Memories</p>
          <p className="mt-1 text-[0.45rem] uppercase tracking-[0.25em] text-espresso/60">keep forever</p>
        </div>
      </div>

      {/* lid */}
      <motion.div
        className="absolute inset-x-[-4%] top-[18%] h-[17%]"
        style={{ transformOrigin: '90% 100%' }}
        initial={false}
        animate={open ? { y: '-150%', x: '22%', rotate: 16, opacity: 0 } : { y: '0%', x: '0%', rotate: 0, opacity: 1 }}
        transition={{ duration: 1, ease, opacity: { delay: open ? 0.45 : 0, duration: 0.5 } }}
      >
        <div className="relative h-full w-full rounded-[5px] shadow-[0_8px_14px_-6px_rgba(73,59,55,.6)]" style={{ background: 'linear-gradient(180deg, #D4BEA7 0%, #BFA68D 100%)' }}>
          <div className="absolute inset-y-0 left-1/2 w-[10.5%] -translate-x-1/2 bg-burgundy" />
          <div className="absolute inset-x-0 top-1/2 h-[30%] -translate-y-1/2 bg-burgundy/95" />
        </div>
        {/* bow */}
        <motion.svg
          viewBox="0 0 120 70"
          className="absolute -top-[95%] left-1/2 w-[36%] -translate-x-1/2"
          initial={false}
          animate={open ? { scale: 0.2, opacity: 0, rotate: -40 } : { scale: 1, opacity: 1, rotate: 0 }}
          transition={{ duration: 0.5, ease }}
          aria-hidden="true"
        >
          <path d="M60 40C40 10 8 8 10 30c2 18 30 16 50 10z" fill="#814B58" />
          <path d="M60 40c20-30 52-32 50-10-2 18-30 16-50 10z" fill="#743f4c" />
          <path d="M58 42 38 68l10-2 8 4 4-26zM62 42l20 26-10-2-8 4-4-26z" fill="#6b3d48" />
          <path d="M22 26c8-6 20-2 30 10M98 26c-8-6-20-2-30 10" stroke="#fff" strokeOpacity=".2" fill="none" />
          <ellipse cx="60" cy="40" rx="9" ry="8" fill="#8f5865" />
        </motion.svg>
      </motion.div>

      {!open && (
        <span className="absolute -bottom-9 left-0 right-0 text-center font-hand text-lg text-espresso/60 transition-colors group-hover:text-burgundy">
          tap the box
        </span>
      )}
    </div>
  )
}

function ZoomedMemory({ item, onClose }) {
  const open = Boolean(item)
  const ref = useDialog(open, onClose)
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={ref}
          role="dialog"
          aria-modal="true"
          aria-label="Memory"
          className="fixed inset-0 z-[85] flex items-center justify-center bg-[#2b2321]/75 p-6 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="relative w-full max-w-sm"
            initial={{ scale: 0.8, rotate: -6, y: 40 }}
            animate={{ scale: 1, rotate: -1.5, y: 0 }}
            exit={{ scale: 0.85, opacity: 0 }}
            transition={{ duration: 0.6, ease }}
            onClick={(e) => e.stopPropagation()}
          >
            {item.type === 'photo' ? (
              <div className="polaroid pb-5">
                <Photo src={item.src} alt={fill(item.caption)} ratio="1/1" eager />
                <p className="pt-4 text-center font-hand text-3xl text-espresso">{fill(item.caption)}</p>
              </div>
            ) : (
              <div className="paper px-8 py-14 text-center shadow-2xl">
                <span className="tape -top-3 left-1/2 -translate-x-1/2" />
                <p className="font-hand text-[2.1rem] leading-snug text-burgundy">{fill(item.text)}</p>
              </div>
            )}
            <button type="button" onClick={onClose} className="icon-btn absolute -right-3 -top-12 text-ivory" aria-label="Close" data-autofocus>
              <X size={18} strokeWidth={1.4} />
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
