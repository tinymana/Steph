export type MoodId =
  | 'disgusted'
  | 'angry'
  | 'unimpressed'
  | 'skeptical'
  | 'amused'
  | 'smug'
  | 'superior'
  | 'ascended';

export interface MoodTier {
  id: MoodId;
  name: string;
  /** Inclusive lower bound of today's steps. */
  min: number;
  level: number; // 0..7
}

/** Approved tiers (DECISIONS.md A-02). Do not change without approval. */
export const MOOD_TIERS: readonly MoodTier[] = [
  { id: 'disgusted', name: 'Disgusted', min: 0, level: 0 },
  { id: 'angry', name: 'Angry', min: 1_000, level: 1 },
  { id: 'unimpressed', name: 'Unimpressed', min: 2_500, level: 2 },
  { id: 'skeptical', name: 'Skeptical', min: 5_000, level: 3 },
  { id: 'amused', name: 'Amused', min: 7_500, level: 4 },
  { id: 'smug', name: 'Smug', min: 10_000, level: 5 },
  { id: 'superior', name: 'Superior', min: 15_000, level: 6 },
  { id: 'ascended', name: 'Ascended Chad', min: 20_000, level: 7 },
];

/** Daily mood benefits cap here; extra steps still count everywhere else (A-03). */
export const MOOD_CAP = 20_000;

export function moodForSteps(steps: number): MoodTier {
  const s = Math.min(Math.max(0, steps), MOOD_CAP);
  for (let i = MOOD_TIERS.length - 1; i >= 0; i--) if (s >= MOOD_TIERS[i].min) return MOOD_TIERS[i];
  return MOOD_TIERS[0];
}

export interface MoodProgress {
  current: MoodTier;
  next: MoodTier | null;
  stepsToNext: number;
  /** 0..1 through the current tier (1 at Ascended). */
  fraction: number;
  /** 0..1 toward the daily cap. */
  dailyFraction: number;
}

export function moodProgress(steps: number): MoodProgress {
  const current = moodForSteps(steps);
  const next = MOOD_TIERS[current.level + 1] ?? null;
  const capped = Math.min(Math.max(0, steps), MOOD_CAP);
  if (!next) return { current, next, stepsToNext: 0, fraction: 1, dailyFraction: 1 };
  return {
    current,
    next,
    stepsToNext: next.min - capped,
    fraction: (capped - current.min) / (next.min - current.min),
    dailyFraction: capped / MOOD_CAP,
  };
}
