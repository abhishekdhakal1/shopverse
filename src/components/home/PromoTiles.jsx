import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

const TILES = [
  {
    label: 'New Arrivals',
    title: 'Fresh Styles Just In',
    bg: 'bg-rose-50',
    to: '/products?sort=price-desc',
  },
  {
    label: 'Home Refresh',
    title: 'Make Your Space Better',
    bg: 'bg-amber-50',
    to: '/products?category=furniture',
  },
  {
    label: 'Tech Essentials',
    title: 'Upgrade Your Lifestyle',
    bg: 'bg-sky-50',
    to: '/products?category=smartphones',
  },
]

export default function PromoTiles() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-6 lg:px-8">
      <div className="grid gap-4 sm:grid-cols-3">
        {TILES.map((tile) => (
          <Link
            key={tile.label}
            to={tile.to}
            className={`flex flex-col gap-3 rounded-xl2 ${tile.bg} p-6 transition-transform hover:-translate-y-0.5`}
          >
            <span className="text-xs font-semibold uppercase tracking-wide text-ink-soft">
              {tile.label}
            </span>
            <h3 className="text-xl font-bold text-ink">{tile.title}</h3>
            <span className="flex items-center gap-1 text-sm font-semibold text-primary-500">
              Shop Now <ArrowRight size={14} />
            </span>
          </Link>
        ))}
      </div>
    </section>
  )
}
