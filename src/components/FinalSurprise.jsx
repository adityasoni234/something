import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { RotateCcw } from 'lucide-react'
import { siteConfig, fill } from '../data/siteConfig'
import { useOnScreen } from '../hooks/useOnScreen'
import { useMusic } from '../hooks/useMusic'
import { trackEvent } from '../firebase'
import Confetti from './Confetti'
import Photo from './Photo'
import { Star } from './Decorations'

const ease = [0.22, 1, 0.36, 1]

/** The emotional climax: a slow reveal, a collage, and a gift that opens. */
export default function FinalSurprise({ onReplay }) {
  const { finale } = siteConfig
  const ref = useRef(null)
  const visible = useOnScreen(ref, { threshold: 0.35 })
  const { fadeOut } = useMusic()
  const [step, setStep] = useState(0) // 1 before-you-go, 2 thank-you, 3 collage, 4 gift
  const [opened, setOpened] = useState(false)
  const [burst, setBurst] = useState(0)
  const [origin, setOrigin] = useState(null)
  const giftRef = useRef(null)

  useEffect(() => {
    if (!visible) return undefined
    setStep(1)
    const timers = [setTimeout(() => setStep(2), 2200), setTimeout(() => setStep(3), 3600), setTimeout(() => setStep(4), 4600)]
    return () => timers.forEach(clearTimeout)
  }, [visible])

  const openGift = () => {
    if (opened) return
    const r = giftRef.current?.getBoundingClientRect()
    if (r) setOrigin({ x: r.left + r.width / 2, y: r.top + r.height * 0.3 })
    setOpened(true)
    setBurst((b) => b + 1)
    fadeOut(16000)
    trackEvent('final_gift_opened')
  }

  return (
    <section
      ref={ref}
      id="finale"
      aria-labelledby="finale-title"
      className="relative flex min-h-[100svh] flex-col items-center overflow-hidden bg-[#2f2624] px-6 py-28 text-ivory md:py-36"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: 'radial-gradient(ellipse at 50% 30%, rgba(129,75,88,.45) 0%, transparent 60%), radial-gradient(ellipse at 50% 100%, rgba(217,167,167,.18), transparent 60%)' }}
        aria-hidden="true"
      />
      <NightStars />

      <div className="relative z-[1] w-full max-w-4xl text-center">
        <AnimatePresence>
          {step >= 1 && (
            <motion.p
              key="before"
              className="font-serif text-2xl italic text-ivory/70 md:text-3xl"
              initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 1.8, ease }}
            >
              {finale.before}
            </motion.p>
          )}
        </AnimatePresence>
        <motion.h2
          id="finale-title"
          className="display mx-auto mt-6 max-w-3xl text-[2.7rem] text-ivory sm:text-6xl md:text-7xl"
          initial={{ opacity: 0, y: 20 }}
          animate={step >= 2 ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 1.8, ease }}
        >
          {fill(finale.reveal)}
        </motion.h2>

        {/* collage */}
        <div className="relative mx-auto mt-16 flex max-w-2xl items-center justify-center" aria-hidden={step < 3}>
          {finale.collage.slice(0, 3).map((src, i) => (
            <motion.div
              key={i}
              className={`polaroid relative w-[34%] pb-7 ${i === 1 ? 'z-10 -mx-4 md:-mx-6' : ''}`}
              initial={{ opacity: 0, y: 60, rotate: 0 }}
              animate={step >= 3 ? { opacity: 1, y: i === 1 ? -14 : 0, rotate: [-7, 2, 8][i] } : { opacity: 0, y: 60, rotate: 0 }}
              transition={{ duration: 1.2, ease, delay: i * 0.15 }}
            >
              <Photo src={src} alt="" ratio="4/5" />
            </motion.div>
          ))}
        </div>

        {/* gift → final message */}
        <div className="mx-auto mt-20 min-h-[20rem] max-w-xl">
          <AnimatePresence mode="wait">
            {!opened ? (
              <motion.div
                key="gift"
                className="flex flex-col items-center"
                initial={{ opacity: 0, y: 30 }}
                animate={step >= 4 ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.6, delay: 0.5 } }}
                transition={{ duration: 1.2, ease }}
              >
                <button
                  ref={giftRef}
                  type="button"
                  onClick={openGift}
                  className="group relative w-40 md:w-48"
                  aria-label={finale.giftLabel}
                  tabIndex={step >= 4 ? 0 : -1}
                >
                  <GiftBox opened={opened} />
                </button>
                <p className="mt-8 font-hand text-2xl text-blush">{finale.giftLabel}</p>
              </motion.div>
            ) : (
              <motion.div
                key="message"
                className="paper relative px-8 py-12 text-left text-espresso shadow-[0_40px_90px_-40px_rgba(0,0,0,.8)] sm:px-12"
                initial={{ opacity: 0, y: 40, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 1.2, ease, delay: 0.2 }}
              >
                <div className="pointer-events-none absolute inset-3 border border-taupe/30" />
                <Star className="absolute right-6 top-6 h-3 w-3 text-rose" />
                <div className="space-y-4">
                  {finale.message.map((line, i) => (
                    <motion.p
                      key={i}
                      className={
                        i === finale.message.length - 1
                          ? 'pt-3 font-script text-5xl text-burgundy'
                          : 'font-serif text-[1.35rem] leading-relaxed text-espresso/85'
                      }
                      initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
                      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                      transition={{ duration: 1.2, ease, delay: 1 + i * 0.9 }}
                    >
                      {fill(line)}
                    </motion.p>
                  ))}
                </div>
                <motion.p
                  className="mt-6 text-right font-hand text-2xl text-espresso/70"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.4 + finale.message.length * 0.9, duration: 1 }}
                >
                  {fill(finale.signature)}
                </motion.p>
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {opened && (
              <motion.button
                type="button"
                onClick={onReplay}
                className="btn-ghost mt-12 border-ivory/30 bg-transparent text-ivory hover:bg-ivory hover:text-burgundy"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2.2 + finale.message.length * 0.9, duration: 1 }}
              >
                <RotateCcw size={13} /> {finale.replay}
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </div>

      <Confetti fire={burst} origin={origin} />
    </section>
  )
}

