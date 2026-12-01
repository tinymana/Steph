import { useSyncExternalStore } from 'react';
import { coinBalance, updateHighWater } from '../domain/coins';
import { addDays, diffDays } from '../domain/dates';
import { hatchProgress } from '../domain/hatch';
import { moodForSteps, type MoodTier } from '../domain/mood';
import { reconcileTotals } from '../domain/reconcile';
import { speciesById } from '../domain/species';
import type { LocalDate } from '../domain/types';
import { LocalSaveRepository } from '../data/LocalSaveRepository';
import type { SaveRepository } from '../data/SaveRepository';
import { SupabaseSaveRepository } from '../data/SupabaseSaveRepository';
import { supabase } from '../data/supabaseClient';
import { SimulatedStepProvider } from '../providers/steps/SimulatedStepProvider';
import { Clock } from './clock';
import { newSave, type GameSave } from './save';
import { sfx } from './sfx';

export type Tab = 'home' | 'activity' | 'explore' | 'shop' | 'friends' | 'collection';
export type Screen = 'loading' | 'title' | 'auth' | 'game';

export interface WelcomeInfo {
  yesterday: LocalDate;
  steps: number | null;
  mood: MoodTier | null;
  daysAway: number;
}

export interface Toast {
  id: number;
  text: string;
}

export interface GameState {
  screen: Screen;
  tab: Tab;
  save: GameSave | null;
  today: LocalDate;
  toast: Toast | null;
  celebration: 'hatch' | 'bliss' | null;
  welcome: WelcomeInfo | null;
  walking: boolean;
  naming: boolean;
  petTick: number;
  busy: boolean;
  authError: string | null;
  syncError: string | null;
}

const SIM_HISTORY_START = '2000-01-01';

class GameStore {
  private state: GameState;
  private listeners = new Set<() => void>();
  private repo: SaveRepository = new LocalSaveRepository();
  private clock = new Clock();
  private provider = new SimulatedStepProvider();
  private saveTimer: ReturnType<typeof setTimeout> | null = null;
  private walkTimer: ReturnType<typeof setInterval> | null = null;
  private toastSeq = 0;

