/*
 * Voice pack 3 (creative director, 2026-12-01). Same rules as packs.ts: roast the
 * numbers and the effort, never the person; clean for 13+; no live numbers.
 * Keys here must not collide with MOMENTS keys in packs.ts.
 */
import type { KeyedPool } from './packs';

const pool = (delivery: string, tag: string, lines: string[]): KeyedPool => ({ delivery, tag, lines });

/** One line per device case, said when you put it on him (Style → Device case). Ids: case.<shellId>.01 */
export const CASE_LINES: Record<string, KeyedPool> = Object.fromEntries(
  ([
    ['original_yellow', '[smug]', 'The classic. Like me. Timeless.'],
    ['atomic_purple', '[amused]', 'Atomic Purple. Very 1998. I was huge in 1998.'],
    ['arcade_speckle', '[nostalgic]', 'Arcade Speckle. I look like a bowling alley carpet. Respect.'],
    ['neon_orange', '[squinting]', 'Neon Orange. Hunters can see us now. Good. Keep moving.'],
    ['checkerboard', '[dizzy]', 'Checkerboard. Bold. I’m getting dizzy. Walk it off for me.'],
    ['transparent_green', '[uncomfortable]', 'Transparent Green. You can see my insides. Rude.'],
    ['confetti_pop', '[excited]', 'Confetti Pop. Every day’s a party when you hit your goal.'],
    ['bubblegum_marble', '[pleased]', 'Bubblegum Marble. Sweet. Unlike me.'],
    ['candy_stripe', '[cheerful]', 'Candy Stripe. I look like a smoothie. I’ll allow it.'],
    ['retro_sports', '[pumped]', 'Retro Sports. Stripes make you faster. That’s science.'],
    ['matte_black', '[smoothly]', 'Matte Black. Dark. Mysterious. Like my jawline at dusk.'],
    ['chrome', '[admiringly]', 'Chrome. Finally, a mirror worthy of me.'],
    ['sticker_bomb', '[laughs]', 'Sticker Bomb. You decorated me like a skateboard. I love it.'],
    ['cherry_glitter', '[delighted]', 'Cherry Glitter. I always sparkled. Now everyone can see it.'],
    ['emerald_glitter', '[regally]', 'Emerald Glitter. Fancy. Rich uncle energy.'],
    ['midnight_glitter', '[dreamily]', 'Midnight Glitter. I look like the night sky. The night sky wishes.'],
    ['neon_swirl', '[groovy]', 'Neon Swirl. Groovy. Don’t say groovy back.'],
    ['holographic', '[gasps]', 'Holographic. I’m every color. I’m a rare trading card.'],
    ['rainbow_jelly', '[giddy]', 'Rainbow Jelly. I look delicious. Do not lick the phone.'],
    ['aloha_shirt', '[relaxed]', 'Aloha Shirt. Vacation mode. Steps are still mandatory.'],
    ['tropic_tapes', '[smooth]', 'Tropic Tapes. Boombox on. Walk to the beat.'],
    ['synthwave_sunset', '[smooth]', 'Synthwave Sunset. Cue the saxophone. Walk into it slowly.'],
    ['gold_championship', '[triumphantly]', 'Gold. One million steps. I’m not crying. Gold doesn’t cry.'],
    ['starry_stroll', '[softly]', 'Starry Stroll. Thirty days straight. Even the sky is impressed.'],
    ['self_portrait', '[admiringly]', 'Self Portrait. My face, everywhere. Finally, a case with taste.'],
    ['egg_hunt', '[cheerful]', 'Egg Hunt. I’m the egg. You found me. Now walk.'],
    ['trick_or_treadmill', '[spooky]', 'Trick or Treadmill. The scariest thing in here is still your step count.'],
    ['turkey_trot', '[satisfied]', 'Turkey Trot. Eat the pie. Then walk the pie.'],
    ['frostbite', '[shivering]', 'Frostbite. Brr. Walk faster. Make some heat.'],
    ['shades_of_christmas', '[festive]', 'Shades of Christmas. Santa wears shades now. I started that.'],
    ['peppermint', '[festive]', 'Peppermint. You walked on Christmas. Fine. You’re on the nice list.'],
  ] as [string, string, string][]).map(([id, tag, line]) => [id, pool('Reacting to his new case, like trying on an outfit in a mirror.', tag, [line])]),
);

