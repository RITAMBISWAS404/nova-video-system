# Nova by Ambitio · Video brand guidelines

Brand guidelines for Nova videos and reels. Nova by Ambitio is Ambitio's undergraduate admissions guidance brand: mentors and a clear plan that help students choose, build and apply to universities abroad. Website: https://nova.ambitio.club

Visual guide with live motion graphics: https://ritambiswas404.github.io/nova-video-system/

## Logos

- Primary: Nova wordmark, white, for dark backgrounds. `logos/nova-wordmark-white.svg`
- Light backgrounds: Nova wordmark, black. `logos/nova-wordmark-black.svg`
- Lockup: nova left, ambitio right, white. Covers and end cards. `logos/lockup-nova-ambitio-white.svg`
- Parent brand: Ambitio wordmark, white `logos/ambitio-wordmark-white.svg`, black `logos/ambitio-wordmark-black.svg`
- Rules: white on footage and on the black plate. Clear space equal to the wordmark's height. At least 140 px wide on a 1080 px frame. Never recolour, stretch, outline or add effects.

## Colours

| Role | Name | Hex | Use |
|---|---|---|---|
| background | Nova black | #090909 | Every ground: plates, end cards |
| primary | Nova amber | #EFA022 | The one key phrase, number, name or action per frame |
| accent | Deep amber | #D58300 | Glows and the dark end of amber gradients, never on text |
| surface | Surface | #141414 | Under glass cards |
| text | White | #FFFFFF | Payoff lines, captions, quotes |
| text muted | Lead grey | #7F7F7F | Lead-in lines, on the plate only |
| text meta | Meta grey | #BFBFBF | Programmes, roles, "Admitted to" |

