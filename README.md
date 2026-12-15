<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/c5951790-81b3-49ad-867d-9422ae6e8680

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Admin setup

Both commands connect to the database selected by `MONGODB_URI`. Provisioning also requires
`ADMIN_EMAIL`; password reset asks for the existing admin email in the terminal. Password entry is
hidden, confirmed twice, strength-checked, and never passed as a command-line argument.

Create or provision the store administrator:

```bash
npm run admin:provision
```

If an administrator already exists, this updates the oldest admin account. Reset an existing
administrator’s password instead with:

```bash
npm run admin:reset-password
```

For the live Vercel database, first link this working directory to the correct store project:

```bash
vercel link
vercel env run -e production -- npm run admin:provision
vercel env run -e production -- npm run admin:reset-password
```

`vercel env run` supplies Production environment variables without writing them to `.env.local`.
Confirm the project link before running either command. Provisioning needs `ADMIN_EMAIL` and both
commands need `MONGODB_URI` configured in Vercel Production.
Updating or resetting an administrator increments `authVersion`, invalidating their existing sessions.

## Footer menu defaults

The storefront uses saved footer links when any exist in `MenuLink`. If none exist, it displays
the built-in footer links. To save those links to MongoDB, run `npm run menu:seed`; the script
skips seeding when any footer links already exist.

## Featured products

Administrators can feature active women’s jewelry from **Admin → Products**. The featured flag is
stored independently from the legacy product-ranking flag. Public featured listings use
`GET /api/products?isFeatured=true`; results are restricted to active products in active women’s
jewelry categories. The homepage shows up to eight products, and the complete collection is
available at `/featured-products`.

## Shaadi Season homepage section

Administrators can manage the **Shaadi Season** homepage section at `/admin/shaadi-season`.
Section settings and wedding function cards are stored in MongoDB; only enabled sections and
active cards are returned to the homepage. Card images can be uploaded through the existing
Cloudinary-backed image upload when Cloudinary credentials are configured, or provided as an
image URL. Uploads accept JPEG, PNG, WebP, or AVIF files up to 5 MB.

To insert the six starter wedding-function cards (only when no cards exist) and the bridal
call-to-action card (when missing), run `npm run shaadi-season:seed`. The starter cards use existing
local jewelry images and can be edited from the Shaadi Season admin page.
