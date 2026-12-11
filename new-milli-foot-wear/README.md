# New Milli Foot Wear

A responsive Next.js App Router storefront for New Milli Foot Wear, Multan. The catalog is demonstration data and is intentionally maintained locally in `src/data/products.ts`.

## Requirements
- Node.js 20.9 or newer
- npm 10+

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Production build
```bash
npm run build
npm run start
```

## Project structure
```text
app/                 App Router page, layout and global styles
components/          Header, storefront sections, product UI, cart and checkout
src/data/products.ts Editable demonstration product catalog
src/types/index.ts   Shared TypeScript types
src/lib/utils.ts     Currency and WhatsApp helpers
```

## Catalog maintenance
Edit `src/data/products.ts` to change product names, descriptions, PKR prices, images, sizes, colors, stock labels, and featured/new-arrival flags. Prices and stock are sample values, not live inventory.

## Orders
Cart and COD order requests are assembled in the browser and opened in WhatsApp for `923137346568`. This project does not store orders in a database and WhatsApp messages are not proof of order acceptance. Confirm availability and delivery details with the shop.

## Images
Demo products use Unsplash image URLs. Replace these URLs with the shop's own product photography when available. Internet access is required to load remote demo images.

## Business details
New Milli Foot Wear · 6FGF+CXG, Rosy Street, C Block, Multan, Pakistan  
Phone / WhatsApp: 0313 7346568  
Supplied Google rating: 4.0/5 from 7 reviews.
