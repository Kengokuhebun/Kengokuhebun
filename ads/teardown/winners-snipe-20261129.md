# Winners breakdown and snipe plan, 2026-11-29 (day in progress)

Sources: Meta API (23-29 Nov), Shopify Glowling ShopifyQL (24-29 Nov). Meta purchases reconcile to Shopify orders every day (today 6 vs 6, £305 vs £304). Tags: PROVEN = observed difference by construction, HYPOTHESIS = cause is a guess until a retest wins, n = sample size.

## 1. Result labels (Origins: Winning = over 10% of spend and at KPI; KPI floor = breakeven ROAS about 1.75 US-weighted, affordable CPA about £27-33)

| Ad | Spend | Share* | P | ROAS | CPA | Shopify sessions to order | Label |
|---|---|---|---|---|---|---|---|
| L1_proof-stack | £130.1 | 17% | 6 | 2.39 | £21.7 | 7/62 = 11.3% | **Winning** (best volume winner) |
| BF_img2_black-neon | £98.0 | 13% | 4 | 2.27 | £24.5 | 3/68 = 4.4% | Winning on paper, **fading** (0 purchases on £60 today) |
| V1_selfie-sticky | £225.8 | 30% | 5 | 1.21 | £45.2 | 4/82 = 4.9% | **Below KPI**, was 1.46, falling |
| BF_urgA_red-pill | £32.0 | 4% | 3 | 6.15 | £10.7 | 3/20 = 15% | Unlabelled, n=3, share under 10% |
| BF_urgB (red pill + website) | £8.3 | 1% | 1 | 7.14 | £8.3 | 1/5 | Unlabelled, n=1 |
| RS_01_selfie | £114.7 | 15% | 2 | 0.72 | £57.4 | 2/27 | **Losing** (paused) |
| BF_urgC_warehouse | £3.3 | under 1% | 0 | none | none | none | No data, Meta will not serve it |
*share of about £762 spend on ads with at least £3 spent. No Superwinning yet (needs a budget lift held at KPI).

Last 4 days (26-29 Nov): Shopify net £1,110.92 on about £540 Meta spend = ROAS about 2.06, est. gross profit about +£105 at ~58% margin [INFERRED]. Cumulative since 23 Nov is still about 1.48 (about -£110) because of the early burn.

## 2. Dissect the winner: L1_proof-stack

Fixed facts (PROVEN by construction): L1 and V1 share the same image (V1 sticky-note photo), the same hook paragraph, headline, description, CTA, destination and offer. The ONLY difference is the body copy: V1 = hook only, L1 = hook + about 780 words of story. Different ad sets, so delivery context differs.

Observed lift, L1 vs V1: link CTR 4.7% vs 3.0%; cost per link click £2.03 vs £2.66; Shopify cart-add rate 14/62 = 22.6% vs 9/82 = 11.0% (p about 0.05); sessions to order 11.3% vs 4.9% (p about 0.13); CPA £21.7 vs £45.2. CPM is higher (£96 vs £80), so the gain is conversion, not cheap reach. n is small, so direction not size.

Beat map of L1 (from copy-drafts.md) and what each beat is doing:
1. Locked hook, paragraph 1 (purchase-proven from RS_01).
2. "I am writing this at 10 pm... keep it plain" (voice, low-hype credibility).
3. Wednesday 5:51 pm scene, two named children, list made on a phone (specific, dated, relatable moment).
4. The ledger: 9 items with prices and a specific failure each (the engine: recognition plus accumulating $847).
5. "Every one of those was a Saturday morning of thinking this one would do it" (the shared hope that makes the reader feel seen).
6. iPad handed over (the loss moment).
7. A preschool mum's text with the photo (discovery from a peer).
8. Mechanism: panel, markers, glow, "he makes the glow, so he holds his own attention" (mechanism before the brand).
9. Absolution: "If your list looks like mine, it was not you."
10. Objection handled: "he will play with it for a week and then the garage".
11. 22-minute proof scene (Tuesday 5:41 pm).
12. Offer: sold only on their site, Buy 2 Get 1 Free, 30 days to send it back.
13. Callback: the ledger reduced to one line.

