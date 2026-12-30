import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import {
  Heart,
  LayoutDashboard,
  LogOut,
  Menu,
  Search,
  ShoppingCart,
  User,
  X,
} from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useCart } from '../../context/CartContext'
import { useWishlist } from '../../context/WishlistContext'
import useCategories from '../../hooks/useCategories'
import { formatCategoryLabel } from '../../utils/format'

const navLinkClasses = ({ isActive }) =>
  `text-sm font-medium transition-colors hover:text-primary-400 ${
    isActive ? 'text-primary-500' : 'text-ink-soft'
  }`

export default function Navbar() {
  const [query, setQuery] = useState('')
  const [mobileOpen, setMobileOpen] = useState(false)
  const navigate = useNavigate()
  const { user, isAuthenticated, logout } = useAuth()
  const { itemCount } = useCart()
  const { items: wishlistItems } = useWishlist()
  const { categories } = useCategories()

  const handleSearch = (e) => {
    e.preventDefault()
    const trimmed = query.trim()
    navigate(trimmed ? `/products?search=${encodeURIComponent(trimmed)}` : '/products')
    setMobileOpen(false)
  }

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <header className="sticky top-0 z-40 bg-cream/95 backdrop-blur">
      {/* Announcement strip */}
      <div className="hidden bg-primary-600 px-4 py-2 text-center text-xs font-medium text-cream/90 sm:block">
        Free shipping on orders over $49 &nbsp;•&nbsp; 30-day easy returns &nbsp;•&nbsp; Secure payments
      </div>

      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-4 py-4 sm:gap-4 lg:px-8">
        <Link to="/" className="flex items-center gap-2 text-primary-600">
          <img
            src="https://cdn.dribbble.com/userupload/15035996/file/original-e96458c9b27d9d2b0ca5486faaa1e06a.jpg"
            alt="AstraVerse logo"
            className="h-9 w-9 rounded-lg object-cover"
          />
          <span className="text-xl font-bold tracking-tight">AstraVerse</span>
        </Link>

        <form
          onSubmit={handleSearch}
          className="order-last flex w-full items-center gap-2 rounded-full border border-primary-100 bg-white px-4 py-2 shadow-sm sm:order-none sm:w-auto sm:flex-1"
        >
          <Search size={18} className="shrink-0 text-ink-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products, brands and more..."
            className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-ink-muted"
          />
        </form>

        <div className="ml-auto flex items-center gap-4 sm:ml-0">
          <Link
            to={isAuthenticated ? '/dashboard' : '/login'}
            className="hidden flex-col items-center text-ink-soft hover:text-primary-500 sm:flex"
          >
            <User size={22} />
            <span className="text-xs">{isAuthenticated ? user.name.split(' ')[0] : 'Account'}</span>
          </Link>

          <Link to="/dashboard" className="relative hidden flex-col items-center text-ink-soft hover:text-primary-500 sm:flex">
            <Heart size={22} />
            {wishlistItems.length > 0 && (
              <span className="absolute -right-2 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-sale-400 text-[10px] font-semibold text-white">
                {wishlistItems.length}
              </span>
            )}
            <span className="text-xs">Wishlist</span>
          </Link>

          <Link to="/cart" className="relative flex flex-col items-center text-ink-soft hover:text-primary-500">
            <ShoppingCart size={22} />
            {itemCount > 0 && (
              <span className="absolute -right-2 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-sale-400 text-[10px] font-semibold text-white">
                {itemCount}
              </span>
            )}
            <span className="text-xs">Cart</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="text-ink-soft sm:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Category / page links */}
      <nav className="hidden border-t border-primary-50 bg-white sm:block">
        <div className="mx-auto flex max-w-7xl items-center gap-6 overflow-x-auto px-4 py-2.5 scrollbar-none lg:px-8">
          <NavLink to="/" end className={navLinkClasses}>
            Home
          </NavLink>
          <NavLink to="/products" className={navLinkClasses}>
            Shop
          </NavLink>
          {categories.slice(0, 6).map((cat) => (
            <NavLink
              key={cat.slug}
              to={`/products?category=${cat.slug}`}
              className="whitespace-nowrap text-sm font-medium text-ink-soft transition-colors hover:text-primary-400"
            >
              {cat.name || formatCategoryLabel(cat.slug)}
            </NavLink>
          ))}
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="space-y-4 border-t border-primary-50 bg-white px-4 py-4 sm:hidden">
          <form onSubmit={handleSearch} className="hidden" />
          <Link to="/" onClick={() => setMobileOpen(false)} className="block text-sm font-medium text-ink-soft">
            Home
          </Link>
          <Link to="/products" onClick={() => setMobileOpen(false)} className="block text-sm font-medium text-ink-soft">
            Shop
          </Link>
          <Link to="/cart" onClick={() => setMobileOpen(false)} className="block text-sm font-medium text-ink-soft">
            Cart ({itemCount})
          </Link>
          {isAuthenticated ? (
            <>
              <Link
                to="/dashboard"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 text-sm font-medium text-ink-soft"
              >
                <LayoutDashboard size={16} /> Dashboard
              </Link>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false)
                  handleLogout()
                }}
                className="flex items-center gap-2 text-sm font-medium text-sale-400"
              >
                <LogOut size={16} /> Logout
              </button>
            </>
          ) : (
            <Link to="/login" onClick={() => setMobileOpen(false)} className="block text-sm font-medium text-ink-soft">
              Login / Signup
            </Link>
          )}
        </div>
      )}
    </header>
  )
}
