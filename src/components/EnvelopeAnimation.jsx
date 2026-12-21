import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { WaxSeal } from './Decorations'

/* Paper colour stories for the different envelopes. */
export const ENVELOPE_TONES = {
  champagne: { body: '#EFE3D3', flap: '#E6D6C2', pocket: '#F4EADD', liner: '#D9A7A7', seal: '#814B58', ink: '#493B37' },
  blush: { body: '#EAD2CF', flap: '#E0C1BE', pocket: '#F0DCD9', liner: '#814B58', seal: '#814B58', ink: '#493B37' },
  taupe: { body: '#D9CCBE', flap: '#CDBEAE', pocket: '#E2D7CA', liner: '#814B58', seal: '#6B3D48', ink: '#493B37' },
  burgundy: { body: '#814B58', flap: '#73414D', pocket: '#8B5664', liner: '#EBD4D3', seal: '#C8A27C', ink: '#F5EDE3' },
  ivory: { body: '#FAF5EC', flap: '#F1E9DC', pocket: '#FFFDF8', liner: '#B8A99A', seal: '#814B58', ink: '#493B37' },
}

const ease = [0.22, 1, 0.36, 1]

/**
 * A 3D paper envelope with a wax seal.
 * When `open` becomes true: the seal cracks, the flap swings open and the
 * letter slides up. `onOpened` fires once the letter has risen.
 */
