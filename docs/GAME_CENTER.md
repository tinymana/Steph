# Multiplayer: duels and Game Center (A-28)

Two ways to play against friends, neither needs accounts or a server.

## 1. Duels by link (works now)
- **Stephon tab → Duels → Challenge a friend** shares a link: `https://www.stephon.fit/duel#<code>`.
  The code is your name + this week's daily steps (base64 JSON) in the `#` part, so it never reaches any server.
- The friend taps it: the website shows your week with an **Open in STEPHON** button (`stephon://duel#…`).
  In the app, the duel appears on the Stephon tab with a day-by-day comparison, and Stephon reacts
  (ahead / behind). **Send yours back** answers with their own week.
- If a link won't open the app, **Paste a link** on the same card works too.
- Code: `src/domain/duel.ts` (+ tests), `src/game/store.ts` (receiveDuel / shareDuel), `site/duel.html`,
  `stephon` URL scheme in `ios/App/App/Info.plist`, `@capacitor/app` for incoming links.
- Later (paid team): Universal Links so `stephon.fit/duel` opens the app directly (Associated Domains +
  an `apple-app-site-association` file on the site).

## 2. Game Center weekly friends leaderboard (after the paid membership)
The code is in; it switches on once these are done:
1. **Xcode → App target → Signing & Capabilities → + Capability → Game Center.** (Needs the paid team.)
2. **App Store Connect → your app → Services → Game Center → Leaderboards → +**
   - Type: **Recurring** · Leaderboard ID: **`stephon.weekly.steps`** (exactly)
   - Score format: **Integer**, sort **High to Low**, submission type **Best score**
   - Starts: next Monday 00:00 · Duration: **1 week** · Repeats
   - Localization (English): name "Steps this week", format "Integer", suffix " steps"
3. Turn on Game Center for the app version when you submit it.
4. Build and run. The Ranks tab gets **Friends this week**; the app submits your weekly total on every sync.

What the player sees: Ranks → Friends this week (sign in to Game Center once), the list of friends with this
week's steps, "Dave is beating you. Dave." and "Open Game Center" for Apple's own leaderboard screen.
Stephon comments when your place changes. The friends list needs iOS's friends permission
(`NSGKFriendListUsageDescription` in Info.plist; already added).

Native code: `native/stephon-healthkit/ios/Sources/StephonHealthKitPlugin/StephonGameCenterPlugin.swift`.
Optional later: Game Center achievements for the earned cases (each needs an image in App Store Connect).
