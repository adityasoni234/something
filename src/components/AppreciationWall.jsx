import { useRef, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { Heart } from 'lucide-react'
import { siteConfig, fill } from '../data/siteConfig'
import ChapterSection from './ChapterSection'
import { FloralSprig, Star } from './Decorations'

const ease = [0.22, 1, 0.36, 1]
const FACES = ['#FFFDF8', '#F5EDE3', '#F3E1DF', '#FFFDF8', '#EFE6DC', '#F5EDE3']

export default function AppreciationWall() {
  const { appreciation } = siteConfig
  return (
    <ChapterSection
      id="chapter-four"
      number="04"
      chapter={appreciation.chapter}
      label={appreciation.label}
      title={appreciation.title}
      intro={appreciation.intro}
      tone="blush"
    >
      <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8" role="list">
        {appreciation.cards.map((card, i) => (
          <motion.li
            key={i}
            className={i % 3 === 1 ? 'lg:translate-y-14' : ''}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1, ease, delay: (i % 3) * 0.12 }}
          >
            <TiltCard index={i} title={fill(card.title)} message={fill(card.message)} />
          </motion.li>
        ))}
      </ul>
    </ChapterSection>
  )
}

function TiltCard({ index, title, message }) {
  const reduce = useReducedMotion()
  const [flipped, setFlipped] = useState(false)
  const lastPointer = useRef('')
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), { stiffness: 160, damping: 18 })
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-9, 9]), { stiffness: 160, damping: 18 })
  const glareX = useTransform(mx, [-0.5, 0.5], ['20%', '80%'])
  const glareY = useTransform(my, [-0.5, 0.5], ['20%', '80%'])
  const glare = useTransform([glareX, glareY], ([x, y]) => `radial-gradient(circle at ${x} ${y}, rgba(255,255,255,.55), transparent 55%)`)

  const onMove = (e) => {
    if (reduce || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }
  const reset = () => {
    mx.set(0)
    my.set(0)
  }

  return (
    <motion.button
      type="button"
      className="relative block aspect-[4/5] w-full text-left sm:aspect-[5/6]"
      style={{ perspective: 1000 }}
      onPointerDown={(e) => (lastPointer.current = e.pointerType)}
      onPointerMove={onMove}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setFlipped(true)}
      onPointerLeave={(e) => {
        reset()
        if (e.pointerType === 'mouse') setFlipped(false)
      }}
      onClick={() => {
        if (lastPointer.current !== 'mouse') setFlipped((f) => !f)
        lastPointer.current = ''
      }}
      aria-pressed={flipped}
      aria-label={`${title}. ${flipped ? message : 'Reveal message'}`}
    >
      <motion.div className="relative h-full w-full" style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}>
        <motion.div
          className="relative h-full w-full"
          style={{ transformStyle: 'preserve-3d' }}
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ duration: 0.9, ease }}
        >
          {/* front */}
          <div
            className="absolute inset-0 flex flex-col justify-between overflow-hidden border border-taupe/35 p-7 shadow-[0_24px_50px_-30px_rgba(73,59,55,.5)]"
            style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden', background: FACES[index % FACES.length] }}
          >
            <div className="pointer-events-none absolute inset-2.5 border border-taupe/25" />
            <div className="flex items-start justify-between">
              <span className="font-serif text-sm italic text-taupe">N° {String(index + 1).padStart(2, '0')}</span>
              <Star className="h-3 w-3 text-rose" />
            </div>
            <FloralSprig className="absolute -right-4 bottom-10 h-36 w-28 rotate-[18deg] text-rose/50" />
            <div className="relative">
              <h3 className="display text-[2.5rem] italic leading-[1.02] text-espresso">{title}</h3>
              <p className="mt-5 text-[0.6rem] uppercase tracking-[0.3em] text-burgundy/70">
                <span className="hidden [@media(hover:hover)]:inline">Hover</span>
                <span className="[@media(hover:hover)]:hidden">Tap</span> to read
              </p>
            </div>
            <motion.div className="pointer-events-none absolute inset-0 mix-blend-soft-light" style={{ background: glare }} />
          </div>

          {/* back */}
          <div
            className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden bg-burgundy p-8 text-center text-ivory"
            style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
          >
            <div className="pointer-events-none absolute inset-2.5 border border-ivory/25" />
            <Heart size={18} strokeWidth={1.2} className="mb-6 text-blush" />
            <p className="font-hand text-[1.85rem] leading-snug">{message}</p>
            <p className="mt-6 font-serif text-sm italic text-blush/80">{title}</p>
          </div>
        </motion.div>
      </motion.div>
    </motion.button>
  )
}
