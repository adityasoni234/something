import { motion } from 'framer-motion'

const ease = [0.22, 1, 0.36, 1]

const TONES = {
  ivory: 'bg-ivory',
  champagne: 'bg-champagne',
  blush: 'bg-[#F7EBE8]',
  sun: 'bg-[#FFF9F0]',
  none: '',
}

/**
 * Magazine-style chapter wrapper: chapter number, label, display headline,
 * intro paragraph — then the chapter's content.
 */
export default function ChapterSection({
  id,
  number,
  chapter,
  label,
  title,
  intro,
  tone = 'ivory',
  backdrop,
  children,
  className = '',
  headerClassName = '',
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`relative overflow-hidden py-24 md:py-36 ${TONES[tone] ?? ''} ${className}`}>
      {backdrop}
      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        <motion.header
          className={`mb-14 grid grid-cols-1 gap-6 md:mb-20 md:grid-cols-12 md:gap-10 ${headerClassName}`}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.35 }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.14 } } }}
        >
          <motion.div variants={fade} className="md:col-span-4">
            <div className="flex items-baseline gap-4">
              <span
                className="display text-6xl text-transparent md:text-7xl"
                style={{ WebkitTextStroke: '1px var(--color-taupe)' }}
                aria-hidden="true"
              >
                {number}
              </span>
              <div>
                <p className="eyebrow">{chapter}</p>
                <p className="mt-1 font-serif text-lg italic text-espresso/60">{label}</p>
              </div>
            </div>
          </motion.div>
          <div className="md:col-span-8">
            <motion.h2 variants={fade} id={`${id}-title`} className="display text-[2.6rem] text-espresso sm:text-6xl lg:text-7xl">
              {title}
            </motion.h2>
            {intro && (
              <motion.p variants={fade} className="mt-6 max-w-xl text-[0.98rem] leading-relaxed text-espresso/70">
                {intro}
              </motion.p>
            )}
          </div>
        </motion.header>
        {children}
      </div>
    </section>
  )
}

const fade = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 1.1, ease } },
}

/** A quiet full-width quote between chapters. */
export function Interlude({ text, tone = 'ivory' }) {
  return (
    <div className={`relative px-6 py-20 md:py-28 ${TONES[tone] ?? ''}`}>
      <motion.blockquote
        className="mx-auto max-w-3xl text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 1.4, ease }}
      >
        <span className="font-serif text-6xl leading-none text-rose" aria-hidden="true">
          “
        </span>
        <p className="display -mt-4 text-3xl italic text-espresso/85 sm:text-5xl">{text}</p>
        <div className="mx-auto mt-8 h-px w-16 bg-taupe/60" />
      </motion.blockquote>
    </div>
  )
}
