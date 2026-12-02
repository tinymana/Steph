import type { DailyStepTotal, LocalDate, StepSource } from '../../domain/types';

export type PermissionResult = 'granted' | 'denied' | 'unavailable';

/**
 * Every step source implements this contract (ARCHITECTURE.md §3).
 * Providers report DAILY TOTALS only — never individual samples or locations.
 */
export interface StepProvider {
  readonly source: StepSource;
  /** Only native health providers are verified; simulated never is. */
  readonly verified: boolean;
  readonly label: string;
  isAvailable(): Promise<boolean>;
  requestPermission(): Promise<PermissionResult>;
  /** Days that have data in [from, to]. A missing day is simply absent. */
  getDailyTotals(from: LocalDate, to: LocalDate): Promise<DailyStepTotal[]>;
  /** Optional push notification that totals changed. Returns an unsubscribe. */
  subscribe?(onChange: () => void): () => void;
}
