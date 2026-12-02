# STEPHON — Privacy & Security

## 1. Data we hold

| Data | Why | Where | Retention |
|---|---|---|---|
| Account (email, username) | Login, leagues | Supabase Auth / `profiles` | Until deletion |
| Daily step totals | Core features | `activity_days` | Until deletion |
| Phone number (if SMS chosen) | Messaging | `message_channels`, encrypted | Until removed/opt-out + 30 days |
| Push token / email (if chosen) | Messaging | `message_channels` | Until removed |
| Consent records | Legal proof | `message_consents` | 5 years after opt-out **[legal to confirm]** |
| Messages (in/out) | Conversation context, abuse review | `messages` | 90 days rolling (D-17) |
| Preferences | Intensity, quiet hours, rest | `messaging_prefs` | Until deletion |
| Purchases / entitlements | Pro features | `entitlements` | Per tax law |

| Contacts the player picks (only if they use "Find friends") | Match friends | Processed in memory, **not stored**; only resulting friend links are kept | — |
| Discoverability setting + verified phone/email | Let friends find you | `profiles` | Until changed |

**Never collected:** location, routes, GPS, contacts, heart rate, weight, any
HealthKit type other than step count, advertising IDs.

## 2. Principles
- **Minimum necessary.** Only daily totals leave the phone.
- **Opt-in everything social or outbound.** Global leaderboards off by default;
  messaging off by default; AI replies off by default.
- **Others see only what you allow.** League-mates see username, Stephon avatar,
  rank and the stat being ranked. Never phone, email, time zone or history.
- **Deletion.** Settings → Delete account removes profile, activity, messages,
  channels within 30 days (consent records kept as legally required).
- **Export.** Settings → Export my data (JSON) **[Phase 7]**.

## 3. Third-party processors
| Processor | Data sent | Purpose |
|---|---|---|
| Supabase | All app data | Hosting/database |
| Anthropic (Claude API) | Username, facts block (step numbers, rank, league usernames + allowed stats), recent messages | Generate Stephon's replies (opt-in) |
| Twilio (if SMS) | Phone number, message text | SMS delivery |
| Apple (APNs) | Push token, notification text | Push delivery |
| Email provider (if email) | Email, message text | Email delivery |
| Vercel | Web requests | Hosting |

Each needs a DPA, a privacy-policy listing, and (for HealthKit-derived numbers)
confirmation that the use fits App Review 5.1.3 (`HEALTHKIT_INTEGRATION.md` §5).

## 4. Security controls
- **RLS on every table**, default deny; ownership checks via `auth.uid()`.
- Server-only writes for verified activity, entitlements, messaging state,
  trophies (security definer RPCs / service-role Edge Functions).
- **No secrets in the client.** Claude, Twilio, APNs, email keys live in Edge
  Function secrets. The client only has the Supabase anon key.
- **Webhook validation:** Twilio `X-Twilio-Signature`; email/push provider
  signatures; reject unsigned.
- **Rate limiting:** inbound messages per number/hour, league joins (5 failed
  codes/hour), auth (Supabase built-ins), sync RPC calls.
- **Idempotency:** provider message IDs and dedupe keys unique-indexed.
- **Cost guards:** global daily budget table checked before every paid send or
  AI call; kill switch.
- **Phone numbers encrypted** at rest (Supabase Vault/pgsodium); redacted from
  logs.
- **Prompt-injection posture:** user text is untrusted input; facts come only
  from the DB; model output validated before sending.
- **App Attest** on verified sync before public global boards.
- Production security review in Phase 7 (pen test of RLS + functions).

## 5. Messaging compliance (US)
- Express consent with clear disclosure before any automated message; unchecked
  box; consent not a purchase condition.
- STOP/HELP honoured instantly on SMS; unsubscribe link on email; push can be
  disabled in iOS and in-app.
- Quiet hours default 21:00–08:00 local.
- A2P 10DLC registration before production SMS.
- **Legal review required** before launch (TCPA/CTIA, CAN-SPAM, state laws,
  App Store 5.1.3, privacy policy).

## 6. Content safety
- Personality guardrails (`STEPHON_PERSONALITY.md` §2, §6) enforced in prompts
  and by output filters (blocked-topic list: body/weight/appearance/health/
  identity insults, unsafe exercise advice).
- Crisis language → kind response + 988, roasting paused, conversation flagged.
- Age gate at sign-up: 17+ (D-15).
