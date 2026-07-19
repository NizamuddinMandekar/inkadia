import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Mail, Phone, MapPin, Send } from 'lucide-react'
import Reveal from './Reveal.jsx'

const INFO = [
  { icon: Mail, label: 'hello@inkadia.com' },
  { icon: Phone, label: '+91 98765 43210' },
  { icon: MapPin, label: 'Level 5, Phoenix Mills, Lower Parel, Mumbai, Maharashtra 400013' },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | sent

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const onSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')

    // TODO: replace with a real API call once the backend exists, e.g.
    // await fetch('/api/quote-requests', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(form),
    // })
    await new Promise((r) => setTimeout(r, 800))

    setStatus('sent')
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <section id="contact" className="py-24 md:py-32 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-14">
        <Reveal>
          <p className="text-xs tracking-[0.25em] text-fuchsia-300/80 font-medium mb-4">CONTACT</p>
          <h2 className="text-3xl md:text-4xl font-bold max-w-md">Tell us what you're printing</h2>
          <p className="mt-4 text-white/60 max-w-sm">
            Share a few details and we'll get back with a quote within one
            working day.
          </p>

          <div className="mt-10 space-y-4">
            {INFO.map((i) => (
              <div key={i.label} className="flex items-center gap-3 text-sm text-white/70">
                <span className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
                  <i.icon className="w-4 h-4" />
                </span>
                {i.label}
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={onSubmit} className="card p-7 space-y-5">
            <div>
              <label htmlFor="name" className="block text-sm text-white/60 mb-2">
                Name
              </label>
              <input
                id="name"
                name="name"
                value={form.name}
                onChange={onChange}
                required
                placeholder="Your name"
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm outline-none focus:border-fuchsia-400/50 transition-colors"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm text-white/60 mb-2">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={onChange}
                required
                placeholder="name@company.in"
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm outline-none focus:border-fuchsia-400/50 transition-colors"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm text-white/60 mb-2">
                What do you need printed?
              </label>
              <textarea
                id="message"
                name="message"
                value={form.message}
                onChange={onChange}
                required
                rows={4}
                placeholder="200 t-shirts, one color print, size run S-XL"
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm outline-none focus:border-fuchsia-400/50 transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="btn-gradient w-full inline-flex items-center justify-center gap-2 text-white text-sm font-medium px-6 py-3.5 rounded-full hover:opacity-90 transition-opacity disabled:opacity-60"
            >
              {status === 'sending' ? 'Sending…' : 'Send request'}
              {status !== 'sending' && <Send className="w-4 h-4" />}
            </button>

            <AnimatePresence>
              {status === 'sent' && (
                <motion.p
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="text-sm text-emerald-400 text-center"
                >
                  Request sent. We'll reply within one working day.
                </motion.p>
              )}
            </AnimatePresence>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
