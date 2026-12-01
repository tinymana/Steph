# STEPHON — Game Design

**Studio:** Tiny Mana Studios · **Tagline:** *10,000 steps? Cute.*
**Status:** living document. **[PROPOSED]** marks lead-developer recommendations
awaiting creative-director approval (tracked in `DECISIONS.md`). Everything else
restates the approved brief.

---

## 1. Vision

A fitness tracker with an attitude problem. The player carries Stephon, an
outrageously masculine, judgmental fitness bro, inside a late-1990s LCD device.
He watches your real walking, judges it, takes credit for it, and texts you
about it.

> He is not your virtual pet. You are his disappointing personal project.

**North star:** people download it because it makes them laugh, and keep using it
because it genuinely helps them stay active. The comedy should be good enough
that users share screenshots of his texts.

**Audience:** 13+ (A-22; insult humor, mild profanity only in Savage). Not a
children's virtual pet.

### Pillars
1. **Stephon is the product.** The face on the LCD is the primary attraction.
   Every screen should feel like he is in the room.
2. **Roast the numbers, never the person.** Jokes target walking statistics and
   fictional rivalry — never body weight, appearance, disability or health.
3. **Secretly supportive.** Recovery is respected, nothing is ever lost, no streak
   punishment, no creature death.
4. **Honest data.** Stephon never invents statistics; missing data is never shown
   as zero; he never roasts inactivity based on stale data.

---

## 2. Core loop

```
walk ──► steps sync ──► Stephon's mood tier rises (face, jaw, lines, sounds)
  ▲            │
  │            ├──► stats, records, Hall of Chad trophies (permanent)
  │            ├──► league standings + competitive rank
  │            └──► SMS: milestone texts, roasts, reviews (Pro, opt-in)
  │
open app / read a text, laugh, go for a walk to shut him up
```

---

## 3. Daily mood system (approved)

Mood is a **daily** state from today's steps. Resets at local midnight. Mood
benefits cap at **20,000**; extra steps still count everywhere else.

| Steps today | Mood | Face (see ASSET_REQUIREMENTS) | Example line |
|---|---|---|---|
| 0–999 | **Disgusted** | Narrow jaw, brows knotted, lip curled | "Are your legs decorative?" |
| 1,000–2,499 | **Angry** | Brows slammed down, teeth gritted | "I've seen Roombas with more ambition." |
| 2,500–4,999 | **Unimpressed** | Flat stare, flat mouth | "Big day at the mailbox?" |
| 5,000–7,499 | **Skeptical** | One brow raised, side-eye | "Was that a warm-up?" |
| 7,500–9,999 | **Amused** | Half smirk, wider jaw | "Look at you. Almost ambulatory." |
| 10,000–14,999 | **Smug** | Big smirk, square jaw, thick neck | "Congratulations on discovering legs." |
| 15,000–19,999 | **Superior** | **Sunglasses on**, huge jaw, cheekbones | "Not terrible. For a civilian." |
| 20,000+ | **Ascended Chad** | Greek-god form, laurel, **animated LCD aura** — and **everything squared** (A-17) | "Finally. A worthy acquaintance." |

**Physical progression:** jawline width, cheekbone definition and neck width
increase with each tier (8 face builds, one per tier — same character).

Each tier has: unique face, idle animation set, dialogue pool, sound cue and a
**milestone animation** played once when the tier is first reached that day.

**Even at 20,000 he barely acknowledges you.** Higher tiers change *how* he
condescends, not whether.

### 3.1 Idle behaviour
He must feel alive when untouched. Every 3–8 s (randomised) he performs an idle
from his tier's set: roll eyes, raise eyebrow, shake head, flex jaw, put on
sunglasses, look away in disgust, smirk, laugh at you, admire his reflection.
Tapping his face triggers a reaction animation + a tap line.

