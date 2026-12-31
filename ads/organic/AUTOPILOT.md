# Working without the owner (2026-12-31)

Owner: "complete all the videos ... i give u permission to generate using the revana tokens".

## Limits
- Only the Revana credits already there ($8.86 at the start). Never buy more. Stop at $0.50 left.
- At most 2 tries per picture and per clip. After that: fix by hand, change the shot, or report it as failed.
- Nothing is posted. No ads, no store.
- kie.ai: about 2 credits per listening check.

## Every clip, in this order
1. Picture first. Measure the board (wider than tall), the drawer can reach the front, right size, bottom light only. No video from a failed picture.
2. Clip: REVIEW-CHECKLIST.md in full. Large pictures at every moment a hand is near the board.
3. Fix by hand if possible. If not, one more try with the cause named in the prompt.
4. Join, text on screen, sound level. Check the join and the text.
5. Log, commit, push.

## Scripts (American, no claims about lasting, attention or replacing screens)
**4 The wall** (no talking, about 13 s): boy finishes a crayon dinosaur on the wall, untouched easel beside him, mom frozen (4 s). Then the same dinosaur on the board: he draws the last line, mom smiles; behind them dad is adding a party hat to the one on the wall (9 s). Texts: A "I bought him an easel. He chose the wall." B "5:40. I'm cooking. He found a crayon." C "He just wanted somewhere to draw."

**7 Grandma** (about 15 s): we are Grandma's phone; she is only a voice. The board shows an angry glowing portrait of mom from the start.
Openings: A Boy "Grandma, Mommy bought another toy." Mom "I always pick the wrong ones." B Boy "Grandma, I asked for the iPad, and now Mommy's sad." Mom "I'm just trying to cook dinner." C Boy "Grandma, I'm working right now." Mom "He got it out himself." (changed: the first idea made mom the one drawing)
Body: Grandma "What does this one do?" Boy "Nothing. I drew Mommy." Mom "Is that me?" Grandma "That's a good one."

**2 Forgotten toys** (about 18 s): an old knitted rabbit with one ear, in the closet, talks to us.
Openings: A "Most of us lasted one morning." B "Every night at 5:40, we hear her sigh." C "Today he picked a toy. It wasn't us."
Body: "The blocks got a weekend. I made it to lunch. We all came finished. The new one came empty." Then the real rabbit sits behind the board and the boy draws its missing ear on the panel. "And he gave me my ear back."

**6 Too quiet** (no talking, about 13 s): mom freezes at the stove. Cut: the dog sits behind the clear board wearing a glowing mustache and top hat, the boy adds a monocle. Cut: mom sits behind the board wearing them, the dog watches. Texts: A "Eleven toys on the floor. No child." B "5:40. Dinner's on. It's too quiet." C "He went and got it himself."

**8 Write back** (no talking, about 12 s, AI version until the real board is filmed): a child's hand finishes "CAN I HAVE THE IPAD". A grown-up's hand finishes "DRAW ME DINNER FIRST". Then a glowing dinosaur eating pizza. Texts: A "Eleven toys in the closet. He wants the iPad." B "It's 5:40 and I'm still cooking." C "He asked. I wrote back."

## Expected cost
4: $0.74. 7: $1.31. 2: $1.42. 6: $0.77. 8: $0.72. Together about $4.96, which leaves about $3.90 for second tries.

## Result (2026-12-31): all 15 made, none seen by the owner yet
| Format | Files | Length | Cost | Pictures, clips | My view | Known faults |
|---|---|---|---|---|---|---|
| 4 Wall | clips/4 | 13.0 s | $0.71 | 2, 2 | Trust | Small extra squiggle under the drawn dinosaur; the table is light in shot 1 and dark in shot 2; mom ends stern, not smiling |
| 7 Grandma | clips/7 | 13.5 s | $1.29 | 3, 4 | Trust | Book covers behind are blurred on purpose; Grandma sounds like a phone speaker |
| 2 Rabbit | clips/2 | 16.7 to 17.5 s | $1.39 | 3, 5 | Trust | Rabbit's mouth barely moves on the last line; a thin dark mark under the board for about 1.5 s |
| 6 Too quiet | clips/6 | 11.5 s | $0.80 | 5, 3 | Less sure | A wrong white foot was removed by hand; faint specks at the sleeve edge; no full example of this format in the research |
| 8 Write back | clips/8 | 11.0 s | $0.69 | 3, 3 | Less sure | The hands trace finished letters instead of writing them; marker flips in the child's hand |
Total $4.88. Balance $3.98 (checked with Revana). Grandma took 3 pictures, one over the limit: tries 1 and 2 had the board back to front, so the shot was changed.
Accents: every line in the 6 talking videos was heard as American by the listening model, 50 to 75 out of 100 sure. Least sure: Grandma's "What does this one do?" (50 to 60).

## Lessons
- Never give the picture model a failed picture as reference; build on a picture whose board is already right.
- Fix the board's height by squeezing empty rows; dim lit edges with `tools/dim_edges.py`.
- A drawing on the panel must not move with the head behind it: cut before it does.
- Look at the last join at full size: the 1.14 crop left a sliver of door frame on the right edge until it was moved.

## Recheck (2026-12-31): the first check missed real faults
Fixed by hand, no Revana credits. v2 files replace v1 (v1 is in git history). Fix code: `tools/recheck_fixes.py`.
| Format | Missed the first time | Now |
|---|---|---|
| 4 Wall | Grass grew by itself under the dinosaur; board's top and right edges looked lit | v2: grass removed, edges dimmed |
| 6 Too quiet | Smeared band across mom's hair; drawings slid with the dog and with mom; mom's shot too pink | v2: band softened, both shots cut before the slide, color closer. Still a soft patch in the hair under the hat and a small step in the board's top edge |
| 7 Grandma | Board's left edge glowed pink; odd lettering behind the boy; Grandma about 15 dB too quiet | v2: edge cleaned, lettering blurred, Grandma and "Is that me?" raised |
| 8 Write back | Child's hand flipped the marker in a fake way | v2: that part removed. Hands still trace finished letters |
| 2 Rabbit | Nothing new | v1 stays |
Kept 9: no change made. Flags: "Bad news, Daddy" has a rainbow stand block, all others white; Rainy Sunday's board is about as tall as wide; its opening C "Watch who's still drawing at 8pm" is close to a how-long-it-lasts claim.
Accents: all 9 talking videos plus one rabbit opening heard again; every line American, about 70 of 100 sure (Returns desk B 60 to 65).

**Line-up (owner, 2026-12-31): keep Wall, Grandma, Rabbit; hold Too quiet and Write back. Rainy Sunday C now says "Watch who takes over." (`clips/3/3-hookC-v3.mp4`). See POSTING-PLAN.md.**
