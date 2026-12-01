# STEPHON — App Store Launch Checklist

## Accounts
- [x] Apple Developer Program enrolled (2026-12-01)
- [ ] App record created in App Store Connect (name STEPHON, bundle ID `com.tinymana.stephon`)
- [ ] Supabase project (free tier for beta) — needs approval
- [ ] Email sender domain (for weekly roast emails) — needs approval
- [ ] APNs key created in the developer portal (Keys → Apple Push Notifications)

## Version 1 scope
- [x] Stephon device, 8 moods, idles, dialogue, rest days
- [x] Apple Health steps (built; first device run pending)
- [x] Stats, Hall of Chad, ranks
- [ ] Online accounts (Sign in with Apple + email)
- [ ] Push reminders + Nag mode (Off / Normal / Relentless ≤ 6/day, snooze)
- [ ] Weekly roast email with the Quitters Link (unsubscribe)
- [ ] Test controls removed from release builds
- [ ] Final art (LCD sprites, icon), sound and voice lines
- Later updates: friend challenges & leagues, chat with Stephon, Pro, cosmetics

## Apple requirements
- [ ] Privacy policy URL and support URL (host on the STEPHON website)
- [ ] App Privacy label: Health & Fitness (steps), contact info (email), identifiers (account)
- [ ] HealthKit use clearly visible in the app; no health data used for ads
- [ ] Age rating 17+ (profanity, mature humor)
- [ ] Sign in with Apple offered if any other social login is offered
- [ ] Account deletion inside the app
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
