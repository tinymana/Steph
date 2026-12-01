# STEPHON — Messaging Architecture (push, in-app chat, email, SMS)

> **Channel decision approved 2026-11-30 (A-12):** launch with **push
> notifications + in-app chat with Stephon**, and **email** for weekly/monthly/
> annual reviews and Stephon Wrapped. Real SMS (the brief's original flagship)
> is kept below as a designed, *later* upgrade — not built until approved.

> Status: **design only.** No Twilio, push, email or Claude API account exists. Nothing here may be activated or incur cost without
> creative-director approval (brief §16).

## 0. Channels

The design is **channel-agnostic**: one *Stephon
message* pipeline (trigger → eligibility gate → line selection or Claude →
validation → dedupe/caps → deliver) with pluggable delivery adapters:

| Adapter | Delivery | Two-way | Notes |
|---|---|---|---|
| `push` | APNs via Capacitor Push Notifications | In-app chat only | Free; needs iOS app (Phase 3) |
| `email` | Transactional email API (e.g. Resend) | Reply-to parsing possible, not planned | Best for reviews / Wrapped |
| `sms` | Twilio Messaging Service | Native, in Messages | Flagship joke; registration + per-message cost |
| `in_app` | Message inbox in the TEXTS tab | Yes | Always on; history of everything sent |

Everything below (consent, quiet hours, freshness gate, caps, safety, "never
invent statistics") applies to every channel. SMS-only details are kept for the
later upgrade.

| Launch channel | Used for |
|---|---|
| **Push** | Milestones (10K/15K/20K), personal records, low-activity nudges, morning check-in, leaderboard changes |
| **In-app chat** (TEXTS tab) | Two-way conversation with Stephon (Claude, Pro); history of every push |
| **Email** | Weekly / monthly / annual performance reviews, Stephon Wrapped, account mail |

Push consent = iOS notification permission **plus** our in-app opt-in per
category. Email consent = explicit opt-in + unsubscribe link in every email.

## 1. Components (SMS adapter shown)

```
 Player's phone ◄──── SMS ────► Twilio number (Messaging Service, A2P 10DLC)
                                     │  inbound webhook (signed)
                                     ▼
                     Supabase Edge Function: sms-inbound
                     ├─ validate X-Twilio-Signature
                     ├─ idempotency on MessageSid
                     ├─ look up player by verified E.164 number
                     ├─ keywords: STOP/START/HELP/PAUSE/RESUME/REST
                     ├─ rate limits + global budget check
                     ├─ build facts block from verified_daily (fresh only)
                     ├─ Claude API (server-side key) → reply
                     ├─ number check vs facts, safety check
                     └─ send via Twilio REST, log both messages
                                     ▲
 pg_cron (every 15 min) ──► Edge Function: sms-scheduler
                     ├─ find candidates (events + schedules)
                     ├─ eligibility gate (§5)
                     ├─ pool line (most) or Claude (Pro, some)
                     └─ enqueue → sms-sender (dedupe key, caps)
 Twilio status callback ──► sms-status (delivery, failures, carrier opt-outs)
```

All secrets (Twilio auth token, Claude API key) live in Supabase Edge Function
secrets. The client never sees them.

## 2. Sender type — decision D-03

| Option | Pros | Cons |
|---|---|---|
| **A2P 10DLC local number** (recommended) | Feels like a real person's number (core joke); cheapest per message; two-way | Brand + campaign registration and vetting; throughput tied to brand trust score; one number shared by all players |
| Toll-free number | Simpler verification, no 10DLC brand | 8XX number feels corporate — breaks the "save him as a contact" fantasy |
| Short code | Highest throughput | Expensive, slow to provision, not a "person" |

Proposal: one 10DLC number for beta; add numbers to the Messaging Service
sender pool as volume grows (sticky sender keeps each player on the same number).

## 3. Player phone verification and consent

1. TEXTS tab → player enters number → we show the consent disclosure:
   *"Stephon will text you about your activity (roasts, milestones, reviews).
   Up to N msgs/week. Msg & data rates may apply. Reply STOP to opt out, HELP for
   help. Consent isn't a condition of purchase."*
2. Player ticks an **unchecked** consent box → we record `sms_consents`
   (timestamp, disclosure version, IP/device, method).
3. One-time code sent to the number (Twilio Verify or our own code) → verified.
4. First message: welcome + "Save me as Stephon." + STOP/HELP reminder.

Numbers are stored E.164, encrypted at rest (pgsodium/Vault), never shown to
other players, never in leaderboards, shares or logs.

## 4. Keywords (always handled before any AI)

| Keyword(s) | Action |
|---|---|
| STOP, STOPALL, UNSUBSCRIBE, CANCEL, END, QUIT, REVOKE, OPTOUT | Opt out immediately, one confirmation, no further messages (Twilio Advanced Opt-Out also enforces) |
| START, UNSTOP | Re-subscribe (if consent record exists) |
| HELP, INFO | Help text: what this is, frequency, STOP, support contact |
| PAUSE | Pause proactive texts 7 days |
| RESUME | End pause |
| REST | Mark today a rest day |

## 5. Proactive message eligibility gate

A message is sent only if **all** are true:

- Consent active, number verified, not opted out, not paused, Pro entitlement (D-02)
- Not in the player's quiet hours (local time; default 21:00–08:00)
- Not a rest day / vacation (inactivity-type messages only)
- **Activity data fresh:** last sync < 3 h ago *and* covers the window being
  judged. Stale → no inactivity message, ever.
- Under per-user caps (default 1 proactive/day, 5/week; replies separate, 30/day)
- Under global daily spend cap (`ops_budget`) — if exceeded, only replies to
  keywords go out
- Dedupe key unused (`user:event:date`, e.g. `u1:milestone_10k:2026-12-01`)
- Not within 30 min of the previous outbound

## 6. Triggers

| Trigger | When | Source |
|---|---|---|
| Morning check-in | Opt-in time | schedule |
| Low activity | ≥ 2 pm local, < 25% of goal, data fresh | scheduler |
| Prolonged inactivity | No step increase in 4 waking hours, data fresh | scheduler |
| Missed goal | Next morning, yesterday < goal, not rest day | scheduler |
| Milestone 10K / 15K / 20K | On sync crossing | sync RPC event |
| Personal record | On sync | sync RPC event |
| Weekly / monthly / annual review | Monday / 1st / Jan 1 at 10:00 | scheduler |
| Leaderboard change | After snapshot, if player opted in | leaderboard job |

## 7. Two-way conversation flow

1. Inbound → keyword? handle and stop.
2. Classify (cheap rules first): data question, banter, rest declaration,
   safety-sensitive.
3. Safety-sensitive → fixed kind reply (`STEPHON_PERSONALITY.md` §6), pause offer.
4. Data question → facts block (only authorised data: the player's own stats,
   league-mates' public stats) → Claude.
5. Validate reply: ≤ 160 GSM-7 chars (re-ask once / truncate), numbers ⊆ facts,
   blocked-topic filter. Fail → pool line.
6. Send; store both turns (`sms_messages`) for 90 days (D-17).

## 8. Cost controls
- Pools for common events (target ≥ 70% of outbound without Claude).
- Claude Haiku-class model for replies; larger model only for monthly/annual
  reviews and Wrapped (`OPERATING_COSTS.md`).
- Prompt caching for the static system prompt.
- GSM-7 only (strip emoji/smart quotes) to keep one segment.
- Per-user monthly allowance (e.g. 60 outbound segments); beyond it Stephon
  replies "I'm rationing my genius until the 1st."
- Global daily budget with kill switch; alerts at 50/80/100%.

## 9. Abuse & security
- Validate `X-Twilio-Signature` on every webhook; reject otherwise.
- Ignore inbound from unknown numbers except STOP/HELP (reply HELP text once/day).
- Rate-limit inbound per number (e.g. 20/hour) to stop AI-cost abuse.
- Prompt-injection hardening: player text is data inside the prompt; facts come
  only from the DB, never from the message.
- Log redaction: no phone numbers in application logs.

## 10. Compliance checklist (before production messaging)
- [ ] A2P 10DLC brand + campaign registration approved (use case: account
      notifications / mixed; sample messages; opt-in description)
- [ ] Privacy policy + SMS terms URLs live and referenced in registration
- [ ] Consent capture + records, STOP/HELP verified on all carriers
- [ ] Quiet hours default on; frequency disclosed
- [ ] Legal review of TCPA/CTIA requirements and state "mini-TCPA" laws
- [ ] Content review of pools for carrier content rules (profanity is a carrier
      filtering risk — D-04)
