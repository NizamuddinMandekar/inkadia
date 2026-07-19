import { Star } from 'lucide-react'
import Reveal from './Reveal.jsx'

const REVIEWS = [
  {
    name: 'Priya Nair',
    role: 'Founder, Loom Collective',
    text: 'Colors came out exactly like the mockup, and the turnaround was quicker than any local shop we tried before.',
    rating: 5,
  },
  {
    name: 'Daniel Osei',
    role: 'Events Lead, Northbound',
    text: 'We ordered 400 lanyards for a conference with two days notice. Inkadia delivered on time with zero mistakes.',
    rating: 5,
  },
  {
    name: 'Meera Kulkarni',
    role: 'Creative Director',
    text: 'The mug prints hold up after months of dishwasher use, which is more than I can say for our last vendor.',
    rating: 4,
  },
]

export default function Reviews() {
  return (
    <section id="reviews" className="py-24 md:py-32 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal>
          <p className="text-xs tracking-[0.25em] text-fuchsia-300/80 font-medium mb-4">REVIEWS</p>
          <h2 className="text-3xl md:text-4xl font-bold max-w-xl">Trusted by teams who print often</h2>
        </Reveal>

        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {REVIEWS.map((r, i) => (
            <Reveal key={r.name} delay={i * 0.1}>
              <div className="card p-7 h-full flex flex-col">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star
                      key={s}
                      className={`w-4 h-4 ${
                        s < r.rating ? 'fill-fuchsia-400 text-fuchsia-400' : 'text-white/15'
                      }`}
                    />
                  ))}
                </div>
                <p className="text-white/70 text-sm leading-relaxed flex-1">&ldquo;{r.text}&rdquo;</p>
                <div className="mt-6 pt-5 border-t border-white/10">
                  <p className="text-sm font-medium">{r.name}</p>
                  <p className="text-xs text-white/40">{r.role}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
