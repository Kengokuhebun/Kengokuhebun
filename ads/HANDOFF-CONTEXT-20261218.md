# Glowling: session handoff (2026-12-18, evening UK)

Read this first, then the files in section 7. You are the Meta ads + Shopify operator for **Glowling** (LED drawing board, a clear acrylic panel lit from the base; kids draw with neon markers). The owner is the user. Be direct, use plain English, and show numbers in tables.

## 1. Accounts and IDs
- **Meta:**
  - ad account act_1598462168591762 ("Velmir Ad account");
  - Page 1508787922308138;
  - pixel 1736160617626618 ("Shopify: shthwvvd … business's pixel"; NOT "Gemu pixel");
  - verified advertiser/payer identity 1868951267674263.
  - **Every new ad set targeting AU must include** `regional_regulation_identities: {universal_beneficiary: 1868951267674263, universal_payer: 1868951267674263}`, or delivery is blocked (error 3858810).
- **Meta API:** Graph v22.0 via the proxy. The token is a Network secret on this environment for graph.facebook.com (from the user's custom app).
  - It **expired Dec 18 13:00 UK** (error 190). If calls fail with 190, tell the user to update the secret in the environment settings (System User token, never expires) and start a new session.
  - The custom-audience API is blocked for this token (ToS error 2663), so the user creates audiences in the Ads Manager UI.
- **Shopify:** x5a9bu-97.myshopify.com, domain tryglowling.store.
  - Ads link to page A at `/products/glowling-led-drawing-board?view=offer-a`. The template "offer-a" and the default template hold the same code.
  - Price lists: US 31484969287, CA 31485002055, AU 31485034823, NZ 31506268487.
  - Refunds are blocked for the connector; the user refunds in admin.
- **Revana (images/video/voice):** always get_quote, tell the user the price, and get a yes first. Balance about $5.76.
- **Repo:** /home/user/Kengokuhebun, branch `claude/pensive-dirac-f72e7q`.
  - Commit and push after every change.
  - Append every ad change to `ads/launch/bfcm-scale-step1-20261127.md`.

## 2. Standing rules (the user's)
- Draft → read back → report for major builds. Pause, never delete.
- No fake reviews, invented social proof, fake scarcity, countdowns or delivery/Christmas-arrival promises.
- Markers are SOLD SEPARATELY. No medical or ADHD/autism claims.
- Theme edits: the user pastes the code (never edit the live theme). Give the full ready-to-paste file plus where to paste it.
- Customer emails: short, calm, reassuring, signed "Founder of Glowling". Never mention China or Shenzhen. Don't promise delivery dates (10–18 days is OK).
- Kill rule: £25 spend with 0 ATC and ≥12 clicks. Advance: £50 with ≥4 ATC and ≥1 IC. No purchase calls before £150 per arm.
- Speed is money; one variable per test; deeper not wider.
- **Main CBO R6 stays at £150/day** (user: "don't cut down budget of main test CBO"). On Dec 18 the user asked whether to pause R6 entirely; my advice was to trim weak cells, not pause it (see section 5).
- Testing goes in an uncapped ABO (R9). Bid cap is for scaling proven posts (R7).

## 3. Economics
- AOV about £54–55; 75% of orders are the 3-pack ($69.98 = B2G1).
- Break-even ROAS about 1.76 on page A ($69.98), 1.62 on page E ($79.98). Break-even CPA about £31.
- **Mentor's bar:** his winners were 4+ ROAS with the campaign at 2.5–3 when he scaled. Ours: C3 ~1.95, C7 ~2.0, account lifetime 1.43.
- Mentor's levers: angle, hook, image, prelander. Scale by doubling when ROAS holds, otherwise +20% or hold; same campaign; new ads every 2–3 days.
- **Key data (Dec 3–17):**
  - Women 55–64 run at ROAS 2.45; women 65+ at 1.11 on 47% of spend. 65+ click but only about 27% add to cart, against about 50% for 55–64.
  - Country: US 1.56, CA 1.02, AU 0.90.
  - Placement: FB Reels 1.09.
  - Device: iPad 0.27 (an audience effect; the site works on iPad).

## 4. Live structure (as of Dec 18 00:50 UTC)
| Campaign | Ad set (id) | Budget | Bid | What |
|---|---|---|---|---|
| Glowling_R6_Iterate_CBO | CBO cells (C3 FreeShip page A, C7 circle, C15 circle page E, C18 competitor statics, C19 supplier videos, C10, C4, C8…) | £150 CBO | lowest cost | main test campaign |
| Glowling_R7_BidCap_Pilot 120253173176170104 | R7_BidCap30_ProvenCreatives 120253173177810104 | £150 | cap £31 | circle post + free-ship post (proven). Raised £50→£150 Dec 17; spends only ~£60–100/day under the cap |
| same | R7b_Age35-64_BidCap31_ProvenCreatives 120253209000080104 | £50 | cap £31 | A1 age test: same 2 posts, ages 35–64 |
| Glowling_R9_CreativeTest_ABO 120253209323570104 | R9_CG1_CircleGrandkidPill 120253209323620104 | £40 | no cap | circle ad, pill "One for each grandkid" |
| same | R9_CS1_CircleScreenFreePill 120253209323980104 | £40 | no cap | circle ad, pill "The screen-free hour" |
| same | R9_CG2_GrandmaPhoto_GLong 120253209324320104 | £40 | no cap | grandparent photo + 400-word grandparent copy (angle test) |
| Glowling_R8_Retarget_ABO 120253209092230104 | R8_RT_ATC_IC_30d_excl_buyers 120253209092370104 | £15 | no cap | ATC+IC 30d (aud 120253209079500104), excl. purchasers 180d (aud 120253209090890104) |

- Paused: R7c/R7d/R7e (old capped copies of the R9 cells, no spend); C6, R6_C17 (page F), and many older cells.
- Post IDs: circle 1508787922308138_122111485779557480; free-ship 1508787922308138_122108910015557480.
- Creatives: circle 1716545006481740; free-ship 1452072683577816.
- Build JSONs: `ads/bfcm-statics/*.json`.

## 4b. Changes Dec 18 23:30 UK
- R6 campaign PAUSED (user yes). R7b PAUSED. A1 age test rebuilt uncapped as R9_A1_Age35-64_ProvenPosts 120253223845530104 (£40). Safety check: under ~6 orders/day for 2 days → turn R6 back on. Read: ads/reads/READ-20261218-dec17-18.md.

## 5. Next actions (Dec 19 read)
1. **Pull Dec 17–19 by campaign, ad set and ad.** Watch the R6 vs R7 overlap: the same posts appear in R6 (C3/C7), R7, R7b and R8.
2. **R6 trim (user is considering pausing all of R6; advise trimming):** pause the R6 cells at or past the kill rule. Likely C19 supplier videos, C18 competitor statics, and C7's duplicate of the circle ad, whose R7 twin gets the sales. Also C10, C4 and C8 if they're still spending. Keep C3 (and C15 if it's alive). Show the list and get a yes before pausing.
3. **R7 pilot gate:**
   - If spend ≥£120/day at CPA ≤£31: budget-limited, keep stepping up.
   - If it stalls at ~£60–100: that's the cap ceiling with 2 ads.
   - If the 2-day CPA is >£31: drop it back to £50.
4. **A1 (R7b) vs R7:** compare the 35–64 cell with the all-ages control.
5. **R9 cells:** apply the kill/advance rules. If there are 4+ tests live, pause the weakest to get back to 3.
6. **Queued (user approved the protocol):**
   - H1 hook test: 3 opening lines on the circle ad.
   - P1 prelander re-test: grandparent advertorial → page A, judged on Shopify orders.
   - B3 price re-test: A vs E on the circle post, from Dec 21.
   - A2 US-only, after the A1 read.
   - B1 Zipify upsell rewrite: waiting on a screenshot from the user.
7. **Dec 25–26:** swap the "Christmas Sale" pills, banners and footer to evergreen ("Free shipping / Only on our website").

## 6. Customer service (open)
- #1041: refunded in full ($76.97), keeps the items. Hostile; the final calm email was drafted.
- #1133: shipping address changed in Shopify at the customer's request (see the order note). The user is to message Lydia (supplier agent) to update it before dispatch.
- #1014: one cracked board. Offered a free replacement or a $23.33 refund, and asked for a photo.
- Packaging: 3 damage complaints in 2 days. The user is to ask Lydia for a stronger outer box on 3-board orders.
- FB comments: answered the ADHD/autism question (no claims) and the size question (about 12 × 8 in, 30 × 20 cm).

## 7. Files to read
- `ads/plans/PROTOCOL-3X-ROAS-20261217.md`: the plan being executed.
- `ads/plans/TEST-HISTORY-and-LEARNINGS-20261215.md`: every test, plus the mentor's answers at the bottom.
- `ads/launch/bfcm-scale-step1-20261127.md`: running log (read Dec 15 onward).
- `ads/plans/SCALE-PLAN-v2-20261215.md`, `ads/research/competitors/magicboard-DEEP-DIVE-20261215.md`.
- `ads/copy/grandparent/GRANDPARENT-COPY-AND-VOC-20261218.md`: grandparent copy (pills, G-LONG/MID/SHORT, headlines).
- `pdp/glowling/PDP-A-offer-a-COPY-THIS.txt`: live page A code (includes "$69.98 for 3 · $23.33 each").
- `policies/glowling/`: draft policy pages (not published).
