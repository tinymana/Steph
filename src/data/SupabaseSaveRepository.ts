import type { SupabaseClient } from '@supabase/supabase-js';
import { newSave, type ShellId, type StephonSave } from '../game/save';
import type { Intensity } from '../domain/dialogue/pools';
import type { StepHistory } from '../domain/types';
import { LocalSaveRepository } from './LocalSaveRepository';
import type { SaveRepository } from './SaveRepository';

/**
 * Cloud save for signed-in players (DATABASE_SCHEMA.md): profile settings,
 * SIMULATED activity days and rest days. Verified steps are written only by the
 * sync_verified_steps RPC from the native app. Device-only state (sound, sim
 * clock, inbox preview) is cached locally.
 *
 * Verified against a local Postgres with the migrations; not yet smoke-tested
 * against a live Supabase project (DECISIONS.md R-09).
 */
export class SupabaseSaveRepository implements SaveRepository {
  readonly kind = 'supabase' as const;
  private cache: LocalSaveRepository;
  private savedSteps: StepHistory = {};
  private savedRest = new Set<string>();

  constructor(private client: SupabaseClient, private userId: string, private email?: string) {
    this.cache = new LocalSaveRepository(`stephon.cache.${userId}`);
  }

  async load(): Promise<StephonSave | null> {
    const cached = await this.cache.load();
    const [profile, days, rest] = await Promise.all([
      this.client.from('profiles').select('username, daily_goal, roast_intensity, shell_id').eq('id', this.userId).single(),
      this.client.from('simulated_activity_days').select('local_date, steps').eq('user_id', this.userId),
      this.client.from('rest_periods').select('starts_on').eq('user_id', this.userId).eq('kind', 'rest'),
    ]);
    if (profile.error) throw profile.error;
    const steps: StepHistory = {};
    for (const r of days.data ?? []) steps[r.local_date as string] = r.steps as number;
    this.savedSteps = { ...steps };
    const restDays = (rest.data ?? []).map((r) => r.starts_on as string);
    this.savedRest = new Set(restDays);
    if (!cached && Object.keys(steps).length === 0) return null; // brand-new player

    const base = cached ?? newSave(profile.data.username, new Date().toISOString().slice(0, 10));
    return {
      ...base,
      account: { kind: 'cloud', username: profile.data.username, userId: this.userId, email: this.email },
      steps,
      restDays,
      settings: {
        ...base.settings,
        dailyGoal: profile.data.daily_goal,
        intensity: profile.data.roast_intensity as Intensity,
        shell: profile.data.shell_id as ShellId,
      },
    };
  }

  async save(save: StephonSave): Promise<void> {
    await this.cache.save(save);
    const changed = Object.entries(save.steps)
      .filter(([d, s]) => this.savedSteps[d] !== s)
      .map(([local_date, steps]) => ({ user_id: this.userId, local_date, steps }));
    const newRest = save.restDays.filter((d) => !this.savedRest.has(d));
    const removedRest = [...this.savedRest].filter((d) => !save.restDays.includes(d));

    const writes = [
      this.client.from('profiles').update({
        daily_goal: save.settings.dailyGoal,
        roast_intensity: save.settings.intensity,
        shell_id: save.settings.shell,
      }).eq('id', this.userId),
      changed.length ? this.client.from('simulated_activity_days').upsert(changed) : null,
      newRest.length
        ? this.client.from('rest_periods').insert(newRest.map((d) => ({ user_id: this.userId, kind: 'rest', starts_on: d, ends_on: d })))
        : null,
      removedRest.length
        ? this.client.from('rest_periods').delete().eq('user_id', this.userId).eq('kind', 'rest').in('starts_on', removedRest)
        : null,
    ].filter(Boolean);

    const results = await Promise.all(writes);
    const err = results.find((r) => r && 'error' in r && r.error)?.error;
    if (err) throw err;
    this.savedSteps = { ...save.steps };
    this.savedRest = new Set(save.restDays);
  }

  async clear(): Promise<void> {
    await this.cache.clear();
    await this.client.from('simulated_activity_days').delete().eq('user_id', this.userId);
  }
}
