import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { siteConfig, fill } from '../data/siteConfig'
import { useMusic } from '../hooks/useMusic'
import { Envelope, FoldedLetter } from './EnvelopeAnimation'
import { FloralSprig, Stars } from './Decorations'

const ease = [0.22, 1, 0.36, 1]

/**
 * The cinematic first impression:
 *  lines → envelope → (click) seal breaks, flap opens, letter rises
 *  → letter unfolds → "Turn the page" → main website.
 */
export default function IntroScreen({ onEnter }) {
  const { intro, music } = siteConfig
  const { play } = useMusic()
  const [step, setStep] = useState(0) // 0 nothing, 1 line one, 2 line two, 3 envelope
  const [stage, setStage] = useState('closed') // closed | opening | letter

  useEffect(() => {
    const timers = [setTimeout(() => setStep(1), 500), setTimeout(() => setStep(2), 2100), setTimeout(() => setStep(3), 3300)]
    return () => timers.forEach(clearTimeout)
  }, [])

  const openLetter = () => {
    if (stage !== 'closed') return
    setStep(3)
    setStage('opening')
    if (music.autoStartOnOpen) play({ fadeIn: 3500 })
  }

  return (
    <motion.main
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-ivory px-6 py-16"
      exit={{ opacity: 0, scale: 1.02, filter: 'blur(6px)' }}
      transition={{ duration: 1.1, ease }}
      aria-label="Opening"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: 'radial-gradient(ellipse at 50% 40%, #FFFDF8 0%, #F8F1E7 60%, #F1E6D8 100%)' }}
        aria-hidden="true"
      />
      <Stars />

      <button
        type="button"
        onClick={onEnter}
        className="absolute right-5 top-5 z-10 text-[0.65rem] uppercase tracking-[0.3em] text-espresso/50 transition hover:text-burgundy"
      >
        Skip intro
      </button>

      <AnimatePresence mode="wait">
        {stage !== 'letter' ? (
          <motion.div
            key="envelope-stage"
            className="relative z-[1] flex w-full max-w-xl flex-col items-center text-center"
            exit={{ opacity: 0, y: 60, transition: { duration: 0.8, ease } }}
          >
            <FloralSprig className="draw mb-6 h-16 w-12 text-burgundy/70 sway" />

            <div className="min-h-[7.5rem] sm:min-h-[8.5rem]">
              <AnimatePresence>
                {step >= 1 && (
                  <motion.h1
                    key="l1"
                    className="display text-[2.6rem] italic text-espresso sm:text-6xl"
                    initial={{ opacity: 0, y: 16, filter: 'blur(8px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    transition={{ duration: 1.6, ease }}
                  >
                    {intro.line1}
                  </motion.h1>
                )}
                {step >= 2 && (
                  <motion.p
                    key="l2"
                    className="mt-4 font-serif text-xl text-espresso/70 sm:text-2xl"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.4, ease }}
                  >
                    {intro.line2}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            <motion.div
              className="mt-8 w-full"
              initial={{ opacity: 0, y: 40 }}
              animate={step >= 3 ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
              transition={{ duration: 1.3, ease }}
            >
              <button
                type="button"
                onClick={openLetter}
                className="group mx-auto block w-[min(86vw,440px)] rounded-sm focus-visible:outline-offset-8"
                aria-label={intro.cta}
                tabIndex={step >= 3 ? 0 : -1}
              >
                <motion.div whileHover={stage === 'closed' ? { y: -6, rotate: -0.6 } : undefined} transition={{ duration: 0.6, ease }}>
                  <Envelope
                    open={stage === 'opening'}
                    tone="champagne"
                    label={fill(intro.envelopeLabel)}
                    onOpened={() => setStage('letter')}
                  />
                </motion.div>
              </button>

              <motion.button
                type="button"
                onClick={openLetter}
                className="btn-elegant mt-12"
                animate={{ opacity: stage === 'closed' ? 1 : 0 }}
                tabIndex={step >= 3 && stage === 'closed' ? 0 : -1}
                aria-hidden={stage !== 'closed'}
              >
                {intro.cta}
              </motion.button>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key="letter-stage"
            className="relative z-[1] w-full max-w-lg"
            initial={{ opacity: 0, y: 60, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, ease }}
          >
            <FoldedLetter
              greeting={fill(intro.letter.greeting)}
              body={intro.letter.body.map(fill)}
              signOff={fill(intro.letter.signOff)}
              signature={fill(intro.letter.signature)}
            />
            <motion.div
              className="mt-10 flex justify-center"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 3.2, duration: 1, ease }}
            >
              <button type="button" className="btn-elegant" onClick={onEnter} data-autofocus>
                {intro.letter.button}
                <ArrowRight size={15} strokeWidth={1.5} className="transition-transform group-hover:translate-x-1" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <p className="absolute bottom-6 left-0 right-0 text-center font-serif text-sm italic text-espresso/40">{siteConfig.site.tagline}</p>
    </motion.main>
  )
}
