import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ChevronLeft, Heart, Minus, Plus, ShieldCheck, ShoppingCart, Truck } from 'lucide-react'
import { getProductById } from '../services/api'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import StarRating from '../components/common/StarRating'
import Loader from '../components/common/Loader'
import EmptyState from '../components/common/EmptyState'
import { formatCurrency, getDiscountedPrice } from '../utils/format'

export default function ProductDetail() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [activeImage, setActiveImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [added, setAdded] = useState(false)

  const { addItem } = useCart()
  const { isWishlisted, toggleWishlist } = useWishlist()

  useEffect(() => {
    let active = true
    setLoading(true)
    setError(null)
    setQuantity(1)
    setActiveImage(0)

    getProductById(id)
      .then((data) => {
        if (active) setProduct(data)
      })
      .catch((err) => {
        if (active) setError(err)
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [id])

  if (loading) return <Loader label="Loading product..." />

  if (error || !product) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
        <EmptyState
          title="Product not found"
          description="This product may have been removed or the link is incorrect."
          action={
            <Link to="/products" className="text-sm font-semibold text-primary-500 hover:underline">
              Back to shop
            </Link>
          }
        />
      </div>
    )
  }

  const discounted = getDiscountedPrice(product.price, product.discountPercentage)
  const hasDiscount = product.discountPercentage > 0
  const wishlisted = isWishlisted(product.id)
  const images = product.images?.length ? product.images : [product.thumbnail]
  const inStock = product.stock > 0

  const handleAddToCart = () => {
    addItem(product, quantity)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
      <Link to="/products" className="mb-6 inline-flex items-center gap-1 text-sm text-ink-muted hover:text-primary-500">
        <ChevronLeft size={16} /> Back to shop
      </Link>

      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <div className="aspect-square overflow-hidden rounded-xl2 border border-primary-50 bg-primary-50/40 p-8">
            <img
              src={images[activeImage]}
              alt={product.title}
              className="h-full w-full object-contain"
            />
          </div>
          {images.length > 1 && (
            <div className="mt-4 flex gap-3 overflow-x-auto">
              {images.map((img, i) => (
                <button
                  key={img + i}
                  type="button"
                  onClick={() => setActiveImage(i)}
                  className={`h-16 w-16 shrink-0 overflow-hidden rounded-lg border-2 bg-white p-1 ${
                    i === activeImage ? 'border-primary-400' : 'border-primary-50'
                  }`}
                >
                  <img src={img} alt="" className="h-full w-full object-contain" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-primary-400">
              {product.brand || product.category}
            </p>
            <h1 className="mt-1 text-2xl font-bold text-ink sm:text-3xl">{product.title}</h1>
          </div>

          <StarRating rating={product.rating || 0} reviewCount={product.reviews?.length} />

          <div className="flex items-baseline gap-3">
            <span className="text-3xl font-bold text-sale-400">{formatCurrency(discounted)}</span>
            {hasDiscount && (
              <>
                <span className="text-lg text-ink-muted line-through">
                  {formatCurrency(product.price)}
                </span>
                <span className="rounded-full bg-sale-50 px-2 py-0.5 text-xs font-semibold text-sale-500">
                  Save {Math.round(product.discountPercentage)}%
                </span>
              </>
            )}
          </div>

          <p className="text-sm leading-relaxed text-ink-soft">{product.description}</p>

          <p className={`text-sm font-medium ${inStock ? 'text-primary-500' : 'text-sale-400'}`}>
            {inStock ? `In stock (${product.stock} available)` : 'Out of stock'}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center rounded-full border border-primary-100">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="p-3 text-ink-soft hover:text-primary-500"
                aria-label="Decrease quantity"
              >
                <Minus size={16} />
              </button>
              <span className="w-8 text-center text-sm font-semibold">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(product.stock || 1, q + 1))}
                className="p-3 text-ink-soft hover:text-primary-500"
                aria-label="Increase quantity"
              >
                <Plus size={16} />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAddToCart}
              disabled={!inStock}
              className="flex flex-1 items-center justify-center gap-2 rounded-full bg-primary-500 px-6 py-3 text-sm font-semibold text-cream transition-colors hover:bg-primary-600 disabled:cursor-not-allowed disabled:bg-primary-100 sm:flex-none"
            >
              <ShoppingCart size={18} />
              {added ? 'Added to cart!' : 'Add to Cart'}
            </button>

            <button
              type="button"
              onClick={() => toggleWishlist(product)}
              aria-label="Toggle wishlist"
              className="rounded-full border border-primary-100 p-3 text-ink-soft hover:text-sale-400"
            >
              <Heart size={18} className={wishlisted ? 'fill-sale-400 text-sale-400' : ''} />
            </button>
          </div>

          <div className="mt-4 grid gap-3 rounded-xl2 border border-primary-50 bg-white p-4 text-sm text-ink-soft sm:grid-cols-2">
            <div className="flex items-center gap-2">
              <Truck size={16} className="text-primary-400" />
              {product.shippingInformation || 'Ships in 3-5 business days'}
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck size={16} className="text-primary-400" />
              {product.warrantyInformation || '1 year warranty'}
            </div>
          </div>
        </div>
      </div>

      {product.reviews?.length > 0 && (
        <div className="mt-12">
          <h2 className="mb-4 text-xl font-semibold text-ink">Customer Reviews</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {product.reviews.map((review, i) => (
              <div key={i} className="rounded-xl2 border border-primary-50 bg-white p-4">
                <div className="mb-1 flex items-center justify-between">
                  <p className="text-sm font-semibold text-ink">{review.reviewerName}</p>
                  <StarRating rating={review.rating} size={12} />
                </div>
                <p className="text-sm text-ink-soft">{review.comment}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