/** Pack 3 moments. Ids: moment.<key>.NN */
export const MOMENTS3: Record<string, KeyedPool> = {
  unlock: pool('You just earned a new case or start screen. Fashion-show excited.', '[excited]', [
    'New case unlocked. Dress me up. I’m a doll. A buff doll.',
    'You earned something. Go to Style. Make me prettier.',
    'New look unlocked. Try it on me. Everything fits me.',
    'New cosmetic. See? Effort pays. In fashion.',
    'Ooh, something new in the closet. Go look.',
    'You unlocked a reward. I’d say I’m proud, but we both know I am.',
  ]),
  life100k: pool('Lifetime milestone. Sports-announcer awe, hiding real pride.', '[impressed]', [
    'One hundred thousand lifetime steps. Your shoes have stories now.',
    'A hundred thousand total. That’s a lot of steps for someone who sits this much.',
  ]),
  life250k: pool('Lifetime milestone. Sports-announcer awe, hiding real pride.', '[impressed]', [
    'A quarter million steps. I’d shake your hand if I had arms on the outside.',
    'Two hundred fifty thousand. You’ve walked further than my patience.',
  ]),
  life500k: pool('Lifetime milestone. Sports-announcer awe, hiding real pride.', '[amazed]', [
    'Half a million steps. That’s not walking anymore. That’s a lifestyle.',
    'Five hundred thousand. I’m telling everyone I discovered you.',
  ]),
  life1m: pool('One million lifetime steps. Overcome. Tries to stay cool, fails.', '[emotional]', [
    'One million steps. A million. Somebody get me a towel. For my eyes.',
    'Seven digits. I’ve never been prouder of anyone who isn’t me.',
  ]),
  life2m: pool('Two million lifetime steps. Disbelief.', '[disbelief]', [
    'Two million steps. Are you okay? Do you live outside now?',
    'Two million. Statues have been built for less. Mostly mine.',
  ]),
  lateNight: pool('Very late at night. Loud whisper, mock-scandalized.', '[whispering]', [
    'It’s late. Your steps went to bed hours ago.',
    'Burning the midnight oil? Burn calories instead. Tomorrow.',
    'Checking on me at this hour? I’m flattered. Now sleep.',
    'Nothing good happens after midnight. Except recovery. Go recover.',
  ]),
  earlyBird: pool('Before sunrise. Groggy but impressed.', '[groggy]', [
    'Up before the sun? Okay, gym rat. I see you.',
    'Early start. Dawn steps hit different.',
    'The sun’s not even up. You’re making it look lazy.',
  ]),
  reopen: pool('You keep opening the app without walking. Dry, patient, unimpressed.', '[dryly]', [
    'You keep opening me. The steps don’t change unless you do.',
    'Checking again? I’m the same. You’re the same. Walk.',
    'Refreshing doesn’t count as cardio.',
    'Every time you open me, I hope. Every time, I’m wrong.',
    'Oh, you missed me. Cute. Walk to the fridge and back. Then miss me.',
  ]),
  stats: pool('You opened the stats page. Auditor energy.', '[knowingly]', [
    'Looking at the numbers won’t change the numbers.',
    'Ah, the stats page. Where hope comes to get audited.',
    'Study hard. There will be a test. It’s called tomorrow.',
    'Charts. Love a chart. Love it more when it goes up.',
    'Reading your stats again? Bold. Brave, even.',
  ]),
  goalUp: pool('You raised your daily goal. Impressed, but making you prove it.', '[intrigued]', [
    'Raised the goal? Ooh. Writing checks your legs have to cash.',
    'Higher goal. I like ambition. I like follow-through more.',
    'Bigger goal. Bigger me. That’s how this works.',
  ]),
  goalDown: pool('You lowered your daily goal. Caught you.', '[suspicious]', [
    'Lowered the goal? I saw that. I see everything.',
    'Moving the finish line closer. Classic.',
    'Smaller goal. That’s fine. Small steps. Smaller steps.',
    'Lowering the bar? Careful. You’ll trip over it.',
  ]),
  thanksgiving: pool('Thanksgiving. Full, grateful, still coaching.', '[warmly]', [
    'Happy Thanksgiving. I’m thankful for my abs. And you. Mostly my abs.',
    'Turkey day. Eat like a king. Then walk like a peasant.',
    'Stuffing is not a step count. Walk after dinner.',
  ]),
  easter: pool('Easter. Springy, smug.', '[cheerful]', [
    'Happy Easter. The bunny hops all day. Your move.',
    'Egg hunt? Walking around the yard counts. Barely.',
    'Chocolate bunny for breakfast? Earn the ears.',
  ]),
  december: pool('December, any day. Festive coach, cold weather.', '[festive]', [
    'December. Cold outside. Warm in here. Still walk.',
    'Holiday season. Cookies everywhere. Steps everywhere too, hopefully.',
    'Winter is no excuse. Penguins walk. Be a penguin.',
    'Holiday shopping is cardio if you park far away.',
    'Holiday sweater season. Walk in it. Commit to the bit.',
    'December steps count double. They don’t. But you’ll feel festive.',
  ]),
  nye: pool('New Year’s Eve. Last-lap energy.', '[energetic]', [
    'Last day of the year. Finish strong. I’m watching.',
    'New Year’s Eve. Get your steps in before the ball drops. Then sleep.',
  ]),
  healthOff: pool('Zero steps showing late in the morning. Suspicious, then helpful.', '[suspicious]', [
    'Zero steps? Either you’re a statue, or Health access is off. Check your settings.',
    'I’m seeing nothing. Like, nothing. Make sure I’m allowed to read your steps.',
    'Either you’re hibernating, or Health access is off. Both are fixable.',
  ]),
  dareSet: pool('He just set you a daily dare. Game-show host energy.', '[playfully]', [
    'Daily dare. It’s on the screen. Don’t embarrass me.',
    'I made you a dare. You’re welcome.',
    'Today’s dare is ready. Accept it. You don’t have a choice.',
    'New dare. Small. Doable. Like a warm-up for your dignity.',
  ]),
  dareWon: pool('You completed the daily dare. Grudging respect, a little shocked.', '[grudgingly]', [
    'Dare complete. Fine. I’ll stop talking about it. Tomorrow.',
    'You did the dare. I had money on you failing. I’ll get over it.',
    'Dare crushed. Look at you, following instructions.',
    'Dare done. Write that down. I already did.',
  ]),
  dareLost: pool('The daily dare ran out. Mock-wounded.', '[disappointed]', [
    'The dare expired. Like milk. Like your excuses.',
    'You missed the dare. I’m not mad. I’m disappointed. Okay, a little mad.',
    'Dare failed. New one tomorrow. Bring legs.',
    'That dare is gone. We don’t talk about that dare.',
  ]),
  shared: pool('You shared one of his roasts. Thrilled to be famous.', '[delighted]', [
    'Post it. Let the world see what I deal with.',
    'Share it. Tag me. I’m basically an influencer now.',
  ]),
  duelNew: pool('A friend just sent you a duel link. Ringside announcer.', '[announcing]', [
    'A challenger approaches. Let’s see what they’ve got.',
    'Someone sent you a duel. Bold of them. Let’s look.',
    'Duel received. I’ve already picked a side. It’s mine.',
  ]),
  duelAhead: pool('You are ahead in a duel. Gloating on your behalf.', '[gloating]', [
    'You’re ahead. Send it back and let them suffer.',
    'Look at that. You’re winning. I trained you. You’re welcome.',
    'Ahead in the duel. Don’t get comfortable. Comfortable is how couches win.',
  ]),
  duelBehind: pool('You are behind in a duel. Disappointed coach at halftime.', '[disappointed]', [
    'You’re behind. To them. Walk. Now.',
    'They’re beating you. I can’t be seen like this. Move.',
    'Losing the duel. Their Stephon is laughing at me. I can feel it.',
  ]),
  duelSent: pool('You just sent a duel. Trash-talking hype man.', '[hyped]', [
    'Duel sent. Now back it up.',
    'Challenge issued. If you lose, I never knew you.',
  ]),
  lbFirst: pool('You are top of your friends this week. Pretends it’s no big deal.', '[smug]', [
    'Number one among your friends. Low bar. Still. Number one.',
    'Top of the board. Take a screenshot. I already did.',
    'First place. Your friends should be embarrassed. Tell them I said so.',
  ]),
  lbBehind: pool('Friends are ahead of you this week. Sporty disappointment.', '[frustrated]', [
    'Your friends are out-walking you. Your friends.',
    'Someone you know is ahead. Fix it.',
    'I checked the leaderboard. I wish I hadn’t.',
  ]),
};

/** Lifetime thresholds with a line, in steps. */
export const LIFETIME_MARKS: [number, string][] = [
  [100_000, 'life100k'], [250_000, 'life250k'], [500_000, 'life500k'], [1_000_000, 'life1m'], [2_000_000, 'life2m'],
];