### 3.1a Art pack scenes (A-18)
The default look is the supplied LCD art (`art/lcd`, packed by `tools/pack_sprites.py`; catalog in
`src/ui/stephon/scenes.ts`). Mood portrait per tier; per-tier idles (watch checks, knocking on the glass,
protest signs, mirror, shades, throne…); tap reactions; tier-up transformations; night scenes 22:00–05:00 and
morning scenes from the local clock; seasonal/holiday scenes from the local calendar (no location, no weather
API); rare "daydreams" (hobbies, his world, his fame). Inactivity gags (playing dead, waiting asleep) never play
on rest days or with stale data. Podium/award scenes are reserved for real achievements. Cosmetic only: nothing
changes steps, moods or unlocks. The art's own 20K portrait is not squared; the Classic face's Giga is (A-17).

### 3.4 Talking & SHHH! (A-19)
- He talks: recorded lines play when present (`public/voice`, ElevenLabs, `docs/VOICE_SCRIPT.md`); his head
  bobs/mouth flaps and a 3-bar talk meter shows while he speaks (text-only lines animate for reading time).
- **C · SHHH!** stops him mid-sentence. He fires back one offended line (he always gets the last word), then
  sulks: no voice, no roasts, just the odd text-only "…" for 15 min. Shushing again the same day escalates:
  2nd = formal complaint ("FILED", 30 min), 3rd = tantrum and he walks off the screen (60 min, empty LCD),
  4th+ = soap-opera collapse (60 min). HUD shows `SHHH 14M`; mood label shows OFFENDED / COMPLAINT FILED /
  STORMED OFF / DEVASTATED.
- **A · TALK** ends it early ("Oh, NOW you want to hear from me"), knocking on the glass; when time runs out he
  comes back on his own. Poking while he sulks gets a side-eye and "I'm not talking to you."
- Never a penalty: steps, moods, trophies and streaks are untouched. Global sound off stays in Settings.

### 3.5 Voice pack 2 & stats with opinions (A-23)
- **Pokes:** ~40% get a grunt/laugh ("Pfft.", "Bruh.") instead of a full line.
- **Scene voices:** when an art scene starts he sometimes narrates it (≤45%, never within 9 s of another
  line, never while shushed; only rest/sleep scenes on rest days or stale data).
- **Every 1,000 steps** (1–20K, 25K, 30K) gets its own line; tier-ups, goal hits and records take priority.
- **Moments:** goal streaks of 3/7/30 days (instead of the goal line), beating last week's total (once a
  week), comebacks (5K after two days under 2.5K, once a day), and one greeting per app open:
  holiday (Christmas Eve/Day, New Year's Day, Halloween, Valentine's) → Monday/Friday/Sunday → morning /
  lunch / evening, each once a day.
- **Notification sounds:** recorded clips (notify.*.wav) are copied to Library/Sounds and used for nags.
- **Stats:** weekly **report card** (last full week; the current week on Sundays) graded on average per
  recorded day vs goal (A ≥ 100%, B ≥ 80%, C ≥ 60%, D ≥ 40%, F), a voiced verdict, and a shareable
  1080×1350 image. **Roast cards** from the last 8 weeks: best/worst weekday, 4-week trend, goal-hit rate,
  weekend vs weekday, biggest day. Missing days never count as zero.

### 3.2 Rest, vacation and pauses
Designated rest days / vacation / pause switch his pool to recovery lines
("Even Greek gods take Sundays off."). Inactivity roasts are suppressed. Rest
never breaks anything permanent.

---

## 4. Main device screen (STEPHON tab)

- Animated LCD face (tap for reactions)
- Today's steps (segmented digits)
- Current mood + current remark (speech bubble on the LCD)
- Progress toward the next tier
- Daily personal goal
- Last successful sync ("SYNC 2m AGO"; stale data badge after 3 h)
- Battery indicator (decorative, tracks % of daily cap)
- Device customization (shell selector shortcut)
- Physical buttons: **A** = next remark, **B** = tap/poke, **C** = rest-day toggle **[PROPOSED]**

---

## 5. Dialogue

