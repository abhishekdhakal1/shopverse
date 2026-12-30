import { Search, SlidersHorizontal } from 'lucide-react'
import { formatCategoryLabel } from '../../utils/format'

const SORT_OPTIONS = [
  { value: '', label: 'Best Match' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating-desc', label: 'Highest Rated' },
]

/** Live search + category + sort controls for the Products page. */
export default function ProductFilters({
  search,
  onSearchChange,
  category,
  onCategoryChange,
  categories,
  sort,
  onSortChange,
}) {
  return (
    <div className="flex flex-col gap-3 rounded-xl2 border border-primary-50 bg-white p-4 shadow-card sm:flex-row sm:items-center">
      <div className="flex flex-1 items-center gap-2 rounded-full border border-primary-50 bg-cream px-4 py-2.5">
        <Search size={16} className="shrink-0 text-ink-muted" />
        <input
          type="search"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search products..."
          className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-ink-muted"
        />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <select
          value={category}
          onChange={(e) => onCategoryChange(e.target.value)}
          className="rounded-full border border-primary-50 bg-cream px-4 py-2.5 text-sm text-ink outline-none"
        >
          <option value="">All Categories</option>
          {categories.map((cat) => (
            <option key={cat.slug} value={cat.slug}>
              {cat.name || formatCategoryLabel(cat.slug)}
            </option>
          ))}
        </select>

        <div className="flex items-center gap-2 rounded-full border border-primary-50 bg-cream px-4 py-2.5">
          <SlidersHorizontal size={15} className="shrink-0 text-ink-muted" />
          <select
            value={sort}
            onChange={(e) => onSortChange(e.target.value)}
            className="bg-transparent text-sm text-ink outline-none"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  )
}
