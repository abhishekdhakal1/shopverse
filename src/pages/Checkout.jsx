import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CheckCircle2, CreditCard, MapPin } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import { createOrder } from '../utils/orders'
import { formatCurrency, getDiscountedPrice } from '../utils/format'
import EmptyState from '../components/common/EmptyState'

export default function Checkout() {
  const { user } = useAuth()
  const { items, subtotal, tax, total, taxRate, clearCart } = useCart()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    fullName: user?.name || '',
    address: '',
    city: '',
    zip: '',
    cardNumber: '',
    expiry: '',
    cvc: '',
  })
  const [errors, setErrors] = useState({})
  const [placed, setPlaced] = useState(false)

  const handleChange = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }))

  const validate = () => {
    const next = {}
    if (!form.fullName.trim()) next.fullName = 'Required'
    if (!form.address.trim()) next.address = 'Required'
    if (!form.city.trim()) next.city = 'Required'
    if (!/^\d{4,6}$/.test(form.zip)) next.zip = 'Invalid ZIP'
    if (!/^\d{13,19}$/.test(form.cardNumber.replace(/\s/g, ''))) next.cardNumber = 'Invalid card number'
    if (!/^\d{2}\/\d{2}$/.test(form.expiry)) next.expiry = 'Use MM/YY'
    if (!/^\d{3,4}$/.test(form.cvc)) next.cvc = 'Invalid CVC'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return

    createOrder({
      userId: user.id,
      items,
      subtotal,
      tax,
      total,
      shipping: { fullName: form.fullName, address: form.address, city: form.city, zip: form.zip },
    })
    clearCart()
    setPlaced(true)
    setTimeout(() => navigate('/dashboard'), 1800)
  }

  if (placed) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <EmptyState
          icon={CheckCircle2}
          title="Order placed successfully!"
          description="Redirecting you to your dashboard to view order status..."
        />
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <EmptyState title="Your cart is empty" description="Add some products before checking out." />
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
      <h1 className="mb-6 text-2xl font-bold text-ink sm:text-3xl">Checkout</h1>

      <form onSubmit={handleSubmit} noValidate className="grid gap-8 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <section className="rounded-xl2 border border-primary-50 bg-white p-6 shadow-card">
            <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-ink">
              <MapPin size={18} className="text-primary-400" /> Shipping Address
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Full Name" error={errors.fullName} full>
                <input value={form.fullName} onChange={handleChange('fullName')} className={inputClasses} />
              </Field>
              <Field label="Street Address" error={errors.address} full>
                <input value={form.address} onChange={handleChange('address')} className={inputClasses} />
              </Field>
              <Field label="City" error={errors.city}>
                <input value={form.city} onChange={handleChange('city')} className={inputClasses} />
              </Field>
              <Field label="ZIP Code" error={errors.zip}>
                <input value={form.zip} onChange={handleChange('zip')} className={inputClasses} />
              </Field>
            </div>
          </section>

          <section className="rounded-xl2 border border-primary-50 bg-white p-6 shadow-card">
            <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-ink">
              <CreditCard size={18} className="text-primary-400" /> Payment Details
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Card Number" error={errors.cardNumber} full>
                <input
                  value={form.cardNumber}
                  onChange={handleChange('cardNumber')}
                  placeholder="1234 5678 9012 3456"
                  className={inputClasses}
                />
              </Field>
              <Field label="Expiry (MM/YY)" error={errors.expiry}>
                <input value={form.expiry} onChange={handleChange('expiry')} placeholder="MM/YY" className={inputClasses} />
              </Field>
              <Field label="CVC" error={errors.cvc}>
                <input value={form.cvc} onChange={handleChange('cvc')} placeholder="123" className={inputClasses} />
              </Field>
            </div>
            <p className="mt-3 text-xs text-ink-muted">
              This is a demo checkout — no real payment is processed.
            </p>
          </section>
        </div>

        <div className="h-fit space-y-4 rounded-xl2 border border-primary-50 bg-white p-6 shadow-card">
          <h2 className="text-lg font-semibold text-ink">Order Summary</h2>
          <ul className="max-h-48 space-y-2 overflow-y-auto text-sm text-ink-soft">
            {items.map((item) => (
              <li key={item.id} className="flex justify-between gap-2">
                <span className="line-clamp-1">
                  {item.title} × {item.quantity}
                </span>
                <span>{formatCurrency(getDiscountedPrice(item.price, item.discountPercentage) * item.quantity)}</span>
              </li>
            ))}
          </ul>
          <div className="space-y-2 border-t border-primary-50 pt-3 text-sm">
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
          <button
            type="submit"
            className="w-full rounded-full bg-primary-500 px-6 py-3 text-sm font-semibold text-cream transition-colors hover:bg-primary-600"
          >
            Place Order
          </button>
        </div>
      </form>
    </div>
  )
}

const inputClasses =
  'w-full rounded-lg border border-primary-100 px-3 py-2.5 text-sm text-ink outline-none focus:border-primary-300'

function Field({ label, error, full, children }) {
  return (
    <div className={full ? 'sm:col-span-2' : ''}>
      <label className="mb-1 block text-sm font-medium text-ink">{label}</label>
      {children}
      {error && <p className="mt-1 text-xs text-sale-400">{error}</p>}
    </div>
  )
}
