import { useState } from 'react'
import { motion } from 'framer-motion'
import { Maximize2 } from 'lucide-react'
import { siteConfig, fill } from '../data/siteConfig'
import ChapterSection from './ChapterSection'
import ImageLightbox from './ImageLightbox'
import Photo from './Photo'
import { ScribbleArrow } from './Decorations'

const ease = [0.22, 1, 0.36, 1]
const TILTS = [-2.2, 1.6, -1.2, 2.4, -1.8, 1.1]

export default function MemoryGallery() {
  const { gallery } = siteConfig
  const photos = gallery.photos.map((p) => ({ ...p, title: fill(p.title), caption: fill(p.caption), note: fill(p.note || '') }))
  const [active, setActive] = useState(null)

  return (
    <ChapterSection
      id="chapter-one"
      number="01"
      chapter={gallery.chapter}
      label={gallery.label}
      title={gallery.title}
      intro={gallery.intro}
      tone="ivory"
    >
      <ul className="columns-1 gap-7 sm:columns-2 lg:columns-3 lg:gap-10" role="list">
        {photos.map((item, i) => (
          <motion.li
            key={i}
            className="mb-10 break-inside-avoid lg:mb-14"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 1.1, ease, delay: (i % 3) * 0.12 }}
          >
            {item.style === 'polaroid' ? (
              <PolaroidItem item={item} index={i} onOpen={() => setActive(i)} />
            ) : (
              <EditorialItem item={item} index={i} onOpen={() => setActive(i)} />
            )}
          </motion.li>
        ))}
      </ul>

      <ImageLightbox items={photos} index={active} onChange={setActive} onClose={() => setActive(null)} />
    </ChapterSection>
  )
}

function EditorialItem({ item, index, onOpen }) {
  return (
    <figure className="group">
      <button type="button" onClick={onOpen} className="relative block w-full text-left" aria-label={`Open photo: ${item.title}`}>
        <Photo
          src={item.src}
          alt={item.title}
          ratio={item.ratio}
          imgClassName="group-hover:scale-[1.06] group-focus-visible:scale-[1.06]"
        />
        <span className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-ivory/85 text-espresso opacity-0 backdrop-blur transition-all duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
          <Maximize2 size={14} strokeWidth={1.4} />
        </span>
      </button>
      <figcaption className="mt-4 grid grid-cols-[auto_1fr] gap-x-4">
        <span className="pt-1 font-serif text-sm italic text-taupe">N° {String(index + 1).padStart(2, '0')}</span>
        <div>
          <p className="text-[0.62rem] uppercase tracking-[0.28em] text-burgundy/80">{item.date}</p>
          <h3 className="mt-1 font-serif text-2xl text-espresso">{item.title}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-espresso/65">{item.caption}</p>
          {item.note && <p className="mt-2 font-hand text-xl text-burgundy">— {item.note}</p>}
        </div>
      </figcaption>
    </figure>
  )
}

function PolaroidItem({ item, index, onOpen }) {
  const tilt = TILTS[index % TILTS.length]
  return (
    <figure className="relative px-2 pt-3" style={{ transform: `rotate(${tilt}deg)` }}>
      {index % 2 === 0 && <span className="tape -top-0 left-1/2 -translate-x-1/2" style={{ transform: `translateX(-50%) rotate(${-tilt * 2}deg)` }} />}
      <button
        type="button"
        onClick={onOpen}
        className="polaroid group block w-full pb-4 text-left transition-shadow duration-500 hover:shadow-[0_26px_50px_-24px_rgba(73,59,55,.55)]"
        aria-label={`Open photo: ${item.title}`}
      >
        <Photo src={item.src} alt={item.title} ratio={item.ratio} imgClassName="group-hover:scale-[1.06] group-focus-visible:scale-[1.06]" />
        <div className="flex items-baseline justify-between gap-3 px-1 pt-3">
          <span className="font-hand text-2xl leading-none text-espresso">{item.title}</span>
          <span className="shrink-0 text-[0.6rem] uppercase tracking-[0.2em] text-taupe">{item.date}</span>
        </div>
      </button>
      {item.note && (
        <div className="pointer-events-none mt-2 flex items-start justify-end gap-1 pr-2 text-burgundy" aria-hidden="true">
          <ScribbleArrow className="mt-1 h-6 w-10 -scale-y-100 opacity-70" />
          <span className="font-hand text-xl leading-tight">{item.note}</span>
        </div>
      )}
    </figure>
  )
}
