import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const WishlistContext = createContext(null)

const WISHLIST_KEY = 'astraverse_wishlist'

function readWishlist() {
  try {
    const raw = localStorage.getItem(WISHLIST_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function WishlistProvider({ children }) {
  const [items, setItems] = useState(readWishlist)

  useEffect(() => {
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(items))
  }, [items])

  const isWishlisted = (id) => items.some((item) => item.id === id)

  const toggleWishlist = (product) => {
    setItems((prev) =>
      prev.some((item) => item.id === product.id)
        ? prev.filter((item) => item.id !== product.id)
        : [
            ...prev,
            {
              id: product.id,
              title: product.title,
              thumbnail: product.thumbnail,
              price: product.price,
              discountPercentage: product.discountPercentage || 0,
            },
          ],
    )
  }

  const removeFromWishlist = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id))
  }

  const value = useMemo(
    () => ({ items, isWishlisted, toggleWishlist, removeFromWishlist }),
    [items],
  )

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  )
}

export function useWishlist() {
  const ctx = useContext(WishlistContext)
  if (!ctx) throw new Error('useWishlist must be used within a WishlistProvider')
  return ctx
}
