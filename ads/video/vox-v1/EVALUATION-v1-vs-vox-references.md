# Evaluation: Glowling Vox v1 cuts vs the reference Vox videos (2026-12-05)

Compared: our five cuts (`renders/glowling_vox_V1..V5.mp4`) vs the references the user supplied (`ads/research/vox-videos/v1.mp4` match-cut tutorial, `v2.mp4` Vox-look tutorial, `v3.mp4` silent Vox-style showcase) plus the Ron playbook and the gbro collage repo.
Visual side-by-side: `EVAL-ref-vs-ours.jpg`. Proof of the upgraded standard: `eval-proof/PROOF-v2-style-frames.jpg`.

## Verdict
The script, sync and offer logic are solid (built from the L1 winner, every line timed to its word, ledger-wipe callback). The production is not at reference level: roughly 4.5/10 against v3. The gap is not effects (12 fps, colour split and grain are already right). It is what fills the frame: we put small doodles and stamps in the middle of a big empty parchment page, while the references fill the frame with real photographs, people, archival illustration and big type, and move between them with match cuts. We also used about 5% of the assets already available to us.

## Measured gap (same method on both, 4 fps samples; v3 measured on its content panel)
| Metric | Reference v3 | Ours V2 | Ours V4 | Read |
|---|---|---|---|---|
| Detail coverage (share of frame with visual detail) | 0.34 | 0.23 | 0.20 | ~35-40% emptier frames |
| Edge density | 0.10 | 0.06 | 0.06 | less to look at |
| On-screen motion (mean frame change) | 14.5 | 5.1 | 4.8 | about 3x less movement |
| Colourfulness | 33 | 35 | 33 | equal: colour is not the problem |
| Burned-in captions | v1/v2: every 1-2 s | none | none | biggest single gap for muted autoplay |
Our "100% frames moving" is inflated by film grain; at least one V2 frame (~18 s) is completely blank parchment while an element drops in from off-screen.

## Scorecard (reference behaviour -> ours -> fix)
| # | Dimension | Reference does | Ours does | Score | Fix |
|---|---|---|---|---|---|
| 1 | Frame fill and scale | Images fill 50-100% of the frame and bleed off the edges | Small objects centred on parchment, 60%+ empty | 3/10 | Full-bleed photos as scene bases; objects at 60-120% of frame width; let things crop off edges |
| 2 | Image type | Real photos and archival illustrations cut out (anatomy plate, planet, bee macro, products row) | 5 stock-looking generated objects + line doodles; one product photo reused 3 times | 3/10 | Use our 80+ existing images (below); halftone treatment for "archive" feel |
| 3 | Human emotion | A real face at huge scale (sneezing man) | One small selfie; no child's face at all | 2/10 | Pain = kid lit by tablet (pain_cold_a/b); desire = kid drawing (pain_warm_a/b, p1, p8); parents (personas) |
| 4 | Captions | Bold 1-2 word captions on every line (v1/v2) | None (only stamps) | 0/10 | Word-synced red-pill captions from our sentence timings |
| 5 | Typography | Serif headline + italic accent word in a second colour, yellow highlighter, numbered red circles, flip counter in brackets | One serif strip style + ~20 red stamps per video | 4/10 | Add the four reference type devices; cap stamps at 4-5 per video |
| 6 | Transitions | Match cut at peak velocity ("cutting the curve"), photo -> line-art morph, mask reveals (hexagons), scale punch | Elements pop on/off; drop-ins; one glitch | 3/10 | Build: match-cut scale punch, photo -> line-art cross-dissolve, shape-mask reveal |
| 7 | Motion | Constant camera push/pan inside photos, 1-2 s eases | 2.5% scene push only; long holds on single stamps | 4/10 | Ken-Burns push/pan on every photo, parallax between 3 layers |
| 8 | Texture | Crumpled paper, grid paper, ink-worn type, coloured paper blocks | One flat generated parchment | 5/10 | Pull crumpled paper / ink / arrows packs; add grid-paper and coloured card blocks |
| 9 | Colour system | Neutral paper + 1-2 strong blocks (green, red, yellow) | Neutral + red stamps | 6/10 | Use the brand glow colours as blocks |
| 10 | Look FX (12 fps, colour split, grain) | Yes | Yes | 7/10 | Keep; make colour split subtler on text |
| 11 | Sound | Real marimba library bed | Synth marimba + TTS voice | 5/10 | User ear test; swap in a licensed/Pixabay bed if it sounds synthetic |
| 12 | Story and sync | Narrative explainer | L1-mapped script, word-timed, callback | 8/10 | Keep |

