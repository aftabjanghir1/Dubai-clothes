# Mutalib's Leather Factory — E-commerce Starter

A Next.js App Router + TypeScript storefront foundation for Mutalib's Leather Factory.

## Included
- Responsive luxury leather storefront and product catalog
- Product detail pages and persistent cart (Zustand/localStorage)
- Custom jacket inquiry and wholesale inquiry forms
- MongoDB/Mongoose models and API routes for inquiries and orders
- WhatsApp order handoff
- Admin login foundation and protected admin area
- Unsplash demo imagery configured through `src/lib/site.ts`
- `.env.example`

## Run locally
1. Install Node.js 20.9+.
2. Copy `.env.example` to `.env.local` and fill in MongoDB credentials and a strong `JWT_SECRET`.
3. Install packages: `npm install`
4. Start: `npm run dev`
5. Open http://localhost:3000

## Seed an admin
Set `ADMIN_EMAIL` and `ADMIN_PASSWORD` in `.env.local`. The first successful login creates the admin account if it does not already exist. Change these credentials before deployment.

## Important production checklist
- Replace all demo Unsplash imagery with original product/factory photography.
- Verify address, phone, business hours, stock, pricing, delivery and return policy with the owner.
- Configure Cloudinary credentials before enabling real image uploads.
- Add rate limiting, bot protection, transactional email/SMS, audit logs and monitoring before public launch.
- Configure HTTPS, secure deployment secrets, MongoDB network access and database backups.
- Have the business review all legal, privacy, shipping and refund wording.
- Payment is COD only in this starter; no card/payment gateway is falsely represented as integrated.

## Image policy
Demo images are remote Unsplash image URLs, not locally bundled assets. They are replaceable in `src/lib/site.ts`. Confirm image licensing/terms for the intended commercial use and replace with owned/licensed product photos for production.

## Architecture
- `src/app`: pages and API routes
- `src/components`: reusable UI
- `src/models`: Mongoose schemas
- `src/lib`: database, auth, site config and WhatsApp utilities
- `src/store`: client cart state

This is a working starter codebase, not a claim that production operations (shipping integrations, payments, email/SMS, analytics, or Cloudinary upload UI) are already configured.
