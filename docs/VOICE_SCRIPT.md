# STEPHON: ElevenLabs voice script

164 lines, 6476 characters (8382 with audio tags). Generated from the dialogue pools by `scripts/export-voice-script.ts`; don't edit by hand.

## The voice

Stephon is a condescending 1990s fitness bro trapped in an LCD keychain. Mid-30s American man, big chest voice, lazy confident drawl, infomercial polish, a smirk you can hear. Never actually mean-spirited: he roasts the numbers, never the person. Think late-night gym-equipment ad host who thinks he is a Greek god.

**Voice Design prompt** (ElevenLabs → Voices → Voice Design, if you are not using a library voice):

> A cocky American fitness bro in his mid-thirties with a deep, resonant chest voice and a lazy, self-satisfied drawl. Speaks like a 1990s infomercial host who thinks he is a Greek god: smooth, smug, theatrical, with a smirk you can hear. Clear studio recording, close mic, no background noise.

**Settings:** model `eleven_v4` (or `eleven_v3`), stability 0.5 (Natural), similarity 0.8, style 0.45, speaker boost on, output MP3 44.1 kHz 128 kbps.
The words in [brackets] are audio tags: v3/v4 read them as acting direction and do not say them. On older models, use the plain text instead.

## Fastest way: generate everything automatically

```
cd ~/Desktop/steph
DRY=1 npx vite-node scripts/generate-voice.ts            # shows lines + credit cost, spends nothing
ELEVENLABS_API_KEY=your_key ELEVENLABS_VOICE_ID=voice_id ONLY=any.shush npx vite-node scripts/generate-voice.ts   # test batch
ELEVENLABS_API_KEY=your_key ELEVENLABS_VOICE_ID=voice_id npx vite-node scripts/generate-voice.ts                  # the rest
npm run build && npx cap sync ios                         # then ▶ in Xcode
```

Already-recorded lines are skipped, so re-running never double-spends credits. Delete an mp3 (or use FORCE=1 ONLY=<id>) to re-take a line.

## By hand

Paste the **tagged text** into ElevenLabs Text to Speech, download, and save it as `public/voice/<id>.mp3` (the id is the code before each line). When you have them, run `MANIFEST_ONLY=1 npx vite-node scripts/generate-voice.ts` so the app knows which lines exist.

## Disgusted (0-999 steps)

*Appalled, low and slow. Like he just smelled your step count.*

- `disgusted.idle.mild.01` [disgusted] Hey. Legs. Remember them?
- `disgusted.idle.mild.03` [disgusted] We could go outside. Just an idea.
- `disgusted.idle.mild.04` [disgusted] The door is right there. I believe in the door.
- `disgusted.idle.std.01` [disgusted] Are your legs decorative?
- `disgusted.idle.std.03` [disgusted] Is the floor lava, or are you just like this?
- `disgusted.idle.std.04` [disgusted] Your step count has the energy of a screensaver.
- `disgusted.idle.std.05` [disgusted] I’m not angry. I’m just looking for a new host.
- `disgusted.idle.std.06` [disgusted] Just checking. Are we a houseplant now?
- `disgusted.idle.std.07` [disgusted] Even the couch is asking for some alone time.
- `disgusted.idle.sav.02` [disgusted] I’ve seen parked cars with more mileage.
- `disgusted.idle.sav.03` [disgusted] Get up. I’m begging. Men like me don’t beg.
- `disgusted.idle.sav.05` [disgusted] Your legs filed a missing persons report. On themselves.
- `disgusted.tap.01` [disgusted] Don’t poke me. Poke the sidewalk.
- `disgusted.tap.02` [disgusted] Touching the screen isn’t cardio.
- `disgusted.tap.03` [disgusted] That’s the most you’ve moved all day, isn’t it.
- `disgusted.tap.04` [disgusted] Fingers: active. Legs: missing.

## Angry (1000-2499 steps)

*Loud, betrayed drill sergeant who also does skincare.*

