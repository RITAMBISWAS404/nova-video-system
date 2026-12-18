# Nova by Ambitio · Video brand guidelines

Brand guidelines for Nova videos and reels, version 2. Nova by Ambitio is Ambitio's undergraduate admissions guidance brand: mentors and a clear plan that help students choose, build and apply to universities abroad. Website: https://nova.ambitio.club

Visual guide with live motion graphics: https://ritambiswas404.github.io/nova-video-system/
PDF of the guide: https://ritambiswas404.github.io/nova-video-system/nova-brand-guidelines.pdf

## Brand kit at a glance

- Colors: primary #EFA022 (Nova amber), accent #D58300 (deep amber, glows only), background #090909 (Nova black), surface #141414 (graphite), text #FFFFFF (white).
- Typeface: Host Grotesk, a Google font, weights 400, 500 and 600. One face for everything.
- Primary logo: Nova wordmark, white, for dark backgrounds.
- Corners: 999 px pills, 44 px cards, 32 px tiles (at 1080 wide).
- Motion: enter with ease out cubic-bezier(0.16, 1, 0.3, 1); leave faster with ease in cubic-bezier(0.7, 0, 0.84, 0).
- Voice: a perceptive mentor. Short, plain, true.
- Tagline: "Your shortcut to elite colleges abroad."

## Logos

| Logo | File | Use |
|---|---|---|
| Primary (dark backgrounds) | https://ritambiswas404.github.io/nova-video-system/logos/nova-wordmark-white.svg | Nova wordmark, white. Footage, the plate, end cards. |
| On light | https://ritambiswas404.github.io/nova-video-system/logos/nova-wordmark-black.svg | Nova wordmark, black. Light grounds only. |
| Lockup (dark backgrounds) | https://ritambiswas404.github.io/nova-video-system/logos/lockup-nova-ambitio-white.svg | Nova left, ambitio right. Covers and end cards. |
| Parent brand | https://ritambiswas404.github.io/nova-video-system/logos/ambitio-wordmark-white.svg | Ambitio, white. Black version: ambitio-wordmark-black.svg |
| App icon | https://ritambiswas404.github.io/nova-video-system/logos/nova-app-icon.png | Profile picture, favicon. |

PNG versions sit beside each SVG with the same name. Rules: white on footage and on the black plate; clear space equal to the wordmark's height; at least 140 px wide on a 1080 px frame; one logo per frame except the lockup on covers and the end card. Never recolour, stretch, outline or add effects.

## Colors

| Role | Name | Hex | Use |
|---|---|---|---|
| background | Nova black | #090909 | Every ground: the plate, end cards. Footage blacks are graded to sit near it. |
| surface | Graphite | #141414 | Cards and chips, as graphite glass. |
| text | White | #FFFFFF | Payoff lines, captions, names, quotes. |
| primary | Nova amber | #EFA022 | The one key phrase, number, name or action in a frame. The journey line. |
| accent | Deep amber | #D58300 | The dark end of amber gradients and glows only. Never on text. |
| text muted | Lead grey | #7F7F7F | The lead-in before a white payoff, on the plate. Over footage the lead-in turns white. |
| text meta | Meta grey | #BFBFBF | Roles, programmes, "Admitted to", sources. |

