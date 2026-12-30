import { Link } from 'react-router-dom'
import { Heart, ShoppingCart } from 'lucide-react'
import { useCart } from '../../context/CartContext'
import { useWishlist } from '../../context/WishlistContext'
import StarRating from '../common/StarRating'
import { formatCurrency, getDiscountedPrice } from '../../utils/format'

export default function ProductCard({ product }) {
  const { addItem } = useCart()
  const { isWishlisted, toggleWishlist } = useWishlist()
  const discounted = getDiscountedPrice(product.price, product.discountPercentage)
  const hasDiscount = product.discountPercentage > 0
  const wishlisted = isWishlisted(product.id)

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-xl2 border border-primary-50 bg-white shadow-card transition-shadow hover:shadow-card-hover">
      {hasDiscount && (
        <span className="absolute left-3 top-3 z-10 rounded-full bg-sale-400 px-2 py-1 text-xs font-semibold text-white">
          -{Math.round(product.discountPercentage)}%
        </span>
      )}

      <button
        type="button"
        onClick={() => toggleWishlist(product)}
        aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        className="absolute right-3 top-3 z-10 rounded-full bg-white/90 p-2 shadow-sm transition-colors hover:bg-white"
      >
        <Heart
          size={16}
          className={wishlisted ? 'fill-sale-400 text-sale-400' : 'text-ink-muted'}
        />
      </button>

      <Link to={`/products/${product.id}`} className="block aspect-square overflow-hidden bg-primary-50/40 p-6">
        <img
          src={product.thumbnail}
          alt={product.title}
          loading="lazy"
          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
        />
      </Link>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <Link to={`/products/${product.id}`}>
          <h3 className="line-clamp-2 text-sm font-medium text-ink hover:text-primary-500">
            {product.title}
          </h3>
        </Link>

        <StarRating rating={product.rating || 0} size={13} />

        <div className="mt-auto flex items-center justify-between pt-1">
          <div className="flex items-baseline gap-2">
            <span className="text-base font-bold text-sale-400">
              {formatCurrency(discounted)}
            </span>
            {hasDiscount && (
              <span className="text-xs text-ink-muted line-through">
                {formatCurrency(product.price)}
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={() => addItem(product, 1)}
            disabled={product.stock === 0}
            aria-label="Add to cart"
            className="rounded-full bg-primary-500 p-2 text-cream transition-colors hover:bg-primary-600 disabled:cursor-not-allowed disabled:bg-primary-100"
          >
            <ShoppingCart size={16} />
          </button>
        </div>
      </div>
    </div>
  )
}
