import { Headphones, RotateCcw, ShieldCheck, Truck } from 'lucide-react'

const FEATURES = [
  { icon: Truck, title: 'Free Shipping', desc: 'On orders over $49' },
  { icon: RotateCcw, title: 'Easy Returns', desc: '30 days return policy' },
  { icon: ShieldCheck, title: 'Secure Payments', desc: '100% secure checkout' },
  { icon: Headphones, title: '24/7 Support', desc: "We're here to help" },
]

export default function FeatureStrip() {
  return (
    <section className="border-y border-primary-50 bg-white">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-8 sm:grid-cols-4 lg:px-8">
        {FEATURES.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="flex items-center gap-3">
            <Icon size={24} className="shrink-0 text-primary-400" />
            <div>
              <p className="text-sm font-semibold text-ink">{title}</p>
              <p className="text-xs text-ink-muted">{desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
