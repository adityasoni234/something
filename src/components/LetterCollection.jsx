import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, ChevronRight, X } from 'lucide-react'
import { siteConfig, fill } from '../data/siteConfig'
import { useDialog } from '../hooks/useDialog'
import ChapterSection from './ChapterSection'
import { Envelope, FoldedLetter } from './EnvelopeAnimation'

const ease = [0.22, 1, 0.36, 1]
const STORAGE_KEY = 'uwma:letters-opened'
const TILTS = [-3, 2, -1.5, 3, -2]

export default function LetterCollection() {
  const { letters } = siteConfig
  const [active, setActive] = useState(null)
  const [opened, setOpened] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
    } catch {
      return []
    }
  })

  const markOpened = (i) => {
    setOpened((prev) => {
      if (prev.includes(i)) return prev
      const next = [...prev, i]
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      } catch {
        /* ignore */
      }
      return next
    })
  }

  return (
    <ChapterSection
      id="chapter-three"
      number="03"
      chapter={letters.chapter}
      label={letters.label}
      title={letters.title}
      intro={letters.intro}
      tone="ivory"
    >
      <ul className="grid grid-cols-1 gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-3" role="list">
        {letters.items.map((letter, i) => (
          <motion.li
            key={i}
            className={i === 3 ? 'lg:col-start-1 lg:translate-x-1/2' : i === 4 ? 'lg:translate-x-1/2' : ''}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.1, ease, delay: (i % 3) * 0.12 }}
          >
            <button
              type="button"
              onClick={() => setActive(i)}
              className="group block w-full text-center"
              aria-label={`Open letter: ${fill(letter.label)}`}
            >
              <motion.div
                style={{ rotate: TILTS[i % TILTS.length] }}
                whileHover={{ y: -10, rotate: 0 }}
                transition={{ duration: 0.6, ease }}
                className="mx-auto w-full max-w-[22rem]"
              >
                <Envelope tone={letter.tone} />
              </motion.div>
              <span className="mt-7 block text-[0.6rem] uppercase tracking-[0.3em] text-taupe">Letter N° {String(i + 1).padStart(2, '0')}</span>
              <span className="mt-2 block font-hand text-[1.9rem] leading-tight text-espresso transition-colors group-hover:text-burgundy">
                {fill(letter.label)}
              </span>
              <span className="mt-2 inline-flex items-center gap-1.5 text-[0.6rem] uppercase tracking-[0.25em] text-burgundy/80">
                {opened.includes(i) ? (
                  <>
                    <Check size={12} /> Opened — read again
                  </>
                ) : (
                  'Sealed — tap to open'
                )}
              </span>
            </button>
          </motion.li>
        ))}
      </ul>

      <LetterModal
        index={active}
        onClose={() => setActive(null)}
        onNext={() => setActive((i) => (i + 1) % letters.items.length)}
        onOpened={markOpened}
      />
    </ChapterSection>
  )
}

function LetterModal({ index, onClose, onNext, onOpened }) {
  const open = index !== null
  const ref = useDialog(open, onClose)
  const letter = open ? siteConfig.letters.items[index] : null

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={ref}
          role="dialog"
          aria-modal="true"
          aria-label={fill(letter.label)}
          className="fixed inset-0 z-[85] overflow-y-auto bg-[#2b2321]/80 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <button type="button" onClick={onClose} className="icon-btn fixed right-4 top-4 z-10 text-ivory md:right-8 md:top-6" aria-label="Close letter" data-autofocus>
            <X size={18} strokeWidth={1.4} />
          </button>
          <div className="flex min-h-full items-center justify-center px-5 py-20">
            <LetterSequence key={index} letter={letter} onOpened={() => onOpened(index)} onNext={onNext} onClose={onClose} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function LetterSequence({ letter, onOpened, onNext, onClose }) {
  const [stage, setStage] = useState('closed') // closed → opening → letter

  useEffect(() => {
    const id = setTimeout(() => setStage('opening'), 450)
    return () => clearTimeout(id)
  }, [])

  return (
    <AnimatePresence mode="wait">
      {stage !== 'letter' ? (
        <motion.div
          key="env"
          className="w-[min(88vw,520px)]"
          initial={{ opacity: 0, scale: 0.85, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, y: 80, transition: { duration: 0.6, ease } }}
          transition={{ duration: 0.8, ease }}
        >
          <Envelope
            tone={letter.tone}
            label={fill(letter.label)}
            open={stage === 'opening'}
            onOpened={() => {
              setStage('letter')
              onOpened()
            }}
          />
        </motion.div>
      ) : (
        <motion.div
          key="letter"
          className="w-full max-w-xl"
          initial={{ opacity: 0, y: 50, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, ease }}
        >
          <p className="mb-5 text-center font-hand text-2xl text-blush">{fill(letter.label)}</p>
          <FoldedLetter greeting={fill(letter.greeting)} body={letter.body.map(fill)} signature={fill(letter.signature)} />
          <motion.div
            className="mt-8 flex flex-wrap justify-center gap-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.6, duration: 0.8 }}
          >
            <button type="button" onClick={onClose} className="btn-ghost">
              Fold it away
            </button>
            <button type="button" onClick={onNext} className="btn-elegant">
              Next letter <ChevronRight size={14} />
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
