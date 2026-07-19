import { Link } from 'react-router-dom'
import Reviews from '../components/Reviews.jsx'
import Reveal from '../components/Reveal.jsx'

const STATS = [
  { value: '4.9/5', label: 'average rating across all orders' },
  { value: '98%', label: 'on-time delivery rate' },
  { value: '3,200+', label: 'happy print projects delivered' },
]

export default function ReviewsPage() {
  return (
    <main className="min-h-screen">
      <Reviews />

      <section className="py-24 md:py-32 bg-white/5 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <Reveal>
            <p className="text-xs tracking-[0.25em] text-fuchsia-300/80 font-medium mb-4">OUR IMPACT</p>
            <h2 className="text-3xl md:text-4xl font-bold">Reviews that reflect our service</h2>
            <p className="mt-4 text-white/60 max-w-2xl mx-auto">
              Clients praise the speed, quality, and communication they receive from Inkadia. We treat every order as a partnership, not just a transaction.
            </p>
          </Reveal>

          <div className="mt-16 grid sm:grid-cols-3 gap-6">
            {STATS.map((stat) => (
              <Reveal key={stat.label} className="card p-8">
                <p className="text-4xl font-bold text-white">{stat.value}</p>
                <p className="mt-3 text-white/70 text-sm">{stat.label}</p>
              </Reveal>
            ))}
          </div>

          <section className="mt-20 bg-ink-950/10 rounded-3xl border border-white/10 p-8">
            <Reveal>
              <h3 className="text-2xl font-bold">What makes our service stand out</h3>
              <p className="mt-3 text-white/60 max-w-2xl">
                Our approach combines fast communication, reliable production, and a strong commitment to finishing every order right.
              </p>
            </Reveal>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              <Reveal className="card p-6">
                <h4 className="font-semibold mb-2">Clear quotes</h4>
                <p className="text-white/60 text-sm leading-relaxed">Quotes include all production, shipping, and finishing costs so there are no surprises.</p>
              </Reveal>
              <Reveal className="card p-6">
                <h4 className="font-semibold mb-2">Fast feedback</h4>
                <p className="text-white/60 text-sm leading-relaxed">From art review to proof approval, we keep every step moving so timelines stay on track.</p>
              </Reveal>
            </div>
          </section>

          <div className="mt-14">
            <Reveal>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-full btn-gradient px-8 py-3 text-sm font-medium text-white"
              >
                Share your project
              </Link>
            </Reveal>
          </div>
        </div>
      </section>
    </main>
  )
}