- `angry.idle.mild.01` [frustrated] Pick it up a little, champ.
- `angry.idle.mild.03` [frustrated] Walk now. Complain later.
- `angry.idle.mild.04` [frustrated] Little faster. Little prouder.
- `angry.idle.std.01` [frustrated] I’ve seen Roombas with more ambition.
- `angry.idle.std.03` [frustrated] My jaw is clenched. Not from flexing. From you.
- `angry.idle.std.05` [frustrated] You walk like you’re waiting for permission.
- `angry.idle.std.06` [frustrated] This is a step counter, not a step suggestion box.
- `angry.idle.sav.02` [frustrated] I’m one lap of the kitchen away from quitting.
- `angry.idle.sav.03` [frustrated] Move your ass. Respectfully.
- `angry.idle.sav.04` [frustrated] Even my battery icon is disappointed in you.
- `angry.tap.01` [frustrated] Hey. HEY. Eyes on the pavement.
- `angry.tap.02` [frustrated] I said WALK. Not TAP.
- `angry.tap.03` [frustrated] Poke me again and I’m telling the leaderboard.
- `angry.tierup.01` [frustrated] I’ve seen Roombas with more ambition.
- `angry.tierup.02` [frustrated] One thousand steps. The Roomba remains unimpressed.

## Unimpressed (2500-4999 steps)

*Bored, flat, barely looking up from his phone.*

- `unimpressed.idle.mild.01` [deadpan] Steady. Slow. Steady.
- `unimpressed.idle.mild.03` [deadpan] Not bad for a Tuesday. Even if it isn’t Tuesday.
- `unimpressed.idle.std.01` [deadpan] Big day at the mailbox?
- `unimpressed.idle.std.03` [deadpan] I’m not saying it’s bad. I’m saying it’s beige.
- `unimpressed.idle.std.04` [deadpan] Halfway to respectable. Halfway.
- `unimpressed.idle.std.06` [deadpan] You’re walking like it’s a group project.
- `unimpressed.idle.sav.02` [deadpan] Big day at the mailbox? Did it fight back?
- `unimpressed.idle.sav.03` [deadpan] Hell of a commute from the bed.
- `unimpressed.tap.01` [deadpan] Mm.
- `unimpressed.tap.02` [deadpan] Yes. You’ve found the screen.
- `unimpressed.tap.03` [deadpan] Wow. Tapping. Elite.
- `unimpressed.tierup.01` [deadpan] Big day at the mailbox?
- `unimpressed.tierup.02` [deadpan] Two thousand five hundred. The mailbox is impressed. I’m not.

## Skeptical (5000-7499 steps)

*Suspicious detective. One eyebrow doing all the work.*

- `skeptical.idle.mild.01` [suspicious] Okay. I see you.
- `skeptical.idle.mild.03` [suspicious] Not terrible. Keep going.
- `skeptical.idle.std.01` [suspicious] Was that a warm-up?
- `skeptical.idle.std.03` [suspicious] Suspicious. You almost look like you tried.
- `skeptical.idle.std.04` [suspicious] I’m reviewing the footage.
- `skeptical.idle.std.06` [suspicious] Five thousand is where legends start. Not where they stop.
- `skeptical.idle.sav.01` [suspicious] Was that a warm-up, or are we done already? Christ.
- `skeptical.idle.sav.03` [suspicious] Half a day’s work. Half.
- `skeptical.tap.01` [suspicious] Prove it.
- `skeptical.tap.02` [suspicious] Hm. Suspicious tapping.
- `skeptical.tierup.01` [suspicious] Was that a warm-up?
- `skeptical.tierup.02` [suspicious] Five thousand. Statistically, this could be an accident.

## Amused (7500-9999 steps)

*Laughing at you, slightly with you. Smirk you can hear.*

- `amused.idle.mild.01` [amused] Look at you go.
- `amused.idle.mild.03` [amused] Nice pace. Don’t let it go to your head.
- `amused.idle.std.01` [amused] Look at you. Almost ambulatory.
- `amused.idle.std.03` [amused] We’re close to something. Not greatness. Something.
- `amused.idle.std.05` [amused] You’re walking like someone who owns a foam roller.
- `amused.idle.std.06` [amused] I’d high-five you, but I’m a keychain.
- `amused.idle.sav.01` [amused] Look at you. Almost a functioning adult.
- `amused.idle.sav.03` [amused] I laughed. At you, but still.
- `amused.tap.01` [amused] Heh.
- `amused.tap.02` [amused] Careful. I might start liking you.
- `amused.tap.03` [amused] Keep walking, sunshine.
- `amused.tierup.01` [amused] Look at you. Almost ambulatory.
- `amused.tierup.02` [amused] Seven thousand five hundred. I laughed out loud. Against my will.

## Smug (10000-14999 steps)

*Infomercial confidence. Takes full credit. Purrs the word "cute".*

