# Creative review and snipe build, 2026-12-09 (deeper, not wider)

Sources: Meta lifetime ad-level insights joined to each ad's creative (image hash, copy, post id), 150 ads, 42 with GBP 20+ spend; Shopify abandoned checkouts. n is small everywhere: treat as direction, not proof.

## 1. What the 781-word L1 copy does across images (same body, same offer)
| Image | Ads | Spend | Purch | ROAS | Cost/purch | Checkouts per link click |
|---|---|---|---|---|---|---|
| V1 woman alone + sticky (135ee33f) | 15 | 1,206 | 41 | 1.83 | 29 | 10.2% |
| Woman + two boys + sticky (a31bcd4f) | 5 | 156 | 7 | 2.42 | 22 | 12.7% |
| Neon black + red pill (bd7f7912) | 1 | 36 | 2 | 3.12 | 18 | 22.2% |
| Dec red pill (4a2ab365) | 2 | 80 | 3 | 1.65 | 27 | 14.3% |
| Circle "No app. No sound." (c4370579) | 1 | 85 | 4 | 2.41 | 21 | 11.7% |
Short 19-word copy: neon + red pill (urgA) 19.0% checkouts per click; neon + white pill 11.6%.

## 2. Findings (PROVEN = observed in data; HYPOTHESIS = cause is a guess)
1. The "all-time winner" L1_proof-stack made 27 of its 28 purchases between Nov 26 and Dec 2 (13 on Nov 30 at GBP 269, ROAS 2.57), i.e. Black Friday weekend. Frequency stayed about 1.1 to 1.2, so it is not fatigued; its December run was not clean (edited Dec 1, then paused). PROVEN. Part of its win is peak-weekend demand. HYPOTHESIS.
2. The same creative scores wildly by context: 135ee33f + L1 body = ROAS 2.29 (proof-stack), 2.01 (OfferE), 1.25 (L1_Dec), 0.74 (OfferB), 0.24 (OfferA control). Context (day, destination, ad set) moves results as much as the creative. PROVEN. Do not read any single ad as a law.
3. Cleanest same-days comparison: L1_Iter_Cast_WomanKids (identical body/headline/offer/destination to the control; ONLY the image differs: woman + two boys) spent GBP 74 on Dec 1-3 for 5 purchases (cost/purchase GBP 15, ROAS 4.02). The control on Dec 1-2 spent GBP 172 for 3 (GBP 57). Its ad set was paused Dec 3 in the consolidation; the same post (C1_A_KidsH1) then sat inside the CBO and got GBP 1-4 a day (GBP 24 total, 1 purchase). PROVEN as an observed difference, n=5 vs 3. The likely cause (image matches the "both boys" story; Noah and Eli) is a HYPOTHESIS.
4. Highest checkouts-per-click of any image is the neon black image with a red pill, on both copy lengths (19-22%). With a TRUE deadline ("Ends Cyber Monday") it hit 3.12-3.80; with the evergreen "Christmas Sale" pill it fell to 1.65 (14%). Direction: a real deadline helps; nothing true can be said until the sale has a real end date. HYPOTHESIS.
5. Untested properly: the number-first hook. S2 (2 purchases on GBP 4.76) was starved, then paused. It was also NOT a clean test: its body also said the markers are INCLUDED ("Eight fluorescent markers. One USB cable.") and "From Black Friday through Cyber Monday". Not reused.
6. Placement/device/time: Facebook Feed 78% of spend (ROAS 1.27); iPad GBP 87, 0 purchases (watch only); best hours 16-17 and 23-01 (cannot schedule on a daily-budget CBO); US 77% of spend ROAS 1.12, CA 1.27, AU 1.41.
7. Abandoned checkouts: only 4 of 16 since Dec 2 are real (12 are my test runs, example.com emails, which will bounce); only 1 of the 4 got a recovery email (about 10 hours after abandoning). Small lever; check the setting (see log).

## 3. Snipe protocol applied
Rules kept: control untouched; one variable per comparison; same audience, same equal floor, own ad set; no new claims; markers "sold separately"; no deadline, no delivery promise.
| Arm | Ad set / ad | Only difference | Tests |
|---|---|---|---|
| Control | R6_C12_ProofStackPost / C12_A_ProofStackPost (live, floor GBP 10) | none | baseline: woman-alone image, L1 body |
| Snipe 1 | R6_C13_KidsImagePost / C13_A_KidsPost (PAUSED, floor GBP 15) | image (woman + two boys; existing post 122109430941557480, keeps its likes/comments) | image-to-story match |
| Snipe 2 | R6_C14_KidsNumberHook / C14_A_KidsNumberHook (PAUSED, floor GBP 15) | opening paragraph only: "$847 since January..." (plus the one repeated-scene paragraph reworded so it does not say the same thing twice) | number-first hook, vs C13 |
Chain: C13 vs C12 isolates the image; C14 vs C13 isolates the hook. Read: kill at GBP 25 with 0 add-to-cart; advance at GBP 50 with 4+ ATC and 1+ IC; no purchase calls before GBP 150 per arm; graduate at 3+ purchases, cost under GBP 30, GBP 70+ spent, confirmed in Shopify. Equal floors required: raise C12 to GBP 15 at activation.

## 4. Next rungs (not built)
3. True deadline pill on the neon image (needs a real sale end date from the user, and the sale must really end).
4. Receipt-style ledger image / carousel (one failed toy per card, last card the board).
5. Age and country splits only after 100 purchases.

## 5. Open risks
- Provenance: the narrator, her two boys and the photos appear to be AI-generated and the story is first person ("Noah and Eli", the 5:51 pm Wednesday, the GBP/$847 ledger). Unconfirmed since Nov 29. Snipe 1 puts the two-boys photo (strongest "this is a real family" signal) forward. Confirm what is real, or reframe as a brand story, before scaling spend.
- All numbers are small-sample, BF-confounded; the same-days comparison in finding 3 is the best evidence, at n=5 vs 3.
