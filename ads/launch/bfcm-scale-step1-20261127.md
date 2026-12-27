# BFCM scale step 1 — 2026-11-27

## Changes applied (read back from Meta)
- Campaign Glowling_R2_BF26_RitualSwipe_CBO (120252790764970104): daily budget £70 -> £90.
- Ad set Glowling_R2_RS_Longform4 (120252852890980104): daily minimum spend target set to £15, so L1-L4 get a readable sample before Cyber Monday.
- No ad edited, nothing paused. RS_01 and V1 left on.

## Basis
V1 3 purchases / £108.97 (ROAS 1.42), RS_01 2 purchases / £108.47. L1 6 ATC, 1 purchase on 45 impressions (too early to label). Breakevens (supplier sheet): UK 1.37-1.39, CA 1.57-1.63, US 1.74-1.76, AU 1.57-1.92, NZ unconfirmed. V1 is about breakeven, so this is volume bought at roughly breakeven, capped.

## Plan and guardrails
- Sat 28 Nov: if the day's ROAS is at or above ~1.4, raise to £110-120.
- Stop rule: if blended ROAS is under ~1.1 after the next ~£150 of spend, revert to £70.
- Check once per evening. No new tests this weekend. Do not scale NZ.
- Still open: testimonial fix not live on theme; marker-pack post-purchase upsell not installed.
- Day-7 read still scheduled for 3 Dec (trig_019Ay1aagbsQePBjjazwWPbG).

## BFCM statics campaign (built PAUSED, 2026-11-27)
Campaign Glowling_R3_BFCM_Statics_ABO (ids in ads/bfcm-statics/build-ids.json). ABO ad set, £25/day, ends 2026-12-01 05:00 UTC, US/CA/AU (NZ excluded: landed cost unconfirmed), ages 28-65, same placements as Snipe3, purchase optimisation on pixel 1736160617626618.
Ads (copy, headline, description locked to the winner): BF_img1_sticky-banner (4:5), BF_img2_black-neon (4:5, designed graphic, hypothesis), BF_vid3_V1remake (V1 swipe remake with offer + Ends Cyber Monday pills from 1.5s).

LAUNCHED 2026-11-27 ~20:00 UTC: BFCM statics ad set budget raised to £40/day, campaign + ad set + 3 ads set ACTIVE. Total exposure now ~£130/day (CBO £90 + ABO £40). Pre-flight verified: page, link, SHOP_NOW, UTMs, locked copy, pixel purchase optimisation, end 2026-12-01 05:00 UTC.

## 2026-11-28 read and step 2
Cumulative Meta-reported: V1 £187.62 / 5 purchases / ROAS 1.46; L1 £37.70 / 2 / 3.12; BF_img2_black-neon £20.67 / 3 / 8.16; RS_01 £114.58 / 2 / 0.72; BF_vid3 £14.20 / 0; BF_img1 £5.37 / 0; L2-L4 unreadable. All purchases click-attributed. CBO last ~2.5 days ROAS ~1.8, cumulative ~1.0. ATC inflated by free-item cart lines; judge on IC and purchases. Shopify order count not cross-checked (connector points at a different store).
Applied: CBO £90 -> £110; BFCM ABO ad set £40 -> £50; RS_01 and BF_vid3 PAUSED. Total exposure ~£160/day. Stop rule unchanged (blended ROAS under ~1.1 after ~£150).

## Urgency test (2026-11-28)
New ad set Glowling_R3_BFCM_Urgency3 (120252887623420104) in the BFCM ABO campaign, £12/day (about £4 per ad), US/CA/AU, ends 2026-12-01 05:00 UTC. Ads (locked copy, img2 DNA, one change each): BF_urgA_red-pill (red "Ends Cyber Monday" pill), BF_urgB_red-pill-website (red pill + "Only on our website"), BF_urgC_warehouse (warehouse scene + same pill text). No "selling out fast" claim: not brand-truth. Exposure now ~£172/day.

2026-11-28: urgency ad set Glowling_R3_BFCM_Urgency3 budget £12 -> £30/day. Exposure now ~£190/day (CBO £110 + statics £50 + urgency £30).

2026-11-28 (after Shopify reconciliation): BFCM statics ad set £50 -> £70/day; L2, L3, L4 PAUSED. CBO left at £110 by instruction. Exposure now ~£210/day (CBO £110 + statics £70 + urgency £30).

## L1 snipe set (built PAUSED, 2026-11-29)
Ad set Glowling_R3_L1Snipe4 (120252898896800104), £40/day, US/CA/AU, ends 2026-12-01 05:00 UTC. Ads: L1_control_snipe (live L1 creative), S1_L1-on-redpill-image (image variable), S2_L1-number-hook (opening line variable; paragraph 3 de-duplicated), S3_L1-short (360 words, length variable). Copy by Sonnet 4.6 in ads/longform-snipe/copy-s2-s3.md. Plan and kill rules: ads/teardown/winners-snipe-20261129.md.

LAUNCHED 2026-11-29: Glowling_R3_L1Snipe4 and its 4 ads set ACTIVE at £40/day (added on top, nothing cut). Exposure ~£250/day (CBO £110 + statics £70 + urgency £30 + snipe £40). Read rule: pause any variant at £30 with no initiated checkout; winner needs 3+ purchases and CPA below control. L1 story provenance still unconfirmed.

2026-11-29 reallocation (net zero): V1_selfie-sticky PAUSED (ROAS 1.21, below breakeven); BFCM statics ad set £70 -> £40 (img2 £63 today, 0 checkouts); urgency ad set £30 -> £60 (urgA 3 purchases / £33, urgB 1 / £8; small n). CBO left at £110. Exposure ~£250/day.

2026-11-30 scale step: CBO £110 -> £140 (L1 held ROAS 2.40 at £122 on 29 Nov; 2-day account ROAS ~2.16 on Shopify net sales); BFCM statics ad set £40 -> £20 (img2 cooling). Urgency £60 and snipe £40 unchanged. Exposure ~£260/day. Reminder: every asset saying "Ends Cyber Monday" must be replaced or paused on 1 Dec.

2026-11-30 (Cyber Monday, early): CBO £140 -> £175 (L1 ROAS 3.37 at £137 on 29 Nov; 48h account ROAS ~2.5 on Shopify). Exposure ~£295/day. Statics, urgency and snipe ad sets auto-end 2026-12-01 05:00 UTC. L1 (in the CBO) has no end date and its body still says "From Black Friday through Cyber Monday". Open: December offer decision, replacement L1 and asset refresh.

2026-11-30 (Cyber Monday, daytime): CBO £175 -> £220 now, not waiting for day-end, on user's call. Basis: L1 cumulative £290 / 17 purchases / ROAS 2.88 / CPA £17 (Superwinning by Origins definition); 48h Shopify ROAS ~2.4. Exposure ~£340/day until the BFCM ad sets end 2026-12-01 05:00 UTC. December offer migration and L1 replacement still to discuss.

2026-11-30 bridge drafts (all PAUSED, awaiting approval): L1_Dec (L1 copy with "From Black Friday through Cyber Monday" -> "Right now", description without "Ends Cyber Monday", same image) in Longform4; BF_evgE1/E2 (black-neon image, BLACK FRIDAY removed from sticky, red pill "Free shipping" / + "Only on our website") in the urgency ad set. Plan on approval: activate all three, extend urgency ad set end_time and cut it to £30, pause old urgA/B/C, then pause L1 once L1_Dec has purchases or ~24h.

2026-11-30 bridge ON: L1_Dec, BF_evgE1, BF_evgE2 set ACTIVE; urgency ad set end_time extended to 2026-12-06 23:00 UTC and budget cut £60 -> £30; old urgA/B/C PAUSED. Old L1 still active (pause once L1_Dec has purchases or ~24h). Statics and snipe ad sets still end 2026-12-01 05:00 UTC. CBO £220.

2026-11-30 S1_Dec drafted PAUSED: ad set Glowling_R3_NeonL1Dec (£50/day, to 2026-12-06 23:00 UTC, US/CA/AU) with one ad, L1_Dec body on the black-neon "Free shipping" image. Rationale: black-neon family = 16 purchases / £306 / ROAS ~3.1; stack with L1 body untested without a deadline pill.

2026-11-30 S1_Dec ON: Glowling_R3_NeonL1Dec and S1_Dec ACTIVE at £50/day to 2026-12-06 23:00 UTC. Read at ~£25; pause if no initiated checkout by £30. Exposure ~£300/day with CBO £220, urgency £30, neon £50.

2026-11-30 OFFER TEST built PAUSED: campaign Glowling_R4_OfferTest_ABO (120252920008340104), three ABO ad sets at £40/day each (£120/day), US/CA/AU, ages 28-65, end 2026-12-10 06:00 UTC, same L1 copy (markers sold separately) and V1 sticky image. Arms: A control (default PDP), B ladder (?view=offer-b), E price (glowling-led-drawing-board-1, +14%; copy says $79.98 for three). Do NOT turn on A until the default PDP has been updated (still has old Cyber Monday wording). Read on revenue per session and profit per session; about £360 per arm over 9 days gives directional reads only.

2026-12-01 (after midnight UTC): OFFER TEST LAUNCHED. Glowling_R4_OfferTest_ABO ACTIVE: ad sets A (control, ?view=offer-a), B (ladder, ?view=offer-b), E (price, clone board page) at £40/day each, to 2026-12-10 06:00 UTC. All three pages passed live tests in US/CA/AU/GB/NZ. Also re-pointed L1_Dec, S1_Dec, BF_evgE1, BF_evgE2 to ?view=offer-a (clean wording). Old L1 (stale "Ends Cyber Monday" description and "Eight fluorescent markers" body) still on the live default page, unchanged. The live default page itself has NOT been updated (user holding A paste). Statics and snipe ad sets end 05:00 UTC. Spend after 05:00 UTC: CBO £220 + neon £50 + urgency £30 + offer test £120 = about £420/day.

2026-12-01 ~10:45 UTC: old L1 (120252852892030104) fixed IN PLACE: body "From Black Friday through Cyber Monday" -> "Right now", "Eight fluorescent markers" -> markers sold separately, description without "Ends Cyber Monday", link -> ?view=offer-a. Done at the quietest traffic time; may re-review briefly. BF_evgE1 (evergreen Free shipping pill, £36 spend, 0 purchases) PAUSED per the £30 no-checkout rule. Live default page still not updated by user.

## 2026-12-01: Iteration test drafted in Meta (ALL PAUSED, NOT LAUNCHED)

- Campaign `Glowling_R5_IterationTest_ABO` (id 120252933690280104), ABO, PAUSED. 8 ad sets at £25/day each (end 2026-12-12), all PAUSED, 1 ad each, all PAUSED. Ids in `ads/bfcm-statics/build-ids.json` under `iteration_test`. Destination `?view=offer-a`. Copy = clean L1 (Right now it is Buy 2, Get 1 Free; markers sold separately); price-hook carousel uses corrected S2.
- The build ran before image approval; user then asked that nothing be pushed to Meta until images are approved. State at stop: drafts exist with SUPERSEDED images on the two carousel ads and the living-room set (older text-band cards / daylight living room). No further Meta calls made. New images in `ads/iterations/final/` await approval; on approval swap creatives onto Carousel_Hook1, Carousel_PriceHook and W_PostXmasLivingRoom, then read back.
- Image rules learned: every board must match the real product (clear acrylic panel in white base strip, white rear stand with rounded light box on wing-shaped foot); generate boards from the store product photo (not from a held-board photo). Dinner scene: adults converse with each other, kids are a side detail.
- Open: deadline ad uses placeholder "DEC __"/"[DATE]" until the supplier confirms cut-offs; man image vs mum-first-person copy mismatch; people in family/dinner images are AI-generated (provenance risk).
- 2026-12-01 (later): dinner image redone. Edits from the old composition kept producing two boards per child (flat panel + upright panel) because the kids faced their boards toward the camera end. Fixed by regenerating from scratch with the store's own board-in-use photo as the reference: kids at the FAR end facing camera, one board each with the stand in front; five distinct adults conversing along the sides. Final = `ads/iterations/final/livingroom.jpg` (raw `din_e2.png`). Older dinner versions in `final/v3_superseded/`. Still no Meta changes; drafts in Meta remain PAUSED with the superseded dinner image until approval.

