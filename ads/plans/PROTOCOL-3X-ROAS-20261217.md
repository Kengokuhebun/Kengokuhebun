# Glowling: protocol to reach 3x ROAS (2026-12-17)

Goal: one or more ads at **3+ ROAS over at least £150 of spend**, and a campaign at **2.5+**. That is the bar the mentor scaled from (winners 4+, campaign 2.5–3). Until then, no big budget moves.

Built from: TEST-HISTORY-and-LEARNINGS-20261215.md, SCALE-PLAN-v2-20261215.md, magicboard-DEEP-DIVE-20261215.md, the mentor's answer (Dec 17), and fresh pulls on Dec 17:
- Meta lifetime by ad (Nov 14–Dec 17, £5,105, 134 purchases);
- Meta December breakdowns by age×gender, country, placement and device;
- 100 Shopify orders (Nov 30–Dec 17);
- an emulated iPad walk of page, cart and checkout;
- Clarity heatmaps (user: clicks concentrate on add to cart, product images and the cart icon, as expected).

Standing rules still apply:
- one variable per test, control untouched, deeper not wider;
- no fake reviews, invented scarcity or fake countdowns, and no delivery promises;
- markers are sold separately;
- pause, never delete;
- build paused → read back → report;
- the main test campaign (R6) stays at £150/day.

---

## 1. The maths: where 3x ROAS has to come from

**ROAS = order value × (purchases per click) ÷ cost per click**

| | Order value | Purchases per click | Cost per click | ROAS |
|---|---|---|---|---|
| Account lifetime | £54 | 4.3% | £1.65 | 1.43 |
| Our 3+ ads (woman+kids, red pill, R7 circle, free-ship/website) | £55–61 | **7.7–12%** | £1.13–1.81 | 3.4–4.0 |
| Our ~2 ads (C3, C7, L1) | £52–56 | 4.9–6.8% | £1.41–1.62 | 1.95–2.29 |
| **Needed for 3.0** at £1.55 cost per click and £54 order value | £54 | **8.6%** | £1.55 | 3.0 |
| **Needed for 3.0** with order value £62 | £62 | **7.5%** | £1.55 | 3.0 |

**Conclusion: clicks are not the problem.** Every ad's cost per click sits in the same £1.4–1.8 band, winners and losers alike. Our 3+ ads won because roughly twice as many of the people who clicked went on to buy. So the protocol attacks, in order:
1. **who clicks:** audience;
2. **why they click:** the ad gives a reason to buy now, so clicks come pre-qualified;
3. **what they spend:** order value;
4. what happens on the page.

What the 3+ ads had in common:
- **a real-looking person with the board;**
- **the offer visible in the image;**
- **a reason to act:** a true deadline ("Ends Cyber Monday") or "Free shipping / Only on our website".

Caveat: three of the four ran during the Black Friday sale, when demand was at its peak.

---

## 2. What the data says now (Dec 17 pulls)

### 2.1 Audience: the biggest gap we have

| Age / gender (Dec 3–17) | Spend | Share | Click→add to cart | Purchases | ROAS |
|---|---|---|---|---|---|
| 55–64 women | £396 | 16% | 50% | 18 | **2.45** |
| 45–54 women | £71 | 3% | 75% | 3 | 2.84 (small) |
| 55–64 men | £235 | 10% | 53% | 6 | 1.65 |
| 65+ women | £1,145 | **47%** | **29%** | 26 | **1.11** |
| 65+ men | £394 | 16% | 32% | 9 | 1.23 |

Lifetime shows the same pattern: 55–64 women at 2.18 on £780, and 65+ women at 1.25 on £2,336, which is 46% of everything we've ever spent.

- **The 65+ loss happens on the product page.** They click at least as often (cheap clicks, which is why Meta keeps buying them), but only half as many add to cart (26–29% vs 45–53%). Once in checkout they finish at the same rate as everyone else (about 50–60%).
- So 65+ is either browsing without intent, or the page doesn't speak to them. **Two ways to fix it:**
  - **(a) Spend less on them.** Test 35–64 only.
  - **(b) Speak to them.** Test a grandparent angle.
- Back-of-envelope: December without 65+ would have been about **1.98 ROAS** instead of 1.44. Two cautions:
  - Meta's breakdowns are estimates.
  - Cutting the cheapest audience raises CPMs.

  That's why it's a test, not a switch. It also failed once before (C11, 55–64 only, £65, 1 purchase), but that used the weaker neon Christmas image on a tiny budget, so it doesn't settle anything.

