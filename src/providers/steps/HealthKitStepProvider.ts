import type { DailyStepTotal, LocalDate } from '../../domain/types';
import type { PermissionResult, StepProvider } from './StepProvider';

/**
 * Apple HealthKit provider — Phase 5. A browser CANNOT access HealthKit; this
 * only works inside the Capacitor iOS shell with a native plugin exposing:
 *
 *   requestAuthorization({ read: ['stepCount'] })
 *   queryDailySteps({ from, to })  // HKStatisticsCollectionQuery, cumulativeSum,
 *                                  // daily buckets anchored at local midnight
 *                                  // (de-duplicates iPhone + Apple Watch)
 *   addListener('stepsChanged')    // HKObserverQuery + background delivery
 *
 * Totals go to Supabase only via the sync_verified_steps RPC.
 */
interface HealthKitPlugin {
  isAvailable(): Promise<{ available: boolean }>;
  requestAuthorization(o: { read: string[] }): Promise<{ granted: boolean }>;
  queryDailySteps(o: { from: string; to: string }): Promise<{ days: DailyStepTotal[] }>;
}

function getPlugin(): HealthKitPlugin | null {
  const cap = (globalThis as { Capacitor?: { Plugins?: Record<string, unknown> } }).Capacitor;
  return (cap?.Plugins?.SteppahHealthKit as HealthKitPlugin | undefined) ?? null;
}

export class HealthKitStepProvider implements StepProvider {
  readonly source = 'healthkit' as const;
  readonly verified = true;
  readonly label = 'Apple Health';

  async isAvailable() {
    const p = getPlugin();
    return p ? (await p.isAvailable()).available : false;
  }

  async requestPermission(): Promise<PermissionResult> {
    const p = getPlugin();
    if (!p) return 'unavailable';
    return (await p.requestAuthorization({ read: ['stepCount'] })).granted ? 'granted' : 'denied';
  }

  async getDailyTotals(from: LocalDate, to: LocalDate): Promise<DailyStepTotal[]> {
    const p = getPlugin();
    if (!p) return [];
    return (await p.queryDailySteps({ from, to })).days;
  }
}
