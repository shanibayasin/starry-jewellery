# Storefront route verification

## Route smoke checks

Checked at 1648 × 866. Each route returned HTTP 200, rendered the shared
storefront header and footer, and had no horizontal overflow.

- [x] `/`
- [x] `/about`
- [x] `/account`
- [x] `/blog`
- [x] `/bridal-guide`
- [x] `/cart`
- [x] `/categories`
- [x] `/category/jewelry`
- [x] `/checkout`
- [x] `/collections`
- [x] `/collections/bridal`
- [x] `/collections/signature`
- [x] `/collections/wedding`
- [x] `/collections/wedding-collection`
- [x] `/collections/birthday-gifts`
- [x] `/collections/bridesmaid-collection`
- [x] `/contact`
- [x] `/faq`
- [x] `/featured-products`
- [x] `/help`
- [x] `/how-to-order`
- [x] `/jewellery-care`
- [x] `/order-confirmation`
- [x] `/our-story`
- [x] `/privacy-policy`
- [x] `/product/luminous-pearl-gold-gift-set`
- [x] `/sale`
- [x] `/shipping-returns`
- [x] `/shop`
- [x] `/sign-in`
- [x] `/sign-up`
- [x] `/terms`
- [x] `/track-order`
- [x] `/wishlist`

## Responsive and interaction checks

- [x] Home, shop, bridal and general collection pages, category, product, wishlist,
  cart, checkout, account, sign-in, FAQ, and contact at 1648, 1366, 768, 390, and
  375 CSS pixels wide; no horizontal overflow.
- [x] Collection cards open the selected collection in the shared reference
  layout with its CMS title and assigned products.
- [x] Collection shortcuts filter live products in place, update the result
  count, and reset when the selected shortcut is clicked again.
- [x] Shared navigation menu opens New Arrivals; browser back returns to the
  previous page.
- [x] Shared header scrolls out of view and uses the same dimensions on
  customer routes.
- [x] Wishlist shortcut is present in the shared header.
- [x] No page errors on the final storefront reload.
- [x] `npm run lint` (TypeScript check) and `npm run build`.

## Follow-up coverage

- [ ] Check every generated category, collection, and product slug, not only
  the representative dynamic routes above.
- [ ] Exercise authenticated account, order history, checkout submission, and
  payment/order confirmation with a configured test backend.
- [ ] Review all product images and external links on every route.

Admin routes are intentionally excluded from the storefront theme and checks.