### 2.2 Country, placement, device (Dec 3–17)
- **Country:** US £1,901 at 1.56; Canada £331 at 1.02; Australia £195 at 0.90. Canada and Australia lose money at any realistic price.
- **Placement:** Facebook feed £1,872 at 1.52; Facebook Reels £356 at 1.09; Stories £60 at 0; Instagram feed £84 at 2.26 (small).
- **Device:** iPad £202, 37 adds to cart, **1 purchase (0.27)**. I walked page → cart → checkout in emulated iPads and it all works, so it's the audience (older, at-home browsing), not a bug.

### 2.3 Order value (100 orders, Nov 30–Dec 17)
- **Order value:** £55 on average.
  - 75% buy the 3-pack.
  - 16% buy 1 board (about £25–30). These drag the average down.
  - Only 6 orders had 4+ boards.
- **Marker pack:** added to 37% of orders (29% since Dec 3).
- **Post-purchase upsell (Zipify):** taken by 3 of 100 orders. A typical working upsell gets 10–15%, so this is the cheapest lever we haven't pulled.
- **Price test so far:**
  - +14% (E, $79.98 for 3) did not hurt in the clean test: 5 purchases vs 1.
  - +29% (F, $89.98) got 0 adds to cart from 18 clicks.
  - **So the ceiling is somewhere around $80 for 3.**