## Frame-level defects in our cuts
- Blank or near-blank frames during drop-ins (V2 ~18 s); several 1-2 s holds on a single stamp.
- Mechanism diagram is a zigzag in a rectangle: it does not read as "light trapped inside a clear board". We have a real side-profile photo of the board that can carry this.
- The dinosaur doodle sits on a board photo that already says CREATE: two drawings fight.
- The same lifestyle photo (V1 selfie) is the hook, the product scene and the offer crop.
- Stamps everywhere (~20 per video) make every beat look the same.
- "You hand it over" has no hand; the tablet, tiles and cloth look like catalogue stock.
- Offer shows one crop of boxes; we already own a three-board image with a free tracing book (g2) and an "everything in the box" image with the tracing book and "markers sold separately" label (newbox/p9) and did not use them.

## Resource audit
Used in v1: 2 product images (V1 selfie, p7 crop), 5 generated cut-outs, 3 Resource Boy packs (tape, torn paper, one glitch frame), our synth bed, open-source TTS.
Available and unused (already on disk, all ours or generated by us in this project):
| Asset | What it is | Best beat |
|---|---|---|
| raw/b2A1, bA1 | Board with "My 5-year-old asks for this by name" written in glow | Hook V1/V2 (product IS the caption) |
| raw/b2A2, bA2 | Board: "Plug it in. Hand over the markers. That is the whole setup." | Hook V1-V3 |
| raw/b2B1, bB1 / b2B2, b3B2 | Board: "$847 since January." / "That is what I added up at 5:51 pm..." | Hook V5 |
| raw/pain_cold_a, pain_cold_b | Child lit by a tablet at the stove | "At 5:40 the iPad is right there", "you hand it over" |
| raw/pain_warm_a, pain_warm_b | Child drawing on the glowing board at the stove | "It works the other way", "he draws" |
| wave1/P2_two_glows | Tested diptych (cold tablet vs warm board) | The turn |
| raw/i4_a, i4_b | Tablet and board side by side on the counter at night | "A screen brings its own" vs "the other way" |
| brick/raw3_left, raw2_right | Drained brick figure with tablet / cheerful figure at board | "You hate that it works" / payoff |
| /tmp/ref/side_profile | Real photo, child at the board, side angle | Mechanism (photo -> line-art match cut) |
| raw/closeup1, closeup2 | Board glowing (rocket, smiley) on black | Product hero, "it just sits there" |
| /tmp/ref/g2 | Three boards (rocket, rainbow, dinosaur) + free tracing book | Dinosaur beat (crop) and Buy 2 Get 1 offer |
| /tmp/ref/newbox, p9 | Everything in the box incl. tracing book and "markers sold separately" label | Markers line, tracing book |
| /tmp/ref/p1, p8 | Child drawing at desk; "Dinner's on" kitchen scene | "Not a babysitter", desire |
| raw/persona_* (6), man, family, woman_kids | Parents holding the board | 0.3 s montage on "This is the Glowling" |
| raw/din_*, sd*, nb6_* | Christmas dinner table with boards | Offer / gift context |
| ritual-swipe/generated ad2_bin | Toy bin with easel and kit | "It all ended in the garage" |
| cbo-prep/kids_christmas_sale | Parent + kids with boards | Offer |
Reachable online now: Resource Boy direct pack downloads (files.resourceboy.com; e.g. crumpled paper, ink, hand-drawn arrows, doodles, scribbles, grunge frames, coffee stain; licence per pack, files stay out of git); Openverse (Creative Commons search API, rate-limited for anonymous use) for CC0/public-domain archival illustrations; Kie generation for archival-style plates (e.g. vintage clock engraving).
Blocked from this container: Pixabay, Pexels, Freepik, Rawpixel, PublicDomainPictures, Wikimedia file host (403/connection refused).
Honesty note: most lifestyle and board images above are AI-generated or AI-edited creatives from this project, not customer photos. They are product-accurate composites we already run as ads; persona/people images may need Meta's AI label. The board-with-text images carry the same persona claims as the live L1 hook.

