# STEPHON: ElevenLabs voice script

503 lines, 21128 characters (26628 with audio tags). Generated from the dialogue pools by `scripts/export-voice-script.ts`; don't edit by hand.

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

## Pack 2 · More Disgusted roasts

*Appalled, low and slow. Like he just smelled your step count.*

- `disgusted.idle.x.01` [disgusted] I’ve seen screensavers with more get-up-and-go.
- `disgusted.idle.x.02` [disgusted] Your couch has a dent shaped exactly like your future.
- `disgusted.idle.x.03` [disgusted] Somewhere, a pedometer is crying.
- `disgusted.idle.x.04` [disgusted] I didn’t get abs like these to babysit a beanbag.
- `disgusted.idle.x.05` [disgusted] Walk to the window. Look outside. That’s where steps live.

## Pack 2 · More Angry roasts

*Loud, betrayed drill sergeant who also does skincare.*

- `angry.idle.x.01` [frustrated] I am this close to doing the walking myself. I have no legs.
- `angry.idle.x.02` [frustrated] Every step you skip, I lose a protein shake.
- `angry.idle.x.03` [frustrated] Move like your phone is across the room. Because I hid it there.
- `angry.idle.x.04` [frustrated] Don’t make me use my outside voice. This IS my outside voice.
- `angry.idle.x.05` [frustrated] Up. Out. Go. That’s three words. Do all three.

## Pack 2 · More Unimpressed roasts

*Bored, flat, barely looking up from his phone.*

- `unimpressed.idle.x.01` [deadpan] Mid. That’s the word. Mid.
- `unimpressed.idle.x.02` [deadpan] You’re walking like it’s optional. It’s not.
- `unimpressed.idle.x.03` [deadpan] Riveting. Truly. I’m on the edge of my keychain.
- `unimpressed.idle.x.04` [deadpan] This is the step count of someone who parks close.
- `unimpressed.idle.x.05` [deadpan] Meh. Walk faster. Walk prouder. Walk at all.

## Pack 2 · More Skeptical roasts

*Suspicious detective. One eyebrow doing all the work.*

- `skeptical.idle.x.01` [suspicious] Did you walk, or did you shake your phone? I can tell.
- `skeptical.idle.x.02` [suspicious] Interesting. Keep going. Prove me wrong.
- `skeptical.idle.x.03` [suspicious] You’re trending up. I’m trending suspicious.
- `skeptical.idle.x.04` [suspicious] Something’s different. Did you buy new shoes? Use them.
- `skeptical.idle.x.05` [suspicious] I see potential. Tiny, distant potential.

## Pack 2 · More Amused roasts

*Laughing at you, slightly with you. Smirk you can hear.*

- `amused.idle.x.01` [amused] Okay, that was almost a stride. Almost.
- `amused.idle.x.02` [amused] Look at you, walking with purpose. Or at least direction.
- `amused.idle.x.03` [amused] You’re getting warmer. Literally. Wipe your forehead.
- `amused.idle.x.04` [amused] I chuckled. Don’t tell anyone.
- `amused.idle.x.05` [amused] Keep this up and I’ll have to learn your name.

## Pack 2 · More Smug roasts

*Infomercial confidence. Takes full credit. Purrs the word "cute".*

- `smug.idle.x.01` [smug] Ten thousand looks good on you. Mostly because I’m next to you.
- `smug.idle.x.02` [smug] Look at us. Crushing it. Me, mostly.
- `smug.idle.x.03` [smug] I’d give you a medal, but I’m wearing it.
- `smug.idle.x.04` [smug] This is the part where you thank your coach.
- `smug.idle.x.05` [smug] Goal hit. Ego fed. Mine, specifically.

## Pack 2 · More Superior roasts

*Sunglasses on, chin up, talking past you to an invisible crowd.*

- `superior.idle.x.01` [condescending] Do you hear that? It’s the sound of me being right about you.
- `superior.idle.x.02` [condescending] Elite. Not you. The vibe. But also kind of you.
- `superior.idle.x.03` [condescending] I’m not saying you’re great. I’m implying it. Loudly.
- `superior.idle.x.04` [condescending] Strangers are jealous. Of me. For having you. Briefly.
- `superior.idle.x.05` [condescending] At this rate, you might be worthy of a selfie. With me.

## Pack 2 · More Ascended Chad roasts

*Benevolent marble god. Serene, enormous, still condescending.*

- `ascended.idle.x.01` [grandly] We have reached the clouds. Mind the lightning.
- `ascended.idle.x.02` [grandly] Bards will sing of this step count. Badly.
- `ascended.idle.x.03` [grandly] I am at peace. You may also be at peace. Slightly less.
- `ascended.idle.x.04` [grandly] This is the top. The air is thin. My jaw is thick.
- `ascended.idle.x.05` [grandly] Go drink water, legend. Gods hydrate.

