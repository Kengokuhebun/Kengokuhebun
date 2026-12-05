# Vox-style video references — teardown (2026-12-04)
Files: v1.mp4 (33s), v2.mp4 (30s), v3.mp4 (33s), all 720x1280. Transcripts v1/v2_transcript.txt (Whisper small.en), v3 is silent. Contact sheets in frames/.
These are NOT ads. v1/v2 are editor tutorials (After Effects) on how Vox animation is made; v3 is a silent showcase of the finished style. They give us MOTION CRAFT; structure/script comes from the Ron playbook + our winners.

## Motion/look recipe (from v1, v2)
- Posterize time: whole comp cut to ~12 fps (choppy, organic). v1: "set to 12 frames per second".
- Long ease ends: 1–2 s settle on movements ("really smooth ease ends over a long period of time").
- Never solid colours: everything mapped to a texture (paper grain, speckle). v2 shows red "12" disc with texture, serif type with ink wear.
- Chromatic aberration layer over everything (subtle RGB split), plus added grain/exposure.
- "Cutting the curve" match cut (v1): animate scale on image 1 with strong easing, parent image 2 to image 1 so they share the same motion, cut at the moment of peak speed -> invisible transition.
- Captions: 1–2 words at a time, condensed bold, white on red pill or plain, bottom third; ~3.6 words/sec spoken (v1 106 words/29s; v2 95 words/26s).
## Showcase composition (v3, silent)
- Off-white paper cards, serif + small sans labels, thin black bracket/diamond frames, a number counter [200 -> 201], magnifier on a green card, a solid-but-textured red card for the turn ("But there's a..."), cut-outs (honeycomb, anatomy, portrait) on textured paper.
- New scene every ~1–1.5 s; each scene is one idea with one cut-out + 2–5 words of type; scale-punch transitions between scenes.
## What transfers to Glowling (all renderable in code: HTML timeline -> frames -> ffmpeg)
12 fps posterize (render at time=floor(t*12)/12), ease-out 1–2 s, grain + paper texture overlay, SVG chromatic aberration, match-cut scale transitions, red pill captions, bracket frames, number counter (e.g. 5:40 pm clock), magnifier/arrow doodles.
## Cautions
- Style only. No Vox name/logo, no copyrighted footage (v1 uses a stock White House photo; v3 uses stock people).
- Our scripts/claims stay brand-true: no fake stats/doctors, no scarcity beyond the real Christmas Sale label, real product photos only.

## Style kit received (2026-12-05) — Resource Boy packs (NOT in repo: licence forbids uploading source files to repositories)
Transparent Tape (100 PNG, transparent), Glitch Overlays (200 JPG, black bg, 3840x2160, screen-blend), Torn Paper (106 PNG, transparent). Kept in session scratchpad only. style_test_5s.mp4 = rendered test (12 fps posterize, long ease/overshoot drop-ins, torn strip + tape + polaroid + ink stamp, grain, RGB split); a rendered output, not a source file.
