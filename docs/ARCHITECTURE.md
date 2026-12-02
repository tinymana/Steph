# STEPHON — Technical Architecture

## 1. Stack

| Layer | Choice | Notes |
|---|---|---|
| App | React 18 + TypeScript + Vite | Mobile-first; one codebase for web prototype and iOS |
| Native shell | Capacitor (iOS first) | Required for HealthKit and push |
| Backend | Supabase: Postgres + Auth + RLS + Edge Functions + pg_cron | Accounts, activity, leagues, messaging, entitlements |
| Messaging | Channel adapters: push (APNs), email, SMS (Twilio) | Channel decision open — `SMS_ARCHITECTURE.md` §0 |
| AI | Claude API, server-side only (Edge Function) | Haiku-class for replies; larger model for reviews |
| Hosting | Vercel (web/PWA + marketing site) | The app shell; APIs live in Supabase |
| Tests | Vitest | Domain rules are pure and unit-tested |

**Deliberately not added yet** (don't overengineer): state library, router,
chart library, service worker, analytics SDK, payment SDK. Each arrives with
the phase that needs it.

## 2. Code layout

```
src/
  domain/          Pure TS rules — no React, no I/O
    dates.ts         local-date math, Mon–Sun weeks
    mood.ts          8 Stephon tiers, 20k cap
    ranks.ts         competitive ranks by daily average
    trophies.ts      Hall of Chad thresholds
    stats.ts         totals, averages, coverage, bests, comparisons
    reconcile.ts     idempotent daily-total merge
    dialogue/        line pools + selector (no repeats, real values only)
  providers/steps/   StepProvider interface; Simulated, HealthKit (P3), Health Connect (later)
  data/              SaveRepository: Local (guest) and Supabase
  game/              store, clock (time travel), sfx (placeholder chiptune)
  ui/
    stephon/         LCD face renderer, face builds per tier, idle animation engine
    device/          plastic shell, buttons, 7-segment digits, battery, sync label
    screens/         Title, Auth, Device, Stats, Leagues, Hall, Customize, Texts, Settings
supabase/
  migrations/      SQL schema + RLS
  functions/       (Phase 4) msg-inbound, msg-scheduler, msg-sender, msg-status
```

Rule: `domain/` imports nothing outside itself.

## 3. Stephon rendering

- The LCD is a 64×48 logical pixel grid rendered to SVG with "ghost" off-pixels
  for an authentic segment-LCD look (`ui/stephon/lcd.tsx`).
- **Face builds:** one parametric face per tier — jaw width, chin depth,
  cheekbone lines, neck width, brow angle, mouth shape, sunglasses (tier ≥ 6),
  laurel + aura (tier 7). Same skeleton, so every expression reads as the same
  character.
- **Idle engine:** each tier lists allowed idles with weights; every 3–8 s one
  plays as a short keyframe sequence of face *overrides* (eyes left, brow up,
  head offset, smirk…). Tap triggers a reaction sequence + line.
- Final art (ASSET_REQUIREMENTS) can replace the parametric face with sprite
  sheets behind the same `<StephonLCD tier expression frame />` API.

## 4. Dialogue engine

```ts
pickLine({ tier, event, intensity, facts, recent }) → { id, text } | null
```
- Pools keyed by `tier × event × intensity` (`domain/dialogue/pools.ts`).
- `{steps} {toNext} {goal} {nextMood}` placeholders filled only from `facts`;
  lines whose placeholders are missing are filtered out.
- Recent-line memory (last 12 ids) prevents repeats.
- Events: `idle, tap, tierUp, goalHit, record, rest, stale, morning`.
- Same engine runs server-side for pooled messages (shared package later).

## 5. Activity providers

```ts
interface StepProvider {
  source: 'simulated' | 'healthkit' | 'health_connect';
  verified: boolean;
  isAvailable(): Promise<boolean>;
  requestPermission(): Promise<'granted' | 'denied' | 'unavailable'>;
  getDailyTotals(from: LocalDate, to: LocalDate): Promise<DailyStepTotal[]>; // days with data only
  subscribe?(onChange: () => void): () => void;
}
```
Details: `HEALTHKIT_INTEGRATION.md`. Simulated steps are physically separate
from verified data (separate table, never read by leaderboards or messaging).

## 6. Sync & freshness
1. On foreground / observer wake: query `[lastSynced − 7 d, today]` daily totals.
2. Upsert by `(user, date, source)`; provider total replaces stored (idempotent).
3. Record `last_synced_at` + `covered_through` per user.
4. Server marks data **fresh** if `last_synced_at` < 3 h. Messaging never judges
   stale data.

## 7. AI integration (server-side only)

Edge Function builds a **facts block** (JSON) from the database for the
requesting player:
```json
{ "username": "kai", "today": {"date":"2026-12-01","steps":846,"fresh":true,"synced_minutes_ago":12},
  "yesterday": 8421, "week": {"avg": 7310, "prev_avg": 9621},
  "records": {"best_day": 22523}, "rank": "Certified Walker", "rest_day": false,
  "league": [{"user":"dave","week_total":61200}], "intensity": "standard" }
```
Claude gets the system prompt (`STEPHON_PERSONALITY.md` §8, cached), facts and
the last 10 turns. Replies are validated (length, numbers ⊆ facts, blocked
topics) before delivery; failures fall back to pool lines.

## 8. Security summary
- RLS on every table; default deny. Verified steps, entitlements, messaging
  state written only by `security definer` functions or Edge Functions with the
  service role.
- Secrets (Claude key, Twilio token, APNs key, email key) only in Edge Function
  secrets — never in the client bundle.
- Webhooks signature-validated. Details: `PRIVACY_AND_SECURITY.md`.

## 9. Environments
| Env | Steps | Backend | Messaging |
|---|---|---|---|
| Local / web prototype | Simulated | Local save or Supabase dev | In-app only |
| TestFlight | HealthKit | Supabase staging | Test channel, allow-listed numbers/emails |
| Production | HealthKit | Supabase prod | Approved channels only |
