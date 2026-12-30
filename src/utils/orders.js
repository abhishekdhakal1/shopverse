const ORDERS_KEY = 'astraverse_orders'

function readOrders() {
  try {
    const raw = localStorage.getItem(ORDERS_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function writeOrders(orders) {
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders))
}

/** Return all orders placed by a given user, most recent first. */
export function getOrdersForUser(userId) {
  return readOrders()
    .filter((order) => order.userId === userId)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
}

/** Persist a new order for a user and return the created record. */
export function createOrder({ userId, items, subtotal, tax, total, shipping }) {
  const order = {
    id: crypto.randomUUID(),
    userId,
    items,
    subtotal,
    tax,
    total,
    shipping,
    status: 'Processing',
    createdAt: new Date().toISOString(),
  }
  writeOrders([...readOrders(), order])
  return order
}