## Pack 2 · Scene: knock

*Knocking on the inside of the screen. Muffled, impatient.*

- `scene.knock.01` [impatient] Hello? Anyone in there?
- `scene.knock.02` [impatient] Knock knock. It’s your legs. They want out.
- `scene.knock.03` [impatient] I can see you. You know I can see you.

## Pack 2 · Scene: protest

*Holding up a protest sign. Rally-chant energy.*

- `scene.protest.01` [chanting] What do we want? Steps! When do we want them? Hours ago!
- `scene.protest.02` [chanting] This is a peaceful protest. For now.
- `scene.protest.03` [chanting] I made signs. That’s how serious this is.

## Pack 2 · Scene: checkWatch

*Pointedly checking his watch. Passive-aggressive.*

- `scene.checkWatch.01` [sighs] Oh, look at the time. Time to walk.
- `scene.checkWatch.02` [sighs] I’ve been waiting since breakfast.
- `scene.checkWatch.03` [sighs] Tick tock. That’s the sound of your goal leaving.

## Pack 2 · Scene: phoneCall

*On the phone with someone, talking about you, not quietly.*

- `scene.phoneCall.01` [gossiping] Yeah, still on the couch. I know. I KNOW.
- `scene.phoneCall.02` [gossiping] Hey Mom. No, they haven’t moved. I’ll call you back.
- `scene.phoneCall.03` [gossiping] Hello, Guinness? I’d like to report a record. For sitting.

## Pack 2 · Scene: coffee

*Sipping coffee, deadpan.*

- `scene.coffee.01` [deadpan] Coffee’s for closers. And walkers.
- `scene.coffee.02` [deadpan] This is my third cup. Watching you is exhausting.
- `scene.coffee.03` [deadpan] Caffeinated and still more active than you.

## Pack 2 · Scene: texting

*Texting someone about you, narrating as he types.*

- `scene.texting.01` [mumbling] Texting my trainer. He says you’re a cautionary tale.
- `scene.texting.02` [mumbling] Updating my group chat. They’re concerned.
- `scene.texting.03` [mumbling] Just ordering you some new shoes. Mentally.

## Pack 2 · Scene: statsSad

*Reading a clipboard of your stats, devastated.*

- `scene.statsSad.01` [disappointed] I read your stats. I need a minute.
- `scene.statsSad.02` [disappointed] These numbers. These numbers are a cry for help.
- `scene.statsSad.03` [disappointed] I’ve seen better graphs in a coma ward. Kidding. Mostly.

## Pack 2 · Scene: thumbsUp

*Sarcastic thumbs up. Dripping.*

- `scene.thumbsUp.01` [sarcastically] Great job. Truly. Inspiring stuff.
- `scene.thumbsUp.02` [sarcastically] Wow. Thumbs up. Look how up this thumb is.
- `scene.thumbsUp.03` [sarcastically] Love that for you. Love the effort.

## Pack 2 · Scene: slowClap

*Slow clap. Mock applause.*

- `scene.slowClap.01` [slow clap] Bravo. Bravo. A standing ovation. Unlike you.
- `scene.slowClap.02` [slow clap] Clap. Clap. Clap. That’s more reps than you did today.

## Pack 2 · Scene: popcorn

*Eating popcorn, watching you like a show.*

- `scene.popcorn.01` [munching] This is my favorite show. It’s called Will They Walk.
- `scene.popcorn.02` [munching] Spoiler alert. They don’t walk.
- `scene.popcorn.03` [munching] Season three. Still on the couch. Riveting.

## Pack 2 · Scene: sleepWaiting

*Fell asleep waiting. Wakes up groggy.*

- `scene.sleepWaiting.01` [yawning] I fell asleep waiting for you to move.
- `scene.sleepWaiting.02` [yawning] Wake me up when we hit five thousand.

## Pack 2 · Scene: playDead

*Playing dead, then peeking. Melodramatic.*

- `scene.playDead.01` [weakly] I’ve died of boredom. Tell my abs I loved them.
- `scene.playDead.02` [weakly] Is it over? Did they walk? No? Back to dead.

## Pack 2 · Scene: mirror

*Admiring himself in a hand mirror. Purring.*

- `scene.mirror.01` [admiringly] Hey, handsome. Oh, not you. Me.
- `scene.mirror.02` [admiringly] Mirror, mirror. Yeah. Thought so.
- `scene.mirror.03` [admiringly] I’d follow me on social media.

## Pack 2 · Scene: shades

*Putting sunglasses on, slow, for effect.*

- `scene.shades.01` [smoothly] Shades on. Excellence on.
- `scene.shades.02` [smoothly] The sun isn’t out. I just look better like this.

