import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingBag } from 'lucide-react'
import { Link } from 'react-router-dom'
import Reveal from './Reveal.jsx'
import { CATEGORIES, PRODUCTS } from '../data/products.js'

export default function Products() {
  const [active, setActive] = useState('All')

  const items = useMemo(
    () => (active === 'All' ? PRODUCTS : PRODUCTS.filter((p) => p.category === active)),
    [active]
  )

  return (
    <section id="products" className="py-24 md:py-32 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <p className="text-xs tracking-[0.25em] text-fuchsia-300/80 font-medium mb-4">PRODUCTS</p>
            <h2 className="text-3xl md:text-4xl font-bold">Pick a canvas, we'll do the rest</h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={`px-4 py-2 rounded-full text-sm border transition-colors ${
                  active === c
                    ? 'btn-gradient border-transparent text-white'
                    : 'border-white/15 text-white/60 hover:text-white hover:border-white/30'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {items.map((p, i) => (
              <motion.div
                key={p.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4, delay: i * 0.04 }}
                className="card overflow-hidden group"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5 flex items-center justify-between">
                  <div>
                    <p className="text-xs text-white/40 mb-1">{p.category}</p>
                    <h3 className="font-medium">{p.name}</h3>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-white/50 mb-1">₹{p.price.toFixed(2)}</p>
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-1 text-xs text-fuchsia-300 hover:text-fuchsia-200"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" /> Quote
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
