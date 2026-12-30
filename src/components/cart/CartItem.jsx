import { Link } from 'react-router-dom'
import { Minus, Plus, Trash2 } from 'lucide-react'
import { useCart } from '../../context/CartContext'
import { formatCurrency, getDiscountedPrice } from '../../utils/format'

export default function CartItem({ item }) {
  const { updateQuantity, removeItem } = useCart()
  const unitPrice = getDiscountedPrice(item.price, item.discountPercentage)

  return (
    <div className="flex items-center gap-4 rounded-xl2 border border-primary-50 bg-white p-4">
      <Link to={`/products/${item.id}`} className="h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-primary-50/40 p-2">
        <img src={item.thumbnail} alt={item.title} className="h-full w-full object-contain" />
      </Link>

      <div className="min-w-0 flex-1">
        <Link to={`/products/${item.id}`} className="line-clamp-2 text-sm font-medium text-ink hover:text-primary-500">
          {item.title}
        </Link>
        <p className="mt-1 text-sm font-semibold text-sale-400">{formatCurrency(unitPrice)}</p>
      </div>

      <div className="flex items-center rounded-full border border-primary-100">
        <button
          type="button"
          onClick={() => updateQuantity(item.id, item.quantity - 1)}
          className="p-2 text-ink-soft hover:text-primary-500"
          aria-label="Decrease quantity"
        >
          <Minus size={14} />
        </button>
        <span className="w-6 text-center text-sm font-semibold">{item.quantity}</span>
        <button
          type="button"
          onClick={() => updateQuantity(item.id, item.quantity + 1)}
          className="p-2 text-ink-soft hover:text-primary-500"
          aria-label="Increase quantity"
        >
          <Plus size={14} />
        </button>
      </div>

      <p className="hidden w-20 text-right text-sm font-semibold text-ink sm:block">
        {formatCurrency(unitPrice * item.quantity)}
      </p>

      <button
        type="button"
        onClick={() => removeItem(item.id)}
        aria-label="Remove item"
        className="text-ink-muted hover:text-sale-400"
      >
        <Trash2 size={18} />
      </button>
    </div>
  )
}