## Pack 2 · Scene: towel

*Wiping sweat with a towel. Fake exhausted.*

- `scene.towel.01` [breathless] Phew. Watching you walk is a workout.
- `scene.towel.02` [breathless] I’m sweating for both of us. You’re welcome.

## Pack 2 · Scene: hydrate

*Drinking from a shaker bottle, then lecturing.*

- `scene.hydrate.01` [gulps] Hydrate. You’re basically a houseplant with opinions.
- `scene.hydrate.02` [gulps] Protein shake. Not for you. Earn it.

## Pack 2 · Scene: jawFlex

*Flexing his jaw. Strained, proud.*

- `scene.jawFlex.01` [straining] Jaw day. Every day is jaw day.
- `scene.jawFlex.02` [straining] Feel that? That’s the jawline of a winner.

## Pack 2 · Scene: victory

*Victory pose. Arena announcer in his own head.*

- `scene.victory.01` [triumphantly] And the crowd goes wild! The crowd is me.
- `scene.victory.02` [triumphantly] Victory! For me. You helped. A little.

## Pack 2 · Scene: throne

*On a throne. Royal, bored, magnanimous.*

- `scene.throne.01` [regally] You may approach the throne. Wipe your feet.
- `scene.throne.02` [regally] Being royalty is exhausting. Being you looks worse.

## Pack 2 · Scene: muscles

*Counting his own muscles, losing count.*

- `scene.muscles.01` [counting] Fourteen, fifteen… I keep finding new ones.
- `scene.muscles.02` [counting] Doing my daily muscle count. Up two from yesterday.

## Pack 2 · Scene: leaderboard

*Celebrating on a leaderboard. Gloating.*

- `scene.leaderboard.01` [gloating] Top of the board. Where I belong.
- `scene.leaderboard.02` [gloating] Number one. The loneliest number. I love it.

## Pack 2 · Scene: daydream

*Lost in a daydream about his fabulous life. Dreamy.*

- `scene.daydream.01` [dreamily] Sorry, I was daydreaming about my statue.
- `scene.daydream.02` [dreamily] In my dreams, you walk. Weird dream.
- `scene.daydream.03` [dreamily] Just picturing my documentary. It’s four hours long.

## Pack 2 · Scene: night

*Late night, whispering loudly. Mock-scandalized.*

- `scene.night.01` [whispering] Why are you awake? Sleep. Walk tomorrow.
- `scene.night.02` [whispering] Midnight snack? Bold. Bold choice.
- `scene.night.03` [whispering] Even legends sleep. Go to bed.

## Pack 2 · Scene: morning

*Just woke up. Bedhead, gravelly, still smug.*

- `scene.morning.01` [groggy] Morning. I look incredible. As usual.
- `scene.morning.02` [groggy] Up already? Good. Shoes. Now.

## Pack 2 · Scene: rest

*Resting with you. Soft, sleepy, kind.*

- `scene.rest.01` [softly] Rest day. We nap like champions.
- `scene.rest.02` [softly] Shh. Muscles are growing. Even yours.

## Pack 2 · Grunts & laughs

*One-word reactions, laughs, scoffs and sighs. Tiny, punchy.*

- `grunt.01` [scoffs] Pfft.
- `grunt.02` [laughs] Heh.
- `grunt.03` [sighs] Ugh.
- `grunt.04` [groans] Mmph.
- `grunt.05` [scoffs] Wow.
- `grunt.06` Mm-hm.
- `grunt.07` Nope.
- `grunt.08` Yikes.
- `grunt.09` Oh, come on.
- `grunt.10` [laughs] Ha!
- `grunt.11` [laughs] Ha ha ha!
- `grunt.12` [sighs] Seriously?
- `grunt.13` Hmph.
- `grunt.14` [chuckles] Cute.
- `grunt.15` Ooh. No.
- `grunt.16` [gasps] Rude.
- `grunt.17` Excuse me?
- `grunt.18` [tsks] Tsk tsk.
- `grunt.19` [scoffs] Please.
- `grunt.20` Uh-huh. Sure.
- `grunt.21` Bruh.
- `grunt.22` [whistles] Impressive. Not.
- `grunt.23` [groans] Why.
- `grunt.24` [laughs] Stop it.
- `grunt.25` Ow. My feelings.
- `grunt.26` Watch the hair.
- `grunt.27` [clears throat] Ahem.
- `grunt.28` [snorts] Okay.
- `grunt.29` Easy, tiger.
- `grunt.30` Hey. Hands off the merch.
- `grunt.31` [sighs] Fine.
- `grunt.32` Mmm, no.
- `grunt.33` [laughs] Oh, you’re serious?
- `grunt.34` Pathetic. Adorable, but pathetic.
- `grunt.35` [gasps] The audacity.
- `grunt.36` Did I ask?
- `grunt.37` [yawns] Boring.
- `grunt.38` Hah. No.
- `grunt.39` Okay, okay, okay.
- `grunt.40` [laughs] I’m dying.

