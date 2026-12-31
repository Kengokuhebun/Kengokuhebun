# Review before anything is shown to the owner

Why: on 2026-12-30 the owner found two faults in the returns desk video that the review had passed. It was checked on small pictures, twice a second. **If any line below fails, fix it or say it first. Never call it good and leave the owner to find it.**

## 1. The picture, before paying for video
| Check | How | Fail if |
|---|---|---|
| Drawer is on the front side | The person drawing sits nearer the camera than the board, or level with it | Their arm has to come from behind the panel to reach it |
| Board shape | Measure the panel's corners in pixels | Wider than tall is the rule: A4 on its side is 1.41 to 1. Under about 1.2 to 1 on screen looks wrong unless the board is turned about 45 degrees and filmed level |
| Board size | Against a head or hand at the same distance | Not about 30 x 21 cm |
| Stand, light, tint | PRODUCT-REFERENCE.md | Any difference |

## 2. The video, by eye
1. Whole clip at 2 pictures a second, for the story.
2. **Every moment a hand touches the board: 5 pictures a second, cropped to the board, large.** Check:
   - the hand covers the board's edge. If the edge is drawn over the hand, the hand is behind it: fail
   - the line starts at the marker tip, and nothing glows before the tip touches
   - top and side edges stay dark
   - the board does not change shape, size or place
3. Pointing: is it clear what they point at?
4. Hands, eyes and mouths at full size in the talking moments.

## 3. The video, by ear
1. Transcribe: every line, right words, right order.
2. `tools/listen_review.py CLIP` (about 1 cent): a model that hears sound gives the accent of each line, odd sounds and volume jumps. Blind test 2026-12-30: it marked British on the exact line the owner had rejected, and American on the approved remake.
3. **Its picture comments are not reliable.** It missed the hand behind the board and says mouths never move when they do. It also rates its own certainty only 60 to 70 of 100, so doubtful lines still go to the owner's ear.
4. Loudness every half second, to find drops and jumps.

## 4. Report
Say what failed first, then what passed, then what could not be checked.

## 5. Zoom rule (added 2026-12-31 after the first check missed faults in 4 of 5 formats)
- Crop to the board at full size, one picture a second, on every clip AND after every hand fix.
- Look for: lines that grow with no marker, a drawing that slides, edges that light up later, smears from my own fixes.
- A quiet line more than 10 dB under the others fails.
