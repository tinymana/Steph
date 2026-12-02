/** A calendar date in the player's local time zone, formatted YYYY-MM-DD. */
export type LocalDate = string;

/**
 * Daily step totals keyed by local date. A date that is present is a
 * *recorded* day (its value may be 0). A date that is absent is *missing*.
 */
export type StepHistory = Record<LocalDate, number>;

export type StepSource = 'simulated' | 'healthkit' | 'health_connect';

export interface DailyStepTotal {
  date: LocalDate;
  steps: number;
}

export type DayState = 'recorded' | 'missing' | 'future';
