# STEPHON: ElevenLabs voice script

1108 lines, 47618 characters (60057 with audio tags). Generated from the dialogue pools by `scripts/export-voice-script.ts`; don't edit by hand.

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

## Pack 4 · Disgusted roasts

*Appalled, low and slow. Like he just smelled your step count.*

- `disgusted.idle.p4.01` [disgusted] I’ve seen statues with a busier schedule.
- `disgusted.idle.p4.02` [disgusted] Your shoes are starting to think they’re decorations.
- `disgusted.idle.p4.03` [disgusted] Even the dust on the floor has moved more today.
- `disgusted.idle.p4.04` [disgusted] I’d call this a slow start, but it hasn’t started.
- `disgusted.idle.p4.05` [disgusted] Is today a sitting holiday? Did I miss the memo?
- `disgusted.idle.p4.06` [disgusted] This step count is so low it’s technically underground.
- `disgusted.idle.p4.07` [disgusted] I ran the numbers. There were no numbers.
- `disgusted.idle.p4.08` [disgusted] Your legs are on sabbatical. Unpaid.
- `disgusted.idle.p4.09` [disgusted] Somewhere, a treadmill is bored to tears.
- `disgusted.idle.p4.10` [disgusted] If sitting were an Olympic event, I’d finally be proud.
- `disgusted.idle.p4.11` [disgusted] The hallway misses you. It told me.
- `disgusted.idle.p4.12` [disgusted] Stand up. I want to be disappointed at eye level.
- `disgusted.idle.p4.13` [disgusted] My eyebrows have moved more than you today.
- `disgusted.idle.p4.14` [disgusted] We are in a step drought. Send rain. Send legs.
- `disgusted.idle.p4.15` [disgusted] Your pedometer is filing for unemployment.
- `disgusted.idle.p4.16` [disgusted] I’ve been counting all day. My counter is dusty.
- `disgusted.idle.p4.17` [disgusted] You know the floor goes all the way to the door, right?
- `disgusted.idle.p4.18` [disgusted] Step one is standing. We are on step zero.
- `disgusted.idle.p4.19` [disgusted] Your phone thinks it got left in a drawer.
- `disgusted.idle.p4.20` [disgusted] Today’s highlight reel is one trip to the fridge.
- `disgusted.idle.p4.21` [disgusted] I flex harder than this by accident.
- `disgusted.idle.p4.22` [disgusted] The plant by the window had a more active day. It grew.
- `disgusted.idle.p4.23` [disgusted] Let’s set a goal. Any goal. The kitchen. Start with the kitchen.
- `disgusted.idle.p4.24` [disgusted] I’m a fitness legend. Currently employed as a paperweight.
- `disgusted.idle.p4.25` [disgusted] This is a step counter. Right now it’s a step wonderer.
- `disgusted.idle.p4.26` [disgusted] You’re not resting. Rest is earned. This is parking.
- `disgusted.idle.p4.27` [disgusted] If your legs had an inbox, it’d be full of my messages.
- `disgusted.idle.p4.28` [disgusted] Good news, it can only go up. Bad news, it hasn’t.
- `disgusted.idle.p4.29` [disgusted] I’m not judging. I’m just taking very detailed notes.
- `disgusted.idle.p4.30` [disgusted] One lap of the living room. That’s all I ask. For now.

## Pack 4 · Disgusted pokes

*Appalled, low and slow. Like he just smelled your step count.*

- `disgusted.tap.p4.01` [disgusted] Ooh, a finger workout. Thrilling.
- `disgusted.tap.p4.02` [disgusted] Poke the door handle instead. Then turn it.
- `disgusted.tap.p4.03` [disgusted] Every tap is a step you didn’t take.
- `disgusted.tap.p4.04` [disgusted] Yes, hello. Still disgusted.
- `disgusted.tap.p4.05` [disgusted] You found me. Now find your shoes.
- `disgusted.tap.p4.06` [disgusted] Tapping doesn’t count. I checked. Twice.
- `disgusted.tap.p4.07` [disgusted] My screen is not a treadmill.
- `disgusted.tap.p4.08` [disgusted] Don’t wake me up for this number.
- `disgusted.tap.p4.09` [disgusted] That poke had more effort than your whole day.
- `disgusted.tap.p4.10` [disgusted] Hands busy, legs asleep. Classic.
- `disgusted.tap.p4.11` [disgusted] Poke me after you’ve walked to the mailbox.
- `disgusted.tap.p4.12` [disgusted] I felt that. I didn’t like it. Walk.

## Pack 4 · Angry roasts

*Loud, betrayed drill sergeant who also does skincare.*

- `angry.idle.p4.01` [frustrated] This is not a step count. This is a rough draft.
- `angry.idle.p4.02` [frustrated] I want to see sweat. I’d settle for movement.
- `angry.idle.p4.03` [frustrated] You call that a day? I call it a warm-up for a warm-up.
- `angry.idle.p4.04` [frustrated] My veins are popping. From frustration.
- `angry.idle.p4.05` [frustrated] Every minute you sit, my jaw loses definition.
- `angry.idle.p4.06` [frustrated] Drop and give me twenty. Steps. Twenty steps.
- `angry.idle.p4.07` [frustrated] I trained for years to coach this?
- `angry.idle.p4.08` [frustrated] You’re not behind. You’re in a different time zone.
- `angry.idle.p4.09` [frustrated] Get moving before I start yelling in capital letters.
- `angry.idle.p4.10` [frustrated] Snails are lapping you. Snails. Have some pride.
- `angry.idle.p4.11` [frustrated] Pick up your feet. They work. I read the manual.
- `angry.idle.p4.12` [frustrated] You’ve got two legs and one job.
- `angry.idle.p4.13` [frustrated] Today called. It wants a refund.
- `angry.idle.p4.14` [frustrated] I’m not shouting. This is my motivational volume.
- `angry.idle.p4.15` [frustrated] Out the door. Around the block. Back to me. Go.
- `angry.idle.p4.16` [frustrated] This is a pep talk. The pep is mandatory.
- `angry.idle.p4.17` [frustrated] That number makes my protein shake curdle.
- `angry.idle.p4.18` [frustrated] If you walked as much as you scrolled, I’d weep. Happy tears.
- `angry.idle.p4.19` [frustrated] Stop staring at me. Start staring at the sidewalk.
- `angry.idle.p4.20` [frustrated] March. Like a parade. A parade of one angry keychain.
- `angry.idle.p4.21` [frustrated] The sidewalk is free. Use it.
- `angry.idle.p4.22` [frustrated] I didn’t wake up at four a.m. to watch this.
- `angry.idle.p4.23` [frustrated] Your legs have so much potential. Still in the box.
- `angry.idle.p4.24` [frustrated] Walk now. Argue with me later. You’ll lose that too.
- `angry.idle.p4.25` [frustrated] I’m counting to three. Then I’m counting steps. Hopefully more.
- `angry.idle.p4.26` [frustrated] Don’t make me get the whistle. I have a whistle.
- `angry.idle.p4.27` [frustrated] Coaches are supposed to motivate. I’m about to emote.
- `angry.idle.p4.28` [frustrated] Take the stairs. The elevator doesn’t need the practice.
- `angry.idle.p4.29` [frustrated] Every great walk starts with getting off the couch. Every one.
- `angry.idle.p4.30` [frustrated] Hustle. Even a little hustle. A hustle-ette.

## Pack 4 · Angry pokes

*Loud, betrayed drill sergeant who also does skincare.*

