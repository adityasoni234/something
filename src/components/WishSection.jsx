import { useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import { siteConfig, fill } from '../data/siteConfig'
import ChapterSection from './ChapterSection'
import Photo from './Photo'
import { FloralCluster, Star } from './Decorations'

const ease = [0.22, 1, 0.36, 1]
const NUMERALS = ['i.', 'ii.', 'iii.', 'iv.', 'v.', 'vi.', 'vii.', 'viii.']

export default function WishSection() {
  const { wishes, recipient } = siteConfig
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])
  const [wish, setWish] = useState(null)
  const order = useRef([])

  const sendWish = () => {
    if (!order.current.length) order.current = wishes.wishCards.map((_, i) => i).sort(() => Math.random() - 0.5)
    const index = order.current.shift()
    setWish({ text: fill(wishes.wishCards[index]), key: Date.now() })
  }

  const backdrop = (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, #F7EBE8 0%, #FFF9F0 22%, #FFFBF3 100%)' }} />
      <div className="absolute -right-40 -top-40 h-[46rem] w-[46rem] rounded-full" style={{ background: 'radial-gradient(circle, rgba(255,222,170,.75) 0%, rgba(255,232,196,.35) 38%, transparent 70%)' }} />
      <div
        className="rays absolute -right-[30rem] -top-[30rem] h-[64rem] w-[64rem] opacity-40"
        style={{
          background: 'repeating-conic-gradient(from 0deg, rgba(255,236,200,.55) 0deg 4deg, transparent 4deg 16deg)',
          maskImage: 'radial-gradient(circle, black 0%, transparent 60%)',
          WebkitMaskImage: 'radial-gradient(circle, black 0%, transparent 60%)',
        }}
      />
      <FloralCluster className="sway absolute -bottom-6 -left-10 w-48 opacity-70 md:w-64" />
      <FloralCluster className="sway absolute -right-6 top-24 w-40 -scale-x-100 opacity-60 md:w-52" style={{ animationDelay: '-2s' }} />
    </div>
  )

  return (
    <div ref={ref}>
      <ChapterSection
        id="chapter-six"
        number="06"
        chapter={wishes.chapter}
        label={wishes.label}
        title={wishes.title}
        intro={wishes.intro}
        tone="none"
        backdrop={backdrop}
      >
        <div className="grid grid-cols-1 items-start gap-14 md:grid-cols-12 md:gap-12">
          <motion.div
            className="relative md:col-span-5"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.2, ease }}
          >
            <div className="absolute -inset-3 border border-taupe/40" aria-hidden="true" />
            <div className="relative overflow-hidden">
              <motion.div style={{ y: imgY }} className="scale-[1.18]">
                <Photo src={wishes.image} alt={wishes.imageAlt} ratio="4/5" />
              </motion.div>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#ffdcae]/30 to-transparent mix-blend-soft-light" />
            </div>
            <p className="absolute -bottom-10 right-0 font-hand text-2xl text-burgundy">the sun is just getting started</p>
          </motion.div>

          <div className="md:col-span-7 md:pl-8">
            <ol className="space-y-7" role="list">
              {wishes.list.map((text, i) => (
                <motion.li
                  key={i}
                  className="grid grid-cols-[3rem_1fr] items-baseline border-b border-taupe/30 pb-7"
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: 1, ease, delay: i * 0.12 }}
                >
                  <span className="font-serif text-lg italic text-burgundy/70">{NUMERALS[i % NUMERALS.length]}</span>
                  <p className="font-serif text-2xl leading-snug text-espresso md:text-[2rem]">{fill(text)}</p>
                </motion.li>
              ))}
            </ol>

            <div className="mt-12 flex flex-col items-start gap-8">
              <div className="relative">
                <button type="button" className="btn-elegant" onClick={sendWish}>
                  {wish ? wishes.againButton : wishes.button}
                </button>
                <AnimatePresence>
                  {wish && <SparkBurst key={wish.key} />}
                </AnimatePresence>
              </div>

              <div className="min-h-[15rem] w-full max-w-md" aria-live="polite">
                <AnimatePresence mode="wait">
                  {wish && (
                    <motion.div
                      key={wish.key}
                      className="relative overflow-hidden border border-[#d8c3a8] bg-ivory px-8 pb-9 pt-10 text-center shadow-[0_30px_60px_-34px_rgba(129,75,88,.6)]"
                      initial={{ opacity: 0, y: 40, rotate: -5, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, rotate: -1.2, scale: 1 }}
                      exit={{ opacity: 0, y: -30, rotate: 4, scale: 0.95 }}
                      transition={{ duration: 0.85, ease }}
                    >
                      <div className="pointer-events-none absolute inset-2 border border-[#e8d6bf]" />
                      <motion.div
                        className="pointer-events-none absolute inset-0"
                        style={{ background: 'linear-gradient(110deg, transparent 30%, rgba(255,236,200,.7) 50%, transparent 70%)' }}
                        initial={{ x: '-100%' }}
                        animate={{ x: '100%' }}
                        transition={{ duration: 1.6, ease: 'easeInOut', delay: 0.4 }}
                      />
                      <p className="text-[0.6rem] uppercase tracking-[0.34em] text-taupe">A wish for</p>
                      <p className="mt-1 font-script text-4xl text-burgundy">{recipient.name}</p>
                      <p className="mt-5 font-hand text-[1.85rem] leading-snug text-espresso">{wish.text}</p>
                      <Star className="absolute left-5 top-5 h-3 w-3 text-rose" />
                      <Star className="absolute bottom-5 right-6 h-4 w-4 text-[#d8b07a]" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </ChapterSection>
    </div>
  )
}

/** Little stars that burst out of the button. */
function SparkBurst() {
  const sparks = Array.from({ length: 12 }, (_, i) => {
    const angle = (i / 12) * Math.PI * 2
    const dist = 60 + (i % 3) * 22
    return { x: Math.cos(angle) * dist, y: Math.sin(angle) * dist - 20, size: 8 + (i % 3) * 4, color: i % 2 ? '#D9A7A7' : '#d8b07a' }
  })
  return (
    <div className="pointer-events-none absolute left-1/2 top-1/2" aria-hidden="true">
      {sparks.map((s, i) => (
        <motion.span
          key={i}
          className="absolute"
          style={{ color: s.color, width: s.size, height: s.size, marginLeft: -s.size / 2, marginTop: -s.size / 2 }}
          initial={{ x: 0, y: 0, opacity: 1, scale: 0.4, rotate: 0 }}
          animate={{ x: s.x, y: s.y, opacity: 0, scale: 1.1, rotate: 90 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.1, ease }}
        >
          <Star className="h-full w-full" />
        </motion.span>
      ))}
    </div>
  )
}
