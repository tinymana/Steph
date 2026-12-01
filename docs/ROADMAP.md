# STEPHON — Roadmap

Each phase ends with a playable build and creative-director review. Order
follows the brief; the core character comes first.

## 🚀 Version 1 — phone-only launch (A-20, decided 2026-12-01)
Everything on the iPhone, nothing on a server: Stephon device + art pack + voice + SHHH!, Apple Health steps,
stats, ranks, Hall of Chad, rest days, reminders and nag mode as **local notifications**. No accounts → no
sign-in, no account deletion flow, App Privacy label "Data Not Collected". Roadmap teasers and sample data are
hidden in the phone build. Then TestFlight → App Store.

**Version 1.1+**: accounts (Supabase), friends/challenges/leagues, weekly roast email + Quitters Link, chat with
Stephon, Pro, cosmetics (batch 8 costumes), Apple Watch.

## 🎭 Phase 1 — Stephon prototype (this PR)
- [x] Title screen (9:16 key art, live PRESS START)
- [x] Retro LCD device (original shell shape, buttons, segmented digits, battery, sync label)
- [x] Eight animated faces with escalating jaw/cheekbones/neck; sunglasses at 15K; Ascended Chad aura at 20K
- [x] Idle animations (eye roll, brow raise, head shake, jaw flex, sunglasses, look away, smirk, laugh, reflection) + tap reactions
- [x] Tier-up milestone animations
- [x] Dialogue engine: pools per tier/event, Mild/Standard/Savage, no repeats, real values only, rest-day and stale-data voices
- [x] Simulated step counter (walk, add steps, next day, seed history)
- [x] Persistent saves
- [ ] Creative-director review of face, voice and pools

**First playable milestone:** simulate 0 → 20,000 steps and watch Stephon
transform through all eight moods. ✔

## 📊 Phase 2 — Fitness dashboard
- [x] Daily/weekly/monthly/annual totals + averages, partial-period labels, missing vs zero, navigation *(carried over from earlier work)*
- [x] Calendar, charts, best day/week, lifetime
- [ ] Previous-period comparison + % improvement, best month/year, YoY, annual heatmap, 10K/15K/20K day counts

## 📱 Phase 3 — Native iOS (next major technical milestone)
- [x] Capacitor 8 iOS project (SPM), app icon, splash, portrait, HealthKit entitlement + permission text
- [x] Custom HealthKit plugin: daily totals, 365-day import, 7-day re-read, missing ≠ zero, observer
- [ ] First run on a physical iPhone (`docs/IOS_SETUP.md`)
- Daily aggregation, 365-day import, reconciliation, freshness, background delivery study
- Physical iPhone (+ Watch) test matrix; privacy strings; permission UX
- **Milestone:** real iPhone steps drive Stephon, plus a first real **push**
  notification from Stephon (replaces the brief's "real two-way SMS" milestone per A-12)

## 💬 Phase 4 — Stephon messages (push + in-app chat + email)
- Push (APNs) with category opt-ins; in-app chat in TEXTS (Claude, server-side)
- Nag mode: Off / Normal / Relentless with snooze (D-23)
- Email reviews (weekly/monthly/annual) and Wrapped
- Eligibility gate, quiet hours, rest/vacation/pause, caps, dedupe, budget kill switch
- *Later, if approved:* real SMS via Twilio (`SMS_ARCHITECTURE.md`)

## 🏆 Phase 5 — Multiplayer
- Accounts live, private leagues, codes, global opt-in boards, competitive ranks, leaderboard pushes, integrity policy
- Challenge friends: invite links, contacts matching (opt-in), duels, races, league challenges, Stephon trash talk (D-21, D-22)

## 🕶️ Phase 6 — Progression
- Hall of Chad, cosmetic inventory, device customization, performance reviews, shareable graphics, Stephon Wrapped

## 🚀 Phase 7 — Commercial release
- Pro subscription (StoreKit + server notifications), security review, privacy compliance, App Store prep, cost validation, production testing
