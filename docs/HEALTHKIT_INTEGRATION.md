# STEPHON — Apple HealthKit Integration (Phase 3)

A normal website **cannot** read HealthKit. The browser prototype uses the
simulated provider; real steps arrive when the app ships inside the Capacitor
iOS shell with a native plugin.

## 1. Plugin surface (custom Swift Capacitor plugin — D-12)

**Implemented:** `native/stephon-healthkit/` (Swift, Swift Package Manager), JS
side `src/providers/steps/HealthKitStepProvider.ts`. Entitlement: HealthKit only;
the background-delivery entitlement is added once the paid Apple Developer
membership exists. Run steps: `docs/IOS_SETUP.md`.

```
isAvailable() → { available }
requestAuthorization({ read: ['stepCount'] }) → { requested }
queryDailySteps({ from, to }) → { days: [{ date, steps }], queriedAt }
enableBackgroundUpdates() → { enabled }
addListener('stepsChanged', cb)
```

- **Read-only** `HKQuantityTypeIdentifierStepCount`. No other types.
- Daily totals via `HKStatisticsCollectionQuery` with `.cumulativeSum`, anchored
  at local midnight, interval 1 day. Statistics queries merge overlapping
  iPhone + Apple Watch samples, so we never double count.
- A day with no samples returns no statistic → treated as **missing**, not zero.

## 2. Permissions
- `NSHealthShareUsageDescription`: "Stephon reads your daily step count to judge
  you, track your stats and rank you against friends."
- HealthKit never tells an app whether *read* access was denied (privacy by
  design). If queries return nothing for days, the app shows a "No step data —
  check Health permissions" state instead of assuming zero.
- The HealthKit entitlement and the Background Delivery entitlement are both
  required.

## 3. Background delivery — what to expect
- `HKObserverQuery` + `enableBackgroundDelivery` can wake the app, but for step
  count iOS delivers **at most about hourly**, even if `.immediate` is requested.
- Delivery is best-effort: iOS may delay it for hours depending on battery,
  charging, app usage and device lock state. The HealthKit store is encrypted
  while the phone is locked, so background reads can fail until unlock.
- **Design consequence:** never assume continuous sync. The server tracks
  `last_synced_at`; messaging requires fresh data (< 3 h) before judging
  activity. Foreground open always triggers a full sync.

## 4. Import & reconciliation
- First connect: import up to 365 days of history for STATS (D-06). Competitive
  boards and trophies count from account creation only **[PROPOSED]**.
- Each sync re-reads the last 7 days (late Watch uploads, edits).
- Upsert `(user, date, source)`; changed totals write an audit row.
- Time zones: dates are what HealthKit reports in the device's current zone at
  query time; history is never re-bucketed after travel.

## 5. Sending data off the device
App Review Guideline 5.1.3 restricts how HealthKit-sourced data may be used and
shared: no advertising, marketing or use-based data mining, no selling to data
brokers, and disclosure of the health data collected. Our rules:
- Transmit **only daily step totals** (date + number) — no samples, timestamps,
  sources, locations or other types.
- Use them only for user-facing features the player turned on (stats,
  leagues, Stephon's messages).
- Claude API and the messaging providers receive the minimum needed (e.g.
  "steps today: 846"), only for players who enabled AI messages, disclosed in
  the privacy policy and consent screen. **Needs legal/App Review confirmation
  before launch (D-14).**
- Never use step data for ads or analytics profiling. No ad SDKs.

## 6. Physical-device test plan
| Case | Expectation |
|---|---|
| iPhone only, walk 1k steps | Appears on foreground within seconds |
| iPhone + Watch overlapping | Totals match the Health app exactly |
| Permission denied | "No data" state, no zero roasts |
| Phone locked 4 h | No stale-data roasts; catch-up on unlock |
| Airplane mode / no network | Local display updates; server sync queued |
| Cross time zone | No duplicated or lost days |
| Edited/deleted Health samples | Next sync revises the day |
| Background wake | Observer fires roughly hourly; logged for analysis |

## 7. Leaderboard integrity policy (HealthKit is not fraud-proof)
Users can add manual steps in Health, use step-shaking devices or modified
clients. Policy:
1. Exclude HealthKit samples marked *user-entered* from competitive totals
   (`HKMetadataKeyWasUserEntered`) — requires the plugin to sum those
   separately **[PROPOSED]**.
2. Server plausibility caps: > 60,000 steps/day or > 15,000 in any hour is
   flagged; > 100,000/day rejected from boards.
3. Audit log of every revision; sudden large backfills don't count for past
   weekly competitions that have closed.
4. App Attest on sync calls before public global boards launch.
5. Report button in leagues; manual review; league owners can remove members.
6. Messaging copy never accuses; flagged days are quietly excluded.
