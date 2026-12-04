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

## Update 2026-12-01 (later): tracking evidence for #1001
- User tracked WNBAA0538585010YQ (#1001, GB, ordered 2026-11-17): Wanb Express status "Info received / Parcel Data Received" 2026-11-30 21:52, "waiting to be picked up by the carrier", synced 2026-12-01 12:57 GMT. No pickup/transit scan 14 days after the order.
- Shopify events for #1001: only the order confirmation email (2026-11-17). MangoERP marked items fulfilled and archived the order 2026-12-01 02:36. NO shipping confirmation email was sent, so the customer has had no message for 14 days.
- Verified: Shopify "Fulfilled" != shipped. NOT verified: the other ~40 labelled orders (same batches 11-27, 11-30, 12-01) are likely in the same state. Suggested test tracks: #1003 WNBAA0535527887YQ (labelled 11-27 03:59, shows typical label-to-pickup lag) and #1002 WNBAA0538584138YQ (US, labelled 11-30).
- Realistic arrival for orders still awaiting pickup: pickup by ~12-06, transit 5-12 days => ~Dec 11-18. Christmas delivery is possible but not safe for orders placed from now on.
- Decisions pending (user): proactive delay email to affected customers; change live delivery promises; hold scaling and Christmas-urgency creatives until the supplier confirms pickup dates and pre-stock.

## Decision 2026-12-01 (user): drop order-by dates; label as "Christmas Sale"
- No date or "Christmas delivery" wording anywhere until the supplier confirms dates.
- PDP variants A, B, E edited (repo files only; user pastes): bold line now "Christmas Sale: Buy 2, Get 1 FREE + a FREE tracing book"; removed the `CUT` date map and the JS that wrote "Order by X for holiday delivery"; removed "Ships in 1-2 business days" (no longer true given the ~5-day inbound); "Fast tracked shipping" -> "Tracked shipping" (2 places per file). Script syntax-checked with node. Paste targets: A -> live product template + `offer-a`; B -> `offer-b`; E -> `offer-e`.
- New ad image `ads/iterations/final/christmas_sale.jpg` (V1 photo + red pill "Christmas Sale / Buy 2, Get 1 FREE"), replaces the "Order by DEC __" placeholder (moved to `final/v3_superseded/`). Deadline arm copy becomes: "Right now it is our Christmas Sale: Buy 2, Get 1 Free." (no order-by sentence). Carousel card 3 headline becomes "Christmas Sale: Buy 2, Get 1 FREE". To apply in Meta only after image approval; arm to be renamed ChristmasSale.
- Found (read-only): ad sets for S1_L1-on-redpill-image, S3_L1-short, S2_L1-number-hook, L1_control_snipe, BF_img2_black-neon have end_time 2026-12-01T05:00Z but still report ACTIVE at 16:29Z (spend today tiny: GBP 2.88 total). Two of them bake stale text into the image ("Ends Cyber Monday", "BLACK FRIDAY" on the sticky). Recommendation: pause all five; awaiting user go-ahead because of the "no Meta pushes before image approval" instruction.

## Dinner image status 2026-12-01 (evening)
- Gemini version failed to match the board (no backward slant; kids looking at the table). Seedream 5 lite (`seedream/5-lite-image-to-image`, aspect 1:1 only, quality high) edits of the Gemini image with the user's side-profile photo (boy at counter) + packshot as references: `raw/sd2_1..3`. Best = sd2_3: boards lean back with stand and wing foot; remaining issues: girl on the right still looks down; green neon tree spills outside the right panel. Targeted pass `raw/sd3_*` running. Full-size PNGs are local-only (git-excluded); 2048px JPEG copies are committed.
- Live page test (US/CA/AU/GB/NZ x live/A/B/E): only CA passed cleanly (live and A); the rest were timeouts/HTML responses consistent with store throttling of repeated headless visits. Inconclusive, to be rerun slowly.
- Five stale BF/CM ad sets paused with user go-ahead (read back PAUSED): S1_L1-on-redpill-image, S3_L1-short, S2_L1-number-hook, L1_control_snipe, BF_img2_black-neon (the first four share one ad set).

## Dinner image: lessons + current pick (2026-12-01 night)
- Seedream/Nano Banana EDITS of the corner-kids layout kept producing a flat panel plus an upright panel per child, or leaned the boards TOWARD the child (wrong). Referencing a different-layout image made Seedream rebuild the whole scene.
- Working method: regenerate the scene from scratch with Nano Banana Pro using the store's board-in-use photo (p1), the user's side-profile photo (lean AWAY from child, stand behind) and V1 (boxes + sticky) as references, kids near the camera. Pick = `raw/nb6_2` -> `final/livingroom.jpg` (1080x1350). Awaiting user approval; older versions in `final/v1..v4_superseded/`.
- Still NOT pushed to Meta; the paused Meta draft for the living-room arm still carries an older image.

## Found 2026-12-03 (read-only): checkout shipping rate labels are a live delivery promise
Shopify delivery profile "General": US, CA, AU, NZ have a single rate named "Free shipping (5 to 10 business days)" at £0 (free on ALL orders). UK: Standard £4.99, free over £50; Express £6.99. The "5 to 10 business days" label is shown to customers at checkout and conflicts with the supplier lag (~5 days to dispatch + 5-12 transit). Recommended (needs user OK, Shopify write): rename to "Free shipping". The PDP code's per-country FREE thresholds (USD 50 etc.) understate this (US/CA/AU are free for all orders).

## 2026-12-03: "What's in the box" gallery image replaced
User regenerated the box image with markers shown separately ("Neon markers / Sold separately, not included", dashed outline): `Editing_product_image_layout_cfb6200c.jpg` (store CDN). Swapped in PDP-A/B/E (gallery slot 9, gift thumbnail, "What's in the box" section; 3 refs each; syntax checked). User pastes A (live + offer-a), B (offer-b), E (offer-e). Also remove/replace the old image from the Shopify PRODUCT media gallery if it is still attached there (separate from this code, which loads images from the file list in the script).

## 2026-12-04: checkout shipping rate label renamed (user: "rename it")
Shopify delivery profile "General profile" (gid DeliveryProfile/140657590599): US, CA, AU, NZ rates renamed from "Free shipping (5 to 10 business days)" to "Free shipping" (name only; price stays £0; via deliveryProfileUpdate, read back OK, 0 userErrors). UK unchanged (Standard £4.99, Standard free over £50, Express £6.99). Purpose: remove a live delivery promise at checkout and (expected) the "Estimated delivery Dec 11-Dec 18" line in order confirmation emails (seen on order #1067). NOT yet verified on a real order/email: check the next confirmation email. Rename can be reversed by editing the rate names in Settings > Shipping and delivery > General profile.
