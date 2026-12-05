# Vox-style video v1: five hook cuts (built 2026-12-05)
Files: renders/glowling_vox_V1..V5.mp4 (1080x1920, 24 fps picture posterised to 12 fps, RGB split + grain). Voice: Kokoro-82M (open source) locally; V1 = US female (af_heart), V2-V5 = British male (bm_george). Music: synthesized marimba bed (music/), ducked under the voice. Engine: engine/ (HTML timeline -> frames -> ffmpeg), sentence timings in build/sentences.json.
V1 L1 hook faithful (first person) | V2 L1 hook third person | V3 L1 setup-only (fully true) | V4 FS2 "heads-up" hook | V5 number-first ($847).
Assets: real photos = the existing ad/PDP images (V1_selfie-sticky crops, p7 close-up); generated cut-outs (kit, easel, tiles, tablet, cloth) in assets/. Resource Boy torn paper/tape/glitch packs are used in the renders but NOT stored in the repo (licence).
QA done: Whisper transcript of each final mp4 vs script similarity 0.97-0.98. Frame sheets reviewed. Not done: human listen/watch, claims sign-off.
Known weaknesses: sparse composition in places (lots of parchment), tablet/tiles/cloth are stock-style generated objects, "illustration" dino overlay sits on a board photo that already shows a CREATE drawing, some stamps overlap, V1 persona voice/claim, tape pieces subtle.

## v2 rebuild (2026-12-05) — renders/glowling_vox2_V1..V5.mp4  (supersede the v1 renders)
What changed (per EVALUATION-v1-vs-vox-references.md):
- Every beat sits on a full-bleed base with a slow push (Ken Burns) and a match-cut "punch" at every scene change.
- Word-timed burned-in captions on every line (1-3 words, red pill), chunked so no caption ends on "the/a/to".
- Real/creative imagery from our own library instead of doodles: hook boards that write the L1 hook in glow (b2A1/b2A2/b2B1), child lit by the tablet at the stove in grey halftone with only the screen in colour (pain_cold_a/b), toy bin in halftone for "garage", drained/cheerful brick figures, cold/warm diptych for "it was never you", tablet+board counter shot, child drawing (pain_warm_a, p8), real side-profile photo dissolving into a pencil sketch for the mechanism, dinosaur board (g2 crop), idle smiley board, six-parent hexagon montage, rocket hero, the box-contents "markers sold separately" crop, the three-board offer image and the tracing book.
- Reference type devices: serif headline with italic red accent word, yellow highlighter sweep, flip counters in brackets (5:40, 5:51, 2 -> 3, 1 -> 30), numbered red circles for the ledger with hand-drawn strike-throughs.
- Stamps reduced to ~6 per video. Ledger callback and cloth wipe kept.
- Textures: Resource Boy crumpled paper (light overlay everywhere, heavy/dark as bases), hand-drawn arrows, plus the earlier tape/torn/glitch packs. These packs stay OUT of git (licence); engine paths point to the session scratchpad.
Measured vs reference v3 (same method): detail coverage 0.51 / 0.47 vs 0.34 (paper texture inflates this), edge density 0.107 / 0.101 vs 0.103, motion 16.4 / 17.6 vs 14.5. v1 was 0.23 / 0.06 / 5.1.
Still not done: human watch/listen, a licensed or Pixabay music swap if the synth bed sounds cheap, claims sign-off. Known nits: hexagon montage tiles are small; the dinosaur board still shows its "FREE" ribbon; captions are char-timed (+/- ~0.15 s), not forced-aligned.

## v3 (2026-12-05) — renders/glowling_vox3_V1..V5.mp4 (supersede v2)
- Drained brick figure now drops in at the start of "You hate that it works" and stays through "You hand it over anyway" (~3.3 s on screen, was under 1 s), placed lower so it does not collide with the headline.
- Sound design added: ~100 timed effects per video (whoosh on every scene cut aligned to the cut, stamp thumps on impact, paper slides and tape on photos, typewriter-key clicks on every flip-counter change, scribble on highlighter and strike-throughs, shutter clicks on the parent montage, glitch on the turn, cloth wipe on the callback, soft pops on headlines/pills). SFX sit ~11 dB under the narration; Whisper check on the final mixes still 0.97-0.98.
- SFX source: Freesound, CC0 only (commercial use OK, no attribution needed); provenance in sfx/CREDITS.md; single hits cut and normalised by sfx/prep_sfx.py. Audition file: sfx/SFX-AUDITION.mp3.
- BBC Sound Effects archive was checked and NOT used: its free licence covers personal/educational/research use only; ads need a paid licence.