Rules: one accent per frame. Grey sets it up, white pays it off, amber marks the one thing that matters. Never mix with the Ambitio PhD look (white with crimson #B1060F). No orange or purple gradients, no other hues.

Surfaces: glass card = white 11% to 2% over #141414 with a 1 px white 15% edge. Warm glass (results only) = 110° #413524 to #141414. Amber glow = deep amber 35% fading to clear, only on the end card, the Admitted pill and the journey line's end dot.

## Typography

One typeface: **Host Grotesk** (Google Fonts). Weights 400, 500, 600. Nothing heavier, no second face. Sentence case.

Sizes for a 1080 px wide frame:

| Role | Size | Weight | Tracking |
|---|---|---|---|
| Hook title | 88 px, line 1.08 | 400; key phrase 600 in amber | -0.05em |
| Story line | 72 px, line 1.13 | 400 | -0.05em |
| Quote | 64 px, line 1.13 | 400 | -0.05em |
| Caption | 54 px, line 1.2 | 500 | -0.02em |
| Caption keyword | 88 px, line 1.05 | 600 | -0.04em |
| Name | 56 px | 500, amber | -0.03em |
| Role, programme | 34 px | 400, #BFBFBF | -0.02em |
| Chip | 28 to 32 px | 500 | -0.01em |
| Series label | 26 px, capitals | 500 | +0.12em |
| Big number | 200 to 220 px | 400, tabular figures | -0.04em |

## Corners, edges, light

- Radii: 999 px pills and chips; 44 px cards; 32 px tiles and bars.
- No drop shadows on cards. Edges are 1 px white at 10 to 18%.
- Text over footage: shadow black 45%, blur 6 px, 2 px down. If a bright frame still fights the text, a feathered darken behind it at most 25%, never a box.

## Motion

Quick start, long soft landing, then still.

- Enter: ease out (expo), cubic-bezier(0.16, 1, 0.3, 1).
- Exit: ease in (expo), cubic-bezier(0.7, 0, 0.84, 0), 6 to 9 frames, always faster than the entrance.
- Travel (the journey line, camera moves): ease in-out, cubic-bezier(0.65, 0, 0.35, 1).
- Linear only for backgrounds that loop.
- Durations at 30 fps: caption word blur-in 4 frames (0.13 s); keyword or chip settle 94% to 100% in 8 frames (0.27 s); title line mask reveal 14 frames (0.47 s), lines 5 frames apart; card rise 18 to 22 frames (0.6 to 0.73 s); number odometer roll 18 frames (0.6 s); strike draw 8 frames.
- Principles: one continuous piece, never a run of slides; something carries across every cut (the gold journey line is the signature); holds stay still; no bounce, elastic, glitch, scramble or typewriter captions; the element that matters gets the longer move.

## Canvas

- Reels 9:16, 1080 × 1920 (primary). Feed 4:5, 1080 × 1350. YouTube 16:9, 1920 × 1080.
- Safe area on 9:16: text between 270 px and 1248 px from the top, 88 px side margins (top 14% and bottom 35% clear). The right edge holds the like and comment buttons.
- Zones: hook from 290 px; one card at a time between 520 and 1000 px; captions centred on 940 px; bottom band 1040 to 1236 px for the lower third or the journey line, never both. While a card is up, captions step aside.
- One focal element per scene, three at most, at least 40% empty.

## Motion graphics (Cardboard code graphics, 1080 × 1920)

Change only the `cfg` block at the top of each file.

1. Hook title (`components/hook-title.tsx`): the first words, grey lead, white payoff, amber key phrase. 0 to 3 s.
2. Caption lockup (`components/caption-lockup.tsx`): small connecting words, keyword large; words blur in on their spoken time.
3. Lower third (`components/lower-third.tsx`): amber name, grey role, optional chip. Once per speaker.
4. Chip (`components/chip.tsx`): glass category or step pill; amber only for "Admitted".
5. Journey line (`components/journey-line.tsx`): the gold line, a dot per beat, glowing end dot on the result. One long item under the whole story.
6. Stat reveal (`components/stat-reveal.tsx`): one number rolling up, unit small, meaning under it.
7. Admit card (`components/admit-card.tsx`): warm glass decision card with the Admitted pill.
8. Compare bars (`components/compare-bars.tsx`): grey for the usual way, amber for ours, source on screen.
9. Essay card (`components/essay-card.tsx`): document card; clichés struck through, the real line highlighted.
10. Quote (`components/quote-card.tsx`): the student's own words, curly quotes, name in amber.
11. Comment CTA (`components/comment-cta.tsx`): comment bar, the word types in, amber send button.
12. End card (`components/end-card.tsx`): Nova wordmark, by ambitio, one call to action.
13. Nova plate (`components/nova-plate.tsx`): near-black ground with one amber glow and grain; optional grid and series header.

## Reel recipes

- Success story, 30 to 40 s: hook title with the result, "Success story" chip; journey line under everything with a step per beat (where it started, the hard part, what changed); essay card or stat reveal for the work; admit card with a chime on the pill; quote; end card.
- Essay breakdown, 20 to 30 s: plate with grid and series header; hook ("Most essays open the same way."); essay card strikes two clichés, then highlights the real line; optional mentor A-roll with lower third and captions; comment CTA or end card.
- Mentor talking head, 30 to 60 s: the first spoken line is the hook, captions from frame one; lower third in the first 3 s; jump cuts alternate 100% and 112%; a B-roll cutaway every 6 to 8 s; one stat or chip; end card.
- Number reel, 12 to 18 s: hook title with the question; compare bars; stat reveal; end card.

## Footage and imagery

- A-roll: vertical, eyes a third down the frame, chest up, centred or a little left. Clean sound. Cut dead air; alternate 100% and 112% to hide jump cuts.
- B-roll: the student at work, a mentor on a call, the Nova dashboard, campus and city, the decision moment, hands and details. 1 to 2.5 s a shot, cut on the word it shows. Blur private details.
- Photography: real students and mentors, natural light, cut-out portraits on black for covers. No stock smiles, no AI-plastic portraits.
- Screenshots: the Nova dashboard, full frame, no device frame, no tilt.
- Illustration: none; use the motion graphics instead.
- Grade: match to the A-roll; warm by a touch; blacks near #090909; ease saturation off blues and greens so amber stays the only warm accent.

## Sound

- Music: warm and minimal (piano, soft electronic, light percussion), no lyrics under speech, ducked well under the voice. Only music we have the rights to.
- Sound effects, quiet: soft whoosh for a card, soft tick for a step or chip, light ticks for a number roll, pen scratch for a strike, soft keys for typing, warm chime on "Admitted", low swell on the end card.
- Delivery: about -14 LUFS integrated, peaks under -1 dBTP.

## Voice

Personality: a perceptive mentor. Sage first (expert judgement, perspective, honesty), Explorer second (curiosity, discovery). Elevated but not elitist, ambitious but not prestige-obsessed, warm but not sentimental, playful only when earned. Internal essence: earned confidence (not a tagline).

Traits: observant, plain-spoken, specific, calm, encouraging.

Do:
- Start with the student: a detail, a tension or a result. Nova appears only when it has a reason.
- Short, plain, spoken sentences. Past tense for stories. "We" for Ambitio.
- Real names, real numbers, real universities, quoted exactly, with a source for figures.
- One message per reel. Sentence case.
- Example: "Tutoring 200+ students took him all the way to 5 US universities."
- Example: "Specific, not impressive. A real detail beats a big claim, every time."

Don't:
- Guarantee an admit, scholarship, funding or visa.
- Present Ambitio-wide results as Nova-only results.
- Use em dashes, exclamation marks, all-caps drama or chained punctuation.
- Use hype words: bespoke, synergy, holistic, ecosystem, transformative, revolutionary, unparalleled, seamless, meticulously curated, unlock your potential.
- Use meme voice or empty exclusivity.

Tagline (from the live site, quote exactly): "Your shortcut to elite colleges abroad."
Call to action: "Request a call back".