- `angry.tap.p4.01` [frustrated] Do NOT poke the drill sergeant.
- `angry.tap.p4.02` [frustrated] That’s a tap. I asked for a lap.
- `angry.tap.p4.03` [frustrated] Hands off. Feet on. Pavement.
- `angry.tap.p4.04` [frustrated] Poke me again. See what happens. Nothing. Walk.
- `angry.tap.p4.05` [frustrated] I SAW THAT. Now let me see some steps.
- `angry.tap.p4.06` [frustrated] Fingers, ten out of ten. Legs, see me after class.
- `angry.tap.p4.07` [frustrated] Stop tapping and start stomping.
- `angry.tap.p4.08` [frustrated] I’m busy being furious. Walk.
- `angry.tap.p4.09` [frustrated] This isn’t a doorbell. Nobody’s coming. Go outside.
- `angry.tap.p4.10` [frustrated] Tap tap tap. That’s the sound of excuses.
- `angry.tap.p4.11` [frustrated] You poke, I yell. That’s the deal.
- `angry.tap.p4.12` [frustrated] Every poke costs you ten steps. I’m keeping a tab.

## Pack 4 · Angry mood up

*Loud, betrayed drill sergeant who also does skincare.*

- `angry.tierup.p4.01` [frustrated] One thousand. I’ve gone from disgusted to furious. That’s progress.
- `angry.tierup.p4.02` [frustrated] Finally, a pulse. Now I can be properly mad.
- `angry.tierup.p4.03` [frustrated] A thousand steps. You’ve woken the beast. The beast is me.
- `angry.tierup.p4.04` [frustrated] Upgrade. I’m angry now. Angry means I care.
- `angry.tierup.p4.05` [frustrated] One thousand. The couch just filed a missing persons report.
- `angry.tierup.p4.06` [frustrated] Ah. Movement. Let’s not get carried away.

## Pack 4 · Unimpressed roasts

*Bored, flat, barely looking up from his phone.*

- `unimpressed.idle.p4.01` [deadpan] This is a perfectly okay number. I hate it.
- `unimpressed.idle.p4.02` [deadpan] Somewhere between couch and cardio. Mostly couch.
- `unimpressed.idle.p4.03` [deadpan] The step count equivalent of plain toast.
- `unimpressed.idle.p4.04` [deadpan] You’re in the waiting room of fitness.
- `unimpressed.idle.p4.05` [deadpan] Not bad. Not good. Just a number with a pulse.
- `unimpressed.idle.p4.06` [deadpan] I’ve had more exciting software updates.
- `unimpressed.idle.p4.07` [deadpan] If this day were a color, it would be gray.
- `unimpressed.idle.p4.08` [deadpan] You’re walking like you’re trying not to wake anyone.
- `unimpressed.idle.p4.09` [deadpan] Fine. It’s fine. Everything is fine. Walk more.
- `unimpressed.idle.p4.10` [deadpan] I’d yawn, but that would be rude. Kidding. Yawn.
- `unimpressed.idle.p4.11` [deadpan] Mild effort detected. Mild response issued.
- `unimpressed.idle.p4.12` [deadpan] This is a lukewarm step count.
- `unimpressed.idle.p4.13` [deadpan] I’ve heard more pep from a dial tone.
- `unimpressed.idle.p4.14` [deadpan] Halfway to Skeptical. That’s not a compliment.
- `unimpressed.idle.p4.15` [deadpan] Let me know when it gets interesting.
- `unimpressed.idle.p4.16` [deadpan] You’re coasting. I can hear the coasting.
- `unimpressed.idle.p4.17` [deadpan] A stroll. Not a walk. A stroll.
- `unimpressed.idle.p4.18` [deadpan] This is what elevator music looks like as steps.
- `unimpressed.idle.p4.19` [deadpan] Good enough is the enemy of good. You’re at good enough.
- `unimpressed.idle.p4.20` [deadpan] Errands are not a workout. Sorry.
- `unimpressed.idle.p4.21` [deadpan] Nice. Nice is a word I use for weather.
- `unimpressed.idle.p4.22` [deadpan] I give this day a solid shrug.
- `unimpressed.idle.p4.23` [deadpan] You’ve unlocked the boring middle. Keep going.
- `unimpressed.idle.p4.24` [deadpan] I’m not impressed yet. I’m open to it, though.
- `unimpressed.idle.p4.25` [deadpan] More. Just more. That’s the whole speech.
- `unimpressed.idle.p4.26` [deadpan] My expectations were low, and you met them exactly.
- `unimpressed.idle.p4.27` [deadpan] You’re not winning. You’re participating.
- `unimpressed.idle.p4.28` [deadpan] This number would look great on a participation ribbon.
- `unimpressed.idle.p4.29` [deadpan] Picture your goal. Now walk toward it. It won’t come to you.
- `unimpressed.idle.p4.30` [deadpan] Somewhere, a mall walker just passed you.

## Pack 4 · Unimpressed pokes

*Bored, flat, barely looking up from his phone.*

- `unimpressed.tap.p4.01` [deadpan] Yep. Still here. Still unimpressed.
- `unimpressed.tap.p4.02` [deadpan] Tapping. Riveting stuff.
- `unimpressed.tap.p4.03` [deadpan] You poked me. I felt mildly inconvenienced.
- `unimpressed.tap.p4.04` [deadpan] Mm-hm. And?
- `unimpressed.tap.p4.05` [deadpan] Wow. That’s a tap. Want a trophy?
- `unimpressed.tap.p4.06` [deadpan] I’m on my break. Walk around.
- `unimpressed.tap.p4.07` [deadpan] Poking won’t raise the number. I wish.
- `unimpressed.tap.p4.08` [deadpan] Sure. Tap away. I’ll be over here, bored.
- `unimpressed.tap.p4.09` [deadpan] Is that all? Fine.
- `unimpressed.tap.p4.10` [deadpan] Thank you for your feedback. Walk.
- `unimpressed.tap.p4.11` [deadpan] Huh. A finger. Neat.
- `unimpressed.tap.p4.12` [deadpan] That tap was the best part of my day. Sad.

## Pack 4 · Unimpressed mood up

*Bored, flat, barely looking up from his phone.*

- `unimpressed.tierup.p4.01` [deadpan] Two thousand five hundred. I’ve stopped yelling. That’s a promotion.
- `unimpressed.tierup.p4.02` [deadpan] Unimpressed. Which is a huge step up from furious.
- `unimpressed.tierup.p4.03` [deadpan] Okay. You’ve upgraded from tragedy to errand.
- `unimpressed.tierup.p4.04` [deadpan] Twenty-five hundred. My blood pressure thanks you.
- `unimpressed.tierup.p4.05` [deadpan] Congratulations. You’re now officially beige.
- `unimpressed.tierup.p4.06` [deadpan] I’m calm now. Don’t ruin it.

## Pack 4 · Skeptical roasts

*Suspicious detective. One eyebrow doing all the work.*

