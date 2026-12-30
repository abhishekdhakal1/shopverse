import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { getProducts } from '../services/api'
import useCategories from '../hooks/useCategories'
import Hero from '../components/home/Hero'
import CategoryQuickLinks from '../components/home/CategoryQuickLinks'
import PromoTiles from '../components/home/PromoTiles'
import Newsletter from '../components/home/Newsletter'
import FeatureStrip from '../components/home/FeatureStrip'
import ProductCard from '../components/products/ProductCard'
import ProductGrid from '../components/products/ProductGrid'
import Loader from '../components/common/Loader'

export default function Home() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const { categories } = useCategories()

  useEffect(() => {
    let active = true
    getProducts({ limit: 10 })
      .then((data) => {
        if (active) setProducts(data.products || [])
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [])

  return (
    <div>
      <Hero heroImage={products[0]?.thumbnail} />
      <CategoryQuickLinks categories={categories} />

      <section className="mx-auto max-w-7xl px-4 py-6 lg:px-8">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-ink">Top Picks For You</h2>
          <Link to="/products" className="flex items-center gap-1 text-sm font-semibold text-primary-500 hover:underline">
            See All <ArrowRight size={14} />
          </Link>
        </div>

        {loading ? (
          <Loader label="Loading top picks..." fullHeight={false} />
        ) : (
          <ProductGrid>
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </ProductGrid>
        )}
      </section>

      <PromoTiles />
      <Newsletter />
      <FeatureStrip />
    </div>
  )
}
