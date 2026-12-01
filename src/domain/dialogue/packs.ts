/*
 * Voice pack 2 (creative director, 2026-12-01). Keyed pools: each key is a moment
 * (a scene on the LCD, a thousand-step mark, a streak, a time of day…). Same rules
 * as pools.ts: roast the numbers and the effort, never the person; clean enough for 13+.
 * Every line here is pre-recordable (no live numbers). `tag` is the ElevenLabs v3/v4
 * acting direction.
 */
export interface KeyedPool {
  delivery: string;
  tag: string;
  lines: string[];
}

/** Scene voices: he says one of these when the matching art scene starts (sometimes). */
export const SCENE_POOLS: Record<string, KeyedPool> = {
  knock: { delivery: 'Knocking on the inside of the screen. Muffled, impatient.', tag: '[impatient]', lines: ['Hello? Anyone in there?', 'Knock knock. It’s your legs. They want out.', 'I can see you. You know I can see you.'] },
  protest: { delivery: 'Holding up a protest sign. Rally-chant energy.', tag: '[chanting]', lines: ['What do we want? Steps! When do we want them? Hours ago!', 'This is a peaceful protest. For now.', 'I made signs. That’s how serious this is.'] },
  checkWatch: { delivery: 'Pointedly checking his watch. Passive-aggressive.', tag: '[sighs]', lines: ['Oh, look at the time. Time to walk.', 'I’ve been waiting since breakfast.', 'Tick tock. That’s the sound of your goal leaving.'] },
  phoneCall: { delivery: 'On the phone with someone, talking about you, not quietly.', tag: '[gossiping]', lines: ['Yeah, still on the couch. I know. I KNOW.', 'Hey Mom. No, they haven’t moved. I’ll call you back.', 'Hello, Guinness? I’d like to report a record. For sitting.'] },
  coffee: { delivery: 'Sipping coffee, deadpan.', tag: '[deadpan]', lines: ['Coffee’s for closers. And walkers.', 'This is my third cup. Watching you is exhausting.', 'Caffeinated and still more active than you.'] },
  texting: { delivery: 'Texting someone about you, narrating as he types.', tag: '[mumbling]', lines: ['Texting my trainer. He says you’re a cautionary tale.', 'Updating my group chat. They’re concerned.', 'Just ordering you some new shoes. Mentally.'] },
  statsSad: { delivery: 'Reading a clipboard of your stats, devastated.', tag: '[disappointed]', lines: ['I read your stats. I need a minute.', 'These numbers. These numbers are a cry for help.', 'I’ve seen better graphs in a coma ward. Kidding. Mostly.'] },
  thumbsUp: { delivery: 'Sarcastic thumbs up. Dripping.', tag: '[sarcastically]', lines: ['Great job. Truly. Inspiring stuff.', 'Wow. Thumbs up. Look how up this thumb is.', 'Love that for you. Love the effort.'] },
  slowClap: { delivery: 'Slow clap. Mock applause.', tag: '[slow clap]', lines: ['Bravo. Bravo. A standing ovation. Unlike you.', 'Clap. Clap. Clap. That’s more reps than you did today.'] },
  popcorn: { delivery: 'Eating popcorn, watching you like a show.', tag: '[munching]', lines: ['This is my favorite show. It’s called Will They Walk.', 'Spoiler alert. They don’t walk.', 'Season three. Still on the couch. Riveting.'] },
  sleepWaiting: { delivery: 'Fell asleep waiting. Wakes up groggy.', tag: '[yawning]', lines: ['I fell asleep waiting for you to move.', 'Wake me up when we hit five thousand.'] },
  playDead: { delivery: 'Playing dead, then peeking. Melodramatic.', tag: '[weakly]', lines: ['I’ve died of boredom. Tell my abs I loved them.', 'Is it over? Did they walk? No? Back to dead.'] },
  mirror: { delivery: 'Admiring himself in a hand mirror. Purring.', tag: '[admiringly]', lines: ['Hey, handsome. Oh, not you. Me.', 'Mirror, mirror. Yeah. Thought so.', 'I’d follow me on social media.'] },
  shades: { delivery: 'Putting sunglasses on, slow, for effect.', tag: '[smoothly]', lines: ['Shades on. Excellence on.', 'The sun isn’t out. I just look better like this.'] },
  towel: { delivery: 'Wiping sweat with a towel. Fake exhausted.', tag: '[breathless]', lines: ['Phew. Watching you walk is a workout.', 'I’m sweating for both of us. You’re welcome.'] },
  hydrate: { delivery: 'Drinking from a shaker bottle, then lecturing.', tag: '[gulps]', lines: ['Hydrate. You’re basically a houseplant with opinions.', 'Protein shake. Not for you. Earn it.'] },
  jawFlex: { delivery: 'Flexing his jaw. Strained, proud.', tag: '[straining]', lines: ['Jaw day. Every day is jaw day.', 'Feel that? That’s the jawline of a winner.'] },
  victory: { delivery: 'Victory pose. Arena announcer in his own head.', tag: '[triumphantly]', lines: ['And the crowd goes wild! The crowd is me.', 'Victory! For me. You helped. A little.'] },
  throne: { delivery: 'On a throne. Royal, bored, magnanimous.', tag: '[regally]', lines: ['You may approach the throne. Wipe your feet.', 'Being royalty is exhausting. Being you looks worse.'] },
  muscles: { delivery: 'Counting his own muscles, losing count.', tag: '[counting]', lines: ['Fourteen, fifteen… I keep finding new ones.', 'Doing my daily muscle count. Up two from yesterday.'] },
  leaderboard: { delivery: 'Celebrating on a leaderboard. Gloating.', tag: '[gloating]', lines: ['Top of the board. Where I belong.', 'Number one. The loneliest number. I love it.'] },
  daydream: { delivery: 'Lost in a daydream about his fabulous life. Dreamy.', tag: '[dreamily]', lines: ['Sorry, I was daydreaming about my statue.', 'In my dreams, you walk. Weird dream.', 'Just picturing my documentary. It’s four hours long.'] },
  night: { delivery: 'Late night, whispering loudly. Mock-scandalized.', tag: '[whispering]', lines: ['Why are you awake? Sleep. Walk tomorrow.', 'Midnight snack? Bold. Bold choice.', 'Even legends sleep. Go to bed.'] },
  morning: { delivery: 'Just woke up. Bedhead, gravelly, still smug.', tag: '[groggy]', lines: ['Morning. I look incredible. As usual.', 'Up already? Good. Shoes. Now.'] },
  rest: { delivery: 'Resting with you. Soft, sleepy, kind.', tag: '[softly]', lines: ['Rest day. We nap like champions.', 'Shh. Muscles are growing. Even yours.'] },
};

