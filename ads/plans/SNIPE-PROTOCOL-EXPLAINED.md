# The snipe protocol: what the owner means by a "snipe test"

Read this before building any creative test for Glowling. "Snipe", "snipe test", "snipe protocol" and "go deeper not wider" all mean the method below. It comes from the owner's mentor (aarreign) and has been applied here since Nov 25. Original docs:
- `ads/launch/rs01-snipe-launch-20261125.md`
- `ads/teardown/winners-snipe-20261129.md`
- `ads/teardown/CREATIVE-REVIEW-snipe-20261209.md`

## 1. The idea in one line
When an ad wins, you don't go looking for new ideas (wider). You aim at the winner (deeper): copy it exactly and change **one** thing at a time to find out which part makes it win, then stack the parts that win.

"Sniper" vs "shotgun": a shotgun launches many unrelated ads and hopes one hits. A sniper takes one proven target, makes **three variations of one angle**, and reads each one cleanly against the original.

## 2. The rules
1. **Start from a proven winner (the control).** Only snipe an ad that already sells. Today the control is the circle ad: the "No app. No sound." red circle on the woman-with-board photo, L1 longform copy, page A. Its post is `1508787922308138_122111485779557480`.
2. **Never rewrite the control.** It keeps running untouched, as the baseline. (Mentor rule: "never rewrite the control".) Don't edit it, swap its image or "improve" its copy.
3. **One variable per variant.** Each new ad differs from the control in exactly one thing:
   - the image only, with the same copy, headline, offer and page;
   - or the opening line (hook) only;
   - or the overlay/pill only, with the same photo;
   - or the landing page only (price page, prelander);
   - or the audience only (age, country), with the same ads.

   If two things change at once, the test is "contaminated" and can't say what caused the result. Examples from the past:
   - N1–N4 changed the image format *and* silently dropped the offer.
   - S2 changed the hook *and* said markers were included *and* added Black Friday wording.
   Neither could be read.
4. **Go deeper, not wider.** Variants stay inside the winning formula: real-looking person + board, the offer visible in the scene (yellow "BUY 2 GET 1 FREE" sticky note), L1 story copy. Don't jump to unrelated formats (designed posters, AI scenes, carousels, remade competitor videos). Those all failed here.
5. **Fair conditions.** Each variant gets its own ad set with equal money, the same audience and the same dates, so Meta can't favour one. Use an uncapped ABO test campaign (R9). Don't put tests inside the main CBO, which starves new ads, or under a bid cap, which starves ads with no history.
6. **Usually three variants at a time** ("one angle, three variations"). Never more than 3–4 tests live at once, or the money gets spread too thin to read.
7. **Read with the kill/advance rules, not gut feel:**
   - **Kill:** £25 spent with 0 add-to-cart and 12+ clicks → pause.
   - **Advance:** £50 spent with 4+ add-to-cart and 1+ checkout start → keep funding.
   - **No purchase-based verdict before £150 per arm.**
   - **Graduate:** 3+ purchases, cost per purchase under about £30, £70+ spent, confirmed in Shopify orders (not only Meta).
   - Under about 5 purchases, a result is a direction, not proof.
8. **Stack winners.** A variant that beats the control becomes the new control (or its winning element is combined with the next one), then snipe again. Example chain: V1 photo → plus L1 copy → plus red pill → plus circle annotation.
9. **Pause, never delete.** Losing variants are paused so their data stays.
10. **Stay truthful.** Variants can't add new claims: no fake reviews, no invented scarcity or countdowns, no delivery promises, markers sold separately, no medical claims.

## 3. Worked examples from this account
| Snipe | Control | One change | Result | Lesson |
|---|---|---|---|---|
| RS01 (Nov 25) | RS_01_selfie (designed shot) | native re-shoot with sticky note "BUY 2 GET 1 FREE" | V1 halved CPM and became the base image for everything | offer visible in a real-looking photo wins |
| L1 vs V1 (Nov 26) | V1 (hook only) | body copy: hook + 780-word "ledger" story | L1 ROAS 2.29 vs 1.21 | the L1 story is the copy that sells |
| Urgency pills (Nov 28) | img2 neon image | pill only: red "Ends Cyber Monday" | ROAS 3.80, CPA £16 (best ever) | a TRUE deadline is the strongest lever |
| Image wave (Dec 5) | V1 photo + L1 | image only: circle "No app. No sound." | became the December winner (C7) | a mechanism overlay works without a sale label |
| C12→C13→C14 (Dec 9) | C12 woman-alone post | C13: image (woman + kids); C14: hook "$847 since January" | kids image didn't repeat; number hook early but alive | a chain isolates one variable per step |

## 4. What a snipe build looks like (checklist)
1. Name the control and confirm it is still selling.
2. Write down the ONE variable for each of 3 variants, and what each tests.
3. Copy the control's creative spec exactly (copy, headline, description, link `?view=offer-a`, CTA, url_tags, all creative features opted out). Change only that variable.
4. Build each variant in its own ad set in the R9 test campaign: equal budget (£30–40/day), the control's targeting, AU identity set, no bid cap.
5. Build paused → read everything back → report to the owner → activate on their go.
6. Log it in `ads/launch/bfcm-scale-step1-20261127.md`: the control, each variant's single change, the IDs, and the read rules.
7. Read at £25 / £50 / £150 per arm. Report against the control in a table: spend, clicks, ATC, checkout starts, purchases, ROAS, CPA.

## 5. Where it's being used now
- **Live (R9):** circle-ad pill swaps, "One for each grandkid" and "The screen-free hour" (one variable: the pill).
- **R9 C-G2:** grandparent photo + grandparent copy. This one is deliberately an *angle* test with two variables, approved by the owner. If it wins, split photo and copy afterwards to see which one did it.
- **R7b:** audience only (ages 35–64), with the same 2 proven posts.
- **Queued:**
  - H1 hook snipe: 3 new opening lines on the circle ad, everything else identical;
  - P1 prelander: same ad, landing on a grandparent advertorial vs page A;
  - B3 price: same ad, page A vs page E.
- **Mentor's levers to snipe next:** hook, image, prelander, new angle ("finding a new/profitable angle rips"). Winner bar to scale: an ad at 3+ ROAS over at least £150.
