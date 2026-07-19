import About from '../components/About.jsx'
import Reveal from '../components/Reveal.jsx'

const VALUES = [
  { title: 'Creative partnership', text: 'We collaborate on your vision with art support, printing guidance, and proof review at every stage.' },
  { title: 'Transparent pricing', text: 'No hidden fees, no surprise markups  just clear quotes and easy approvals.' },
  { title: 'Reliable delivery', text: 'Orders are tracked from press to shipping so you can plan launches and events with confidence.' },
]

const PROCESS = [
  { step: '1', title: 'Share your brief', detail: 'Tell us what you’re printing, when you need it, and how the product will be used.' },
  { step: '2', title: 'Review the proof', detail: 'We send a detailed quote and art proof so colors and placement are exact before production begins.' },
  { step: '3', title: 'Approve and ship', detail: 'Once you approve, we print, inspect, and ship your order with delivery updates.' },
]

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <About />

      <section className="py-24 md:py-32 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal>
            <p className="text-xs tracking-[0.25em] text-fuchsia-300/80 font-medium mb-4">OUR VALUES</p>
            <h2 className="text-3xl md:text-4xl font-bold">What makes our studio different</h2>
            <p className="mt-4 text-white/60 max-w-2xl">
              We believe production should feel easy, creative, and dependable. From first quote to final delivery, every order is handled by the same small team that values craftsmanship.
            </p>
          </Reveal>

          <div className="mt-16 grid md:grid-cols-3 gap-6">
            {VALUES.map((value) => (
              <Reveal key={value.title} className="card p-7">
                <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{value.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32 bg-white/5 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal>
            <p className="text-xs tracking-[0.25em] text-fuchsia-300/80 font-medium mb-4">OUR PROCESS</p>
            <h2 className="text-3xl md:text-4xl font-bold">A simple process for complex projects</h2>
          </Reveal>

          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {PROCESS.map((item) => (
              <Reveal key={item.title} className="card p-7">
                <div className="w-12 h-12 rounded-full bg-fuchsia-400/10 text-fuchsia-300 flex items-center justify-center font-semibold text-lg mb-5">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{item.detail}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32 border-t border-white/5 bg-ink-950/10">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal>
            <p className="text-xs tracking-[0.25em] text-fuchsia-300/80 font-medium mb-4">OUR TEAM</p>
            <h2 className="text-3xl md:text-4xl font-bold">The people behind every print</h2>
            <p className="mt-4 text-white/60 max-w-2xl">
              Our studio blends production, art direction, and customer care so every order is accurate, polished, and on time.
            </p>
          </Reveal>

          <div className="mt-16 grid md:grid-cols-3 gap-6">
            <Reveal className="card p-7">
              <h3 className="text-xl font-semibold mb-3">Production Experts</h3>
              <p className="text-white/60 text-sm leading-relaxed">Our press operators finish every print with the same eye for consistency and quality.</p>
            </Reveal>
            <Reveal className="card p-7">
              <h3 className="text-xl font-semibold mb-3">Design Support</h3>
              <p className="text-white/60 text-sm leading-relaxed">We help refine artwork and choose the best print technique for your project.</p>
            </Reveal>
            <Reveal className="card p-7">
              <h3 className="text-xl font-semibold mb-3">Client Care</h3>
              <p className="text-white/60 text-sm leading-relaxed">Every order is monitored through production, packing, and delivery so you stay informed.</p>
            </Reveal>
          </div>
        </div>
      </section>
    </main>
  )
}
