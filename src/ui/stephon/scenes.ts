/**
 * Scene catalog for the supplied LCD art pack (art/lcd → sprites.gen.json).
 * Which sprite plays when. Rules from the art notes and GAME_DESIGN:
 *  - mood thresholds never change; scenes are cosmetic and never reward or penalise;
 *  - one-shot scenes return to the current mood portrait;
 *  - inactivity gags are suppressed on rest days and when step data is stale;
 *  - podium/award scenes only for real achievements (not used as random idles).
 */
export type ArtFrame = [name: string | null, ms: number, invert?: boolean];

export interface SceneCtx {
  tier: number;
  resting: boolean;
  stale: boolean;
  /** 0 = not shushed, else the SHHH level 1..4. */
  shushLevel: number;
  date: Date;
}

const p2 = (i: number) => String(i).padStart(2, '0');
/** name_01..name_NN at `ms` each. */
const seq = (base: string, n: number, ms = 350, from = 1): ArtFrame[] =>
  Array.from({ length: n }, (_, i) => [`${base}_${p2(from + i)}`, ms] as ArtFrame);
const list = (names: string[], ms = 300): ArtFrame[] => names.map((n) => [n, ms] as ArtFrame);
const hold = (f: ArtFrame[], ms: number): ArtFrame[] => [...f.slice(0, -1), [f[f.length - 1][0], ms]];

export const MOODS = ['disgusted', 'angry', 'unimpressed', 'skeptical', 'amused', 'smug', 'superior', 'ascended_chad'] as const;

export function moodPortrait(tier: number) {
  return `b02/moods/${MOODS[Math.max(0, Math.min(7, tier))]}`;
}

/** What's on screen while he sulks. Level 3: he walked off, the screen is empty. */
export function sulkPortrait(level: number): string | null {
  if (level === 3) return null;
  if (level >= 4) return 'b14/dramatic_faint_06';
  return 'b03/expressions/side_eye';
}

// ---- building blocks ----------------------------------------------------------
const A = {
  breathe: seq('b02/idle/breathe', 4, 320),
  eyeRoll: hold(seq('b02/idle/eye_roll', 4, 220), 600),
  headShake: seq('b02/idle/head_shake', 4, 170),
  jawFlex: seq('b02/idle/jaw_flex', 4, 220),
  lookAway: hold(seq('b02/idle/look_away', 4, 300), 1200),
  smirk: hold(seq('b02/idle/smirk', 4, 260), 900),
  checkWatch: seq('b06/check_watch/check_watch', 6, 380),
  coffee: seq('b06/coffee/coffee', 6, 380),
  texting: seq('b06/texting/texting', 6, 380),
  slowClap: seq('b06/slow_clap/slow_clap', 6, 260),
  thumbsUp: seq('b06/sarcastic_thumbs_up/sarcastic_thumbs_up', 6, 340),
  statsSad: seq('b06/stats_disappointment/stats_disappointment', 6, 420),
  mirror6: seq('b06/mirror/mirror', 6, 380),
  throne: seq('b06/throne/throne', 6, 420),
  lbVictory: seq('b06/leaderboard_victory/leaderboard_victory', 6, 340),
  knock: seq('b09/knock/knock', 6, 220),
  protest: seq('b09/protest/protest', 5, 900),
  popcorn: seq('b09/popcorn/popcorn', 6, 380),
  phoneCall: seq('b09/phone_call/phone_call', 6, 420),
  sleepWaiting: seq('b09/sleep_waiting/sleep_waiting', 6, 450),
  playDead: hold(seq('b09/play_dead/play_dead', 6, 420), 1400),
  laugh: list(['b03/laugh/chuckle', 'b03/laugh/laugh', 'b03/laugh/big_laugh', 'b03/laugh/laugh', 'b03/laugh/big_laugh', 'b03/laugh/recover', 'b03/laugh/smile'], 220),
  shades: list(['b03/sunglasses/reach', 'b03/sunglasses/grab', 'b03/sunglasses/off', 'b03/sunglasses/raise', 'b03/sunglasses/on', 'b03/sunglasses/adjust', 'b03/sunglasses/lock'], 260),
  mirror: list(['b03/mirror/look', 'b03/mirror/pull', 'b03/mirror/admire', 'b03/mirror/smirk', 'b03/mirror/nod', 'b03/mirror/put_away'], 360),
  towel: list(['b03/towel/grab', 'b03/towel/wipe', 'b03/towel/wipe_2', 'b03/towel/toss'], 320),
  hydrate: list(['b03/hydrate/grab', 'b03/hydrate/lift', 'b03/hydrate/drink_1', 'b03/hydrate/drink_2', 'b03/hydrate/swallow', 'b03/hydrate/satisfied'], 300),
  jawMax: list(['b03/jaw_flex/tighten', 'b03/jaw_flex/clench', 'b03/jaw_flex/flex', 'b03/jaw_flex/bigger', 'b03/jaw_flex/max', 'b03/jaw_flex/relax'], 220),
  victory: list(['b03/victory/ready', 'b03/victory/arms_up', 'b03/victory/pump_1', 'b03/victory/pump_2', 'b03/victory/hold', 'b03/victory/clench'], 260),
  muscles: seq('b15/counting_muscles', 6, 380),
};
const poses = (mood: string): ArtFrame[] => seq(`b10/poses/${mood}`, 6, 650);