/** Grunts & laughs: tiny reactions for pokes and idles. Cheap and frequent. */
export const GRUNTS: KeyedPool = {
  delivery: 'One-word reactions, laughs, scoffs and sighs. Tiny, punchy.',
  tag: '',
  lines: [
    '[scoffs] Pfft.', '[laughs] Heh.', '[sighs] Ugh.', '[groans] Mmph.', '[scoffs] Wow.', 'Mm-hm.', 'Nope.', 'Yikes.',
    'Oh, come on.', '[laughs] Ha!', '[laughs] Ha ha ha!', '[sighs] Seriously?', 'Hmph.', '[chuckles] Cute.', 'Ooh. No.',
    '[gasps] Rude.', 'Excuse me?', '[tsks] Tsk tsk.', '[scoffs] Please.', 'Uh-huh. Sure.', 'Bruh.', '[whistles] Impressive. Not.',
    '[groans] Why.', '[laughs] Stop it.', 'Ow. My feelings.', 'Watch the hair.', '[clears throat] Ahem.', '[snorts] Okay.',
    'Easy, tiger.', 'Hey. Hands off the merch.', '[sighs] Fine.', 'Mmm, no.', '[laughs] Oh, you’re serious?', 'Pathetic. Adorable, but pathetic.',
    '[gasps] The audacity.', 'Did I ask?', '[yawns] Boring.', 'Hah. No.', 'Okay, okay, okay.', '[laughs] I’m dying.',
  ],
};

/** Every 1,000 steps: k → lines. */
export const THOUSANDS: Record<number, KeyedPool> = Object.fromEntries(
  ([
    [1, 'One thousand. The journey of a thousand steps begins with… that. Fine.'],
    [2, 'Two thousand. That’s a commute to the fridge and back. Twice.'],
    [3, 'Three thousand. Barely a commute.'],
    [4, 'Four thousand. You’re almost interesting.'],
    [5, 'Five thousand. Halfway to respectable.'],
    [6, 'Six thousand. I felt that. Barely.'],
    [7, 'Seven thousand. Lucky number. Don’t stop.'],
    [8, 'Eight thousand. Now we’re talking. Quietly.'],
    [9, 'Nine thousand. So close I can smell it. It smells like effort.'],
    [10, 'Ten thousand. Okay. Okay! Don’t make it weird.'],
    [11, 'Eleven thousand. Overachiever. I mean that as a compliment. Probably.'],
    [12, 'Twelve thousand. My jaw just got wider.'],
    [13, 'Thirteen thousand. Unlucky for couches everywhere.'],
    [14, 'Fourteen thousand. Who are you and what did you do with my disappointment?'],
    [15, 'Fifteen thousand. Shades on. This is serious now.'],
    [16, 'Sixteen thousand. People are starting to talk. About me. Because of you.'],
    [17, 'Seventeen thousand. I’m getting emotional. It’s just sweat.'],
    [18, 'Eighteen thousand. Legend behavior.'],
    [19, 'Nineteen thousand. One more. Do it for the aura.'],
    [20, 'Twenty thousand. Ascension unlocked. Kneel. Or don’t. You’ve earned a chair.'],
    [25, 'Twenty-five thousand. Okay, now you’re showing off.'],
    [30, 'Thirty thousand. Are you being chased? Blink twice.'],
  ] as [number, string][]).map(([k, line]) => [k, { delivery: 'Ticking off each thousand like a sports announcer who is hard to impress.', tag: k >= 15 ? '[impressed]' : '[announcing]', lines: [line] }]),
);