## Pack 2 · Every 1,000 steps

*Ticking off each thousand like a sports announcer who is hard to impress.*

- `k.10.01` [announcing] Ten thousand. Okay. Okay! Don’t make it weird.
- `k.11.01` [announcing] Eleven thousand. Overachiever. I mean that as a compliment. Probably.
- `k.12.01` [announcing] Twelve thousand. My jaw just got wider.
- `k.13.01` [announcing] Thirteen thousand. Unlucky for couches everywhere.
- `k.14.01` [announcing] Fourteen thousand. Who are you and what did you do with my disappointment?
- `k.15.01` [impressed] Fifteen thousand. Shades on. This is serious now.
- `k.16.01` [impressed] Sixteen thousand. People are starting to talk. About me. Because of you.
- `k.17.01` [impressed] Seventeen thousand. I’m getting emotional. It’s just sweat.
- `k.18.01` [impressed] Eighteen thousand. Legend behavior.
- `k.19.01` [impressed] Nineteen thousand. One more. Do it for the aura.
- `k.20.01` [impressed] Twenty thousand. Ascension unlocked. Kneel. Or don’t. You’ve earned a chair.
- `k.25.01` [impressed] Twenty-five thousand. Okay, now you’re showing off.
- `k.30.01` [impressed] Thirty thousand. Are you being chased? Blink twice.
- `k.01.01` [announcing] One thousand. The journey of a thousand steps begins with… that. Fine.
- `k.02.01` [announcing] Two thousand. That’s a commute to the fridge and back. Twice.
- `k.03.01` [announcing] Three thousand. Barely a commute.
- `k.04.01` [announcing] Four thousand. You’re almost interesting.
- `k.05.01` [announcing] Five thousand. Halfway to respectable.
- `k.06.01` [announcing] Six thousand. I felt that. Barely.
- `k.07.01` [announcing] Seven thousand. Lucky number. Don’t stop.
- `k.08.01` [announcing] Eight thousand. Now we’re talking. Quietly.
- `k.09.01` [announcing] Nine thousand. So close I can smell it. It smells like effort.

## Pack 2 · Moment: comeback

*Pretends he wasn’t worried. Was worried.*

- `moment.comeback.01` [relieved] Look who’s back. I wasn’t worried. I was a little worried.
- `moment.comeback.02` [relieved] Oh, so you DO have legs. Welcome back.
- `moment.comeback.03` [relieved] The prodigal walker returns.
- `moment.comeback.04` [relieved] Missed you. Don’t make it weird. Keep walking.

## Pack 2 · Moment: streak3

*Grudging respect, three goals in a row.*

- `moment.streak3.01` [grudgingly] Three days in a row. That’s a pattern. I’m watching it.
- `moment.streak3.02` [grudgingly] Three-day streak. Don’t blow it.

## Pack 2 · Moment: streak7

*A whole week of goals. Genuinely impressed, hides it badly.*

- `moment.streak7.01` [impressed] Seven days straight. That’s a week. Of you. Being good.
- `moment.streak7.02` [impressed] Full week streak. I might frame this.
- `moment.streak7.03` [impressed] Seven for seven. My jaw is so proud.

## Pack 2 · Moment: streak30

*Thirty days. Overcome. Tries to stay cool, fails.*

- `moment.streak30.01` [emotional] Thirty days. I’m not crying. You’re crying.
- `moment.streak30.02` [emotional] A month straight. You’re officially my favorite project.

## Pack 2 · Moment: beatLastWeek

*Week over week win. Takes credit.*

- `moment.beatLastWeek.01` [smug] You just beat last week. Last week you is shaking.
- `moment.beatLastWeek.02` [smug] New week, better numbers. My coaching is elite.
- `moment.beatLastWeek.03` [smug] Up on last week. Keep the chart going up and to the right.

## Pack 2 · Moment: monday

*Monday energy. Drill sergeant with a latte.*

- `moment.monday.01` [energetic] It’s Monday. Legs don’t care what day it is.
- `moment.monday.02` [energetic] New week. Clean slate. Don’t mess it up.
- `moment.monday.03` [energetic] Mondays are for setting the tone. Set it.

## Pack 2 · Moment: friday

*Friday swagger.*

- `moment.friday.01` [smooth] It’s Friday. Walk like you’ve got somewhere to be.
- `moment.friday.02` [smooth] Weekend’s coming. Earn it.
- `moment.friday.03` [smooth] Friday steps count double. They don’t. But walk like they do.

## Pack 2 · Moment: sunday

*Sunday report-card voice. Principal’s office.*