/** Which voice-pack scene pool goes with a scene (he says a line when it starts, sometimes). */
const SCENE_KEY = new WeakMap<ArtFrame[], string>();
const tagScene = (key: string, ...scenes: ArtFrame[][]) => scenes.forEach((s) => SCENE_KEY.set(s, key));
tagScene('knock', A.knock); tagScene('protest', A.protest); tagScene('checkWatch', A.checkWatch); tagScene('phoneCall', A.phoneCall);
tagScene('coffee', A.coffee); tagScene('texting', A.texting); tagScene('statsSad', A.statsSad); tagScene('thumbsUp', A.thumbsUp);
tagScene('slowClap', A.slowClap); tagScene('popcorn', A.popcorn); tagScene('sleepWaiting', A.sleepWaiting); tagScene('playDead', A.playDead);
tagScene('mirror', A.mirror, A.mirror6); tagScene('shades', A.shades); tagScene('towel', A.towel); tagScene('hydrate', A.hydrate);
tagScene('jawFlex', A.jawFlex, A.jawMax); tagScene('victory', A.victory); tagScene('throne', A.throne); tagScene('muscles', A.muscles);
tagScene('leaderboard', A.lbVictory);
export function sceneKeyOf(frames: ArtFrame[]): string | undefined {
  return SCENE_KEY.get(frames);
}

const TIER_IDLES: ArtFrame[][][] = [
  [A.lookAway, A.headShake, A.checkWatch, A.knock, A.protest, A.phoneCall],
  [A.headShake, A.jawFlex, A.knock, A.protest, A.statsSad, A.checkWatch],
  [A.eyeRoll, A.lookAway, A.checkWatch, A.coffee, A.thumbsUp, A.texting],
  [A.eyeRoll, A.breathe, A.texting, A.coffee, A.statsSad, A.phoneCall],
  [A.smirk, A.laugh, A.slowClap, A.popcorn, A.hydrate, poses('amused')],
  [A.smirk, A.mirror, A.shades, A.towel, A.jawMax, poses('smug')],
  [A.mirror6, A.shades, A.muscles, A.lbVictory, A.jawMax, poses('superior')],
  [A.throne, A.lbVictory, A.muscles, A.mirror6, A.victory, poses('ascended_chad')],
];
/** Inactivity gags: only when the data is fresh and it's not a rest day. */
const LAZY_GAGS: ArtFrame[][] = [A.playDead, A.sleepWaiting];

/** Daydreams: rare idle cutaways (hobbies, his world, his "fame"). */
const DAYDREAMS: ArtFrame[][] = [
  ...['bowling', 'chess', 'electric_guitar', 'fishing', 'golf', 'grilling', 'karaoke', 'self_portrait', 'sports_car', 'statue', 'video_games', 'wrestling'].map((h) => seq(`b16/${h}`, 6, 420)),
  ...['beach/beach', 'gym/gym', 'penthouse/penthouse', 'nightclub/nightclub', 'greek_temple/greek_temple', 'mountain/mountain', 'office/office', 'sidewalk/sidewalk'].map((w) => seq(`b12/${w}`, 6, 420)),
  ...['autographs', 'paparazzi_fans', 'podcast_interview', 'press_conference', 'self_interview', 'personal_trainer', 'rival_fitness_bros'].map((c) => seq(`b13/${c}`, 6, 420)),
];

