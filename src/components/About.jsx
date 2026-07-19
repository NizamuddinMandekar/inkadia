import { Sparkles, Truck, PenTool } from 'lucide-react'
import Reveal from './Reveal.jsx'

const FEATURES = [
  {
    icon: Sparkles,
    title: 'Quality materials',
    text: 'Premium cotton, ceramic and PVC stock so prints stay sharp wash after wash, sip after sip.',
  },
  {
    icon: PenTool,
    title: 'Custom design',
    text: 'Send your artwork or work with our team to build something original from scratch.',
  },
  {
    icon: Truck,
    title: 'Fast turnaround',
    text: 'Most orders leave the workshop within 3 to 5 business days, bulk orders included.',
  },
]

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal>
          <p className="text-xs tracking-[0.25em] text-fuchsia-300/80 font-medium mb-4">ABOUT US</p>
          <h2 className="text-3xl md:text-4xl font-bold max-w-xl">
            A small studio built for people who make bold things
          </h2>
          <p className="mt-4 text-white/60 max-w-lg">
            Inkadia has spent the last decade turning ideas into physical
            merchandise for founders, event teams and brands who care about
            how their prints actually feel.
          </p>
        </Reveal>

        <div className="mt-16 grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.1}>
              <div className="card p-7 h-full">
                <div className="w-11 h-11 rounded-full btn-gradient flex items-center justify-center mb-5">
                  <f.icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{f.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{f.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
