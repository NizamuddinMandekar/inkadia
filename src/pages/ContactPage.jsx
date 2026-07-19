import Contact from '../components/Contact.jsx'
import Reveal from '../components/Reveal.jsx'

const FAQ = [
  { question: 'How long does production take?', answer: 'Most standard orders ship within 3–5 working days. Rush options are available for faster turnaround.' },
  { question: 'Can I get a sample before my full order?', answer: 'Yes. We can print a sample piece for approval before the full run, especially for large or color-critical projects.' },
  { question: 'Do you handle artwork setup?', answer: 'Absolutely. Send your files and we’ll confirm print-ready artwork, color separations, and dimensions before we start.' },
]

const ARTWORK_TIPS = [
  'Vector artwork or 300 DPI files ensure sharp print results.',
  'Use Pantone or CMYK color references for accurate match requests.',
  'Keep key design elements away from seams, zippers, and edges.',
]

export default function ContactPage() {
  return (
    <main className="min-h-screen">
      <Contact />

      <section className="py-24 md:py-32 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal>
            <p className="text-xs tracking-[0.25em] text-fuchsia-300/80 font-medium mb-4">FREQUENTLY ASKED</p>
            <h2 className="text-3xl md:text-4xl font-bold">Questions we answer for new clients</h2>
            <p className="mt-4 text-white/60 max-w-2xl">
              We keep the onboarding process simple so you can move from idea to order without extra delays or confusion.
            </p>
          </Reveal>

          <div className="mt-16 space-y-4">
            {FAQ.map((item) => (
              <Reveal key={item.question} className="card p-7">
                <h3 className="text-lg font-semibold">{item.question}</h3>
                <p className="mt-2 text-white/60 text-sm leading-relaxed">{item.answer}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32 bg-white/5 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal>
            <p className="text-xs tracking-[0.25em] text-fuchsia-300/80 font-medium mb-4">ARTWORK TIPS</p>
            <h2 className="text-3xl md:text-4xl font-bold">Prepare your files for the best print result</h2>
            <p className="mt-4 text-white/60 max-w-2xl">
              These simple artwork guidelines help us deliver consistent prints and avoid extra setup time.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {ARTWORK_TIPS.map((tip) => (
              <Reveal key={tip} className="card p-7">
                <p className="text-white/80">{tip}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
