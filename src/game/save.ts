import type { Intensity } from '../domain/dialogue/pools';
import type { NagMode } from '../domain/reminders';
import type { LocalDate, StepHistory, StepSource } from '../domain/types';
import type { Dare } from '../domain/dare';
import type { DuelCard } from '../domain/duel';

export type ShellId =
  | 'original_yellow' | 'atomic_purple' | 'transparent_green' | 'matte_black'
  | 'chrome' | 'neon_orange' | 'retro_sports' | 'gold_championship'
  | 'arcade_speckle' | 'checkerboard' | 'confetti_pop' | 'bubblegum_marble' | 'candy_stripe'
  | 'sticker_bomb' | 'cherry_glitter' | 'emerald_glitter' | 'midnight_glitter' | 'neon_swirl'
  | 'holographic' | 'rainbow_jelly' | 'frostbite' | 'peppermint' | 'shades_of_christmas'
  | 'trick_or_treadmill' | 'turkey_trot' | 'egg_hunt' | 'synthwave_sunset' | 'starry_stroll'
  | 'tropic_tapes' | 'aloha_shirt' | 'self_portrait';

export type FaceStyle = 'art' | 'classic';

/** SHHH! state. Level escalates with each shush on the same day (1..4). */
export interface ShushState { until: string; level: number; day: LocalDate; /** he's already made his comeback */ over?: boolean }

export interface InboxItem {
  id: string;
  at: string; // ISO
  kind: 'milestone' | 'goal' | 'record' | 'morning' | 'rest' | 'nag';
  body: string;
  lineId?: string;
}

export interface StephonSave {
  app: 'stephon';
  version: 1;
  createdAt: string;
  account: { kind: 'guest' | 'cloud'; username: string; userId?: string; email?: string };
  stepSource: StepSource;
  /** Cache of the active provider's daily totals. */
  steps: StepHistory;
  settings: {
    dailyGoal: number; intensity: Intensity; muted: boolean; shell: ShellId;
    /** 'art' = the supplied LCD art pack (default); 'classic' = procedural pixel face. */
    faceStyle?: FaceStyle;
    /** "MM-DD", optional. Month and day only. */
    birthday?: string;
    /** Testing builds: show every case and start screen as unlocked. */
    previewAll?: boolean;
    /** Reminders & nag mode (local notifications). Undefined until he's asked. */
    nag?: NagMode;
    /** Chosen start screen (cosmetic; falls back to the default if not unlocked). */
    startScreen?: string;
    /** Separate switches under the master `muted` (Settings → Sound). */
    voiceOff?: boolean;
    sfxOff?: boolean;
    haptics?: boolean;
  };
  restDays: LocalDate[];
  sim: { dayOffset: number; offline: boolean };
  lastSyncAt: string;
  lastOpenedOn: LocalDate | null;
  /** Highest tier reached per day, so each milestone animation plays once a day. */
  peakTier: Record<LocalDate, number>;
  /** What Stephon would have sent as push notifications (in-app inbox preview). */
  inbox: InboxItem[];
  /** Apple Health connection state (iOS app only). */
  health?: { asked: boolean; imported: boolean };
  shush?: ShushState | null;
  /** "Shut up, Stephon": no nags before this time (ISO). */
  nagSnoozeUntil?: string | null;
  /** Voice pack 2 bookkeeping: greetings done today, once-a-week/day moments. */
  greeted?: { day: LocalDate; parts: string[] };
  momentLog?: { beatLastWeek?: string; comeback?: LocalDate };
  /** Unlocks he has already announced ("shell:<id>", "start:<id>"); unset = not yet initialised. */
  seenUnlocks?: string[];
  /** Today's daily dare (A-27) and the running tally. */
  dare?: Dare;
  dareStats?: { won: number; lost: number };
  /** Duels received from friends (A-28), newest first. */
  duels?: { id: string; card: DuelCard; at: string }[];
  /** Your last place on the Game Center friends board, so he only comments when it changes. */
  gcLast?: { week: LocalDate; rank: number };
  /** App opens today, for the "you keep opening me" line. */
  opens?: { day: LocalDate; n: number };
  /** One-way achievements used by cosmetic unlocks. */
  flags?: { stormedOff?: boolean };
}

export function newSave(
  username: string,
  today: LocalDate,
  account?: Partial<StephonSave['account']>,
  stepSource: StepSource = 'simulated',
): StephonSave {
  return {
    app: 'stephon',
    version: 1,
    createdAt: new Date().toISOString(),
    account: { kind: 'guest', username, ...account },
    stepSource,
    steps: {},
    settings: { dailyGoal: 10_000, intensity: 'standard', muted: false, shell: 'original_yellow', faceStyle: 'art' },
    restDays: [],
    sim: { dayOffset: 0, offline: false },
    lastSyncAt: new Date().toISOString(),
    lastOpenedOn: today,
    peakTier: {},
    inbox: [],
    health: { asked: false, imported: false },
  };
}

/** Upgrade older saves; never drop player data. */
export function migrateSave(raw: unknown): StephonSave | null {
  if (!raw || typeof raw !== 'object') return null;
  const s = raw as Partial<StephonSave>;
  if (s.app === 'stephon' && s.version === 1 && s.account && s.settings) return s as StephonSave;
  return null;
}
