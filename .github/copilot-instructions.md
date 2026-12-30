# Project Rules: Clean Light E-Commerce Website

## Design & UI Rules
- Theme: STRICTLY light, clean, minimalist UI. NO dark mode, NO neon colors, NO glowing shadows.
- Color Concept: Borrow ONLY the color palette (primary, secondary, background, accent, text) from the reference screenshot in `/screenshots`. Do NOT copy the screenshot's exact padding, margins, or cramped/oversized layout—use balanced, responsive Tailwind CSS spacing.
- Typography: Clean sans-serif (e.g., Inter), clear hierarchy, high contrast for readability.

## Tech Stack
- React + Vite + Tailwind CSS + React Router DOM + Lucide React (icons) + Axios (or Fetch API).
- All product data must be fetched dynamically from an API URL (e.g., `https://dummyjson.com/products` or your custom URL stored in `.env` as `VITE_API_URL`).

## Core Features Required
1. Authentication: Login & Signup pages (with form validation + mock/localStorage auth state or API auth).
2. Routing: Home, Product Listing, Product Detail, Cart, Checkout, Login, Signup, User Dashboard.
3. Dashboard: Profile overview, order history, saved items/wishlist, logout.
4. Cart Facility: Add/remove items, update quantity, subtotal/tax/total calculation, persistent via `localStorage`.
5. Search & Filter: Live search bar, category filters, price sorting.