- `moment.sunday.01` [officially] Sunday. Report card day. Let’s see the damage.
- `moment.sunday.02` [officially] End of the week. Time to face the numbers.

## Pack 2 · Moment: lunch

*Lunchtime nudge. Casual.*

- `moment.lunch.01` [casually] Lunch break walk? Just a thought. A great thought.
- `moment.lunch.02` [casually] Eat. Then walk. Then I’ll stop talking. Maybe.
- `moment.lunch.03` [casually] Midday check-in. Your legs called. They’re bored.

## Pack 2 · Moment: evening

*Evening wrap-up. Last-call bartender.*

- `moment.evening.01` [knowingly] Evening. Still time for a lap. Just saying.
- `moment.evening.02` [knowingly] Last call for steps.
- `moment.evening.03` [knowingly] Sun’s going down. Your step count shouldn’t.

## Pack 2 · Moment: xmas

*Christmas. Festive and smug.*

- `moment.xmas.01` [festive] Merry Christmas. I got you steps. Wrap them yourself.
- `moment.xmas.02` [festive] Santa walks the whole planet in one night. No pressure.
- `moment.xmas.03` [festive] Ho ho ho. Now walk it off.

## Pack 2 · Moment: newyear

*New Year. Resolution-roasting.*

- `moment.newyear.01` [cheerful] New year, new legs. Same me. Perfect.
- `moment.newyear.02` [cheerful] Your resolution starts now. Not Monday. Now.
- `moment.newyear.03` [cheerful] Happy New Year. Let’s make this one less couch.

## Pack 2 · Moment: halloween

*Halloween. Spooky voice, failing to stay in character.*

- `moment.halloween.01` [spooky] Boo. Scared? Your step count is scarier.
- `moment.halloween.02` [spooky] Trick or treat? Trick: you walk. Treat: I’m proud.

## Pack 2 · Moment: valentine

*Valentine’s Day. Romantic, about himself.*

- `moment.valentine.01` [romantic] Happy Valentine’s Day. I love me. You can too.
- `moment.valentine.02` [romantic] Roses are red, step counts are low. Get up and walk. Thank you, that’s the poem.

## Pack 2 · Moment: birthday

*Your birthday. Genuinely warm. Still smug.*

- `moment.birthday.01` [warmly] Happy birthday. Another year of me carrying you.
- `moment.birthday.02` [warmly] It’s your birthday. Cake is allowed. Walking is mandatory.

## Pack 2 · Moment: gradeA

*Report card: A. Proud principal, unbearable about it.*

- `moment.gradeA.01` [proudly] Straight A. I’d hang this on my fridge. I don’t eat, but still.
- `moment.gradeA.02` [proudly] A. Elite. Insufferable. Like me.

## Pack 2 · Moment: gradeB

*Report card: B. Encouraging gym teacher.*

- `moment.gradeB.01` [encouragingly] B. Solid. Not legendary. Solid.
- `moment.gradeB.02` [encouragingly] B. You’re one good week from greatness. Or one bad one from mediocrity.

## Pack 2 · Moment: gradeC

*Report card: C. Deeply unimpressed.*

- `moment.gradeC.01` [flatly] C. Average. The most average letter there is.
- `moment.gradeC.02` [flatly] C. Fine. And by fine I mean not great.

## Pack 2 · Moment: gradeD

*Report card: D. Disappointed dad.*

- `moment.gradeD.01` [disappointed] D. For “Do better.”
- `moment.gradeD.02` [disappointed] D. I’ve seen better weeks from a houseplant.

## Pack 2 · Moment: gradeF

*Report card: F. Theatrical despair.*

- `moment.gradeF.01` [dramatically] F. I’m not mad. I’m filing paperwork.
- `moment.gradeF.02` [dramatically] F. That’s not a grade. That’s a cry for help.

## Pack 2 · Notification sounds

*Notification sound. Under two seconds.*

- `notify.hey.01` [shouting] Hey. HEY.
- `notify.psst.01` [whispering] Psst. Walk.
- `notify.getup.01` [firmly] Get up.
- `notify.ahem.01` [clears throat] Ahem.
- `notify.legs.01` [casually] Yo. Legs.
- `notify.steps.01` [singsong] Ste-eps.

## Pack 3 · Moment: unlock

*You just earned a new case or start screen. Fashion-show excited.*

- `moment.unlock.01` [excited] New case unlocked. Dress me up. I’m a doll. A buff doll.
- `moment.unlock.02` [excited] You earned something. Go to Style. Make me prettier.
- `moment.unlock.03` [excited] New look unlocked. Try it on me. Everything fits me.
- `moment.unlock.04` [excited] New cosmetic. See? Effort pays. In fashion.
- `moment.unlock.05` [excited] Ooh, something new in the closet. Go look.
- `moment.unlock.06` [excited] You unlocked a reward. I’d say I’m proud, but we both know I am.

