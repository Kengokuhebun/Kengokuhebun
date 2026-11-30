# Offer test drafts, 2026-11-30

Base mechanic (verified in fresh cart tests): every third board is free, and the quantity entered is the number of boards received (3 pay 2, 6 pay 4, 9 pay 6). Free tracing book and free shipping on all orders. US board price $34.99, marker pack $6.99.

Cost basis (supplier sheet, USD, board plus YunExpress shipping to US): 1 $10.3, 2 $17.5, 3 $24.6, 4 $31.8, 5 $39.0, 6 $46.1. 7-10 boards extrapolated at about +$7.1 each (UNVERIFIED, needs a supplier quote). Tracing book $3.30 per order, marker pack $5.20, gateway 2.9% + $0.30. Training rules used: margin above 60% preferred, floor 50%; bundles need a reason and a name; preselect the default; show the bigger number (dollars when it is larger); free gift and free shipping are add-ons, not the core offer; take bigger price swings.

| Offer | What the customer sees | US margin | Breakeven ROAS |
| --- | --- | --- | --- |
| O0 Control | Current: every 3rd board free | 3-pack 56.8%, 6-pack 61.6% | 1.76 / 1.62 |
| O1 Named ladder | Same prices. Packs named with a reason: Single $34.99, "Family 3-Pack, one for each kid" $69.98 (save $34.99, preselected, most popular), "Gift 6-Pack, for cousins and classrooms" $139.96 (save $69.98) | unchanged | unchanged |
| O2 Big Family tier | O1 plus a third tier: 10 boards for the price of 6, $209.94 (save $139.96, 40% off) | 10-pack about 59.8% (extrapolated) | about 1.67 |
| O3 Price up | $39.99 a board (+14%), every 3rd free, savings shown as "Save $40" on the 3-pack | 3-pack 61.8%, 6-pack 66.0% | 1.62 / 1.51 |
| O4 Gift add-on | Free 8-colour marker set with 6 or more boards | 6-pack 57.9% | 1.73 |

Rejected: 6 boards for the price of 3 (margin 49.8%, below the 50% floor); marker pack free on every order (margin falls to about 48% and removes the upsell revenue).

## Order of tests (one contrast at a time, same winning ad, duplicated page on the real URL)
1. O0 vs O2 (the named ladder plus the 10-pack third tier). If it wins, O1 presentation stays regardless.
2. Winner vs O3 (price swing), because it lifts margin directly.
3. Winner vs O4 on 6-pack take rate.
Read on revenue per session and profit per session. About 200 sessions an arm (about £450). Only big differences are readable.

## Open items before building
- Supplier quote for 7 to 10 boards and confirmation they can ship them in one parcel.
- Shopify implementation of tiered free boards (second discount or a bundle app); theme changes on the live theme need a duplicate theme, then publish.
- Per-market prices for O3 and O2 (UK, CA, AU) and NZ margin remain unconfirmed.

## CORRECTION 2026-11-30
The claim "orders already average about 4 boards" was wrong (it came from Shopify's quantity_ordered, which includes the free book and marker packs). Real data: 75% of orders are exactly 3 boards, 19% are 1, max is 6 (once), average about 2.7. O2 (10-for-6) and O4 (free marker set with 6+) are not supported by demand and are dropped. Remaining candidates: O1 named ladder, O3 price up.
