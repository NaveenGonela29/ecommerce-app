# ShopEase — E-commerce Web App

A fully functional front-end e-commerce web application built with plain **HTML, CSS, and JavaScript** — no frameworks, no build step required.

## How to Run

1. Unzip the folder.
2. Open `index.html` directly in any modern browser (double-click it), **or** serve it locally for the best experience:
   ```bash
   cd ecommerce-app
   python3 -m http.server 8000
   ```
   Then visit `http://localhost:8000`.

No installation, npm, or server-side code needed.

## Features

- **Product Catalog** — 20 sample products across Electronics, Fashion, Home, and Sports categories.
- **Home Page** — Hero banner + featured products (top-rated).
- **Shop Page** — Filter by category, price range, and minimum rating; sort by price, rating, or name.
- **Search** — Live search bar in the header, filters products by name.
- **Product Quick View** — Click any product to open a modal with full details and quantity selector.
- **Shopping Cart** — Add/remove items, adjust quantities, see live subtotal/shipping/tax/total. Persisted in `localStorage`.
- **Wishlist** — Heart icon to save favorites (persisted in `localStorage`, count shown in header).
- **Checkout Flow** — Shipping + payment form (demo only, no real payment processing) with input formatting (card number, expiry).
- **Order Confirmation** — Generates a mock order number after checkout, clears the cart.
- **Fully Responsive** — Works on desktop, tablet, and mobile.

## File Structure

```
ecommerce-app/
├── index.html          # Main app shell (all views)
├── css/
│   └── style.css       # All styling
├── js/
│   ├── products.js     # Product catalog data
│   └── app.js          # App logic (cart, filters, checkout, etc.)
└── README.md
```

## Customizing

- **Add/edit products**: Edit the `PRODUCTS` array in `js/products.js`. Each product needs `id`, `name`, `category`, `price`, `rating`, `reviews`, `image`, `description`. Optional: `oldPrice`, `badge` ("New" or "Sale").
- **Change colors/branding**: Edit CSS variables at the top of `css/style.css` (`:root { --primary: ...; }`).
- **Product images**: Currently uses placeholder images (placehold.co). Swap the `image` URLs in `products.js` for your own hosted images or local files (e.g. `images/product1.jpg`).
- **Shipping/tax rules**: Adjust the `cartTotals()` function in `js/app.js`.

## Notes

This is a front-end-only demo — there is no backend, database, or real payment gateway. Cart and wishlist data is stored in the browser's `localStorage`, so it persists between visits on the same browser but is not shared across devices. To make it production-ready, you'd want to connect it to a backend (e.g. Node/Express, Django, or a service like Stripe for payments and Firebase/Supabase for data).
