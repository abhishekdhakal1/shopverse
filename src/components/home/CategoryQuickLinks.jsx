import { Link } from 'react-router-dom'
import {
  Baby,
  BookOpen,
  Gem,
  Grid2x2,
  Laptop2,
  Palette,
  PawPrint,
  Shirt,
  ShoppingBasket,
  Smartphone,
  Sofa,
  Sparkles,
} from 'lucide-react'
import { formatCategoryLabel } from '../../utils/format'

// A handful of representative icons + pastel backgrounds, cycled across categories
// so the quick-links row reads visually close to the reference screenshot.
const ICONS = [Laptop2, Shirt, Sofa, Sparkles, Gem, Smartphone, BookOpen, PawPrint, Baby, Palette, ShoppingBasket]
const PASTELS = [
  'bg-sky-50 text-sky-600',
  'bg-rose-50 text-rose-600',
  'bg-amber-50 text-amber-600',
  'bg-emerald-50 text-emerald-600',
  'bg-violet-50 text-violet-600',
  'bg-orange-50 text-orange-600',
]

export default function CategoryQuickLinks({ categories = [] }) {
  const items = categories.slice(0, 11)

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
      <div className="flex gap-6 overflow-x-auto pb-2 scrollbar-none sm:grid sm:grid-cols-6 sm:gap-4 lg:grid-cols-9">
        {items.map((cat, i) => {
          const Icon = ICONS[i % ICONS.length]
          return (
            <Link
              key={cat.slug}
              to={`/products?category=${cat.slug}`}
              className="flex shrink-0 flex-col items-center gap-2 text-center"
            >
              <span className={`flex h-16 w-16 items-center justify-center rounded-full ${PASTELS[i % PASTELS.length]}`}>
                <Icon size={24} />
              </span>
              <span className="w-20 truncate text-xs font-medium text-ink-soft">
                {cat.name || formatCategoryLabel(cat.slug)}
              </span>
            </Link>
          )
        })}
        <Link to="/products" className="flex shrink-0 flex-col items-center gap-2 text-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full border border-primary-100 bg-white text-primary-500">
            <Grid2x2 size={24} />
          </span>
          <span className="w-20 truncate text-xs font-medium text-ink-soft">View All</span>
        </Link>
      </div>
    </section>
  )
}