## v2 production standard (what changes)
1. Every scene is built on a full-bleed photo or illustration (Ken-Burns push/pan), with paper texture multiplied over it; objects cut out at 60-120% frame width, bleeding off edges.
2. Burned-in captions on every line, 1-2 words, word-synced (we already have sentence timings; add word timing from Whisper).
3. People: child at stove with tablet (pain), child drawing (desire), parent montage (product).
4. Halftone treatment for the pain world, full colour only where the glow is (proof frame B): the screen glows, the room is grey newsprint.
5. Photo -> line-art match cut for the mechanism with drawn light paths (proof frame C).
6. Type devices from the references: serif headline + italic red accent word, yellow highlighter, flip counter in brackets for 5:40 / $847, numbered red circles for the ledger.
7. Transitions: cutting-the-curve scale punch between scenes, hexagon/shape mask reveal for the montage, one glitch at the turn.
8. Stamps limited to 4-5 per video (GARAGE, IT WAS NEVER YOU, NO APP / NO SOUND, MARKERS SOLD SEPARATELY, FREE).
9. Offer uses the real three-board + tracing-book image and the box-contents image; callback wipe kept.

## v2 shot map (body shared by all five hooks)
| Beat | Base image | Overlay / device |
|---|---|---|
| Hook V1/V2 | b2A1 board ("asks for this by name") full-bleed | caption BY NAME; then b2A2 "whole setup" with highlighter line |
| Hook V3 | b2A2 / bA2 | captions PLUG IT IN / MARKERS / NO APP / NO SOUND |
| Hook V4 | listing-card collage (code) over blurred i4_a | caption HEADS-UP, stamp NOT FROM GLOWLING |
| Hook V5 | b2B1 "$847 since January" then b2B2 | flip counter $847, caption 5:51 PM |
| Ledger "kit, easel, tiles" | numbered red-circle list on grid paper, real cut-outs at large scale | caption per item, strike lines |
| "ended in the garage" | ad2_bin full-bleed halftone | stamp GARAGE |
| "At 5:40, the iPad..." | pain_cold_a halftone with only the screen in colour | flip counter [5:40], caption RIGHT THERE |
| "You hate that it works / hand it over" | pain_cold_b push-in; brick zombie inset | caption IT WORKS / ANYWAY |
| "It was never you" | glitch -> match cut into P2 two-glows | stamp IT WAS NEVER YOU |
| "Most toys... a screen brings its own" | i4_a split: toy box left, tablet right | captions |
| "It works the other way" | i4_b then pain_warm_a | caption THE OTHER WAY |
| Mechanism | side_profile photo -> line-art morph, light paths draw | serif "The light stays *inside*", caption CLEAR ACRYLIC |
| "He draws a dinosaur. The tail glows." | g2 dinosaur board crop, tail glow bloom | caption THE TAIL GLOWS |
| "If he stops, it just sits there" | closeup2 idle glow, slow push | caption JUST SITS THERE |
| "No app, no sound" / "not a babysitter" | brick cheerful + p8 | stamps NO APP / NO SOUND |
| Product | persona montage 6 x 0.3 s (hex mask) -> closeup1 hero | serif product name, CLEAR ACRYLIC / WHITE STAND labels |
| Markers sold separately | newbox crop of markers with its own label | stamp |
| Offer | ledger returns and is wiped (callback) -> g2 three boards + tracing book | flip 2 -> 3, stamp FREE, caption 30-DAY GUARANTEE |

## Cost and effort
No new credits are needed for most of v2 (existing images, code-built effects, open-source voice). Optional: a few Kie archival-style plates (~1 credit each) and 2-4 Resource Boy pack downloads (large zips, kept out of git). Engine work: captions, full-bleed layer, halftone, photo-to-line-art, flip counter, match-cut punch, mask reveal, montage.