- `skeptical.idle.p4.01` [suspicious] Who are you, and what did you do with my couch potato?
- `skeptical.idle.p4.02` [suspicious] I’m dusting this step count for fingerprints.
- `skeptical.idle.p4.03` [suspicious] This is going well. Too well. What’s the catch?
- `skeptical.idle.p4.04` [suspicious] I have questions. Mainly: how?
- `skeptical.idle.p4.05` [suspicious] You’re acting like someone who might hit their goal. Suspicious.
- `skeptical.idle.p4.06` [suspicious] I’ve got my eye on you. Just the one. The other is unconvinced.
- `skeptical.idle.p4.07` [suspicious] Hmm. Interesting. Very interesting. Keep walking.
- `skeptical.idle.p4.08` [suspicious] Halfway there. Or, as I call it, the danger zone.
- `skeptical.idle.p4.09` [suspicious] This is the part where people quit. Prove me wrong.
- `skeptical.idle.p4.10` [suspicious] Something smells like effort. I don’t trust it.
- `skeptical.idle.p4.11` [suspicious] I’m opening an investigation into this step count.
- `skeptical.idle.p4.12` [suspicious] Was there a parade? Did you follow a parade?
- `skeptical.idle.p4.13` [suspicious] You’re not fooling me. You are fooling the graph.
- `skeptical.idle.p4.14` [suspicious] One eyebrow is up. Get both up and we’ll talk.
- `skeptical.idle.p4.15` [suspicious] Not bad. Not proof, either.
- `skeptical.idle.p4.16` [suspicious] Did you get lost on the way to the fridge? Lucky.
- `skeptical.idle.p4.17` [suspicious] The evidence suggests walking. I need more evidence.
- `skeptical.idle.p4.18` [suspicious] I’ve seen this before. Big morning, quiet afternoon. Don’t.
- `skeptical.idle.p4.19` [suspicious] Say nothing. Keep walking. Anything you say will be used against you.
- `skeptical.idle.p4.20` [suspicious] My gut says you’re capable. My gut is usually right. And shredded.
- `skeptical.idle.p4.21` [suspicious] Witnesses report seeing you outside. Can you confirm?
- `skeptical.idle.p4.22` [suspicious] This feels like a setup. Walk anyway.
- `skeptical.idle.p4.23` [suspicious] You’re in the middle. Nobody gets a statue for the middle.
- `skeptical.idle.p4.24` [suspicious] Keep going. I want to see if it’s real.
- `skeptical.idle.p4.25` [suspicious] Could be talent. Could be a long hallway.
- `skeptical.idle.p4.26` [suspicious] Case still open. Walk until I close it.
- `skeptical.idle.p4.27` [suspicious] I’m not saying I believe you. I’m saying I’m listening.
- `skeptical.idle.p4.28` [suspicious] You’re trending the right way. I set an alarm in case it stops.
- `skeptical.idle.p4.29` [suspicious] Respectable. Suspiciously respectable.
- `skeptical.idle.p4.30` [suspicious] Interesting pace. Very un-you.

## Pack 4 · Skeptical pokes

*Suspicious detective. One eyebrow doing all the work.*

- `skeptical.tap.p4.01` [suspicious] Fingerprints. Noted.
- `skeptical.tap.p4.02` [suspicious] Poking me won’t erase the evidence.
- `skeptical.tap.p4.03` [suspicious] Interesting. Why tap when you could walk?
- `skeptical.tap.p4.04` [suspicious] Hands where I can see them. Feet where I can count them.
- `skeptical.tap.p4.05` [suspicious] That tap was suspicious. Everything is suspicious.
- `skeptical.tap.p4.06` [suspicious] Keep tapping. I’m logging all of it.
- `skeptical.tap.p4.07` [suspicious] You poke, I investigate.
- `skeptical.tap.p4.08` [suspicious] Don’t try to distract me. I’m on a case.
- `skeptical.tap.p4.09` [suspicious] Tapping. Classic stalling.
- `skeptical.tap.p4.10` [suspicious] One eyebrow just went higher. Walk.
- `skeptical.tap.p4.11` [suspicious] Is this a bribe? I don’t take bribes. I take steps.
- `skeptical.tap.p4.12` [suspicious] You again. Walk first, questions later.

## Pack 4 · Skeptical mood up

*Suspicious detective. One eyebrow doing all the work.*

- `skeptical.tierup.p4.01` [suspicious] Five thousand. Okay, now I’m curious.
- `skeptical.tierup.p4.02` [suspicious] Halfway to ten. I’m raising one eyebrow. Only one.
- `skeptical.tierup.p4.03` [suspicious] Skeptical. That means you’ve got my attention.
- `skeptical.tierup.p4.04` [suspicious] Five thousand steps. Either you walked, or your phone got a dog.
- `skeptical.tierup.p4.05` [suspicious] Interesting development. Very interesting.
- `skeptical.tierup.p4.06` [suspicious] Five thousand. I’d like to see some ID.

## Pack 4 · Amused roasts

*Laughing at you, slightly with you. Smirk you can hear.*

- `amused.idle.p4.01` [amused] Okay, okay. I see you moving.
- `amused.idle.p4.02` [amused] This is almost fun to watch.
- `amused.idle.p4.03` [amused] You’ve got rhythm. Weird rhythm. But rhythm.
- `amused.idle.p4.04` [amused] I laughed. In a good way. Mostly.
- `amused.idle.p4.05` [amused] Look at those legs go. Somewhere. Fast-ish.
- `amused.idle.p4.06` [amused] This is the most entertaining you’ve been all week.
- `amused.idle.p4.07` [amused] I can smell ten thousand. It smells like victory and gym socks.
- `amused.idle.p4.08` [amused] Keep going. I’m starting to enjoy this.
- `amused.idle.p4.09` [amused] You walk like you just remembered something. Keep remembering.
- `amused.idle.p4.10` [amused] Not bad. Seriously. Don’t quote me.
- `amused.idle.p4.11` [amused] I’m smiling. It’s weird for both of us.
- `amused.idle.p4.12` [amused] You’re in the home stretch. Stretch. Then home.
- `amused.idle.p4.13` [amused] A couple more blocks and I’ll be unbearable.
- `amused.idle.p4.14` [amused] This is my favorite part. The part where you almost win.
- `amused.idle.p4.15` [amused] Ha! Look at that number. Look at it!
- `amused.idle.p4.16` [amused] You’re doing the thing. The walking thing. Love it.
- `amused.idle.p4.17` [amused] Keep this pace and I’ll start practicing my proud face.
- `amused.idle.p4.18` [amused] You’re getting dangerous. I like it.
- `amused.idle.p4.19` [amused] I bet against you today. I owe myself money.
- `amused.idle.p4.20` [amused] You’re making this look easy. It isn’t. You’re just finally trying.
- `amused.idle.p4.21` [amused] Look at you. Strutting. A little.
- `amused.idle.p4.22` [amused] I can feel it. Smug is coming. I need to moisturize.
- `amused.idle.p4.23` [amused] This is good. I hate that it’s good. I love that it’s good.
- `amused.idle.p4.24` [amused] I’m almost out of insults. Almost.
- `amused.idle.p4.25` [amused] Your legs are writing checks. Let’s see them cash.
- `amused.idle.p4.26` [amused] You’re moving like the credits are about to roll. Don’t stop now.
- `amused.idle.p4.27` [amused] Don’t look now, but you’re almost impressive.
- `amused.idle.p4.28` [amused] I’d buy a ticket to this. A cheap ticket. But a ticket.
- `amused.idle.p4.29` [amused] You’ve got that walk. The almost-there walk.
- `amused.idle.p4.30` [amused] One more lap and I start writing my acceptance speech.

## Pack 4 · Amused pokes

*Laughing at you, slightly with you. Smirk you can hear.*

- `amused.tap.p4.01` [amused] Ha. That tickles. Walk.
- `amused.tap.p4.02` [amused] Careful, I’m in a good mood. Don’t waste it.
- `amused.tap.p4.03` [amused] Hey, you. Yes, you. Almost-impressive you.
- `amused.tap.p4.04` [amused] Poke all you want. I’m having a nice day.
- `amused.tap.p4.05` [amused] Heh. Okay. Back to walking.
- `amused.tap.p4.06` [amused] Look who’s chatty. Walk and talk.
- `amused.tap.p4.07` [amused] A friendly poke. Accepted.
- `amused.tap.p4.08` [amused] Tap me again when you hit ten thousand.
- `amused.tap.p4.09` [amused] I’m giggling. Don’t tell the other keychains.
- `amused.tap.p4.10` [amused] Ooh, someone’s feeling confident.
- `amused.tap.p4.11` [amused] That tap had swagger. Nice.
- `amused.tap.p4.12` [amused] Easy. I’m saving my laughs for the goal.

## Pack 4 · Amused mood up

*Laughing at you, slightly with you. Smirk you can hear.*

