# STEPPAH — Asset Requirements

**Direction:** original, expressive 32-bit-era pixel art (late-1990s handheld
warmth + modern cozy games). Rounded creatures, oversized eyes, soft pastel
environments, richly detailed miniature rooms, smooth sprite animation,
colourful particles, charming retro SFX, clean modern UI. Portrait first,
iPhone and iPad.

Everything in the current build marked **PLACEHOLDER** is programmer art drawn
in code and must be replaced.

## 1. Technical specs

| Item | Spec |
|---|---|
| Creature base canvas | 32×32 px (baby), 48×48 px (teen/adult) |
| Scale | Integer only (×4 phone, ×6 iPad); nearest-neighbour |
| Palette | ≤ 32 colours per creature; shared master palette (pastel + accent) |
| Format | PNG sprite sheets + JSON frame data (Aseprite export preferred) |
| Frame rate | 8–12 fps for idles, 12–16 fps for celebrations |
| Room canvas | 160×144 px logical (Game Boy Color-ish ratio, letterboxed) or 180×240 portrait — **decision for art lead** |
| UI | Vector/HTML UI with pixel accents; body text in a readable sans |
| Fonts | Pixel display font (current placeholder: *Pixelify Sans*, OFL) + system sans for body |

## 2. Creatures

For **each species** (7 now, architecture for 50+):

| Asset | Frames | Notes |
|---|---|---|
| Idle per mood ×8 | 4–6 each | Sleepy, Bored, Content, Happy, Excited, Ecstatic, Supercharged, Bliss |
| Face/expression layer per mood ×8 | 1–2 | Can be a separate layer over the body |
| Blink | 3 | Shared timing |
| Pet/tap reaction | 6 | Hearts |
| Walk cycle | 6 | Exploration (Phase 6) |
| Evolution ceremony | 12–20 | Silhouette morph |
| Silhouette | 1 | Collection book |
| Portrait icon | 1 (24×24) | Leaderboards, collection |

Wearable anchor points (head, body) per frame for hats and clothing.

### Starter list (placeholder names, see `DECISIONS.md` D-07)
Nubbin (starter) → Strollby, Dashling, Dozebud, Sunnub, Moonub, Wanderleaf.

## 3. Egg
- Idle wobble (3 intensities), sparkle, crack stage 1, crack stage 2, light leak,
  hatch burst (10–14 frames), shell fragments.
- Rare egg variants (Phase 6).

## 4. Mood environment and effects

| Mood | Window/sky | Particles | Special |
|---|---|---|---|
| Sleepy | Night blue, moon | *Zzz* | Dim lamp glow |
| Bored | Overcast grey | Dust motes | — |
| Content | Morning blue | Small birds | — |
| Happy | Bright blue, sun | Hearts | — |
| Excited | Warm peach | Music notes | — |
| Ecstatic | Sunset orange | Stars | — |
| Supercharged | Gold | Gold sparks | **Golden aura** loop (8 frames) |
| Gotchi Bliss | Rainbow gradient | Confetti, rainbow sparkles | **Rainbow aura** + **legendary celebration** (2–3 s, full screen) |

## 5. Habitat
- Starter room: wall, floor, window, rug, bed, lamp.
- Furniture tiles on a grid with 3/4 top-down perspective, 2 rotations where useful.
- Phase 4 catalogue target at launch: 40 furniture, 12 wallpapers, 12 floors,
  15 hats, 15 clothing, 10 toys, 20 decorations, 3 extra habitats.

## 6. UI
- App icon (1024 master + iOS sizes), splash screen.
- Tab bar icons ×6 (HOME, ACTIVITY, EXPLORE, SHOP, FRIENDS, COLLECTION), active/inactive.
- Gotchi Coin icon (16 and 32 px), step/footprint icon, mood badges ×8.
- Milestone badges (lifetime ×9, daily ×4, streak ×3).
- Buttons, panels, cards with pixel borders (9-slice).

## 7. Title / key art
- **Current:** STEPPAH key art (v2) supplied by the creative director, shown
  whole on the title screen with a live glow pulsing over the baked-in PRESS
  START button. On tall phones it is letterboxed on a matching sky/bench
  gradient; a taller (9:19.5) version would fill the screen.
- **Final needs:** layered version (sky, mountains, trees, bench props, logo,
  "PRESS START" separate) for parallax and a pulsing button; logo as a
  standalone asset; localization-safe (no baked-in text).
- ⚠️ Review the handheld device silhouette in the key art for similarity to
  Bandai's Tamagotchi device shape (see `DECISIONS.md` R-04).

## 8. Audio (current placeholders are synthesized in code with WebAudio)
| Cue | Notes |
|---|---|
| Mood stingers ×8 | 0.5–1.5 s, chip-style |
| Tier-up jingle | Plays on crossing a mood boundary |
| Bliss legendary fanfare | 3 s |
| Egg wobble, crack ×2, hatch | |
| UI tap, tab switch, coin earn, purchase, error | |
| Ambient loops per habitat | Optional, Phase 4 |
| Music: title theme, home theme | Phase 4+ |

All audio respects a global mute toggle and the device silent switch.

## 9. Accessibility
- Never rely on colour alone for mood (face + label + icon).
- Reduced-motion variants: no spinning/flashing; aura becomes a static glow.
- Minimum touch target 44×44 pt.
