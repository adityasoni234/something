import { motion } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { siteConfig, fill } from '../data/siteConfig'
import { FloralSprig, Star } from './Decorations'

const ease = [0.22, 1, 0.36, 1]

export default function Footer() {
  const { footer, site, from } = siteConfig
  const marquee = [...site.alternateMessages, ...site.alternateMessages]

  return (
    <footer className="relative overflow-hidden bg-ivory pb-16 pt-10">
      {/* slow marquee of little goodbyes */}
      <div className="relative overflow-hidden border-y border-taupe/30 py-5" aria-hidden="true">
        <div className="marquee flex w-max gap-10 whitespace-nowrap">
          {[...marquee, ...marquee].map((text, i) => (
            <span key={i} className="flex items-center gap-10 font-serif text-xl italic text-espresso/60">
              {text}
              <Star className="h-2.5 w-2.5 text-rose" />
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-6 pt-24 text-center">
        <FloralSprig className="mx-auto h-16 w-12 text-burgundy/60" />
        <p className="display mt-6 text-5xl text-espresso sm:text-7xl">
          Until We <span className="italic text-burgundy">Meet</span> Again
        </p>
        <p className="mx-auto mt-6 max-w-md font-serif text-xl italic text-espresso/70">{footer.line}</p>
        <p className="mt-4 text-[0.62rem] uppercase tracking-[0.32em] text-taupe">
          With love · {fill(from)} · {fill(site.date)}
        </p>

        <a href="#top" className="btn-ghost mt-10">
          <ArrowUp size={13} /> {footer.backToTop}
        </a>

        {footer.closingLine && (
          <motion.p
            className="mt-24 font-script text-5xl text-burgundy sm:text-6xl"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.8 }}
            transition={{ duration: 1.6, ease }}
          >
            {fill(footer.closingLine)}
          </motion.p>
        )}
      </div>
    </footer>
  )
}
