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

## Admin password recovery

If you cannot sign in to the existing administrator account, run `npm run admin:reset-password`
in an interactive terminal. The command confirms the existing admin email, prompts for a new
password without echoing it, stores only a bcrypt hash, and invalidates existing sessions.

## Admin dashboard access

The private dashboard is available at `/admin`; unauthenticated visitors are redirected to
`/admin/login`. Provision the initial administrator from a trusted project terminal by setting
`ADMIN_EMAIL` and an `ADMIN_PASSWORD` of at least 20 characters in `.env.local`, then run
`npm run admin:provision`. Storefront sign-in is reserved for customer accounts.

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