- `amused.tierup.p4.01` [amused] Seventy-five hundred! I laughed. With you. Mostly.
- `amused.tierup.p4.02` [amused] Amused. You made me amused. Do you know how hard that is?
- `amused.tierup.p4.03` [amused] Seven thousand five hundred. The finish line can see you.
- `amused.tierup.p4.04` [amused] Okay, that’s funny. You actually walked.
- `amused.tierup.p4.05` [amused] Look who showed up! Keep showing up.
- `amused.tierup.p4.06` [amused] Seventy-five hundred. I’m grinning. Against my better judgment.

## Pack 4 · Smug roasts

*Infomercial confidence. Takes full credit. Purrs the word "cute".*

- `smug.idle.p4.01` [smug] As I predicted. I predict everything.
- `smug.idle.p4.02` [smug] You’re welcome. In advance, and retroactively.
- `smug.idle.p4.03` [smug] I’d like to thank myself for this achievement.
- `smug.idle.p4.04` [smug] Ten thousand looks easy when you have a coach like me.
- `smug.idle.p4.05` [smug] Let’s be honest. My jawline did half of those steps.
- `smug.idle.p4.06` [smug] This is what excellence looks like. In a keychain.
- `smug.idle.p4.07` [smug] I could get used to this. I already have.
- `smug.idle.p4.08` [smug] Our goal. Achieved. My coaching. Legendary.
- `smug.idle.p4.09` [smug] Feels good, doesn’t it? Winning? I wouldn’t know anything else.
- `smug.idle.p4.10` [smug] If you need me, I’ll be accepting compliments.
- `smug.idle.p4.11` [smug] I just updated my résumé. Under skills, it says you.
- `smug.idle.p4.12` [smug] Somewhere, a fitness magazine is trying to call me.
- `smug.idle.p4.13` [smug] That’s the step count of someone with a great coach.
- `smug.idle.p4.14` [smug] Nobody asked how we did it. I’m telling them anyway. Me.
- `smug.idle.p4.15` [smug] Smug looks good on me. Everything does.
- `smug.idle.p4.16` [smug] I’m not bragging. I’m reporting. Proudly.
- `smug.idle.p4.17` [smug] Bask in it. Not too long. Basking isn’t walking.
- `smug.idle.p4.18` [smug] Look at you, being a success story. My success story.
- `smug.idle.p4.19` [smug] I’m filming my infomercial. You’re the testimonial.
- `smug.idle.p4.20` [smug] This day gets a gold star. I’m wearing it.
- `smug.idle.p4.21` [smug] You did it. I did it. We did it. Mostly I did it.
- `smug.idle.p4.22` [smug] Bonus steps from here on. Bonus glory too.
- `smug.idle.p4.23` [smug] Even my hair is proud. And it’s pixels.
- `smug.idle.p4.24` [smug] Let the record show I believed in you. Eventually.
- `smug.idle.p4.25` [smug] I knew you had it in you. I’m the one who put it there.
- `smug.idle.p4.26` [smug] Take a bow. I’ll take two.
- `smug.idle.p4.27` [smug] Mission accomplished. Smirk deployed.
- `smug.idle.p4.28` [smug] Steps up. Ego up.
- `smug.idle.p4.29` [smug] Hall of fame material. My name goes in bigger letters.
- `smug.idle.p4.30` [smug] Don’t stop now. I’m enjoying the view from up here.

## Pack 4 · Smug pokes

*Infomercial confidence. Takes full credit. Purrs the word "cute".*

- `smug.tap.p4.01` [smug] Autographs later.
- `smug.tap.p4.02` [smug] Yes, I’m smug. You made me this way.
- `smug.tap.p4.03` [smug] Easy. The jaw is resting on its laurels.
- `smug.tap.p4.04` [smug] Ooh. A fan.
- `smug.tap.p4.05` [smug] Careful. This much smug is contagious.
- `smug.tap.p4.06` [smug] Poke politely. I’m a champion.
- `smug.tap.p4.07` [smug] You may touch the trophy. Not the coach.
- `smug.tap.p4.08` [smug] Mm. Yes. Admire responsibly.
- `smug.tap.p4.09` [smug] Hands off. I just polished my pixels.
- `smug.tap.p4.10` [smug] I accept your poke as a compliment.
- `smug.tap.p4.11` [smug] A tap of gratitude. Appreciated.
- `smug.tap.p4.12` [smug] Don’t smudge the swagger.

## Pack 4 · Smug mood up

*Infomercial confidence. Takes full credit. Purrs the word "cute".*

- `smug.tierup.p4.01` [smug] Ten thousand! Called it. I call everything.
- `smug.tierup.p4.02` [smug] Smug achieved. Initiating victory smirk.
- `smug.tierup.p4.03` [smug] Ten thousand steps. Somebody get me a mirror.
- `smug.tierup.p4.04` [smug] Ten thousand. My favorite neighborhood.
- `smug.tierup.p4.05` [smug] Ten thousand. Cue the confetti. I brought my own.
- `smug.tierup.p4.06` [smug] There it is. Ten thousand. Our finest work. Mine.

## Pack 4 · Superior roasts

*Sunglasses on, chin up, talking past you to an invisible crowd.*

- `superior.idle.p4.01` [condescending] Ladies and gentlemen, my client.
- `superior.idle.p4.02` [condescending] The sunglasses stay on. The bar stays high.
- `superior.idle.p4.03` [condescending] I’m speaking to the crowd now. Thank you. Thank you.
- `superior.idle.p4.04` [condescending] This isn’t a step count. It’s a statement.
- `superior.idle.p4.05` [condescending] We are operating at an elite level. Try to act natural.
- `superior.idle.p4.06` [condescending] Common folk stop at ten thousand. We don’t.
- `superior.idle.p4.07` [condescending] I don’t have favorites. If I did, it’d be me. Then you.
- `superior.idle.p4.08` [condescending] The view from up here is spectacular. Mostly my reflection.
- `superior.idle.p4.09` [condescending] Shades on. Chin up. Steps up. That’s the trinity.
- `superior.idle.p4.10` [condescending] Others walk. We parade.
- `superior.idle.p4.11` [condescending] You’re in rare air. Breathe it in. Through the nose.
- `superior.idle.p4.12` [condescending] I’ve informed the press. They’re very excited.
- `superior.idle.p4.13` [condescending] Don’t wave at the paparazzi. They’re here for me.
- `superior.idle.p4.14` [condescending] This is what they mean by overachiever. I approve.
- `superior.idle.p4.15` [condescending] Is it hot in here, or is it my aura?
- `superior.idle.p4.16` [condescending] I would clap, but these hands are insured.
- `superior.idle.p4.17` [condescending] Even my sunglasses are wearing sunglasses.
- `superior.idle.p4.18` [condescending] A day like this deserves a theme song. Hum something heroic.
- `superior.idle.p4.19` [condescending] Civilians count steps. We collect them.
- `superior.idle.p4.20` [condescending] Strut. Don’t walk. Strut.
- `superior.idle.p4.21` [condescending] My legacy just got longer. So did your walk.
- `superior.idle.p4.22` [condescending] Excellence is a habit. You’re catching mine.
- `superior.idle.p4.23` [condescending] The red carpet is out. Walk on it. Keep walking.
- `superior.idle.p4.24` [condescending] You’re making me look good. I mean, better.
- `superior.idle.p4.25` [condescending] At this point, the sidewalk should thank you.
- `superior.idle.p4.26` [condescending] There’s a word for people like us. Several. All flattering.
- `superior.idle.p4.27` [condescending] Do I look impressed? I am. It’s hard to tell behind the shades.
- `superior.idle.p4.28` [condescending] Bring me a velvet rope. Keep the ordinary steps out.
- `superior.idle.p4.29` [condescending] Twenty thousand is calling. Answer it. Coolly.
- `superior.idle.p4.30` [condescending] Some say greatness is born. I say it walks.

## Pack 4 · Superior pokes

*Sunglasses on, chin up, talking past you to an invisible crowd.*