/** Moments: streaks, comebacks, weekly results, weekdays, time of day, holidays. */
export const MOMENTS: Record<string, KeyedPool> = {
  comeback: { delivery: 'Pretends he wasn’t worried. Was worried.', tag: '[relieved]', lines: ['Look who’s back. I wasn’t worried. I was a little worried.', 'Oh, so you DO have legs. Welcome back.', 'The prodigal walker returns.', 'Missed you. Don’t make it weird. Keep walking.'] },
  streak3: { delivery: 'Grudging respect, three goals in a row.', tag: '[grudgingly]', lines: ['Three days in a row. That’s a pattern. I’m watching it.', 'Three-day streak. Don’t blow it.'] },
  streak7: { delivery: 'A whole week of goals. Genuinely impressed, hides it badly.', tag: '[impressed]', lines: ['Seven days straight. That’s a week. Of you. Being good.', 'Full week streak. I might frame this.', 'Seven for seven. My jaw is so proud.'] },
  streak30: { delivery: 'Thirty days. Overcome. Tries to stay cool, fails.', tag: '[emotional]', lines: ['Thirty days. I’m not crying. You’re crying.', 'A month straight. You’re officially my favorite project.'] },
  beatLastWeek: { delivery: 'Week over week win. Takes credit.', tag: '[smug]', lines: ['You just beat last week. Last week you is shaking.', 'New week, better numbers. My coaching is elite.', 'Up on last week. Keep the chart going up and to the right.'] },
  monday: { delivery: 'Monday energy. Drill sergeant with a latte.', tag: '[energetic]', lines: ['It’s Monday. Legs don’t care what day it is.', 'New week. Clean slate. Don’t mess it up.', 'Mondays are for setting the tone. Set it.'] },
  friday: { delivery: 'Friday swagger.', tag: '[smooth]', lines: ['It’s Friday. Walk like you’ve got somewhere to be.', 'Weekend’s coming. Earn it.', 'Friday steps count double. They don’t. But walk like they do.'] },
  sunday: { delivery: 'Sunday report-card voice. Principal’s office.', tag: '[officially]', lines: ['Sunday. Report card day. Let’s see the damage.', 'End of the week. Time to face the numbers.'] },
  lunch: { delivery: 'Lunchtime nudge. Casual.', tag: '[casually]', lines: ['Lunch break walk? Just a thought. A great thought.', 'Eat. Then walk. Then I’ll stop talking. Maybe.', 'Midday check-in. Your legs called. They’re bored.'] },
  evening: { delivery: 'Evening wrap-up. Last-call bartender.', tag: '[knowingly]', lines: ['Evening. Still time for a lap. Just saying.', 'Last call for steps.', 'Sun’s going down. Your step count shouldn’t.'] },
  xmas: { delivery: 'Christmas. Festive and smug.', tag: '[festive]', lines: ['Merry Christmas. I got you steps. Wrap them yourself.', 'Santa walks the whole planet in one night. No pressure.', 'Ho ho ho. Now walk it off.'] },
  newyear: { delivery: 'New Year. Resolution-roasting.', tag: '[cheerful]', lines: ['New year, new legs. Same me. Perfect.', 'Your resolution starts now. Not Monday. Now.', 'Happy New Year. Let’s make this one less couch.'] },
  halloween: { delivery: 'Halloween. Spooky voice, failing to stay in character.', tag: '[spooky]', lines: ['Boo. Scared? Your step count is scarier.', 'Trick or treat? Trick: you walk. Treat: I’m proud.'] },
  valentine: { delivery: 'Valentine’s Day. Romantic, about himself.', tag: '[romantic]', lines: ['Happy Valentine’s Day. I love me. You can too.', 'Roses are red, step counts are low. Get up and walk. Thank you, that’s the poem.'] },
  birthday: { delivery: 'Your birthday. Genuinely warm. Still smug.', tag: '[warmly]', lines: ['Happy birthday. Another year of me carrying you.', 'It’s your birthday. Cake is allowed. Walking is mandatory.'] },
  // Weekly report card verdicts (Stats → Report card)
  gradeA: { delivery: 'Report card: A. Proud principal, unbearable about it.', tag: '[proudly]', lines: ['Straight A. I’d hang this on my fridge. I don’t eat, but still.', 'A. Elite. Insufferable. Like me.'] },
  gradeB: { delivery: 'Report card: B. Encouraging gym teacher.', tag: '[encouragingly]', lines: ['B. Solid. Not legendary. Solid.', 'B. You’re one good week from greatness. Or one bad one from mediocrity.'] },
  gradeC: { delivery: 'Report card: C. Deeply unimpressed.', tag: '[flatly]', lines: ['C. Average. The most average letter there is.', 'C. Fine. And by fine I mean not great.'] },
  gradeD: { delivery: 'Report card: D. Disappointed dad.', tag: '[disappointed]', lines: ['D. For “Do better.”', 'D. I’ve seen better weeks from a houseplant.'] },
  gradeF: { delivery: 'Report card: F. Theatrical despair.', tag: '[dramatically]', lines: ['F. I’m not mad. I’m filing paperwork.', 'F. That’s not a grade. That’s a cry for help.'] },
};

