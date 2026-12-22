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

## Starry Jewellery data migration

The approved migration from MongoDB `test` to `starry_jewellery` is available as
`npm run starry:data:migrate`. It reads `MONGODB_URI` from `.env.local` or the environment. The
default invocation is a read-only dry run; review its collection counts and image-reference totals
before applying:

```bash
npm run starry:data:migrate
npm run starry:data:migrate -- --apply
```

The migration preserves raw documents and `_id` values, skips identical existing documents, and
aborts on source-count changes, target conflicts, or unique-index conflicts. The source database is
read only, and document writes to the target occur in a transaction. Legacy orders omit
`orderNumber`, so the migration replaces the target order-number index with a partial unique index
that still enforces uniqueness for string order numbers; new orders continue to require that field.
The approved scope excludes unrelated project records and the identified performance-test product.

## FAQ and Help Center

The public Help Center is available at `/help`; the searchable FAQs are at `/faq`. Authorized
administrators can manage FAQ categories, questions, answers, links, visibility, and ordering at
`/admin/faqs`. Changes are saved to the MongoDB `FaqContent` document through the protected admin
API. When no FAQ document exists, the public pages use the built-in starter content. If MongoDB is
temporarily unreachable, public FAQs show starter content with a warning; the admin API continues
to report the database error and does not claim that changes were saved.

FAQ answers flag unverified business policies for configuration. Before publishing, an administrator
should replace those notes only with confirmed store details. The Contact page reads the contact
email, phone, and address from **Admin → Settings → General**; replace the demo defaults with
verified contact information. Shipping windows, delivery zones/rates, return windows, and
custom-item terms are explicitly marked as awaiting confirmation on `/shipping-returns` and should
be updated in that page when the store has approved its policies.

## Footer menu defaults

The storefront uses saved footer links when any exist in `MenuLink`. If none exist, it displays
the built-in footer links. To save those links to MongoDB, run `npm run menu:seed`; the script
skips seeding when any footer links already exist. Existing saved links can be changed in
**Admin → Menu Management**.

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
