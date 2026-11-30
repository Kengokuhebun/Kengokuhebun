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