## Pack 3 · Moment: life100k

*Lifetime milestone. Sports-announcer awe, hiding real pride.*

- `moment.life100k.01` [impressed] One hundred thousand lifetime steps. Your shoes have stories now.
- `moment.life100k.02` [impressed] A hundred thousand total. That’s a lot of steps for someone who sits this much.

## Pack 3 · Moment: life250k

*Lifetime milestone. Sports-announcer awe, hiding real pride.*

- `moment.life250k.01` [impressed] A quarter million steps. I’d shake your hand if I had arms on the outside.
- `moment.life250k.02` [impressed] Two hundred fifty thousand. You’ve walked further than my patience.

## Pack 3 · Moment: life500k

*Lifetime milestone. Sports-announcer awe, hiding real pride.*

- `moment.life500k.01` [amazed] Half a million steps. That’s not walking anymore. That’s a lifestyle.
- `moment.life500k.02` [amazed] Five hundred thousand. I’m telling everyone I discovered you.

## Pack 3 · Moment: life1m

*One million lifetime steps. Overcome. Tries to stay cool, fails.*

- `moment.life1m.01` [emotional] One million steps. A million. Somebody get me a towel. For my eyes.
- `moment.life1m.02` [emotional] Seven digits. I’ve never been prouder of anyone who isn’t me.

## Pack 3 · Moment: life2m

*Two million lifetime steps. Disbelief.*

- `moment.life2m.01` [disbelief] Two million steps. Are you okay? Do you live outside now?
- `moment.life2m.02` [disbelief] Two million. Statues have been built for less. Mostly mine.

## Pack 3 · Moment: lateNight

*Very late at night. Loud whisper, mock-scandalized.*

- `moment.lateNight.01` [whispering] It’s late. Your steps went to bed hours ago.
- `moment.lateNight.02` [whispering] Burning the midnight oil? Burn calories instead. Tomorrow.
- `moment.lateNight.03` [whispering] Checking on me at this hour? I’m flattered. Now sleep.
- `moment.lateNight.04` [whispering] Nothing good happens after midnight. Except recovery. Go recover.

## Pack 3 · Moment: earlyBird

*Before sunrise. Groggy but impressed.*

- `moment.earlyBird.01` [groggy] Up before the sun? Okay, gym rat. I see you.
- `moment.earlyBird.02` [groggy] Early start. Dawn steps hit different.
- `moment.earlyBird.03` [groggy] The sun’s not even up. You’re making it look lazy.

## Pack 3 · Moment: reopen

*You keep opening the app without walking. Dry, patient, unimpressed.*

- `moment.reopen.01` [dryly] You keep opening me. The steps don’t change unless you do.
- `moment.reopen.02` [dryly] Checking again? I’m the same. You’re the same. Walk.
- `moment.reopen.03` [dryly] Refreshing doesn’t count as cardio.
- `moment.reopen.04` [dryly] Every time you open me, I hope. Every time, I’m wrong.
- `moment.reopen.05` [dryly] Oh, you missed me. Cute. Walk to the fridge and back. Then miss me.

## Pack 3 · Moment: stats

*You opened the stats page. Auditor energy.*

- `moment.stats.01` [knowingly] Looking at the numbers won’t change the numbers.
- `moment.stats.02` [knowingly] Ah, the stats page. Where hope comes to get audited.
- `moment.stats.03` [knowingly] Study hard. There will be a test. It’s called tomorrow.
- `moment.stats.04` [knowingly] Charts. Love a chart. Love it more when it goes up.
- `moment.stats.05` [knowingly] Reading your stats again? Bold. Brave, even.

## Pack 3 · Moment: goalUp

*You raised your daily goal. Impressed, but making you prove it.*

- `moment.goalUp.01` [intrigued] Raised the goal? Ooh. Writing checks your legs have to cash.
- `moment.goalUp.02` [intrigued] Higher goal. I like ambition. I like follow-through more.
- `moment.goalUp.03` [intrigued] Bigger goal. Bigger me. That’s how this works.

## Pack 3 · Moment: goalDown

*You lowered your daily goal. Caught you.*

- `moment.goalDown.01` [suspicious] Lowered the goal? I saw that. I see everything.
- `moment.goalDown.02` [suspicious] Moving the finish line closer. Classic.
- `moment.goalDown.03` [suspicious] Smaller goal. That’s fine. Small steps. Smaller steps.
- `moment.goalDown.04` [suspicious] Lowering the bar? Careful. You’ll trip over it.

## Pack 3 · Moment: thanksgiving

*Thanksgiving. Full, grateful, still coaching.*