function GiftBox({ opened }) {
  return (
    <div className="relative mx-auto" style={{ aspectRatio: '1 / 1' }}>
      <div className="pointer-events-none absolute inset-x-0 -bottom-6 mx-auto h-10 w-3/4 rounded-full bg-black/40 blur-xl" />
      {/* box */}
      <motion.div
        className="absolute inset-x-[8%] bottom-0 top-[38%] rounded-[4px] bg-burgundy shadow-[inset_0_-14px_30px_rgba(0,0,0,.25)]"
        animate={opened ? { scale: 0.96 } : { y: [0, -4, 0] }}
        transition={opened ? { duration: 0.4 } : { duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="absolute inset-y-0 left-1/2 w-[16%] -translate-x-1/2 bg-blush" />
      </motion.div>
      {/* lid */}
      <motion.div
        className="absolute inset-x-[2%] top-[26%] h-[16%] rounded-[4px] bg-[#8f5865] shadow-[0_6px_10px_-4px_rgba(0,0,0,.45)]"
        animate={opened ? { y: -120, x: 30, rotate: 28, opacity: 0 } : { y: 0, rotate: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease }}
      >
        <div className="absolute inset-y-0 left-1/2 w-[15%] -translate-x-1/2 bg-blush" />
        <svg viewBox="0 0 120 60" className="absolute -top-[150%] left-1/2 w-[64%] -translate-x-1/2" aria-hidden="true">
          <path d="M60 52C38 20 6 16 12 40c4 14 30 14 48 12z" fill="#EBD4D3" />
          <path d="M60 52c22-32 54-36 48-12-4 14-30 14-48 12z" fill="#D9A7A7" />
          <ellipse cx="60" cy="50" rx="8" ry="7" fill="#F5EDE3" />
        </svg>
      </motion.div>
      {!opened && (
        <motion.span
          className="pointer-events-none absolute -right-2 top-[8%] text-rose"
          animate={{ scale: [0.6, 1.1, 0.6], opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 2.2, repeat: Infinity }}
        >
          <Star className="h-4 w-4" />
        </motion.span>
      )}
    </div>
  )
}

function NightStars() {
  const stars = Array.from({ length: 26 }, (_, i) => ({
    top: `${(i * 37) % 100}%`,
    left: `${(i * 53 + 11) % 100}%`,
    size: 3 + (i % 4) * 2,
    delay: `${(i % 7) * 0.5}s`,
  }))
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      {stars.map((s, i) => (
        <Star
          key={i}
          className="twinkle absolute text-blush"
          style={{ top: s.top, left: s.left, width: s.size, height: s.size, animationDelay: s.delay, opacity: 0.6 }}
        />
      ))}
    </div>
  )
}
