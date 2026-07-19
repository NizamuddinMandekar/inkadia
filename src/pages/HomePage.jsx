import { Link } from 'react-router-dom'
import Hero from '../components/Hero.jsx'
import Reveal from '../components/Reveal.jsx'

const METRICS = [
  { value: '10+', label: 'Years printing bold ideas' },
  { value: '2,800+', label: 'Products shipped to clients' },
  { value: '99%', label: 'Repeat customers and referrals' },
]

const FEATURES = [
  { title: 'Flexible production', text: 'Small runs, bulk orders, rush jobs, and custom finishes handled under one roof.' },
  { title: 'Design support', text: 'Art review, color separation, and sample proofs to make every print look its best.' },
  { title: 'Sustainable choices', text: 'Eco-friendly inks, water-based printing, and recyclable packaging available.' },
]

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Hero />

      <section className="py-24 md:py-32 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <Reveal>
            <p className="text-xs tracking-[0.25em] text-fuchsia-300/80 font-medium mb-4">WHY INKADIA</p>
            <h2 className="text-3xl md:text-4xl font-bold">Trusted for every print project</h2>
            <p className="mt-4 text-white/60 max-w-2xl mx-auto">
              From apparel and mugs to signage and event merchandise, we help brands move from idea to finished product with fast turnaround and confident results.
            </p>
          </Reveal>

          <div className="mt-16 grid sm:grid-cols-3 gap-6">
            {METRICS.map((metric) => (
              <Reveal key={metric.label} className="card p-8">
                <p className="text-4xl font-bold text-white">{metric.value}</p>
                <p className="mt-3 text-sm text-white/70">{metric.label}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32 border-t border-white/5 bg-ink-950/10">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <Reveal>
            <p className="text-xs tracking-[0.25em] text-fuchsia-300/80 font-medium mb-4">INDUSTRIES</p>
            <h2 className="text-3xl md:text-4xl font-bold">We print for brands across every industry</h2>
            <p className="mt-4 text-white/60 max-w-2xl mx-auto">
              Whether you're launching a shop, producing event merch, or building corporate swag, our studio adapts to your needs.
            </p>
          </Reveal>

          <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <Reveal className="card p-7">
              <h3 className="text-xl font-semibold mb-3">Events & Festivals</h3>
              <p className="text-white/60 text-sm leading-relaxed">Large runs, fast turnarounds, and cohesive branding for activations and conferences.</p>
            </Reveal>
            <Reveal className="card p-7">
              <h3 className="text-xl font-semibold mb-3">Retail & Merch</h3>
              <p className="text-white/60 text-sm leading-relaxed">Custom apparel, drinkware, and gifts designed to sell in stores or online.</p>
            </Reveal>
            <Reveal className="card p-7">
              <h3 className="text-xl font-semibold mb-3">Corporate & Teams</h3>
              <p className="text-white/60 text-sm leading-relaxed">Professional branded gear and employee gifts for teams, agencies, and startups.</p>
            </Reveal>
            <Reveal className="card p-7">
              <h3 className="text-xl font-semibold mb-3">Education & Nonprofits</h3>
              <p className="text-white/60 text-sm leading-relaxed">Fundraising apparel, volunteer kits, and school spirit pieces with a confident finish.</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32 bg-white/5 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <Reveal>
              <p className="text-xs tracking-[0.25em] text-fuchsia-300/80 font-medium mb-4">OUR SERVICES</p>
              <h2 className="text-3xl md:text-4xl font-bold">Get more from your next order</h2>
              <p className="mt-4 text-white/60 max-w-lg">
                Inkadia is built around service, quality, and transparent pricing. Every project receives dedicated production support and quality checks before it ships.
              </p>
            </Reveal>

            <div className="mt-10 grid gap-4">
              {FEATURES.map((feature) => (
                <Reveal key={feature.title} className="card p-6">
                  <h3 className="text-xl font-semibold">{feature.title}</h3>
                  <p className="mt-2 text-white/60 text-sm leading-relaxed">{feature.text}</p>
                </Reveal>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              <Link to="/products" className="btn-gradient px-6 py-3 rounded-full text-sm font-medium text-white">
                Browse products
              </Link>
              <Link to="/contact" className="px-6 py-3 rounded-full border border-white/15 text-white/80 hover:text-white transition-colors">
                Request a quote
              </Link>
            </div>
          </div>

          <div className="grid gap-6">
            <Reveal className="card p-8 bg-ink-950/80">
              <p className="text-xs tracking-[0.25em] text-fuchsia-300/80 font-medium mb-4">CLIENT SUCCESS</p>
              <h3 className="text-2xl font-bold">Event branding that ships on time</h3>
              <p className="mt-4 text-white/60 leading-relaxed">
                A festival team came to us with a tight deadline. We printed apparel, badges and signage in under a week, then coordinated delivery across three cities.
              </p>
            </Reveal>
            <Reveal className="card p-8 bg-ink-950/80">
              <p className="text-xs tracking-[0.25em] text-fuchsia-300/80 font-medium mb-4">POPULAR</p>
              <h3 className="text-2xl font-bold">Custom merch for launch campaigns</h3>
              <p className="mt-4 text-white/60 leading-relaxed">
                Teams use our t-shirt and mug bundles to create memorable launch gifts, retail-ready merch, and promo kits that feel premium without the premium price.
              </p>
            </Reveal>
          </div>
        </div>
      </section>
    </main>
  )
}
