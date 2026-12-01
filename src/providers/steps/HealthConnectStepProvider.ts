import type { DailyStepTotal } from '../../domain/types';
import type { PermissionResult, StepProvider } from './StepProvider';

/** Android Health Connect — planned for a later release (ROADMAP Phase 6). */
export class HealthConnectStepProvider implements StepProvider {
  readonly source = 'health_connect' as const;
  readonly verified = true;
  readonly label = 'Health Connect';
  async isAvailable() {
    return false;
  }
  async requestPermission(): Promise<PermissionResult> {
    return 'unavailable';
  }
  async getDailyTotals(): Promise<DailyStepTotal[]> {
    return [];
  }
}
