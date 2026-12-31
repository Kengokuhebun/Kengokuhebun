# How we generate a video (2026-12-29)

Nothing generated yet. Built from the makers' guides and creators' published workflows.

## How good is the evidence?
| Source | What it is | Trust |
|---|---|---|
| [Meta's Muse Video 2 guide](https://dev.meta.ai/docs/skills/muse-video-2-guide.md) | The maker's own rules | High |
| [OpenArt's 15 test clips](https://openart.ai/blog/muse-video-2-prompt-guide/) | One try per prompt, misses shown. Sells access to the model | Good |
| [Voyager co-founder's 63 second film](https://voyager.so/blog/how-to-make-an-ai-short-film) | 11 shots, $12.84, every prompt and cost | Good on method, not a shop. Sells a tool |
| [Store workflow after Kevin Martins](https://www.get-ryze.ai/blog/organic-ai-dropshipping) | Stills first, then animate, about half real footage for complex products | Fair. He sells a course; written up by a software seller |
| [Seedance 2 prompt guide](https://fal.ai/learn/tools/seedance-2-0-prompting-guide), [storyboard method](https://www.pletor.ai/blog/how-to-direct-ai-video-ads-with-a-storyboard-the-gpt-image-2-seedance-2-method) | Tool companies | Fair |
| [Kids roasting parents prompt](https://aipromptingstore.com/https-aipromptingstore-com-how-to-make-viral-kids-roasting-parents-ai-videos/) | Closest format to ours. Sells prompts, no proof of results | Weak |

**Not found:** a shop founder with checked sales who shares full prompts. Muse Video 2 came out on Dec 16, 2026, so nobody has a long record with it.

## What they agree on
1. **Pictures first, video second.** Fix faces, room and product in cheap stills ($0.03 to $0.05 each here), then animate.
2. **Short clips.** Meta: about 10 seconds follows the prompt best. Split dialogue scenes.
3. **One action per shot, short lines.** OpenArt's five-word lines each had about 2.5 seconds and came out word for word.
4. **Say who, where, what, camera, sound.** Plain sentences. About 100 words for one shot, 40 more per extra shot.
5. **Name the speaker, how they say it, then the line in quotes, once.**
6. **Give each reference picture one job.**
7. **Describe what you want.** Naming something unwanted can make it appear.
8. **Captions and hook text in editing,** never in the prompt.

## What matters most for our board
- **Muse brightens dark scenes** (Meta's guide). Our glow needs the dark, so the dark shot must start from a still that is already dark.
- **Small props change or vanish.** Use a board sheet: front, side, stand and cable close-ups, lit in the dark, from the owner's photos. Name the board in every shot.
- **Hand-offs fail** (Voyager's one failed shot). Never show money or pens passing between hands. Cut away.
- **Extra glasses, beards and watches appear.** Reference pictures reduce it.
- **"No music" failed in 1 of 14 clips.** Listen to every clip.

## Our steps
| # | Step | Gate |
|---|---|---|
| 1 | Beat sheet, read aloud with a timer | Every line fits its shot |
| 2 | Family sheet: boy, dad, mum, each front, side and three-quarter. Same words and clothes every time | Owner likes the faces |
| 3 | Board sheet from the owner's real photos | Matches PRODUCT-REFERENCE.md |
| 4 | One opening still per scene, phone-photo look | Would you believe it's a phone photo? |
| 5 | Animate in parts of 10 seconds or less | Quote and yes first |
| 6 | Check: faces, hands, each line once, board shape, darkness, music | Redo only the part that failed |
| 7 | Join, hook text, captions, level the sound, AI label | Watch once with sound off |

**Make the hook part separately.** Our 3 hooks change only the opening, so hooks B and C reuse the rest and cost about half.
Change one thing per retry. Results vary, so one bad take doesn't prove a bad prompt.

## 1A rewritten: Bad news, Daddy
The old plan put 6 beats, 3 rooms and a money hand-over in one 15 second clip. Now two parts, no hand-over.
References: @Image1 boy sheet, @Image2 dad sheet, @Image3 mum sheet, @Image4 board sheet, @Image5 living room still, @Image6 dark kitchen still. Attach only those used and renumber for each part. Other models name references differently.

**Part A, 8 seconds, the hook**
```
An 8-second home video filmed on a phone in a lived-in living room in the evening, one warm lamp on. The clip opens directly on @Image3, which is the room and framing.
Leo from @Image1, a five-year-old boy in blue striped pyjamas, stands on the left beside the sofa with his arms folded. Dad from @Image2, a man in his thirties in a grey jumper, sits on the right holding a white mug.
0 to 3.5 seconds: medium shot of both. Leo looks straight at Dad and says, very seriously, like a tiny lawyer: "Daddy, bad news. Mummy bought another toy."
3.5 to 5.5 seconds: close-up of Dad. He lowers the mug and says, worried: "What's wrong with this one?"
5.5 to 8 seconds: close-up of Leo. He slowly holds out one open, empty palm and says, flatly: "Five pounds."
Camera: handheld phone at a child's eye level, slight natural shake.
Sound: quiet room, a clock ticking, their voices. No music.
Look: ordinary phone footage, natural skin, slightly messy room.
```

**Part B, 7 seconds, the reveal**
```
A 7-second home video filmed on a phone in a dark house at night. The clip opens directly on @Image4, a dark kitchen lit only by the glowing drawing on the board.
Mum from @Image1, a woman in her thirties in a dressing gown, sits alone at the kitchen table holding one marker. In front of her stands the clear drawing board from @Image2, upright in its white stand, with a green dinosaur drawing that glows. The drawing is the only light in the room.
0 to 2.5 seconds: medium shot. Mum colours the dinosaur's tail, tongue out, completely absorbed.
2.5 to 5 seconds: the doorway. Leo from @Image3, in blue striped pyjamas, stands in the dark with his arms folded and says, tired: "She won't give it back."
5 to 7 seconds: back to Mum. She keeps her eyes on the drawing and says, distracted: "Five more minutes."
Camera: handheld phone, slight natural shake.
Sound: a fridge hum, the marker squeaking, their voices. No music.
Look: ordinary phone footage in low light, deep shadows.
```
Hook text in editing: none needed, the line is the hook. Captions on.

## Tryout, cheaper than before
| Step | Expected |
|---|---|
| About 8 stills (family, board, 2 scenes) | $0.24 to $0.40 |
| Part A on Muse Video 2, Seedance 2.0 Mini and MiniMax H3 | about $1.20, up to about $1.55 |
| Part B on the winner | about $0.35, up to $0.59 |
| **Total** | **about $1.80, up to about $2.55** |

Muse and still prices are quoted; the other two are worked out from their per-second rate. Quote again before buying.
**Pick the winner on:** natural child's face and voice, every line once, no extra props, phone look. Part B then tests the dark and the board. If the dark fails, try it on the runner-up.

**Owner approved the tryout on 2026-12-29: up to $2.55, once the board photos are in.** Not started.

## Picture prompts for part A (no board needed)
```
1. BOY. Character sheet, one image, plain light grey background, even soft light. The same five-year-old boy shown four times: front, side, three-quarter, and a face close-up. Not based on any real person. Messy light brown hair, round cheeks, freckles, serious expression, blue striped cotton pyjamas, bare feet. Photoreal, natural skin. No text.
2. DAD. Same layout. The same man in his mid thirties. Not based on any real person. Short brown hair, light stubble, tired kind eyes, plain grey jumper, dark jeans.
3. MUM (for part B). Same layout. The same woman in her mid thirties. Not based on any real person. Shoulder-length brown hair in a loose bun, cream dressing gown over a white t-shirt.
4. ROOM, made from 1 and 2. Vertical phone photo of a lived-in family living room in the evening, one warm lamp on. The boy stands on the left beside the sofa, arms folded. The man sits on the right holding a plain white mug. Child's eye level, slightly off-centre, a few toys on the floor, ordinary phone quality. No text, no logos.
```

## Tryout progress (2026-12-29)
The owner said to build part B from the pictures we already have, so the photo condition is dropped.
- Made 6 pictures with Nano Banana 2, $0.18 spent. Copies in `stills/1A/`. Full-size originals are in Revana: boy gen_168be1e824a348e08c9f, dad gen_83f6db178e60484a8569, mum gen_0e1e88328aab4ff9ae86, board gen_4d3a754e6b2446fd9ff6, scene A gen_83d4be1511f54411839d, scene B gen_cc7f04c2d20646f593fc.
- Board built from the owner's box photo (parts) and an existing ad picture (glow only). Use only the front view: the close-ups made the stand too long.
- **Guesses, not checked against a real lit board:** how bright the lines and edges glow, how the stand looks from the front, light colour.
- Next: owner checks the faces, then part A on 3 models, then part B on the best. Spending stops at $2.55 in total.

**Board corrected by the owner (2026-12-29). This is now the board for every video:**
- Built like the winning ad: stand is a white block BEHIND the clear panel with two flat feet at the back, long white strip across the front, panel leaning gently back.
- Light only along the bottom. Top and side edges unlit. The picture model keeps lighting them, so we dim them by hand afterwards. Video models may bring the glow back: check every clip.
- Film from the side the person draws on, so the stand shows through the panel.
- Files: `stills/1A/board-front.jpg` and `stills/1A/scene-B-dark-kitchen.jpg` (use these, not the Revana originals). Old versions in `stills/1A/old/`. $0.24 spent so far.
- **Open before posting:** the box photo shows a plain wedge stand with no feet visible. Check which stand customers get.
- Part B prompt change: "beside her on the table stands the board, white block and feet behind the clear panel, one line of rainbow light along the bottom edge only, the other edges dark and clear."

## Part A results, one take each, same prompt (2026-12-29)
Owner kept mum as the joke. Judged on pictures only: nobody has checked the voices or exact words yet.
| Model | Cost | Time to make | Good | Not so good |
|---|---|---|---|---|
| **Muse Video 2 (picked on looks)** | $0.40 | About 8 min or more | Over-the-shoulder shots, slow push in, boy holds out his hand and stares | First shot stays wide for 3 seconds |
| Seedance 2.0 Mini | $0.40 | About 8 min or more | Cuts to the boy's face at 1.7 seconds, stronger opening | He folds his arms again after "Five pounds"; his close-up shows a doorway that isn't in our room picture |
| MiniMax H3 | $0.40 | Under 2 min | Fastest, faces steady | First shot lasts 5 seconds; boy's mouth still open at the end |

**Lesson for the next prompt (corrected after the beat maps):** have every speaker's face in one frame from the first second. The closest hits never cut. **New 1A script: [beat-maps/README.md](beat-maps/README.md).** It replaces the prompts above; new prompts are at the end of this file.
Part B is being made on Muse with the boy's voice from part A as a sound reference.

## Owner's rules from the first tryout (2026-12-29)
**1. American by default.** Main target is the US. American accents, homes and words: Mommy, bucks, cookies, couch. No British radiators, "pounds" or "Mummy".
**2. No orange tint.** The living room picture was warm because our prompt asked for "one warm lamp" and "magnolia walls".
- Picture prompt: "neutral white balance, whites look white, natural skin, plain white ceiling light or window light". Leave out: warm, golden, cosy, amber, magnolia, sunset.
- Fix the still first. The video copies its colour.
- In editing, cool each clip on its own before joining. For part A: red 0.90, green 0.97, blue 1.22, colour strength 0.88.
- Sources: [yellow tint explained](https://www.popularai.org/p/chatgpts-piss-filter-why-ai-images), [lighting words cause it](https://help.apiyi.com/en/nano-banana-edit-red-cast-troubleshooting-en.html), [correct each clip first](https://hackernoon.com/color-mismatch-is-why-your-ai-generated-video-looks-fake-next-to-real-footage). Mostly tool sellers; no proof it raises views.

**New 1A lines:** "Daddy, bad news. Mommy bought another toy." / "What's wrong with this one?" / "Five bucks." / "She won't give it back." / "Five more minutes."

**Part B result ($0.35):** room stayed dark, board kept its shape, edges stayed mostly unlit. Total spent $1.79. Voices not checked by ear. Rough cut: `clips/1A/rough-cut-uk-voices.mp4`.

## 1A version 2: one shot (script approved 2026-12-29, not made yet)
Script and seconds: [beat-maps/README.md](beat-maps/README.md). This replaces parts A and B above.

**Opening picture** (references: boy, dad and mom sheets, board)
```
Vertical phone photo of a lived-in American living room open to a dining table, late on a grey afternoon, dim neutral light from a window. Neutral white balance, whites look white, natural skin.
Front centre: the five-year-old boy in blue striped pyjamas stands facing the man, serious. Left edge, large, in side view: the man on the couch in a grey sweater, looking at the boy. Behind them, between their faces and clearly visible: the woman sits at the table, bent over a clear drawing board, holding one marker.
The board matches the reference exactly: clear panel leaning gently back, white block stand behind it with two flat feet, light along the bottom edge only, a green dinosaur drawing that glows. Child's eye level, slightly off-centre, ordinary phone quality. No text, no logos.
```
**Video**
```
One continuous 15-second phone video, no cuts, camera stays in place with slight natural shake. It opens directly on the first frame. All three people stay in frame the whole time. American accents.
0 to 3 seconds: the boy looks at Dad and says, very seriously: "Daddy, bad news. Mommy bought another toy."
3 to 4 seconds: Dad sighs, tired: "What's wrong with this one?"
4 to 5 seconds: the boy silently stares at him.
5 to 6.5 seconds: the boy says, flatly: "Nothing. I like it."
6.5 to 7.5 seconds: Dad's eyes widen, shocked: "You like it?"
8 to 9.5 seconds: the boy points behind him without turning: "But she won't give it back."
10 to 11 seconds: Mom, at the table, doesn't look up, distracted: "Five more minutes."
11.5 to 13 seconds: the boy, still not smiling: "She said that yesterday."
13 to 15 seconds: Dad bursts out laughing. Mom keeps drawing. The boy turns and stares at the camera.
Sound: quiet room and their voices. No music. Look: ordinary phone footage, neutral colors, natural skin.
```

**Opening pictures made (2026-12-29, $0.09, total spent $1.88):** `stills/1A-v2/`. Owner approved $0.84, at most $0.96, for 3 pictures plus one Muse video. The owner picks the picture before the video is made.
- 1: recommended. Mom's hand is on the correct side of the board. Edges dimmed by hand.
- 2: board turned too far away, edges still lit.
- 3: best view of the boy's face, but mom draws on the back of the panel. Edges dimmed by hand.

**Video take 1 made (2026-12-29, $0.75, total spent $2.63, balance $3.13):** `clips/1A-v2/1A-hookA-v2-take1.mp4`, started from opening picture 1. First 0.45 s of silence trimmed; the untouched file is next to it.
- Checked: all lines word for word (computer transcript), one shot, no cuts, board shape and bottom-only light hold for the whole clip, no orange tint.
- Small faults: dad's face slides partly out of frame for about a second while laughing; the dinosaur's hat floats a little behind its head; mom starts a second small shape near the end; mom glances up on her line; almost no stare before "Nothing."
- Not checked: accents, tone and voice quality. Only the owner can judge those by ear.

**Owner kept take 1 (2026-12-29).** It is hook A, finished. Nothing posted.

### 1A hooks B and C (draft, waiting for the owner's yes)
Only the first 4 to 5 seconds change. Both must end on dad asking what's wrong, so the kept video carries on from "Nothing. I like it." (4.4 s in the original file).

| Hook | Boy | Dad | Pull |
|---|---|---|---|
| A (made) | "Daddy, bad news. Mommy bought another toy." | "What's wrong with this one?" | Bad news |
| B | "Daddy, I counted. This is toy number nine." | "And what's wrong with nine?" | Toys that failed before |
| C | "Daddy, we need to talk about your wife." | "What's wrong with the new toy?" | Someone is in trouble |

**How:** Muse, 5 s, from opening picture 1, then join to the kept video at 4.4 s. Quoted $0.25 each, $0.50 for both.
**Risks:** Muse cannot be told which frame to end on, so there will be a small jump at the join. The boy's and dad's voices may not match the kept part. Make B first and check the join before paying for C. Fallback: a full new take at $0.75.

**Hook B made (2026-12-29, $0.25, total spent $2.88, balance $2.88):** `clips/1A-v2/1A-hookB-v2-take1.mp4`, 15.2 s. All lines word for word.
- The new clip had glowing board edges and mom's marker vanished. Fixed free: mom and the board come from the kept video for the whole clip; only the boy and dad come from the new opening. The join is smoothed over 4 frames. Script: `tools/join_hook.py` (paths and frame numbers are set for hook B).
- Voice pitch is close between the two parts (boy about 296 vs 314 Hz, dad 165 vs 173 Hz, rough measure). The owner still has to judge by ear.
- Reuse this method for every hook B and C made with a still camera.

**Owner kept hook B. Hook C made (2026-12-29, $0.25, total spent $3.13, balance $2.63):** `clips/1A-v2/1A-hookC-v2-take1.mp4`. All lines word for word. Script: `tools/join_hook_c.py`.
- Weaker match than B: the clip came back smaller (672x1216) and tighter, with darker hair and a different board drawing. Size, color and board fixed free. Dad's and the boy's hair still lighten slightly at the join (about 4 s).
- Rough pitch check: dad's line is lower than in the kept video (about 129 vs 173 Hz). The owner must judge by ear. Fallback: one more $0.25 take.
- Lesson: results vary from take to take, so allow for one spare opening per format.

**Hook C take 1 rejected by the owner (2026-12-29): the boy's first line sounds British.** Do not post it. "Natural American accent" once at the top of the prompt is not enough.

**Hook C take 2, draft (needs a yes, $0.25).** Same settings and opening picture. Changes from take 1:
- Line is now "Daddy, we gotta talk about your wife." ("gotta" is an American way of speaking).
- Accent written next to each line: `the boy, an American kid born and raised in Ohio, says in a strong Midwestern American accent, with hard American R sounds, never British: "Daddy, we gotta talk about your wife."` and `Dad, also from Ohio, same accent, light mid-pitched voice, sighs: "What's wrong with the new toy?"`
- Added: `Dad keeps looking at the boy and does not look down.`
- Use this accent wording in every future prompt.

**Hook C take 2 made (2026-12-29, $0.25, total spent $3.38, balance $2.38):** `clips/1A-v2/1A-hookC-v2-take2.mp4`, 15.2 s. Joined with `tools/join_hook.py` (same frame numbers as B). Much closer match: same faces and hair, dad's rough pitch 174 vs 173 Hz. One computer transcript heard "gotta", another "we've got to". The owner must judge the accent. `1A-hookC-v2-take1.mp4` is rejected: do not post.

## Format 3: Rainy Sunday (plan, waiting for the owner's yes)
**Why next:** best evidence of any format while selling a product (1.4M and 662K, beat-maps/E.md). No talking, so no accent or voice problem. Only the first text changes between hooks, so all 3 come from one set of clips.
**Rules from the beat maps:** camera never moves, new time label about every 2 s, board always in view and never named, ends with mom still drawing. Neutral grey light, light on the board's bottom edge only. American home.

| Sec | Time label | Picture |
|---|---|---|
| 0-3 | (hook text) | Rain on the window, toys all over the floor, girl upside down on the couch, mom beside her. Blank board on the low table |
| 3-5 | 2pm | Girl at the table, one small shape glowing |
| 5-7 | 4pm | Greyer outside, three shapes, mom leaning in |
| 7-9 | 6pm | Dusk, mom has a marker too |
| 9-12 | 8pm | Dark. Mom still drawing, girl asleep on her shoulder |

| Hook | First text |
|---|---|
| A | Rainy Sunday. Every toy is already on the floor. |
| B | Rainy Sunday. The iPad's dead. |
| C | Watch who's still drawing at 8pm. |

**Order:** one base picture, owner's OK, then the other times made from it so the room stays the same, then 5 clips of 4 s cut down, text added in editing.
**Price (quoted):** 6 pictures $0.18, up to $0.42. 5 clips $1.00. Total about $1.18, up to $1.42, for 3 videos.
**After that:** format 5, returns desk (one shot, two people talking, like 1A), about $1.35 for 3. Balance won't cover both with room for a remake.

**Approved by the owner (2026-12-29), at most $1.42.** First picture made in 2 versions, $0.06 (total spent $3.44, balance $2.32): `stills/3/noon-1.jpg` (gen_f5fc1bacf84c4a24b89a) and `noon-2.jpg` (gen_f0a57f43cdda498dbf86, recommended: free floor beside the table for the girl to sit and draw). Waiting for the owner's pick before the other times are made.

**Owner picked noon-2. The other times are made (2026-12-29):** `stills/3/2pm.jpg` (gen_0ae7c7972f3844d1a26d), `4pm.jpg` (gen_d64d60816b434877a157), `6pm.jpg` (gen_40c7e07c8c024ed9a112, second try: in the first, mom stayed behind the board), `8pm.jpg` (gen_fca1f3a4ef4e43ee84e7, second try: arm moved in front of the board). 6 more pictures, $0.18. Format 3 so far $0.24; total spent $3.62, balance about $2.14. Still to pay: 5 clips, $1.00.

By hand, free: lit side and top board edges dimmed on 4pm, 6pm and 8pm (`tools/dim_board_edges.py`), window ghost removed on 6pm and 8pm, green face corrected on 6pm.

Lessons: (1) make each time of day from the one before, so the drawings add up. (2) Fix a board fault before using a picture as the base for the next. (3) Say which side of the board the person is on: with the board facing the camera, anyone on the couch is behind it. (4) Known leftover: at 8pm the cat's lines show over mom's sleeve.

**Owner rejected the set (2026-12-29): people face the board from the side, "it doesnt look right".** Cause: the board pointed at the camera while the girl sat at its edge. **Rule for every format: the front of the board always points at the person drawing.** To show both, turn the board about 45 degrees towards the drawer and film from beside them. New 2pm test: `stills/3/2pm-turned.jpg` (gen_110611f8eec545c4a63d), $0.03. Do not use 2pm, 4pm, 6pm, 8pm or noon-2 as they are. Format 3 so far $0.27; total spent $3.65, balance about $2.11. To redo: start, 4pm, 6pm, 8pm ($0.12), then 5 clips ($1.00).

**All 5 redone with the board turned (2026-12-29): use only `stills/3/final/`.** start (gen_e11c7081a25a4681860c, came back with the straight board, so the turned board was moved over from 2pm by hand), 2pm (gen_110611f8eec545c4a63d), 4pm (gen_231d4dae9c8846d59420), 6pm (gen_0cf46bc4333d42c9bf28), 8pm (gen_b91fbd6c5a1b484c9be4). $0.12, no paid retries. By hand: edges dimmed on 4pm, 6pm, 8pm; warm light at the board's base made neutral on 6pm. Format 3 so far $0.39; total spent $3.77, balance about $1.99. Next: 5 clips, $1.00, after the owner's OK (total $1.39 of $1.42).

Lesson: with two reference pictures, the model copied the board angle of the second one. Send only pictures that show the board the way it must be.

**Owner said "Make the clips" (2026-12-29).** 5 Muse clips, 4 s, 720p, $0.20 each, $1.00: start gen_05ac4429f1b64d7e940f, 2pm gen_ce258b052ad74b64b03c, 4pm gen_80b5dd6db8804f9991f0, 6pm gen_cf7fddd6718f4eff8a1b, 8pm gen_2925d2b7514d414ab486. Prompt shape: "camera completely locked", what happens in 0 to 2 s and 2 to 4 s, what must not change (board, drawings, toys), sound (rain and marker, no speech, no music), look. Format 3 total $1.39; total spent $4.77, balance about $0.99.

**Rainy Sunday: 3 videos cut (2026-12-29), waiting for the owner's OK.** `clips/3/3-hookA-v1.mp4`, `3-hookB-v1.mp4`, `3-hookC-v1.mp4`, 13.3 s each. Same body, only the opening text differs. Original clips in `clips/3/parts/`. All 5 clips worked first time. Shots: start 0 to 3.0, 2pm to 5.1, 4pm to 7.4, 6pm to 9.8, 8pm to 13.3. Fixed by hand: pink tint on the base at 6pm, warm spot at 4pm, patch on the table at the start (`tools/rainy_clean.py`); rain at 8pm turned down 7.5 dB (`tools/rainy_edit.py`). Checked: board, stand and drawings hold still in every clip, no speech. Final cost $1.39, total spent $4.77, balance about $0.99.

**Owner's feedback on the 3 videos (2026-12-29): "they are good" but the board is too big; it should be about the size of an A4 sheet.** Measured against mom's head it was about 1.8 times too big. **Rule for every format: the board is A4 (about 30 x 21 cm, 12 x 8 inches). Its height is about one adult head without hair bun, its top edge stays below a sitting adult's hands or chest, a child's hand is about a third of its width.** The v1 videos are not for posting.

Test at the right size: board shrunk by hand to 57% in the start picture (`tools/shrink_board.py`, rough background), then 2pm made from it: `stills/3/a4/2pm.jpg` (gen_3dda1ab89abe4d80874d), $0.03. Format 3 so far $1.42, all of what was approved; total spent $4.80, balance $0.96. In "Bad news, Daddy" the board is about 1.3 times too big (rough measure), small and in the background.

Lesson: fix the size by hand in one picture first, then build the others from it.

**A4 redo, filmed closer (2026-12-30, owner said yes to about $0.89).** Pictures in `stills/3/a4/`: 4pm gen_08ae3cb60d424a80b8ff, 6pm gen_90af466e8541472786d0 (rejected: mom sat behind the board) then gen_90649c3a04c34ed08bc3 (kept), 8pm gen_a0489589778a4d679b8f. 4 x $0.03 = $0.12, one more than planned. Balance $0.84 by count. Still to make: 4 clips, $0.80, so the redo comes to $0.92, $0.03 over the quote.

The opening clip was fixed by hand for free (`tools/a4_opening.py`): big board covered with clean pieces of the lined-up pictures, small blank board added, then cropped closer. Clip: `clips/3/parts-a4/start.mp4`.

Lesson: when someone must change sides of the table, say "MOVE her to the left side, first remove her completely from the right" in its own request. Buried in a longer request it was ignored.

**A4 clips made and cut (2026-12-30).** 2pm gen_1a5bec75ad5c486e92f0, 4pm gen_69993bb00e6041faabe5, 6pm gen_88c99605e4f64a739c37, 8pm gen_b931d645f7854d4eb4bd. 4 x $0.20 = $0.80, all kept on the first try. Checked at 2 frames a second and zoomed on the board: size, place and drawings hold still. No speech.

Final videos, 13.2 s each, **kept by the owner (2026-12-30)**: `clips/3/3-hookA-v2.mp4`, `3-hookB-v2.mp4`, `3-hookC-v2.mp4`. The v1 files (board too big) are not for posting. Cut with `tools/rainy_edit_a4.py`. The 2pm rain came out almost silent, so one steady rain track from the 4pm clip runs under the whole video. Use this for every video cut from several clips.

Format 3 total $2.34 ($1.42 first version and size test, $0.92 A4 redo). Total spent $5.72, balance $0.04.

## Format 5, returns desk: American script (approved by the owner 2026-12-30)
One locked shot, about 15 s, both faces in frame. US living room. A girl of 6 in an oversized blazer and glasses sits behind a kid-size desk with a pile of toys beside it. Mom stands at the desk like a customer. Board is A4, lying on the girl's side, front towards her, filmed from beside her. The girl stays unimpressed to the end.

| Sec | Picture | Line |
|---|---|---|
| 0-3 | Mom at the desk | A: "Hi. I'd like to return eleven toys." B: "Hi. I'd like to return an iPad. It's too good." C: "Hi. Do you have one he'll pick up himself?" |
| 3-5 | Girl looks over her glasses, stamps a form | A and B: "Not your fault, ma'am." C: "One moment, ma'am." |
| 5-8 | Girl stands the blank board on the desk | "This one does nothing." |
| 8-10 | Mom, puzzled | "Nothing?" |
| 10-13 | Girl draws one line, it lights up | "Till you start it." |
| 13-15 | Mom reaches for the marker, girl moves it away | "Take a number." |

Estimate about $1.35 for 3; get a fresh quote first. Balance $0.04, top-up needed.

**Returns desk picture (2026-12-30), waiting for the owner's OK:** `stills/5/start.jpg` (gen_a2935d7f20d349e1b466). 3 tries, $0.09: the first (gen_740bda35e7744dcf8ecd) showed the board from behind, an edit (gen_d09a71555c174a8cac58) did not turn it, then the right board was placed by hand (`tools/returns_place_board.py`) and the model cleaned it up. Total spent $5.81, balance $9.95 after a $10 top-up. Next: one 15 s clip $0.75 plus two 5 s openings $0.25 each = $1.25 (backup routes could cost more, so cap each at the quote).

Lesson: the model will not turn a board it has already drawn. Place it by hand first, then ask only for clean-up.

**Returns desk opening A made (2026-12-30), waiting for the owner's OK:** `clips/5/5-hookA-v1.mp4` (gen_5328366312834eecb923), 15 s, $0.75, took over 10 minutes. All 6 lines correct and in order (transcribed), board holds still and stays blank until she draws, only the bottom edge lights clearly. Notes: the bottom light is a little blue; she points loosely when she says "This one does nothing", not clearly at the board; 2.5 s without talking between "Nothing?" (8.3 s) and "Till you start it" (10.8 s) while she draws. For B and C: join at about 3.4 s, before "Not your fault, ma'am" (3.9 s); C needs its own reply line, so its join comes at about 5.4 s. Total spent $6.56, balance $9.20.

**Returns desk opening A REJECTED by the owner (2026-12-30).** Not for posting. (1) She draws behind the board: the panel's edge shows over her hand. Cause: in the picture the girl sits further from the camera than the board, so she can only reach it from behind. (2) Board shape: on screen 155 wide by about 170 tall, but A4 on its side is wide. Also missed in review: a green dot glows before the marker touches, the side edges light up, the pointing is vague. The review passed it; new rules in REVIEW-CHECKLIST.md.

**Cheaper way to make it:** same total seconds, but the hardest part first. Body with the drawing 10 s ($0.50), then three 5 s openings ($0.25 each). A fault in one part then costs only that part.
Rechecked the 6 kept videos: hands are in front of the board in all Rainy Sunday shots, accents American in "Bad news, Daddy" A, B and C.

**Returns desk picture v2 (2026-12-30), waiting for the owner:** `stills/5/start-v2.jpg`. Three tries at $0.03 = $0.09 (gen_5fe986d766134ae883f9 rejected: her hand behind the panel; gen_4aa2d3b3dccb4c1080e0 rejected: right shape, but the stand's feet were lost; gen_1135900587d44df4b5bb used as the base: hand in front, right stand, but board 0.87 wide to 1 tall). Board then widened by hand, free, with `tools/returns_widen_board.py`: now 1.19 to 1 on screen while turned, finger in front of the edge. Small leftover: a soft blurred patch on mom's jeans seen through the panel.
Lesson: the model keeps the old camera and shrinks the board's width even when told not to. Measure the corners every time; fix the shape by hand instead of buying more tries.
Total spent $6.65, balance about $9.11.

**Owner approved picture v2 and the 10 s drawing part ("Make drawing part", 2026-12-30).** Muse, 10 s, 720p, $0.50: gen_134d201de3634fcc8f21. Prompt change from v1: hand and marker "between the camera and the panel the entire time, never seen through the plastic"; blank until the tip touches; top and side edges never lit.

**Returns desk drawing part, take 1 (2026-12-30), waiting for the owner:** `clips/5/5-body-v2.mp4`, 10 s, $0.50. Reviewed with REVIEW-CHECKLIST.md. Pass: hand and marker in front of the panel in every zoomed picture (5 a second), line grows from the marker tip, board still, wide and blank before drawing, top and side edges unlit, all 4 lines spoken (0 to 1.7, 2.0 to 2.9, 5.6 to 7.0, 7.6 to 8.8 s), accents heard as American (listening model, 70 of 100 sure). Faults: the light along the bottom edge is off while the line glows (can be added by hand, free); mom's last face is a bit big (can be trimmed from about 9.2 s); the line is a bent hook, not one simple curve. The transcriber missed "Nothing?" on the full clip but found it on a short cut: always recheck a missing line that way. Total spent $7.15, balance about $8.61.

**Returns desk openings started (2026-12-30, owner: "Make the 3 openings").** 5 s each, $0.25: A gen_a9496b93a2694f959e77, B gen_1a5fb97385e74070b7e0, C gen_48d06a7f2c1d4e308d2d. Start picture: the drawing part at 1.9 s. Muse can't take an end picture, so the last pose (finger on the board's top left) is asked for in words. Bottom light added to the drawing part by hand with `tools/returns_bottom_light.py`, free.

**Returns desk B and C finished (2026-12-30), waiting for the owner:** `clips/5/5-hookB-v2.mp4` (13.9 s), `5-hookC-v2.mp4` (13.8 s). Opening cut at 4.7 s (B) and 4.6 s (C), then the drawing part 12% closer, which hides the stamp's small jump; end trimmed at 9.15 s of the drawing part; loudness evened (`tools/returns_join.sh`). Pass: hand in front, board still, wide and blank before drawing, all lines in order, accents heard as American on every line. Faults: stamp leaves no mark on the paper; in C she stamps twice. The listening model reported a "digital" drawing noise; checked by hand: only quiet taps and rubbing, about 20 dB under the voices. Opening A still being made.

**Owner kept returns desk B and C (2026-12-30).** 8 of 24 videos kept.

**Returns desk A finished (2026-12-30), waiting for the owner:** `clips/5/5-hookA-v2.mp4`, 13.8 s. Took up to 39 minutes to make (B and C under 8). Cut at 4.6 s, because a pale smudge shows beside her finger from about 4.67 s. Passes the same checks as B and C; the stamp leaves no mark here either. Format 5 cost: v1 $0.75 and its pictures, then picture $0.09 + drawing part $0.50 + openings $0.75. Total spent $7.90, balance about $7.86.

**Owner kept returns desk A (2026-12-31).** Format 5 complete. 9 of 24 videos kept.

## Format 4, The wall: American script (draft 2026-12-31, waiting for the owner's yes)
No talking, like Rainy Sunday. One body, three opening texts. About 13 s. Dim late afternoon light throughout, so no light has to be switched off.
| Sec | Picture | Text |
|---|---|---|
| 0-4 | Boy of 5 on tiptoe finishes a huge green crayon dinosaur on the living room wall. A new easel with blank paper stands beside him, untouched. Mom stands in the doorway, holding a dish towel, frozen | A "I bought him an easel. He chose the wall." B "5:40. I'm cooking. He found a crayon." C "He just wanted somewhere to draw." |
| 4-8 | Same dinosaur, now on the clear board on the coffee table: the last line glows green. His hand is in front of the panel | |
| 8-13 | Mom, beside him, smiles at it, then looks back: dad is at the wall adding a party hat to the crayon dinosaur. Dad freezes | |
Changed from 4A: no shot of mom putting the board together (hand-overs go wrong), lights stay the same.
Board rules: drawer nearer the camera than the board, board turned 25 to 30 degrees, wider than tall, A4 size, bottom light only.
Cost: 3 pictures at $0.03 (up to $0.18 with retries) + 13 s of clips at $0.05 = $0.65. About $0.75, up to $0.85 for all 3 videos.

**Formats 4, 7, 2, 6, 8 (2026-12-31):** made while the owner was away. Scripts, costs, faults and lessons are in AUTOPILOT.md. Joined with `tools/join_clips.py`.
