import { registerPlugin, type PluginListenerHandle } from '@capacitor/core';
import type { DailyStepTotal, LocalDate } from '../../domain/types';
import type { PermissionResult, StepProvider } from './StepProvider';

/**
 * Apple Health provider (docs/HEALTHKIT_INTEGRATION.md). Works only inside the
 * iOS app: the native side is native/stephon-healthkit (Swift). A browser can't
 * reach HealthKit, so on the web isAvailable() is false.
 */
interface StephonHealthKitPlugin {
  isAvailable(): Promise<{ available: boolean }>;
  requestAuthorization(): Promise<{ requested: boolean }>;
  queryDailySteps(o: { from: string; to: string }): Promise<{ days: DailyStepTotal[]; queriedAt: string }>;
  enableBackgroundUpdates(): Promise<{ enabled: boolean; error?: string }>;
  addListener(event: 'stepsChanged', cb: () => void): Promise<PluginListenerHandle>;
  setSiriLines(o: { json: string }): Promise<void>;
}

const HealthKit = registerPlugin<StephonHealthKitPlugin>('StephonHealthKit');

/** Hand the Siri shortcut his lines (it runs natively, without the app's JavaScript). Best effort. */
export async function setSiriLines(json: string) {
  try { await HealthKit.setSiriLines({ json }); } catch { /* web, or an older native build */ }
}

export class HealthKitStepProvider implements StepProvider {
  readonly source = 'healthkit' as const;
  readonly verified = true;
  readonly label = 'Apple Health';

  async isAvailable() {
    try {
      return (await HealthKit.isAvailable()).available;
    } catch {
      return false; // web, or plugin missing
    }
  }

  async requestPermission(): Promise<PermissionResult> {
    try {
      // iOS never says whether read access was denied; "granted" means the sheet was handled.
      return (await HealthKit.requestAuthorization()).requested ? 'granted' : 'denied';
    } catch {
      return 'unavailable';
    }
  }

  /** Throws if Health can't be read right now (e.g. phone locked); callers keep the last sync time. */
  async getDailyTotals(from: LocalDate, to: LocalDate): Promise<DailyStepTotal[]> {
    return (await HealthKit.queryDailySteps({ from, to })).days;
  }

  subscribe(onChange: () => void) {
    let handle: PluginListenerHandle | null = null;
    let stopped = false;
    void HealthKit.enableBackgroundUpdates().catch(() => undefined);
    void HealthKit.addListener('stepsChanged', onChange).then((h) => {
      if (stopped) void h.remove();
      else handle = h;
    });
    return () => {
      stopped = true;
      void handle?.remove();
    };
  }
}