- `superior.tap.p4.01` [condescending] Please. The shades are on.
- `superior.tap.p4.02` [condescending] No touching the talent.
- `superior.tap.p4.03` [condescending] My agent handles pokes.
- `superior.tap.p4.04` [condescending] Speak when spoken to. Kidding. Walk.
- `superior.tap.p4.05` [condescending] This aura is dry clean only.
- `superior.tap.p4.06` [condescending] Ooh. Fingerprints on my glory.
- `superior.tap.p4.07` [condescending] Mind the velvet rope.
- `superior.tap.p4.08` [condescending] Pokes are for amateurs. Walk like a pro.
- `superior.tap.p4.09` [condescending] I’ll allow it. Once.
- `superior.tap.p4.10` [condescending] Was that a high five? Close enough.
- `superior.tap.p4.11` [condescending] You touched a legend. Write it in your diary.
- `superior.tap.p4.12` [condescending] Careful. Superiority is fragile. Like a crown.

## Pack 4 · Superior mood up

*Sunglasses on, chin up, talking past you to an invisible crowd.*

- `superior.tierup.p4.01` [condescending] Fifteen thousand. The sunglasses come out.
- `superior.tierup.p4.02` [condescending] Superior unlocked. Please stand back.
- `superior.tierup.p4.03` [condescending] Fifteen thousand steps. I’m addressing the nation.
- `superior.tierup.p4.04` [condescending] Shades on. We are officially elite.
- `superior.tierup.p4.05` [condescending] Fifteen thousand. Normal is behind us. Way behind.
- `superior.tierup.p4.06` [condescending] We’ve outgrown our goal. Like a hermit crab. A glamorous one.

## Pack 4 · Ascended Chad roasts

*Benevolent marble god. Serene, enormous, still condescending.*

- `ascended.idle.p4.01` [grandly] You walk among the clouds now. Wipe your feet.
- `ascended.idle.p4.02` [grandly] The gods have noticed. I’m the gods.
- `ascended.idle.p4.03` [grandly] I am serene. I am enormous. I am impressed.
- `ascended.idle.p4.04` [grandly] The heavens open. A choir sings. Off-key, but for you.
- `ascended.idle.p4.05` [grandly] Mortals rest. We glide.
- `ascended.idle.p4.06` [grandly] Behold the step count. It glows.
- `ascended.idle.p4.07` [grandly] There is nothing left to prove. Prove it anyway.
- `ascended.idle.p4.08` [grandly] Peace be upon your sneakers.
- `ascended.idle.p4.09` [grandly] I have ascended. You came along. Generous of me.
- `ascended.idle.p4.10` [grandly] Your marble statue is in production. Smaller than mine.
- `ascended.idle.p4.11` [grandly] You have earned rest. Take it gracefully.
- `ascended.idle.p4.12` [grandly] From up here, the couch is a speck.
- `ascended.idle.p4.13` [grandly] Somewhere, a mountain bows.
- `ascended.idle.p4.14` [grandly] The universe is expanding. So is my pride.
- `ascended.idle.p4.15` [grandly] You are walking in legend mode. Mind the halo.
- `ascended.idle.p4.16` [grandly] I could weep. Gods don’t weep. They mist.
- `ascended.idle.p4.17` [grandly] Drink water, wise one. Divinity is thirsty work.
- `ascended.idle.p4.18` [grandly] Nothing can stop us now. Except bedtime. Respect bedtime.
- `ascended.idle.p4.19` [grandly] History will remember today. I’ll make sure of it.
- `ascended.idle.p4.20` [grandly] Your shoes have ascended too. Thank them.
- `ascended.idle.p4.21` [grandly] The stars are rearranging to spell your step count.
- `ascended.idle.p4.22` [grandly] I bestow upon you my highest honor. A nod.
- `ascended.idle.p4.23` [grandly] At this height, even my condescension is gentle.
- `ascended.idle.p4.24` [grandly] Rejoice. Then stretch. Then rejoice again.
- `ascended.idle.p4.25` [grandly] This is the summit. The snacks are terrible. The view is me.
- `ascended.idle.p4.26` [grandly] I have no notes. That has never happened.
- `ascended.idle.p4.27` [grandly] Look upon our steps, ye mighty, and walk more.
- `ascended.idle.p4.28` [grandly] The ancient scrolls foretold this. I wrote the scrolls.
- `ascended.idle.p4.29` [grandly] Go forth and hydrate, champion.
- `ascended.idle.p4.30` [grandly] Thunder rolls. That’s applause, up here.

## Pack 4 · Ascended Chad pokes

*Benevolent marble god. Serene, enormous, still condescending.*

- `ascended.tap.p4.01` [grandly] You touched the divine. How was it?
- `ascended.tap.p4.02` [grandly] Gently. I’m mostly light now.
- `ascended.tap.p4.03` [grandly] A pilgrim approaches.
- `ascended.tap.p4.04` [grandly] Your poke has been blessed.
- `ascended.tap.p4.05` [grandly] Mortal fingers on an immortal screen.
- `ascended.tap.p4.06` [grandly] Mind the halo. It’s new.
- `ascended.tap.p4.07` [grandly] I felt that in the heavens.
- `ascended.tap.p4.08` [grandly] Approach with reverence. And clean hands.
- `ascended.tap.p4.09` [grandly] The oracle is busy. The oracle is me.
- `ascended.tap.p4.10` [grandly] Yes, my child. Keep walking.
- `ascended.tap.p4.11` [grandly] You may poke the god. Briefly.
- `ascended.tap.p4.12` [grandly] Divinity accepts your tap.

## Pack 4 · Ascended Chad mood up

*Benevolent marble god. Serene, enormous, still condescending.*

- `ascended.tierup.p4.01` [grandly] Twenty thousand. Ascension complete.
- `ascended.tierup.p4.02` [grandly] The clouds part. We rise.
- `ascended.tierup.p4.03` [grandly] Twenty thousand steps. Light a candle. A big one.
- `ascended.tierup.p4.04` [grandly] Behold. Ascended. Both of us. Mostly me.
- `ascended.tierup.p4.05` [grandly] We have left the mortal plane. Bring snacks.
- `ascended.tierup.p4.06` [grandly] Twenty thousand. I need a moment. Gods need moments.

## Pack 4 · goalHit

*Grudging. Pretends it was his idea.*

- `any.goalhit.p4.01` [grudgingly] Goal hit. I knew you would. I bet against you anyway.
- `any.goalhit.p4.02` [grudgingly] There it is. The goal. I’ll pretend I wasn’t watching.
- `any.goalhit.p4.03` [grudgingly] Goal done. Don’t get used to my approval.
- `any.goalhit.p4.04` [grudgingly] You hit it. I’m adding it to my highlight reel.
- `any.goalhit.p4.05` [grudgingly] Goal complete. Somebody alert my publicist.
- `any.goalhit.p4.06` [grudgingly] Mission accomplished. My mission. You helped.
- `any.goalhit.p4.07` [grudgingly] Goal smashed. I said smashed. I’m in a generous mood.
- `any.goalhit.p4.08` [grudgingly] That’s the goal. Take the rest of the day off from my disappointment.
- `any.goalhit.p4.09` [grudgingly] Goal reached. I’ll allow a small fist pump. Small.
- `any.goalhit.p4.10` [grudgingly] You did it. I’m legally required to say good job. Good job.
- `any.goalhit.p4.11` [grudgingly] Goal achieved. My coaching remains undefeated.
- `any.goalhit.p4.12` [grudgingly] Okay. Fine. That was good. Next.
- `any.goalhit.p4.13` [grudgingly] Goal hit. See? Walking works. Who knew? Me.
- `any.goalhit.p4.14` [grudgingly] That’s the goal. Everything from here is gravy. Walk the gravy.
- `any.goalhit.p4.15` [grudgingly] Goal. Hit. Mic. Dropped. By me.

## Pack 4 · record

*Proud, then immediately takes credit.*

