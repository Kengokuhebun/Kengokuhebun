# HANDOFF: send the customer delay emails (written 2026-12-01). NO personal data in this file.

Goal: send a short, calm "your order is confirmed" email to customers whose orders are still uncollected by the carrier, from the STORE Gmail (lumensmooth@gmail.com), with each customer's first name filled in. The user is non-technical: keep everything simple, ask at most one question at a time.

## Approved wording
Use "FINAL v2" in `ads/plans/customer-delay-email-20261201.md` (signed "Founder of Glowling", no numbers/dates/estimates, no promise of a tracking email). For order #1001 only, replace the first line with "Thank you so much for your patience with your order."

## Facts already verified
- Carrier (Wanb Express) shows #1001, #1002, #1003 as "Info received", NOT collected. The other orders were labelled in the same batches (likely the same, unverified individually).
- 57 orders in total; all paid, none cancelled, every customer has a first name and an email on the order. 16 of them have not opted into marketing, so this must be sent as a normal one-to-one service email (NOT Shopify Email, which skips non-subscribers).
- #1055, #1056, #1057 are unfulfilled and brand new: do not email them.

## What to do (in order)
1. Check the connected Gmail is lumensmooth@gmail.com. If it is the user's personal Gmail, STOP and tell the user; never send from the personal address.
2. Read customer first names and emails from Shopify orders (graphql_query: order name, createdAt, email, customer.firstName). Capitalise first names properly. Do not write any customer data to the repo.
3. Create ONE Gmail draft for #1001 and ask the user to read it. Drafts do not send.
4. Only after the user says go: send Wave 1 = orders #1001 to #1016 (one personalised email each, #1001 with the "patience" opening). Stop and report exactly who was sent to.
5. Ask whether to send Wave 2 = #1017 to #1054. Same method.
6. Set the From name to "Glowling" if the Gmail tool allows it.

## Do not
- Send anything before the user approves the draft.
- Mention delivery dates, estimates, tracking numbers, or say the order has shipped.
- Email #1055-#1057.

## Note
A separate session is monitoring the Meta ad test (check-ins at 2026-12-01 23:30Z, 2026-12-02 14:00Z, 2026-12-03 07:00Z). Leave that alone.
