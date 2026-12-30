import { Star, StarHalf } from 'lucide-react'

/** Renders a 5-star rating readout, e.g. ★★★★☆ 4.3 (120). */
export default function StarRating({ rating = 0, reviewCount, size = 16 }) {
  const rounded = Math.round(rating * 2) / 2
  const stars = Array.from({ length: 5 }, (_, i) => {
    const filled = i + 1 <= rounded
    const half = !filled && i + 0.5 === rounded
    if (half) return <StarHalf key={i} size={size} className="fill-accent-400 text-accent-400" />
    return (
      <Star
        key={i}
        size={size}
        className={filled ? 'fill-accent-400 text-accent-400' : 'text-primary-100'}
      />
    )
  })

  return (
    <div className="flex items-center gap-1">
      <div className="flex">{stars}</div>
      <span className="text-sm text-ink-muted">
        {rating.toFixed(1)}
        {typeof reviewCount === 'number' && ` (${reviewCount})`}
      </span>
    </div>
  )
}
