import type { CoinHighWater } from '../domain/coins';
import type { EggBaseline } from '../domain/hatch';
import { STARTER_SPECIES_ID } from '../domain/species';
import type { LocalDate, StepHistory, StepSource } from '../domain/types';

export const SAVE_VERSION = 1;

export interface GameSave {
  version: typeof SAVE_VERSION;
  createdAt: string;
  account: {
    kind: 'guest' | 'cloud';
    username: string;
    userId?: string;
    email?: string;
  };
  gotchi: {
    id: string;
    speciesId: string;
    name: string | null;
    stage: 'egg' | 'baby';
    eggReceivedAt: string;
    eggBaseline: EggBaseline;
    hatchedOn: LocalDate | null;
    genetics: { seed: number };
  };
  stepSource: StepSource;
  /** Cache of the active provider's daily totals. */
  steps: StepHistory;
  coinHighWater: CoinHighWater;
  coinsSpent: number;
  settings: { dailyGoal: number; muted: boolean };
  sim: { dayOffset: number };
  lastOpenedOn: LocalDate | null;
  lastBlissOn: LocalDate | null;
}

function uuid(): string {
  return typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : 'xxxxxxxx-xxxx-4xxx-8xxx-xxxxxxxxxxxx'.replace(/x/g, () => ((Math.random() * 16) | 0).toString(16));
}

export function newSave(opts: {
  username: string;
  today: LocalDate;
  stepsSoFarToday: number;
  account?: Partial<GameSave['account']>;
}): GameSave {
  return {
    version: SAVE_VERSION,
    createdAt: new Date().toISOString(),
    account: { kind: 'guest', username: opts.username, ...opts.account },
    gotchi: {
      id: uuid(),
      speciesId: STARTER_SPECIES_ID,
      name: null,
      stage: 'egg',
      eggReceivedAt: new Date().toISOString(),
      eggBaseline: { date: opts.today, steps: opts.stepsSoFarToday },
      hatchedOn: null,
      genetics: { seed: Math.floor(Math.random() * 1e9) },
    },
    stepSource: 'simulated',
    steps: {},
    coinHighWater: {},
    coinsSpent: 0,
    settings: { dailyGoal: 7500, muted: false },
    sim: { dayOffset: 0 },
    lastOpenedOn: opts.today,
    lastBlissOn: null,
  };
}

/** Upgrade older saves. Add a case per version bump; never drop player data. */
export function migrateSave(raw: unknown): GameSave | null {
  if (!raw || typeof raw !== 'object') return null;
  const s = raw as Partial<GameSave>;
  if (s.version === SAVE_VERSION && s.gotchi && s.account) return s as GameSave;
  return null;
}