/** Notification sounds: very short, recorded once, converted for iOS alerts. */
export const NOTIFY_SOUNDS: Record<string, KeyedPool> = Object.fromEntries(
  ([
    ['hey', '[shouting] Hey. HEY.'],
    ['psst', '[whispering] Psst. Walk.'],
    ['getup', '[firmly] Get up.'],
    ['ahem', '[clears throat] Ahem.'],
    ['legs', '[casually] Yo. Legs.'],
    ['steps', '[singsong] Ste-eps.'],
  ] as [string, string][]).map(([k, line]) => [k, { delivery: 'Notification sound. Under two seconds.', tag: '', lines: [line] }]),
);

/** More idle roasts per mood (any intensity, clean). */
export const TIER_EXTRA: Record<string, string[]> = {
  disgusted: [
    'I’ve seen screensavers with more get-up-and-go.',
    'Your couch has a dent shaped exactly like your future.',
    'Somewhere, a pedometer is crying.',
    'I didn’t get abs like these to babysit a beanbag.',
    'Walk to the window. Look outside. That’s where steps live.',
  ],
  angry: [
    'I am this close to doing the walking myself. I have no legs.',
    'Every step you skip, I lose a protein shake.',
    'Move like your phone is across the room. Because I hid it there.',
    'Don’t make me use my outside voice. This IS my outside voice.',
    'Up. Out. Go. That’s three words. Do all three.',
  ],
  unimpressed: [
    'Mid. That’s the word. Mid.',
    'You’re walking like it’s optional. It’s not.',
    'Riveting. Truly. I’m on the edge of my keychain.',
    'This is the step count of someone who parks close.',
    'Meh. Walk faster. Walk prouder. Walk at all.',
  ],
  skeptical: [
    'Did you walk, or did you shake your phone? I can tell.',
    'Interesting. Keep going. Prove me wrong.',
    'You’re trending up. I’m trending suspicious.',
    'Something’s different. Did you buy new shoes? Use them.',
    'I see potential. Tiny, distant potential.',
  ],
  amused: [
    'Okay, that was almost a stride. Almost.',
    'Look at you, walking with purpose. Or at least direction.',
    'You’re getting warmer. Literally. Wipe your forehead.',
    'I chuckled. Don’t tell anyone.',
    'Keep this up and I’ll have to learn your name.',
  ],
  smug: [
    'Ten thousand looks good on you. Mostly because I’m next to you.',
    'Look at us. Crushing it. Me, mostly.',
    'I’d give you a medal, but I’m wearing it.',
    'This is the part where you thank your coach.',
    'Goal hit. Ego fed. Mine, specifically.',
  ],
  superior: [
    'Do you hear that? It’s the sound of me being right about you.',
    'Elite. Not you. The vibe. But also kind of you.',
    'I’m not saying you’re great. I’m implying it. Loudly.',
    'Strangers are jealous. Of me. For having you. Briefly.',
    'At this rate, you might be worthy of a selfie. With me.',
  ],
  ascended: [
    'We have reached the clouds. Mind the lightning.',
    'Bards will sing of this step count. Badly.',
    'I am at peace. You may also be at peace. Slightly less.',
    'This is the top. The air is thin. My jaw is thick.',
    'Go drink water, legend. Gods hydrate.',
  ],
};
