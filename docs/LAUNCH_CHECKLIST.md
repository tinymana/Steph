# STEPHON — App Store Launch Checklist

## Accounts
- [x] Apple Developer Program enrolled (2026-12-01)
- [ ] App record created in App Store Connect (name STEPHON, bundle ID `com.tinymana.stephon`)
- ~~Supabase project~~, ~~email domain~~, ~~APNs key~~: not needed for the phone-only v1 (A-20)

## Version 1 scope
Phone-only (A-20):
- [x] Stephon device, 8 moods, idles, dialogue, rest days
- [x] Art pack (A-18), voice lines (164), SHHH! (A-19), STEP-ON name gag
- [x] Apple Health steps (built; real-steps check on device pending)
- [x] Stats, Hall of Chad, ranks
- [x] Reminders + nag mode as local notifications (Off / Normal / Relentless ≤ 6/day, "Shut up, Stephon" snooze)
- [x] Test controls, roadmap teasers and sample rivals hidden in the phone build
- [ ] Real-steps check on device, then a week of TestFlight use
- Later updates (1.1+): accounts, friend challenges & leagues, weekly roast email + Quitters Link, chat, Pro, cosmetics, Apple Watch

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
- [ ] iPhone screenshots (largest required size) + optional preview video
- [ ] App icon 1024 (final art)
- [ ] Submit for review
