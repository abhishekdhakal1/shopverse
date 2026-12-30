import { Link } from 'react-router-dom'
import { AtSign, Globe2, Share2 } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

export default function Footer() {
  const { isAuthenticated, logout } = useAuth()

  return (
    <footer className="mt-16 bg-primary-600 text-cream/90">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div className="col-span-2 space-y-3 lg:col-span-1">
          <Link to="/" className="flex items-center gap-2 text-cream">
            <img
              src="https://cdn.dribbble.com/userupload/15035996/file/original-e96458c9b27d9d2b0ca5486faaa1e06a.jpg"
              alt="AstraVerse logo"
              className="h-8 w-8 rounded-lg object-cover"
            />
            <span className="text-lg font-bold">AstraVerse</span>
          </Link>
          <p className="max-w-xs text-sm text-cream/70">
            Your one-stop shop for quality products across every category. Smart shopping for
            modern living.
          </p>
          <div className="flex gap-3 pt-1">
            <AtSign size={18} className="text-cream/70 hover:text-cream" />
            <Share2 size={18} className="text-cream/70 hover:text-cream" />
            <Globe2 size={18} className="text-cream/70 hover:text-cream" />
          </div>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold text-cream">Shop</h4>
          <ul className="space-y-2 text-sm text-cream/70">
            <li><Link to="/products" className="hover:text-cream">All Products</Link></li>
            <li><Link to="/products?sort=price-asc" className="hover:text-cream">Best Prices</Link></li>
            <li><Link to="/cart" className="hover:text-cream">Cart</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold text-cream">Account</h4>
          <ul className="space-y-2 text-sm text-cream/70">
            <li><Link to="/dashboard" className="hover:text-cream">Dashboard</Link></li>
            {isAuthenticated ? (
              <li>
                <button type="button" onClick={logout} className="hover:text-cream">
                  Logout
                </button>
              </li>
            ) : (
              <>
                <li><Link to="/login" className="hover:text-cream">Login</Link></li>
                <li><Link to="/signup" className="hover:text-cream">Create Account</Link></li>
              </>
            )}
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold text-cream">Support</h4>
          <ul className="space-y-2 text-sm text-cream/70">
            <li>Free shipping over $49</li>
            <li>30-day easy returns</li>
            <li>Secure payments</li>
            <li>24/7 customer support</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/10 px-4 py-4 text-center text-xs text-cream/60 lg:px-8">
        © {new Date().getFullYear()} AstraVerse. All rights reserved. · Built by{' '}
        <a
          href="https://github.com/shirjalbaral"
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-cream/80 hover:text-cream hover:underline"
        >
          Shirjan Baral
        </a>
      </div>
    </footer>
  )
}
