# STEPPAH — Decisions, Open Questions and Risks

The creative director approves major design decisions. Each open item below
has a **proposed default** that the vertical slice currently implements, so
the build is never blocked — but none of these is final until approved.

Status key: 🟢 Approved (from the brief) · 🟡 Proposed, awaiting approval · 🔴 Needs a decision before the named phase

---

## Approved (from the brief — will not change without permission)

| # | Decision |
|---|---|
| A-01 | Egg hatches at 500 steps |
| A-02 | 1 Gotchi Coin per 100 verified steps |
| A-03 | Eight mood tiers at 0 / 1,000 / 2,500 / 5,000 / 7,500 / 10,000 / 15,000 / 20,000 |
| A-04 | Daily happiness caps at 20,000; extra steps still count to lifetime |
| A-05 | Gotchis never die; rest days never erase permanent progress |
| A-06 | Simulated steps completely separate from verified leaderboards |
| A-07 | No GPS required; never expose location or routes |
| A-08 | Stack: React, TypeScript, Vite, Supabase, Capacitor, mobile-first PWA |
| A-09 | Original 32-bit-era pixel art; no copied Tamagotchi/Pokémon characters |
| A-10 | Six-tab navigation: HOME, ACTIVITY, EXPLORE, SHOP, FRIENDS, COLLECTION |
| A-11 | Game renamed from STEPCHI to **STEPPAH** (creative director, 2026-11-30); new key art supplied |

---

## Open design decisions

### 🔴 D-01 · How do web/PWA players get real steps? *(before Phase 3)*
A browser cannot read HealthKit, so a web-only player has no verified steps.
**Proposed:** the web build is a *demo* (simulated steps, labelled); full play
and all competitive features require the iOS app (later Android). Alternative:
allow manual step entry on web, unverified and excluded from boards.

### 🔴 D-02 · Child accounts (under 13) *(before Phase 3 — legal)*
The game targets children, which brings COPPA (US), GDPR-K (EU/UK) and Apple's
Kids Category rules into play, especially for usernames, friends and
leaderboards. **Proposed:** age gate at sign-up; under-13 accounts need a parent
account, can only join *family* leagues created by a guardian, never appear on
global boards, and pick from generated usernames (no free text). Schema already
enforces "never public / never global" for `under_13`. **Recommend legal
review before any social launch.**

### 🟡 D-03 · Day boundary
**Proposed:** local midnight in the device time zone, matching HealthKit's
daily buckets. History is never re-bucketed after travel.

### 🟡 D-04 · Morning Sleepy reset
Strict daily moods mean every Gotchi is Sleepy at 7 am. **Proposed:** keep the
approved rule, but show *yesterday's memory* on HOME until the player reaches
Bored, so the morning feels cozy rather than nagging. *(Implemented.)*

### 🟡 D-05 · Are coins capped at 20,000 steps/day?
The brief caps happiness, not coins. **Proposed:** no coin cap (walking more is
always rewarded), with economy tuning via shop prices. Risk: very high walkers
out-earn the catalogue. Alternative: soft cap (half rate above 20k).

### 🟡 D-06 · Do steps before install count?
HealthKit can return months of history. **Proposed:** import up to 1 year for
the *dashboard* only. Hatching uses steps after the egg is received; coins and
leaderboards count from account creation (no instant 5,000-coin windfall).

### 🟡 D-07 · Evolution trigger and branches
**Proposed:** evolve after 50,000 steps since hatch **and** ≥ 7 days old; branch
chosen by best-scoring rule (consistency, high average, rest balance, morning,
evening, exploration + genetics). Names *Strollby, Dashling, Dozebud, Sunnub,
Moonub, Wanderleaf* are placeholders. Morning/evening habits need hourly data
(native only).

### 🟡 D-08 · Week start
**Proposed:** Monday–Sunday everywhere, so leaderboards line up worldwide.
US players may expect Sunday; a display-only preference can come later.

### 🟡 D-09 · Daily average definition
**Proposed (implemented):** steps on recorded *completed* days ÷ number of
recorded completed days. Today is excluded (in progress); missing days are
excluded; recorded zero days are included. Totals include today.

