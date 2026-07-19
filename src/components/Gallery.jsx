import { motion } from 'framer-motion'
import Reveal from './Reveal.jsx'
import process1 from '../assets/process.jpg'
import hero from '../assets/hero.jpg'
import tshirt3 from '../assets/tshirt3.jpg'
import tshirt4 from '../assets/tshirt4.jpg'
import mug2 from '../assets/mug2.jpg'
import id1 from '../assets/id1.jpg'

const IMAGES = [
  { src: process1, span: 'md:row-span-2', alt: 'Printer pulling ink across a screen' },
  { src: hero, span: '', alt: 'Screen printing press in the workshop' },
  { src: tshirt3, span: '', alt: 'Model wearing an Inkadia printed tee' },
  { src: mug2, span: 'md:row-span-2', alt: 'Custom printed mug close up' },
  { src: id1, span: '', alt: 'Blank ID badge on a lanyard' },
  { src: tshirt4, span: '', alt: 'Model from behind wearing a printed tee' },
]

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 md:py-32 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal>
          <p className="text-xs tracking-[0.25em] text-fuchsia-300/80 font-medium mb-4">GALLERY</p>
          <h2 className="text-3xl md:text-4xl font-bold max-w-xl">From press to product</h2>
        </Reveal>

        <div className="mt-12 grid sm:grid-cols-2 md:grid-cols-3 auto-rows-[180px] gap-4">
          {IMAGES.map((img, i) => (
            <motion.div
              key={img.src + i}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              className={`relative rounded-2xl overflow-hidden border border-white/10 group ${img.span}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