Pools per mood + per event (tap, tier-up, idle, rest, stale data, goal hit,
personal record). Selection avoids recent repeats. Templates may only use real
values (`{steps}`, `{toNext}`, `{goal}`); a line needing a missing value is
skipped. Roast intensity: **Mild / Standard / Savage** (profanity only at Savage).
Full rules: `STEPHON_PERSONALITY.md`.

---

## 6. Real SMS (flagship, Pro)

Stephon has a real phone number; players save him as a contact. Proactive texts
(low activity, inactivity, missed goals, milestones, records, weekly/monthly/
annual, leaderboard changes, scheduled check-ins) and two-way replies powered by
the Claude API with authorised context. Consent, STOP/HELP, quiet hours, rest/
vacation/pause, frequency, intensity, per-user and global caps. Full design:
`SMS_ARCHITECTURE.md`.

---

## 7. Stats dashboard (STATS tab)

### 7.1 Definitions (used everywhere)
- **Recorded day:** provider reported a total (may be 0). **Missing day:** past
  date with no data — hatched, never 0. **Today:** in progress; no record yet = 0.
- **Calendar week:** Monday–Sunday **[PROPOSED, D-08]**. Month and year are
  calendar months/years in the player's local zone.
- **Total:** sum of recorded days, today included.
- **Daily average:** sum of recorded *completed* days ÷ count of recorded
  completed days. Today excluded; missing excluded; recorded zeros included.
- **Comparison / improvement:** `(this avg − previous avg) ÷ previous avg`, using
  the same average definition; for an in-progress period, compare against the
  same number of elapsed days of the previous period **[PROPOSED]**.
- **Lifetime daily average:** lifetime total of completed recorded days ÷ count.

### 7.2 Contents
- **Daily:** today, yesterday, goal, mood, history.
- **Weekly:** total, average, best day, previous-week comparison, % improvement, daily chart.
- **Monthly:** total, average, best day, best week, previous-month comparison, calendar.
- **Annual:** total, average, best month/week/day, year-over-year, heatmap.
- **Lifetime:** total, daily average, best day/week/month/year, count of 10K/15K/20K days, achievements.
- Navigation across weeks, months, years.

---

## 8. Performance reviews & Stephon Wrapped (Phase 6)

**Weekly roast email (A-15):** every Monday morning, your week in numbers (total,
daily average, best day, vs last week, rank, where you finished among friends)
and Stephon's verdict. He roasts you either way: a bad week gets "Did you retire?",
a great week gets "You're improving. It's almost becoming inconvenient to insult
you." Real numbers only; unsubscribe link in every email.


Weekly / monthly / annual reviews: real numbers + an assessment line from a
pool (or Claude, Pro). Personal-record celebrations. Shareable graphics (no
phone numbers or locations). Optional SMS delivery. **Stephon Wrapped** each
December: the year in stats and sarcasm.

---

## 9. Competitive multiplayer (LEAGUES tab, Phase 5)

Global boards (opt-in), private friend leagues via six-digit codes; weekly,
monthly, annual, lifetime, daily-average, personal-improvement and consistency
rankings. Rows show username, Stephon avatar (tier face), rank and authorised
stats. Optional leaderboard-change texts.

### Competitive ranks (approved, by daily average)
| Daily average | Rank |
|---|---|
| < 2,500 | Couch Commander |
| 2,500–4,999 | Casual Civilian |
| 5,000–7,499 | Sidewalk Apprentice |
| 7,500–9,999 | Certified Walker |
| 10,000–14,999 | Alpha Walker |
| 15,000–19,999 | Sigma Walker |
| 20,000+ | Supreme Chad |

**[PROPOSED]** Rank uses the last 28 completed days' daily average (D-10).

---

### 9.1 Contacts & challenges **[REQUESTED 2026-11-30 — design proposed, see D-21, D-22]**

**Finding friends from your phone's contacts**
- **Invite link (default, no permissions):** "Challenge a friend" opens the iOS
  share sheet with a link + six-digit code. Friend installs, taps the link, and is
  in your league/challenge. Nothing is uploaded.
