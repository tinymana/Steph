# STEPPAH — Game Design

**Studio:** Tiny Mana Studios · **Tagline:** *Your steps. Their happiness.*
**Status:** Living document. Items marked **[PROPOSED]** are the lead developer's
recommendations awaiting creative-director approval (tracked in `DECISIONS.md`).
Everything else restates the approved brief.

---

## 1. Vision

A wholesome virtual pet powered by real-world walking. Retro DNA: Tamagotchi
(care loop), Pokémon Pikachu (step-powered handheld), Animal Crossing (cozy
collecting and decorating), Fitbit (stats and goals).

**The central hook:** taking care of yourself also takes care of your little
companion. Every design choice is tested against that sentence.

### Design pillars

1. **Warm, never punishing.** Gotchis never die, never get sick, never lose
   permanent progress. Rest days are framed as cozy, not as failure.
2. **Your walk is the controller.** The core input is steps, not taps. Taps
   are for affection, decorating and browsing.
3. **Many paths to rare.** High daily step counts are one path to rare
   evolutions, never the only one. Consistency, habits, exploration and
   genetics matter too.
4. **Honest numbers.** The stats dashboard is a real fitness tool: missing data
   is never shown as zero, partial periods are labelled, and averages are
   defined once and used everywhere.
5. **Safe for kids, good for adults.** Privacy by default; no location or
   routes ever exposed.

---

## 2. Core loop

```
 walk in real life ──► steps sync ──► Gotchi mood rises today
        ▲                   │
        │                   ├──► Gotchi Coins (every 100 verified steps)
        │                   ├──► lifetime steps ──► evolution
        │                   ├──► exploration distance (Phase 6)
        │                   └──► league standings (Phase 3)
        │
  open app, see a happy companion, decorate, compare with friends
```

### Session shape

- **Glance (5 s):** open app → Gotchi mood + today's steps.
- **Check-in (1–2 min):** pet the Gotchi, look at the week, claim milestones.
- **Play (5–10 min):** decorate the habitat, shop, check leagues, explore.

---

## 3. Start of game

1. Title screen → **Press Start**.
2. Create account (or, in development builds, a local guest save).
3. Receive a **Mysterious Egg**. The egg wobbles more as it gets closer to
   hatching.
4. **Walking 500 steps hatches the first Gotchi.** Hatch progress counts only
   steps taken *after* the egg was received (see §3.1).
5. Name the Gotchi (1–12 characters, filtered).

### 3.1 Hatch counting rule

Step providers report **daily totals**, not individual steps. When the egg is
received we store a baseline `(date, stepsSoFarThatDay)`. Hatch progress is:

```
(steps on egg day − baseline) + steps on every later day
```

So a player who installs at 6 pm after walking 8,000 steps still has to walk
500 *new* steps. This keeps the hatch a small, real first action.

### 3.2 Egg stages (visual)

| Progress | Egg state |
|---|---|
| 0–49 % | Gentle wobble, occasional sparkle |
| 50–79 % | Small crack, faster wobble |
| 80–99 % | Big crack, light leaking out |
| 100 % | Tap to hatch → flash, shell burst, Gotchi reveal |

---

## 4. Daily happiness

Happiness is a **daily** state derived from today's steps. It resets at the
player's local midnight. Daily happiness **caps at 20,000 steps**; steps above
the cap still count toward lifetime stats, coins and leaderboards.

