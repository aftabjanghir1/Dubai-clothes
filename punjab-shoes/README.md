# Punjab Shoes: Next.js footwear store

Mobile-first e-commerce site for Punjab Shoes, Haram Gate, Inner City, Multan.
Next.js 14 (App Router), TypeScript, Tailwind, MongoDB/Mongoose, Cloudinary, Zustand, React Hook Form, Zod.

## Setup
1. `npm install`
2. Copy `.env.example` to `.env.local` and fill in MongoDB Atlas, JWT_SECRET, Cloudinary and ADMIN_EMAIL / ADMIN_PASSWORD (10+ chars).
3. `npm run seed:admin` creates (or resets) the admin login.
4. `npm run dev`, then open http://localhost:3000 and sign in at /admin/login.
5. In the admin: add categories, then products (with photos, sizes and stock), then open Settings to set the delivery fee, social links, Google Business link and policies.

## What is included
- Storefront: home, shop (search, category, price, size, colour, sort, tags), product page, quick view, collections, cart, COD checkout, order tracking, about, contact and map, wholesale inquiry form, policies.
- WhatsApp: floating button, per-product inquiry (name, size, colour, price, link), cart-to-WhatsApp, order confirmation message.
- Orders are saved in MongoDB first. The success screen and tracking ID appear only after a successful save. Stock is reserved atomically and rolled back on failure. Prices are always re-read from the database on the server.
- Admin (/admin): overview, products, categories, orders (status), customers, reviews, coupons, inquiries, settings. JWT cookie auth with middleware protection.
- SEO: dynamic metadata, Product and ShoeStore JSON-LD, sitemap.xml, robots.txt, Open Graph. GA and Meta Pixel load when the env IDs are set.

## Notes
- No products, reviews, prices or discounts are hard-coded. Everything shown comes from the admin. Only the business facts you supplied are defaults (name, phone, address, 4.9/5 from 9 Google reviews), and all are editable in Settings.
- The map uses a text search embed, with no invented coordinates.
- Hero photo: upload an image and paste its Cloudinary URL into Settings > Hero image URL.
- This code was written without running `npm install` in this environment, so run `npm run build` once and fix any type errors before deploying (Vercel works well).