## 2026-12-01 17:24 UTC: iteration test, stage 1 LAUNCHED (4 arms) + two pauses
User decisions: pause S1_Dec and BF_evgE1; leave offer test as is; run 4 arms at £30/day.
- Paused: S1_Dec (its ad set Glowling_R3_NeonL1Dec, 120252918285750104, only ad in it). BF_evgE1 ad was already paused (shares ad set Glowling_R3_BFCM_Urgency3 with the still-ACTIVE BF_evgE2; only the ad was touched).
- Earlier today (user "pause"): five Black Friday/Cyber Monday ad sets past their end time but still ACTIVE were paused (S1_L1-on-redpill-image, S3_L1-short, S2_L1-number-hook, L1_control_snipe [first four share one ad set], BF_img2_black-neon).
- Campaign Glowling_R5_IterationTest_ABO (120252933690280104) ACTIVE. Live arms, each £30/day (3000p), end 2026-12-03T06:00Z, US/CA/AU 28-65, purchase-optimised, dest `...glowling-led-drawing-board?view=offer-a`, clean L1 copy (markers sold separately):
  1. L1_Iter_ChristmasSale (renamed from Deadline_NEEDS_DATE): V1 photo + "Christmas Sale / Buy 2, Get 1 FREE" pill; copy "Right now it is our Christmas Sale: Buy 2, Get 1 Free." No dates.
  2. L1_Iter_Carousel_Hook1: carA_1 ("My 5-year-old asks for this by name."), carA_2 ("Plug it in. Hand over the markers. That is the whole setup."), car_3 (offer card; headline "Christmas Sale: Buy 2, Get 1 FREE"). Boards generated from the real product photo.
  3. L1_Iter_Cast_WomanKids: woman_kids.jpg.
  4. L1_Iter_W_PostXmasLivingRoom: new night family dinner (final/livingroom.jpg).
- Still PAUSED in the same campaign: Ctrl_CleanL1, Carousel_PriceHook, Cast_Family, Cast_Man (round 2 candidates). Benchmark for reads = existing L1_OfferA_control (R4 offer test, left unchanged).
- Verified by read-back before launch: 0 problems (images, copy, link, CTA, budget, end time, goal, ABO, targeting, UTM). After launch all 4 ad/adset ACTIVE; the other 4 PAUSED.
- Rules (user-approved): kill arm at >= £25 spend with 0 ATC and >= 12 clicks; at £50 advance only with >= 4 ATC and >= 1 IC; no purchase-based calls before £150/arm; total test cap ~£250 without OK. Reasoning: at ~£1.80/click and ~3% click->purchase, 100 clicks (~£170) per arm is the minimum for a directional read.
- Scheduled check-ins (send_later): 2026-12-01 23:30Z (kill rule), 2026-12-02 14:00Z (advance check), 2026-12-03 07:00Z (stage-1 verdict).
- Context: today (to 17:00Z) account spend £333 / 5 purchases / £272 (ROAS 0.82) vs yesterday same hour £240 / 13 / £681. Old L1 CBO had 0 ATC from 47 clicks today (Shopify agrees: 1/61 sessions). Fulfilment queue risk (orders not yet picked up) still open: no scaling until supplier confirms.
- Not yet done: slow re-test of the live pages (only CA verified), customer delay email draft, supplier reply.

