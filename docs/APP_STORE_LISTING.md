# STEPHON — App Store listing & TestFlight guide (phone-only v1, A-20)

Everything below is ready to paste into App Store Connect. Character limits in brackets.

## Price

**$1.99**, paid download, everything included. No in-app purchases, no ads, no subscription (A-26). App Store Connect → Pricing and Availability → $1.99.

## Listing copy

**Name** [30]: `STEPHON`
**Subtitle** [30]: `Your rude step-counting coach` (29)

**Promotional text** [170]:
> 10,000 steps? Cute. Stephon lives in a 1990s LCD keychain, reads your steps from Apple Health and roasts you until you move. Press SHHH! if you dare.

**Description** [4000]:
> Meet Stephon. It's STEP-ON, not "Steff-awn." He'll remind you.
>
> Stephon is a condescending fitness bro trapped in a retro LCD keychain. He reads your daily steps from Apple Health and reacts in real time: disgusted at the couch, unimpressed at the mailbox, smug at 10,000, and fully ascended at 20,000.
>
> • 8 moods that change with your steps, each with its own face, scenes and attitude
> • Hundreds of lines, fully voiced, from mild ribbing to savage (you pick)
> • Reminders when you fall behind, from a polite nudge to Relentless mode (6 a day, max)
> • SHHH! button: shut him up. He gets the last word, then sulks. Do it twice and he files a formal complaint.
> • Rest days that never break anything: no penalties, no lost trophies
> • Stats, records, ranks, the Hall of Chad trophy wall, device shells and unlockable start screens
>
> Private by design: your steps never leave your phone. No account, no ads, no tracking.
>
> Stephon roasts your numbers, never you. Contains mild profanity in Savage mode.

**Keywords** [100]: `pedometer,step counter,walking,fitness,funny,retro,pixel,coach,steps,motivation,health,roast,lcd` (96)
> No other brands' names in keywords (Apple rejects that).

**Category**: Health & Fitness (secondary: Entertainment)
**Support URL**: `https://www.stephon.fit/support.html`  ·  **Marketing URL**: `https://www.stephon.fit`  ·  **Privacy Policy URL**: `https://www.stephon.fit/privacy.html`
Support email: `tinymanastudios@gmail.com`. The site is the `site/` folder, published by GitHub Pages from the `gh-pages` branch.

**Copyright**: `© 2026 Tiny Mana Studios`

## App Privacy ("nutrition label")
**Data Not Collected.** Steps are read from HealthKit and stay on the device; there are no accounts, analytics, ads or servers. "Collected" in Apple's sense means sent to the developer or partners: duel links and shared images go only where the user sends them (user-initiated sharing isn't collection), and Game Center scores go to Apple's own service, which Apple covers. So the answer stays "Data Not Collected".

## Age rating questionnaire
Answer honestly; Apple calculates the rating:
- Profanity or Crude Humor: **Infrequent/Mild** (only in Savage intensity; insult-based humor everywhere)
- Medical or Wellness topics: **Infrequent** (step counting, rest days)
- Everything else: None. No user-generated content, no chat with strangers, no gambling, no web browsing.
Target: **13+** (creative director, 2026-12-01). The in-app checkbox says "I'm 13 or older"; if Apple computes something higher, match the checkbox to it.

## App Review notes (paste into "Notes")
> STEPHON reads daily step counts from Apple Health (HealthKit, read-only, steps only) and stores everything on the device. No account or login is needed. To see reactions without walking: open the Health app → Browse → Activity → Steps → Add Data and add e.g. 12,000 steps for today, then reopen STEPHON. Tap C (SHHH!) to silence him; A brings him back. Reminders are local notifications, never between 9 pm and 8 am.

## Screenshots
iPhone 6.9" (1320 × 2868 or 1290 × 2796) are required; take 3–6 on the largest iPhone simulator or your phone:
1. Device at Smug with a roast on screen · 2. SHHH! "FILED" complaint · 3. Ascended/Giga at 20K · 4. Stats · 5. Hall of Chad · 6. Start screen picker.

---

## TestFlight: step by step

**Once, in App Store Connect** (appstoreconnect.apple.com):
1. My Apps → **+** → New App → iOS, Name `STEPHON`, language English (U.S.), Bundle ID `com.tinymana.stephon`, SKU `stephon-ios`, Full Access.

**Each build, on the Mac:**
1. `cd ~/Desktop/steph && git pull && npm install && npm run build && npx cap sync ios`
2. In Xcode: top bar device menu → **Any iOS Device (arm64)**.
3. Bump the build number: App target → General → Build (1 → 2 → 3…; Version stays 1.0 until release).
4. **Product → Archive.** When the Organizer opens: **Distribute App → App Store Connect → Upload**, keep the defaults, Upload.
5. Wait ~10–30 min for "Processing" to finish (App Store Connect → your app → TestFlight).
6. Export compliance is pre-answered in the app (no non-exempt encryption), so it shouldn't ask.
7. TestFlight → Internal Testing → **+** group → add yourself → install the **TestFlight** app on your iPhone and accept.

External testers (friends) need one short Beta App Review; fill in the Test Information page with the review notes above.

## Submit for review
App Store tab → 1.0 → screenshots, description, keywords, URLs, privacy, age rating → pick the TestFlight build → **Add for Review → Submit**.
