# STEPPAH — Technical Architecture

## 1. Stack

| Layer | Choice | Why |
|---|---|---|
| UI | React 18 + TypeScript | Approved stack; component model suits screens + sprites |
| Build | Vite | Fast dev loop, simple PWA build |
| Backend | Supabase (Postgres, Auth, RLS, Edge Functions) | Accounts, saves, activity, leagues, leaderboards |
| Native shell | Capacitor (Phase 5) | Wraps the same web app for iOS; required for HealthKit |
| Tests | Vitest | Same toolchain as Vite |
| Rendering | DOM + inline SVG pixel sprites, CSS animations | No game engine needed for a pet sim; crisp at any DPR |

**Deliberately not added yet:** state library (a ~60-line store is enough),
router (tab state is enough), chart library (hand-rolled SVG charts), service
worker (added with Capacitor/PWA hardening). Each can be added when a real need
appears.

## 2. Layers

```
src/
  domain/        Pure TypeScript game rules. No React, no I/O. 100% unit-tested.
    dates.ts       Local-date math (YYYY-MM-DD), week/month/year ranges
    mood.ts        Eight happiness tiers, 20k cap
    hatch.ts       Egg baseline + hatch progress
    coins.ts       Coin crediting from high-water-mark daily totals
    stats.ts       Totals, averages, coverage, bests, partial-period labels
    milestones.ts  Milestone definitions + evaluation
    species.ts     Data-driven species table (supports 50+)
    types.ts       Shared types (DayRecord, GameSave, …)
  providers/
    steps/
      StepProvider.ts            Interface
      SimulatedStepProvider.ts   Dev/browser testing (never verified)
      HealthKitStepProvider.ts   Phase 5 stub — native iOS via Capacitor plugin
      HealthConnectStepProvider.ts  Later-release stub
  data/
    SaveRepository.ts            Interface
    LocalSaveRepository.ts       localStorage, versioned + migrations
    SupabaseSaveRepository.ts    Supabase tables (enabled when env vars set)
    supabaseClient.ts
  game/
    clock.ts       Clock abstraction (real vs simulated day offset)
    store.ts       Game state store + actions (sync, hatch, rename, …)
    sfx.ts         WebAudio chiptune placeholder sounds
  ui/
    screens/       Title, Auth, Hatch, Home, Activity, ComingSoon, Collection
    components/    TabBar, StatCard, BarChart, LineChart, CalendarGrid, …
    sprites/       Pixel-art SVG sprites (PLACEHOLDER art)
supabase/
  migrations/      SQL schema + RLS
```

Rule: **`domain/` never imports from anywhere else.** UI calls the store; the
store calls domain functions, providers and the repository.

## 3. Step-provider interface

```ts
type StepSource = 'simulated' | 'healthkit' | 'health_connect';

interface DailyStepTotal { date: LocalDate; steps: number; }  // 'YYYY-MM-DD'

interface StepProvider {
  readonly source: StepSource;
  readonly verified: boolean;                 // false for simulated
  isAvailable(): Promise<boolean>;
  requestPermission(): Promise<'granted' | 'denied' | 'unavailable'>;
  /** Only days that have data. A missing day is simply absent. */
  getDailyTotals(from: LocalDate, to: LocalDate): Promise<DailyStepTotal[]>;
  /** Optional live updates (pedometer / HealthKit observer query). */
  subscribe?(onChange: () => void): () => void;
}
```

- **Simulated:** stores totals in the save; dev panel adds steps, advances the
  simulated clock and seeds history (including deliberate missing days).
- **HealthKit (Phase 5):** a Capacitor plugin running an
  `HKStatisticsCollectionQuery` for `stepCount`, daily buckets anchored at
  local midnight, `cumulativeSum`, which de-duplicates iPhone + Watch overlap.
  A browser **cannot** access HealthKit; the web build never pretends to.
- **Health Connect (later):** same contract via a Capacitor plugin.

## 4. Day boundaries and time

- A day is a **local calendar date string** (`YYYY-MM-DD`) in the device's time
  zone at sync time, matching how HealthKit buckets days.
