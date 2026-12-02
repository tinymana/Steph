import type { MoodId } from '../mood';

/*
 * STEPHON line pools (STEPHON_PERSONALITY.md). Rules:
 *  - Roast the numbers and the effort. Never body, looks, age, health, identity.
 *  - {placeholders} are filled only from real values; lines missing a value are skipped.
 *  - Profanity only in `savage`.
 *  - Lines without placeholders are exported to docs/VOICE_SCRIPT.csv for voice
 *    recording; the app plays /voice/<id>.mp3 when that file exists.
 */

export type Intensity = 'mild' | 'standard' | 'savage';
export type DialogueEvent =
  | 'idle' | 'tap' | 'tierUp' | 'goalHit' | 'record' | 'rest' | 'stale' | 'morning'
  // SHHH! (GAME_DESIGN §3.4): he always gets the last word, then sulks.
  | 'shush1' | 'shush2' | 'shush3' | 'shush4' | 'unshush' | 'sulk'
  // Running gag: it's STEP-ON, not Steff-awn. He corrects you constantly.
  | 'name'
  // Notifications (text only): escalating nags when behind pace, and "you didn't open the app today".
  | 'nag1' | 'nag2' | 'nag3' | 'absent'
  // Voice pack 2 (keyed pools in packs.ts): pick with `key`.
  | 'scene' | 'grunt' | 'thousand' | 'moment' | 'notify';

/** Lines shown while he's shushed are text only: he is, technically, being quiet. */
export const SILENT_EVENTS: readonly DialogueEvent[] = ['sulk', 'nag1', 'nag2', 'nag3', 'absent'];

interface TierPool {
  /** Voice direction for actors / TTS. */
  delivery: string;
  idle: Record<Intensity, string[]>;
  tap: string[];
  tierUp: string[];
}

