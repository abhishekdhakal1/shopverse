import { Link } from 'react-router-dom'
import { ArrowRight, ShoppingBag } from 'lucide-react'
import { useCart } from '../context/CartContext'
import CartItem from '../components/cart/CartItem'
import EmptyState from '../components/common/EmptyState'
import { formatCurrency } from '../utils/format'

export default function Cart() {
  const { items, subtotal, tax, total, taxRate, itemCount, clearCart } = useCart()

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <EmptyState
          icon={ShoppingBag}
          title="Your cart is empty"
          description="Looks like you haven't added anything yet. Start exploring our products."
          action={
            <Link
              to="/products"
              className="inline-flex items-center gap-2 rounded-full bg-primary-500 px-6 py-2.5 text-sm font-semibold text-cream hover:bg-primary-600"
            >
              Browse Products <ArrowRight size={16} />
            </Link>
          }
        />
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-ink sm:text-3xl">
          Your Cart <span className="text-ink-muted">({itemCount})</span>
        </h1>
        <button type="button" onClick={clearCart} className="text-sm font-medium text-ink-muted hover:text-sale-400">
          Clear cart
        </button>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="space-y-3 lg:col-span-2">
          {items.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
        </div>

        <div className="h-fit space-y-4 rounded-xl2 border border-primary-50 bg-white p-6 shadow-card">
          <h2 className="text-lg font-semibold text-ink">Order Summary</h2>

          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-ink-soft">
              <span>Subtotal</span>
              <span>{formatCurrency(subtotal)}</span>
            </div>
            <div className="flex justify-between text-ink-soft">
              <span>Tax ({Math.round(taxRate * 100)}%)</span>
              <span>{formatCurrency(tax)}</span>
            </div>
            <div className="flex justify-between border-t border-primary-50 pt-2 text-base font-bold text-ink">
              <span>Total</span>
              <span>{formatCurrency(total)}</span>
            </div>
          </div>

          <Link
            to="/checkout"
            className="flex items-center justify-center gap-2 rounded-full bg-primary-500 px-6 py-3 text-sm font-semibold text-cream transition-colors hover:bg-primary-600"
          >
            Proceed to Checkout <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  )
}