- **Find friends in contacts (opt-in):** uses Apple's contact picker, so the player
  chooses which contacts to share (iOS limited access). Contacts' **email addresses** (A-15) are
  normalized and checked against STEPHON users who chose to be **discoverable**;
  matches show as "Dave is on STEPHON — challenge him?". The address book is never
  stored; unmatched entries are discarded immediately.
- STEPHON never texts or emails a contact by itself. Invites are always sent by the
  player from their own share sheet.

**Challenges**
| Type | Example | Length |
|---|---|---|
| Duel (1v1) | "Most steps today" / "this weekend" / "this week" | day, weekend, week |
| Race | "First to 50,000 steps" | until someone wins (max 14 days) |
| League challenge | Whole league, weekly winner | week |
| Co-op (Phase 6) | "Together: 200,000 steps this week" | week |

- Verified steps only (no simulated, flagged days excluded).
- Live standings on a challenge card; Stephon trash-talks via push:
  "Dave is 2,140 steps ahead. Dave." / "You're winning. Don't get comfortable."
- Winner gets a Hall of Chad trophy (Duel Champion, Race Winner, League Champion).
- Rest days don't forfeit a duel; they just don't add steps.

### 9.2 Nag mode **[REQUESTED 2026-11-30 — proposed, see D-23]**

When you're behind, Stephon keeps reminding you. Opt-in levels:

| Level | Behaviour |
|---|---|
| Off | No activity nudges (milestones only) |
| Normal (default) | Up to 2 nudges/day when behind pace |
| Relentless | When behind pace, a nudge about every 2 waking hours (max 6/day), escalating in tone |

"Behind pace" = today's steps below the share of your goal expected by this hour
(e.g. < 40% of goal at 2 pm). Every nudge has a one-tap **"Shut up, Stephon"**
snooze (silences him until tomorrow). Nags never fire in quiet hours, on rest/
vacation days, on stale data, or after he's been told you're sick or injured.
The in-app device also shows his nag lines whenever you open it while behind.

## 10. Hall of Chad (Phase 6)

Permanent trophies; never lost.

| Trophy | Requirement |
|---|---|
| Baby Steps | 1,000 lifetime |
| Neighborhood Menace | 10,000 lifetime |
| Sidewalk Specialist | 100,000 lifetime |
| Million Step Chad | 1,000,000 lifetime |
| Certified Menace | 5,000,000 lifetime |
| Walking Machine | 10,000,000 lifetime |
| Immortal Chad | 25,000,000 lifetime |

Plus records, consistency, competitive wins, improvement, league championships,
annual accomplishments and **healthy recovery habits** (e.g. "Recovery Is
Anabolic": took a rest day after a 20K day).

---

## 11. Customization (CUSTOMIZE tab)

**Shells:** Original Yellow, Atomic Purple, Transparent Green, Matte Black,
Chrome, Neon Orange, Retro Sports Edition, Gold Championship Edition.
**Cosmetics:** aviators, wraparound sport shades, mullet, mustache, beard, gold
chain, sweatband, tracksuit, retro workout accessories.
Unlocked by achievements and optional purchase; **never** a competitive
advantage. (The brief's "Oakley-inspired" shades are named generically to
avoid trademark issues — D-19.)

---

## 12. Navigation (approved)

`STEPHON · STATS · LEAGUES · HALL OF CHAD · CUSTOMIZE · TEXTS · SETTINGS`

Seven bottom tabs on phones (icon + short label). **[PROPOSED]** If testing
shows seven is cramped, SETTINGS moves to a gear on the device screen (D-11).

---

## 13. Safety rules (non-negotiable)
- No body, weight, appearance, disability, illness or medical jokes.
- No encouragement of unsafe exercise; never suggest walking through pain,
  illness, injury, heat or at night alone; the 20K cap exists partly for this.
- No inactivity roasts on stale/unavailable data, during rest/vacation/pause,
  or in quiet hours.
- If a player mentions injury, illness, pain or crisis, Stephon drops the bit
  and responds kindly (`STEPHON_PERSONALITY.md` §6).
