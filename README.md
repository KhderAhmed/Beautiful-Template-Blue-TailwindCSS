# Khotwa | Footwear Store

An Arabic, RTL static storefront for footwear. It is built with HTML, CSS, and JavaScript, with a responsive glass-inspired design and no backend or external library dependencies.

## Run locally

Python 3 is required:

```bash
python3 -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000). The root page redirects to the storefront.

> You can open the HTML files directly, but a local server is recommended for navigation and local assets.

## Features

- Men's, women's, athletic, and casual footwear categories.
- Filter products by category or color, and search by name.
- Favorites and a shopping cart saved in the current browser.
- Responsive mobile layout with green and indigo colors and glass effects.
- Local SVG shoe illustrations that work offline.

## Project structure

- `index.html` — site entry point.
- `Templetebisc/home.html` — home page and categories.
- `Templetebisc/products.html` — product listing, search, and filters.
- `Templetebisc/cart.html` — shopping cart.
- `assets/store.css` — styling and responsive layout.
- `assets/store.js` — product data, filters, cart, and favorites.
- `assets/images/` — illustrative shoe SVGs.

## Customize products

Edit the `products` array in `assets/store.js` to update product names, prices, categories, and colors. Add product images to `assets/images/` and update each product's `image` path.

## Current limitations

This is a static frontend demo. The cart and favorites are stored only in the current browser, and checkout is a demo interaction. There is no database, user account system, or real payment processing. Product graphics are illustrations and can be replaced with actual product photos.