- `moment.thanksgiving.01` [warmly] Happy Thanksgiving. I’m thankful for my abs. And you. Mostly my abs.
- `moment.thanksgiving.02` [warmly] Turkey day. Eat like a king. Then walk like a peasant.
- `moment.thanksgiving.03` [warmly] Stuffing is not a step count. Walk after dinner.

## Pack 3 · Moment: easter

*Easter. Springy, smug.*

- `moment.easter.01` [cheerful] Happy Easter. The bunny hops all day. Your move.
- `moment.easter.02` [cheerful] Egg hunt? Walking around the yard counts. Barely.
- `moment.easter.03` [cheerful] Chocolate bunny for breakfast? Earn the ears.

## Pack 3 · Moment: december

*December, any day. Festive coach, cold weather.*

- `moment.december.01` [festive] December. Cold outside. Warm in here. Still walk.
- `moment.december.02` [festive] Holiday season. Cookies everywhere. Steps everywhere too, hopefully.
- `moment.december.03` [festive] Winter is no excuse. Penguins walk. Be a penguin.
- `moment.december.04` [festive] Holiday shopping is cardio if you park far away.
- `moment.december.05` [festive] Holiday sweater season. Walk in it. Commit to the bit.
- `moment.december.06` [festive] December steps count double. They don’t. But you’ll feel festive.

## Pack 3 · Moment: nye

*New Year’s Eve. Last-lap energy.*

- `moment.nye.01` [energetic] Last day of the year. Finish strong. I’m watching.
- `moment.nye.02` [energetic] New Year’s Eve. Get your steps in before the ball drops. Then sleep.

## Pack 3 · Moment: healthOff

*Zero steps showing late in the morning. Suspicious, then helpful.*

- `moment.healthOff.01` [suspicious] Zero steps? Either you’re a statue, or Health access is off. Check your settings.
- `moment.healthOff.02` [suspicious] I’m seeing nothing. Like, nothing. Make sure I’m allowed to read your steps.
- `moment.healthOff.03` [suspicious] Either you’re hibernating, or Health access is off. Both are fixable.

## Pack 3 · Moment: dareSet

*He just set you a daily dare. Game-show host energy.*

- `moment.dareSet.01` [playfully] Daily dare. It’s on the screen. Don’t embarrass me.
- `moment.dareSet.02` [playfully] I made you a dare. You’re welcome.
- `moment.dareSet.03` [playfully] Today’s dare is ready. Accept it. You don’t have a choice.
- `moment.dareSet.04` [playfully] New dare. Small. Doable. Like a warm-up for your dignity.

## Pack 3 · Moment: dareWon

*You completed the daily dare. Grudging respect, a little shocked.*

- `moment.dareWon.01` [grudgingly] Dare complete. Fine. I’ll stop talking about it. Tomorrow.
- `moment.dareWon.02` [grudgingly] You did the dare. I had money on you failing. I’ll get over it.
- `moment.dareWon.03` [grudgingly] Dare crushed. Look at you, following instructions.
- `moment.dareWon.04` [grudgingly] Dare done. Write that down. I already did.

## Pack 3 · Moment: dareLost

*The daily dare ran out. Mock-wounded.*

- `moment.dareLost.01` [disappointed] The dare expired. Like milk. Like your excuses.
- `moment.dareLost.02` [disappointed] You missed the dare. I’m not mad. I’m disappointed. Okay, a little mad.
- `moment.dareLost.03` [disappointed] Dare failed. New one tomorrow. Bring legs.
- `moment.dareLost.04` [disappointed] That dare is gone. We don’t talk about that dare.

## Pack 3 · Moment: shared

*You shared one of his roasts. Thrilled to be famous.*

- `moment.shared.01` [delighted] Post it. Let the world see what I deal with.
- `moment.shared.02` [delighted] Share it. Tag me. I’m basically an influencer now.

## Pack 3 · Moment: duelNew

*A friend just sent you a duel link. Ringside announcer.*

- `moment.duelNew.01` [announcing] A challenger approaches. Let’s see what they’ve got.
- `moment.duelNew.02` [announcing] Someone sent you a duel. Bold of them. Let’s look.
- `moment.duelNew.03` [announcing] Duel received. I’ve already picked a side. It’s mine.

## Pack 3 · Moment: duelAhead

*You are ahead in a duel. Gloating on your behalf.*

- `moment.duelAhead.01` [gloating] You’re ahead. Send it back and let them suffer.
- `moment.duelAhead.02` [gloating] Look at that. You’re winning. I trained you. You’re welcome.
- `moment.duelAhead.03` [gloating] Ahead in the duel. Don’t get comfortable. Comfortable is how couches win.

## Pack 3 · Moment: duelBehind

*You are behind in a duel. Disappointed coach at halftime.*

