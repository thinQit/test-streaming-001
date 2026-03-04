# DailyObjects

DailyObjects is a premium designer phone cases and accessories e-commerce storefront with a clean, minimal aesthetic, bold photography, and a modern catalog experience.

## Features
- Curated landing page with hero, featured products, and CTA
- Product catalog with search and filters
- Product detail view with gallery and stock status
- Cart management and checkout flow
- User accounts, order history, and admin dashboard

## Setup
1. Copy `.env.example` to `.env` and update variables.
2. Install dependencies: `./install.sh` (or `install.ps1`).
3. Run Prisma: `npx prisma migrate dev --name init`.
4. Start development server: `npm run dev`.

## API Endpoints
- `GET /api/health`
- `GET /api/products`
- `GET /api/products/:id`
- `POST /api/admin/products`
- `PUT /api/admin/products/:id`
- `DELETE /api/admin/products/:id`
- `GET /api/categories`
- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/cart`
- `GET /api/cart/:id`
- `PUT /api/cart/:id/items`
- `POST /api/checkout`
- `GET /api/orders/:id`
- `GET /api/users/:id/orders`
- `POST /api/images/upload`

## Scripts
- `npm run dev` — start dev server
- `npm run build` — generate Prisma client and build
- `npm run start` — start production server
- `npm run lint` — lint code
