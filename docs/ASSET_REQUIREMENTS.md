# STEPHON — Asset Requirements

**Direction:** an authentic late-1990s virtual-pet device with a monochrome
green LCD; Stephon's exaggerated, original face is the star. Surrounding
screens are a premium modern fitness app with retro accents. No cute pastels,
no collectible animals, no children's aesthetics. **Original fictional
character** — no photographs, celebrity likenesses or meme source images.

Everything in the current build marked **PLACEHOLDER** is programmer art drawn
in code.

## 1. Character consistency rules
- One character in every asset: same hairline/quiff, brow shape, nose, ear
  position, cleft chin. Expressions change brows, eyes, mouth; tiers change jaw,
  cheekbones, neck.
- Fixed facial anchor points on every sprite (eye line, nose tip, mouth line,
  chin) so overlays (sunglasses, mustache, sweatband) align across tiers.

## 2. LCD specs
| Item | Spec |
|---|---|
| LCD logical grid | 64 × 48 px (head and shoulders), 1-bit (on/off) |
| Palette | LCD ground `#a7bd8a`, on-pixel `#1d2a17`, ghost/off-pixel 8% |
| Status row | 64 × 6 px icon strip (battery, sync, rest, alert) |
| Scale | Integer only (×4 phone, ×6 iPad) |
| Frame rate | 6–10 fps idles; 12 fps milestones |
| Format | PNG sprite sheets (1-bit) + JSON frame data (Aseprite export) |

## 3. Sprites per tier (×8 tiers)
| Asset | Frames |
|---|---|
| Primary mood portrait | 1 (also used for avatars, marketing, contact image) |
| Expression set: neutral, blink, eyes left, eyes right, brow raise, eye roll, smirk, laugh, disgust | 1–3 each |
| Idles: roll eyes, raise eyebrow, shake head, flex jaw, put on sunglasses, look away, smirk, laugh at player, admire reflection | 4–10 each |
| Tap reaction | 6 |
| Milestone (tier-up) animation | 12–20 |

Tier builds: **Disgusted** (narrow jaw) → … → **Superior** (sunglasses, huge
jaw, cheekbones) → **Ascended Chad / Giga Stephon** (Greek-god: laurel, heroic
chin, animated LCD aura). **Everything in the Giga form is squared** (A-17):
box head, flat-top, slab jaw, square eyes/shades/mouth/nose/ears, flat
shoulders, square laurel and square aura frames. No curves, no diagonals.

### 3a. Supplied art pack (received 2026-12-01)
16 batches → `art/lcd/bNN/…` (1,106 two-colour 64×48 tiles, with each batch's manifest and notes) and
`art/concepts/bNN/…` (155 shell/badge/icon concept crops, not production layers). Source atlases (38 MB) are
not committed; keep the zips as the masters. `python3 tools/pack_sprites.py` cleans crop debris (frame lines,
neighbour bars, specks) and packs `src/ui/stephon/sprites.gen.json`; re-run after replacing any tile.
Still needed for production: hand-cleaned frames where crops are rough, a squared 20K Giga set (A-17), shells
rebuilt with a blank LCD and A/B/C/D pills, transparent 256×256 trophies/cosmetics, and the retro-arcade
shell's alien motif replaced with original art.

## 4. Device
- Shell art for 8 editions: Original Yellow, Atomic Purple, Transparent Green
  (see-through with visible PCB), Matte Black, Chrome, Neon Orange, Retro Sports
  Edition (stripes + number), Gold Championship Edition (engraved).
- Physical buttons (normal + pressed), keyring loop, lanyard, speaker grille,
  brand plate "STEPHON".
- ⚠ The supplied key art shows an **egg-shaped yellow keychain with three round
  buttons**. That silhouette is strongly associated with Bandai's Tamagotchi.
  The in-app device uses an **original rounded-square silhouette with pill
  buttons**; recommend matching the marketing art before launch (D-18).

## 5. Cosmetic overlays (LCD 1-bit, aligned to anchors)
Aviators, wraparound sport shades, mullet, mustache, beard, gold chain,
sweatband, tracksuit collar, retro workout accessories (headphones, whistle).

## 6. Branding & marketing
| Asset | Notes |
|---|---|
| Title screen | **Supplied:** 9:16 key art (941×1672) — used now with a live glow over PRESS START. Also supplied: 16:9 version for iPad/landscape/store. Final: layered version for parallax, logo separate |
| Standalone STEPHON logo | Transparent PNG + SVG, light/dark |
| App icon | 1024 master; Stephon LCD face on shell |
| Messaging avatar | Square portrait for push/email sender image (Superior tier) |
| Achievement icons | Hall of Chad trophies (~30), 1-bit + color variants |
| Rank badges | 7 competitive ranks |
| Share templates | Story 9:16 + square: daily roast, weekly review, Wrapped (no phone/email/location) |

## 7. Audio (placeholder: WebAudio chiptune in code)
Per-tier stinger ×8, tier-up jingle, Ascended fanfare, tap blip, button clicks,
eye-roll "boing", jaw-flex "crack", sunglasses "cha-ching", laugh (chiptune),
notification sound (custom APNs sound ≤ 30 s).

## 8. Accessibility
- Mood always shown as text too (never face-only).
- Reduced motion: idles become still frames; aura static.
- 44 pt targets; segmented digits have accessible labels.
