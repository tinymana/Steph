# STEPPAH — Database Schema (Supabase / Postgres)

Source of truth: `supabase/migrations/*.sql`. This document explains it.

| Migration | Phase | Contents |
|---|---|---|
| `20261201000100_core.sql` | 1–2 | profiles, species, gotchis, simulated + verified steps, sync audit, wallets, coin ledger, achievements, new-user trigger, `sync_verified_steps()` |
| `20261201000200_social.sql` | 3 | friendships, leagues, members, invite codes, join rate-limiting, `get_leaderboard()` |
| `20261201000300_inventory.sql` | 4 | items, inventory, habitats, placements, `purchase_item()` |

## Entity overview

```
auth.users 1─1 profiles 1─1 wallets 1─* coin_ledger
                  │
                  ├─* gotchis *─1 species (static, self-referencing evolves_from)
                  ├─* simulated_step_days      (dev only, client-writable)
                  ├─* verified_step_days       (server-written only)
                  ├─* step_sync_events         (audit)
                  ├─* user_achievements
                  ├─* friendships (requester/addressee)
                  ├─* league_members *─1 leagues
                  ├─* inventory *─1 items
                  └─* habitats 1─* placements *─1 items
```

## Tables

### `profiles`
One row per account, created by the `handle_new_user` trigger.
`username` (lowercase `a-z0-9_`, 3–20, unique) · `age_band` (`under_13`/`teen`/`adult`) ·
`timezone` · `week_starts_on` · `daily_goal` · `visibility`
(`public`/`friends`/`private`) · `leaderboard_opt_in` (default **false**).
A check constraint makes child accounts unable to be public or join global boards.

### `species`
Static content, readable by everyone. `id`, `name`, `stage`, `rarity`,
`evolves_from`, `sprite_key`, `flavor_text`, `evolution_rules` (JSON rule
parameters interpreted by the client/edge evaluator), `sort_order`,
`is_released`. Scales to 50+ species with no schema change. Seeded with Nubbin +
the six proposed evolutions.

### `gotchis`
`owner_id`, `species_id` (null while still an egg), `name`, `stage`,
`genetics` (JSON hidden traits), `egg_received_at`, `egg_baseline_date`,
`egg_baseline_steps` (hatch rule in `GAME_DESIGN.md` §3.1), `hatched_at`,
`is_active` (one active per owner via partial unique index).

### `simulated_step_days`
`(user_id, local_date) → steps`. Client-writable by owner. **No leaderboard,
league, coin or achievement function reads this table.**

### `verified_step_days`
`(user_id, local_date, source) → steps, max_steps_seen, revision`.
`source` ∈ `healthkit`, `health_connect` (simulated rejected by check).
Readable by owner; **no insert/update policy** — only `sync_verified_steps()`
writes here. `max_steps_seen` is the high-water mark used for coins.

### `verified_daily` (view, `security_invoker`)
One total per user per day = `max` across sources, so a player with two
providers is never double counted. Respects RLS of the caller.

### `step_sync_events`
Append-only audit of every change to a verified day (previous → new).
Supports reconciliation debugging and anti-cheat review.

### `wallets` / `coin_ledger`
`balance`, `lifetime_earned`, `credited_steps`. Ledger rows for every change
(`steps`, `purchase`, `reward`, `adjustment`). Client read-only.

### `user_achievements`
`(user_id, achievement_id, earned_at)`. Owner can insert (non-competitive).
Competitive achievements should move server-side before launch.

### Social (Phase 3)
- `friendships(requester_id, addressee_id, status)`.
- `leagues(id, name, kind friends|family, invite_code char(6) numeric unique,
  owner_id, max_members, code_rotated_at)`.
- `league_members(league_id, user_id, role owner|guardian|member)`.
- `league_join_attempts` — server-only, powers the 5-failures-per-hour limit.

### Shop & habitat (Phase 4)
- `items(id, name, category, price, sprite_key, footprint, seasonal window)`.
- `inventory(user_id, item_id, quantity)` — changes only via `purchase_item()`.
- `habitats(owner_id, habitat_item_id, wallpaper_item_id, flooring_item_id, is_primary)`.
- `placements(habitat_id, item_id, x, y, rotation, layer)` on a 32×32 grid max.

## Functions (RPC)

| Function | Who | Purpose |
|---|---|---|
| `sync_verified_steps(source, days jsonb)` | authenticated | Idempotent upsert of daily totals, plausibility checks (0–100k, date window), audit rows, coin crediting from high-water marks |
| `mood_for_steps(int)` | any | Same eight tiers as `src/domain/mood.ts` |
| `create_league(name, kind)` | authenticated | Server-generated unique six-digit code; creator becomes owner |
| `rotate_invite_code(league)` | owner | New code; old code stops working |
| `join_league(code)` | authenticated | Rate-limited join, capacity check |
| `get_leaderboard(scope, period, league?, anchor?, limit?)` | authenticated | Ranked aggregates + gotchi + current mood; verified data only |
| `purchase_item(item)` | authenticated | Atomic coin deduction + inventory grant |

## Row-level security summary

| Table | Select | Insert | Update | Delete |
|---|---|---|---|---|
| profiles | own | trigger | own | cascade |
| species, items | everyone | — | — | — |
| gotchis | own | own | own | own |
| simulated_step_days | own | own | own | own |
| verified_step_days | own | **RPC only** | **RPC only** | cascade |
| step_sync_events, wallets, coin_ledger, inventory | own | RPC only | RPC only | cascade |
| user_achievements | own | own | — | — |
| friendships | either party | requester (pending) | addressee | either party |
| leagues | members | RPC only | owner | owner |
| league_members | co-members | RPC only | — | self or owner |
| habitats / placements | own | own | own | own |

Other players' data is reachable **only** through `get_leaderboard()`, which
returns username, gotchi species/name, current mood and one aggregate number.
No per-day history, no timezone, no location (none is ever stored).

## Known gaps (tracked in DECISIONS.md)
- `sync_verified_steps` trusts the app binary; add App Attest / Play Integrity
  before competitive launch (R-01).
- Leaderboard "today" mood uses server date; per-user timezone mood is a
  Phase 3 refinement (R-05).
- Leaderboards aggregate on read; add `pg_cron` snapshots before scale.
- Friend-only profile visibility rules for a "view friend's room" feature are
  not yet defined.
