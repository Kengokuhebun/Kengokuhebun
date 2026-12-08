# What will move checkout completion / orders — evidence case (2026-12-08, Shopify human-only + Meta)
CORRECTION: earlier "completion steady 40-46%" included bot/test sessions (29% of Dec 4-8 sessions were bots, incl. my tests). Human-only (ShopifyQL, human_or_bot_session='human'):
| Period | Sessions | ->Cart | Cart->Checkout | Checkout->Complete | Session->Order |
| Nov 29-30 (BF) | 457 | 72 (15.8%) | 53 (74%) | 33 (62%) | 7.2% |
| Dec 1-3 | 554 | 78 (14.1%) | 45 (58%) | 26 (58%) | 4.7% |
| Dec 4-8 | 488 | 64 (13.1%) | 38 (59%) | 17 (45%) | 3.5% |
All three stages dipped (x0.83, x0.80, x0.73 = x0.49). Checkout completion 62% vs 45% is suggestive, not conclusive (z~1.7, p~0.10, n=53 vs 38).
Payment method of last 60 orders (Nov 30-Dec 8): Shop Pay 47 (78%), Apple Pay 4, PayPal 2, typed card 7 (12%). Dec 4-8: 14 of 18 wallet; both orders on Dec 8 were typed cards. Inference: wallet shoppers complete; typed-entry shoppers (about 24 of 38 checkouts, 4 completed ~17%) are where checkout is lost. 95% of Meta traffic is the Facebook in-app browser (Apple Pay/Google Pay limited there).
Orders: 82% buy the 3-board bundle ($69.98), 18% single; markers attach on ~half of orders (AOV ~$80 vs $70 base). Price is not the barrier.
Sources: L1_proof-stack post = 11 of the last 60 orders (all Nov 30-Dec 2, from the paused R2 CBO). Currently runs C6_A_OldL1 GBP 4.83 + C11 GBP 12.9. Meta CPA R2-era ~GBP 22 vs R6 CBO ~GBP 45.
Age (Meta, Dec 4-8): 65+ GBP 519 -> 5 purchases (GBP 104/purch, IC->purch 24%); 55-64 GBP 219 -> 10 (GBP 22, 56%). 65+ got 67% of spend.
Page A vs E (human, Nov 29-Dec 8): A 1,258 sessions/187 carts/67 orders (5.3%); E 152/18/4 (2.6%, n small). BUT R4 test: OfferE_price 5 purchases/GBP 149 (ROAS 2.01) vs OfferA_control 1/GBP 110 (0.24). Conflicting; do not kill E on this.
Delivery dates: shown after address (not on landing); 6 of 7 recent abandoned-with-email checkouts had an address (saw the date). Was already showing Dec 3; no evidence of harm yet; end date passes Dec 24 from Dec 9.
Sensitivity (per 5 days at current volume, 17 orders): +10pp checkout completion = +3.8; +10pp cart->checkout = +2.9; sessions->cart 13%->16% = +3.9; +50% sessions at same CPA = +8.5.
Ranking: (1) spend on proven post + 55-64 (best evidence, biggest); (2) cut typed-form friction / express wallets in side cart; (3) delivery dates off + honest range; (4) abandoned-checkout recovery; (5) PDP trust (unproven); scale budget only when CPA < GBP 31.
