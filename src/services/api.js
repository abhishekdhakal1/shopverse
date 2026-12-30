import axios from 'axios'

// Base "products" endpoint. Falls back to the public DummyJSON products API
// when VITE_API_URL isn't defined in the environment.
const PRODUCTS_URL = (
  import.meta.env.VITE_API_URL || 'https://dummyjson.com/products'
).replace(/\/+$/, '')

const client = axios.create({
  baseURL: PRODUCTS_URL,
  timeout: 10000,
})

/**
 * Fetch a paginated list of all products.
 * @param {{ limit?: number, skip?: number, sortBy?: string, order?: 'asc'|'desc' }} params
 */
export async function getProducts(params = {}) {
  const { limit = 20, skip = 0, sortBy, order } = params
  const { data } = await client.get('/', {
    params: { limit, skip, ...(sortBy ? { sortBy, order: order || 'asc' } : {}) },
  })
  return data
}

/** Fetch a single product by id. */
export async function getProductById(id) {
  const { data } = await client.get(`/${id}`)
  return data
}

/** Fetch the list of available product categories ({ slug, name, url }[]). */
export async function getCategories() {
  const { data } = await client.get('/categories')
  return data
}

/** Fetch products belonging to a given category slug. */
export async function getProductsByCategory(category, params = {}) {
  const { limit = 20, skip = 0 } = params
  const { data } = await client.get(`/category/${category}`, {
    params: { limit, skip },
  })
  return data
}

/** Search products by a free-text query. */
export async function searchProducts(query, params = {}) {
  const { limit = 20, skip = 0 } = params
  const { data } = await client.get('/search', {
    params: { q: query, limit, skip },
  })
  return data
}

export default {
  getProducts,
  getProductById,
  getCategories,
  getProductsByCategory,
  searchProducts,
}