A rough guide to the share of a frame, not a rule: mostly Nova black, some graphite, white for the words, amber smallest. One accent per frame: grey sets it up, white pays it off, amber marks the one thing that matters. Never mix with the Ambitio PhD look (white with crimson #B1060F). No other hues, no orange or purple gradients, no brown or sepia tints.

Materials:
- Graphite glass (cards on footage and on the plate): white 10% to 4% top to bottom over #121212 at 72%, a 1 px white 14% edge, a 1 px white 8% inner highlight on the top edge.
- Chip glass: white 12% to 5% over #121212 at 66%, 1 px white 16% edge. White text.
- Amber capsule (one big number): solid amber with a lighter top (#F4B54A to #EFA022), figure in #090909.
- Amber horizon (the plate and the end card): a low, wide amber light rising from below the bottom edge, 34% at its core, clear by the lower third of the frame. No other glows, no amber fog across the frame.
- Grain: fine monochrome noise at 6% on the plate. A soft vignette at the corners.

## Typefaces

One typeface: **Host Grotesk** (Google Fonts, https://fonts.google.com/specimen/Host+Grotesk). Weights 400, 500, 600. Nothing heavier, no second face, sentence case. Cardboard loads it by name in text items and in code graphics, so no stand-in is needed.

Sizes for a 1080 px wide frame:

| Role | Size | Weight | Tracking |
|---|---|---|---|
| Hook title | 88 px, line 1.08 | 400; key phrase 600 in amber | -0.05em |
| Story line | 72 px, line 1.13 | 400 | -0.05em |
| Quote | 64 px, line 1.13 | 400 | -0.05em |
| Caption | 54 px, line 1.2 | 500 | -0.02em |
| Caption keyword | 88 px, line 1.05 | 600 | -0.04em |
| Name | 64 px, line 72 px | 500, white | -0.035em |
| Label over a name | 32 px | 500, amber | -0.01em |
| Role, programme | 34 px, line 44 px | 400, #BFBFBF | -0.02em |
| Chip | 28 to 32 px | 500 | -0.01em |
| Series line | 30 px | 500, #BFBFBF, sentence case | -0.01em |
| Big number | 200 to 220 px | 400, tabular figures | -0.04em |

## Corner radii and shadows

- Radii at 1080 wide: 999 px pills and chips; 44 px cards; 32 px tiles and bars.
- Edges are hairlines: 1 px white at 10 to 16%.
- Shadows: one soft ambient shadow under a card on footage (0 40 px 120 px, black 35%). Nothing else casts a shadow, except the warm bloom on the Admitted pill.
- Text over footage: shadow black 45%, blur 6 px, 2 px down, nothing wider. If a bright frame still fights the text, a feathered darken behind it at most 25%, never a box.

## Motion

Quick start, long soft landing, then still.

- Enter: ease out (expo), cubic-bezier(0.16, 1, 0.3, 1).
- Exit: ease in (expo), cubic-bezier(0.7, 0, 0.84, 0), 6 to 9 frames, always faster than the entrance.
- Travel (the journey line, camera moves): ease in-out, cubic-bezier(0.65, 0, 0.35, 1).
- Linear only for things that loop.
- Durations at 30 fps: caption word blur-in 4 frames (0.13 s); keyword or chip settle 94% to 100% in 8 frames (0.27 s); title line mask reveal 14 frames (0.47 s), lines 5 frames apart; card rise 18 to 22 frames (0.6 to 0.73 s); number odometer roll 18 frames (0.6 s); strike draw 8 frames, once a video.
- Principles: one continuous piece, never a run of slides; something carries across every cut (the gold journey line is the signature); holds stay still, nothing floats or drifts; no bounce, elastic, glitch, scramble or typewriter captions; the element that matters gets the longer move.

## Voice

Personality: a perceptive mentor. Sage first (expert judgement, perspective, honesty), Explorer second (curiosity, discovery). The student is the hero, never Nova.

Traits: observant, plain-spoken, specific, calm, encouraging. Elevated but not elitist, ambitious but not prestige-obsessed, warm but not sentimental.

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
- Example of what not to say: "Unlock your dream university with our transformative guidance!"

Taglines (quote exactly):
- "Your shortcut to elite colleges abroad." From nova.ambitio.club. End cards and ads, not inside stories.

Call to action: "Request a call back". On educational reels, a comment ask instead, only for something we will really send.

## Imagery

- Photography: real students and mentors in natural light; cut-out portraits on black for covers, spilling across the frame edge. No stock smiles, no generated portraits.
- Screenshots: the Nova dashboard at the moment of a real decision, full frame, no device frame, no tilt.
- Illustrations: none. The motion graphics are the illustration system. Stills of each one:
  - Hook title: https://ritambiswas404.github.io/nova-video-system/stills/hook-title.jpg
  - Caption lockup: https://ritambiswas404.github.io/nova-video-system/stills/caption-lockup.jpg
  - Lower third: https://ritambiswas404.github.io/nova-video-system/stills/lower-third.jpg
  - Chip: https://ritambiswas404.github.io/nova-video-system/stills/chip.jpg
  - Journey line: https://ritambiswas404.github.io/nova-video-system/stills/journey-line.jpg
  - Stat reveal: https://ritambiswas404.github.io/nova-video-system/stills/stat-reveal.jpg
  - Admit card: https://ritambiswas404.github.io/nova-video-system/stills/admit-card.jpg
  - Compare bars: https://ritambiswas404.github.io/nova-video-system/stills/compare-bars.jpg
  - Essay card: https://ritambiswas404.github.io/nova-video-system/stills/essay-card.jpg
  - Quote: https://ritambiswas404.github.io/nova-video-system/stills/quote-card.jpg
  - Comment CTA: https://ritambiswas404.github.io/nova-video-system/stills/comment-cta.jpg
  - End card: https://ritambiswas404.github.io/nova-video-system/stills/end-card.jpg
  - Nova plate: https://ritambiswas404.github.io/nova-video-system/stills/nova-plate.jpg
- Grade: match to the A-roll; warm by a touch, by temperature; blacks near #090909; ease saturation off blues and greens so amber stays the only warm accent.

## Canvas

- Reels 9:16, 1080 × 1920 (primary). Feed 4:5, 1080 × 1350. YouTube 16:9, 1920 × 1080 (type at 0.75).
- Safe area on 9:16: text between 270 px and 1248 px from the top, 88 px side margins (top 14% and bottom 35% clear). The right edge holds the like and comment buttons.
- Zones: hook from 290 px; one card at a time between 520 and 1000 px; captions centred on 940 px and held there all reel; bottom band 1040 to 1236 px for the lower third or the journey line, never both. While a card is up, captions step aside.
- One focal element per scene, three at most, at least 40% empty.

## Motion graphics (Cardboard code graphics, 1080 × 1920)

Each file is one `export default function Graphic({ time, width, height, assets })`. Change only the `cfg` block at the top.

1. Hook title (`components/hook-title.tsx`): the first words; grey lead, white payoff, amber key phrase. 0 to 3 s.
2. Caption lockup (`components/caption-lockup.tsx`): small connecting words, keyword large; words blur in on their spoken time.
3. Lower third (`components/lower-third.tsx`): a short amber label, the name in white, the credential under it. Once per speaker.
4. Chip (`components/chip.tsx`): a graphite glass label; amber only for the result.
5. Journey line (`components/journey-line.tsx`): the gold line, a dot per beat, a glowing end dot on the result. One long item under the whole story.
6. Stat reveal (`components/stat-reveal.tsx`): one number rolling up, unit small, meaning under it.
7. Admit card (`components/admit-card.tsx`): graphite glass decision card, the Admitted pill with a warm bloom.
8. Compare bars (`components/compare-bars.tsx`): two bars left to right; grey for the usual way, amber for ours, source on screen.
9. Essay card (`components/essay-card.tsx`): a document card; clichés struck through, the real line highlighted. No fake window chrome.
10. Quote (`components/quote-card.tsx`): the student's own words, curly quotes, name in amber.
11. Comment CTA (`components/comment-cta.tsx`): comment bar, the word types in, amber send button.
12. End card (`components/end-card.tsx`): Nova wordmark, by ambitio, one call to action, amber horizon.
13. Nova plate (`components/nova-plate.tsx`): near-black ground, amber horizon, grain; optional series line and progress rail.

## Reel recipes

- Success story, 30 to 40 s: hook title with the result; journey line under everything with a step per beat (where it started, the hard part, what changed); essay card or stat reveal for the work; admit card with a chime on the pill; quote; end card.
- Essay breakdown, 20 to 30 s: plate with the series line; hook ("Most essays open the same way."); essay card strikes two clichés, then highlights the real line; optional mentor A-roll with lower third and captions; comment CTA or end card.
- Mentor talking head, 30 to 60 s: the first spoken line is the hook, captions from frame one; lower third in the first 3 s; jump cuts alternate 100% and 112%; a B-roll cutaway every 6 to 8 s; one stat or chip; end card.
- Number reel, 12 to 18 s: hook title with the question; compare bars; stat reveal; end card.

## Footage

- A-roll: vertical, eyes a third down the frame, chest up, centred or a little left. Clean sound. Cut dead air; alternate 100% and 112% to hide jump cuts.
- B-roll: the student at work, a mentor on a call, the Nova dashboard, campus and city, the decision moment, hands and details. 1 to 2.5 s a shot, cut on the word it shows. Blur private details.

## Sound

- Music: warm and minimal (piano, soft electronic, light percussion), no lyrics under speech, ducked well under the voice. Only music we have the rights to.
- Sound effects, quiet: soft whoosh for a card, soft tick for a step or chip, light ticks for a number roll, pen scratch for a strike, soft keys for typing, warm chime on "Admitted", low swell on the end card.
- Delivery: about -14 LUFS integrated, peaks under -1 dBTP.
