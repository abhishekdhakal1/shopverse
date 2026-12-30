/** Format a number as USD currency, e.g. 1234.5 -> "$1,234.50". */
export function formatCurrency(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(value)
}

/** Compute the discounted unit price for a product, rounded to cents. */
export function getDiscountedPrice(price, discountPercentage = 0) {
  return Math.round(price * (1 - discountPercentage / 100) * 100) / 100
}

/** Convert a category slug like "mens-shirts" into "Mens Shirts". */
export function formatCategoryLabel(slug = '') {
  return slug
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}
