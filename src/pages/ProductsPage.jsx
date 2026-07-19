import { Link } from 'react-router-dom'
import Products from '../components/Products.jsx'
import Reveal from '../components/Reveal.jsx'

const BENEFITS = [
  { title: 'No minimums for custom orders', text: 'Order one sample or a thousand pieces. We treat every order with the same care.' },
  { title: 'Expert material guidance', text: 'Choose the right fabric, finish, and print style for apparel, mugs, signage, and more.' },
  { title: 'Rush and bulk pricing', text: 'Fast turnarounds and bulk discounts available across most product families.' },
]

export default function ProductsPage() {
  return (
    <main className="min-h-screen">
      <Products />

      <section className="py-24 md:py-32 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal>
            <p className="text-xs tracking-[0.25em] text-fuchsia-300/80 font-medium mb-4">PRODUCT BENEFITS</p>
            <h2 className="text-3xl md:text-4xl font-bold">Why customers choose our print studio</h2>
            <p className="mt-4 text-white/60 max-w-2xl">
              Every product category is backed by our studio’s attention to detail, production expertise, and quality assurance process.
            </p>
          </Reveal>

          <div className="mt-16 grid md:grid-cols-3 gap-6">
            {BENEFITS.map((item) => (
              <Reveal key={item.title} className="card p-7">
                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{item.text}</p>
              </Reveal>
            ))}
          </div>

          <section className="mt-20 bg-ink-950/10 rounded-3xl border border-white/10 p-8">
            <Reveal>
              <h3 className="text-2xl font-bold">Popular product categories</h3>
              <p className="mt-3 text-white/60 max-w-2xl">
                Explore our most requested print categories, from apparel to promotional goods and event essentials.
              </p>
            </Reveal>

            <div className="mt-10 grid sm:grid-cols-2 gap-6">
              <Reveal className="card p-6">
                <h4 className="font-semibold mb-2">Apparel & Wearables</h4>
                <p className="text-white/60 text-sm leading-relaxed">T-shirts, hoodies, caps, and more with high-quality screen printing, DTG, and embroidery-ready prep.</p>
              </Reveal>
              <Reveal className="card p-6">
                <h4 className="font-semibold mb-2">Drinkware & Gifts</h4>
                <p className="text-white/60 text-sm leading-relaxed">Mugs, tumblers, bags, and promo products that ship ready for retail, gifting, or swag bundles.</p>
              </Reveal>
              <Reveal className="card p-6">
                <h4 className="font-semibold mb-2">Signage & Displays</h4>
                <p className="text-white/60 text-sm leading-relaxed">Banners, posters, stickers, and event signage made to look sharp from every angle.</p>
              </Reveal>
              <Reveal className="card p-6">
                <h4 className="font-semibold mb-2">Custom Packaging</h4>
                <p className="text-white/60 text-sm leading-relaxed">Branded boxes, labels, and merch sleeves that elevate the unboxing experience.</p>
              </Reveal>
            </div>
          </section>

          <div className="mt-14 text-center">
            <p className="text-white/70 max-w-2xl mx-auto">
              Need help selecting the right product and print method? Our team can recommend the best option based on your budget, timeline, and event goals.
            </p>
            <Link
              to="/contact"
              className="mt-8 inline-flex items-center justify-center rounded-full btn-gradient px-8 py-3 text-sm font-medium text-white"
            >
              Start a project
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
