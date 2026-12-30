import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { getProducts, getProductsByCategory, searchProducts } from '../services/api'
import useCategories from '../hooks/useCategories'
import ProductCard from '../components/products/ProductCard'
import ProductGrid from '../components/products/ProductGrid'
import ProductFilters from '../components/products/ProductFilters'
import Loader from '../components/common/Loader'
import EmptyState from '../components/common/EmptyState'

const PAGE_SIZE = 20

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams()
  const search = searchParams.get('search') || ''
  const category = searchParams.get('category') || ''
  const sort = searchParams.get('sort') || ''

  const [searchInput, setSearchInput] = useState(search)
  const { categories } = useCategories()

  // Keep the input in sync when the URL search param changes externally
  // (e.g. navbar search submission or a category link clearing it).
  useEffect(() => {
    setSearchInput(search)
  }, [search])

  const [products, setProducts] = useState([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Debounce live search input into the URL so the fetch effect below reacts to it.
  useEffect(() => {
    const timeout = setTimeout(() => {
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev)
        if (searchInput.trim()) next.set('search', searchInput.trim())
        else next.delete('search')
        return next
      })
    }, 400)
    return () => clearTimeout(timeout)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchInput])

  useEffect(() => {
    let active = true
    setLoading(true)
    setError(null)

    const request = search
      ? searchProducts(search, { limit: PAGE_SIZE })
      : category
        ? getProductsByCategory(category, { limit: PAGE_SIZE })
        : getProducts({ limit: PAGE_SIZE })

    request
      .then((data) => {
        if (!active) return
        setProducts(data.products || [])
        setTotal(data.total || 0)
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
  }, [search, category])

  const sortedProducts = useMemo(() => {
    const list = [...products]
    if (sort === 'price-asc') return list.sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') return list.sort((a, b) => b.price - a.price)
    if (sort === 'rating-desc') return list.sort((a, b) => b.rating - a.rating)
    return list
  }, [products, sort])

  const updateParam = (key, value) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev)
      if (value) next.set(key, value)
      else next.delete(key)
      return next
    })
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-ink sm:text-3xl">Shop All Products</h1>
        <p className="mt-1 text-sm text-ink-muted">
          {loading ? 'Loading products...' : `${total} products found`}
        </p>
      </div>

      <div className="mb-6">
        <ProductFilters
          search={searchInput}
          onSearchChange={setSearchInput}
          category={category}
          onCategoryChange={(value) => updateParam('category', value)}
          categories={categories}
          sort={sort}
          onSortChange={(value) => updateParam('sort', value)}
        />
      </div>

      {loading && <Loader label="Fetching products..." />}

      {!loading && error && (
        <EmptyState
          title="Something went wrong"
          description="We couldn't load products right now. Please try again shortly."
        />
      )}

      {!loading && !error && sortedProducts.length === 0 && (
        <EmptyState
          title="No products found"
          description="Try a different search term or clear your filters."
        />
      )}

      {!loading && !error && sortedProducts.length > 0 && (
        <ProductGrid>
          {sortedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </ProductGrid>
      )}
    </div>
  )
}
