import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import hero from '../assets/hero.jpg'
import mug2 from '../assets/mug2.jpg'
import tshirt2 from '../assets/tshirt2.jpg'

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden pt-36 pb-24 md:pt-44 md:pb-32 bg-radial-glow"
    >
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-14 items-center">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-xs md:text-sm tracking-[0.25em] text-fuchsia-300/80 font-medium mb-4"
          >
            PREMIUM PRINTING COMPANY
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl sm:text-6xl md:text-7xl font-bold leading-[1.05] tracking-tight"
          >
            Print your
            <br />
            <span className="text-gradient">imagination</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-white/60 text-base md:text-lg max-w-md"
          >
            Custom printing for t-shirts, mugs, banners, corporate gifts,
            ID cards, promotional products and more.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Link
              to="/contact"
              className="btn-gradient inline-flex items-center gap-2 text-white text-sm font-medium px-6 py-3.5 rounded-full hover:opacity-90 transition-opacity"
            >
              Get quote <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-white text-sm font-medium px-6 py-3.5 rounded-full border border-white/15 hover:bg-white/5 transition-colors"
            >
              View products
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative"
        >
          <div className="card p-3 aspect-square overflow-hidden">
            <img
              src={hero}
              alt="Screen printing a garment in the Inkadia workshop"
              className="w-full h-full object-cover rounded-xl"
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="absolute -left-8 -bottom-8 w-28 h-28 rounded-xl overflow-hidden border border-white/10 shadow-2xl hidden sm:block"
          >
            <img src={mug2} alt="Printed ceramic mug" className="w-full h-full object-cover" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="absolute -right-6 -top-6 w-24 h-24 rounded-xl overflow-hidden border border-white/10 shadow-2xl hidden sm:block"
          >
            <img src={tshirt2} alt="Printed t-shirt" className="w-full h-full object-cover" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
