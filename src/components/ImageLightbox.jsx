import { useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useDialog } from '../hooks/useDialog'

const ease = [0.22, 1, 0.36, 1]

/** Full-screen photo viewer with keyboard, button and swipe navigation. */
export default function ImageLightbox({ items, index, onChange, onClose }) {
  const open = index !== null && index !== undefined
  const direction = useRef(1)

  const go = (step) => {
    if (!open) return
    direction.current = step
    onChange((index + step + items.length) % items.length)
  }

  const dialogRef = useDialog(open, onClose, {
    onKey: (e) => {
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    },
  })

  const item = open ? items[index] : null

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          className="fixed inset-0 z-[85] flex flex-col bg-[#2b2321]/95 text-ivory backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center justify-between px-5 py-4 md:px-8">
            <span className="font-serif text-sm italic tracking-wide text-ivory/60">
              {String(index + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
            </span>
            <button type="button" onClick={onClose} className="icon-btn text-ivory" aria-label="Close photo viewer" data-autofocus>
              <X size={18} strokeWidth={1.4} />
            </button>
          </div>

          <div className="relative flex flex-1 items-center justify-center overflow-hidden px-4 md:px-24">
            <AnimatePresence mode="popLayout" initial={false} custom={direction.current}>
              <motion.figure
                key={index}
                custom={direction.current}
                className="flex max-h-full w-full max-w-4xl flex-col items-center"
                variants={{
                  enter: (d) => ({ opacity: 0, x: d * 80 }),
                  center: { opacity: 1, x: 0 },
                  exit: (d) => ({ opacity: 0, x: d * -80 }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.6, ease }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.25}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -70) go(1)
                  else if (info.offset.x > 70) go(-1)
                }}
              >
                <img
                  src={item.src}
                  alt={item.title}
                  className="film max-h-[62vh] w-auto max-w-full touch-pan-y rounded-[2px] object-contain shadow-[0_40px_80px_-30px_rgba(0,0,0,.7)] md:max-h-[68vh]"
                  draggable="false"
                />
                <figcaption className="mt-6 max-w-xl px-2 text-center">
                  <p className="text-[0.6rem] uppercase tracking-[0.32em] text-rose">{item.date}</p>
                  <h3 className="mt-2 font-serif text-3xl">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ivory/70">{item.caption}</p>
                </figcaption>
              </motion.figure>
            </AnimatePresence>

            <button
              type="button"
              onClick={() => go(-1)}
              className="icon-btn absolute left-3 top-1/2 hidden -translate-y-1/2 text-ivory sm:inline-grid md:left-8"
              aria-label="Previous photo"
            >
              <ChevronLeft size={20} strokeWidth={1.3} />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              className="icon-btn absolute right-3 top-1/2 hidden -translate-y-1/2 text-ivory sm:inline-grid md:right-8"
              aria-label="Next photo"
            >
              <ChevronRight size={20} strokeWidth={1.3} />
            </button>
          </div>

          {/* mobile controls */}
          <div className="flex items-center justify-center gap-6 pb-6 pt-2 sm:hidden">
            <button type="button" onClick={() => go(-1)} className="icon-btn text-ivory" aria-label="Previous photo">
              <ChevronLeft size={18} strokeWidth={1.3} />
            </button>
            <span className="text-[0.6rem] uppercase tracking-[0.3em] text-ivory/50">swipe</span>
            <button type="button" onClick={() => go(1)} className="icon-btn text-ivory" aria-label="Next photo">
              <ChevronRight size={18} strokeWidth={1.3} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
