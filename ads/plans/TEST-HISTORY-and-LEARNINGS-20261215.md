# Glowling: every test so far, what it taught us, what we did about it (2026-12-15)

Sources: ads/launch/* (incl. the running log bfcm-scale-step1-20261127.md), ads/reads/*, ads/teardown/*, pdp/glowling/OFFER-TEST-SETUP.md, ads/offers/*, plus a fresh Meta lifetime pull on Dec 15 (by ad and by landing page). Meta purchases reconciled with Shopify orders on every day checked (Nov 24-28, Dec 1-3). Small samples everywhere: a "win" below about 5 purchases is direction, not proof.

## 1. Test log (chronological)

| # | Dates | Test (one variable?) | Result | Learning |
|---|---|---|---|---|
| R1 | Nov 14-20 | 25-ad launch CBO: 5 angles x 5 designed/AI statics + longform, US/CA/UK/AU, then Parents 28-44 vs Gift 45-65+ split | GBP 444 lifetime, 1 order. CA/AU took 68% of spend with almost no carts. Gift copy + 65+ was the only pocket that clicked. | Designed/AI-scene statics did not sell. Buyers are older gift-givers, not young parents. |
| UK | Nov 17-20 | UK ring-fence + hook test (paragraph 1 only, 4 hooks, dinner-ledger static) | GBP 114, 0 orders; CTR 0.7-2.8%, no winner. UK cookie consent under-counts pixel data. | UK dropped from targeting. Hook-line changes alone did not rescue a weak image. |
| VID | Nov 17-18 | Canada video test (3 competitor-remake videos) | GBP 45, 0 add-to-carts. Paused. | Remade competitor videos did not work. |
| R2 | Nov 23-25 | Ritual Swipe: 8 swipe statics + 4 gradient text posts | Only RS_01_selfie (real person with the board) got add-to-carts/purchases. Designed statics cost about 5x the CPM of plain text posts; gradient posts got cheap clicks and 0 carts. | Real person + product beats designed posters. Cheap clicks are not buyers. |
| RS01 snipe | Nov 25 | Same hook/copy, native re-shoot of the selfie with a "BUY 2 GET 1 FREE" sticky note on the boxes (V1), V2 plug-in, V3 hand-off | V1 halved CPM and became the base image for everything since. V2/V3 not served. | Offer visible inside a real-looking photo = the winning image format. |
| N1-N4 | Nov 25 | Native re-expression, format only (no on-image text) | None reached a readable sample with carts. | Removing the offer from the image hurts. |
| L1-L4 | Nov 26-Dec 3 | Longform copy structure (same hook, image, headline) | L1 proof-stack: GBP 630, 28 purchases, ROAS 2.29, CPA GBP 22.50 (Winning). V1 short copy on the same image: ROAS 1.21. L2-L4 starved by the CBO (untested). | The ledger story (L1) is the copy that sells: 76 of 81 lifetime purchases at the Dec 6 read. 27 of L1's 28 purchases came Nov 26-Dec 2 (BF/CM). |
| BF statics | Nov 27-Dec 1 | Black-neon "BUY 2 GET 1 FREE" image (img2), sticky-banner image, V1 video remake | img2: 8 purchases, ROAS 2.89. img1 and video failed. | Big, readable offer in the image works. |
| Urgency | Nov 28-Dec 1 | One change each on img2: red pill "Ends Cyber Monday", red pill + "Only on our website", warehouse scene | Red pill (true deadline): GBP 97, 6 purchases, ROAS 3.80, CPA GBP 16 (best CPA ever). Website line 1/GBP 25. Warehouse not served. | A true deadline was the strongest single lever we have seen. |
| L1 snipe | Nov 29-Dec 1 | L1 + neon red-pill image (S1); number-first hook (S2); short version (S3) | S1: 2 purchases/GBP 36 (3.12). S2: 2/GBP 4.76 but starved, and its copy also changed other paragraphs (said markers included, BF wording) so not clean. S3: 0/GBP 8. Ended with BF. | Winners stack (L1 + neon image). Hook test never got a fair read. |
| Bridge | Nov 30-Dec 3 | December replacements: L1_Dec (clean copy, same image); evergreen pills "Free shipping" (E1) and "Free shipping / Only on our website" (E2) | L1_Dec 2/GBP 69 (strong carts, weak checkout). E2: 5/GBP 86, ROAS 3.42. E1: 0/GBP 37. | Evergreen non-sale label ("Free shipping / Only on our website") can sell. |
| OFFER (R4) | Dec 1-3 | Landing page only, same L1 ad + V1 image, equal budgets: A control ($34.99, B2G1), B named ladder 1/3/6, E price +14% ($39.99, B2G1) | A: GBP 110, 1 purchase, ROAS 0.24. B: GBP 107, 1 purchase, ROAS 0.74. E: GBP 149, 5 purchases, ROAS 2.01 (higher margin too). Lean mode paused A/B on Dec 2; E ran to Dec 3. | Price +14% did NOT reduce sales in the clean test (direction favours E, n=5 vs 1). The ladder added nothing. Bigger packs/free markers dropped earlier (only 1 of 48 orders reached 6 boards). |
| ITER (R5) | Dec 1-3 | Image only on L1 copy: Christmas Sale pill, real-board carousel, woman+kids photo, dinner scene | Woman+kids: 5 purchases/GBP 74 (CPA GBP 15). Christmas Sale: 1/GBP 41. Carousel 0/GBP 37. Dinner 0/GBP 41 (GBP 8 per click). | Everything on the V1/kids photo gets carts; scene changes fail. |
| R6 CBO | Dec 3-now | One CBO, cells by idea (C1-C14), floors to force tests, proven posts reused | Lifetime in R6 (Dec 3-15): GBP 1,796, 40 purchases, ROAS 1.19. Top: C3 FreeShipProven (same post as E2) GBP 469 / 14 / 1.69; C7 circle ad GBP 209 / 9 / 2.21. | See section 2. |
| C7 image wave | Dec 5-now | Image only on L1 copy (6 native images) | Circle "No app. No sound." + Christmas pill on V1 photo: 9 purchases. Others got almost no spend (Meta concentrated on one ad). | The circle annotation is the strongest new element in December. |
| C8 personas | Dec 5-9 | Same template, 6 different AI women/dad | Latina 2 purchases, then nothing; GBP 89, ROAS 1.07. Floor removed. | Swapping the person is not a lever. |
| C9 Vox videos | Dec 5-9 | 5 explainer videos from the L1 beat map | GBP 35, 0 add-to-carts. Kill rule hit, paused. | Video (as built) does not work for this account yet. |
| C5 listicle | Dec 3-13 | Advertorial page with the kids photo | Meta: 1 purchase/GBP 95; Shopify showed 2 more orders Meta missed early on. Paused Dec 13. | Inconclusive; Meta under-attributes the listicle path. |
| C10/C11 | Dec 6-13 | December versions of the BF red-pill/neon images ("Christmas Sale" pill, no deadline); 55-64-only ad set | C10 red pill: 2/GBP 65 (1.67). C11 (55-64): GBP 65, 1 purchase (0.37), paused. | The "Christmas Sale" pill did not repeat the BF deadline lift. Targeting 55-64 alone did not work. |
| C12-C14 snipe | Dec 9-now | Same copy: woman-alone proven post (C12) vs woman+kids post (C13) vs kids + "$847 since January" hook (C14) | C12 GBP 99 / 2 (0.60); C13 GBP 54 / 0; C14 GBP 44 / 1 (1.45, best cart rate). Running to Dec 17. | The kids-image lift from Dec 1-3 is NOT repeating. Number hook is early but alive. |
| Site: urgency | Dec 7 | Footer snippet: "Christmas Sale ends soon · Low stock" bar, offer-box line, side-cart banner | Dec 7: 8 orders, ATC to checkout 43% (vs 15-26%); not repeated after. | Unproven; can't separate from day noise. |
| Site: wallets | Dec 8 | Shop Pay/PayPal/Google Pay in the side cart (78% of buyers use Shop Pay) | Live and verified in 5 regions. Too early to read; Meta checkout counts now undercount wallet checkouts. | Read on Shopify orders, not Meta checkout events. |
| Checkout | Dec 8 | Friction analysis (5-region walk, Shopify funnel) | No bug, no region/payment gap. Human funnel fell at every stage after BF: session to order 7.2% -> 3.5%. Typed-card checkouts complete about 17%; wallet checkouts mostly complete. Delivery dates (today+9 to +16) shown after address. | The drop is mainly fewer/lower-intent visitors after BF plus loss of the deadline, not a broken checkout. |

## 2. What the tests add up to (the principles)
1. Copy: the L1 ledger story is the only proven copy. New copy structures (L2-L4) were never fairly tested.
2. Image: a real-looking person with the board and the offer visible in the scene. Designed posters, AI scenes (dinner, living room), carousels, personas and videos all failed.
3. Overlays on the winning photo can beat it by about 2x on cost per purchase: true-deadline red pill (GBP 16), "Free shipping / Only on our website" (GBP 17 in BF, GBP 34 over GBP 469 in December), the "No app. No sound." circle (GBP 23). The "Christmas Sale" pill alone did not help (V1 + pill in C6: GBP 131, 3 purchases, ROAS 1.09).
4. Offer: Buy 2 Get 1 Free 3-pack matches demand (75-82% of orders). Ladders and bigger packs add nothing. A 14% higher price did not lower conversion in the one clean test.
5. Without a deadline the account runs at about break-even or below: Dec ROAS 1.19 overall, the best December ads 1.7-2.2.
6. Buyers: 55+ (55-64 and 65+), Facebook feed on mobile in the Facebook app, US late morning and US evening. Price is not the objection (most buy the 3-pack, half add markers).
7. Structure: a shared CBO starves new tests unless they have a floor; duplicates of the same image+copy split spend and social proof; reusing the original post keeps likes/comments.
8. Measurement is clean (Meta matches Shopify), except Meta misses some listicle orders and, since Dec 8, wallet checkouts.

## 3. Implemented from these learnings, and why
| What | When | Why |
|---|---|---|
| V1 native photo with sticky-note offer as the base image | Nov 25 on | RS01 snipe: half the CPM, purchases |
| L1 longform as the control copy on every ad | Nov 26 on | L1 beat short copy about 2x on CPA |
| Fabricated testimonials and fake review badge removed | Nov 25 | No fake social proof; possible checkout drag |
| Markers "sold separately" in ads, page, cart, box image | Nov 30-Dec 3 | Truth (supplier sheet) |
| BF/CM wording removed; order-by dates dropped; "Christmas Sale" label instead | Dec 1 | Deadline expired; supplier could not confirm delivery dates |
| Checkout rate renamed "Free shipping" (removed "5 to 10 business days") | Dec 4 | It was an unbackable delivery promise |
| Ladder (B) NOT rolled out; 10-pack and free-marker arms dropped | Dec 1-3 | No lift / no demand |
| Single testing CBO with cells, floors, proven posts reused, duplicates paused | Dec 3-8 | Mentor-aligned structure; stop starving and fragmenting winners |
| Australia identity verified; all enhancements and multi-advertiser ads off | Dec 4-5 | Delivery to AU; control what Meta changes |
| Failed cells paused: video, personas' floor, 55-64, listicle, kids pages | Dec 9-13 | Kill rules |
| Proven post funded in its own ad set (C12); kids/number-hook snipe (C13/C14) | Dec 8-9 | Snipe protocol: one variable vs the control |
| Site urgency/low-stock snippet | Dec 7 | User request; supplier-confirmed low stock; sale must end by Christmas |
| Side-cart express wallets | Dec 8 | 78% of buyers use Shop Pay; typed-card checkouts are where sales are lost |
| C7 circle ad floor raised to GBP 30 | Dec 14 | Best December ad |
| Policy pages drafted (not live) | Dec 13 | Refund requests started; no refund/shipping policy published |

## 4. Not implemented, and why
| What | Status / why |
|---|---|
| E price (+14%) on the main page | Evidence favourable but small (5 vs 1 purchases); E cells in the CBO used weaker creatives (kids + free-ship pill: 0/GBP 72), so they don't test price. Needs one clean re-test with the current best ad, or a decision to adopt. |
| Turn off Shopify delivery dates (lever 3) | Your call, deferred. Window now runs past Christmas. |
| Age cap at 64 | Fresh data (Dec 15) narrowed the gap; 65+ is 62 of 99 lifetime purchases. |
| Dayparting | Needs a lifetime-budget campaign; overnight spend is already small. |
| Hook test on L1 (number-first) | Never got a fair read (S2 starved and contaminated); C14 now testing. |
| L2-L4 copy structures | Starved in Nov; never re-run. |
| Real reviews / buyer survey / customer photos | Not done. The page still shows stock faces and stars (left in place at your request), which is a fake-social-proof risk. |
| Retargeting (site visitors, carts) | Never built. |
| Email flows (welcome, abandoned cart, post-purchase) | Only Shopify's default abandoned-checkout email (1 of 4 real abandoners got it, about 10 h late). One Click Upsell is installed for post-purchase. |
| Cost-cap promotion CBO | Gate is about 100 purchases with a settled CPA in one CBO; R6 has 40. |
| Custom-conversion pixel fix | Meta and Shopify reconcile, so lower priority. |
| Google Search | Needs published policy pages. |
| Supplier capacity, speed and safety test reports | Not yet answered by Lydia. |
| Provenance of the L1 story and the woman/kids photos | Unconfirmed since Nov 29 (first-person story, likely AI-generated people). |
| Sales tax / VAT advice | Open since Nov 29. |

## Dec 17 — Mentor answer on scaling (Discord, samba 1-on-1)

- Budget: doubles budgets "hella" only if ROAS holds; otherwise +20% or no change.
- Structure: scaled in the same campaign.
- Iterations: new ads every 2–3 days depending on campaign performance.
- **His winners were 4+ ROAS, campaign overall 2.5–3 when he scaled.**
- Our comparison: winners C3 ~1.77 / C7 ~2.24 (Dec 3–16), campaign ~1.25–1.55, break-even ~1.76. Method is broadly the same as ours; the gap is ROAS level (~2x), not budget courage.
- Implication: don't treat ~2 ROAS ads as scale winners. Bar for "scale winner" = ~3+ ad-level ROAS over ≥£150. Priority shifts to finding a step-change creative/angle and lifting AOV/CVR, not budget.

## Dec 18 — Mentor follow-up: what made 4+ ads different
- "The biggest changes I've seen to improve a copy are changing the hook, image, or sending it to a prelander."
- "Altogether in the ad account, finding a new/profitable angle rips."
- Our status: image ✔ testing (pills, grandparent photo); angle ✔ testing (grandparent, screen-free); **hook ✘ never cleanly tested** (S2 contaminated, C14 number hook 1.25 on £51); **prelander ~ inconclusive** (C5 listicle, Meta 1/£95 but Shopify showed 2 more Meta missed; paused Dec 13).
- Link to data: 65+ lose interest on the product page (click→ATC 26–29% vs ~50%). A prelander that warms them up before the page is the direct fix to test.
- Added to protocol queue: H1 hook test (3 first lines on circle ad, body/image unchanged), P1 prelander re-test (grandparent advertorial → page A).
