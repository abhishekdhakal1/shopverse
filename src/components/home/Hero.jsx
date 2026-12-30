import { Link } from 'react-router-dom'
import { ArrowRight, Award, ShieldCheck, Tag, Users } from 'lucide-react'

export default function Hero({ heroImage }) {
  return (
    <section className="relative overflow-hidden bg-primary-50/60">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:py-20 lg:grid-cols-2 lg:items-center lg:px-8">
        <div className="space-y-6 text-center lg:text-left">
          <h1 className="text-4xl font-extrabold leading-tight text-primary-600 sm:text-5xl">
            Elevate Your Everyday
          </h1>
          <p className="mx-auto max-w-md text-base text-ink-soft lg:mx-0">
            Discover quality products across every category — made for the way you live.
          </p>
          <div className="flex justify-center lg:justify-start">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 rounded-full bg-primary-500 px-7 py-3 text-sm font-semibold text-cream shadow-card transition-colors hover:bg-primary-600"
            >
              Shop Now <ArrowRight size={16} />
            </Link>
          </div>

          <div className="flex flex-wrap justify-center gap-6 pt-4 text-xs font-medium text-ink-soft lg:justify-start">
            <span className="flex items-center gap-1.5">
              <Award size={16} className="text-primary-400" /> Premium Quality
            </span>
            <span className="flex items-center gap-1.5">
              <Tag size={16} className="text-primary-400" /> Great Prices
            </span>
            <span className="flex items-center gap-1.5">
              <Users size={16} className="text-primary-400" /> Trusted by 10K+ Customers
            </span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck size={16} className="text-primary-400" /> Secure Checkout
            </span>
          </div>
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-md overflow-hidden rounded-xl2 border border-primary-100 bg-white shadow-card-hover">
          <span className="absolute left-4 top-4 z-10 rounded-full bg-sale-400 px-3 py-1.5 text-xs font-bold text-white">
            Up to 40% Off
          </span>
          {heroImage ? (
            <img src={heroImage} alt="Featured product" className="h-full w-full object-contain p-10" />
          ) : (
            <div className="h-full w-full animate-pulse bg-primary-50" />
          )}
        </div>
      </div>
    </section>
  )
}