- The store reads time only through `Clock`, so simulated mode can time-travel
  (advance a day) for testing day rollover, mood reset and history.
- Time-zone travel: a date keeps whatever total the provider reports for it;
  we never re-bucket history. Documented risk in `DECISIONS.md` R-05.

## 5. Sync, reconciliation and duplicate prevention

1. On app open / resume / provider change event, fetch totals for
   `[lastSyncedDate − 7 days, today]` (re-reading a week back catches late Watch
   syncs and revisions).
2. **Upsert by `(user, date, source)`** — the provider's latest total for a day
   *replaces* the stored total. Totals are idempotent, so re-importing can never
   double-count. Individual samples are never stored.
3. Every change writes an audit row (`step_sync_events`: previous → new).
4. **Coins** use a per-day high-water mark: `credited = Σ max(seenTotal[date])`.
   A downward revision updates displayed steps but never removes coins.
5. Verified totals are written **only through a server-side function**
   (`sync_verified_steps` RPC / Edge Function) that applies plausibility checks
   (≤ 100,000/day, no future dates, rate of change). Clients cannot insert into
   the verified table directly (RLS).

## 6. Simulated vs verified separation

Physically separate tables:

- `simulated_step_days` — client-writable, dev only, never read by any
  leaderboard, league or coin function.
- `verified_step_days` — server-written only; the sole input to leaderboards,
  leagues, coins and competitive achievements.

Production builds ship with the simulated provider disabled unless
`VITE_ENABLE_SIMULATED_STEPS=true`.

## 7. Persistence

`SaveRepository` interface with two implementations:

- `LocalSaveRepository` — versioned JSON in `localStorage`
  (`steppah.save.v1`), with a `migrate()` chain. Used for guest/dev play and
  as an offline cache.
- `SupabaseSaveRepository` — profile, gotchi, simulated days and settings in
  Supabase tables, enabled when `VITE_SUPABASE_URL` and
  `VITE_SUPABASE_ANON_KEY` are present and the player is signed in.

Saves are written on every state change (debounced 400 ms) and on
`visibilitychange → hidden`.

## 8. Leaderboards

Computed in Postgres from `verified_step_days`:

- Weekly/monthly/annual/lifetime/daily-average boards are SQL functions
  (`security definer`) that return only opted-in, non-private players and only
  the aggregate number — never per-day rows.
- At scale (Phase 3+), roll up into `leaderboard_snapshots` every 15 minutes via
  `pg_cron` rather than aggregating on read.

## 9. Security model (summary — details in `DATABASE_SCHEMA.md`)

- RLS on every table. Default deny.
- A player reads/writes only their own rows; league members can read league
  aggregates via functions.
- No location data is collected, so none can leak.
- Invite codes: six digits ⇒ 1,000,000 possibilities, so joins are rate-limited
  (5 failed attempts / hour / user) and codes can be rotated by the owner.

## 10. Rendering and art pipeline

- Sprites are pixel grids rendered as SVG `<rect>`s with `shape-rendering:
  crispEdges`, scaled by integer factors. Final art can replace these with
  sprite-sheet PNGs behind the same `<GotchiSprite species mood frame/>` API.
- Mood → expression layer + idle animation class + environment theme +
  particle set + SFX key, all looked up from one `MOOD_PRESENTATION` table.
- Animations: CSS keyframes (bob, hop, spin, float). Respect
  `prefers-reduced-motion`.

## 11. Native (Phase 5)

- `npx cap add ios`; HealthKit capability + `NSHealthShareUsageDescription`.
- Plugin: evaluate a maintained community HealthKit plugin vs a small custom
  Swift plugin (only ~1 query is needed). See `DECISIONS.md` D-12.
- Background delivery (`enableBackgroundDelivery`) for near-real-time mood.
- Physical-device testing required; HealthKit has no simulator data by default.

## 12. Environments

| Env | Steps | Backend |
|---|---|---|
| Local dev | Simulated | Local save, or Supabase local stack |
| Web preview / PWA | Simulated (demo, labelled) | Local save |
| iOS TestFlight | HealthKit (verified) | Supabase staging |
| Production | HealthKit / Health Connect | Supabase prod |
