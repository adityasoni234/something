import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { siteConfig, fill } from '../data/siteConfig'
import { useMusic } from '../hooks/useMusic'
import { trackEvent } from '../firebase'
import Bouquet from './Bouquet'
import Confetti from './Confetti'
import FloatingPetals from './FloatingPetals'
import { Star, Stars } from './Decorations'

const ease = [0.22, 1, 0.36, 1]
const T = 4.4 // the words appear once the bouquet has bloomed

/**
 * Opening: a bouquet grows and blooms, then "We'll miss you, Nidhi".
 * Tapping the bouquet showers petals; the button starts the music and
 * opens the rest of the website.
 */
export default function IntroScreen({ onEnter }) {
  const { bouquet, music } = siteConfig
  const { play } = useMusic()
  const [burst, setBurst] = useState(0)
  const [origin, setOrigin] = useState(null)

  const tapBouquet = (e) => {
    setOrigin({ x: e.clientX, y: e.clientY })
    setBurst((b) => b + 1)
  }

  const enter = () => {
    if (music.autoStartOnOpen) play({ fadeIn: 3500 })
    trackEvent('bouquet_opened')
    onEnter()
  }

  return (
    <motion.main
      className="relative min-h-[100svh] overflow-clip bg-ivory"
      exit={{ opacity: 0, filter: 'blur(6px)' }}
      transition={{ duration: 1.1, ease }}
      aria-label="A bouquet for you"
    >
      <div
        className="pointer-events-none fixed inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 30% 40%, #FFFFFF 0%, rgba(255,253,248,0) 55%), radial-gradient(ellipse at 80% 10%, rgba(235,212,211,.75) 0%, transparent 55%), radial-gradient(ellipse at 10% 100%, rgba(245,237,227,1) 0%, transparent 60%), #FBF5EE',
        }}
        aria-hidden="true"
      />
      <Stars />
      <FloatingPetals count={12} />

      <button
        type="button"
        onClick={onEnter}
        className="fixed right-5 top-5 z-20 text-[0.62rem] uppercase tracking-[0.3em] text-espresso/45 transition hover:text-burgundy"
      >
        Skip
      </button>

      <div className="relative z-10 mx-auto grid min-h-[100svh] max-w-6xl grid-cols-1 items-center gap-4 px-6 py-10 md:grid-cols-[1.05fr_1fr] md:gap-10 md:px-10">
        {/* the bouquet */}
        <div className="relative mx-auto w-[min(86vw,400px)] md:w-full md:max-w-[520px]">
          <Bouquet tag={fill(bouquet.tag)} onTap={tapBouquet} className="h-auto w-full drop-shadow-[0_30px_40px_rgba(73,59,55,.12)]" />
          <motion.p
            className="pointer-events-none mt-1 text-center font-hand text-lg text-espresso/50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: T + 2.4, duration: 1 }}
          >
            {fill(bouquet.hint)}
          </motion.p>
        </div>

        {/* the words */}
        <div className="relative text-center md:text-left">
          <motion.p className="eyebrow" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: T, duration: 1, ease }}>
            {fill(bouquet.eyebrow)}
          </motion.p>

          <h1 className="mt-5">
            <motion.span
              className="block font-serif text-[2.6rem] font-light italic leading-none text-espresso sm:text-6xl lg:text-7xl"
              initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ delay: T + 0.3, duration: 1.5, ease }}
            >
              {fill(bouquet.line1)}
            </motion.span>
            <motion.span
              className="relative mt-1 inline-block pb-3 pr-4 font-script text-[6.2rem] leading-[1.05] text-burgundy sm:text-[8rem] lg:text-[9.5rem]"
              initial={{ clipPath: 'inset(0 100% 0 0)', opacity: 0.4 }}
              animate={{ clipPath: 'inset(0 -10% 0 0)', opacity: 1 }}
              transition={{ delay: T + 1.1, duration: 2.2, ease: [0.65, 0, 0.35, 1] }}
            >
              {fill(bouquet.line2)}
              <motion.span
                className="absolute -right-2 top-4 text-rose"
                initial={{ scale: 0, rotate: -40 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: T + 3, type: 'spring', stiffness: 200, damping: 10 }}
                aria-hidden="true"
              >
                <Star className="h-6 w-6 twinkle" />
              </motion.span>
            </motion.span>
          </h1>

          <motion.div
            className="mx-auto mt-3 h-px w-24 origin-left bg-taupe/60 md:mx-0"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: T + 2.6, duration: 1.2, ease }}
          />
          <motion.p
            className="mx-auto mt-6 max-w-md font-serif text-xl italic text-espresso/70 md:mx-0 sm:text-2xl"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: T + 2.8, duration: 1.2, ease }}
          >
            {fill(bouquet.subtitle)}
          </motion.p>
          <motion.p
            className="mt-4 font-hand text-2xl text-burgundy/85"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: T + 3.3, duration: 1 }}
          >
            {fill(bouquet.signature)}
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: T + 3.8, duration: 1, ease }} className="mt-10">
            <button type="button" className="btn-elegant" onClick={enter}>
              {fill(bouquet.button)} <ArrowRight size={15} strokeWidth={1.5} />
            </button>
          </motion.div>
        </div>
      </div>

      <Confetti fire={burst} origin={origin} petalsOnly />
    </motion.main>
  )
}