tagScene('daydream', ...DAYDREAMS);
const NIGHT: ArtFrame[][] = ['late_night_tv', 'fridge_raid', 'midnight_stats', 'snoring', 'bathrobe', 'sleeping_mask', 'lights_out', 'dreaming_of_himself', 'meditation', 'autobiography'].map((n) => seq(`b15/${n}`, 6, 450));
const MORNING: ArtFrame[][] = [seq('b15/morning_bedhead', 6, 400), seq('b06/wake_stretch/wake_stretch', 6, 320), seq('b09/alarm_clock/alarm_clock', 6, 300)];
const REST: ArtFrame[][] = [seq('b06/sleep/sleep', 7, 520), list(['b03/rest/eyes_close', 'b03/rest/lay_back', 'b03/rest/relax', 'b03/rest/zzz_1', 'b03/rest/zzz_2', 'b03/rest/zzz_1', 'b03/rest/zzz_2'], 520), seq('b15/meditation', 6, 520)];
tagScene('night', ...NIGHT); tagScene('morning', ...MORNING); tagScene('rest', ...REST);
const SULK: ArtFrame[][] = [
  [['b09/protest/protest_06', 2200]], // the "…" sign
  [['b03/expressions/judging', 1400]],
  [['b02/reactions/sigh', 1200]],
  [['b02/reactions/deadpan', 1600]],
];

/** Seasonal / holiday idles from the local calendar only (no location, no weather API). */
export function seasonalScene(d: Date): ArtFrame[][] {
  const m = d.getMonth() + 1, day = d.getDate();
  const out: ArtFrame[][] = [];
  const add = (base: string, n = 6) => out.push(seq(base, n, 420));
  if (m === 12 && day >= 18 && day <= 26) add('b07/christmas/christmas');
  if ((m === 12 && day === 31) || (m === 1 && day === 1)) add('b07/new_year/new_year');
  if (m === 10 && day >= 24) add('b07/halloween/halloween');
  if (m === 2 && day === 14) out.push([['b07/special_event/special_event_02', 2200]]);
  if (m === 3 && day === 17) out.push([['b07/special_event/special_event_03', 2200]]);
  if (m === 7 && day === 4) out.push([['b07/special_event/special_event_04', 2200]]);
  if (m === 12 || m <= 2) add('b07/winter/winter');
  else if (m <= 5) add('b07/spring/spring');
  else if (m <= 8) add('b07/summer/summer');
  else add('b07/autumn/autumn');
  return out;
}

const pick = <T,>(xs: T[], rng: () => number) => xs[Math.floor(rng() * xs.length) % xs.length];

/** Choose the next idle scene for the current situation. */
export function pickIdle(ctx: SceneCtx, rng: () => number = Math.random): ArtFrame[] {
  if (ctx.shushLevel === 3) return []; // he left
  if (ctx.shushLevel) return pick(SULK, rng);
  if (ctx.resting) return pick(REST, rng);
  if (ctx.stale) return A.sleepWaiting;
  const h = ctx.date.getHours();
  const r = rng();
  if ((h >= 22 || h < 5) && r < 0.45) return pick(NIGHT, rng);
  if (h >= 5 && h < 9 && r < 0.2) return pick(MORNING, rng);
  const season = seasonalScene(ctx.date);
  if (r > 0.9 && season.length) return pick(season, rng);
  if (r > 0.8 && ctx.tier >= 3) return pick(DAYDREAMS, rng);
  if (r > 0.75 && ctx.tier <= 1) return pick(LAZY_GAGS, rng);
  return pick(TIER_IDLES[ctx.tier] ?? TIER_IDLES[0], rng);
}