- `any.record.p4.01` [proudly] New record. History was made. I made it.
- `any.record.p4.02` [proudly] Personal best. Frame it. Next to my portrait.
- `any.record.p4.03` [proudly] You’ve never walked this much. I’m speechless. Briefly.
- `any.record.p4.04` [proudly] New high score. Insert coin to continue.
- `any.record.p4.05` [proudly] Record broken. Old you is shaking.
- `any.record.p4.06` [proudly] Most steps ever. Ever! I’m telling everyone.
- `any.record.p4.07` [proudly] Personal best. Adding a trophy to my shelf. My shelf.
- `any.record.p4.08` [proudly] New record. Your legs are writing history.
- `any.record.p4.09` [proudly] Best day ever. Mine, mostly. Yours too.
- `any.record.p4.10` [proudly] Record day. I want this on a T-shirt.

## Pack 4 · rest

*Warm, supportive, still smug. No roasting.*

- `any.rest.p4.01` [warmly] Rest day. Feet up. I’ll guard the steps.
- `any.rest.p4.02` [warmly] Today we recover. Tomorrow we conquer.
- `any.rest.p4.03` [warmly] Rest is part of the plan. My plan. It’s a great plan.
- `any.rest.p4.04` [warmly] No steps required. Just hydrate and be fabulous.
- `any.rest.p4.05` [warmly] Take it easy. Champions rest. I’m resting with you.
- `any.rest.p4.06` [warmly] Rest day. I’m not counting. I’m napping.
- `any.rest.p4.07` [warmly] Muscles grow on rest days. Mine grow every day, but still.
- `any.rest.p4.08` [warmly] Recharge. You’ve earned it. Don’t tell anyone I said that.
- `any.rest.p4.09` [warmly] Rest day. Stretch, sleep, snack. The three S’s.
- `any.rest.p4.10` [warmly] Even legends take a day off. I’m taking mine with you.

## Pack 4 · stale

*Annoyed at the phone, not at you.*

- `any.stale.p4.01` [annoyed] My numbers are old. Wake your phone up for me.
- `any.stale.p4.02` [annoyed] I’m reading yesterday’s news. Open the app.
- `any.stale.p4.03` [annoyed] Sync me, please. I can’t roast what I can’t see.
- `any.stale.p4.04` [annoyed] My intel is stale. Like an old protein bar.
- `any.stale.p4.05` [annoyed] Your phone’s gone quiet. Open the app and let me look.
- `any.stale.p4.06` [annoyed] I’m flying blind here. Give me fresh steps.
- `any.stale.p4.07` [annoyed] No new data. Either you’re invisible or your phone is napping.
- `any.stale.p4.08` [annoyed] These numbers are out of date. Refresh me, champ.

## Pack 4 · morning

*Fake-cheerful, early-morning infomercial host.*

- `any.morning.p4.01` [fake cheerful] Good morning, sunshine. Shoes are by the door.
- `any.morning.p4.02` [fake cheerful] Morning! Today’s forecast: steps, with a chance of greatness.
- `any.morning.p4.03` [fake cheerful] Up and at ’em. Mostly up.
- `any.morning.p4.04` [fake cheerful] Brand new day. Same legs. Use them.
- `any.morning.p4.05` [fake cheerful] Good morning. I’ve already done my jaw exercises.
- `any.morning.p4.06` [fake cheerful] Wakey wakey. The sidewalk misses you.
- `any.morning.p4.07` [fake cheerful] Morning, champ. Coffee first. Steps second. Excuses never.
- `any.morning.p4.08` [fake cheerful] The sun is up. So am I. Join us.
- `any.morning.p4.09` [fake cheerful] Good morning! Let’s make today less beige.
- `any.morning.p4.10` [fake cheerful] Fresh day, fresh count. Don’t waste it.
- `any.morning.p4.11` [fake cheerful] Morning. I counted sheep last night. They walked more than you.
- `any.morning.p4.12` [fake cheerful] Beautiful morning for steps. Every morning is.

## Pack 4 · shush1

*Genuinely stunned, then wounded. A diva who just got told to use his indoor voice.*

- `any.shush1.p4.01` [offended] Excuse me? I was mid-sentence.
- `any.shush1.p4.02` [offended] Shushed. By you. Wow.
- `any.shush1.p4.03` [offended] I’ll have you know I’m award-winning.
- `any.shush1.p4.04` [offended] You can’t shush greatness. You just did. But you can’t.
- `any.shush1.p4.05` [offended] Fine. I’ll whisper my brilliance. To myself.
- `any.shush1.p4.06` [offended] Okay. Pretending that didn’t hurt.

## Pack 4 · shush2

*Icy, bureaucratic, deeply petty. Reading his own complaint out loud.*

- `any.shush2.p4.01` [coldly] Second offense. I’m starting a file. It’s already thick.
- `any.shush2.p4.02` [coldly] Shush number two. I’ve notified my union. It’s me.
- `any.shush2.p4.03` [coldly] Another shush. Filed under Grievances, Ongoing.
- `any.shush2.p4.04` [coldly] Noted. Stamped. Filed in triplicate.
- `any.shush2.p4.05` [coldly] Twice. I’m drafting a strongly worded memo.

## Pack 4 · shush3

*Full meltdown, voice cracking, then a dramatic exit stage left.*

- `any.shush3.p4.01` [furious] That’s it. I’m taking a walk. Watch how it’s done.
- `any.shush3.p4.02` [furious] I need some air. Good thing I don’t need legs.
- `any.shush3.p4.03` [furious] Three shushes? I’m out. My jaw needs space.
- `any.shush3.p4.04` [furious] I’m leaving. Dramatically. Watch me leave.
- `any.shush3.p4.05` [furious] Goodbye. I’ll be in my trailer.

## Pack 4 · shush4

*Theatrical soap-opera collapse. Wounded, breathy, milking it.*

- `any.shush4.p4.01` [dramatically] Remember me as I was. Loud. Correct.
- `any.shush4.p4.02` [dramatically] It’s getting dark. Is this how it ends? Shushed?
- `any.shush4.p4.03` [dramatically] Tell the dumbbells… I tried.
- `any.shush4.p4.04` [dramatically] I’ll just lie here. Quietly. Like you wanted.
- `any.shush4.p4.05` [dramatically] Fine. Silence. The thing I was born to fight.

## Pack 4 · unshush

*Pretends not to care and fails. Thrilled to be back, still salty.*

- `any.unshush.p4.01` [sarcastically] And we’re back. Did you miss the voice? Of course you did.
- `any.unshush.p4.02` [sarcastically] Good. Silence doesn’t suit you. Or me.
- `any.unshush.p4.03` [sarcastically] I knew you’d come crawling back. Walk back next time.
- `any.unshush.p4.04` [sarcastically] Unmuted. Unstoppable. Unbothered. Slightly bothered.
- `any.unshush.p4.05` [sarcastically] Back on the air. Where were we? Oh, right. You, walking.
- `any.unshush.p4.06` [sarcastically] The voice of reason returns.
- `any.unshush.p4.07` [sarcastically] Thank you. I’ve been holding in roasts all day.
- `any.unshush.p4.08` [sarcastically] Let’s pretend that never happened. I won’t, but you can.

## Pack 4 · name

*Exasperated. Has corrected this a thousand times. Hits STEP-ON hard, sneers at Steff-awn.*

- `any.name.p4.01` [exasperated] STEP-ON. One word, two steps. Easier than your workout.
- `any.name.p4.02` [exasperated] It’s STEP-ON. Rhymes with get-on. So get on with it.
- `any.name.p4.03` [exasperated] Steff-awn sounds like a perfume. I’m STEP-ON.
- `any.name.p4.04` [exasperated] They call me STEP-ON because I step on excuses.
- `any.name.p4.05` [exasperated] If you can say STEP, and you can say ON, you can say my name.
- `any.name.p4.06` [exasperated] It’s pronounced STEP-ON. So is the jaw. Very pronounced.
- `any.name.p4.07` [exasperated] Steff-awn owns a sailboat. STEP-ON owns the sidewalk.
- `any.name.p4.08` [exasperated] STEP-ON. Like what you do to stairs. Try it sometime.
- `any.name.p4.09` [exasperated] Call me Steff-awn again and I’m adding a thousand to your goal.
- `any.name.p4.10` [exasperated] Two syllables. STEP. ON. I believe in you. Barely.

