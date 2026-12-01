import type { LocalDate, StepHistory } from './types';

export interface Trophy {
  id: string;
  name: string;
  description: string;
  threshold: number; // lifetime steps
}

/** Hall of Chad lifetime trophies (approved, brief §10). Permanent once earned. */
export const LIFETIME_TROPHIES: readonly Trophy[] = [
  { id: 'baby_steps', name: 'Baby Steps', description: '1,000 lifetime steps', threshold: 1_000 },
  { id: 'neighborhood_menace', name: 'Neighborhood Menace', description: '10,000 lifetime steps', threshold: 10_000 },
  { id: 'sidewalk_specialist', name: 'Sidewalk Specialist', description: '100,000 lifetime steps', threshold: 100_000 },
  { id: 'million_step_chad', name: 'Million Step Chad', description: '1 million lifetime steps', threshold: 1_000_000 },
  { id: 'certified_menace', name: 'Certified Menace', description: '5 million lifetime steps', threshold: 5_000_000 },
  { id: 'walking_machine', name: 'Walking Machine', description: '10 million lifetime steps', threshold: 10_000_000 },
  { id: 'immortal_chad', name: 'Immortal Chad', description: '25 million lifetime steps', threshold: 25_000_000 },
];

export interface TrophyStatus extends Trophy {
  earnedOn: LocalDate | null;
  progress: number;
}

export function evaluateTrophies(history: StepHistory, today: LocalDate): TrophyStatus[] {
  const dates = Object.keys(history).filter((d) => d <= today).sort();
  const earned = new Map<string, LocalDate>();
  let total = 0;
  for (const d of dates) {
    total += history[d];
    for (const t of LIFETIME_TROPHIES) if (!earned.has(t.id) && total >= t.threshold) earned.set(t.id, d);
  }
  return LIFETIME_TROPHIES.map((t) => ({
    ...t,
    earnedOn: earned.get(t.id) ?? null,
    progress: Math.min(1, total / t.threshold),
  }));
}

/** Count of days at or above each big-day threshold (lifetime stats). */
export function bigDayCounts(history: StepHistory, today: LocalDate) {
  let k10 = 0, k15 = 0, k20 = 0;
  for (const [d, s] of Object.entries(history)) {
    if (d > today) continue;
    if (s >= 10_000) k10++;
    if (s >= 15_000) k15++;
    if (s >= 20_000) k20++;
  }
  return { k10, k15, k20 };
}