export const TIER_POOLS: Record<MoodId, TierPool> = {
  disgusted: {
    delivery: 'Appalled, low and slow. Like he just smelled your step count.',
    idle: {
      mild: ['Hey. Legs. Remember them?', '{steps} steps. Bold strategy.', 'We could go outside. Just an idea.', 'The door is right there. I believe in the door.'],
      standard: [
        'Are your legs decorative?',
        '{steps} steps. I’ve blinked more than that.',
        'Is the floor lava, or are you just like this?',
        'Your step count has the energy of a screensaver.',
        'I’m not angry. I’m just looking for a new host.',
        'Just checking. Are we a houseplant now?',
        'Even the couch is asking for some alone time.',
      ],
      savage: [
        '{steps} steps? Are your legs on airplane mode?',
        'I’ve seen parked cars with more mileage.',
        'Get up. I’m begging. Men like me don’t beg.',
        'Holy hell. {steps}. Did you retire?',
        'Your legs filed a missing persons report. On themselves.',
      ],
    },
    tap: ['Don’t poke me. Poke the sidewalk.', 'Touching the screen isn’t cardio.', 'That’s the most you’ve moved all day, isn’t it.', 'Fingers: active. Legs: missing.'],
    tierUp: [],
  },
  angry: {
    delivery: 'Loud, betrayed drill sergeant who also does skincare.',
    idle: {
      mild: ['Pick it up a little, champ.', '{steps}. You can do better. I believe it. Mostly.', 'Walk now. Complain later.', 'Little faster. Little prouder.'],
      standard: [
        'I’ve seen Roombas with more ambition.',
        '{steps} steps. A Roomba would’ve lapped you twice.',
        'My jaw is clenched. Not from flexing. From you.',
        '{toNext} more to Unimpressed. That’s me being generous.',
        'You walk like you’re waiting for permission.',
        'This is a step counter, not a step suggestion box.',
      ],
      savage: [
        '{steps} steps. What the hell was that?',
        'I’m one lap of the kitchen away from quitting.',
        'Move your ass. Respectfully.',
        'Even my battery icon is disappointed in you.',
      ],
    },
    tap: ['Hey. HEY. Eyes on the pavement.', 'I said WALK. Not TAP.', 'Poke me again and I’m telling the leaderboard.'],
    tierUp: ['I’ve seen Roombas with more ambition.', 'One thousand steps. The Roomba remains unimpressed.'],
  },
  unimpressed: {
    delivery: 'Bored, flat, barely looking up from his phone.',
    idle: {
      mild: ['Steady. Slow. Steady.', '{steps}. It’s a start.', 'Not bad for a Tuesday. Even if it isn’t Tuesday.'],
      standard: [
        'Big day at the mailbox?',
        '{steps}. The fridge-to-couch circuit is not a route.',
        'I’m not saying it’s bad. I’m saying it’s beige.',
        'Halfway to respectable. Halfway.',
        '{toNext} steps until I start pretending to care.',
        'You’re walking like it’s a group project.',
      ],
      savage: ['{steps} steps. Riveting. Truly.', 'Big day at the mailbox? Did it fight back?', 'Hell of a commute from the bed.'],
    },
    tap: ['Mm.', 'Yes. You’ve found the screen.', 'Wow. Tapping. Elite.'],
    tierUp: ['Big day at the mailbox?', 'Two thousand five hundred. The mailbox is impressed. I’m not.'],
  },
  skeptical: {
    delivery: 'Suspicious detective. One eyebrow doing all the work.',
    idle: {
      mild: ['Okay. I see you.', '{steps}. Keep it rolling.', 'Not terrible. Keep going.'],
      standard: [
        'Was that a warm-up?',
        '{steps}. Did you shake the phone? Be honest.',
        'Suspicious. You almost look like you tried.',
        'I’m reviewing the footage.',
        '{toNext} more and I’ll consider being amused.',
        'Five thousand is where legends start. Not where they stop.',
      ],
      savage: ['Was that a warm-up, or are we done already? Christ.', '{steps}. Did a dog walk you?', 'Half a day’s work. Half.'],
    },
    tap: ['Prove it.', 'Hm. Suspicious tapping.', 'Show me {toNext} more and we’ll talk.'],
    tierUp: ['Was that a warm-up?', 'Five thousand. Statistically, this could be an accident.'],
  },
  amused: {
    delivery: 'Laughing at you, slightly with you. Smirk you can hear.',
    idle: {
      mild: ['Look at you go.', '{steps}! Getting there.', 'Nice pace. Don’t let it go to your head.'],
      standard: [
        'Look at you. Almost ambulatory.',
        '{steps}. I chuckled. Don’t make it weird.',
        'We’re close to something. Not greatness. Something.',
        '{toNext} to Smug. My smug, not yours.',
        'You’re walking like someone who owns a foam roller.',
        'I’d high-five you, but I’m a keychain.',
      ],
      savage: ['Look at you. Almost a functioning adult.', '{steps}. Damn. Almost useful.', 'I laughed. At you, but still.'],
    },
    tap: ['Heh.', 'Careful. I might start liking you.', 'Keep walking, sunshine.'],
    tierUp: ['Look at you. Almost ambulatory.', 'Seven thousand five hundred. I laughed out loud. Against my will.'],
  },
  smug: {
    delivery: 'Infomercial confidence. Takes full credit. Purrs the word "cute".',
    idle: {
      mild: ['Ten thousand. Fine. Nice.', '{steps}. Respectable.', 'Good work. Our work. Mostly mine.'],
      standard: [
        'Congratulations on discovering legs.',
        'Ten thousand steps? Cute.',
        'We did {steps} today. You’re welcome.',
        'My jaw got bigger. You’re welcome for that too.',
        '{toNext} more and I’m getting the sunglasses.',
        'The bare minimum, achieved. Mazel tov.',
        'Off the record? Proud of you. On the record: whatever.',
      ],
      savage: ['Ten thousand steps? Cute. Want a sticker?', 'We hit {steps}. I’ll be accepting the trophy.', 'Damn right we did. Well. I did.'],
    },
    tap: ['Admire from a distance.', 'Careful. That’s a lot of jaw to handle.', 'Yes, it’s real. The jaw.'],
    tierUp: ['Congratulations on discovering legs.', 'Ten thousand steps? Cute.'],
  },
  superior: {
    delivery: 'Sunglasses on, chin up, talking past you to an invisible crowd.',
    idle: {
      mild: ['Not bad at all.', '{steps}. Okay. I’m impressed. A bit.', 'Look at you, high achiever.'],
      standard: [
        'Not terrible. For a civilian.',
        'The sunglasses are on. That’s how you know it’s serious.',
        'I’m not looking at you. I’m looking past you. At greatness.',
        '{toNext} more. Don’t make me take these off.',
        'People are staring. At me, obviously.',
        'I suppose you can call yourself ambulatory.',
      ],
      savage: ['Not terrible. For a civilian. Hell, almost for a soldier.', '{steps}. Don’t let it go to your head. It went to mine.', 'Shades on. Standards up. Try to keep up.'],
    },
    tap: ['Don’t touch the shades.', 'Fingerprints. On my aura. Again.', 'You may approach. Briefly.'],
    tierUp: ['Not terrible. For a civilian.', 'Fifteen thousand steps. I suppose you can call yourself ambulatory.'],
  },
  ascended: {
    delivery: 'Benevolent marble god. Serene, enormous, still condescending.',
    idle: {
      mild: ['Finally. Well done.', 'Twenty thousand. Rest well tonight.', 'A worthy day.'],
      standard: [
        'Finally. A worthy acquaintance.',
        'I suppose we can be seen together in public now.',
        'Mount Olympus called. They want their jawline back. I said no.',
        'Bow if you must. Briefly.',
        'Extra steps still count. My approval doesn’t get any bigger.',
        'Even gods hydrate. Go drink some water.',
      ],
      savage: ['Finally. A worthy acquaintance. Took you long enough.', 'Twenty thousand. Damn. I’d frame this day.', 'Behold. Us. Mostly me.'],
    },
    tap: ['Mortal.', 'You may touch the aura. Once.', 'Careful. Divinity smudges.'],
    tierUp: ['Finally. A worthy acquaintance.', 'Twenty thousand steps. I suppose we can be seen together in public now.'],
  },
};

