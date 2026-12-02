# STEPHON — Decisions, Open Questions and Risks

The creative director approves major design, gameplay, architectural and
financial decisions. Each open item has a **proposed default** the prototype
uses so work isn't blocked; none is final until approved.

🟢 approved · 🟡 proposed, awaiting approval · 🔴 needs a decision before the named phase

## Approved

| # | Decision | Source |
|---|---|---|
| A-01 | Product pivot: STEPPAH → **STEPHON**, adult comedy fitness app | Brief, 2026-11-30 |
| A-02 | Eight tiers at 0/1k/2.5k/5k/7.5k/10k/15k/20k: Disgusted, Angry, Unimpressed, Skeptical, Amused, Smug, Superior, Ascended Chad | Brief §3 |
| A-03 | Mood caps at 20,000; resets at local midnight; permanent accomplishments kept | Brief §3 |
| A-04 | Sunglasses at 15K; Greek-god Ascended form with animated LCD aura at 20K | Brief §3 |
| A-05 | Humor targets walking stats and fictional rivalry — never body, appearance, disability, medical | Brief §2 |
| A-06 | Stephon never invents statistics | Brief §6 |
| A-07 | Competitive ranks (Couch Commander … Supreme Chad) by daily average | Brief §9 |
| A-08 | Hall of Chad lifetime trophies (Baby Steps … Immortal Chad), permanent | Brief §10 |
| A-09 | Cosmetics never give competitive advantage | Brief §11 |
| A-10 | No permanent penalties, lost achievements, mandatory streaks, death, or punishment for injury/illness | Brief §12 |
| A-11 | Seven-tab navigation: STEPHON, STATS, LEAGUES, HALL OF CHAD, CUSTOMIZE, TEXTS, SETTINGS | Brief §13 |
| **A-12** | **Messaging channels: launch with push notifications + in-app chat; email for weekly reviews and Stephon Wrapped.** Real SMS kept as a designed later upgrade, not built | Creative director, 2026-11-30 |
| A-13 | Title screen uses supplied 9:16 key art (16:9 version for landscape) | Creative director, 2026-11-30 |
| A-14 | No paid services activated without explicit approval | Brief §16 |
| **A-16** | **Nag mode Relentless capped at 6 reminders/day** with snooze; unsubscribe copy is salty but the link is always clear, one-click and immediate | Creative director, 2026-12-01 |
| **A-24** | **Earned cosmetics**: device cases unlock from real progress (Yellow/Purple free → Neon Orange 1K lifetime, Transparent Green 10K, Retro Sports goal ×10 days, Matte Black 100K, Chrome 7-day streak, Gold 1M); 7 more start screens (Sunset Strip 30 days, Crown Jewel 100K lifetime, Gold Showdown 7-day streak, Virtual Pet = make him storm off, Golden Gym = reach Superior, Penthouse = goal ×30 days, Stairway to Olympus = Ascended on 5 days). Rules proposed by Claude; never taken away | Creative director, 2026-12-01 |
| **A-25** | **Textured cases + voice pack 3**: the creative director's ChatGPT finishes become case textures (31 cases: 25 year-round, 6 seasonal for Easter, Halloween, Thanksgiving and Christmas/winter; Self Portrait = earn every other year-round case). Unlock rules proposed by Claude (src/domain/unlocks.ts). Two textures held back for IP: the 90s arcade sticker sheet (Pac-Man, a ghost, a Space Invader, a Rubik's Cube) and the egg-shaped pixel pets (Tamagotchi look, D-18). Voice pack 3: 85 lines (one per case, unlocks, lifetime 100K–2M, late night/early, reopen, stats page, goal up/down, December, NYE, Thanksgiving, Easter) | Creative director, 2026-12-01 |
| **A-26** | **v1 is a $1.99 paid download. Everything is included; no in-app purchases, no ads, no subscription.** The creative director doesn't want free-with-purchases or subscription fees for this product. The planned texting Pro tier (D-02) would need a rethink before Phase 7 | Creative director, 2026-12-01 |
| **A-27** | **Pre-launch features**: iPhone v1 is guest-only (email sign-up hidden, so Apple's in-app account-deletion rule doesn't apply); zero-steps-by-11 Health hint; Share this roast (image of his line in your case); optional birthday (month/day) at setup and in Settings; daily dare (N steps by 3 PM / 6 PM, sized from your last 7 days); Siri shortcut "Ask STEPHON how I'm doing" (App Intent, reads HealthKit directly). 17 new lines added to voice pack 3 | Creative director, 2026-12-01 |
| **A-28** | **Multiplayer without servers**: (1) duels by link: your week rides in a stephon.fit/duel#code link, opened in the app via the stephon:// scheme, compared day by day, answered with your own; (2) Game Center weekly friends leaderboard (recurring leaderboard `stephon.weekly.steps`), switched on after the paid membership (docs/GAME_CENTER.md). No accounts, no backend, no running costs | Creative director, 2026-12-01 |
| **A-29** | **Voice pack 4**: 605 more lines (1,108 voiceable total) aimed at the most-heard pools: 30 more idle roasts and 12 more pokes per mood, 6 tier-up lines per mood, event top-ups (goal, record, rest, morning, SHHH!, STEP-ON), and multiplayer (duel tie/reply, friends-board climb/passed/lost first). Clean at every intensity. Climbing the board no longer plays a "number one" line | Creative director, 2026-12-01 |
| **A-23** | **"Make it robust" pack**: voice pack 2 (220 lines: grunts, scene voices, every 1,000 steps, streaks/comebacks/weekdays/holidays, report-card verdicts, more roasts, 6 notification sounds); Stats report card (A–F, voiced, shareable image) and roast cards; haptics; separate voice / effects / vibration switches; Home Screen widget built and parked until App Groups are available | Creative director, 2026-12-01 |
| **A-22** | **Age rating target 13+**; in-app gate "I'm 13 or older". Support email tinymanastudios@gmail.com; website www.stephon.fit (GitHub Pages from `site/`, branch `gh-pages`) | Creative director, 2026-12-01 |
| **A-21** | **Start screens**: new default "Neon Gym" art + 4 LCD start screens as cosmetics (Customize → Start screen). Free: Neon Gym, Night Shift. Earned (proposed rules): The Flex = reach Smug once; Original LCD = 7 days of steps; Victory Pose = reach Ascended once. Never taken away | Creative director supplied art, 2026-12-01 (unlock rules proposed by Claude) |
| **A-20** | **Version 1 is phone-only**: no accounts, servers or email. Steps, saves and everything else stay on the iPhone; reminders/nag mode use local notifications. Accounts, friends, leagues, chat and the weekly roast email move to updates. Apple Watch: later | Creative director, 2026-12-01 |
| **A-18** | **Supplied LCD art pack is Stephon's default look** (16 batches, 1,106 64×48 sprites): mood portraits, idles, reactions, night/holiday/daydream scenes, SHHH scenes. Procedural face kept as "Classic pixel" (Settings) | Creative director supplied art, 2026-12-01 |
| **A-19** | **SHHH! button**: he gets the last word, then sulks silently 15/30/60 min; same-day shushes escalate (offended → formal complaint → storms off → collapse). A brings him back; never a penalty | Creative director, 2026-12-01 |
| **A-17** | **Giga form is fully squared**: at 20K every shape on Stephon (head, hair, jaw, eyes, shades, mouth, nose, ears, shoulders, laurel, aura) is built from right angles only | Creative director, 2026-12-01 |
| **A-15** | **Friends find each other by email** (opt-in discoverability; contacts' emails matched and discarded). Email is also the channel for weekly stats roasts | Creative director, 2026-12-01 |

## Open decisions

### 🔴 D-02 · Pro price and allowances *(before Phase 7)*
Proposed $4.99/mo (brief). With approved channels, contribution ≈ $4.10 (82%)
per subscriber (`OPERATING_COSTS.md`). Proposed allowances: 100 Claude chat
replies/mo, 3 proactive pushes/day, weekly+monthly+annual Claude reviews.
What's free vs Pro? Proposed Free: device, 8 moods, pooled lines, stats, basic
trophies, friend leagues, weekly pooled review email.

### 🟡 D-03 · SMS later?
SMS stays designed but unbuilt. Revisit after Phase 4 data (do people chat with
Stephon?). If yes: A2P 10DLC local number, ~$0.012/outbound segment.

### 🟡 D-04 · Profanity
Savage intensity only, and never in push notification previews (lock screens
are public). Email/push providers and App Store are fine with mild profanity at
17+, but keep it rare.

### 🟡 D-05 · Push copy on the lock screen
Lock screens are seen by others. **Proposed:** push previews never include step
numbers by default; setting "Show stats in notifications" off by default.

### 🟡 D-06 · History import
Import up to 365 days for STATS. Leaderboards and trophies count from account
creation (prevents instant "Immortal Chad" on day one) — or count history for
trophies only?

### 🟡 D-07 · Default daily goal
Proposed 10,000 (the tagline's number), editable 1,000–50,000.

### 🟡 D-08 · Calendar week
Proposed Monday–Sunday everywhere so leagues align. US players may expect
Sunday; display preference could come later.

### 🟡 D-09 · Comparisons for in-progress periods
Proposed: compare this period's average so far against the previous period's
full average, labelled "so far". Alternative: same elapsed days.

### 🟡 D-10 · Rank window
Proposed: competitive rank from the last 28 completed days' average (needs ≥ 7
recorded days; otherwise "Unranked").

### 🟡 D-11 · Seven tabs on small phones
Seven fit at 390 pt with short labels (implemented). If testing shows crowding,
move SETTINGS to a gear on the device screen.

### 🟡 D-12 · HealthKit plugin
Custom Swift Capacitor plugin (one query + background delivery) vs a community
plugin. Proposed custom.

### 🔴 D-14 · HealthKit data to Claude / email / push providers *(before Phase 4)*
Sending step totals to Anthropic (AI replies) and to delivery providers needs
confirmation against App Review 5.1.3 and privacy law. Proposed minimum-data
design in `HEALTHKIT_INTEGRATION.md` §5. **Needs legal review.**

### 🟡 D-15 · Age rating
17+ age gate at sign-up; App Store age rating to match (profanity, mature humor).

### 🟡 D-16 · Prototype physical buttons
A = next remark, B = poke Stephon, C = rest-day toggle (implemented).

### 🟡 D-17 · Message retention
Keep chat/messages 90 days rolling for context and abuse review; consents per
legal advice.

### 🔴 D-18 · Device silhouette in marketing art *(before launch)*
The supplied key art's egg-shaped yellow keychain with three round buttons is
very close to Tamagotchi's iconic design. The app's device is an original
rounded-square with pill buttons. Recommend updating marketing art to match and
getting a trademark/trade-dress review of the name and art.

### 🟡 D-19 · "Oakley-inspired" shades → "Wraparound Sport Shades"
Avoid real brand names in item names and art.

### 🟡 D-20 · "GigaChad" references
The GigaChad meme is based on real photographs of a real person. Use "Chad" as
a generic archetype in copy (approved names like "Ascended Chad" are fine), but
avoid the word "GigaChad" in marketing and never reference the source images.

### 🟢 D-21 · Contacts: how friends find each other — **decided: email (A-15)**
Requested: connect with phone contacts to challenge them. **Proposed:** invite
link via share sheet by default; optional "Find friends in contacts" using iOS's
limited contact picker, matching only users who opted to be discoverable. Being
discoverable by phone number requires verifying the number (one SMS code — small
per-verification cost) or matching by email instead (free). Never store address
books; never message contacts automatically (spam/consent rules and App Review).

### 🟡 D-22 · Challenge types
Proposed launch set: 1v1 duels (day / weekend / week), races (first to N steps),
weekly league challenges. Co-op challenges later.

### 🟢 D-23 · Nag mode — **decided: Relentless max 6/day (A-16)**
Requested by creative director. Conflicts with the brief's caps (1–3 pushes/day)
and push-fatigue risk (R-08). **Proposed:** opt-in "Relentless" level (≈ every 2
waking hours when behind pace, max 6/day) with a one-tap snooze; default stays
Normal (2/day). Quiet hours, rest days, stale data and illness overrides always win.

## Risks

| # | Risk | Mitigation |
|---|---|---|
| R-01 | Step fraud (manual entries, shakers, modified clients) | Integrity policy in `HEALTHKIT_INTEGRATION.md` §7 |
| R-02 | Background sync unreliable (≈ hourly at best) | Freshness gate; never judge stale data; sync on open |
| R-03 | Comedy misfires / harms someone | Personality guardrails, intensity setting, crisis override, output filters, human review of pools |
| R-04 | AI inventing numbers | Facts block + numeric post-check + pool fallback |
| R-05 | AI cost abuse via chat spam | Per-user allowance, rate limits, global budget kill switch |
| R-06 | App Review rejection over HealthKit data use or mature content | D-14 legal review; 17+ rating; health purpose clear in UI |
| R-07 | Trademark / trade dress (device shape, "Tamagotchi-style", "GigaChad", brand shades) | D-18, D-19, D-20 |
| R-08 | Push fatigue → notifications disabled | Frequency setting, daily caps, quiet hours, categories |
| R-09 | Supabase adapter untested against a live project | Migrations verified locally; smoke test when a project exists |
| R-10 | Profanity in push previews visible to others | D-04, D-05 |
| R-11 | Contact data is sensitive; address-book uploads are a privacy and App Review risk | D-21: limited picker, match-and-discard, opt-in discoverability |
| R-12 | Relentless nagging drives uninstalls or notification shut-off | D-23: opt-in, snooze, hard daily cap |

## Change log
- 2026-11-30 — STEPHON brief adopted; STEPPAH work superseded (domain/stats code reused).
- 2026-11-30 — A-12 channel decision: push + in-app chat, email for reviews/Wrapped.
- 2026-11-30 — A-13 9:16 title art supplied.
- 2026-12-01 — Requested: contacts + challenges (D-21, D-22) and nag mode (D-23).
- 2026-12-01 — A-15: contact matching by email; weekly stats roast by email.
- 2026-12-01 — A-16: Relentless cap 6/day; salty-but-clear unsubscribe.
- 2026-12-01 — A-17 squared Giga (classic face); A-18 art pack default; A-19 SHHH!.
- 2026-12-01 — A-20 phone-only v1 → TestFlight, then App Store. Apple Watch noted for later.
