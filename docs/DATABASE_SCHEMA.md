# STEPHON — Database Schema (Supabase / Postgres)

Source of truth: `supabase/migrations/*.sql`. Verified on local Postgres 16 with
Supabase-style default privileges (RLS, RPCs, eligibility gate, budget).

| Migration | Contents |
|---|---|
| `…0100_core.sql` | profiles, simulated + verified activity, sync state, revisions, rest periods, trophies, cosmetics, entitlements, `sync_verified_steps()`, tier/rank functions |
| `…0200_social.sql` | friendships, private leagues, six-digit codes, rate-limited joins, `get_leaderboard()` |
| `…0300_messaging.sql` | messaging prefs, channels, consents, messages, schedules, performance reviews, ops budget, `can_message()`, `reserve_budget()` |

## Entities

```
auth.users 1─1 profiles ─┬─ messaging_prefs (1)
                         ├─* simulated_activity_days   (client-writable, dev only)
                         ├─* activity_days             (server-written, verified)
                         ├─* activity_sync_state / activity_revisions
                         ├─* rest_periods
                         ├─* user_trophies *─1 trophies
                         ├─* user_cosmetics *─1 cosmetics
                         ├─* entitlements
                         ├─* message_channels / message_consents / messages / scheduled_messages
                         ├─* performance_reviews
                         ├─* friendships
                         └─* league_members *─1 leagues
ops_budget (global, per day)
```

## Key tables

| Table | Notes |
|---|---|
| `profiles` | username, 17+ confirmation, timezone, daily goal (default 10,000), roast intensity, visibility (`public/leagues/private`), global-board opt-in (default off), shell + equipped cosmetics |
| `activity_days` | `(user, date, source) → steps`, `flagged` (> 60k excluded from boards), revision. No client write policy |
| `daily_steps` (view) | one total per user/day (max across sources, unflagged). **Not granted to clients** — owner view used by definer functions |
| `my_daily_steps` (view) | `security_invoker` — a player's own combined history |
| `activity_sync_state` | `last_synced_at`, `covered_through` — powers the freshness rule |
| `rest_periods` | rest / vacation / pause date ranges (≤ 60 days) |
| `trophies` / `user_trophies` | Hall of Chad; permanent (no delete policy); lifetime trophies awarded inside the sync RPC |
| `cosmetics` / `user_cosmetics` | 8 shells + face/outfit items; unlock `default/trophy/purchase/pro`; no stats effect |
| `entitlements` | Pro status from App Store server notifications (Phase 7) |
| `messaging_prefs` | per-channel toggles (push/email/sms), AI chat toggle, frequency, quiet hours, pause, categories |
| `message_channels` | APNs token / email / (later) phone; unique per channel+address |
| `message_consents` | disclosure version, method, granted/revoked timestamps |
| `messages` | every inbound/outbound message, all channels; `dedupe_key` + `provider_id` unique; cost in micro-dollars. Players may insert only their own inbound in-app chat |
| `scheduled_messages` | server queue with unique dedupe keys |
| `performance_reviews` | exact stats JSON + assessment; the stats are the only numbers an assessment may use |
| `ops_budget` | daily AI + messaging spend, cap, kill switch |
| `leagues` / `league_members` / `league_join_attempts` | six-digit numeric codes, 5 failed joins/hour |

## Functions

| Function | Caller | Purpose |
|---|---|---|
| `sync_verified_steps(source, days)` | app (authenticated) | Idempotent upsert, plausibility (0–100k; > 60k flagged), audit, sync state, lifetime trophies |
| `mood_for_steps(int)` / `rank_for_average(int)` | any | Mirror `src/domain` tiers and ranks |
| `is_resting(user, date)` | server | Rest/vacation/pause check |
| `has_pro(user)` | server | Entitlement check |
| `create_league`, `rotate_invite_code`, `join_league` | authenticated | Leagues |
| `get_leaderboard(scope, period, league?, anchor?, limit?)` | authenticated | week/month/year/lifetime/daily_avg/improvement/consistency; returns username, today's avatar mood, walker rank, value |
| `can_message(user, channel, kind, judges_activity)` | service role | The one eligibility gate: channel on, consent, not paused, quiet hours, rest, **fresh data**, daily cap |
| `reserve_budget(kind, micros)` | service role | Atomic spend reservation against the daily cap |

## RLS summary

| Table | Client read | Client write |
|---|---|---|
| profiles, messaging_prefs | own | update own |
| simulated_activity_days, rest_periods | own | own |
| activity_days, sync state, revisions, trophies earned, cosmetics owned, entitlements, channels, consents, reviews | own | **none** (server) |
| messages | own | insert own inbound in-app chat only |
| trophies, cosmetics catalog | all | none |
| scheduled_messages, ops_budget, league_join_attempts | none | none |
| leagues / league_members | co-members | via RPC / leave |

Other players' data is reachable only through `get_leaderboard()`: username,
avatar mood, walker rank, one number. Never email, phone, timezone or history.
