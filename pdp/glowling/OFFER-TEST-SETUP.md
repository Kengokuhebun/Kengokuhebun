# Offer test setup (December), 2026-11-30

Files (paste into a Custom Liquid section, pure HTML/CSS/JS):
- `PDP-A-control-december.html`: your live page with ONLY the Black Friday / Cyber Monday wording removed (banner, offer box, image label, order-by line text). Everything else (faces, stars, order-by dates, shipping line) unchanged.
- `PDP-B-ladder-december.html`: same as A, plus a 3-tier ladder: Single board / Family 3-Pack (preselected, MOST POPULAR, Buy 2 Get 1 FREE, save $) / Gift 6-Pack (BEST VALUE, Buy 4 Get 2 FREE, save $). Same product, same variant, same discount, same free-book and cart wiring.
- `live-pdp-block-20261130.html`: backup of the page exactly as it was before any change.

## Steps
1. Control: Online Store > Themes > Customize > Products > Default product > click the Custom Liquid section > select all code > paste `PDP-A-control-december.html` > Save.
2. Variant B: same editor, template dropdown at the top > Create template > name `offer-b`, based on "Default product" > Create. In the new template, click its Custom Liquid section > select all > paste `PDP-B-ladder-december.html` > Save.
3. B page URL: `https://tryglowling.store/products/glowling-led-drawing-board?view=offer-b` (control URL has no `?view=`).
4. Check on a phone: three tiers on B; choose the 6-pack, add to cart; the cart shows 4 paid + 2 free and $139.96 (US); checkout total matches. No payment needed.

## Why no new products
MangoERP fulfils from the order notification. Both pages sell the same product and variant, so orders look identical (quantity lines of the same board plus the free tracing book). The free third board comes from the existing "Buy 2, Get 1 FREE" automatic discount, so 3 pay 2, 6 pay 4.

## Tested (mock store, USD/GBP/CAD/AUD)
No script errors; no stale wording; B tiers price correctly (US: $34.99 / $69.98 strike $104.97 / $139.96 strike $209.94); selecting the 6-pack posts quantity 6 plus one tracing book to /cart/add.js. Real-store cart check (fresh sessions): 3 pay 2, 4 pay 3, 6 pay 4.

---
## Added 2026-11-30: arms C and D

- `PDP-C-ladder-10pack-december.html`: B plus a 4th tier, Big Family 10-Pack, "Buy 6, Get 4 FREE" ($209.94 vs $349.90, tags: 3-pack MOST POPULAR, 10-pack BEST VALUE). Template name suggestion: `offer-c`. Needs a NEW Shopify automatic discount (below) and a supplier quote for 10 boards before ads point to it.
- `PDP-D-ladder-free-markers-december.html`: B plus a free 8-colour marker set added automatically with the 6-pack. Template name suggestion: `offer-d`. Needs a NEW Shopify automatic discount (below).
- Arm E (price test, e.g. $39.99) is NOT built: it needs a different price, which means a new variant or product, so it waits for MangoERP to confirm how new items are handled.

## Discounts to create (Shopify admin > Discounts > Create discount > Automatic > Buy X get Y)
C: "Buy 6, Get 4 FREE". Customer buys: minimum quantity 6, product Glowling LED Drawing Board. Customer gets: quantity 4, same product, 100% off. Uncheck all combinations (it must not stack with Buy 2, Get 1 FREE; Shopify should apply whichever is better for the customer, to be verified).
D: "Free marker set with 6 boards". Customer buys: minimum quantity 6, product Glowling LED Drawing Board. Customer gets: quantity 1, product Neon Marker Pen Pack, 100% off. This must combine with the existing "Buy 2, Get 1 FREE" (allow product discounts to combine on BOTH).

Verify each in a real cart before sending ads: 10 boards should show 4 free (pay 6); 6 boards with the marker set should show 4 paid + 2 free boards + marker pack free.

## Cost and margin (US, from supplier sheet; 10-board cost extrapolated and UNVERIFIED)
6-pack free marker set: about 57.9% margin, breakeven ROAS about 1.73. 10-pack (10 for the price of 6): about 59.8%, about 1.67.

