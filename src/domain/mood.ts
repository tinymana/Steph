export type MoodId =
  | 'sleepy'
  | 'bored'
  | 'content'
  | 'happy'
  | 'excited'
  | 'ecstatic'
  | 'supercharged'
  | 'bliss';

export interface MoodTier {
  id: MoodId;
  name: string;
  /** Inclusive lower bound of today's steps. */
  min: number;
  level: number; // 0..7
}

/** Approved tiers (DECISIONS.md A-03). Do not change without approval. */
export const MOOD_TIERS: readonly MoodTier[] = [
  { id: 'sleepy', name: 'Sleepy', min: 0, level: 0 },
  { id: 'bored', name: 'Bored', min: 1_000, level: 1 },
  { id: 'content', name: 'Content', min: 2_500, level: 2 },
  { id: 'happy', name: 'Happy', min: 5_000, level: 3 },
  { id: 'excited', name: 'Excited', min: 7_500, level: 4 },
  { id: 'ecstatic', name: 'Ecstatic', min: 10_000, level: 5 },
  { id: 'supercharged', name: 'Supercharged', min: 15_000, level: 6 },
  { id: 'bliss', name: 'Gotchi Bliss', min: 20_000, level: 7 },
];

/** Daily happiness caps here; extra steps still count everywhere else (A-04). */
export const HAPPINESS_CAP = 20_000;

export function moodForSteps(steps: number): MoodTier {
  const s = Math.min(Math.max(0, steps), HAPPINESS_CAP);
  for (let i = MOOD_TIERS.length - 1; i >= 0; i--) {
    if (s >= MOOD_TIERS[i].min) return MOOD_TIERS[i];
  }
  return MOOD_TIERS[0];
}

export function moodById(id: MoodId): MoodTier {
  return MOOD_TIERS.find((t) => t.id === id)!;
}

export interface MoodProgress {
  current: MoodTier;
  next: MoodTier | null;
  stepsToNext: number;
  /** 0..1 progress through the current tier (1 at Gotchi Bliss). */
  fraction: number;
  /** 0..1 progress toward the daily happiness cap. */
  dailyFraction: number;
}

export function moodProgress(steps: number): MoodProgress {
  const current = moodForSteps(steps);
  const next = MOOD_TIERS[current.level + 1] ?? null;
  const capped = Math.min(Math.max(0, steps), HAPPINESS_CAP);
  if (!next) {
    return { current, next, stepsToNext: 0, fraction: 1, dailyFraction: 1 };
  }
  return {
    current,
    next,
    stepsToNext: next.min - capped,
    fraction: (capped - current.min) / (next.min - current.min),
    dailyFraction: capped / HAPPINESS_CAP,
  };
}
