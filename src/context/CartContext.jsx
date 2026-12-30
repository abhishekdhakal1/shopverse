import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const CartContext = createContext(null)

const CART_KEY = 'astraverse_cart'
const TAX_RATE = 0.08 // 8% flat tax, applied to subtotal

function readCart() {
  try {
    const raw = localStorage.getItem(CART_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

/** Resolve a product's effective (discounted) unit price, rounded to cents. */
function unitPrice(product) {
  const discount = product.discountPercentage || 0
  return Math.round(product.price * (1 - discount / 100) * 100) / 100
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(readCart)

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(items))
  }, [items])

  const addItem = (product, quantity = 1) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.id === product.id)
      const maxStock = product.stock ?? Infinity

      if (existing) {
        const nextQty = Math.min(existing.quantity + quantity, maxStock)
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: nextQty } : item,
        )
      }

      return [
        ...prev,
        {
          id: product.id,
          title: product.title,
          thumbnail: product.thumbnail,
          price: product.price,
          discountPercentage: product.discountPercentage || 0,
          stock: product.stock,
          quantity: Math.min(quantity, maxStock),
        },
      ]
    })
  }

  const removeItem = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id))
  }

  const updateQuantity = (id, quantity) => {
    setItems((prev) => {
      if (quantity <= 0) return prev.filter((item) => item.id !== id)
      return prev.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.min(quantity, item.stock ?? Infinity) }
          : item,
      )
    })
  }

  const clearCart = () => setItems([])

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + unitPrice(item) * item.quantity, 0),
    [items],
  )
  const tax = useMemo(() => subtotal * TAX_RATE, [subtotal])
  const total = useMemo(() => subtotal + tax, [subtotal, tax])
  const itemCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items],
  )

  const value = useMemo(
    () => ({
      items,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      subtotal,
      tax,
      total,
      itemCount,
      taxRate: TAX_RATE,
    }),
    [items, subtotal, tax, total, itemCount],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within a CartProvider')
  return ctx
}