| Steps today | Mood | Face | Idle animation | Environment reaction | Sound |
|---|---|---|---|---|---|
| 0–999 | **Sleepy** | Closed eyes, tiny "o" mouth | Slow breathing bob, floating *Zzz* | Dim room, night-blue window | Soft snore blip |
| 1,000–2,499 | **Bored** | Half-lidded, flat mouth | Slow side-to-side sway | Grey-ish window, drifting dust | Low "hmm" |
| 2,500–4,999 | **Content** | Open dot eyes, small smile | Gentle bob | Clear morning window | Two-note chirp |
| 5,000–7,499 | **Happy** | Bright eyes, open smile, blush | Hop every few seconds | Sunny window, floating hearts | Rising three-note jingle |
| 7,500–9,999 | **Excited** | Sparkle eyes, big grin | Quick double-hops | Warm sky, music notes | Bouncy arpeggio |
| 10,000–14,999 | **Ecstatic** | Star eyes, wide open mouth | Spin-hop | Sunset glow, star particles | Fanfare sting |
| 15,000–19,999 | **Supercharged** | Determined sparkle eyes | Power-up pulse | **Golden aura**, gold sparks | Power chord sweep |
| 20,000+ | **Gotchi Bliss** | Heart eyes | Floating, gentle rotation | **Rainbow effects**, confetti; **legendary celebration** plays once per day on reaching tier | Victory melody |

**Mood transitions:** when a sync crosses a tier boundary, play a short
"level up" moment (flash + new-mood sound + toast: *"Nubbin is Happy!"*).

**[PROPOSED] Morning reset feel.** Every player wakes up to a Sleepy Gotchi.
To keep this cozy rather than nagging, the HOME screen shows *yesterday's
memory* ("Yesterday Nubbin was Excited ✨") until the player reaches Bored.
See `DECISIONS.md` D-04.

### 4.1 Rest days

- No streak is ever *lost* in a way that removes permanent progress.
- If yesterday was under 1,000 steps, the welcome-back message is warm:
  *"Rest days matter. Nubbin napped with you."*
- Consistency for evolution (§6) is measured over rolling windows that
  tolerate rest days (e.g. "active on 5 of the last 7 days").

---

## 5. Gotchi Coins

- **Every 100 verified steps earns one Gotchi Coin.**
- Coins are credited from lifetime verified steps, so remainders carry over
  (99 steps today + 1 tomorrow = 1 coin). Formula:
  `coinsEarned = floor(creditedVerifiedSteps / 100)`.
- **[PROPOSED]** Coins are *not* capped at 20,000 daily (only happiness is).
  See `DECISIONS.md` D-05.
- Coins are never clawed back if a health provider later revises a day
  downward; crediting uses each day's highest reported total. See
  `ARCHITECTURE.md` §5.
- Simulated steps never earn real coins. In development builds they earn
  clearly labelled *practice coins* that do not exist on verified accounts.

Spent in the SHOP (Phase 4) on furniture, wallpaper, flooring, hats,
clothing, toys, decorations and additional habitats.

---

## 6. Evolution and collection

### 6.1 Stages

`Egg → Baby → Teen (6 starter evolutions) → Adult (future)`

The architecture supports **at least 50 species** (data-driven species table,
sprite keys, rule-based evolution conditions).

### 6.2 Influences

| Factor | Example measurement |
|---|---|
| Lifetime steps | Steps since hatch |
| Consistency | Active days (≥ 2,500 steps) in last 14 days |
| Walking habits | Share of steps before 10 am vs after 6 pm (needs hourly data — native only) |
| Exploration milestones | Destinations reached (Phase 6) |
| Creature genetics | Hidden traits rolled at egg creation, nudging which branch is favoured |

### 6.3 Starter species and six evolutions **[PROPOSED — names and art are placeholders]**

Starter: **Nubbin** — a round, leaf-topped blob with oversized eyes.

| Evolution | Path (what favours it) | Rarity |
|---|---|---|
| **Strollby** | Consistency: active most days, moderate counts | Common |
| **Dashling** | High step totals (avg ≥ 10k) | Uncommon |
| **Dozebud** | Balanced walker with regular rest days | Uncommon |
| **Sunnub** | Morning walker habit | Rare |
| **Moonub** | Evening walker habit | Rare |
| **Wanderleaf** | Exploration milestones + genetics trait "curious" | Rare |

Note that **two of the three rare evolutions do not depend on high daily
counts** — this satisfies the "not the only path" rule.

**[PROPOSED] Evolution trigger:** Baby evolves after **50,000 steps since
hatch AND at least 7 days old**. The branch is chosen by scoring each
candidate's conditions; genetics breaks ties. See `DECISIONS.md` D-07.

