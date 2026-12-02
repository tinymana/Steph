import type { LocalDate, StepHistory } from './types';

export type MilestoneKind = 'lifetime' | 'day' | 'streak';

export interface Milestone {
  id: string;
  kind: MilestoneKind;
  target: number;
  label: string;
}

const LIFETIME = [10_000, 50_000, 100_000, 250_000, 500_000, 1_000_000, 2_500_000, 5_000_000, 10_000_000];
const DAY = [5_000, 10_000, 15_000, 20_000];
const STREAK = [3, 7, 30];

function compact(n: number): string {
  return n >= 1_000_000 ? `${n / 1_000_000}M` : `${n / 1_000}k`;
}

export const MILESTONES: readonly Milestone[] = [
  ...LIFETIME.map((t) => ({ id: `life_${t}`, kind: 'lifetime' as const, target: t, label: `${compact(t)} lifetime steps` })),
  ...DAY.map((t) => ({ id: `day_${t}`, kind: 'day' as const, target: t, label: `${compact(t)} steps in one day` })),
  ...STREAK.map((t) => ({ id: `streak_${t}`, kind: 'streak' as const, target: t, label: `${t}-day goal streak` })),
];

export interface MilestoneStatus extends Milestone {
  achievedOn: LocalDate | null;
  progress: number; // 0..1
  current: number;
}

/** Walk the history chronologically and find when each milestone was first reached. */
export function evaluateMilestones(history: StepHistory, goal: number, today: LocalDate): MilestoneStatus[] {
  const dates = Object.keys(history).filter((d) => d <= today).sort();
  const achieved = new Map<string, LocalDate>();
  let lifetime = 0;
  let bestDay = 0;
  let streak = 0;
  let bestStreak = 0;
  let prev: LocalDate | null = null;

  for (const d of dates) {
    const s = history[d];
    lifetime += s;
    bestDay = Math.max(bestDay, s);
    const consecutive = prev !== null && nextDay(prev) === d;
    streak = s >= goal ? (consecutive ? streak + 1 : 1) : 0;
    bestStreak = Math.max(bestStreak, streak);
    prev = d;
    for (const m of MILESTONES) {
      if (achieved.has(m.id)) continue;
      const value = m.kind === 'lifetime' ? lifetime : m.kind === 'day' ? s : streak;
      if (value >= m.target) achieved.set(m.id, d);
    }
  }

  return MILESTONES.map((m) => {
    const current = m.kind === 'lifetime' ? lifetime : m.kind === 'day' ? bestDay : bestStreak;
    return {
      ...m,
      achievedOn: achieved.get(m.id) ?? null,
      current,
      progress: Math.min(1, current / m.target),
    };
  });
}

function nextDay(d: LocalDate): LocalDate {
  const [y, m, day] = d.split('-').map(Number);
  const t = new Date(Date.UTC(y, m - 1, day + 1));
  return t.toISOString().slice(0, 10);
}