  constructor() {
    this.state = {
      screen: 'loading',
      tab: 'home',
      save: null,
      today: this.clock.today(),
      toast: null,
      celebration: null,
      welcome: null,
      walking: false,
      naming: false,
      petTick: 0,
      busy: false,
      authError: null,
      syncError: null,
    };
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'hidden') void this.flush();
        else if (this.state.screen === 'game') void this.onResume();
      });
    }
  }

  // ---- store plumbing -----------------------------------------------------

  subscribe = (l: () => void) => {
    this.listeners.add(l);
    return () => this.listeners.delete(l);
  };
  getState = () => this.state;

  private set(patch: Partial<GameState>) {
    this.state = { ...this.state, ...patch };
    this.listeners.forEach((l) => l());
  }

  private setSave(save: GameSave) {
    this.set({ save });
    this.schedulePersist();
  }

  private schedulePersist() {
    if (this.saveTimer) clearTimeout(this.saveTimer);
    this.saveTimer = setTimeout(() => void this.flush(), 400);
  }

  private async flush() {
    if (this.saveTimer) clearTimeout(this.saveTimer);
    this.saveTimer = null;
    if (!this.state.save) return;
    try {
      await this.repo.save(this.state.save);
      if (this.state.syncError) this.set({ syncError: null });
    } catch (e) {
      this.set({ syncError: e instanceof Error ? e.message : 'Could not save to the cloud' });
    }
  }

  private toast(text: string) {
    const id = ++this.toastSeq;
    this.set({ toast: { id, text } });
    setTimeout(() => {
      if (this.state.toast?.id === id) this.set({ toast: null });
    }, 2600);
  }

  // ---- boot / accounts ----------------------------------------------------

  private started = false;

  async init() {
    if (this.started) return;
    this.started = true;
    let save: GameSave | null = null;
    if (supabase) {
      const { data } = await supabase.auth.getSession();
      const user = data.session?.user;
      if (user) {
        this.repo = new SupabaseSaveRepository(supabase, user.id, user.email ?? undefined);
        save = await this.repo.load().catch(() => null);
      }
    }
    if (!save) {
      this.repo = new LocalSaveRepository();
      save = await this.repo.load();
    }
    if (save) this.adopt(save);
    this.set({ screen: 'title' });
  }

  /** Wire a loaded save into the clock and provider. */
  private adopt(save: GameSave) {
    this.clock.dayOffset = save.sim.dayOffset;
    this.provider = new SimulatedStepProvider(save.steps);
    this.set({ save, today: this.clock.today() });
  }

  pressStart() {
    sfx.unlock();
    sfx.muted = this.state.save?.settings.muted ?? false;
    sfx.play('tap');
    if (this.state.save) this.enterGame();
    else this.set({ screen: 'auth' });
  }

  private enterGame() {
    const save = this.state.save!;
    const today = this.clock.today();
    const welcome = this.welcomeFor(save, today);
    this.setSave({ ...save, lastOpenedOn: today });
    this.set({ screen: 'game', today, welcome });
    void this.syncSteps();
  }

  private welcomeFor(save: GameSave, today: LocalDate): WelcomeInfo | null {
    if (!save.lastOpenedOn || save.lastOpenedOn >= today) return null;
    const yesterday = addDays(today, -1);
    const steps = yesterday in save.steps ? save.steps[yesterday] : null;
    return {
      yesterday,
      steps,
      mood: steps === null ? null : moodForSteps(steps),
      daysAway: diffDays(save.lastOpenedOn, today),
    };
  }

  createGuest(username: string) {
    const today = this.clock.today();
    const save = newSave({ username: username.trim() || 'Walker', today, stepsSoFarToday: 0 });
    this.repo = new LocalSaveRepository();
    this.adopt(save);
    this.setSave(save);
    this.set({ screen: 'game', tab: 'home' });
  }

  async signUp(email: string, password: string, username: string) {
    if (!supabase) return;
    this.set({ busy: true, authError: null });
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { username: username.toLowerCase() } },
    });
    if (error || !data.user) {
      this.set({ busy: false, authError: error?.message ?? 'Sign-up failed' });
      return;
    }
    if (!data.session) {
      this.set({ busy: false, authError: 'Check your email to confirm your account, then sign in.' });
      return;
    }
    await this.startCloud(data.user.id, email, username);
  }

  async signIn(email: string, password: string) {
    if (!supabase) return;
    this.set({ busy: true, authError: null });
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error || !data.user) {
      this.set({ busy: false, authError: error?.message ?? 'Sign-in failed' });
      return;
    }
    await this.startCloud(data.user.id, email, email.split('@')[0]);
  }

  private async startCloud(userId: string, email: string, username: string) {
    this.repo = new SupabaseSaveRepository(supabase!, userId, email);
    try {
      let save = await this.repo.load();
      if (!save) {
        save = newSave({
          username,
          today: this.clock.today(),
          stepsSoFarToday: 0,
          account: { kind: 'cloud', userId, email },
        });
      }
      this.adopt(save);
      this.set({ busy: false });
      this.enterGame();
    } catch (e) {
      this.set({ busy: false, authError: e instanceof Error ? e.message : 'Could not load your save' });
    }
  }

  async signOut() {
    await this.flush();
    this.stopWalk();
    if (supabase) await supabase.auth.signOut();
    this.repo = new LocalSaveRepository();
    const local = await this.repo.load();
    this.set({ save: null, screen: 'title' });
    if (local) this.adopt(local);
  }

  // ---- steps --------------------------------------------------------------

  private async onResume() {
    const today = this.clock.today();
    if (today !== this.state.today && this.state.save) {
      this.set({ today, welcome: this.welcomeFor(this.state.save, today) });
      this.setSave({ ...this.state.save, lastOpenedOn: today });
    }
    await this.syncSteps();
  }

  /**
   * Pull totals from the provider and reconcile (ARCHITECTURE.md §5). Detects
   * mood tier-ups, the once-a-day Bliss celebration and egg crack stages.
   */
  async syncSteps() {
    const save = this.state.save;
    if (!save) return;
    const today = this.clock.today();
    const totals = await this.provider.getDailyTotals(SIM_HISTORY_START, today);
    const { history, changed } = reconcileTotals(save.steps, totals);
    if (changed.length === 0) return;

    const before = save.steps[today] ?? 0;
    const after = history[today] ?? 0;
    let next: GameSave = {
      ...save,
      steps: history,
      coinHighWater: updateHighWater(save.coinHighWater, history, save.gotchi.eggBaseline),
    };

    if (next.coinHighWater !== save.coinHighWater) {
      const coinsBefore = coinBalance(save.coinHighWater, save.coinsSpent);
      const coinsAfter = coinBalance(next.coinHighWater, next.coinsSpent);
      if (coinsAfter > coinsBefore && !this.state.walking) sfx.play('coin');
    }

    if (save.gotchi.stage === 'egg') {
      const p0 = hatchProgress(save.steps, save.gotchi.eggBaseline, today);
      const p1 = hatchProgress(history, save.gotchi.eggBaseline, today);
      if (p1.crackStage > p0.crackStage) {
        sfx.play(p1.ready ? 'hatch' : 'crack');
        if (p1.ready) this.toast('Your egg is ready to hatch! Tap it!');
      }
    } else {
      const m0 = moodForSteps(before);
      const m1 = moodForSteps(after);
      if (m1.level > m0.level) {
        const name = save.gotchi.name ?? 'Your Gotchi';
        if (m1.id === 'bliss' && save.lastBlissOn !== today) {
          next = { ...next, lastBlissOn: today };
          this.set({ celebration: 'bliss' });
          sfx.play('bliss');
        } else {
          sfx.play(`mood_${m1.id}`);
        }
        this.toast(`${name} is ${m1.name}!`);
      }
    }
    this.setSave(next);
  }

  addSteps(n: number) {
    if (!this.state.save) return;
    this.provider.addSteps(this.clock.today(), n);
    void this.syncSteps();
  }

  toggleWalk() {
    if (this.walkTimer) return this.stopWalk();
    this.set({ walking: true });
    let tick = 0;
    this.walkTimer = setInterval(() => {
      // ~35 steps per tick ≈ a brisk walk on fast-forward
      this.addSteps(25 + Math.floor(Math.random() * 25));
      if (tick++ % 2 === 0) sfx.play('step');
    }, 220);
  }

  private stopWalk() {
    if (this.walkTimer) clearInterval(this.walkTimer);
    this.walkTimer = null;
    if (this.state.walking) this.set({ walking: false });
  }

  /** Simulated time travel: finish today (recorded, even if 0) and start tomorrow. */
  nextDay() {
    const save = this.state.save;
    if (!save) return;
    this.stopWalk();
    this.provider.touchDay(this.clock.today());
    void this.syncSteps().then(() => {
      const s = this.state.save!;
      this.clock.dayOffset += 1;
      const today = this.clock.today();
      const welcome = this.welcomeFor(s, today);
      this.setSave({ ...s, sim: { dayOffset: this.clock.dayOffset }, lastOpenedOn: today });
      this.set({ today, welcome });
      sfx.play('mood_sleepy');
    });
  }

  seedHistory() {
    this.provider.seedHistory(this.clock.today(), 400);
    void this.syncSteps();
    this.toast('Added a year of simulated history');
  }

  // ---- gotchi -------------------------------------------------------------

  hatch() {
    const save = this.state.save;
    if (!save || save.gotchi.stage !== 'egg') return;
    const today = this.clock.today();
    if (!hatchProgress(save.steps, save.gotchi.eggBaseline, today).ready) {
      sfx.play('wobble');
      return;
    }
    sfx.play('hatch');
    this.set({ celebration: 'hatch' });
    this.setSave({ ...save, gotchi: { ...save.gotchi, stage: 'baby', hatchedOn: today } });
    setTimeout(() => this.set({ celebration: null, naming: true }), 2400);
  }

  nameGotchi(name: string) {
    const save = this.state.save;
    const clean = name.trim().slice(0, 12);
    if (!save || !clean) return;
    this.setSave({ ...save, gotchi: { ...save.gotchi, name: clean } });
    this.set({ naming: false });
    const species = speciesById(save.gotchi.speciesId);
    this.toast(`Welcome, ${clean} the ${species?.name ?? 'Gotchi'}!`);
    sfx.play('mood_happy');
  }

  pet() {
    sfx.play('pet');
    this.set({ petTick: this.state.petTick + 1 });
  }

  // ---- settings / ui ------------------------------------------------------

  setTab(tab: Tab) {
    if (tab !== this.state.tab) sfx.play('tap');
    this.set({ tab });
  }

  setGoal(goal: number) {
    const save = this.state.save;
    if (!save) return;
    const g = Math.min(50000, Math.max(1000, Math.round(goal / 500) * 500));
    this.setSave({ ...save, settings: { ...save.settings, dailyGoal: g } });
  }

  toggleMute() {
    const save = this.state.save;
    if (!save) return;
    const muted = !save.settings.muted;
    sfx.muted = muted;
    this.setSave({ ...save, settings: { ...save.settings, muted } });
  }

  dismissWelcome() {
    this.set({ welcome: null });
  }

  endCelebration() {
    this.set({ celebration: null });
  }

  async resetSave() {
    this.stopWalk();
    await this.repo.clear();
    this.clock.dayOffset = 0;
    this.provider = new SimulatedStepProvider();
    this.set({ save: null, screen: 'auth', tab: 'home', welcome: null, today: this.clock.today() });
  }
}

export const game = new GameStore();

/** Subscribe a component to the game state (state object is immutable per change). */
export function useGame(): GameState {
  return useSyncExternalStore(game.subscribe, game.getState);
}