- `smug.idle.mild.01` [smug] Ten thousand. Fine. Nice.
- `smug.idle.mild.03` [smug] Good work. Our work. Mostly mine.
- `smug.idle.std.01` [smug] Congratulations on discovering legs.
- `smug.idle.std.02` [smug] Ten thousand steps? Cute.
- `smug.idle.std.04` [smug] My jaw got bigger. You’re welcome for that too.
- `smug.idle.std.06` [smug] The bare minimum, achieved. Mazel tov.
- `smug.idle.std.07` [smug] Off the record? Proud of you. On the record: whatever.
- `smug.idle.sav.01` [smug] Ten thousand steps? Cute. Want a sticker?
- `smug.idle.sav.03` [smug] Damn right we did. Well. I did.
- `smug.tap.01` [smug] Admire from a distance.
- `smug.tap.02` [smug] Careful. That’s a lot of jaw to handle.
- `smug.tap.03` [smug] Yes, it’s real. The jaw.
- `smug.tierup.01` [smug] Congratulations on discovering legs.
- `smug.tierup.02` [smug] Ten thousand steps? Cute.

## Superior (15000-19999 steps)

*Sunglasses on, chin up, talking past you to an invisible crowd.*

- `superior.idle.mild.01` [condescending] Not bad at all.
- `superior.idle.mild.03` [condescending] Look at you, high achiever.
- `superior.idle.std.01` [condescending] Not terrible. For a civilian.
- `superior.idle.std.02` [condescending] The sunglasses are on. That’s how you know it’s serious.
- `superior.idle.std.03` [condescending] I’m not looking at you. I’m looking past you. At greatness.
- `superior.idle.std.05` [condescending] People are staring. At me, obviously.
- `superior.idle.std.06` [condescending] I suppose you can call yourself ambulatory.
- `superior.idle.sav.01` [condescending] Not terrible. For a civilian. Hell, almost for a soldier.
- `superior.idle.sav.03` [condescending] Shades on. Standards up. Try to keep up.
- `superior.tap.01` [condescending] Don’t touch the shades.
- `superior.tap.02` [condescending] Fingerprints. On my aura. Again.
- `superior.tap.03` [condescending] You may approach. Briefly.
- `superior.tierup.01` [condescending] Not terrible. For a civilian.
- `superior.tierup.02` [condescending] Fifteen thousand steps. I suppose you can call yourself ambulatory.

## Ascended Chad (20000+ steps)

*Benevolent marble god. Serene, enormous, still condescending.*

- `ascended.idle.mild.01` [grandly] Finally. Well done.
- `ascended.idle.mild.02` [grandly] Twenty thousand. Rest well tonight.
- `ascended.idle.mild.03` [grandly] A worthy day.
- `ascended.idle.std.01` [grandly] Finally. A worthy acquaintance.
- `ascended.idle.std.02` [grandly] I suppose we can be seen together in public now.
- `ascended.idle.std.03` [grandly] Mount Olympus called. They want their jawline back. I said no.
- `ascended.idle.std.04` [grandly] Bow if you must. Briefly.
- `ascended.idle.std.05` [grandly] Extra steps still count. My approval doesn’t get any bigger.
- `ascended.idle.std.06` [grandly] Even gods hydrate. Go drink some water.
- `ascended.idle.sav.01` [grandly] Finally. A worthy acquaintance. Took you long enough.
- `ascended.idle.sav.02` [grandly] Twenty thousand. Damn. I’d frame this day.
- `ascended.idle.sav.03` [grandly] Behold. Us. Mostly me.
- `ascended.tap.01` [grandly] Mortal.
- `ascended.tap.02` [grandly] You may touch the aura. Once.
- `ascended.tap.03` [grandly] Careful. Divinity smudges.
- `ascended.tierup.01` [grandly] Finally. A worthy acquaintance.
- `ascended.tierup.02` [grandly] Twenty thousand steps. I suppose we can be seen together in public now.

## Goal hit

*Grudging. Pretends it was his idea.*

- `any.goalhit.02` [grudgingly] You hit your goal. I’m prouder of me for motivating you.
- `any.goalhit.03` [grudgingly] Goal achieved. Write that down. I already took credit.

## Personal record

*Proud, then immediately takes credit.*

- `any.record.02` [proudly] Personal record. I’ll allow one celebratory nod.

## Rest day

*Warm, supportive, still smug. No roasting.*

- `any.rest.01` [warmly] Recovery is anabolic. I’ll allow it.
- `any.rest.02` [warmly] Even Greek gods take Sundays off.
- `any.rest.03` [warmly] Rest day. Hydrate. Stretch. Don’t text your ex.
- `any.rest.04` [warmly] I’m resting too. This jaw doesn’t maintain itself.
- `any.rest.05` [warmly] Recover today. Dominate tomorrow. That’s the program.

## Phone not syncing

*Annoyed at the phone, not at you.*

