# STEPHON — App Store Launch Checklist

## Accounts
- [x] Apple Developer Program enrolled (2026-12-01)
- [ ] App record created in App Store Connect (name STEPHON, bundle ID `com.tinymana.stephon`)
- ~~Supabase project~~, ~~email domain~~, ~~APNs key~~: not needed for the phone-only v1 (A-20)

## Version 1 scope
Phone-only (A-20):
- [x] Stephon device, 8 moods, idles, dialogue, rest days
- [x] Art pack (A-18), voice lines (164), SHHH! (A-19), STEP-ON name gag
- [x] Apple Health steps (confirmed on the creative director's iPhone, 2026-12-01)
- [x] Stats, Hall of Chad, ranks
- [x] Reminders + nag mode as local notifications (Off / Normal / Relentless ≤ 6/day, "Shut up, Stephon" snooze)
- [x] Test controls, roadmap teasers and sample rivals hidden in the phone build
- [x] Report card + roast cards in Stats, haptics, separate voice/effects/vibration (A-23)
- [x] Voice pack 2 recorded (220 lines incl. 6 notification sounds), 2026-12-01
- [ ] Home Screen widget: add the target in Xcode once App Groups are available (`docs/WIDGET.md`)
- [x] On-device test passed (2026-12-01)
- [ ] A few days of TestFlight use (waiting on Apple Developer membership approval)
- Later updates (1.1+): accounts, friend challenges & leagues, weekly roast email + Quitters Link, chat, Pro, cosmetics, Apple Watch

- [ ] Set `TESTING_BUILD = false` in src/game/store.ts (hides "Preview everything") before the App Store build

- [ ] Sign the Paid Apps agreement, add bank + tax details (App Store Connect → Business)
- [ ] Set the price to $1.99 (Pricing and Availability); no in-app purchases (A-26)

- [ ] On the phone, test "Hey Siri, ask STEPHON how I'm doing" (Shortcuts app shows it under STEPHON)

- [ ] Game Center: capability + `stephon.weekly.steps` recurring leaderboard (docs/GAME_CENTER.md)
- [ ] Test a duel link phone-to-phone (Stephon tab → Duels)

## Apple requirements
- [ ] Privacy policy URL and support URL (pages written: `site/privacy.html`, `site/support.html`; need a public address)
- [ ] App Privacy label: **Data Not Collected** (nothing leaves the phone in v1)
- [ ] HealthKit use clearly visible in the app; no health data used for ads
- [ ] Age rating 13+ target (A-22; insult humor, mild profanity only in Savage)
- ~~Sign in with Apple~~ / ~~account deletion~~: no accounts in v1; "Erase everything" in Settings wipes local data
- [ ] Legal review: health data to AI/email providers (D-14), email law, trademark (D-18, D-20)

## Beta
- [ ] TestFlight internal build (you + team)
- [ ] TestFlight external testers (needs a short Apple beta review)
- [ ] Physical-device test matrix (`HEALTHKIT_INTEGRATION.md` §6)

## Listing
- [ ] Subtitle, description, keywords, category Health & Fitness
- [x] iPhone 6.9" screenshots, 7 captioned (`art/appstore/`, 1320×2868); optional preview video later
- [ ] App icon 1024 (final art)
- [ ] Submit for review
