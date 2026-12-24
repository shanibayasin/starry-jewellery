# starry Jewellery

## Overview

starry Jewellery is a jewellery e-commerce storefront and administration application built with Next.js. It provides product and collection browsing, customer accounts, cart and wishlist state, checkout and order tracking, customer reviews, promotional campaigns, and protected content-management tools.

**Live demo:** [https://starry-jewellery.vercel.app](https://starry-jewellery.vercel.app)

## Key Features

- Product, category, collection, shop, featured-product, sale, and bridal browsing
- Product details with purity and size options
- Persistent shopping cart and authenticated wishlist
- Customer registration, sign-in, profile, order history, and order tracking
- Checkout with coupon validation and Cash on Delivery, Card Payment, or Bank Transfer records
- Approved customer reviews and review submission
- Search-engine metadata, canonical URLs, `robots.txt`, and dynamic sitemap generation
- Protected administrator area for products, inventory, categories, collections, customers, orders, reviews, FAQs, media, banners, campaigns, menu settings, and homepage content
- MongoDB persistence and Cloudinary image uploads
- Seed and migration scripts for catalog, menu, bridal content, Shaadi Season content, and image data

## Tech Stack

| Technology | Version in `package.json` | Purpose |
|---|---|---|
| Next.js | `^16.5.0` | Application framework, App Router, APIs, and rendering |
| React | `^19.0.1` | UI components |
| React DOM | `^19.0.1` | React rendering |
| TypeScript | `^7.0.2` | Static typing |
| Tailwind CSS | `^4.3.3` | Utility-first styling |
| `@tailwindcss/postcss` | `^4.3.5` | Tailwind PostCSS integration |
| PostCSS | `^8.5.34` | CSS processing |
| Mongoose | `^9.13.1` | MongoDB models and connection |
| Cloudinary | `^2.11.0` | Media library and image uploads |
| `jose` | `^6.2.19` | JWT session tokens |
| `bcryptjs` | `^3.0.3` | Password hashing |
| React Hook Form | `^7.92.0` | Form state |
| Zod | `^4.6.7` | Schema validation |
| `@hookform/resolvers` | `^7.0.10` | React Hook Form and Zod integration |
| Lucide React | `^0.546.0` | Icons |
| `dotenv` | `^17.2.3` | Script environment loading |
| `tsx` | `^4.21.0` | TypeScript script execution |

## Prerequisites

- Node.js 20.9 or later with npm
- A MongoDB database
- Cloudinary credentials if image upload and media-library features are required

## Installation

1. Clone the repository and enter the project directory:

   ```bash
   git clone https://github.com/shanibayasin/starry-jewellery.git
   cd starry-jewellery
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a local environment file:

   ```bash
   cp .env.example .env.local
   ```

   Configure the required variables as described below. Do not commit `.env.local` or any secret values.

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

Configure these variables through `.env.local` for local development or through the hosting provider for deployment.

| Variable | Purpose |
|---|---|
| `MONGODB_URI` | MongoDB connection string. The application connects to the `starry_jewellery` database. |
| `NEXTAUTH_SECRET` | Secret used to sign and verify application session JWTs. The code requires at least 32 characters. |
| `CLOUDINARY_CLOUD_NAME` | Primary Cloudinary cloud name used for uploads and image validation. |
| `CLOUDINARY_ALLOWED_CLOUD_NAMES` | Optional comma-separated additional Cloudinary cloud names accepted by image validation. |
| `CLOUDINARY_API_KEY` | Cloudinary API key used for authenticated media operations. |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret used for authenticated media operations. |
| `NEXT_PUBLIC_SITE_URL` | Public canonical site origin used for metadata, canonical URLs, and sitemap entries. |
| `VERCEL_PROJECT_PRODUCTION_URL` | Vercel-provided production origin fallback used by SEO configuration. |
| `ADMIN_EMAIL` | Administrator email used by `npm run admin:provision`. |
| `NODE_ENV` | Environment mode used to set secure cookie behavior; normally managed automatically by Next.js or the host. |

Never copy secret values into source files or documentation.

### Administrator Setup

Provision or update the oldest existing administrator account:

```bash
npm run admin:provision
```

The command requires `ADMIN_EMAIL` and `MONGODB_URI`. It prompts for the password interactively and never passes the password as a command-line argument.

Reset an existing administrator password:

```bash
npm run admin:reset-password
```

Both administrator scripts use `MONGODB_URI` and increment `authVersion` after a password or account update, invalidating existing sessions.

## Available Scripts

| Script | Command | Purpose |
|---|---|---|
| Development | `npm run dev` | Start Next.js on `0.0.0.0:3000` |
| Build | `npm run build` | Create a production build |
| Start | `npm run start` | Start the production server |
| Type check | `npm run lint` | Run `tsc --noEmit` |
| Clean | `npm run clean` | Remove `.next` and `dist` directories |
| Provision admin | `npm run admin:provision` | Create or update the administrator account |
| Reset admin password | `npm run admin:reset-password` | Interactively reset an administrator password |
| Seed menu | `npm run menu:seed` | Seed default menu/footer content |
| Seed Shaadi Season | `npm run shaadi-season:seed` | Seed Shaadi Season homepage content |
| Seed bridal collections | `npm run bridal:seed` | Seed bridal collection content |
| Seed bridal styles | `npm run bridal:styles:seed` | Seed bridal styles |
| Seed gender categories | `npm run categories:seed-gender` | Seed gender-based categories |
| Seed categories | `npm run categories:seed` | Seed catalog categories |
| Clean categories | `npm run categories:cleanup` | Remove or clean unused category data |
| Migrate Starry data | `npm run starry:data:migrate` | Run the approved MongoDB migration; add `-- --apply` to write changes |
| Migrate new-arrival expiry | `npm run new-arrivals:migrate` | Migrate new-arrival expiry data |
| Audit images | `npm run audit:images` | Audit image references and Cloudinary configuration |
| Migrate product image clouds | `npm run products:images:migrate-clouds` | Migrate product image Cloudinary references |
| Upload photos | `npm run photos:upload` | Run the photo upload utility |

## Project Structure

```text
src/
  app/
    api/                 Route handlers for authentication, catalog, orders, reviews, uploads, and admin APIs
    admin/               Protected administrator pages
    account/             Customer account and order views
    cart/                Shopping cart page
    checkout/            Checkout flow
    collections/         Collection and bridal collection pages
    product/             Product detail pages
    category/            Category listing pages
    shop/                Main shop page
    track-order/         Authenticated order tracking
    ...                  Supporting storefront, policy, FAQ, help, and blog routes
  components/            Shared layout, storefront, product, cart, FAQ, help, and admin UI
  context/               Store, administrator, and storefront CMS providers
  data/                  Catalog fallbacks and static configuration
  lib/                   Database, authentication, validation, Cloudinary, SEO, and catalog helpers
  models/                Mongoose schemas
  services/              Database-backed catalog and CMS services
  types/                 Shared TypeScript types
scripts/                 Seeding, migration, provisioning, auditing, and upload utilities
public/                  Static images, logos, and assets
photos/                  Source photo research and update utilities
```

The main Mongoose models are `AdminUploadRateLimit`, `Category`, `Collection`, `Coupon`, `FaqContent`, `HeroSlide`, `HomepageCategorySettings`, `HomepagePromoBanners`, `MenuLink`, `MenuSettings`, `Order`, `Product`, `Review`, `SaleCampaign`, `ShaadiSeasonCard`, `ShaadiSeasonSettings`, `User`, and `Wishlist`.

## Deployment on Vercel

1. Push the repository to GitHub or import the repository directly in Vercel.
2. Set the Framework Preset to Next.js.
3. Add the required environment variables in **Project Settings → Environment Variables**.
4. Configure `MONGODB_URI`, `NEXTAUTH_SECRET`, and the Cloudinary variables if image upload is enabled.
5. Set `NEXT_PUBLIC_SITE_URL` to the canonical production origin.
6. Deploy from the Vercel dashboard or with the Vercel CLI:

   ```bash
   vercel
   vercel --prod
   ```

Vercel may provide `VERCEL_PROJECT_PRODUCTION_URL` automatically. The application falls back to the live demo origin if neither canonical URL variable is configured.

## Credits

- Project repository: [shanibayasin/starry-jewellery](https://github.com/shanibayasin/starry-jewellery)
- Designed and developed by WordbitX (https://wordbitx.com/)
- UI and application assets include the package dependencies and local/public assets stored in this repository.

## License

All rights reserved.
