import type { SupabaseClient } from '@supabase/supabase-js';
import { newSave, type GameSave } from '../game/save';
import type { StepHistory } from '../domain/types';
import { LocalSaveRepository } from './LocalSaveRepository';
import type { SaveRepository } from './SaveRepository';

/**
 * Cloud save for signed-in players (DATABASE_SCHEMA.md). Persists the profile
 * goal, the active gotchi and SIMULATED step days. Verified steps are never
 * written from here — only via the sync_verified_steps RPC in the native app.
 * Device-only state (mute, sim clock, practice coins) is cached locally.
 *
 * NOTE: verified against a local Postgres with the migrations; not yet
 * smoke-tested against a live Supabase project (DECISIONS.md R-11).
 */
export class SupabaseSaveRepository implements SaveRepository {
  readonly kind = 'supabase' as const;
  private cache: LocalSaveRepository;
  private savedSteps: StepHistory = {};

  constructor(
    private client: SupabaseClient,
    private userId: string,
    private email?: string,
  ) {
    this.cache = new LocalSaveRepository(`steppah.cache.${userId}`);
  }

  async load(): Promise<GameSave | null> {
    const cached = await this.cache.load();
    const [profile, gotchi, days] = await Promise.all([
      this.client.from('profiles').select('username, daily_goal').eq('id', this.userId).single(),
      this.client.from('gotchis').select('*').eq('owner_id', this.userId).eq('is_active', true).maybeSingle(),
      this.client.from('simulated_step_days').select('local_date, steps').eq('user_id', this.userId),
    ]);
    if (profile.error) throw profile.error;
    if (!gotchi.data) return null; // new player: caller creates the egg

    const steps: StepHistory = {};
    for (const r of days.data ?? []) steps[r.local_date as string] = r.steps as number;
    this.savedSteps = { ...steps };

    const g = gotchi.data;
    const base =
      cached ??
      newSave({ username: profile.data.username, today: g.egg_baseline_date, stepsSoFarToday: 0 });

    return {
      ...base,
      account: { kind: 'cloud', username: profile.data.username, userId: this.userId, email: this.email },
      gotchi: {
        id: g.id,
        speciesId: g.species_id ?? base.gotchi.speciesId,
        name: g.name,
        stage: g.stage === 'egg' ? 'egg' : 'baby',
        eggReceivedAt: g.egg_received_at,
        eggBaseline: { date: g.egg_baseline_date, steps: g.egg_baseline_steps },
        hatchedOn: g.hatched_at ? String(g.hatched_at).slice(0, 10) : null,
        genetics: { seed: Number(g.genetics?.seed ?? base.gotchi.genetics.seed) },
      },
      steps,
      settings: { ...base.settings, dailyGoal: profile.data.daily_goal },
    };
  }

  async save(save: GameSave): Promise<void> {
    await this.cache.save(save);
    const g = save.gotchi;
    const gotchiWrite = this.client.from('gotchis').upsert({
      id: g.id,
      owner_id: this.userId,
      species_id: g.stage === 'egg' ? null : g.speciesId,
      name: g.name,
      stage: g.stage,
      genetics: g.genetics,
      egg_received_at: g.eggReceivedAt,
      egg_baseline_date: g.eggBaseline.date,
      egg_baseline_steps: g.eggBaseline.steps,
      hatched_at: g.hatchedOn,
      is_active: true,
    });

    const changed = Object.entries(save.steps)
      .filter(([d, s]) => this.savedSteps[d] !== s)
      .map(([local_date, steps]) => ({ user_id: this.userId, local_date, steps }));
    const stepWrite = changed.length
      ? this.client.from('simulated_step_days').upsert(changed)
      : Promise.resolve({ error: null });

    const goalWrite = this.client
      .from('profiles')
      .update({ daily_goal: save.settings.dailyGoal })
      .eq('id', this.userId);

    const results = await Promise.all([gotchiWrite, stepWrite, goalWrite]);
    const err = results.find((r) => r.error)?.error;
    if (err) throw err;
    this.savedSteps = { ...save.steps };
  }

  async clear(): Promise<void> {
    await this.cache.clear();
    await this.client.from('gotchis').update({ is_active: false }).eq('owner_id', this.userId);
  }
}