/** Tier-independent events. */
export const EVENT_POOLS: Record<Exclude<DialogueEvent, 'idle' | 'tap' | 'tierUp' | 'scene' | 'grunt' | 'thousand' | 'moment' | 'notify'>, { delivery: string; lines: string[] }> = {
  goalHit: {
    delivery: 'Grudging. Pretends it was his idea.',
    lines: ['Goal hit: {goal}. I set it low on purpose.', 'You hit your goal. I’m prouder of me for motivating you.', 'Goal achieved. Write that down. I already took credit.'],
  },
  record: {
    delivery: 'Proud, then immediately takes credit.',
    lines: ['New personal best: {steps}. Our best. Mine, technically.', 'Personal record. I’ll allow one celebratory nod.'],
  },
  rest: {
    delivery: 'Warm, supportive, still smug. No roasting.',
    lines: [
      'Recovery is anabolic. I’ll allow it.',
      'Even Greek gods take Sundays off.',
      'Rest day. Hydrate. Stretch. Don’t text your ex.',
      'I’m resting too. This jaw doesn’t maintain itself.',
      'Recover today. Dominate tomorrow. That’s the program.',
    ],
  },
  stale: {
    delivery: 'Annoyed at the phone, not at you.',
    lines: [
      'My data’s old. Either you’re asleep or your phone is. Open the app.',
      'Last sync {syncAgo}. I refuse to judge on old intel.',
      'I can’t see your steps right now. Lucky you.',
    ],
  },
  morning: {
    delivery: 'Fake-cheerful, early-morning infomercial host.',
    lines: ['Good morning. Allegedly.', 'Rise and grind. Mostly rise.', 'New day. Same expectations. Low.'],
  },
  shush1: {
    delivery: 'Genuinely stunned, then wounded. A diva who just got told to use his indoor voice.',
    lines: [
      'Did you just shush me? Me?',
      'Wow. Okay. I’ll keep my genius to myself.',
      'Shush? I’m a motivational icon, not a library.',
      'Fine. Enjoy the silence. That’s the sound of your potential leaving.',
      'Rude. I was mid-inspiration.',
      'You shushed the only one rooting for you. Bold.',
    ],
  },
  shush2: {
    delivery: 'Icy, bureaucratic, deeply petty. Reading his own complaint out loud.',
    lines: [
      'That’s twice. I’m filing a formal complaint.',
      'Noted. Documented. Laminated.',
      'Shushed again. HR will hear about this. I am HR.',
      'I’m writing this down. In pen.',
      'Twice in one day. My lawyer is also me. He’s furious.',
    ],
  },
  shush3: {
    delivery: 'Full meltdown, voice cracking, then a dramatic exit stage left.',
    lines: [
      'Unbelievable. I’m going for a walk. Someone in this relationship should.',
      'That’s it. I’m leaving. Don’t follow me. Actually, do. It’s cardio.',
      'Three times? I’m taking my jawline and going home.',
      'I don’t have to take this. I have a whole other screen to brood on.',
    ],
  },
  shush4: {
    delivery: 'Theatrical soap-opera collapse. Wounded, breathy, milking it.',
    lines: [
      'Tell my protein shake I loved it.',
      'I’m fine. This is just sweat. From my eyes.',
      'Go ahead. Shush a legend. History will remember.',
      'My therapist is hearing about this. He’s also me.',
    ],
  },
  unshush: {
    delivery: 'Pretends not to care and fails. Thrilled to be back, still salty.',
    lines: [
      'Oh, NOW you want to hear from me.',
      'I’m back. Not because you asked. Because you need me.',
      'Missed me? Obviously. Let’s walk.',
      'I accept your apology. You didn’t give one. I accepted it anyway.',
      'Fine. I’ll talk. But I’m still mad. And still right.',
      'Silent treatment’s over. Your legs’ treatment starts now.',
    ],
  },
  name: {
    delivery: 'Exasperated. Has corrected this a thousand times. Hits STEP-ON hard, sneers at Steff-awn.',
    lines: [
      'It’s STEP-ON. Like stepping on things. Which you should try.',
      'STEP-ON. Not Steff-awn. I’m a fitness icon, not a French pastry.',
      'Steff-awn? Who’s that, some guy in a cardigan? It’s STEP-ON.',
      'Say it with me. STEP. ON. Two things you’re bad at.',
      'My name has the word STEP in it. That’s a hint.',
      'Not Steff-awn. Not Stefan. Not Steve. STEP-ON. Write it on your shoes.',
      'Every time someone says Steff-awn, a dumbbell cries.',
      'STEP-ON. It’s not a name. It’s an instruction.',
      'I didn’t build this jawline to be called Steff-awn.',
      'Steff-awn is my accountant. I’m STEP-ON.',
      'STEP. Then ON. Then you keep going. See how that works?',
      'The P-H makes a P sound. My name, my rules. STEP-ON.',
    ],
  },
  nag1: {
    delivery: 'Notification. Gentle-ish.',
    lines: ['Hey. Quick walk? For me. Mostly for me.', 'Your legs called. They miss you.', 'Behind pace. Not a crisis. Yet.', 'A short walk now saves a lecture later.', 'Stand up. Stretch. Pretend you’re me.'],
  },
  nag2: {
    delivery: 'Notification. Pushier.',
    lines: ['Still behind. I’m starting to take this personally.', 'The couch has had enough of you.', 'Walk now and I’ll stop texting. Probably.', 'My jaw is clenching. You know what to do.', 'Ten minutes of walking. Or ten more of these.'],
  },
  nag3: {
    delivery: 'Notification. Relentless.',
    lines: ['Final warning. Then I start using your full name.', 'I’m not mad. I’m just going to keep doing this.', 'You’re making a keychain beg. Look at yourself.', 'Get up. Respectfully. Immediately.', 'Every hour you sit, a dumbbell sheds a tear.'],
  },
  absent: {
    delivery: 'Notification when the app was not opened today.',
    lines: ['You haven’t checked in today. Suspicious.', 'Haven’t seen you all day. Hiding? From me?', 'Open the app. I need to judge you.', 'No check-in today. I’m assuming the worst.'],
  },
  sulk: {
    delivery: 'Text only while shushed.',
    lines: ['…', 'I’m not talking to you.', 'Hmph.', 'Oh, we’re poking now? Still not talking.', 'Talk to the jaw.', 'Press A when you’ve learned your lesson.', '*aggressive silence*'],
  },
};
