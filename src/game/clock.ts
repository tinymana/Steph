import { toLocalDate } from '../domain/dates';
import type { LocalDate } from '../domain/types';

/** All game code reads time through a Clock so simulated mode can time-travel. */
export class Clock {
  constructor(public dayOffset = 0) {}
  now(): Date {
    return new Date(Date.now() + this.dayOffset * 86_400_000);
  }
  today(): LocalDate {
    return toLocalDate(this.now());
  }
}