export function Envelope({ open = false, tone = 'champagne', label, onOpened, className = '', letterPeek, sealInitial }) {
  const t = ENVELOPE_TONES[tone] || ENVELOPE_TONES.champagne
  const [flapBehind, setFlapBehind] = useState(false)

  useEffect(() => {
    if (!open) {
      setFlapBehind(false)
      return undefined
    }
    const behind = setTimeout(() => setFlapBehind(true), 750)
    const done = setTimeout(() => onOpened?.(), 2100)
    return () => {
      clearTimeout(behind)
      clearTimeout(done)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  return (
    <div className={`relative select-none ${className}`} style={{ aspectRatio: '1.6 / 1', perspective: 1400 }}>
      {/* back of envelope + patterned liner */}
      <div className="absolute inset-0 rounded-[4px]" style={{ background: t.body, boxShadow: '0 30px 60px -30px rgba(73,59,55,.55), 0 2px 6px rgba(73,59,55,.08)' }}>
        <svg viewBox="0 0 160 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <defs>
            <pattern id={`liner-${tone}`} width="6" height="6" patternUnits="userSpaceOnUse">
              <circle cx="3" cy="3" r=".7" fill={t.liner} fillOpacity=".45" />
            </pattern>
          </defs>
          <polygon points="4,3 156,3 80,58" fill={t.flap} />
          <polygon points="4,3 156,3 80,58" fill={`url(#liner-${tone})`} />
        </svg>
      </div>

      {/* the letter inside */}
      <motion.div
        className="paper absolute inset-x-[6%] top-[5%] bottom-[6%] rounded-[2px] shadow-[0_1px_3px_rgba(73,59,55,.12)]"
        style={{ zIndex: 2 }}
        initial={false}
        animate={{ y: open ? '-46%' : '0%' }}
        transition={{ duration: 1.1, ease, delay: open ? 0.85 : 0 }}
      >
        <div className="flex h-full flex-col items-center justify-start gap-2 px-[8%] pt-[7%]">
          {letterPeek ?? (
            <>
              <span className="h-px w-1/3 bg-taupe/50" />
              <span className="h-px w-2/3 bg-taupe/35" />
              <span className="h-px w-1/2 bg-taupe/35" />
            </>
          )}
        </div>
      </motion.div>

      {/* front pocket */}
      <svg viewBox="0 0 160 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" style={{ zIndex: 3 }} aria-hidden="true">
        <polygon points="0,0 82,54 0,100" fill={t.pocket} />
        <polygon points="160,0 78,54 160,100" fill={t.pocket} />
        <polygon points="0,100 80,46 160,100" fill={t.body} />
        <g stroke={t.ink} strokeOpacity=".12" strokeWidth=".35" fill="none">
          <path d="M0 0 82 54M160 0 78 54" />
          <path d="M0 100 80 46 160 100" />
        </g>
        <rect x=".3" y=".3" width="159.4" height="99.4" rx="1.4" fill="none" stroke={t.ink} strokeOpacity=".1" strokeWidth=".5" />
      </svg>

      {label && (
        <p
          className="absolute inset-x-0 bottom-[10%] text-center font-hand text-[clamp(1rem,3.2vw,1.65rem)] leading-none"
          style={{ zIndex: 4, color: t.ink, opacity: 0.85 }}
        >
          {label}
        </p>
      )}

      {/* top flap */}
      <motion.div
        className="absolute inset-x-0 top-0 h-[58%]"
        style={{ transformOrigin: '50% 0%', zIndex: flapBehind ? 1 : 5, transformStyle: 'preserve-3d' }}
        initial={false}
        animate={{ rotateX: open ? 180 : 0 }}
        transition={{ duration: 0.9, ease, delay: open ? 0.3 : 0 }}
      >
        <svg viewBox="0 0 160 58" preserveAspectRatio="none" className="h-full w-full drop-shadow-[0_3px_3px_rgba(73,59,55,.12)]" aria-hidden="true">
          <polygon points="0,0 160,0 80,58" fill={t.flap} />
          <path d="M0 0 80 58 160 0" fill="none" stroke={t.ink} strokeOpacity=".14" strokeWidth=".4" />
        </svg>
      </motion.div>

      {/* wax seal — two halves that crack apart */}
      <div className="pointer-events-none absolute left-1/2 top-[58%] w-[19%] -translate-x-1/2 -translate-y-1/2" style={{ zIndex: 6, aspectRatio: '1' }}>
        {['left', 'right'].map((side) => (
          <motion.div
            key={side}
            className="absolute inset-0"
            style={{
              clipPath:
                side === 'left'
                  ? 'polygon(0 0, 53% 0, 46% 28%, 55% 50%, 44% 72%, 51% 100%, 0 100%)'
                  : 'polygon(53% 0, 100% 0, 100% 100%, 51% 100%, 44% 72%, 55% 50%, 46% 28%)',
              filter: 'drop-shadow(0 3px 4px rgba(50,30,30,.3))',
            }}
            initial={false}
            animate={
              open
                ? { x: side === 'left' ? '-45%' : '45%', y: '35%', rotate: side === 'left' ? -28 : 24, opacity: 0 }
                : { x: 0, y: 0, rotate: 0, opacity: 1 }
            }
            transition={{ duration: 0.75, ease, opacity: { delay: open ? 0.35 : 0, duration: 0.45 } }}
          >
            <WaxSeal color={t.seal} className="h-full w-full" initial={sealInitial} />
          </motion.div>
        ))}
      </div>
    </div>
  )
}

/**
 * A tri-fold letter that unfolds panel by panel, then reveals its words.
 * Content is drawn once per panel and clipped, so the folds line up exactly.
 */
export function FoldedLetter({ greeting, body = [], signOff, signature, open = true, className = '', children }) {
  const [revealed, setRevealed] = useState(false)

  useEffect(() => {
    if (!open) {
      setRevealed(false)
      return undefined
    }
    const id = setTimeout(() => setRevealed(true), 1250)
    return () => clearTimeout(id)
  }, [open])

  const content = <LetterText greeting={greeting} body={body} signOff={signOff} signature={signature} revealed={revealed} />

  return (
    <div className={`relative ${className}`} style={{ perspective: 1800 }}>
      {/* sizing copy (invisible) + screen-reader copy */}
      <div className="invisible" aria-hidden="true">
        <Sheet>{content}</Sheet>
      </div>
      <div className="sr-only">
        <p>{greeting}</p>
        {body.map((line, i) => (
          <p key={i}>{line}</p>
        ))}
        <p>
          {signOff} {signature}
        </p>
      </div>

      {[0, 1, 2].map((i) => {
        const folded = i === 0 ? 178 : i === 2 ? -178 : 0
        return (
          <motion.div
            key={i}
            aria-hidden="true"
            className="absolute inset-x-0 overflow-hidden"
            style={{
              top: `${i * 33.333}%`,
              height: i === 1 ? '33.336%' : '33.333%',
              transformOrigin: i === 0 ? '50% 100%' : i === 2 ? '50% 0%' : '50% 50%',
              backfaceVisibility: 'hidden',
              zIndex: i === 1 ? 1 : 2,
            }}
            initial={{ rotateX: folded }}
            animate={{ rotateX: open ? 0 : folded }}
            transition={{ duration: 0.95, ease, delay: i === 0 ? 0.1 : 0.45 }}
          >
            <div className="absolute inset-x-0" style={{ top: `${-i * 100}%`, height: '300%' }}>
              <Sheet>{content}</Sheet>
            </div>
            {/* fold shading */}
            <motion.div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  i === 0
                    ? 'linear-gradient(to bottom, transparent 60%, rgba(73,59,55,.07))'
                    : i === 2
                      ? 'linear-gradient(to top, transparent 60%, rgba(73,59,55,.07))'
                      : 'linear-gradient(to bottom, rgba(73,59,55,.05), transparent 20%, transparent 80%, rgba(73,59,55,.05))',
              }}
              initial={{ opacity: 1 }}
              animate={{ opacity: open ? 0.55 : 1 }}
              transition={{ duration: 1.4, delay: 0.6 }}
            />
          </motion.div>
        )
      })}
      {children}
    </div>
  )
}

function Sheet({ children }) {
  return (
    <div className="paper relative h-full rounded-[2px] px-7 py-9 shadow-[0_30px_70px_-35px_rgba(73,59,55,.55)] sm:px-12 sm:py-12">
      <div className="pointer-events-none absolute inset-3 border border-taupe/30" />
      {children}
    </div>
  )
}

function LetterText({ greeting, body, signOff, signature, revealed }) {
  const line = (i) => ({
    initial: { opacity: 0, y: 8, filter: 'blur(4px)' },
    animate: revealed ? { opacity: 1, y: 0, filter: 'blur(0px)' } : { opacity: 0, y: 8, filter: 'blur(4px)' },
    transition: { duration: 0.9, delay: revealed ? i * 0.35 : 0, ease },
  })
  return (
    <div className="relative">
      <motion.p {...line(0)} className="font-script text-4xl text-burgundy [overflow-wrap:anywhere] sm:text-5xl">
        {greeting}
      </motion.p>
      <div className="mt-5 space-y-4">
        {body.map((text, i) => (
          <motion.p key={i} {...line(i + 1)} className="font-hand text-[1.45rem] leading-snug text-ink/85 sm:text-[1.6rem]">
            {text}
          </motion.p>
        ))}
      </div>
      <motion.div {...line(body.length + 1)} className="mt-8 text-right">
        {signOff && <p className="font-serif text-lg italic text-espresso/70">{signOff}</p>}
        <p className="font-script text-3xl text-burgundy sm:text-4xl">{signature}</p>
      </motion.div>
    </div>
  )
}

export default Envelope