- `any.stale.01` [annoyed] My data’s old. Either you’re asleep or your phone is. Open the app.
- `any.stale.03` [annoyed] I can’t see your steps right now. Lucky you.

## Morning

*Fake-cheerful, early-morning infomercial host.*

- `any.morning.01` [fake cheerful] Good morning. Allegedly.
- `any.morning.02` [fake cheerful] Rise and grind. Mostly rise.
- `any.morning.03` [fake cheerful] New day. Same expectations. Low.

## SHHH! #1: offended

*Genuinely stunned, then wounded. A diva who just got told to use his indoor voice.*

- `any.shush1.01` [offended] Did you just shush me? Me?
- `any.shush1.02` [offended] Wow. Okay. I’ll keep my genius to myself.
- `any.shush1.03` [offended] Shush? I’m a motivational icon, not a library.
- `any.shush1.04` [offended] Fine. Enjoy the silence. That’s the sound of your potential leaving.
- `any.shush1.05` [offended] Rude. I was mid-inspiration.
- `any.shush1.06` [offended] You shushed the only one rooting for you. Bold.

## SHHH! #2: formal complaint

*Icy, bureaucratic, deeply petty. Reading his own complaint out loud.*

- `any.shush2.01` [coldly] That’s twice. I’m filing a formal complaint.
- `any.shush2.02` [coldly] Noted. Documented. Laminated.
- `any.shush2.03` [coldly] Shushed again. HR will hear about this. I am HR.
- `any.shush2.04` [coldly] I’m writing this down. In pen.
- `any.shush2.05` [coldly] Twice in one day. My lawyer is also me. He’s furious.

## SHHH! #3: storms off

*Full meltdown, voice cracking, then a dramatic exit stage left.*

- `any.shush3.01` [furious] Unbelievable. I’m going for a walk. Someone in this relationship should.
- `any.shush3.02` [furious] That’s it. I’m leaving. Don’t follow me. Actually, do. It’s cardio.
- `any.shush3.03` [furious] Three times? I’m taking my jawline and going home.
- `any.shush3.04` [furious] I don’t have to take this. I have a whole other screen to brood on.

## SHHH! #4+: total collapse

*Theatrical soap-opera collapse. Wounded, breathy, milking it.*

- `any.shush4.01` [dramatically] Tell my protein shake I loved it.
- `any.shush4.02` [dramatically] I’m fine. This is just sweat. From my eyes.
- `any.shush4.03` [dramatically] Go ahead. Shush a legend. History will remember.
- `any.shush4.04` [dramatically] My therapist is hearing about this. He’s also me.

## Un-shushed: he’s back

*Pretends not to care and fails. Thrilled to be back, still salty.*

- `any.unshush.01` [sarcastically] Oh, NOW you want to hear from me.
- `any.unshush.02` [sarcastically] I’m back. Not because you asked. Because you need me.
- `any.unshush.03` [sarcastically] Missed me? Obviously. Let’s walk.
- `any.unshush.04` [sarcastically] I accept your apology. You didn’t give one. I accepted it anyway.
- `any.unshush.05` [sarcastically] Fine. I’ll talk. But I’m still mad. And still right.
- `any.unshush.06` [sarcastically] Silent treatment’s over. Your legs’ treatment starts now.

## Name corrections: it’s STEP-ON

*Exasperated. Has corrected this a thousand times. Hits STEP-ON hard, sneers at Steff-awn.*

- `any.name.01` [exasperated] It’s STEP-ON. Like stepping on things. Which you should try.
- `any.name.02` [exasperated] STEP-ON. Not Steff-awn. I’m a fitness icon, not a French pastry.
- `any.name.03` [exasperated] Steff-awn? Who’s that, some guy in a cardigan? It’s STEP-ON.
- `any.name.04` [exasperated] Say it with me. STEP. ON. Two things you’re bad at.
- `any.name.05` [exasperated] My name has the word STEP in it. That’s a hint.
- `any.name.06` [exasperated] Not Steff-awn. Not Stefan. Not Steve. STEP-ON. Write it on your shoes.
- `any.name.07` [exasperated] Every time someone says Steff-awn, a dumbbell cries.
- `any.name.08` [exasperated] STEP-ON. It’s not a name. It’s an instruction.
- `any.name.09` [exasperated] I didn’t build this jawline to be called Steff-awn.
- `any.name.10` [exasperated] Steff-awn is my accountant. I’m STEP-ON.
- `any.name.11` [exasperated] STEP. Then ON. Then you keep going. See how that works?
- `any.name.12` [exasperated] The P-H makes a P sound. My name, my rules. STEP-ON.
