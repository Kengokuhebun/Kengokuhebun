# Christmas cut-off: supplier reply and what it implies (2026-12-01)

## Supplier message (Lydia, 14:20)
"I have already sourced these products from the factory. It takes the factory 2 days to dispatch them, and about 3 days for the shipment to reach us. As soon as we receive the goods, we will arrange for them to be shipped out immediately."
This is a LEAD TIME, not a cut-off date. Unknown: the date the factory order was placed/dispatched, whether the ~5-day inbound applies to every new order or only the current batch, per-country transit by line, and her last-dispatch date for Christmas delivery.

## Facts from our own data
- Supplier sheet 2026-11-16: transit 5-10 days YunExpress (US, GB, CA, AU, other); WANB US 6-12 days.
- Live PDP currently promises "last order date for holiday delivery": USD Dec 15, CAD Dec 12, GBP 15 Dec, AUD 18 Dec (`CUT` map in the PDP block). Placeholders pending the supplier reply.
- Shopify: orders are marked Fulfilled in batches that do NOT track physical dispatch (Nov 27 03:59, Nov 30 13:56-13:58, Dec 1 02:36-02:57). Tracking numbers WNBAA...YQ exist but no scan events or delivered dates are recorded for any order.
- #1001 (GB, ordered Nov 17) was marked fulfilled Dec 1 (14 days). #1002-#1016 (Nov 24-28) fulfilled Nov 30 (2-6 days). So order-to-"fulfilled" has been 0-14 days, before transit.

## Arithmetic (mine, NOT confirmed by the supplier): last order date for delivery by Dec 24
latest_order = Dec 24 - max transit - dispatch lead - buffer
- Stock NOT in hand (5-day inbound + 1 day): US (12d transit) Dec 6 with no buffer, Dec 3 with a 3-day peak buffer; CA/GB/AU/NZ (10d) Dec 8 / Dec 5.
- Stock in hand (1-2 day dispatch): US Dec 10 / Dec 7; CA/GB/AU/NZ Dec 12 / Dec 9.
- Live page dates (Dec 12-18) only work at the best end of both ranges; US/GB/AU are later than even the best case.

## Open actions
1. User: send Lydia the questions (dispatch date, per-country last dispatch for Christmas, inbound applies to all or this batch, pre-stock option); track #1001 (WNBAA0538585010YQ) on a public tracker for real transit evidence.
2. Replace the PDP `CUT` dates with supplier-confirmed (or conservative) dates, or remove the date line, before more Christmas-urgency traffic. User pastes the theme code.
3. Hold the deadline ad (Glowling_R5_Deadline_NEEDS_DATE) until a confirmed date exists. It stays PAUSED in Meta.