### 6.4 Collection book

- Grid of species: discovered (full colour), seen (silhouette), unknown (?).
- Each entry: name, rarity, flavour text, date discovered, how it was earned.
- Discovery history timeline.
- Achievements tab (walking milestones, decorating, social).

---

## 7. Activity dashboard (ACTIVITY tab)

A real fitness dashboard. **Definitions are fixed here and used everywhere.**

### 7.1 Data states

- **Recorded day:** the provider returned a total for that date (may be 0).
- **Missing day:** no data for that date (phone off, before install, not yet
  synced). Shown hatched/grey, never as 0.
- **Future day:** after today. Not shown as missing.

### 7.2 Calculations

| Metric | Definition |
|---|---|
| Total (period) | Sum of steps on recorded days in the period, *including today* |
| Daily average | Sum of steps on recorded **completed** days ÷ number of recorded completed days. Today is excluded because it is still in progress. Missing days are excluded, recorded zeros are included. |
| Coverage | "X of Y days recorded" where Y = completed days in the period |
| Partial period | A period containing today is labelled **In progress (n of N days)** |
| Personal best day | Highest single recorded day, any time (today included) |
| Personal best week | Highest calendar-week total (weeks run **Monday–Sunday**, **[PROPOSED]** D-08) |
| Lifetime | Sum of all recorded days |

### 7.3 Contents

Today · Yesterday · Week / Month / Year total and daily average (navigable to
past periods) · Lifetime · Personal best day · Personal best week · Calendar
history (month grid, missing vs zero distinguished) · Bar chart (days of the
week/month) · Line chart (monthly totals across a year) · Milestones · Personal
goal tracking (default goal 7,500 steps/day, editable).

### 7.4 Walking milestones (initial set)

Lifetime: 10k, 50k, 100k, 250k, 500k, 1M, 2.5M, 5M, 10M steps.
Single day: 5k, 10k, 15k, 20k. Goal streaks: 3, 7, 30 days hitting personal goal.

---

## 8. Social (FRIENDS tab — Phase 3)

- Persistent accounts, friends, private **friend leagues** and **family
  leagues**, joined by **six-digit invitation codes**.
- Rankings: weekly, monthly, annual, lifetime, daily average, personal
  improvement; global leaderboards; cooperative walking challenges.
- Each row shows the player's Gotchi sprite, username, current mood and the
  relevant statistic.
- **Only verified steps** (native health providers) appear on competitive
  boards. Simulated steps never do.
- **Privacy:** private profiles, optional leaderboard participation (off by
  default for child accounts), never expose precise location or routes.
  Steps are stored as daily totals only — no GPS is ever collected.
- **[PROPOSED] Personal improvement** = this week's daily average ÷ the
  player's average over the previous four completed weeks. D-10.

---

## 9. Habitat (HOME tab)

Each Gotchi lives in a customizable room: furniture on a tile grid, wallpaper,
flooring, wearable hats/clothing, toys, decorations, plus additional habitats.
Persistent inventory and placement system (Phase 4). The window in the room
reflects today's mood (sky colour, weather, particles).

## 10. Exploration (EXPLORE tab — Phase 6)

Steps advance the Gotchi along a fictional route map (forests, beaches,
mountains, snowy villages, deserts, magical islands). Rewards: treasure,
cosmetics, rare eggs, souvenirs. **No GPS.** Distance = steps.

---

## 11. Navigation

`HOME · ACTIVITY · EXPLORE · SHOP · FRIENDS · COLLECTION` — bottom tab bar,
portrait, thumb-reachable. Tabs not yet built show a friendly "coming soon"
card naming the phase.

---

## 12. Audience and tone

- Children and adults. Copy is short, warm, readable at a 7-year-old level
  where possible.
- No guilt mechanics, no "your pet is sad because of you" messaging. Low
  moods are sleepy or bored, never sick or crying.
- Daily happiness capping at 20,000 avoids rewarding unhealthy extremes.
- **[PROPOSED]** Child accounts (under 13) get restricted social features.
  D-02 — this is the biggest open design/legal question.