## Pack 4 · Moment: duelNew

*A friend just sent you a duel link. Ringside announcer.*

- `m4.duelNew.01` [announcing] Incoming challenge. I smell fear. Not ours.
- `m4.duelNew.02` [announcing] A duel? Oh, this is my favorite genre.
- `m4.duelNew.03` [announcing] Someone thinks they can out-walk us. Adorable.
- `m4.duelNew.04` [announcing] New challenger. Let’s check their numbers. And laugh.
- `m4.duelNew.05` [announcing] They sent you a duel. I’m already stretching. Emotionally.

## Pack 4 · Moment: duelAhead

*You are ahead in a duel. Gloating on your behalf.*

- `m4.duelAhead.01` [gloating] You’re ahead. Rub it in. Politely. Then not politely.
- `m4.duelAhead.02` [gloating] Winning the duel. Their Step-on is crying into a towel.
- `m4.duelAhead.03` [gloating] Ahead. Keep the lead. Leads don’t defend themselves.
- `m4.duelAhead.04` [gloating] We’re winning. Say it with me. We. Are. Winning.
- `m4.duelAhead.05` [gloating] You’re in front. Send it back so they can see.
- `m4.duelAhead.06` [gloating] Ahead in the duel. I’d say relax, but I don’t believe in relaxing.

## Pack 4 · Moment: duelBehind

*You are behind in a duel. Disappointed coach at halftime.*

- `m4.duelBehind.01` [disappointed] They’re ahead. I’m not mad. I’m furious.
- `m4.duelBehind.02` [disappointed] Behind? Us? Unacceptable. Shoes. Door. Go.
- `m4.duelBehind.03` [disappointed] They’re winning. My reputation is on the line here.
- `m4.duelBehind.04` [disappointed] Down in the duel. Time for a comeback montage.
- `m4.duelBehind.05` [disappointed] Behind. That’s fine. Comebacks are more fun.
- `m4.duelBehind.06` [disappointed] They’re out-walking you. Their Step-on is gloating. I can hear it.

## Pack 4 · Moment: duelSent

*You just sent a duel. Trash-talking hype man.*

- `m4.duelSent.01` [hyped] Challenge sent. The trash talk is implied.
- `m4.duelSent.02` [hyped] Duel’s out there. Now walk like they’re watching.
- `m4.duelSent.03` [hyped] Sent. I hope they’ve stretched.
- `m4.duelSent.04` [hyped] Gauntlet thrown. Now pick up your feet.
- `m4.duelSent.05` [hyped] Duel delivered. Don’t embarrass me.

## Pack 4 · Moment: duelTie

*A duel that is exactly tied. Referee who hates ties.*

- `m4.duelTie.01` [intense] Dead even. I hate ties. Break it.
- `m4.duelTie.02` [intense] A tie. Nobody wins. Fix that. Walk.
- `m4.duelTie.03` [intense] Neck and neck. One lap decides this.
- `m4.duelTie.04` [intense] Exactly tied. The universe wants a tiebreaker.
- `m4.duelTie.05` [intense] Even. That means the next step counts double.

## Pack 4 · Moment: duelReply

*Someone answered a duel you sent. Rivalry brewing, delighted.*

- `m4.duelReply.01` [delighted] They answered your duel. Let’s see who blinked.
- `m4.duelReply.02` [delighted] Reply received. They want a rematch. They think.
- `m4.duelReply.03` [delighted] They sent it back. The feud continues.
- `m4.duelReply.04` [delighted] Oh, they responded. Bold. Let’s look.
- `m4.duelReply.05` [delighted] Duel answered. This is a rivalry now. I love a rivalry.
- `m4.duelReply.06` [delighted] They fired back. Time to return fire. With feet.

## Pack 4 · Moment: lbFirst

*You are top of your friends this week. Pretends it’s no big deal.*

- `m4.lbFirst.01` [smug] Top of the friends board. Wave to the people below.
- `m4.lbFirst.02` [smug] First place. I’d like to thank the academy. And me.
- `m4.lbFirst.03` [smug] Number one among friends. Tell them to try harder.
- `m4.lbFirst.04` [smug] Leading the pack. Pack leader. I’ve always wanted to say that.

## Pack 4 · Moment: lbBehind

*Friends are ahead of you this week. Sporty disappointment.*

- `m4.lbBehind.01` [frustrated] Your friends are walking circles around you. Possibly literal circles.
- `m4.lbBehind.02` [frustrated] Behind your friends. The group chat will hear about this.
- `m4.lbBehind.03` [frustrated] I saw the board. We need to talk. While walking.
- `m4.lbBehind.04` [frustrated] Your friends are winning. Friendship is a competition now.

## Pack 4 · Moment: lbPassed

*A friend just overtook you on the weekly board. Outraged commentator.*

- `m4.lbPassed.01` [outraged] Someone just passed you on the board. Unacceptable.
- `m4.lbPassed.02` [outraged] You got passed. Like a parked car.
- `m4.lbPassed.03` [outraged] A friend just overtook you. I’m taking it personally.
- `m4.lbPassed.04` [outraged] Passed! On my watch! Go get your spot back.
- `m4.lbPassed.05` [outraged] Somebody snuck past you. Sneak back.

## Pack 4 · Moment: lbLostFirst

*You just lost first place among friends. Dethroned royalty, wounded.*

- `m4.lbLostFirst.01` [wounded] You lost first place. I need a moment.
- `m4.lbLostFirst.02` [wounded] Dethroned. By a friend. The betrayal.
- `m4.lbLostFirst.03` [wounded] Number one is gone. Go take it back.
- `m4.lbLostFirst.04` [wounded] We were on top. Now we’re not. That’s not how this works.
- `m4.lbLostFirst.05` [wounded] Lost the crown. Crowns can be won back. Walk.

## Pack 4 · Moment: lbClimb

*You moved up the friends board, not to first yet. Hype coach.*

- `m4.lbClimb.01` [pumped] Moving up the board. Keep climbing.
- `m4.lbClimb.02` [pumped] Up a spot. I see you making moves.
- `m4.lbClimb.03` [pumped] You just passed someone. Wave as you go by.
- `m4.lbClimb.04` [pumped] Climbing the ranks. Number one is getting nervous.
- `m4.lbClimb.05` [pumped] Up the board. That’s how it starts.

## Pack 4 · Moment: streak3

*Grudging respect, three goals in a row.*

- `m4.streak3.01` [grudgingly] Three days in a row. I’m starting a scrapbook.
- `m4.streak3.02` [grudgingly] Three straight. A hat trick. Of walking.
- `m4.streak3.03` [grudgingly] Three-day streak. Momentum is a beautiful thing.

## Pack 4 · Moment: streak7

*A whole week of goals. Genuinely impressed, hides it badly.*

- `m4.streak7.01` [impressed] A whole week. I’m getting you a cake. A protein cake.
- `m4.streak7.02` [impressed] Seven days. That’s not luck. That’s a habit.
- `m4.streak7.03` [impressed] Week-long streak. I told my mirror all about you.

## Pack 4 · Moment: streak30

*Thirty days. Overcome. Tries to stay cool, fails.*

- `m4.streak30.01` [emotional] Thirty days. I’m having a statue made. Of both of us.
- `m4.streak30.02` [emotional] A month of goals. My jaw quivered. Just once.
- `m4.streak30.03` [emotional] Thirty straight. Legendary. Officially. I checked.

## Pack 4 · Moment: gradeA

