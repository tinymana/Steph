import { addDays, weekday } from '../../domain/dates';
import type { DailyStepTotal, LocalDate, StepHistory } from '../../domain/types';
import type { PermissionResult, StepProvider } from './StepProvider';

/**
 * Development / browser-testing provider. NEVER verified: its data must never
 * reach leaderboards, leagues or real coins (DECISIONS.md A-06).
 */
export class SimulatedStepProvider implements StepProvider {
  readonly source = 'simulated' as const;
  readonly verified = false;
  readonly label = 'Simulated steps';
  private days: StepHistory;
  private listeners = new Set<() => void>();

  constructor(initial: StepHistory = {}) {
    this.days = { ...initial };
  }

  async isAvailable() {
    return true;
  }

  async requestPermission(): Promise<PermissionResult> {
    return 'granted';
  }

  async getDailyTotals(from: LocalDate, to: LocalDate): Promise<DailyStepTotal[]> {
    return Object.entries(this.days)
      .filter(([d]) => d >= from && d <= to)
      .map(([date, steps]) => ({ date, steps }))
      .sort((a, b) => (a.date < b.date ? -1 : 1));
  }

  subscribe(onChange: () => void) {
    this.listeners.add(onChange);
    return () => this.listeners.delete(onChange);
  }

  // ---- dev controls -------------------------------------------------------

  addSteps(date: LocalDate, n: number) {
    this.days[date] = (this.days[date] ?? 0) + n;
    this.emit();
  }

  /** Mark a day as recorded (the simulated "phone" was on), even with 0 steps. */
  touchDay(date: LocalDate) {
    if (!(date in this.days)) {
      this.days[date] = 0;
      this.emit();
    }
  }

  /**
   * Fill empty days before `today` with a believable pattern, including
   * deliberate missing days (~8%) and recorded zero days (~4%).
   */
  seedHistory(today: LocalDate, days: number, seed = 7) {
    let s = seed;
    const rand = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    for (let i = 1; i <= days; i++) {
      const d = addDays(today, -i);
      if (d in this.days) continue;
      const r = rand();
      if (r < 0.08) continue; // missing — phone off / not synced
      if (r < 0.12) {
        this.days[d] = 0; // recorded rest day
        continue;
      }
      const wd = weekday(d);
      const weekend = wd === 0 || wd === 6;
      let steps = weekend ? 3000 + rand() * 9000 : 5500 + rand() * 5000;
      if (rand() < 0.07) steps = 15000 + rand() * 8000; // big hike day
      this.days[d] = Math.round(steps);
    }
    this.emit();
  }

  snapshot(): StepHistory {
    return { ...this.days };
  }

  private emit() {
    this.listeners.forEach((l) => l());
  }
}
