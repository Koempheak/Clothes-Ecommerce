# Bluethread | Clothes E-commerce

A clean, modern clothing storefront built with **React + Vite + Tailwind CSS**, using the public
[Fake Store API](https://fakestoreapi.com) for product data. Four languages (English, Khmer,
Spanish, Arabic with full RTL) and blue brand styling with Lucide icons (no emoji).

## Features

- **Home page** - hero, benefits, collections, featured products, promo banner, testimonials, newsletter
- **Products page** - live search, collection filter, sorting, result count, empty state, URL-synced filters
- **Product detail page** - gallery, rating, price, size selector, quantity stepper, add to cart, related products
- **About page** - story, values, brand statistics, call to action
- **Contact page** - validated contact form, contact details, FAQ accordion
- **Shopping cart** - slide-over drawer, quantity controls, subtotal, persisted in `localStorage`
- **Multi-language** - English, Khmer (Battambang font), Spanish, Arabic (RTL) with instant switching
- **Responsive** - mobile navigation, adaptive grids, accessible focus states and labels
- **Loading & error states** - skeleton loaders plus retry actions for every API call

## Tech stack

| Layer      | Choice                                        |
| ---------- | --------------------------------------------- |
| UI         | React 18, React Router 6, Lucide React icons  |
| Styling    | Tailwind CSS 3 (custom `brand` blue palette)  |
| Build tool | Vite 6                                        |
| Data       | Fake Store API (`/products`, `/products/:id`) |
| i18n       | Lightweight custom provider + dictionaries    |

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build into dist/
npm run preview  # preview the production build
```

## Project structure

```
src/
  api/fakestore.js        # API client, clothing filter, category slugs
  components/             # Navbar, Footer, CartDrawer, ProductCard, Rating, ...
  context/CartContext.jsx # cart state + localStorage persistence
  hooks/useAsyncData.js   # fetch hook with abort + retry
  i18n/                   # LanguageProvider + en, km, es, ar dictionaries
  pages/                  # Home, Products, ProductDetail, About, Contact, NotFound
```

## API

| Endpoint                              | Usage                     |
| ------------------------------------- | ------------------------- |
| `GET /products`                       | All clothing products     |
| `GET /products/:id`                   | Product detail            |
| `GET /products/category/:category`    | Related products          |

Only the `men's clothing` and `women's clothing` categories are used, so the catalogue stays a
clothing store. The API base URL can be overridden with `VITE_API_BASE_URL`.

## Notes

This is a demo storefront: the cart and checkout are for demonstration only and no real payments
are processed.
