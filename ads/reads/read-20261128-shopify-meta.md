# Full-view read: Meta + Shopify, 2026-11-28 (day in progress)

Sources: Meta Marketing API (acct 1598462168591762, 23-28 Nov), Shopify Glowling (x5a9bu-97) ShopifyQL, 24-28 Nov.

## Tracking reconciliation (OBSERVED)
Shopify orders vs Meta purchases, by day: 24 Nov 1 vs 1 (£32.01 vs £32.32); 26 Nov 2 vs 2 (£109.35 vs £109.41); 27 Nov 5 vs 5 (£267.03 vs £267.12); 28 Nov 7 vs 7 (£430.43 vs £431.48). 15 orders both sides. Meta purchase data is clean; no shared-pixel contamination visible.

## Store totals 24-28 Nov
15 orders, gross £1,171.69, discounts £332.87 (free boards), net £838.82, AOV £55.92. Boards 43 units (about 2.9 per order, bundle-driven). Marker pack on 9 of 15 orders (13 units, £66.27). Tracing book free on all 15.
By country: US 9 orders £459.27 (AOV £51.03); AU 4 / £217.96; CA 1 / £110.90; NZ 1 / £50.69.
Sessions (23-28 Nov): US 130 (9 orders, 6.9%); CA 45 (10 cart, 7 checkout, 1 order); AU 40 (4 orders, 10%); NZ 19 (1 order); Nigeria 10 (0).

## Spend vs revenue
R2 CBO 23-28 Nov £512.15; R3 ABO £64.00 (28 Nov). Blended ROAS since 23 Nov about 1.46; today about 2.66 (net £430.43 / £161.60). Est. gross profit at ~58% margin: about -£90 cumulative, about +£88 today [INFERRED, margins from audit v2].
Meta by country: R2 US £330 ROAS 0.78, CA £82 0 purchases, AU £76 ROAS 2.19, NZ £23 ROAS 2.17 (NZ breakeven 2.7-2.9 unconfirmed). R3 US 2.99, AU 9.69 (n=2), CA 26 (n=1).

## Ads
V1 £206.94 / 5 / ROAS 1.33. L1 £49.07 / 2 / 2.40 (Shopify 23 sessions, 3 orders). BF_img2 £36.15 / 4 / 6.15. BF_urgA £5.91 / 2 / n=2. urgB, urgC under £1.10 each. L2-L4 not delivering. BF_img1 and BF_vid3 paused.

## Flags
- Canada: 7 sessions reached checkout, 1 completed. Check CA checkout (shipping, tax, payment methods) before spending more there. [UNVERIFIED cause]
- NZ is in the R2 CBO targeting; ROAS 2.17 is below the unconfirmed NZ breakeven.

## Canada diagnosis (2026-11-28 evening)
Order #1016 (CA, NL, 21:12Z): CAD 206.93 (£110.90), 6 boards (4 paid + 2 free), 3 marker packs, free "Standard" shipping, tax 0. Prices, bundle maths and shipping correct; first visit L1_proof-stack.
Config checked via Admin API: CA delivery zone has free shipping (5-10 days); CA market ACTIVE in CAD; wallets Shop Pay, Apple Pay, Google Pay; no CA-specific faults found.
Live test (Playwright, ?country=CA, no payment): PDP shows CAD, cart 3 boards = $89.98 CAD (2 paid, 1 free), checkout loads in CAD with all provinces, express checkout (Shop Pay, PayPal, Google Pay), card, Shop Pay, PayPal. Shipping rates appear after address entry. No fault found. (The test fired one InitiateCheckout from a non-customer session.)
Abandoned checkouts with contact details: only 2 CA records ever (16 Nov test, 24 Nov £89.98 CAD). So most CA checkout visits left before entering an email, which points to low-intent traffic or first-screen drop, not a payment or shipping-rate error. [INFERRED]
Result: nothing to fix. CA = 1 order (10 units) on ~£86 spend, ROAS ~1.3 on n=1. Rule: if CA reaches ~£100 spend with no second order, exclude CA from the CBO.
