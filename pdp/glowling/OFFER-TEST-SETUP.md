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