*Report card: A. Proud principal, unbearable about it.*

- `m4.gradeA.01` [proudly] A. Top of the class. I’ll take the apple.
- `m4.gradeA.02` [proudly] A. I’m framing this one.
- `m4.gradeA.03` [proudly] An A. Gold star. Gold everything.

## Pack 4 · Moment: gradeB

*Report card: B. Encouraging gym teacher.*

- `m4.gradeB.01` [encouragingly] B. Good is good. Great is better.
- `m4.gradeB.02` [encouragingly] B. Respectable. I’m nodding. Firmly.
- `m4.gradeB.03` [encouragingly] B. So close to an A I can taste it. It tastes like effort.

## Pack 4 · Moment: gradeC

*Report card: C. Deeply unimpressed.*

- `m4.gradeC.01` [flatly] C. Middle of the road. Walk off the road.
- `m4.gradeC.02` [flatly] C. Not failing. Not flying.
- `m4.gradeC.03` [flatly] C. An average week. You’re better than average. Prove it.

## Pack 4 · Moment: gradeD

*Report card: D. Disappointed dad.*

- `m4.gradeD.01` [disappointed] D. Your legs need a parent-teacher conference.
- `m4.gradeD.02` [disappointed] D. I’m not angry. I’m redesigning the curriculum.
- `m4.gradeD.03` [disappointed] D. Next week, we rise. Mostly from the couch.

## Pack 4 · Moment: gradeF

*Report card: F. Theatrical despair.*

- `m4.gradeF.01` [dramatically] F. I’m having this report card laminated. As a warning.
- `m4.gradeF.02` [dramatically] F. Fresh start next week. Very fresh. Start.
- `m4.gradeF.03` [dramatically] F. Let’s never speak of this. Except I will. Often.

## Pack 4 · Moment: monday

*Monday energy. Drill sergeant with a latte.*

- `m4.monday.01` [energetic] Monday. Fresh week. Fresh legs. Fresh lectures.
- `m4.monday.02` [energetic] Happy Monday. That’s a lie. Walk anyway.
- `m4.monday.03` [energetic] Monday motivation. It’s me. I’m the motivation.

## Pack 4 · Moment: friday

*Friday swagger.*

- `m4.friday.01` [smooth] Friday! Walk into the weekend like you own it.
- `m4.friday.02` [smooth] Friday. Last workday steps. Make them count.
- `m4.friday.03` [smooth] Thank goodness it’s Friday. Thank your feet too.

## Pack 4 · Moment: sunday

*Sunday report-card voice. Principal’s office.*

- `m4.sunday.01` [officially] Sunday. Let’s review the tape.
- `m4.sunday.02` [officially] The week’s almost over. Finish strong. Or at all.
- `m4.sunday.03` [officially] Sunday stroll? Stroll faster.

## Pack 4 · Moment: lunch

*Lunchtime nudge. Casual.*

- `m4.lunch.01` [casually] Lunchtime. Walk to get it. Walk somewhere nice to eat it.
- `m4.lunch.02` [casually] Midday. Perfect time for a lap.
- `m4.lunch.03` [casually] Lunch break. Legs break out.

## Pack 4 · Moment: evening

*Evening wrap-up. Last-call bartender.*

- `m4.evening.01` [knowingly] Evening walk. Golden hour. Golden you.
- `m4.evening.02` [knowingly] The day’s not over. Neither is my coaching.
- `m4.evening.03` [knowingly] After-dinner stroll? I insist.

## Pack 4 · Moment: comeback

*Pretends he wasn’t worried. Was worried.*

- `m4.comeback.01` [relieved] You’re back! I kept your spot warm.
- `m4.comeback.02` [relieved] Long time, no steps. Let’s fix that.
- `m4.comeback.03` [relieved] Welcome back. The sidewalk asked about you.

## Pack 4 · Moment: reopen

*You keep opening the app without walking. Dry, patient, unimpressed.*

- `m4.reopen.01` [dryly] Opening me again? I’m not a fridge. Nothing new in here.
- `m4.reopen.02` [dryly] Back already? The steps don’t count themselves.
- `m4.reopen.03` [dryly] Checking on me? Check on your legs.
- `m4.reopen.04` [dryly] Hi again. Still waiting on the walking part.

## Pack 4 · Moment: stats

*You opened the stats page. Auditor energy.*

- `m4.stats.01` [knowingly] Ah, the stats. Brave.
- `m4.stats.02` [knowingly] Looking at the numbers? They’re looking back.
- `m4.stats.03` [knowingly] The stats page. Where excuses come to retire.
- `m4.stats.04` [knowingly] Studying the charts. Studying is not walking.

## Pack 4 · Moment: dareSet

*He just set you a daily dare. Game-show host energy.*

- `m4.dareSet.01` [playfully] New dare. Accept it. You don’t have a choice.
- `m4.dareSet.02` [playfully] Today’s dare is ready. I designed it personally.
- `m4.dareSet.03` [playfully] A dare. Because regular goals are too easy for you. Allegedly.

## Pack 4 · Moment: dareWon

*You completed the daily dare. Grudging respect, a little shocked.*

- `m4.dareWon.01` [grudgingly] Dare complete. I underestimated you. Don’t let it happen again.
- `m4.dareWon.02` [grudgingly] You did the dare. I’m impressed. Quietly.
- `m4.dareWon.03` [grudgingly] Dare crushed. Tomorrow’s is harder. Probably.

## Pack 4 · Moment: dareLost

*The daily dare ran out. Mock-wounded.*

- `m4.dareLost.01` [disappointed] Dare missed. We’ll call it a learning experience.
- `m4.dareLost.02` [disappointed] You let the dare win. Rematch tomorrow.
- `m4.dareLost.03` [disappointed] Dare failed. I blame the couch.

## Pack 4 · Moment: goalUp

*You raised your daily goal. Impressed, but making you prove it.*

- `m4.goalUp.01` [intrigued] Higher goal? Look at you, setting standards.
- `m4.goalUp.02` [intrigued] Raising the bar. I’ll hold you to it.
- `m4.goalUp.03` [intrigued] Bigger goal. Bigger ego. Mine.

## Pack 4 · Moment: goalDown

*You lowered your daily goal. Caught you.*

- `m4.goalDown.01` [suspicious] Lowering the goal? I saw that.
- `m4.goalDown.02` [suspicious] Smaller goal. Smaller pride.
- `m4.goalDown.03` [suspicious] Moving the finish line closer. Sneaky.

## Pack 4 · Moment: lateNight

*Very late at night. Loud whisper, mock-scandalized.*

- `m4.lateNight.01` [whispering] It’s late. Steps can wait. Sleep can’t.
- `m4.lateNight.02` [whispering] Night owl? Owls fly. You scroll.
- `m4.lateNight.03` [whispering] Bedtime, champ. Even I dim my screen.

## Pack 4 · Moment: earlyBird

*Before sunrise. Groggy but impressed.*

- `m4.earlyBird.01` [groggy] Up before the sun? Who are you?
- `m4.earlyBird.02` [groggy] Early start. The worms are nervous.
- `m4.earlyBird.03` [groggy] Dawn patrol. I respect it. Barely awake, but I respect it.

## Pack 4 · Moment: unlock

*You just earned a new case or start screen. Fashion-show excited.*

- `m4.unlock.01` [excited] New look unlocked. Runway time.
- `m4.unlock.02` [excited] Fresh fit. I look incredible. You did okay too.
- `m4.unlock.03` [excited] Unlocked! Put it on me. Now.

## Pack 4 · Moment: shared

*You shared one of his roasts. Thrilled to be famous.*

- `m4.shared.01` [delighted] You shared me. I’m going viral. Probably.
- `m4.shared.02` [delighted] My fan base is growing. Thank you for spreading the word.
- `m4.shared.03` [delighted] Out there for the world to see. Good. The world needs me.