### 🟡 D-10 · Personal improvement ranking
**Proposed:** this week's daily average ÷ the player's average over the
previous four completed weeks, shown as a percentage. Requires ≥ 2 prior weeks
of data to rank.

### 🟡 D-11 · Starter creature
**Proposed:** one starter species, *Nubbin* (round, leaf-topped). Genetics give
colour variants later. Needs art direction sign-off.

### 🟡 D-12 · HealthKit plugin
Community Capacitor HealthKit plugin vs a small custom Swift plugin.
**Proposed:** custom plugin — we need one query plus background delivery, and
owning it avoids abandoned-dependency risk.

### 🟡 D-13 · Phase order
**Proposed:** Phase 4 (single-player progression) before Phase 3 (social), with
a HealthKit spike early. Competitive features are hollow without verified steps.

### 🟡 D-14 · Pulling the stats dashboard into the first slice
The brief's first playable milestone includes "view activity statistics", so
the Phase 2 dashboard was built alongside Phase 1. *(Implemented.)*

### 🟡 D-15 · Coins in the vertical slice
Coins are Phase 4, but the slice shows *practice coins* from simulated steps in
the HOME header so the loop is visible. They never carry to a verified account.

### 🟡 D-17 · Creature term after the rename
The game is now STEPPAH, but creatures are still called **Gotchis** and the
currency **Gotchi Coins** (from the brief). "Gotchi" no longer matches the game
name and is the closest echo of *Tamagotchi* (R-04). **Proposed:** keep
"Gotchi" for now; decide on a STEPPAH-native term (e.g. "Steppies") before any
public marketing.

### 🔴 D-16 · Monetization *(before Phase 4)*
The brief is silent. Options: premium price, cosmetic IAP, or none. Any IAP in
a kids' game needs careful design (no loot boxes, parental gates).
**Proposed:** no monetization in MVP.

---

## Technical and product risks

| # | Risk | Impact | Mitigation |
|---|---|---|---|
| R-01 | **Step spoofing.** "Verified" only means "came from our native app"; a modified client can call the sync RPC with fake totals. | Leaderboard integrity | Server plausibility checks (in schema), audit log, App Attest / Play Integrity, report + review tools, cap boards at 100k/day |
| R-02 | **HealthKit revisions and duplicates.** Watch data arrives late; totals change. | Wrong stats/coins | Daily totals via statistics query (de-duplicates iPhone + Watch), idempotent upsert, 7-day re-read, high-water-mark coins *(implemented in SQL + tested)* |
| R-03 | **Children's privacy law** (D-02). | Launch blocker | Age gate, guardian flows, minimal data, legal review |
| R-04 | **Trademark proximity.** "Gotchi" closely echoes Bandai's *Tamagotchi*; the key art's egg-shaped three-button keychain resembles that product's iconic shape. | Rename / store rejection | Trademark search for STEPPAH and "Gotchi" before public marketing; consider an original device silhouette for final key art |
| R-05 | **Time zones.** Travel creates odd days; leaderboard mood uses server date. | Minor stat oddities | Store dates as provider reports them; per-user timezone in leaderboard functions in Phase 3 |
| R-06 | **Background sync on iOS** is throttled; mood can lag. | Feels unresponsive | Sync on foreground, HealthKit background delivery, show "last synced" |
| R-07 | **Web build expectations** (D-01). | Confused players | Clear "Demo mode — steps are simulated" banner *(implemented)* |
| R-08 | **Economy balance** (D-05). | Inflation / boredom | Telemetry on earn vs spend before Phase 4 pricing |
| R-09 | **Leaderboard cost at scale.** Aggregating on read. | DB load | `pg_cron` snapshots every 15 min |
| R-10 | **Health messaging.** Encouraging steps in children. | Reputation | 20k happiness cap, warm rest-day copy, no guilt mechanics, no weight/calorie features |
| R-11 | **Supabase adapter untested against a live project.** | Bugs at Phase 3 | Migrations verified on local Postgres 16; live smoke test when a project is provisioned |

---

## Change log
- 2026-11-30 — Initial decisions log created with the vertical slice.
- 2026-11-30 — Renamed STEPCHI → STEPPAH (A-11); title screen uses the new key art.