## 2026-12-01 ~20:30 UTC: old L1 CBO budget trimmed £220 -> £110/day (user: "Go")
- Campaign Glowling_R2_BF26_RitualSwipe_CBO (120252790764970104): daily budget 22000 -> 11000 pence. Read back = 11000, status ACTIVE (effective IN_PROCESS right after the edit). £91.95 already spent today, so today stays under the new cap.
- Why (user's cash-flow concern): L1_proof-stack lifetime £539 / 25 purchases / ROAS 2.36, but 23 of 25 purchases came Nov 29-30 (BFCM); today £81 -> 0 purchases, 2 ATC from 49 clicks (Shopify agrees: 1 of 61 sessions added to cart). Same L1 story in fresh ad sets still gets 28-45% ATC per click, so likely a stale audience in that ad set, not a dead message.
- Cash picture (rough): net sales since Nov 17 £3,209 (59 orders, after BXGY discounts); ad spend £2,201; lifetime ROAS ~1.45 vs break-even ~1.76; est. product cost ~£1,380 + fees ~£110 -> about -£480 once everything has paid out. Meta owes £167 on the Visa. Payouts not visible (no read_shopify_payments scope): user to check Finance > Payouts.
- Mistake caught by a safety assert: first run looked up the wrong campaign id (statics ABO); nothing was changed.
- Early test reads (2.5h): ChristmasSale 4 clicks/3 ATC/1 purchase £113; Woman+kids 5/3/1 £53; dinner 3 clicks 0 ATC; carousel 4 clicks 0 ATC. Too early.

## 2026-12-01 23:31 UTC: check-in 1 (kill rule), result: NO ARM PAUSED
- Rule: >= £25 spent AND 0 ATC AND >= 12 link clicks. No arm met it (max spend £22.02).
- Test arms so far (6h after launch, £74.12 total): ChristmasSale £16.91 / 13 clicks / 3 ATC / 2 IC / 1 purchase £113.05; WomanKids £18.59 / 13 / 3 / 2 / 1 purchase £53.15; Carousel_Hook1 £16.60 / 10 clicks / 0 ATC (close to the rule); Dinner £22.02 / only 3 clicks / 0 ATC (about £7 per click vs ~£1.30 for the two V1-photo arms; the rule's click clause may never trigger on it).
- Benchmarks: OfferA £65.67 / 35 clicks / 12 ATC / 1 purchase £26.92; OfferB £59.73 / 32 / 14 / 1 £79.18; OfferE £65.77 / 37 / 10 / 1 £61.32 (all running ~60% over their £40 daily budget; Meta allows overspend).
- Old L1 CBO: £119.87 today, 0 purchases, 4 ATC (budget already trimmed to £110 earlier today; a little over because the trim came mid-day).
- Account today: £473.85 spend, 7 purchases, £438.19 revenue, ROAS 0.92. Includes ~£65 spent before S1_Dec / BF_evgE1 were paused.
- Open question for user: add a click-efficiency clause (e.g. pause an arm at £30 spent with < 6 link clicks) so the dinner arm can't drift.
- Separate incident logged in chat: One Click Upsell sent a "Payment due" invoice email on #1050 40s before its $24.50 upsell payment cleared; only 1 of 59 orders affected; order is fully paid.

## 2026-12-02 14:01 UTC: check-in 2 (stage-1 progress), result: NO ARM PAUSED (none at £50 yet)
- Cumulative since launch: ChristmasSale £32.30 / 24 clicks / 6 ATC / 3 IC / 1 purchase £113.05 (£5.38 per ATC); Carousel_Hook1 £32.40 / 16 / 2 / 2 / 0 (£16.20 per ATC); Cast_WomanKids £35.10 / 19 / 3 / 2 / 1 purchase £53.15 (£11.70); Dinner £40.90 / only 5 clicks / 0 ATC (~£8 per click). Test total £140.70; projected expected ~£237, worst case ~£385 at the Dec 3 06:00 UTC end (cap £250, so worst case flagged to user).
- Benchmarks (Dec 1-2): OfferA £93.32 / 53 clicks / 24 ATC / 5 IC / 1 purchase £26.92; OfferB £82.76 / 52 / 15 / 2 / 1 £79.18; OfferE £94.32 / 64 / 26 / 3 / 3 purchases £203.18 (best so far, n=3; E is the price-test page so margin differs); old L1_proof-stack £147 / 99 clicks / 12 ATC / 2 purchases; L1_Dec (clean copy in the same CBO) £42 / 31 clicks / 14 ATC / 2 purchases £86 (£3.03 per ATC vs £12.25 for the old ad: supports "old ad stale, message fine"); BF_evgE2 £49.92 / 2 purchases £113.
- Account today (to 14:01 UTC): £214.34 spend, 6 purchases, £352.68 revenue, ROAS 1.65 (vs 0.92 for all of Dec 1).
- Dinner arm will fail the £50 rule (0 ATC) as soon as it crosses £50; extra enforcement check scheduled 2026-12-02 22:30 UTC (the 07:00 Dec 3 verdict check stays).

## 2026-12-02 ~15:45 UTC: dinner arm paused (user: "Go")
- Glowling_R5_W_PostXmasLivingRoom ad set PAUSED (read back). Reason: £41.04 spent for 5 clicks and 0 add-to-carts (~£8/click), would have failed the £50 rule anyway.
- Account snapshot at 15:37 UTC: Dec 2 £247.59 / 8 orders / £438.87 / ROAS 1.77 (Shopify: 8 orders, £438.75 net); Dec 1 full day £500.94 / 8 / £493.96 / ROAS 0.99. Lifetime £2,550.33 spend, £3,690.68 revenue, ROAS 1.45; Meta balance owed £367.20.
- Correction to earlier note: old L1_proof-stack was NOT dead: today £41.93 / 8 ATC / 2 purchases / ROAS 2.89 (yesterday's zero looks like a post-BFCM dip). CBO stays at £110.
- Test arms cumulative (to 15:37 UTC): WomanKids £36.82 / 21 clicks / 6 ATC / 3 IC / 2 purchases £90.90; ChristmasSale £34.09 / 25 / 6 / 3 / 1 £113.05; Carousel £33.49 / 16 / 2 / 2 / 0; Dinner (now paused) £41.04 / 5 / 0 / 0 / 0. Test spend £145.44 of the ~£250 cap.

## 2026-12-02 20:23 UTC: LEAN MODE ON (user: "Way 1"), cash-flow protection until payouts land
Why: Wise balance ~£10; Meta billing threshold ~£251 charges (3 x £251 already, plus failed larger attempts on Dec 2); user can top up ~£50 today and £250 on Dec 3; Shopify payout >£1.1k on Dec 4. Meta record at 20:11 UTC: balance owed £40.67, account IN_GRACE_PERIOD (app screen showed a stale £248.71 equal to a failed £248.44 attempt). £410 paid OK earlier; latest attempt £40.18 failed (likely Wise balance exhausted).
Changes (all pauses, nothing deleted; read back):
- PAUSED campaign Glowling_R2_BF26_RitualSwipe_CBO (old L1: L1_proof-stack, L1_Dec; budget was £110 CBO).
- PAUSED ad sets Glowling_R4_OfferA, Glowling_R4_OfferB, Glowling_R5_ChristmasSale, Glowling_R5_Carousel_Hook1 (dinner and S1_Dec were already paused).
- KEPT ACTIVE: Glowling_R4_OfferE £40/day (end Dec 10), Glowling_R3_BFCM_Urgency3 £30/day (only BF_evgE2 free-shipping ad active in it; end Dec 6), Glowling_R5_Cast_WomanKids £30/day (end date extended from Dec 3 06:00 to Dec 5 06:00 UTC; showed IN_PROCESS briefly, then ACTIVE). Total £100/day.
- Expected lean spend ~£4/h: balance reaches ~£105 by Dec 3 noon (no £251 threshold charge before the £250 top-up), ~£240 by Dec 4 evening.
- Evidence behind the keeps (small n): Offer E 3 purchases/£203 on £104 (ROAS 1.95, breakeven ~1.62); BF_evgE2 3 purchases/£161 on £57 (ROAS 2.83); WomanKids 2 purchases/£91 on £38 (ROAS 2.38). Paused for weak evidence: OfferA (ROAS 0.27), OfferB (0.84), Carousel (0 purchases), ChristmasSale (1 big order, 24% ATC/click). Old L1 paused only to fit the cash limit (lifetime ~£540+ spend, 15 purchases Nov 30-Dec 2, ROAS ~1.9, BFCM-driven).
- Resume plan: when payout lands (Dec 4) and Wise has cover, re-enable in this order: old L1 CBO (at £110), ChristmasSale, then stage-2 stacks (WomanKids creative on page E; kids + Christmas Sale pill on page A).

## 2026-12-02 22:31 UTC: check-in 2b (evening), result: NO ACTION NEEDED
- Meta account status back to ACTIVE (grace period cleared); balance owed £20.70. The user's top-up cleared the payments.
- Test arms final/cumulative: ChristmasSale (paused) £39.25 / 25 clicks / 6 ATC / 3 IC / 1 purchase £113.05; Carousel (paused) £36.64 / 16 / 2 / 2 / 0; Dinner (paused) £41.04 / 5 / 0 / 0 / 0; WomanKids (LIVE) £47.31 / 32 clicks / 13 ATC / 5 IC / 2 purchases £90.90 (ROAS 1.92, £3.64 per ATC), £2.69 below the £50 mark and already clears the advance test (>= 4 ATC, >= 1 IC). Test total £164.24 of the ~£250 cap.
- Lean-mode keepers since Nov 30: OfferE £115.11 / 73 clicks / 26 ATC / 3 purchases £203.18 (ROAS 1.77; breakeven ~1.62); BF_evgE2 free-shipping £59.76 / 35 / 16 / 4 purchases £215.43 (ROAS 3.60).
- Account Dec 2: £350.12 spend, 10 purchases, £546.75 revenue, ROAS 1.56. Lean spend now ~£2-7 per hour. Active ad sets: WomanKids £30, OfferE £40, Urgency3 (free-shipping ad) £30 = £100/day.
- Nothing paused or changed by this check-in.

## 2026-12-03 ~03:00 UTC: R6 testing CBO BUILT (all PAUSED, NOT launched) (user: "go ahead and build the campaign")
- Listicle live and checked at https://tryglowling.store/pages/page-1 (7 reasons, 8 images load, no stray text, no errors, CTAs -> product page A). Page title is "." (shows as a dot + ". – Glowling" in the tab); cosmetic.
- Campaign Glowling_R6_Iterate_CBO id 120252959336660104: CBO £150/day (15000p), lowest cost (no cap), OUTCOME_SALES, PAUSED. 6 ad sets (US/CA/AU 28-65, purchase goal, all PAUSED); cells 1-5 have a £10/day minimum-spend floor (daily_min_spend_target 1000; accepted by the API); cell 6 no floor. NOTE: the floor persists until removed by hand (cannot be time-limited): remove after ~3 days of running.
- 15 ads, names CELL_PAGE_HOOK (UTM {{ad.name}}):
  C1 Kids -> Page A: C1_A_KidsH1 (reused creative of L1_Iter_Cast_WomanKids), C1_A_KidsK2 (new hook K2), C1_A_KidsXmasPill (new image)
  C2 Kids -> Page E (clone product -1): C2_E_KidsH1, C2_E_KidsK3, C2_E_KidsShipPill (new image)
  C3 Free-shipping image -> Page A: C3_A_FreeShipProven (reused BF_evgE2 creative), C3_A_FreeShipFS2 (new hook)
  C4 Original photo -> Page E: C4_E_OfferEProven (reused L1_OfferE_price creative), C4_E_OrigO2 (new hook)
  C5 Listicle (/pages/page-1): C5_LST_KidsH1, C5_LST_OrigH1
  C6 Existing (Page A): C6_A_OldL1 (reused L1_proof-stack creative), C6_A_L1Dec, C6_A_XmasPill (all reused creatives, so original posts/social proof kept)
- Read-back: 15/15 ads PAUSED, correct destinations, SHOP_NOW, UTM tags, no stale wording; images as intended. Ads show PENDING_REVIEW (Meta reviewing while paused). Active in the account after the build: still only WomanKids £30, OfferE £40, Urgency3 £30 = £100/day; the new CBO spends £0.
- Flag: the reused live ad BF_evgE2 uses the original short copy ("My 5-year-old asks for this by name... hand him the markers"); no inclusion claim, markers not stated as separate in the ad itself (the pages state it). First-person provenance risk unchanged.
- To launch (user decision): gates = Dec 4 payout landed, Wise topped up, supplier pickup/stock answer, ads approved by Meta. Then: switch the CBO + 6 ad sets + 15 ads ACTIVE, and pause the old duplicates (Glowling_R4_OfferE, Glowling_R3_BFCM_Urgency3, Glowling_R5_Cast_WomanKids ad sets) so the same ads don't compete; schedule floor removal ~3 days later.

## 2026-12-03 07:01 UTC: check-in 3, STAGE-1 VERDICT (read-only, nothing changed)
Final stage-1 (Dec 1 17:24 launch -> pauses): total test spend £184.58 (cap £250 respected).
- Cast_WomanKids: £65.83 / 35 clicks / 17 ATC (49% of clicks, £3.87 per ATC) / 6 IC / 2 purchases £90.90 / ROAS 1.38 (below ~1.76 breakeven; strongest funnel, weak purchase yield so far).
- ChristmasSale: £40.74 / 25 / 6 ATC (24%) / 3 IC / 1 purchase £113.05 / ROAS 2.77 (one order; not a result).
- Carousel_Hook1: £36.97 / 16 / 2 ATC / 2 IC / 0 purchases -> stop.
- Dinner: £41.04 / 5 clicks / 0 ATC -> stop.
- OfferA control (Nov 30-Dec 3 window, indicative only): £109.59 / 61 / 24 ATC (39%) / 1 purchase £26.92 / ROAS 0.25.
Learned (tiny n): everything built on the original V1 photo works to add-to-cart; scene changes (dinner, carousel) fail; kids photo has the best add-to-cart rate; the Christmas Sale label looks fine but is unproven. No purchase-based winner at < £150 per arm.
Offer test (Nov 30-Dec 3): A £109.59 ROAS 0.25 (1 pur); B £106.96 ROAS 0.74 (1 pur); E £134.88 ROAS 1.73 (4 pur, £234; est. profit +£10 at ~62% margin); free-shipping ad BF_evgE2 £77.76 ROAS 3.79 (5 pur, £294.77; est. profit +£90).
Account: Dec 2 final £375.20 / 10 purchases / £546.75 / ROAS 1.46 / CPA £37.52. Dec 3 to 07:01: £39.13 / 2 purchases / £110.16 / ROAS 2.82. Shopify orders: Nov 30 19, Dec 1 8, Dec 2 10 (£546.25), Dec 3 2 (£110): matches Meta.
Meta account ACTIVE, balance owed £86.58. Active ad sets: OfferE £40, Urgency3 (free-shipping) £30, WomanKids £30 = £100/day. R6 CBO still PAUSED.
Fulfilment: no supplier (Lydia) update reported in this chat; pickup/pre-stock still unconfirmed. No scaling recommended until it is.

## 2026-12-03 10:01 UTC: DAY-7 READ, Longform Hook Test (scheduled trigger; read-only, nothing changed)
Campaign Glowling_R2_BF26_RitualSwipe_CBO (now PAUSED since lean mode, Dec 2 20:23). Spend since Nov 24: £1,130.66 (ads >= £3: £1,119.93). Labels: Winning = over 10% of spend AND at KPI (breakeven ROAS ~1.75); Superwinning = budget lift held at KPI.
- L1_proof-stack: £629.91 (56.2% share) / 409 clicks / 148 ATC (36%) / 56 IC / 28 purchases / £1,445.40 / ROAS 2.29 / CPA £22.50 -> WINNING. Early signal CONFIRMED. Not Superwinning: the lift (CBO £70 -> £175 -> £220) held at KPI only on Nov 29-30 (ROAS 3.30, 2.57); Dec 1 £111 -> 0 purchases (4 ATC from 70 clicks); Dec 2 £61 -> 3 purchases ROAS 2.89. Post-BFCM at-scale hold unproven.
- V1_selfie-sticky (same image, short copy): £226.98 (20.3%) / 85 clicks / 26 ATC / 5 purchases / £274.20 / ROAS 1.21 / CPA £45.40 -> LOSING. RS_01_selfie: £84.45 / 2 purchases / ROAS 0.98 -> LOSING. RS_04_reframe £68.88 / 0 ATC -> LOSING. L1_Dec (same longform, clean copy, launched after BFCM): £69.21 (6.2%) / 21 ATC (46%) but 1 IC, 2 purchases / ROAS 1.25 / CPA £34.60 -> LOSING (below KPI; strong ATC, weak checkout; consistent with the urgency-loss hypothesis).
- L2_immersion, L3_reverse-instruction (£6.20), L4_identity: starved by the CBO (L1 took 56%); effectively UNTESTED. The "which longform structure wins" question is unanswered; what the data supports: longform L1 beats short copy on the same image/headline (ROAS 2.29 / CPA £22.50 vs V1 1.21 / £45.40; caveat: CBO allocation and timing differ).
- Not yet judged (< £50): N1, N4, RS_05.
Recommendation: keep L1 as the control and iterate on it (R6 CBO cell 6 holds L1_proof-stack + L1_Dec as benchmark); do not scale on this read (post-BFCM hold unproven + fulfilment queue unresolved); if the structure question matters, give L2-L4 a protected cell (needs BFCM wording cleaned from their copy first) instead of letting a shared CBO starve them again.

## 2026-12-03 16:04 UTC: R6 CBO LAUNCHED (user: "launch")
- Pre-flight: Meta account ACTIVE, balance owed £113.70, no disapproved ads (all 15 ads had cleared review).
- Switched ACTIVE: campaign Glowling_R6_Iterate_CBO (£150/day), 6 ad sets, 15 ads (read back: all ACTIVE; floors £10/day on C1-C5, none on C6).
- Paused the 3 old duplicate ad sets: Glowling_R4_OfferE, Glowling_R3_BFCM_Urgency3, Glowling_R5_Cast_WomanKids (confirmed PAUSED by read-back; the first attempt inside the launch script silently skipped them because a lookup was rate-limited, caught on read-back and fixed). Only the 6 CBO ad sets are active in the account now. Spend ceiling ~£150/day (Meta may overspend on busy days).
- Still open: Wise balance/payout (Dec 4), supplier pickup/stock answer (Lydia), checkout shipping label "(5 to 10 business days)" rename, gallery image 9 (markers shown), listicle page title ".", customer delay emails (new chat with store Gmail), One Click Upsell invoice email.
- Scheduled: first-day CBO read 2026-12-04 10:00 UTC; floor removal + day-3 read 2026-12-06 16:00 UTC.

## 2026-12-04 10:00 UTC: CBO first-day read (scheduled; read-only, nothing changed)
CBO Glowling_R6_Iterate_CBO since launch (Dec 3 16:04 -> Dec 4 10:00): spend £152.30, 3 purchases, £151.01, blended ROAS 0.99, CPA £50.77 (breakeven ~1.76 / ~£31). Too early: no cell at £150, 3 purchases.
Cells: C1 Kids->A £16.77 / 8 clk / 4 ATC / 1 IC / 1 pur £26.97; C2 Kids->E £16.84 / 5 / 0 / 0 / 0; C3 FreeShip->A £49.80 / 33 / 20 ATC / 2 IC / 1 pur £53.94 (ROAS 1.08); C4 Original->E £29.97 / 14 / 2 / 1 / 1 pur £70.10 (2.34); C5 Listicle £13.34 / 10 / 1 / 0 / 0; C6 Existing £25.58 / 8 / 8 ATC / 1 IC / 0.
Ads: C3_A_FreeShipFS2 £38.83 / 16 ATC / 1 IC / 0 pur; C3_A_FreeShipProven £10.97 / 1 pur £53.94; C4_E_OrigO2 £3.36 / 1 pur £70.10; C4_E_OfferEProven £26.61 / 11 clk / 0 ATC; C2 ads barely served.
Rules: pause at >= £50 with 0 IC: none met (C3 £49.80, 2 IC). No budget change. Floors stay until Dec 6.
Australia: warning ("Universal regulation ads targeting regulated countries (Australia) without verified identities") still on all 6 ad sets; AU impressions 1, spend £0; US £138.31, CA £13.65. User completed an Australia task and has a verified business portfolio (2 entries, 0 authorisations) but "Verify yourself or an organisation" not started; ad sets have no identity attached; republish of the 6 ad sets pending. Fallback: remove AU from targeting.
Account: ACTIVE, balance owed £270.73 (payout day; Wise cover to check). No disapproved ads. Shopify Dec 3: 9 orders / £535.22 net (all US) vs Meta CBO 3 purchases (rest from pre-launch old ad sets / organic).

## 2026-12-04 18:42 UTC: Australia warning CLEARED on all 6 CBO ad sets
User verified their identity (Meta "identity confirmation", approved ~17:20), set Advertiser and Payer to that personal identity (id 1868951267674263) and republished the six ad sets (updated 17:30-17:32 UTC). Read-back: issues_info empty on 6/6; regional_regulation_identities universal_beneficiary = universal_payer = 1868951267674263. Australia has NOT yet shown impressions today (US £132.42, CA £15.69; AU none at 18:42, ~70 min after republish). Expect AU delivery to start within hours; check in the Dec 5 18:00 UTC read. Note for later: AU ads may show "Paid for by <verified name>" in the Ad Library/Australian feeds.

## 2026-12-04 ~20:00 UTC: IMAGE WAVE 1 BUILT (PAUSED, not launched) (user: "build the image wave")
From the Super natives swipe teardown (ads/research/super-natives/). New ad set R6_C7_ImageWave1 (id 120252992102480104) inside the live R6 CBO (campaign stays ACTIVE £150/day, unchanged), PAUSED, floor £10/day, US/CA/AU 28-65, purchase goal, advertiser+payer identity 1868951267674263 attached at creation (no Australia warning), dest Page A (?view=offer-a).
4 ads, all PAUSED, copy = EXACT L1_Dec copy/headline/description (so image is the only variable vs C6_A_L1Dec, V1 photo): C7_A_I1Circle (V1 photo + red hand-drawn circle on the board + handwritten "No app. No sound."), C7_A_I2Definition (plain cream card "Glow time (gloh . tym) noun ... Why the tablet keeps winning at 5:40 pm"), C7_A_I3Diagram (hand-drawn Tablet "plays AT them" vs Glowling "lights up what THEY draw", "Swap the glow."), C7_A_I4Headline (generated kitchen scene: tablet face-down beside the lit board, headline "Why the iPad loses at 5:40 pm"). Files: ads/iterations/wave1/. Read-back: 0 problems; ads show IN_PROCESS (Meta review).
Notes: I4 scene is AI-generated with no people and the real board (stand and lean checked against the references); I1 reuses the V1 photo (existing AI-generated person; provenance risk as before). Floors now total £60/day of the £150 CBO (6 cells x £10) until removed (Dec 6 job). Reads when launched: kill at £25 with 0 ATC and >= 12 clicks; advance at £50 with >= 4 ATC and >= 1 IC; no purchase calls before £150/arm; compare against C6_A_L1Dec.

## 2026-12-04 — C7 image wave rebuilt + overview sheet
- Old 4 C7 ads (I1Circle, I2Definition, I3Diagram, I4Headline) could not be edited (Meta transient code 2); left PAUSED, retired, NEVER switch on.
- New PAUSED ads in R6_C7_ImageWave1 (adset 120252992102480104): P2TwoGlows 120252992277930104, G1PainCard 120252992276390104, I3WhyIpadWins 120252992277060104, I1CircleXmas 120252992276130104, G2LedgerCard 120252992200590104. Same L1_Dec copy + PDP A link. Ad set PAUSED (verified). Awaiting "launch".
- Persona images done (6/6) in ads/iterations/raw/persona_*.png; ad set NOT built yet.
- Overview sheet: ads/iterations/wave1/EVERYTHING_IN_META_20261204.png (15 live ads C1–C6).

## 2026-12-04 — B1 "IT WAS NEVER THE TOYS" (Barbie-ad adaptation), image only, NOT in Meta
- ads/iterations/brick/B1_never_the_toys.png. Generic stud-free brick-style toy figure (no LEGO name/logo/stud). Left: drained zombie-like face + glowing tablet, "6 TOYS, SAME 5:40 PM IPAD". Right: cheerful figure drawing on glowing board, "1 GLOW HE MAKES HIMSELF". CTA "SWAP THE GLOW". "6 toys" illustrative, not a stat.
- Raw gens: raw/raw2/raw3 in same folder. Awaiting user review before any Meta build.
- B1c (ads/iterations/brick/B1c_never_the_toys.png): bigger label chips, red hand-drawn circle on left face, CTA "CHRISTMAS SALE · BUY 2, GET 1 FREE →" (true seasonal label only, no countdown/scarcity). Still NOT in Meta.
- B1d (ads/iterations/brick/B1d_never_the_toys.png): B1c + five small illustrative cogs above/around the right figure's head (thinking/cognition). Still NOT in Meta.
- B1 BUILT in Meta (PAUSED): ad C7_A_B1NeverTheToys id 120252992562960104, creative 1129821433151476, in R6_C7_ImageWave1 (adset 120252992102480104, PAUSED). Image = B1d. Copy/headline/description = exact L1_Dec (verified identical), link PDP A offer-a, CTA SHOP_NOW, UTM tags. C7 now has 6 final ads (P2, G1, G2, I3b, I1Xmas, B1). Nothing launched; awaiting "launch".

## 2026-12-04 — Persona ad set built (PAUSED) + advertiser/payer audit
- R6_C8_PersonaWave ad set 120252992655620104 in CBO 120252959336660104: PAUSED, floor £10/day, US/CA/AU 28–65, purchase goal, identity 1868951267674263 attached as beneficiary+payer.
- 6 PAUSED ads, same L1_Dec copy/headline/description (verified identical), PDP A offer-a, Page 1508787922308138: C8_A_PersonaBlonde 120252992658970104, Redhead 120252992660680104, BlackWoman 120252992662690104, AsianWoman 120252992664290104, Latina 120252992665640104, Dad 120252992666750104. Images: ads/iterations/persona/P_*.png (1080x1350, from persona_*.png). Control = live C6_A_L1Dec.
- Advertiser audit across all 46 account ad sets: 8 R6 ad sets (C1–C8) already correct; 38 older paused R1–R5/A1–A5 ad sets had none (4 carried the Australia "without verified identities" warning). Set beneficiary+payer=1868951267674263 on all 38 (additive only, statuses untouched, all still paused). Re-audit: 0 unset, 0 issues_info, no non-R6 ad set active.
- Persona images are AI-generated people: possible AI-content label by Meta.

## 2026-12-05 — Vox videos pushed + image/persona waves LAUNCHED (user: "go ahead and push those ... activate any ads that are waiting in that cbo")
- 5 videos (renders/glowling_vox3_V1..V5) uploaded (video ids 2227921798068713, 1467764311489639, 1788413478886203, 1724577402576111, 1679766503601514). New ad set R6_C9_VoxVideo 120252994306820104 in CBO 120252959336660104 (cloned C7 targeting US/CA/AU 28-65, purchase goal, floor GBP 10/day, advertiser+payer identity 1868951267674263). Ads C9_A_VoxV1_L1Faithful 120252994307450104, V2_L1ThirdPerson 120252994308180104, V3_SetupOnly 120252994308580104, V4_HeadsUp 120252994309600104, V5_NumberFirst 120252994310750104. Copy = exact L1_Dec primary text/headline/description, PDP A offer-a, SHOP_NOW, UTMs.
- Enhancements: every new creative has all 83 Advantage+ creative features OPT_OUT and multi-advertiser ads (contextual_multi_ads) OPT_OUT, verified by read-back.
- The older C7/C8 creatives had all 83 features off but no multi-advertiser opt-out set, so 12 were recreated with the opt-out as *_v2 ads (C7_A_I3WhyIpadWins_v3 replaces the I3 ad stuck on Meta "Ad processing error"). Originals and the 4 retired C7 ads stay PAUSED (never switch on).
- Activated: ad sets C7, C8, C9 + 17 new ads. Read-back: 9 ad sets ACTIVE, identity attached on all, no issues; 32 active ads (new ones PENDING_REVIEW). CBO budget unchanged at GBP 150/day; floors now 8 x GBP 10 = GBP 80 committed.
- Live C1-C6 ads also lack an explicit multi-advertiser opt-out (not changed: replacing live ads resets learning; flagged to user).

## 2026-12-05 — Paused (user: "Pause")
- C3_A_FreeShipFS2: GBP 159 lifetime in CBO, 1 purchase, ROAS 0.34 (fails purchase rule).
- C4_E_OfferEProven: GBP 34.39, 13 clicks, 0 ATC (kill rule).
Their ad sets stay live with their other ads (C3: FreeShipProven; C4: OrigO2). See ads/reads/read-20261205-cbo.md.

## 2026-12-05 18:00 UTC — Australia check (scheduled, read-only)
- All 9 R6 CBO ad sets (C1-C9): issues_info empty; the "Universal regulation ads targeting regulated countries (Australia) without verified identities" warning has cleared.
- Australia is delivering: Dec 3-5 GBP 12.94, 209 impressions, 8 clicks, 2 ATC, 0 purchases (159 of those impressions today, GBP 8.56). CA GBP 44.22 / 1 purchase; US GBP 336.15 / 6 purchases (Meta-attributed). No targeting changed.

## 2026-12-06 16:00 UTC — Day-3 read (scheduled); floors NOT yet removed (awaiting user confirmation)
- CBO Dec 3-6 (Meta): GBP 531.96, 312 clicks, 105 ATC, 18 IC, 9 purchases, GBP 512.20, ROAS 0.96. Account total spend GBP 602.11.
- Per cell ROAS: C3 0.82 (GBP 199; FS2 paused yesterday), C6 2.26 (66), C5 listicle 1.02 (53; Meta now counts 1 of the 2 Shopify listicle orders), C4 1.41 (50), C2 0.00 (49), C1 0.55 (49), C8 persona 0.00 (26), C7 image wave 2.16 (23; I1CircleXmas_v2 1 purchase), C9 video 0.00 (17).
- Yesterday Dec 5 CBO ROAS 1.83 (GBP 127); today so far 0.72 (GBP 104).
- Shopify reconciliation not possible: the Shopify connector is currently connected to a different store ("Orava", rme0i0-sa.myshopify.com), not Glowling. Did not switch stores.
- Floors: C1-C5 still GBP 10/day (plus C7-C9 GBP 10 since Dec 5). Recommendation: remove C1-C5 floors now, keep C7-C9 floors until Dec 8.

## 2026-12-06 ~17:20 UTC — Floors removed on C1-C5 (user: "Yes go")
- daily_min_spend_target cleared on R6_C1_Kids_PageA, R6_C2_Kids_PageE, R6_C3_FreeShip_PageA, R6_C4_Original_PageE, R6_C5_Listicle (read-back: none). C6 never had one.
- Kept GBP 10/day floors on R6_C7_ImageWave1, R6_C8_PersonaWave, R6_C9_VoxVideo until their day-3 read (check-in scheduled 2026-12-08 16:05 UTC; no change without user approval).
- CBO budget unchanged GBP 150/day. Read at the time: CBO Dec 3-6 GBP 542.67, 10 purchases, ROAS 1.06; today 1.21.

## 2026-12-06 evening — consolidation + new cells (user: "Go"; see ads/reads/read-20261206-winners-and-duplicates.md)
- Paused duplicates: C6_A_L1Dec (same image+copy as the proof-stack post running as C6_A_OldL1) and C5_LST_OrigH1 (same image+copy, 0 ATC).
- New R6_C10_NeonPillsDec 120253018353120104 (28-65): C10_A_RedPillDec, C10_A_WhitePillDec = December versions of the BF red-pill (lifetime CPA £16.64, ROAS 3.61) and black-neon (CPA £19.25, ROAS 2.89) images, built from BF_img2_nobf_base.jpg with a "Christmas Sale" pill only (no Black Friday/Cyber Monday wording, no deadline). L1 copy, PDP A.
- New R6_C11_Age55_64 120253018353880104 (ages 55-64 only; lifetime 55-64 ROAS 1.98 vs 65+ 1.42): C11_A_ProofStackPost (post ..._122109282501557480, the all-time winner with its social proof), C11_A_KidsPost (..._122109430941557480), C11_A_FreeShipPost (..._122108910015557480), C11_A_RedPillDec.
- Both ad sets: identity 1868951267674263 advertiser+payer, floor £10/day, purchase goal, US/CA/AU. All 6 creatives: 83 enhancements OPT_OUT + multi-advertiser ads OPT_OUT (read back). Activated.
- Scaling to cost cap stays deferred until ~100 purchases.

## 2026-12-07 — Website urgency + low-stock (user: website only, incl. limited-stock banner in side cart)
- Snippet: pdp/glowling/08-urgency-lowstock-PASTE.liquid (paste once as a Custom Liquid section in the Footer group). Changes: top bar -> "Christmas Sale ends soon · Low stock · Buy 2, Get 1 FREE"; offer box gets "Ends soon · Stock is low"; side cart gets a red "Low stock — order now / Christmas Sale ends soon. Stock is limited, so secure yours while it lasts." banner under the header. No ads changed.
- Tested by injecting into the live offer-a page (Playwright): all three render; preview pdp/glowling/preview-urgency-lowstock.png. Not yet pasted live (theme edits are pasted by the user; Shopify connector is on another store).
- Claims: "low stock" supplier-confirmed (user to keep proof); "ends soon" = sale must actually end by Christmas. No countdown, no delivery promise.
- LIVE 2026-12-07: user pasted the snippet in the Footer. Verified on A (offer-a), B (offer-b), E (clone, £34.99) and default: bar text, offer-box line and side-cart banner all present, one copy each (no duplicates). Screenshot: pdp/glowling/LIVE-check-urgency-20261207.png.

## 2026-12-08 — Video cell floor removed (user: "Remove floor of video cell")
- R6_C9_VoxVideo daily_min_spend_target cleared (was GBP 10/day). Cell data at the time: GBP 34 spent, 11 clicks, 0 ATC, 0 purchases since Dec 5. Ad set and ads stay ACTIVE (Meta can still serve them; nothing paused).
- Floors still on: C7 ImageWave1, C8 PersonaWave, C10 NeonPillsDec, C11 Age55_64 (GBP 10/day each). CBO budget unchanged GBP 150/day. Day-3 check 2026-12-08 16:05 UTC still scheduled.

## 2026-12-08 16:05 UTC — Day-3 check (scheduled); NO changes made, awaiting user
- CBO since Dec 3: GBP 854.95, 19 purchases, GBP 1,041.49, ROAS 1.22, CPA GBP 45.00. Dec 7: ROAS 2.31 (ATC->IC 43%). Dec 8 so far (11am ET): GBP 86.06, 0 purchases, 18 ATC / 3 IC.
- C7 ImageWave1 (since Dec 5): GBP 58.12 / 19 ATC / 5 IC / 3 purch / ROAS 2.58 -> advance rule met (I1CircleXmas_v2 GBP 57 / 3 purch / 2.61).
- C8 PersonaWave: GBP 67.64 / 14 ATC / 3 IC / 2 purch / ROAS 1.41 -> advance rule met (Latina GBP 52 / 2 purch / 1.83; Blonde GBP 6).
- C9 VoxVideo: GBP 34.51 / 12 clicks / 0 ATC / 0 purch -> KILL rule hit (GBP 25, 0 ATC, >=12 clicks). Floor already removed Dec 8.
- C10 NeonPillsDec (day 2): GBP 34.90 / 10 ATC / 4 IC / 2 purch / ROAS 3.10. C11 Age55_64 (day 2): GBP 35.83 / 4 ATC / 2 IC / 1 purch / 0.68; ProofStackPost 4 clicks 0 ATC.
- Age since Dec 5 (CBO): 55-64 GBP 159 / 8 purch / 2.76; 65+ GBP 350 / 5 / 0.71; 45-54 GBP 30 / 2 / 4.87.
- Proposed (not done): pause C9; remove floors on C7 and C8; keep C10/C11 floors to Dec 9.

## 2026-12-08 night — Lever 1: money behind the proven post + 55-64 (user: "Do 1 and 2 and leave 3")
- New ad set R6_C12_ProofStackPost 120253057168360104 (ages 28-65, US/CA/AU, purchase goal, identity attached, floor GBP 10/day) with one ad C12_A_ProofStackPost 120253057168790104 = the all-time winning L1 post 1508787922308138_122109282501557480 (existing post, so its likes/comments/social proof carry; 83 enhancements + multi-advertiser OPT_OUT). Reason: that post produced 11 of the last 60 orders in 3 days at ~GBP 22 per order but received only GBP 17 in the R6 CBO.
- C11 Age55_64 floor GBP 10 -> 25/day (55-64: GBP 219 / 10 purchases / GBP 22 each vs 65+ GBP 519 / 5 / GBP 104, Meta Dec 4-8).
- Paused C6_A_OldL1 (same post, different ad set; fragmenting spend; C12 now carries it).
- Floors now: C7 10, C8 10, C10 10, C11 25, C12 10 = GBP 65 of the GBP 150 CBO budget (43%); CBO budget unchanged. Meta rejected activation at C12 floor 25 and 20 and 15 (error 1885648 'Minimum spend limit is higher than campaign budget'); it accepted 10. C12 ACTIVE, ad ACTIVE, no issues. Review 2026-12-11: if C12 has spent ~GBP 75 with ROAS < ~1.0 / no purchases, cut its floor; if CPA < GBP 31, keep.
- Not done (decision pending): capping age at 64 on the weak cells (65+ took 67% of spend at ROAS 0.71).

## 2026-12-08 night — Lever 2: express wallets in the side cart (website only, not live yet)
- New snippet pdp/glowling/09-sidecart-wallets-PASTE.liquid (Footer Custom Liquid, paste once, like snippet 08). Adds an "Express checkout" row (Shop Pay / PayPal / Google Pay; Apple Pay on Apple devices) above "Checkout securely", with an "or" divider. Buttons are Shopify's own, fetched from the theme cart-drawer section so they always match the current cart; hidden when the cart is empty; if the fetch fails nothing shows and Checkout securely is unchanged. No ad changes; no claims added.
- Why: 78% of last 60 orders were wallet-paid (Shop Pay 78 / Apple 7 / PayPal 3 / typed card 12) but the side cart only offered the full checkout path.
- Tested on live offer-a by injecting the snippet (Playwright, mobile 390 and desktop 1280): empty cart hidden -> add to cart shows wallets (3 iframes) -> qty change refreshes -> emptied hides; one container only; no JS errors; Checkout button still enabled. Previews: pdp/glowling/preview-sidecart-wallets-{mobile,desktop}.png. No payment was made.
- Not tested: a real wallet payment (would create an order). After the user pastes it: re-run ads/tools/checkout_flow_test.js and watch wallet-paid share and ATC->IC for 2 days.
- Lever 3 (delivery dates off + honest delivery line) deliberately left for the user to decide.

## 2026-12-08 night — Lever 2 LIVE and verified
- User pasted snippet 09 as a second Footer Custom Liquid (urgency snippet 08 kept) and saved. Live check on offer-a, mobile 390 and desktop 1280: #gw-wallets present once, visible, Shopify wallet iframes loaded, urgency banner still present once, Checkout securely enabled, no JS errors. Mobile screenshot shows Shop Pay + PayPal + Google Pay (the theme editor preview only showed Shop Pay; editor limitation).
- Five-region checkout test (US/CA/AU/NZ/GB) after paste: 13 of 14 checks pass in every region (PDP add to cart, side cart, checkout reached, shipping shown, currency, express wallets, card fields, pay button, no errors/JS errors/failed requests). The only FAIL is no_delivery_date_on_shipping, which is the known lever-3 item (dates still on by user's choice: US/CA/GB "Thu 17 Dec-Thu 24 Dec", NZ "Fri 18 Dec-Tue 29 Dec").
- Watch (2 days, to Dec 10): wallet-paid share of orders, ATC->IC rate, sessions->orders (human-only). Baseline human-only funnel Dec 4-8: 13.1% -> 59% -> 45%.

## 2026-12-09 — Day-3 decisions executed (user: "Yes go")
- Data (Meta): CBO since Dec 3 GBP 1,040 / 23 purch / GBP 1,230 / ROAS 1.18. Dec 8 GBP 161 / 2 purch / ROAS 0.50. Dec 9 so far GBP 110 / 2 purch / ROAS 0.98.
- Lifetime: C10 NeonPillsDec GBP 53.88, 2 purch, rev 108 (ROAS 2.0); C11 Age55_64 GBP 65.32, 1 purch, rev 24 (0.37); C8 PersonaWave GBP 89.32, 2 purch, rev 95 (1.07); C9 VoxVideo GBP 34.51, 0 purch.
- Done: floors on C10, C11, C8 set to 0 (removed). C9 VoxVideo ad set PAUSED (kill rule; was barely serving). Floors remaining: C7 ImageWave1 GBP 10, C12 ProofStackPost GBP 10 (GBP 20 of 150). CBO budget unchanged. No ads deleted.
- Not done: age cap at 64 (decision pending).

## 2026-12-09 — Creative review + snipe drafts (user: "go deeper not wider" on the winner)
- Review: ads/teardown/CREATIVE-REVIEW-snipe-20261209.md. Key finding: L1_Iter_Cast_WomanKids (identical copy/offer/destination to the control, only the image = woman + two boys) made 5 purchases on GBP 74 Dec 1-3 (GBP 15 each) vs control 3 on GBP 172 Dec 1-2 (GBP 57); its ad set was paused Dec 3 and the same post (C1_A_KidsH1) has been starved in CBO (GBP 24 total since).
- BUILT PAUSED (nothing spends yet): R6_C13_KidsImagePost 120253071780230104 / ad C13_A_KidsPost 120253071780990104 (existing kids post 1508787922308138_122109430941557480, creative 2152656976125077); R6_C14_KidsNumberHook 120253071781820104 / ad C14_A_KidsNumberHook 120253071782670104 (new post 1508787922308138_122113470243557480, creative 1835809454201007). Floors GBP 15 each; ages 28-65 US/CA/AU, identity attached, 83 enhancements + multi-advertiser OPT_OUT, same targeting/attribution as C12 (verified identical). C14 differs from C13 only in the opening paragraph and one reworded repeated paragraph; read back: no "Cyber"/"Black Friday"/"included", "sold separately" kept.
- Rejected: reusing the old S2 number-hook ad (it said markers included and "Black Friday through Cyber Monday").
- To do at activation (needs user OK): activate C13/C14 ad sets, raise C12 floor 10 -> 15 (equal floors), pause C1_A_KidsH1 (same post as C13, duplicate).
- Abandoned checkouts (Shopify, since Dec 2): 16 total, 4 real (12 are my test runs with example.com emails), 1 of 4 got a recovery email (sent about 10 h after). Setting to check in admin (not readable via API): abandoned checkout email on, delay, and whether it goes to everyone or only subscribers.

## 2026-12-09 — ACTIVATED (user: "Activate")
- R6_C13_KidsImagePost and R6_C14_KidsNumberHook ad sets ACTIVE (floor GBP 15 each) with their ads C13_A_KidsPost / C14_A_KidsNumberHook set ACTIVE; C12 floor raised GBP 10 -> 15 (equal floors); C1_A_KidsH1 PAUSED (same post as C13). CBO budget unchanged GBP 150/day. Floors now: C7 10 + C12 15 + C13 15 + C14 15 = GBP 55.
- Reads: kill at GBP 25 with 0 ATC; advance at GBP 50 with 4+ ATC and 1+ IC; no purchase calls before GBP 150/arm. First look Dec 11-12.

## 2026-12-09 — Floors dropped to GBP 5 (user: "Drop minimum spend to like £5")
- C7, C12, C13, C14 daily_min_spend_target all set to GBP 5 (were 10/15/15/15). Total floors GBP 20 of 150. CBO budget unchanged.

## 2026-12-13 — Test floors up, dead cells paused (user: "Go")
- Data (Meta): since Dec 3 GBP 1,604 / 35 purch / GBP 1,827 / ROAS 1.14. Last 3 days GBP 390 / 11 purch / ROAS about 1.4 (Dec 11 1.22, Dec 12 1.80, Dec 13 so far 1.19). Dec 10 was the low (ROAS 0.38, 9 ATC). Snipe arms all-time: C12 GBP 70 / 2 purch; C13 GBP 29 / 0; C14 GBP 22 / 0 (too small to judge).
- Done: floors C12, C13, C14 set to GBP 15/day (equal; C7 stays 5) until Dec 17, then back to 5. Ad sets C1_Kids_PageA, C2_Kids_PageE, C5_Listicle, C11_Age55_64 PAUSED (each under GBP 15 in 3 days, 0 purchases; C1/C2/C5 duplicate the kids-image post now tested in C13). C4 and C10 kept. CBO budget unchanged GBP 150/day.
- Decision gate Dec 17: 7-day ROAS under 1.5 -> cut budget to about GBP 100 and drop weak cells; 1.8+ for two days -> discuss scaling.
- Shopify connector currently points at Gemuloops (not Glowling); order cross-check skipped. Needs the user to re-auth to Glowling.

## 2026-12-14 — Scale C7_A_I1CircleXmas_v2 (user: "Just 1")
- Ad 120252994318720104 (post 1508787922308138_122111485779557480, in R6_C7_ImageWave1): lifetime GBP 178 / 9 purch / GBP 464 / ROAS 2.61 / CPA GBP 20; reach 2,134, frequency 1.27. 4 of 9 purchases on Dec 13 (GBP 37, ROAS 5.6); excluding that day about GBP 141 / 5 purch / ROAS 1.8. Same photo + same L1 body without the circle/"No app. No sound."/Christmas Sale pill (C12) did ROAS 0.75 on GBP 79 over Dec 8-14 vs 2.37 for C7 (best single-variable difference so far). Ages: 55-64 5 purch / GBP 42; 65+ 4 / GBP 118. CA+AU 5 purch / GBP 43, US 4 / GBP 134. Shopify cross-check not possible (connector on another store).
- Done: C7 daily_min_spend_target GBP 5 -> GBP 30. CBO budget unchanged GBP 150/day (rule: no raise until blended ROAS >= 1.8 for 2 days; last 4 days 1.42). C3 cap NOT applied (user: just step 1).
- Watch 3 days (to Dec 17): keep if ROAS > 1.8 and cost/purchase < GBP 31; drop floor back to GBP 5 if ROAS < 1.5. Next snipe: one variable on the circle ad after the Dec 17 read.

## 2026-12-15 — Price + evergreen-pill launch (user: "go")
- Basis: ads/plans/TEST-HISTORY-and-LEARNINGS-20261215.md and SCALE-PLAN-v2-20261215.md. R4 offer test (Dec 1-3): page E (+14%) 5 purchases/GBP 149 (ROAS 2.01) vs A control 1/GBP 110 (0.24); E break-even ROAS 1.62 vs 1.76.
- BUILT and ACTIVATED (read back; ads PENDING_REVIEW at the end of the run):
  * R6_C15_CircleOnPageE 120253150921440104 / ad C15_E_CircleXmas_79 120253150921880104 (creative 2150900955789924): C7 circle ad (same image hash c4370579, Christmas pill) with link -> glowling-led-drawing-board-1 (page E, $39.99 board; US 3 boards $79.98) and the copy's price line changed $69.98 -> $79.98 (the ONLY copy change, diff-verified). Floor GBP 15.
  * R6_C16_CircleFreeShipPill 120253150922060104 / ad C16_A_CircleFreeShipPill 120253150922250104 (creative 1128399620023109, new image hash b816d445..., file ads/iterations/dec15/I1_circle_freeship_pill.png): C7 circle on the V1 photo with the red pill "Free shipping / Only on our website" instead of "Christmas Sale"; copy, link (offer-a), price identical to C7. Floor GBP 12 (Meta rejected GBP 15: combined minimum limit about GBP 72-75).
  * Both: US/CA/AU 28-65, purchase goal, identity 1868951267674263, 83 enhancements + multi-advertiser OPT_OUT, targeting/attribution identical to C7 (verified).
- Control: C7_A_I1CircleXmas_v2 (page A, Christmas pill, price $69.98), floor GBP 30.
- PAUSED: R6_C12_ProofStackPost (GBP 99 / 2 purch / ROAS 0.60) and R6_C13_KidsImagePost (GBP 54 / 0 purch). C14 number-hook kept at GBP 15.
- Floors now: C7 30 + C14 15 + C15 15 + C16 12 = GBP 72 of GBP 150. CBO budget unchanged.
- Reads: kill at GBP 25 / 0 ATC; advance at GBP 50 with 4+ ATC and 1+ IC; no purchase calls before GBP 150 per arm. First look Dec 18-19. Compare C15 vs C7 on profit per purchase at each page's break-even (E 1.62, A 1.76) and Shopify revenue per session. If E holds, move every ad to E pricing.
- User-only items still open: turn off Shopify delivery dates; abandoned-checkout email to about 1 hour for everyone; New Year real-deadline decision.

## 2026-12-15 — Price curve: page F built (Shopify connector re-authorised to Glowling)
- Shopify (store x5a9bu-97, verified): duplicated the hidden E clone into product 11748709335367, handle glowling-led-drawing-board-2, variant 56402566381895, ACTIVE, published to both channels, SEO-hidden, tracking off, inventory CONTINUE, template suffix offer-f. Description rewritten (markers sold separately, not suitable under 3; the E clone's description still lists 8 markers in the box: fix later).
- Prices (3-pack with Buy 2 Get 1 FREE): US $44.99 board / $89.98 for 3, CA 55.99, AU 61.99, NZ 70.99, UK base 38.99 (E: 39.99 / 49.99 / 54.99 / 62.99 / 34.99; A: 34.99 US). Price lists read back from the API. Live cart test US: 3 boards = $89.98 (2 paid + 1 free). CA/AU cart test could not be completed (store returned 429 to automated requests from this environment).
- New automatic discount "Buy 2, Get 1 FREE.." (gid DiscountAutomaticNode/1947941142855): buy 2 get 1 at 100% off, scoped to product 11748709335367 only, starts 2026-12-15, no end, combines with nothing, all customers (copied from the E discount).
- Page file: pdp/glowling/PDP-F-price-december.html and PDP-F-offer-f-COPY-THIS.txt = PDP-E with only 3 lines changed (handle, variant id, fallback prices). NOT live: user must create template offer-f and paste it. Until then the F URL renders the default page.
- Meta (PAUSED, read back): R6_C17_CircleOnPageF 120253152281500104 / ad C17_F_CircleXmas_89 120253152282690104 (creative 2386312258875377): C7 circle ad with link -> board-2 and copy price $89.98 for three. Floor GBP 20 set but not activated: Meta's combined-floor limit is about GBP 72; to launch: pause C14 and C16, set C7 to GBP 20, C15 to GBP 20 (arms A / E / F at GBP 20 each).
- Decision rule: adopt the highest price whose add-to-cart, checkout and order rates per click stay within the tolerance of A (E 20%, F 33% fewer orders gives equal profit). Read Dec 19-20 on Shopify revenue per session.

## 2026-12-15 — Page F verified live (user pasted template offer-f)
- User pasted PDP-F into new template offer-f. Verified on the ad URL (/products/glowling-led-drawing-board-2), mobile: 3 boards (Buy 2 Get 1 FREE) = US $89.98 (board $44.99), CA $111.98, AU $123.98; add to cart posts the F variant; drawer shows 2 paid + 1 free + free tracing book. The user's own screenshot (UK) shows 1 board GBP 38.99 / 3 boards GBP 77.98.
- Checkout walk US/CA/AU on page F: 13 of 14 checks pass in each (cart, side cart, checkout, wallets, card, currency, no JS errors). Only FAIL = delivery dates on shipping, still enabled and now "Standard Wed 23 Dec - Mon 4 Jan" (window spans Christmas and into January).
- Test run created 3 more abandoned test checkouts (example.com emails).
- Not launched yet: C17 (page F) paused; C14/C16 not yet paused; floors not yet rebalanced (needs user go).

## 2026-12-15 — PRICE CURVE LAUNCHED (user: "go launch the three arms")
- Three arms of the SAME circle ad (identical image c4370579, copy, headline, targeting, identity), differing only in landing page and the price line in the copy:
  * A control: C7_A_I1CircleXmas_v2 (page A, $69.98 for three) in R6_C7_ImageWave1.
  * E: C15_E_CircleXmas_79 (page E, $79.98) in R6_C15_CircleOnPageE.
  * F: C17_F_CircleXmas_89 (page F, $89.98) in R6_C17_CircleOnPageF.
- Floors: all three GBP 15/day (equal). Meta rejected C17 activation at GBP 20 and 18 each (combined-minimum error 1885648) and accepted 15; C7 therefore dropped from GBP 30 to GBP 15. Paused C14_KidsNumberHook and C16_CircleFreeShipPill. CBO budget unchanged GBP 150/day; other active cells (C3, C4, C6, C8, C10) have no floor.
- Read-back: C7, C15, C17 ad sets and ads all ACTIVE, no issues. C12, C13 already paused.
- Decision rule (written before the data): read Dec 19-20 on Shopify revenue per session plus Meta add-to-cart / checkout / purchase per link click. Adopt the highest price whose orders per click stay within tolerance of A (E can lose 20% of orders, F 33%, for equal profit per order). Kill an arm at GBP 25 with 0 ATC; no purchase-based verdict before about GBP 150 per arm; expect a directional read only.
- Still open for the user: Shopify delivery dates (window now Wed 23 Dec - Mon 4 Jan), abandoned-checkout email timing, E clone product description (lists 8 markers in the box).

## 2026-12-15 — Competitor-style creatives built as PAUSED drafts in Meta (user: "yes build the paused Meta drafts")
- Source files: ads/video/dec15/supplier_clip_voice_{tiffany,mark}.mp4 (Revana: ElevenLabs v4 voice-over + edit), ads/iterations/dec15/gift_boxes_snow_two_hands.jpg, meme_ipad_540_v1.jpg. Plan/costs: ads/video/dec15/PLAN-revana-creatives-20261215.md (Revana spend about $1.0 total, balance about $6.0).
- Meta (all PAUSED, no floors set yet): R6_C18_CompetitorStatics 120253152716980104 with C18_A_GiftBoxesTwoHands 120253152717610104 and C18_A_MemeIpad540 120253152717940104; R6_C19_SupplierVideos 120253152718220104 with C19_A_SupplierVidTiffany 120253152719090104 and C19_A_SupplierVidMark 120253152719390104. Videos 2046056306028704 / 1158561550220420 (processed, 20.8 s).
- Same as the control: copy (L1 body, price $69.98 for three), headline "The toy that doesn't go in the garage", description, page A (offer-a) link and CTA, UTM tags, US/CA/AU 28-65, purchase goal, identity attached, 83 enhancements + multi-advertiser OPT_OUT. Only the creative differs.
- NOT launched: floors are full with the A/E/F price test (combined-minimum limit); launch after the Dec 19-20 read or in place of an arm. Open checks: supplier clip board vs ours (orange LED strip), AI-drawn box text on the gift photo, possible AI label.

## 2026-12-15 — C18 statics and C19 supplier videos LAUNCHED (user: Lydia confirmed the clip is our board, "launch the drafts")
- Activated R6_C18_CompetitorStatics (gift photo two-hands, meme v1) and R6_C19_SupplierVideos (Tiffany and Mark voice cuts), floor GBP 5/day each; the four ads ACTIVE (IN_PROCESS review at read-back, no issues). Meta accepted floors totalling GBP 55 (C7/C15/C17 at 15 each + C18/C19 at 5 each), so the earlier GBP 45-54 limit guess was wrong.
- CBO budget unchanged GBP 150/day. Floors now committed GBP 55; remaining cells (C3, C4, C6, C8, C10) have none.
- Read rules: kill an ad at GBP 25 with 0 ATC; advance at GBP 50 with 4+ ATC and 1+ IC; no purchase calls before GBP 150/arm. Compare against C7 (control creative, page A). With only GBP 5/day guaranteed each, expect a thin sample; first look Dec 18-19.
- Confirmed with the supplier: the clip shows our board.

## 2026-12-15 — Delivery estimates turned OFF by the user (verified)
- Admin screenshot: Settings > Shipping and delivery > Delivery estimates = Off. API: deliveryPromiseSettings.deliveryDatesEnabled = false.
- Checkout test US/CA/AU on page F: 14 of 14 checks pass in each region (the "no delivery date on shipping" check now passes). 
- NEW FINDING: checkout now shows "Standard 5 to 10 business days FREE" in US/CA/AU, and the admin Shipping page shows the US rate as "Free shipping (5 to 10 business days)". The API (deliveryProfile General profile) says the rate names are plain "Free shipping" with no description, so the text comes from a market-level delivery-time setting not visible through the API. 5-10 business days is shorter than the supplier's real 10-18 days: it is a live, optimistic delivery promise. Needs the user to edit the rate in admin (remove the estimate or set an honest range confirmed by Lydia), then re-test.

## 2026-12-16 — Bid-cap pilot built PAUSED (user: "Go but don't cut down budget of main test CBO")
- Source: user's two videos (creator running bid/cost caps for profit; second on direct-response angles) plus Common Thread cost-control study and Optimizer guide. Sources are creator/agency claims; independent data showed cost caps landing about 140% of target and bid caps about 123% (small sample), so the pilot uses a BID cap and cross-checks Shopify daily.
- New campaign Glowling_R7_BidCap_Pilot 120253173176170104 (OUTCOME_SALES, ad set budgets) with ad set R7_BidCap30_ProvenCreatives 120253173177810104: daily budget GBP 50, bid strategy LOWEST_COST_WITH_BID_CAP, bid cap GBP 30, purchase optimisation, US/CA/AU 28-65, identity attached, same targeting/attribution as C7. Ads (existing posts, so likes/comments carry; 83 enhancements + multi-advertiser OPT_OUT): R7_A_CircleXmas_post 120253173178950104 (post 1508787922308138_122111485779557480) and R7_A_FreeShipProven_post 120253173179700104 (post ..._122108910015557480). Page A (offer-a). All PAUSED.
- Main test CBO R6 left at GBP 150/day (user instruction); the pilot would ADD up to GBP 50/day if activated (exposure about GBP 200/day).
- Cap logic: break-even cost per purchase about GBP 31 on page A (about GBP 38 on E, about GBP 46 on F, because the higher price pays for a higher bid); cap GBP 30 is at break-even. Expect delivery to be thin or zero if Meta cannot find purchases at that price: that is information. If E/F wins, raise the cap to about 38/46 and move the ads to that page.
- Read rules: daily cross-check with Shopify orders; judge on cost per purchase and spend, not ROAS alone for the first 3 days; pause if it spends GBP 40 with 0 add-to-cart.
- 2026-12-16: pilot bid cap changed GBP 30 -> GBP 31 (user: "Ok 31"; equals the page A break-even cost per purchase of about GBP 31). Still PAUSED; R6 CBO unchanged at GBP 150/day.
- 2026-12-16: R7 bid-cap pilot ACTIVATED (user: "Activate"): campaign, ad set (GBP 50/day, bid cap GBP 31) and both ads. R6 CBO unchanged at GBP 150/day, so total exposure is up to about GBP 200/day. Read daily against Shopify; pause if it spends GBP 40 with 0 add-to-cart.

## 2026-12-16 — Ad-level read and two pauses (user: "Pause both")
- Ad-level view since Dec 3 (R6 CBO, 48 ads, GBP 2,051): all ads ROAS 1.25 / CPA GBP 43; ads with 1+ purchase ROAS 1.56; the two carriers C3_A_FreeShipProven (GBP 542, 17 purchases, 1.77) + C7_A_I1CircleXmas_v2 (GBP 256, 11, 2.24) = GBP 798, 28 of 48 purchases, ROAS about 1.92, CPA about GBP 28.50; all other ads GBP 1,253, 20 purchases, ROAS 0.82, CPA GBP 63. Zero-purchase ads GBP 408 (20% of spend), mostly already paused. Caveat: post-hoc winner selection flatters; persistence over 14 days and the Black Friday history is the real evidence.
- Page F (C17, $89.98): GBP 33 spent, 18 link clicks, 0 add-to-carts in Meta (kill rule: GBP 25 with 0 ATC); Shopify human sessions since Dec 15: page A 131 sessions / 27 carts (21%) / 8 completed; page F 20 / 1 (5%) / 0; page E 12 / 2 (17%) / 1 completed.
- PAUSED: ad set R6_C17_CircleOnPageF (and its ad) and ad C6_A_XmasPill (GBP 137, 3 purchases, ROAS 1.04). Nothing deleted; reversible. CBO budget unchanged GBP 150/day; R7 bid-cap pilot unchanged (GBP 38 in first hours, 12 ATC, 0 purchases yet).
- Expected effect: about GBP 25/day moves to other ads; estimated blended ROAS 1.45-1.6 (assumes marginal ROAS 1.2-1.9 on the extra spend). Read Dec 18-19.

## Dec 17 — R7 bid-cap pilot budget £50 → £150/day (user approved)

- Ad set R7_BidCap30_ProvenCreatives (120253173177810104): daily_budget 5000 → 15000. Read-back confirmed 15000, ACTIVE, LOWEST_COST_WITH_BID_CAP, bid_amount 3100 (£31) unchanged.
- Basis: Dec 16 full day R7 £52.6 / 3 purchases / £157.9 rev / ROAS 3.0 / CPA £17.5. Account Dec 15 ROAS 1.89, Dec 16 2.52 (meets ≥1.8 for 2 days rule). R6 main CBO untouched at £150/day.
- Purpose: answer "is it just low spend?" If R7 spends ≥£120/day at CPA ≤£31 → budget-limited, keep stepping up. If it stalls at ~£60–100 → ceiling at this cap with 2 ads; growth = new circle-ad iterations + offer, not budget.
- Safety rule: if 2-day CPA > £31 (ROAS < 1.76), drop back to £50.
- Expected: CPA drifts from £17.5 toward the cap; profit/day ≈ orders × £31 − spend; possible 1-day learning wobble; slight extra overlap with R6 (same 2 ads).
- Read: Dec 19.

## Dec 17 (late) — Protocol 3x ROAS, execution day 1 (user: "go and execute the protocol")

Protocol: ads/plans/PROTOCOL-3X-ROAS-20261217.md. Running now, all in R7 campaign 120253173176170104 (ABO, bid cap £31 per ad set). R6 untouched at £150.

| Cell | Ad set | Budget | One change vs control | Ads |
|---|---|---|---|---|
| A1 age | R7b_Age35-64_BidCap31_ProvenCreatives 120253209000080104 | £50 | ages 35–64 only (control R7 = 28–65+) | same 2 posts (circle 120253209000410104, free-ship 120253209000500104) |
| C-G1 | R7c_CG1_CircleGrandkidPill_BidCap31 120253209008490104 | £40 | pill "One for each grandkid / Buy 2, Get 1 FREE" (control = circle Xmas pill) | 120253209008780104, creative 1488560556800144 |
| C-S1 | R7d_CS1_CircleScreenFreePill_BidCap31 120253209008990104 | £40 | pill "The screen-free hour / Buy 2, Get 1 FREE" | 120253209009180104, creative 1156778653920189 |

- New creatives copy C7 exactly (L1 copy, headline, page A link, all creative features opted out); only the image pill changed. Images: ads/iterations/dec18/.
- All read back ACTIVE. Max added daily budget £130 (bid caps limit actual spend).
- Retargeting (D1) BLOCKED: Meta error 2663, Custom Audiences terms not accepted. User must accept at facebook.com/customaudiences/app/tos/?act=1598462168591762, then I create RT_ATC_IC_30d / RT_SiteVisitors_30d / RT_Purchasers_180d and the retargeting ad set.
- B2 (3-pack price first): paste file pdp/glowling/PDP-A-B2-3pack-price-first-PASTE.txt (source copies updated). Not live until user pastes.
- iPad funnel walk (emulated): page, cart, checkout all work; iPad weakness is audience, not a bug.
- Held to keep ≤3 tests at once: B3 price re-test (Dec 21), A2 US-only (after A1 read), C-G2 grandparent photo (needs Revana quote).
- Reads: A1/C-G1/C-S1 kill/advance at £25/£50; purchase calls at £150 per cell. First look Dec 19.
- Dec 18 00:05 fix: the 3 new ad sets (R7b/R7c/R7d) were missing regional_regulation_identities (AU verified advertiser/payer 1868951267674263), so Meta showed "Partial delivery" (error 3858810, AU blocked). Added; read back clean, no issues. Remember: every new ad set targeting AU needs this field.
- Dec 18: Retargeting live. User created audiences in UI (API blocked by ToS 2663 on the connector identity): RT_ATC_IC_30d 120253209079500104 (AddToCart + InitiateCheckout 30d, Shopify pixel), RT_Purchasers_180d 120253209090890104. Campaign Glowling_R8_Retarget_ABO 120253209092230104, ad set R8_RT_ATC_IC_30d_excl_buyers 120253209092370104 (£15/day, lowest cost, all ages, US/CA/AU, AU identity set, excludes buyers), ads = circle post 120253209092740104 + free-ship post 120253209092950104. Read back ACTIVE, no issues.
- Page A full paste file updated with B2 (pdp/glowling/PDP-A-offer-a-COPY-THIS.txt); repo copy matched live line-for-line except the B2 line.
- Dec 18: C-G2 grandparent cell LIVE. Ad set R7e_CG2_GrandmaPhoto_GLong_BidCap31 120253209224280104 (£40, cap £31, ages 28–65+, US/CA/AU, AU identity set), ad 120253209224420104, creative 1170807382499001. Image: ads/iterations/dec18/grandma/G4b_boy_stand_PICK.jpg (Revana, stand matched to store main photo per user). Copy: G-LONG (400 words, second person) with "ships from China" removed (final text ads/bfcm-statics/g_long_final.txt); headline "One glowing board for each grandkid"; description "Free shipping + tracing book"; page A offer-a. Two variables vs control (photo + copy) by design = angle test. Revana spend Dec 18: $0.32.
- Now 4 tests live (A1, C-G1, C-S1, C-G2): pause the weakest at the Dec 19 read.
- Dec 18 00:50: Creative tests moved out of the bid cap (caps starve new creatives with no history; kill rule already limits downside). New campaign Glowling_R9_CreativeTest_ABO 120253209323570104, lowest cost no cap, £40/day each, same targeting/AU identity, same creatives: R9_CG1_CircleGrandkidPill 120253209323620104, R9_CS1_CircleScreenFreePill 120253209323980104, R9_CG2_GrandmaPhoto_GLong 120253209324320104. Old capped copies R7c/R7d/R7e PAUSED (no spend yet). R7 now = scaling only: pilot £150 + R7b age test £50 (both proven posts, like-for-like). Rule going forward: test in R9 (uncapped ABO, kill rules), scale proven winners in bid cap.

## Dec 18 (23:00 UK) — Dec 17–18 read, no changes made
- Meta token renewed (new Network secret); access OK. Full read: ads/reads/READ-20261218-dec17-18.md.
- Account: Dec 16 £194 / 9 orders / 2.51 → Dec 17 £257 / 4 / 0.86 → Dec 18 £425 / 8 / 1.01. Shopify UTMs match Meta (12 orders).
- R6 £294 / 1 order / 0.19; R7 £199 / 8 / 2.15 (circle 4.46, free-ship 1.32); R9 £158 / 3 / 1.04; R8 £25 / 0; R7b £0.90 (not delivering).
- Proposed to the user (awaiting yes): pause R6 campaign 120252959336660104; move A1 age test from R7b (bid cap) to an uncapped R9 ad set.

## Dec 18 (23:30 UK) — R6 paused, A1 age test moved to R9 (user: "Pause R6 and move A1")
- PAUSED campaign Glowling_R6_Iterate_CBO 120252959336660104 at campaign level (all cells left as they were, nothing deleted). Basis: Dec 17–18 £294 / 1 order / ROAS 0.19, while R7 ran the same two posts at 2.15; account spend went £194 → £425/day with orders flat.
- PAUSED ad set R7b_Age35-64_BidCap31_ProvenCreatives 120253209000080104 (spent £0.90 in a day: 35–64 couldn't win auctions under the £31 cap).
- NEW in R9 (uncapped ABO): ad set R9_A1_Age35-64_ProvenPosts 120253223845530104, £40/day, LOWEST_COST_WITHOUT_CAP, ages 35–64, US/CA/AU, targeting/attribution/pixel copied from R7b, AU identity 1868951267674263 set. Ads: R9_A1_CircleXmas_post 120253223845980104 (creative 1716545006481740) and R9_A1_FreeShipProven_post 120253223846190104 (creative 1452072683577816). Built paused, read back, then activated; ads IN_PROCESS (review) at read-back.
- Live now: R7 pilot £150 (cap £31), R9 CG1/CS1/CG2/A1 £40 each, R8 £15. Max daily budgets £325; expected spend about £270/day (R7 stalls near £100).
- Safety check: if the account drops below about 6 orders a day for 2 days, turn R6 back on.
- A1 read: compare R9_A1 against the R7 all-ages control on add-to-cart rate and cost per order. Note the two cells differ on bid strategy too (uncapped vs £31 cap), so the read is directional only.

## Dec 19 (00:15 UK) — CS1 paused (user: "Pause CS1 and draft the hook lines")
- PAUSED ad set R9_CS1_CircleScreenFreePill 120253209323980104 (£56, 19 clicks, 4 ATC, 1 IC, 0 orders; weakest of 4 live tests; rule: back to 3). Read back PAUSED.
- Live tests now: R9 CG1, CG2, A1 (age). H1 hook test drafted at ads/copy/hooks/H1-hook-test-20261219.md, awaiting user approval.
- CG1 call at £150 (~Dec 21): if 3+ ROAS, add as a third ad in the R7 bid cap. P1 grandparent prelander to be written for ~Dec 21–22.

## Dec 19 (00:30 UK) — H1 hook test BUILT PAUSED (user: "Go" to build paused)
- Ad set R9_H1_HookTest 120253223872040104 in R9 (uncapped), £60/day, ages 28–65+, US/CA/AU, AU identity 1868951267674263, purchase/pixel/attribution copied from CG1.
- 3 new creatives (fresh, no post history, so likes don't favour any): circle image c4370579, headline "The toy that doesn't go in the garage", description, page A offer-a, CTA Shop Now, UTMs, 83 features + multi-advertiser OPT_OUT. Body after the first line identical to circle creative 1716545006481740 (verified string-equal).
  * H1_A_Control 120253223872160104 / creative 1712296103932675: "My 5-year-old asks for this by name. …"
  * H1_B_GrandparentGarage 120253223872350104 / creative 1453865976735589: "For grandparents tired of buying toys that end up in the garage. …"
  * H1_C_GrandparentVisit 120253223872380104 / creative 1031717749983042: "Something for the grandkids to do at your house that isn't a screen. …"
- All PAUSED, read back clean. Awaiting the user's go to activate.
- Dec 19 (00:40 UK): H1 ACTIVATED (user: "Go"). Ad set ACTIVE; 3 ads IN_PROCESS (Meta review), no issues. Live now: R7 pilot £150 (cap £31), R9 CG1 £40, CG2 £40, A1 £40, H1 £60, R8 £15. First H1 look Dec 20; 48h starvation check Dec 21 (split any ad under £10).

## Dec 19 (08:00 UK) — R7 free-ship ad and R8 retargeting PAUSED (user: "Yes and pause the retargeting campaign")
- PAUSED ad R7_A_FreeShipProven_post 120253173179700104 (Dec 17–19: £179, 5 orders, ROAS 1.38, CPA £35.7 > £31 break-even; took 75% of R7 spend). R7 pilot now runs the circle post only (R7_A_CircleXmas_post 120253173178950104: £58, 4 orders, 4.08). Budget £150 and cap £31 unchanged. Free-ship stays live in R9 A1.
- PAUSED campaign Glowling_R8_Retarget_ABO 120253209092230104 (£29, 8 clicks, 1 ATC, 0 orders; £3.70 per click).
- Expect R7 spend to fall (estimate £30–60/day). Live now: R7 circle £150 cap £31; R9 CG1 £40, CG2 £40, A1 £40, H1 £60. Read tonight: first full day without R6.

## Dec 20 (08:30 UK) — SNIPE built PAUSED in R9 (user: "Go Stage 1")
Control: circle ad (image c4370579, L1 story, page A offer-a, headline "The toy that doesn't go in the garage"), fresh copy so no variant carries post likes. Audience 35–64 (A1 lead; control sits in the same audience), US/CA/AU, AU identity 1868951267674263, uncapped, purchase on pixel 1736160617626618, £35/day each, campaign Glowling_R9_CreativeTest_ABO 120253209323570104.
| Ad set | Ad | Creative | One change vs control |
|---|---|---|---|
| R9_SN_Control_Circle 120253240117690104 | 120253240120710104 | 1712296103932675 (reused H1 control) | none |
| R9_SN_S1_NumberHook 120253240118000104 | 120253240121340104 | 1541461711372141 | first line: "$847 since January. That is what I spent trying to keep my boys off the iPad before dinner." |
| R9_SN_S3_PeerHook 120253240118180104 | 120253240121750104 | 1715747786790896 | first line: "A mum from preschool pickup sent me a photo. Her son was at her kitchen bench, drawing a dinosaur on something that glowed." |
| R9_SN_S4_GrandkidPill 120253240118400104 | 120253240122100104 | 1488560556800144 (CG1) | pill only: "One for each grandkid" |
- Read back clean: all PAUSED; story below the first line string-identical to control in all four; same headline, description, link, UTMs; 83 creative features + multi-advertiser OPT_OUT on all four creatives.
- Caveat: each hook also appears later in the body as a callback (small contaminant).
- Reads: £25 per arm (kill at £25 with 0 ATC and 12+ clicks), £50 (advance with 4+ ATC and 1+ IC), £150 (purchase call; graduate 3+ purchases under £30, £70+ spent, Shopify-confirmed).
- Stage 2 (awaiting user go): activate these four; pause CG1 120253209323620104, CG2 120253209324320104, H1 120253223872040104.

## Dec 20 (08:45 UK) — SNIPE LIVE; CG1, CG2, H1 PAUSED (user: "Go")
- ACTIVATED the four R9_SN ad sets and ads (control, S1 number hook, S3 peer hook, S4 grandkid pill). Read back: ad sets ACTIVE; ads ACTIVE, S4 IN_PROCESS (review). No issues.
- PAUSED ad sets R9_CG1_CircleGrandkidPill 120253209323620104 (£97, 1.13), R9_CG2_GrandmaPhoto_GLong 120253209324320104 (£104, 0.53), R9_H1_HookTest 120253223872040104 (£96, 0 orders; grandparent lines had worst click cost). Read back PAUSED.
- Live ads now: R7 circle (£150 budget, cap £31), R9 A1 (£40; circle + free-ship), R9 SN x4 (£35 each, 35–64, uncapped). Max daily budget £330; expected spend £240–270.
- Reads: £25 per arm (about Dec 21 evening), £50 (about Dec 22), purchase call at £150 (about Dec 24–25). Kill at £25 with 0 ATC and 12+ clicks. Dec 25: swap the Christmas pill on the winner to the free-shipping pill.

## Dec 20 (15:15 UK) — R7 free-ship ad turned back ON (user: "Turn it back on")
- ACTIVATED R7_A_FreeShipProven_post 120253173179700104. Reversal of the Dec 19 pause. Basis: lifetime 7 orders / £214.38 / ROAS 1.63 / £30.63 per order (break-even about £31), so about £0 profit, not a loss; I had judged it on the worse Dec 17–19 window (1.38, £35.70). The circle post alone did not improve after the pause: Dec 19 £66.50 / 1 order, Dec 20 to 15:00 £17.30 / 0 orders. Meta also flagged only 1 active ad in R7.
- R7 ad set unchanged: £150 budget, cap £31. Read at the Dec 22 window with the rest.

## Dec 21 (12:30 UK) — Read Dec 17–21; S3 PAUSED on the kill rule (user: "Pause S3")
- Read: account Dec 17 £257 / 4 / 0.86; Dec 18 £469 / 8 / 0.91; Dec 19 £234 / 4 / 1.22; Dec 20 £370 / 4 / 0.46; Dec 21 to 12:00 £83 / 1 / 0.33. Dec 19–21: proven ads (R7 + A1) £275 / 8 orders / 1.65 (A1 £104 / 4 / 2.47; R7 £171 / 4 / 1.16, £43 per order); tests (SN, CG1, CG2, H1) £408 / 1 order / 0.07.
- Snipe at about £47–65 per arm: control £47 / 0 orders; S1 number hook £59 / 1 order ($34.99); S3 peer hook £65 / 15 clicks / 0 ATC; S4 grandkid pill £50 / 18 clicks / 4 ATC (CTR 3.5%, CPC £2.79; others 1.8–2.5%, £4.35–5.34). No purchase verdict before about £150 per arm (Dec 23–24).
- PAUSED ad set R9_SN_S3_PeerHook 120253240118180104: kill rule hit (£25 spent, 0 ATC, 12+ clicks; actual £65, 15 clicks, 0 ATC). Read back PAUSED.
- Kept running: control, S1, S4 (to about £150 each), R7, A1. No new tests until the snipe is read. Dec 20 spend £370 vs planned £250: the three tests paused at 08:45 UTC spent until then and Meta can overspend a daily budget by about 25%.
- Dec 24-25: swap the Christmas pill to the free-shipping pill on whatever leads.

## Dec 21 (12:40 UK) — LEAN MODE applied (user: "Go lean"); S1 order check pending
- PAUSED (read back PAUSED): R9_SN_Control_Circle 120253240117690104, R9_SN_S1_NumberHook 120253240118000104, R9_SN_S4_GrandkidPill 120253240118400104, and ad R9_A1_FreeShipProven_post 120253223846190104 (read back status PAUSED, review IN_PROCESS). The command was interrupted by the user mid-run but had completed in full.
- Order #1154 ($69.98, 12:24 UTC, Instagram Feed) came from R9_SN_S1_NumberHook, after #1153 ($34.99, Facebook Reels, same ad). S1: spend £59.60, 2 Shopify orders (about £80 revenue, about £30 per order, about 1.3 ROAS). Meta had not yet credited #1154 (shows 1 order / £27). S1 paused at about 12:30 UTC, so the arm stopped right after its second order. User to decide whether to turn S1 back on.
- Live now: R7 (circle + free-ship, £150 budget, cap £31), A1 circle ad (£40). Expected spend about £100-120/day.
- Dec 21 (12:50 UK): S1 ad set 120253240118000104 and ad 120253240121340104 turned back ON (user: "Turn S1 back on"). Control, S4 and A1 free-ship ad stay paused. S1: £35/day, 2 Shopify orders on £59.60 (about £30 each). No baseline in-audience now; compare to A1 circle (post-based, so imperfect). Next read Dec 22 and about £150 spend.

## Dec 22 (03:40 UK) — S1 PAUSED (user: "Go")
- PAUSED ad set R9_SN_S1_NumberHook 120253240118000104 (ad 120253240121340104 left as is, inactive through its ad set). Basis: lifetime £93.00, 2 orders (both in the first 7 hours), £46.50 per order, ROAS 0.89 (break-even £31 / 1.76); £33 spent since with no orders. Last test running; saves about £35/day.
- Account Dec 21: £156 / 2 orders / 0.53 (both orders from S1); Dec 22 to 03:30: £17 / 1 order. Under 6 orders/day for 3 days; R6 stays off (it ran 0.19). Christmas cut-off likely the main driver.
- A1 circle (since Dec 18): £88.40 / 3 orders / 2.27 / £29.50 per order: meets graduation bar (3+ orders, £70+, under £30, Shopify-confirmed) but cost per order drifting up; no bid cap for now (revisit after Dec 26). R7 Dec 16-22: £460 / 16 orders / 1.82.
- Live now: R7 (circle + free-ship, cap £31) and A1 circle. Expected spend about £90-110/day. Proposed (not done): cut R7/A1 budgets Dec 24-26.

## Dec 23 (12:55 UK) — A1 ad set bid cap £31 (user: "Go")
- Ad set R9_A1_Age35-64_ProvenPosts 120253223845530104: bid_strategy LOWEST_COST_WITHOUT_CAP -> LOWEST_COST_WITH_BID_CAP, bid_amount 3100 (£31). Daily budget £40 unchanged, status ACTIVE, ages 35-64, AU identity intact. Read back clean. Done in place (not copied into R7) to keep its history; R7b (a cold copy under the same cap) spent £1.70 in total.
- Basis: A1 circle since Dec 18 £146.30 / 4 orders / £256 / 1.75 / £36.60 per order (was £20.50 on Dec 20); Dec 22 £46.80 with no order. Account orders per day: Dec 18 8, 19 4, 20 4, 21 2, 22 1, 23 1 so far; lean mode still about -£50/day in the Christmas trough.
- Expect near-zero delivery for a day (bid strategy change can reset delivery). If it spends almost nothing that is acceptable until Dec 26. Remove or lift the cap after Dec 26 if cost per order holds. R7 unchanged (cap £31).

## Dec 26 (16:45 UK) — A1 bid cap £31 -> £35 (user: "Go")
- Ad set R9_A1_Age35-64_ProvenPosts 120253223845530104: bid_amount 3100 -> 3500 (strategy LOWEST_COST_WITH_BID_CAP unchanged, budget £40, ACTIVE, ages 35-64). Read back clean.
- Read: Dec 21 £158 / 2 / 0.52; Dec 22 £78 / 1 / 0.71; Dec 23 £37 / 3 / 4.61; Dec 24 £21 / 1 / 2.67; Dec 25 £27 / 0; Dec 26 to 16:30 £17 / 2 / 4.84. Dec 23-26 £102 / 6 orders / £308 / about 3.0, about +£70 at 57% margin (refunds and replacements not included, roughly £200+). CPM £52-67 (peak £110). Sessions about 25/day.
- R7 Dec 16-26: £555 / 20 orders / £1,037 / 1.87 / £28 per order (above break-even 1.76). A1 circle Dec 18-26: £155 / 5 / £311 / 2.01 / £31 per order. A1 was barely spending under the £31 cap (£0.30 on Dec 26).
- Plan: re-check Dec 28; keep £35 if cost per order stays near £30, return to £31 if it climbs above £35. Small test (S1 vs control, £25-35/day) not before about Jan 2 and only after payout/cash and parcel-tracking checks.

## Dec 27 (06:35 UK) — R7 bid cap £31 -> £35 (user: "Go")
- Ad set R7_BidCap30_ProvenCreatives 120253173177810104: bid_amount 3100 -> 3500 (LOWEST_COST_WITH_BID_CAP, budget £150/day, ACTIVE). Both ads active (R7_A_CircleXmas_post, R7_A_FreeShipProven_post). Read back clean. A1 left at £35 cap (not delivering).
- Read: Dec 23 £37 / 3 orders / £170; Dec 24 £21 / 1 / £55; Dec 25 £27 / 0; Dec 26 £35 / 3 / £134; Dec 27 to 06:20 £11 / 1 / £26. Dec 23-27: £130 / 8 orders / £385 / about 3.0 ROAS / about +£90 at 57% margin (refunds and replacements, roughly £200+, not included; December still about -£1,400). Sessions 18 (Dec 24) -> 43 (Dec 26). CPM £73-85.
- R7 Dec 16-27: free-ship £354 / 14 orders / £680 / 1.92 / £25 per order; circle £230 / 8 / £434 / 1.89 / £29. A1 Dec 18-27: £203 / 6 orders / 1.80, spend near zero since Dec 25.
- Plan: re-check Dec 29. Keep £35 if cost per order stays near £30; set back to £31 if it exceeds £35. Small steps only (Dec 17-20 at £250-470/day cost £58-93 per order).
