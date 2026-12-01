# STEPHON — Design Brief

> Paste this whole file into any chat or AI tool before asking for STEPHON art,
> UI, copy or marketing. It keeps the character, look and voice consistent.

**Product:** STEPHON, a fitness tracker with an attitude problem, by Tiny Mana Studios.
**Tagline:** *10,000 steps? Cute.*
**One-liner:** You carry Stephon, an outrageously confident, judgmental fitness bro,
inside a 1990s LCD keychain. He watches your real steps, roasts the numbers, takes
credit for your wins, and gets more muscular and smug the more you walk.
**Audience:** adults (17+). Comedy first, fitness second, never mean about bodies.

---

## 1. Stephon (character bible)

Original fictional character. Never base him on a real person, celebrity, photo or meme source image.

| Feature | Description |
|---|---|
| Face | Massive square jaw, deep cleft chin, heavy stubble, prominent cheekbones, strong nose |
| Expression | Smug closed-mouth grin, chin raised, looking down at you |
| Hair | Thick wavy brown pompadour/quiff, a few loose strands on the forehead |
| Eyes | Usually hidden behind black rectangular sunglasses reflecting a sunset city skyline |
| Body | Tanned, absurdly muscular shoulders, traps and neck; often arms crossed |
| Props | White towel with red stripes around his neck; chunky digital sports watch |
| Motif | A small gold crown (he thinks he's royalty) |
| Vibe | 1990s infomercial host who never stopped flexing |

**Personality:** ridiculously confident, sarcastic, condescending, passive-aggressive,
almost impossible to impress, secretly supportive. Believes your achievements are his.

## 2. Two visual modes

### A. Key art & marketing (title screen, icon, store, social)
- **Style:** detailed 16/32-bit pixel art, painterly shading, chunky dark outlines.
- **Setting:** synthwave sunset: purple-to-magenta sky, big striped gold/orange sun,
  palm trees, a coastal city skyline, a jogger in the distance.
- **Lighting:** warm golden rim light on Stephon, purple shadows.
- **Logo:** "STEPHON" in a brush-stroke italic, gold → orange → hot-pink gradient, dark
  outline, pink speed-swoosh underline, small gold crown over the "P/H".

### B. In-app device (the LCD)
- **Screen:** monochrome green LCD, 64 × 48 logical pixels, 1-bit (on/off), faint
  "ghost" off-pixels visible like a real 90s display.
- **Stephon on LCD:** same character simplified: pompadour, brows, sunglasses, jaw.
- **Stephon owns the whole screen:** his face fills the LCD edge to edge. Battery +
  step digits float top-left, tier + sync top-right, and the mood + his line sit in a
  band over his shoulders (never over the chin). When he talks or gets poked he
  leans into the glass (a quick 1.3× punch-in, off with reduced motion).
- **Digits:** seven-segment LCD numbers with faint ghost segments.
- **Device shell:** rounded-square plastic keychain gadget (NOT egg-shaped), keyring
  eyelet top-left, brand plate "STEPHON · STEP-COMMANDER 2000", three pill buttons
  labeled A (TALK), B (POKE), C (REST), small speaker grille.

## 3. Colour

| Token | Hex | Use |
|---|---|---|
| Night | `#120D1C` | App background |
| Card | `#211933` | Panels, cards |
| Card 2 | `#2A2140` | Buttons, tracks |
| Ink | `#F6EEFC` | Primary text |
| Ink 2 / 3 | `#B9A9CC` / `#8A7A9E` | Secondary / tertiary text |
| Sunset orange | `#FF7A2F` | Primary accent, charts |
| Hot pink | `#FF3D7F` | Gradients, highlights |
| Gold | `#FFC93C` | Achievements, goal, active tab |
| Key-art violet | `#361B74` | Marketing backgrounds |
| LCD ground | `#A3B98A` | LCD screen |
| LCD ink | `#1D2A17` | LCD pixels |
| Good / bad | `#5FE39A` / `#FF6B6B` | Up / down comparisons |

Signature gradient: `linear-gradient(135deg, #FF7A2F, #FF3D7F)`.

## 4. Typography
- **Logo:** custom brush italic (never re-typeset in a stock font).
- **App titles:** heavy italic uppercase system sans (SF Pro Black Italic), tight tracking.
- **Body:** system sans (SF Pro), 15–17 px.
- **LCD text:** VT323 (pixel monospace). **LCD numbers:** seven-segment.
- **Numbers in UI:** tabular figures, extra-bold.

## 5. Eight moods (daily steps)

| Steps | Mood | Face | Sample line |
|---|---|---|---|
| 0–999 | Disgusted | Narrow jaw, knotted brows, sneer, looking away | "Are your legs decorative?" |
| 1,000–2,499 | Angry | Brows slammed down, gritted teeth | "I've seen Roombas with more ambition." |
| 2,500–4,999 | Unimpressed | Half-lidded eyes, flat mouth | "Big day at the mailbox?" |
| 5,000–7,499 | Skeptical | One raised eyebrow, side-eye | "Was that a warm-up?" |
| 7,500–9,999 | Amused | Half smirk, wider jaw | "Look at you. Almost ambulatory." |
| 10,000–14,999 | Smug | Big smirk, square jaw, thick neck | "Congratulations on discovering legs." |
| 15,000–19,999 | Superior | Sunglasses on, chin up, huge jaw | "Not terrible. For a civilian." |
| 20,000+ | Ascended Chad (Giga Stephon) | **Everything squared**: box head, flat-top, slab jaw, square shades/eyes/mouth/nose/ears, flat shoulders, square laurel, square aura frames marching outward | "Finally. A worthy acquaintance." |

The jaw, cheekbones and neck get bigger with every tier. Same character every time.

**Idle animations:** roll eyes, raise eyebrow, shake head, flex jaw, put on sunglasses,
look away in disgust, smirk, laugh at you, admire his reflection in a hand mirror.

## 6. App UI
- **Feel:** premium modern fitness app (dark, clean cards, generous spacing) with retro
  accents (the LCD device, segment digits, pixel art).
- **Navigation (7 tabs):** Stephon · Stats · Leagues · Hall (of Chad) · Style · Texts · Settings.
- **Cards:** `#211933`, 18 px radius, 1 px hairline border `rgba(255,255,255,.08)`.
- **Primary button:** orange→pink gradient, white bold text, 12 px radius, 44 px min height.
- **Toasts:** gradient pill, black italic uppercase ("SMUG").
- **Charts:** single orange series, gold for days that hit the goal, hatched bars for
  missing data (never shown as zero).

## 7. Device shells
Original Yellow · Atomic Purple · Transparent Green (visible circuit board) · Matte Black ·
Chrome · Neon Orange (glow) · Retro Sports Edition (red/navy racing stripes) ·
Gold Championship Edition (engraved gold).

## 8. Voice & copy
- Short, punchy, one joke per line. Deadpan, then a tiny crack of warmth.
- Roast the **numbers and effort**, never the body, weight, looks, age, health or identity.
- He takes credit: "We did 12,000 today. You're welcome."
- Absurd comparisons: Roombas, houseplants, airplane mode, the mailbox.
- Three intensities: Mild (PG), Standard (no swearing), Savage (rare mild swearing).
- Rest days: supportive. "Even Greek gods take Sundays off."
- Never invents statistics. Never encourages unsafe exercise.
- Email opt-out is the **Quitters Link (unsubscribe)**.
- Push notifications: no swearing and no step numbers on the lock screen by default.

## 9. App icon
- 1024 × 1024 PNG, square, full bleed, **no transparency, no pre-rounded corners or
  border** (iOS applies its own rounded mask).
- Current icon: Stephon head + LCD keychain + "STEPHON" logo on a synthwave sunset.
- Must read at 60 px: the sunglasses and jaw are the recognizable shapes.

## 10. Do / Don't

| Do | Don't |
|---|---|
| Keep Stephon's sunglasses, pompadour, jaw and towel consistent (Giga form: all of it squared — no curves, no diagonals) | Copy real photos, celebrities or the "GigaChad" meme image |
| Use the synthwave sunset palette for marketing | Use cute pastels, collectible animals or kids' game styling |
| Show the in-app device as a rounded-square gadget | Copy Tamagotchi's egg shape or three round buttons (pending decision D-18 for marketing art) |
| Pixel art with crisp outlines | Smooth vector/3D renders for in-app LCD |
| Real brand-free props ("sport shades") | Real brand names or logos (Oakley, Nike, etc.) |

## 11. Prompt templates (image generation)

**Key art / poster**
> Detailed 32-bit pixel art, synthwave sunset over a coastal city with palm trees.
> STEPHON, an original fictional muscular fitness bro: massive square jaw, cleft chin,
> stubble, wavy brown pompadour, black rectangular sunglasses reflecting the sunset,
> smug closed-mouth grin, chin raised, arms crossed, white towel with red stripes around
> his neck, chunky digital watch. Warm golden rim light, purple shadows, crisp dark
> outlines. No text.

**App icon**
> Square 1024×1024 pixel-art app icon, full bleed, no border, no rounded corners, no text.
> Close-up of STEPHON's head and shoulders (description above) filling the frame,
> smug grin, sunglasses reflecting a sunset, striped synthwave sun and purple sky behind.
> Bold silhouette readable at small sizes.

**LCD sprite (in-app)**
> 1-bit monochrome pixel sprite on a 64×48 grid, dark green pixels (#1D2A17) on LCD green
> (#A3B98A). Head-and-shoulders of STEPHON (pompadour, sunglasses or eyebrows, huge square
> jaw), mood: [MOOD from §5]. Same character proportions across all moods. No anti-aliasing.

**Achievement / trophy icon**
> 256×256 pixel-art badge, gold crown motif, sunset palette (#FF7A2F, #FF3D7F, #FFC93C on
> #361B74), dark outline, for the trophy "[NAME]". No text.

**Social share card (9:16)**
> Pixel-art synthwave background, Stephon's LCD keychain showing [STEPS] steps, speech
> bubble with his roast "[LINE]", STEPHON logo small at the bottom. No personal data.

## 12. Asset sizes
| Asset | Size |
|---|---|
| App icon | 1024 × 1024 PNG |
| Title screen | 941 × 1672 (9:16) phone, 1672 × 941 (16:9) tablet/store |
| LCD sprites | 64 × 48, 1-bit, scaled ×4–×6 |
| Splash | 2732 × 2732, logo centred on `#120D1C` |
| Store screenshots | iPhone 6.9" display size |
| Trophy icons | 256 × 256 |
