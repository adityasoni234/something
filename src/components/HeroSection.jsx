import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { siteConfig, fill } from '../data/siteConfig'
import Photo from './Photo'
import { FloralCluster, FloralSprig, ScribbleArrow, Star, Stars } from './Decorations'

const ease = [0.22, 1, 0.36, 1]

export default function HeroSection() {
  const { hero, site, recipient } = siteConfig
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '14%'])
  const polaroidY = useTransform(scrollYProgress, [0, 1], ['0%', '-30%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '20%'])

  const [first, ...rest] = hero.title.split(' ')
  const words = [first, ...rest]

  return (
    <section ref={ref} id="top" className="relative overflow-hidden bg-ivory" aria-labelledby="hero-title">
      {/* masthead */}
      <div className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-6 pt-6 text-[0.62rem] uppercase tracking-[0.32em] text-espresso/60 md:px-10 md:pt-8">
        <span>{site.edition}</span>
        <Star className="hidden h-3 w-3 text-rose sm:block" />
        <span>{fill(site.date)}</span>
      </div>
      <div className="mx-auto mt-5 max-w-7xl px-6 md:px-10">
        <div className="hairline" />
      </div>

      <Stars className="opacity-70" />
      <FloralCluster className="float-soft pointer-events-none absolute -left-16 bottom-10 hidden w-56 opacity-60 lg:block" style={{ '--r': '-12deg' }} />

      <div className="relative mx-auto grid min-h-[calc(100svh-5rem)] max-w-7xl grid-cols-1 items-center gap-14 px-6 pb-28 pt-10 md:grid-cols-12 md:gap-8 md:px-10 md:pt-6">
        {/* text column */}
        <motion.div style={{ y: textY }} className="relative z-10 md:col-span-7">
          <motion.p className="eyebrow" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2, delay: 0.3 }}>
            {hero.eyebrow}
          </motion.p>

          <h1 id="hero-title" className="display mt-6 text-[3.6rem] text-espresso sm:text-[5.2rem] lg:text-[7.4rem]">
            {words.map((word, i) => (
              <span key={i} className="inline-block overflow-hidden pb-2 align-bottom">
                <motion.span
                  className={`inline-block pr-[0.22em] ${word.toLowerCase() === 'meet' ? 'italic text-burgundy' : ''}`}
                  initial={{ y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.3, ease, delay: 0.4 + i * 0.12 }}
                >
                  {word}
                </motion.span>
                {i === 1 && <br className="hidden sm:block" />}
              </span>
            ))}
          </h1>

          <motion.p
            className="mt-8 max-w-lg font-serif text-xl leading-relaxed text-espresso/75 md:text-[1.4rem]"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 1.1, ease }}
          >
            {hero.subtitle}
          </motion.p>

          <motion.div
            className="mt-10 flex items-end gap-5"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 1.4, ease }}
          >
            <span className="mb-3 text-[0.65rem] uppercase tracking-[0.3em] text-espresso/55">{hero.forLabel}</span>
            <span className="font-script text-5xl leading-none text-burgundy sm:text-6xl">{recipient.name}</span>
          </motion.div>
        </motion.div>

        {/* image column */}
        <div className="relative md:col-span-5">
          <motion.div
            className="relative mx-auto w-[82%] md:ml-auto md:mr-0 md:w-full"
            initial={{ opacity: 0, y: 40, clipPath: 'inset(12% 8% 0% 8% round 999px 999px 0 0)' }}
            animate={{ opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0% round 999px 999px 0 0)' }}
            transition={{ duration: 1.8, ease, delay: 0.5 }}
          >
            <div className="overflow-hidden rounded-t-full border border-taupe/40 p-2">
              <motion.div style={{ y: imageY }} className="overflow-hidden rounded-t-full">
                <Photo src={hero.image} alt={hero.imageAlt} ratio="4/5" eager className="scale-110" />
              </motion.div>
            </div>
            <FloralSprig className="draw absolute -right-6 -top-8 h-24 w-16 rotate-12 text-burgundy/60" />
          </motion.div>

          {/* overlapping polaroid with handwritten note */}
          <motion.div
            style={{ y: polaroidY }}
            className="absolute -bottom-14 -left-2 w-[46%] sm:-left-8 md:-left-16"
            initial={{ opacity: 0, rotate: -14, y: 30 }}
            animate={{ opacity: 1, rotate: -6 }}
            transition={{ duration: 1.4, ease, delay: 1.2 }}
          >
            <div className="polaroid relative pb-9">
              <span className="tape -top-3 left-1/2 -translate-x-1/2 rotate-[-4deg]" />
              <Photo src={hero.secondImage} alt={hero.secondImageAlt} ratio="7/8" />
              <span className="absolute bottom-2 left-3 font-hand text-lg text-espresso/70">us, always</span>
            </div>
          </motion.div>

          <motion.div
            className="absolute -bottom-24 right-0 max-w-[13rem] text-right md:-bottom-20 md:-right-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 2 }}
          >
            <ScribbleArrow className="ml-auto h-8 w-14 -scale-x-100 rotate-[160deg] text-burgundy/60" />
            <p className="font-hand text-xl leading-tight text-burgundy">{fill(hero.annotation)}</p>
          </motion.div>
        </div>
      </div>

      {/* scroll indicator */}
      <motion.a
        href="#chapter-one"
        className="group absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3 text-espresso/60 transition-colors hover:text-burgundy"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.4, duration: 1 }}
      >
        <span className="text-[0.6rem] uppercase tracking-[0.34em]">{hero.scrollText}</span>
        <span className="scroll-cue relative h-12 w-px overflow-hidden bg-taupe/40" aria-hidden="true" />
      </motion.a>
    </section>
  )
}
