# AstraVerse

A clean, minimalist e-commerce website built with React, Vite, and Tailwind CSS. Product data is fetched dynamically from an API, with authentication, cart, and a user dashboard handled client-side.

## Tech Stack

- React 19 + Vite
- Tailwind CSS
- React Router DOM
- Lucide React (icons)
- Axios

## Features

- **Authentication** — Login & Signup pages with form validation
- **Routing** — Home, Product Listing, Product Detail, Cart, Checkout, Login, Signup, User Dashboard
- **Dashboard** — Profile overview, order history, saved items/wishlist, logout
- **Cart** — Add/remove items, update quantity, subtotal/tax/total calculation, persisted in `localStorage`
- **Search & Filter** — Live search bar, category filters, price sorting

## Getting Started

```bash
npm install
npm run dev
```

Create a `.env` file in the project root to configure the product API:

```bash
VITE_API_URL=https://dummyjson.com/products
```

## Scripts

- `npm run dev` — start the development server
- `npm run build` — build for production
- `npm run preview` — preview the production build
- `npm run lint` — run Oxlint

## Author

Built by [Shirjal Baral](https://github.com/shirjalbaral)
