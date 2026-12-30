import { useState } from 'react'
import { Mail } from 'lucide-react'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
    setEmail('')
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-6 lg:px-8">
      <div className="flex flex-col items-center gap-5 rounded-xl2 bg-primary-600 px-6 py-8 text-center sm:flex-row sm:justify-between sm:text-left">
        <div className="flex items-center gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/10 text-cream">
            <Mail size={22} />
          </span>
          <div>
            <h3 className="text-lg font-bold text-cream">Stay in the Loop</h3>
            <p className="text-sm text-cream/70">
              Get exclusive deals, new arrivals, and style inspiration straight to your inbox.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="flex w-full max-w-sm gap-2 sm:w-auto">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email address"
            className="w-full rounded-full border-0 px-4 py-2.5 text-sm text-ink outline-none"
          />
          <button
            type="submit"
            className="shrink-0 rounded-full bg-accent-400 px-5 py-2.5 text-sm font-semibold text-primary-700 transition-colors hover:bg-accent-300"
          >
            Subscribe
          </button>
        </form>
        {subscribed && (
          <p className="text-xs text-cream/80">Thanks for subscribing! 🎉</p>
        )}
      </div>
    </section>
  )
}