Ranked drivers for "why L1 beats V1" (all causes are HYPOTHESIS; the lift itself is PROVEN as a difference):
1. The ledger beats 4-9 pre-qualify the click: readers who recognise their own spend self-select, so the product page receives people already convinced of the problem. Evidence: cart-add rate doubles on the identical page. [HYPOTHESIS, strongest]
2. Mechanism and absolution before the offer remove the "another gadget" objection, so the cart step is easier. [HYPOTHESIS]
3. Risk reversal and "only on our site" late in the copy reduce checkout hesitation (checkout completion 7/10 vs 4/5, no clear gap). [HYPOTHESIS, weak]
4. Length itself (more dwell, "See more" expansion). Cannot be separated from 1-3 yet. [HYPOTHESIS, this is what S3 tests]
What this cannot tell us: which beats matter, because L2, L3 and L4 never delivered, so there is no clean comparison between structures. "Proof-stack beats immersion/reverse/identity" is NOT established; only "L1 beats hook-only" is.

## 3. Dissect the image winners (img2, urgA/urgB)

Fixed: urgA, urgB and img2 are the same image, copy and audience; only the pill differs (white "Ends Cyber Monday" vs red "Ends Cyber Monday" vs red plus "Only on our website"), though they sit in two different ad sets.
- Link CTR: urgA 9.7%, urgB 10.5%, img2 7.1% (PROVEN as observed). CPM is higher on the red pills (£145-155 vs £103). CPA £8-11 on the red pills (n=3 and n=1) vs £24.5 on img2 (n=4).
- Timing: all 4 img2 purchases came on 28 Nov; img2 had 0 purchases on £60 on 29 Nov. Both urgency ads converted on 29 Nov (1 purchase each). Direction favours the red pill; it is not statistically separable yet (sessions to order urgA 3/20 vs img2 3/68, p about 0.13).
- Hypothesis: red styling raises urgency and click-through; the false-scarcity "selling out" idea was rejected (not brand truth). Warehouse (urgC) has no read: Meta gave it £3.3.

## 4. Snipe protocol: iterate the winner, one variable at a time

Rules: L1 stays untouched as the control ("never rewrite the control"). Each variant changes exactly one thing against L1. Same audience, same ad set, same budget split, so Meta cannot favour one by context. Three variants (Sniper = one angle, three variations).

| Ad | Change vs L1 control | Everything else | Tests |
|---|---|---|---|
| L1_control (duplicate in the new ad set) | none | as is | baseline in the same ad set |
| S1_L1-on-redpill-image | image becomes the urgA red-pill black-neon image | L1 body, hook, headline, description | whether the two winners stack (image variable) |
| S2_L1-number-hook | opening line becomes the dinner-ledger H1 number-first hook | rest of L1 | hook variable (copy via Sonnet 4.6) |
| S3_L1-short | body cut to about 350 words (hook, ledger, friend text, mechanism, offer) | image, hook, offer | length vs structure (copy via Sonnet 4.6) |

New ad set Glowling_R3_L1Snipe4 in the BFCM ABO campaign, £40/day (about £10 per ad), same targeting (US/CA/AU), ends 2026-12-01 05:00 UTC. Read at about £25 per ad: judge on cost per link click, cart-add rate and CPA; call a winner only with 3+ purchases and above control CPA. Kill rule: any variant at £30 with no initiated checkout is paused.

## 5. Risk to resolve
L1 is written as first-person experience (named children, dated scene, $847 ledger, a friend's text). If that narrator and those facts are not a real customer's account, it is invented personal proof, against the account's no-fake-social-proof rule and a consumer-protection and Meta policy risk. Confirm the provenance, or reframe as a composite or an explicit brand story, before scaling spend on it.