- **Refunds:** 3 of 100 so far. A few more complaints are open (#1041 damaged boxes, Judy).

### 2.4 Page (Clarity + walk-through)
- **Clicks go where they should** (add to cart, images, cart icon). No sign of broken elements.
- **Things that will hurt after Christmas or with older buyers:**
  - the "Christmas Sale ends soon" banner (it must change after Christmas);
  - stock faces and "Trusted by families worldwide" stars (not real);
  - the hero photo is a kid at a desk, with nothing for the grandparent buyer;
  - the price shows $34.99 per board first, while 75% buy the 3-pack at $69.98.

---

## 3. The protocol

Each test below is **one variable vs a control**, run in its own ad set with equal money:
- **Bid-cap ABO**, like R7, so a bad cell can't overspend, at **£40–50/day per cell**.
- **Read rules (unchanged):**
  - kill at £25 with 0 adds to cart and 12+ clicks;
  - advance at £50 with 4+ adds to cart and 1+ checkout start;
  - no purchase calls before £150 per cell.
- **Winner bar (new):** 3+ ROAS over at least £150, confirmed in Shopify orders.
- Anything at about 2 stays where it is; it doesn't get scaled.

### Stage A: stop the leaks (Dec 18–22). Audience and geography
Fastest, cheapest, and the biggest effect in the data.

| Test | Control | Change (one only) | Why | Cost |
|---|---|---|---|---|
| A1 Age | R7 as is (all ages, £31 cap, same 2 posts) | New ad set: **ages 35–64 only** | 55–64 women 2.45 vs 65+ women 1.11 | £50/day, 3–4 days |
| A2 Country | after A1, the better A1 cell | **US only** (drop CA/AU) | CA 1.02, AU 0.90 | £50/day, 3–4 days |
| A3 Placement | after A2 | **Feeds only** (drop Reels/Stories) | Reels 1.09, Stories 0 | later, lowest priority |

If A1 wins, take 65+ out of the main test campaign as well, or give them their own ad set with the grandparent angle (Stage C).

### Stage B: raise order value (Dec 18–31). Same traffic, more per order
| Test | What | Expected | Who |
|---|---|---|---|
| B1 Post-purchase upsell | Rebuild the Zipify offer as one clear, true deal: "Add a 4th board for a cousin/friend, $X, one click, ships together", or markers at a set price. Show the photo, not a wall of text. | 3% → 10% take rate, about +£2–3 per order (+4–5% ROAS) | You send me a screenshot of the current offer; I write it |
| B2 3-pack first | Make the 3-pack price the first price people see ($69.98 for 3 / $23.33 each) instead of $34.99 | Fewer 1-board orders (16% today) | I draft the code; you paste it |
| B3 Price | Re-run A vs E ($79.98 for 3) using the **R7 circle post**, two bid-cap ad sets, equal budget, 7 days or £150 each | If E holds: about +14% order value and break-even ROAS drops from 1.76 to 1.62 | I build; you approve |
| B4 Markers bundle | Later: a "3 boards + markers" option at about $84.98 next to the plain 3-pack (true saving vs separate) | Lifts the 37% who add markers into one click | After B3 |

### Stage C: find the 3x creative (Dec 20 to mid-Jan). Deeper on what works, aimed at the buyer
Control for every cell: **R7 circle post** (the "No app. No sound." circle on the woman-with-board photo).

| Cell | One change vs control | Basis |
|---|---|---|
| C-G1 Grandparent angle | Same photo and format; overlay and first line speak to the grandparent ("One for each grandkid", "What they'll ask to do at Grandma's") | 62% of spend is 65+, page loses them; no ad speaks to them yet |
| C-G2 Grandparent photo | Real-looking grandmother with a grandchild and the board, offer sticky note in the scene | Person + board + offer in the scene is the only image format that ever sold |
| C-S1 Screen-free (Q1) | Overlay: "The screen-free hour before dinner" | The circle's mechanism promise is the best December element; it lasts past Christmas |
| C-D1 Real reason to act | Only once you set a real end date: the New Year offer with that date on the pill | A true deadline was our best lever ever (3.80) |
| C-V1 Real demo video | Real person, our box, writing "Get yours at the link" on the glass (MagicBoard Video B format), honest script | The only video format we haven't tried; every video we've tried was a remake or AI |

Run C-G1, C-S1 and C-G2 first, 2–3 at a time, never more. Add new versions of whichever cell leads every 2–3 days (the mentor's pace).

### Stage D: cheap orders from people already interested (build Dec 20–24)
- **D1 Retargeting ad set:**
  - who: site visitors and add-to-carts from the last 30 days, excluding buyers;
  - ads: the circle post and the free-ship post;
  - budget: £15–20/day.

  We have about 1,500 add-to-carts that never bought. Retargeting usually runs at 2–3x cold ROAS and lifts the blended number. Never built until now.
- **D2 Abandoned checkout:** send at about 1 hour, not about 10 hours (a Shopify setting you change).
- **D3 Real social proof:** ask delivered buyers for a review and a photo, with permission. Replace the stock faces and stars when real ones arrive.

### Stage E: scale (only after the winner bar)
- **The mentor's rule:**
  - double the budget when ROAS holds for 2 days;
  - otherwise raise it 20% or hold;
  - scale in the same campaign.
- Keep the bid cap. If spend stalls under the cap, add creatives, not budget.
- Main test campaign stays at £150 until blended ROAS is 2.5+ for 3 days.

---

## 4. Calendar
| When | Do |
|---|---|
| Dec 18 | Read the R7 pilot at £150. Build A1 (age 35–64 cell, paused, read back, launch on your go). You send the Zipify offer screenshot. |
| Dec 19–20 | R7 read (Dec 19 gate). Build D1 retargeting. Write B1 upsell and B2 price display. Brief C-G1 and C-S1 creatives. |
| Dec 21–24 | Launch C-G1/C-S1 on the winning A1 audience. Launch B3 price re-test. Christmas copy stays only where true. |
| Dec 25–26 | Swap the Christmas banner and pills to evergreen ("Free shipping / Only on our website"). CPMs drop sharply after Christmas, a cheap week to test. |
| Dec 27–Jan 5 | Read A1/A2, B3, C cells. Iterate whichever C cell leads every 2–3 days. Decide the New Year real end date. |
| Jan | C-D1 (real deadline) if decided. C-V1 video once filmed. Scale only through the Stage E rule. |

## 5. What I need from you
1. **Zipify post-purchase offer:** a screenshot of the current offer and its settings (B1).
2. **New Year offer:** is there a real end date you will honour, where the offer genuinely changes after? (C-D1)
3. **A real person and 15 minutes with a phone** for the demo video (C-V1). Not needed until January.
4. **Abandoned-checkout email timing** set to about 1 hour (D2) in Shopify settings.
5. **Reddit and review research:** none needed from you. I can run it for the grandparent angle's wording through Apify (a few dollars) or by web search:
   - Reddit: grandparents and parents on screen time and gifts;
   - Amazon reviews of LED drawing boards: what buyers praise and complain about.

## 6. Honest expectations
- **Stages A and B** are the most certain gains. Together they could take blended ROAS from about 1.5 to about 2.0–2.3 within 2 weeks if the age and price results hold.
- **Getting to 3** needs a creative step from Stage C or a real deadline. Our only 3+ ads so far had one of those plus Black Friday demand. There is no guarantee a December/January ad gets there. The protocol finds out fast and cheaply.
- **Small samples:** anything under about 5 purchases is a direction, not proof.