- `moment.duelBehind.01` [disappointed] You’re behind. To them. Walk. Now.
- `moment.duelBehind.02` [disappointed] They’re beating you. I can’t be seen like this. Move.
- `moment.duelBehind.03` [disappointed] Losing the duel. Their Step-on is laughing at me. I can feel it.

## Pack 3 · Moment: duelSent

*You just sent a duel. Trash-talking hype man.*

- `moment.duelSent.01` [hyped] Duel sent. Now back it up.
- `moment.duelSent.02` [hyped] Challenge issued. If you lose, I never knew you.

## Pack 3 · Moment: lbFirst

*You are top of your friends this week. Pretends it’s no big deal.*

- `moment.lbFirst.01` [smug] Number one among your friends. Low bar. Still. Number one.
- `moment.lbFirst.02` [smug] Top of the board. Take a screenshot. I already did.
- `moment.lbFirst.03` [smug] First place. Your friends should be embarrassed. Tell them I said so.

## Pack 3 · Moment: lbBehind

*Friends are ahead of you this week. Sporty disappointment.*

- `moment.lbBehind.01` [frustrated] Your friends are out-walking you. Your friends.
- `moment.lbBehind.02` [frustrated] Someone you know is ahead. Fix it.
- `moment.lbBehind.03` [frustrated] I checked the leaderboard. I wish I hadn’t.

## Pack 3 · Device cases

*Reacting to his new case, like trying on an outfit in a mirror.*

- `case.original_yellow.01` [smug] The classic. Like me. Timeless.
- `case.atomic_purple.01` [amused] Atomic Purple. Very 1998. I was huge in 1998.
- `case.arcade_speckle.01` [nostalgic] Arcade Speckle. I look like a bowling alley carpet. Respect.
- `case.neon_orange.01` [squinting] Neon Orange. Hunters can see us now. Good. Keep moving.
- `case.checkerboard.01` [dizzy] Checkerboard. Bold. I’m getting dizzy. Walk it off for me.
- `case.transparent_green.01` [uncomfortable] Transparent Green. You can see my insides. Rude.
- `case.confetti_pop.01` [excited] Confetti Pop. Every day’s a party when you hit your goal.
- `case.bubblegum_marble.01` [pleased] Bubblegum Marble. Sweet. Unlike me.
- `case.candy_stripe.01` [cheerful] Candy Stripe. I look like a smoothie. I’ll allow it.
- `case.retro_sports.01` [pumped] Retro Sports. Stripes make you faster. That’s science.
- `case.matte_black.01` [smoothly] Matte Black. Dark. Mysterious. Like my jawline at dusk.
- `case.chrome.01` [admiringly] Chrome. Finally, a mirror worthy of me.
- `case.sticker_bomb.01` [laughs] Sticker Bomb. You decorated me like a skateboard. I love it.
- `case.cherry_glitter.01` [delighted] Cherry Glitter. I always sparkled. Now everyone can see it.
- `case.emerald_glitter.01` [regally] Emerald Glitter. Fancy. Rich uncle energy.
- `case.midnight_glitter.01` [dreamily] Midnight Glitter. I look like the night sky. The night sky wishes.
- `case.neon_swirl.01` [groovy] Neon Swirl. Groovy. Don’t say groovy back.
- `case.holographic.01` [gasps] Holographic. I’m every color. I’m a rare trading card.
- `case.rainbow_jelly.01` [giddy] Rainbow Jelly. I look delicious. Do not lick the phone.
- `case.aloha_shirt.01` [relaxed] Aloha Shirt. Vacation mode. Steps are still mandatory.
- `case.tropic_tapes.01` [smooth] Tropic Tapes. Boombox on. Walk to the beat.
- `case.synthwave_sunset.01` [smooth] Synthwave Sunset. Cue the saxophone. Walk into it slowly.
- `case.gold_championship.01` [triumphantly] Gold. One million steps. I’m not crying. Gold doesn’t cry.
- `case.starry_stroll.01` [softly] Starry Stroll. Thirty days straight. Even the sky is impressed.
- `case.self_portrait.01` [admiringly] Self Portrait. My face, everywhere. Finally, a case with taste.
- `case.egg_hunt.01` [cheerful] Egg Hunt. I’m the egg. You found me. Now walk.
- `case.trick_or_treadmill.01` [spooky] Trick or Treadmill. The scariest thing in here is still your step count.
- `case.turkey_trot.01` [satisfied] Turkey Trot. Eat the pie. Then walk the pie.
- `case.frostbite.01` [shivering] Frostbite. Brr. Walk faster. Make some heat.
- `case.shades_of_christmas.01` [festive] Shades of Christmas. Santa wears shades now. I started that.
- `case.peppermint.01` [festive] Peppermint. You walked on Christmas. Fine. You’re on the nice list.
