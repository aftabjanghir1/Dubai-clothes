# Dubai Cloth & Shoes – Online Storefront

Next.js (App Router) + TypeScript + Tailwind CSS storefront for **Dubai Cloth & Shoes**, Mumtazabad Market Road, Multan.
Customers browse products, fill a cart, and send orders to the shop on WhatsApp (including a Cash on Delivery form).

## Requirements
- Node.js 18.18 or newer (20 or 22 recommended)
- npm (comes with Node.js)

## Install and run
```bash
cd dubai-cloth-shoes
npm install
npm run dev        # http://localhost:3000
```

Production build:
```bash
npm run build
npm run start
```

Type check: `npm run typecheck`

`.env.example` has one optional variable, `NEXT_PUBLIC_SITE_URL`. Copy it to `.env.local` and set your real domain before deploying so SEO / Open Graph links are correct.

## How ordering works
- **Order via WhatsApp** (product view or cart) opens `wa.me/923006335494` with a message built from the real cart: products, sizes/fabric, colors, quantities, prices and total.
- **Cash on Delivery checkout** validates name, phone, address and city, then opens WhatsApp with the order and customer details.
- There is **no backend**. Nothing is saved on a server, and the site never claims an order is placed. The order is confirmed only when the shop replies on WhatsApp.
- The cart is saved in the browser (`localStorage`) and survives refreshes.

## Editing the shop's content
| What | Where |
|---|---|
| Products, prices, sizes, colors, stock | `src/data/products.ts` |
| Product photos | Put images in `public/products/` and update each product's `images` array |
| Phone, WhatsApp, address, rating, map links | `src/lib/store-info.ts` |
| Categories, filters, sort options | `src/lib/catalog.ts` |
| WhatsApp message format | `src/lib/whatsapp.ts` |
| Colors / fonts | `tailwind.config.ts` |

**Important:** all products, prices and stock flags are **demonstration data**, and the product pictures are generated placeholder illustrations. Replace them with the shop's real products and photos (square, about 800x800 px, JPG/WebP/PNG) before launch.

## Project structure
```
app/            Layout, home page, global styles, icon, Open Graph image
components/     UI sections, product card, quick view, cart drawer, checkout
src/data/       Product data
src/lib/        Cart store, catalog filters, formatting, WhatsApp helpers, store info
src/types/      TypeScript types
public/         Static assets (placeholder product images)
```

## Deploying
Works on Vercel, Netlify or any Node host: `npm run build` then `npm run start`.
