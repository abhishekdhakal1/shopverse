import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Heart, LogOut, Package, User } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useWishlist } from '../context/WishlistContext'
import { useCart } from '../context/CartContext'
import { getOrdersForUser } from '../utils/orders'
import { formatCurrency, getDiscountedPrice } from '../utils/format'
import EmptyState from '../components/common/EmptyState'

const TABS = [
  { id: 'overview', label: 'Overview', icon: User },
  { id: 'orders', label: 'Orders', icon: Package },
  { id: 'wishlist', label: 'Wishlist', icon: Heart },
]

export default function Dashboard() {
  const { user, logout } = useAuth()
  const { items: wishlistItems, removeFromWishlist } = useWishlist()
  const { addItem } = useCart()
  const navigate = useNavigate()
  const [tab, setTab] = useState('overview')

  const orders = getOrdersForUser(user.id)

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-ink sm:text-3xl">My Dashboard</h1>
          <p className="text-sm text-ink-muted">Welcome back, {user.name}</p>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="flex items-center gap-2 rounded-full border border-primary-100 px-4 py-2 text-sm font-medium text-ink-soft hover:border-sale-400 hover:text-sale-400"
        >
          <LogOut size={16} /> Logout
        </button>
      </div>

      <div className="mb-6 flex gap-2 overflow-x-auto rounded-full bg-white p-1.5 shadow-card scrollbar-none sm:inline-flex">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              tab === id ? 'bg-primary-500 text-cream' : 'text-ink-soft hover:bg-primary-50'
            }`}
          >
            <Icon size={16} /> {label}
          </button>
        ))}
      </div>

      {tab === 'overview' && (
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl2 border border-primary-50 bg-white p-6 shadow-card">
            <h3 className="mb-4 text-lg font-semibold text-ink">Profile Information</h3>
            <dl className="space-y-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-ink-muted">Full Name</dt>
                <dd className="font-medium text-ink">{user.name}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-ink-muted">Email</dt>
                <dd className="font-medium text-ink">{user.email}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-ink-muted">Member Since</dt>
                <dd className="font-medium text-ink">
                  {new Date(user.createdAt).toLocaleDateString()}
                </dd>
              </div>
            </dl>
          </div>

          <div className="rounded-xl2 border border-primary-50 bg-white p-6 shadow-card">
            <h3 className="mb-4 text-lg font-semibold text-ink">Account Summary</h3>
            <dl className="space-y-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-ink-muted">Total Orders</dt>
                <dd className="font-medium text-ink">{orders.length}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-ink-muted">Saved Items</dt>
                <dd className="font-medium text-ink">{wishlistItems.length}</dd>
              </div>
            </dl>
          </div>
        </div>
      )}

      {tab === 'orders' && (
        <div className="space-y-4">
          {orders.length === 0 ? (
            <EmptyState
              icon={Package}
              title="No orders yet"
              description="Your past orders will show up here once you check out."
              action={
                <Link to="/products" className="text-sm font-semibold text-primary-500 hover:underline">
                  Start shopping
                </Link>
              }
            />
          ) : (
            orders.map((order) => (
              <div key={order.id} className="rounded-xl2 border border-primary-50 bg-white p-5 shadow-card">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-sm font-semibold text-ink">Order #{order.id.slice(0, 8)}</p>
                    <p className="text-xs text-ink-muted">
                      {new Date(order.createdAt).toLocaleDateString()} · {order.items.length} item(s)
                    </p>
                  </div>
                  <span className="rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold text-primary-500">
                    {order.status}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-semibold text-ink">
                  <span>Total</span>
                  <span>{formatCurrency(order.total)}</span>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {tab === 'wishlist' && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {wishlistItems.length === 0 ? (
            <div className="sm:col-span-2 lg:col-span-3">
              <EmptyState
                icon={Heart}
                title="Your wishlist is empty"
                description="Save products you love to find them here later."
                action={
                  <Link to="/products" className="text-sm font-semibold text-primary-500 hover:underline">
                    Explore products
                  </Link>
                }
              />
            </div>
          ) : (
            wishlistItems.map((item) => (
              <div key={item.id} className="flex items-center gap-4 rounded-xl2 border border-primary-50 bg-white p-4 shadow-card">
                <Link to={`/products/${item.id}`} className="h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-primary-50/40 p-2">
                  <img src={item.thumbnail} alt={item.title} className="h-full w-full object-contain" />
                </Link>
                <div className="min-w-0 flex-1">
                  <Link to={`/products/${item.id}`} className="line-clamp-2 text-sm font-medium text-ink hover:text-primary-500">
                    {item.title}
                  </Link>
                  <p className="mt-1 text-sm font-semibold text-sale-400">
                    {formatCurrency(getDiscountedPrice(item.price, item.discountPercentage))}
                  </p>
                  <div className="mt-2 flex gap-3">
                    <button
                      type="button"
                      onClick={() => addItem(item, 1)}
                      className="text-xs font-semibold text-primary-500 hover:underline"
                    >
                      Add to cart
                    </button>
                    <button
                      type="button"
                      onClick={() => removeFromWishlist(item.id)}
                      className="text-xs font-semibold text-ink-muted hover:text-sale-400"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  )
}
