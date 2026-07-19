import Gallery from '../components/Gallery.jsx'
import Reveal from '../components/Reveal.jsx'

const STEPS = [
  { title: 'Design consultation', detail: 'We review your artwork, suggest print-friendly adjustments, and confirm final layouts.' },
  { title: 'Production check', detail: 'Every item is inspected during printing and again before it ships to ensure consistent quality.' },
  { title: 'Packaging & delivery', detail: 'Your order is packaged for safe delivery and tracked until it arrives at your door.' },
]

export default function GalleryPage() {
  return (
    <main className="min-h-screen">
      <Gallery />

      <section className="py-24 md:py-32 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal>
            <p className="text-xs tracking-[0.25em] text-fuchsia-300/80 font-medium mb-4">BEHIND THE SCENES</p>
            <h2 className="text-3xl md:text-4xl font-bold">How the finished work comes together</h2>
            <p className="mt-4 text-white/60 max-w-2xl">
              The gallery is a result of careful print planning, tested materials, and expert finishing  all supported by a streamlined process.
            </p>
          </Reveal>

          <div className="mt-16 grid md:grid-cols-3 gap-6">
            {STEPS.map((item) => (
              <Reveal key={item.title} className="card p-7">
                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{item.detail}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32 bg-white/5 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <Reveal>
            <p className="text-xs tracking-[0.25em] text-fuchsia-300/80 font-medium mb-4">FEATURED PROJECTS</p>
            <h2 className="text-3xl md:text-4xl font-bold">Memorable prints from recent collaborations</h2>
            <p className="mt-4 text-white/60 max-w-2xl mx-auto">
              See how our work translates across product categories, packaging, and event-ready displays.
            </p>
          </Reveal>

          <div className="mt-16 grid gap-6 lg:grid-cols-3">
            <Reveal className="card p-7">
              <h3 className="text-xl font-semibold mb-3">Launch merch for a tech brand</h3>
              <p className="text-white/60 text-sm leading-relaxed">Designed and printed campaign-ready apparel and travel mugs for a series of product reveal events.</p>
            </Reveal>
            <Reveal className="card p-7">
              <h3 className="text-xl font-semibold mb-3">Event badges and signage</h3>
              <p className="text-white/60 text-sm leading-relaxed">Created coordinated lanyards, ID cards, and directional signage for a conference with over 1,000 attendees.</p>
            </Reveal>
            <Reveal className="card p-7">
              <h3 className="text-xl font-semibold mb-3">Retail-ready gift packaging</h3>
              <p className="text-white/60 text-sm leading-relaxed">Produced premium packaging and label wraps for a limited-run merch collection.</p>
            </Reveal>
          </div>
        </div>
      </section>
    </main>
  )
}