const TAPS: string[][] = [
  ['b02/reactions/disappointed', 'b02/reactions/facepalm', 'b03/expressions/disgusted'],
  ['b03/expressions/yell', 'b03/expressions/angry', 'b02/reactions/facepalm'],
  ['b02/reactions/deadpan', 'b02/reactions/sigh', 'b03/expressions/unimpressed'],
  ['b02/reactions/confused', 'b02/reactions/thinking', 'b03/expressions/eyebrow'],
  ['b02/reactions/laughing', 'b02/reactions/wink', 'b03/expressions/grin'],
  ['b02/reactions/wink', 'b02/reactions/pride', 'b03/expressions/smirk'],
  ['b03/callout/you', 'b03/callout/point', 'b03/expressions/proud'],
  ['b03/expressions/chad_mode', 'b02/reactions/applause', 'b03/callout/you'],
];
export function tapReaction(tier: number, rng: () => number = Math.random): ArtFrame[] {
  return [[pick(TAPS[tier] ?? TAPS[0], rng), 1100]];
}

const MILESTONE: Record<number, string> = { 3: 'b02/milestones/5k', 5: 'b02/milestones/10k', 6: 'b02/milestones/15k', 7: 'b02/milestones/20k' };
export function tierUpScene(tier: number): ArtFrame[] {
  const p = moodPortrait(tier);
  const flash: ArtFrame[] = [[p, 110, true], [p, 110], [p, 110, true], [p, 110], [p, 110, true], [p, 160]];
  if (tier === 7) return [...flash, ...seq('b10/transformation/frame', 8, 170), ['b03/transformation/god_1', 500], ['b03/transformation/god_2', 900]];
  return [...flash, ['b03/effects/level_up', 450], [MILESTONE[tier] ?? p, 1100]];
}

export type CueName = 'shush1' | 'shush2' | 'shush3' | 'shush4' | 'unshush' | 'sulkPoke';
export function cueScene(name: CueName, rng: () => number = Math.random): ArtFrame[] {
  switch (name) {
    case 'shush1': // stunned → wounded side-eye
      return [['b03/expressions/surprised', 900], ['b02/reactions/surprised', 600], ['b03/expressions/side_eye', 900]];
    case 'shush2': // formal complaint, FILED.
      return [...seq('b14/formal_complaint', 4, 480), ['b14/formal_complaint_05', 1300], ['b14/formal_complaint_06', 700]];
    case 'shush3': // tantrum, then storms off the screen
      return [...seq('b06/tantrum/tantrum', 6, 280), ...seq('b09/walk_away/walk_away', 6, 300), [null, 400]];
    case 'shush4': // full soap-opera collapse (or a therapy session / protein-shake tears)
      return pick([seq('b14/dramatic_faint', 6, 380), seq('b14/protein_shake_tears', 6, 420), seq('b14/therapy_session', 6, 420)], rng);
    case 'unshush': // knocks on the glass: "oh, NOW you want me"
      return [...seq('b09/knock/knock', 6, 200), ['b03/callout/you', 900]];
    case 'sulkPoke':
      return [['b03/expressions/side_eye', 500], ['b02/reactions/deadpan', 900]];
  }
}

/** Every sprite the catalog can reference (for tests / QA). */
export function catalogSprites(): string[] {
  const all = new Set<string>(MOODS.map((_, i) => moodPortrait(i)));
  const addAll = (fs: ArtFrame[][]) => fs.flat().forEach(([n]) => n && all.add(n));
  addAll(TIER_IDLES.flat()); addAll(LAZY_GAGS); addAll(DAYDREAMS); addAll(NIGHT); addAll(MORNING); addAll(REST); addAll(SULK);
  addAll(Object.values(A));
  for (let m = 0; m < 12; m++) for (const day of [1, 4, 14, 17, 20, 24, 31]) addAll(seasonalScene(new Date(2026, m, day)));
  TAPS.flat().forEach((n) => all.add(n));
  for (let t = 0; t < 8; t++) addAll([tierUpScene(t)]);
  (['shush1', 'shush2', 'shush3', 'shush4', 'unshush', 'sulkPoke'] as CueName[]).forEach((c) => {
    for (let i = 0; i < 3; i++) addAll([cueScene(c, () => i / 3)]);
  });
  [1, 2, 3, 4].forEach((l) => { const s = sulkPortrait(l); if (s) all.add(s); });
  return [...all];
}
