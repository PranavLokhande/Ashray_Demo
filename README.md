# Ashray Electronics — React + Vite

Premium multibrand electronics store UI, built with React 18, Vite 5, Tailwind CSS v4, and React Router v6.

## Quick Start

```bash
# 1. Install (use npm, pnpm, bun, or yarn)
npm install

# 2. Start dev server
npm run dev

# 3. Build for production
npm run build
npm run preview
```

Open http://localhost:5173

## Stack
- **React 18** + **Vite 5**
- **Tailwind CSS v4** (configured via `@tailwindcss/vite` and `src/styles.css`)
- **React Router v6** for client-side routing
- **lucide-react** icons
- **GSAP** / cinematic video hero (Apple-style)

## Structure
```
src/
├── assets/         # images + hero MP4 videos
├── components/     # Header, Footer, Hero, ProductShowcase, ProductCard...
├── lib/            # store (cart/wishlist context), products, utils
├── pages/          # route-level pages (Home, Products, Cart, Wishlist, Store)
├── App.tsx         # routes
├── main.tsx        # entry
└── styles.css      # Tailwind + design tokens
```

## Pages
- `/` — Cinematic video hero, showcase, deals, categories, trending, brands, store
- `/products` — Filterable product grid
- `/products/:id` — Product detail with 360° viewer + EMI calculator
- `/cart` — Cart with coupon (`ASHRAY10`, `WELCOME`)
- `/wishlist` — Saved favorites
- `/store` — Flagship store info

## Design
Light theme · red brand accent · Plus Jakarta Sans (display) + Inter (body) · semantic design tokens in `src/styles.css`.