---
## CORRECTION 2026-11-30 (supersedes the C and D arms above)
Order data (48 orders, #1001-#1048): boards per order: 3 boards 36 (75%), 1 board 9 (19%), 2 boards 1, 4 boards 1, 6 boards 1. Max 6 boards in one order; average about 2.7 boards. Marker pack on 27 of 48 orders (56%).
The earlier statements "orders average about 4 boards" and "70 boards in 17 orders" were wrong: Shopify's quantity_ordered counts the free tracing book and marker packs as units. Arms C (10-pack) and D (free markers with 6-pack) had no demand support (1 of 48 orders reaches 6 boards) and should NOT be used. Files PDP-C and PDP-D are kept for reference only.
Supported arms: A control, B ladder (aimed at the 19% single-board buyers), E price test (waits on MangoERP). Marker attach (56%) is a later AOV test that must not give the pack away.

---
## UPDATE 2026-11-30 (evening): markers are NOT included
PDP-A and PDP-B re-issued with marker wording fixed: What's in the box now lists board, stand, USB cable, gift-ready packaging, free tracing book, and "Neon markers sold separately"; the FAQ says "Use only neon erasable markers (sold separately)"; the Description says "draws with neon markers (sold separately)"; the cart upsell now reads "Add neon markers (sold separately)?". Still to confirm with the user: the exact box contents (board, stand, USB cable, anything else?).
Ad copy still says "Eight fluorescent markers." in the product description sentence (L1, L1_Dec, S1_Dec, S2, S3). Proposed replacement sentence: "A clear acrylic panel on a white stand with a light inside, and a USB cable. The eight fluorescent markers are sold separately."

---
## BUILD 2026-11-30 (late): arm E price test and the extra tracing book (supersedes the earlier arm list)

Created in Shopify (all hidden from search and collections, ACTIVE so carts work):
- Clone board "Glowling LED Drawing Board" handle `glowling-led-drawing-board-1`, product 11639034741063, variant 56135515930951. Prices: UK 34.99, US 39.99, CA 49.99, AU 54.99, NZ 62.99 (about +14%). Own automatic discount "Buy 2, Get 1 FREE." (title must be unique), scoped to the clone only. Tested in real carts: US 3 boards $79.98, 6 boards $159.96; original product unchanged ($69.98 / $139.96).
- "Extra Glow Tracing Book" handle `extra-glow-tracing-book`, product 11639042703687, variant 56135562985799. Prices: UK 4.99, US 5.99, CA 7.99, AU 8.99, NZ 9.99. COGS $3.30, about 37% margin at $5.99 before returns. Verified live in US/CA/AU/GB.

Files to paste (Custom Liquid sections):
- `PDP-A-control-december.html` (default product template): control, markers shown as sold separately, plus cart upsell "One tracing book for each child?" when 2+ boards are in the cart.
- `PDP-B-ladder-december.html` (template `offer-b`, URL `?view=offer-b`): A plus the 1/3/6 ladder.
- `PDP-E-price-december.html` (template `offer-e`): A pointed at the clone board. REQUIRED: after creating template `offer-e`, assign it to the clone product (Products > Glowling LED Drawing Board (the hidden copy) > Theme template > offer-e), otherwise its page would add the original board. E page URL: https://tryglowling.store/products/glowling-led-drawing-board-1
Tested in a mock store (no script errors, no stale wording, no "included markers"); clone add-to-cart posts the clone variant.
NOT used: PDP-C, PDP-D (no demand support).
Free tracing book logic is unchanged (one per order); the paid book is a separate cart upsell.

---
## LIVE TEST 2026-11-30 (late), US/CA/AU/GB/NZ
Template `offer-e` assigned to the clone product (templateSuffix set via API). Tested live on tryglowling.store, carts only, no payments:
- B (`?view=offer-b`): 3 named tiers, correct prices in all 5 regions, markers sold separately, both upsells, adds the original board; 6 boards pay 4 (4 paid + 2 free) + 1 free book.
- E (`/products/glowling-led-drawing-board-1`, with or without `?view=offer-e`): clone variant 56135515930951 added; prices US 39.99/79.98, CA 49.99/99.98, AU 54.99/109.98, GB 34.99/69.98, NZ 62.99/125.98; both upsells; no stale wording.
- Checkout: 6 boards + free book + extra book loads in every region with the exact expected total for B and E (US 145.95 / 165.95, CA 187.95 / 207.95, AU 208.95 / 228.95, GB 124.95 / 144.95, NZ 229.95 / 261.95).
- Default page (A): NOT yet pasted by the user; still has the old Black Friday / Cyber Monday wording and no book upsell.

---
## FINAL CHECK 2026-11-30 (night)
A (`?view=offer-a`) and B (`?view=offer-b`): PASS in US, CA, AU, GB, NZ: no stale wording, markers sold separately, correct board and price, both upsells, +extra book total correct, checkout shows the exact total, no script errors. A ad re-pointed to `?view=offer-a` (ad still paused).
E (`/products/glowling-led-drawing-board-1`): FAIL right now. The `offer-e` template renders header and footer only (no product content), so its Custom Liquid section appears to have been removed or emptied after the earlier passing test. Fix: re-add Custom Liquid to offer-e and paste PDP-E-price-december.html, save, then retest. Do not turn on the E ad set until it passes.

---
## LIVE DEFAULT PAGE UPDATED 2026-12-01 (by the user) and verified
Default page and the old myshopify link (redirect) pass in US/CA/AU/GB/NZ: no Cyber Monday / Black Friday / included-markers wording, banner "Buy 2, Get 1 FREE + a FREE tracing book", markers sold separately, correct board and prices (3 boards: US 69.98, CA 89.98, AU 99.98, GB 59.98, NZ 109.98), both upsells, +extra book totals match, checkout shows the exact total. Remaining console noise is Shop Pay's iframe being blocked in the automated browser (shop.app framing / 403), not a page error. Left as requested: stock faces and stars, order-by dates. A, B and E unchanged and passing.
