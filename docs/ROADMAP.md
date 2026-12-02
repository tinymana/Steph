# STEPPAH — Roadmap

Each phase ends with a playable build and a creative-director review.

## ✅ Milestone 0 — Foundations (this PR)
- Six planning docs, Supabase schema + RLS migrations.
- React + TypeScript + Vite project, domain logic with unit tests.

## 🎮 Phase 1 — Virtual pet (vertical slice — this PR)
- [x] Title screen (uses Tiny Mana key art)
- [x] Account creation — Supabase email/password when configured; local guest save otherwise
- [x] Egg hatching (500 new steps, staged cracks, hatch celebration)
- [x] One starter Gotchi (Nubbin, placeholder pixel art) + naming
- [x] Eight happiness moods: faces, idle animations, environment, particles, placeholder chiptune SFX
- [x] Golden aura (Supercharged), rainbow + once-a-day legendary celebration (Gotchi Bliss)
- [x] Simulated step provider + dev panel (add steps, walk, next day, seed history)
- [x] Persistent saves (return later with progress preserved)
- [ ] Creative-director review of mood presentation and starter creature

**First playable milestone:** hatch a Gotchi, simulate walking, watch happiness
change, view activity statistics, return later with progress preserved. ✔

## 📊 Phase 2 — Activity
- [x] Stats dashboard: today, yesterday, week/month/year totals and averages, lifetime, bests *(pulled forward — needed for the first playable milestone)*
- [x] Navigable history (weeks, months, years), calendar with missing-vs-zero
- [x] Bar + line charts, partial-period labels, coverage
- [x] Milestones + personal goal
- [ ] Goal streaks UI polish, milestone celebration animations
- [ ] Final chart styling pass with real art direction

## 👫 Phase 3 — Social
- Supabase project live (staging + prod), auth hardening, username filter
- Friends (requests, accept, block)
- Private friend + family leagues, six-digit codes, rotation
- Leaderboards: weekly, monthly, annual, lifetime, daily average, personal improvement
- Privacy settings UI, child-account restrictions (pending D-02)
- **Gate:** verified steps only, so competitive features ship with Phase 5 data or TestFlight

## 🛋️ Phase 4 — Progression
- Gotchi Coins wallet UI (server crediting already in schema)
- Shop catalogue, inventory, habitat editor with grid placement
- Wearables (hats/clothing) layered on sprites
- Six evolutions with final art; evolution ceremony; collection book

## 📱 Phase 5 — Native integration
- Capacitor iOS project, HealthKit capability + permission flow
- HealthKit provider (statistics collection query, background delivery)
- Verified sync via `sync_verified_steps`, reconciliation of revised days
- App Attest; physical-device test matrix (iPhone only, iPhone + Watch, iPad)
- TestFlight beta

## 🗺️ Phase 6 — Expansion
- Exploration map (steps = distance), destinations, treasure, souvenirs
- Rare creatures + rare eggs, genetics surfaced
- Cooperative walking challenges (league goals)
- Seasonal cosmetics
- Android Health Connect provider

## Recommended order tweak **[PROPOSED]**
Phase 5 (HealthKit) unlocks *verified* steps, which Phase 3 leaderboards and
Phase 4 coins depend on. Suggest building Phase 4 (progression, single-player)
before Phase 3, and starting the Capacitor/HealthKit spike in parallel early to
retire the biggest technical risk. See `DECISIONS.md` D-13.
