import { useSyncExternalStore } from 'react';
import { Capacitor } from '@capacitor/core';
import { addDays, diffDays } from '../domain/dates';
import { pickLine, type Facts } from '../domain/dialogue/engine';
import type { DialogueEvent, Intensity } from '../domain/dialogue/pools';
import { moodForSteps, moodProgress, MOOD_TIERS } from '../domain/mood';
import { reconcileTotals } from '../domain/reconcile';
import type { LocalDate } from '../domain/types';
import { LocalSaveRepository } from '../data/LocalSaveRepository';
import type { SaveRepository } from '../data/SaveRepository';
import { SupabaseSaveRepository } from '../data/SupabaseSaveRepository';
import { supabase } from '../data/supabaseClient';
import { HealthKitStepProvider } from '../providers/steps/HealthKitStepProvider';
import { SimulatedStepProvider } from '../providers/steps/SimulatedStepProvider';
import type { StepProvider } from '../providers/steps/StepProvider';
import { Clock } from './clock';
import { newSave, type FaceStyle, type InboxItem, type ShellId, type StephonSave } from './save';
import { sfx, type SfxKey } from './sfx';
import { loadVoiceManifest, playVoice, stopVoice } from './voice';
import { planReminders, type NagMode } from '../domain/reminders';
import { goalStreak, greetingFor, isComeback, thousandCrossed, weekVsLast, type GreetPart } from '../domain/moments';
import { THOUSANDS } from '../domain/dialogue/packs';
import { LIFETIME_MARKS } from '../domain/dialogue/pack3';
import { judgeDare, makeDare } from '../domain/dare';
import { siriPack } from '../domain/siri';
import { compareDuel, duelLink, myCard, parseDuel } from '../domain/duel';
import { sumRange, weekStart } from '../domain/moments';
import { App as CapApp } from '@capacitor/app';
import { gcAuthenticate, gcFriendsWeekly, gcShowLeaderboard, gcSubmitWeekly, standings, type GCEntry } from './gameCenter';
import { Share } from '@capacitor/share';
import { setSiriLines } from '../providers/steps/HealthKitStepProvider';
import { SHELL_UNLOCKS } from '../domain/unlocks';
import { START_SCREENS } from '../domain/startScreens';
import { SHELLS } from '../ui/device/shells';
import { buzz } from './haptics';
import { updateWidget } from './widget';
import { applyReminderPlan, collectDelivered, installNotificationSounds, notifPermission, requestNotifPermission, setupNotificationActions, type NotifPermission } from './notifications';

export type Tab = 'stephon' | 'stats' | 'leagues' | 'hall' | 'customize' | 'texts' | 'settings';
export type Screen = 'loading' | 'title' | 'auth' | 'game';

/** Data older than this is "stale": Stephon never judges activity on it. */
export const STALE_MS = 3 * 60 * 60 * 1000;
const SAVE_KEY = 'stephon.save.v1';
const RECENT_MAX = 12;
/** Running inside the iOS app (Capacitor) rather than a browser. */
export const IS_NATIVE = Capacitor.isNativePlatform();
/** Phone-app UI (no roadmap teasers). `?phoneui` previews it in a browser, e.g. for store screenshots. */
/**
 * Testing build: lets the team preview every cosmetic (Style → "Preview everything").
 * Set to false before the App Store build (docs/LAUNCH_CHECKLIST.md). The web prototype always allows it.
 */
export const TESTING_BUILD = true;
export const CAN_PREVIEW_ALL = TESTING_BUILD || !IS_NATIVE;
export const PHONE_UI = IS_NATIVE || (typeof location !== 'undefined' && /[?&]phoneui\b/.test(location.search));

export interface Remark {
  key: number;
  id: string;
  text: string;
}

/** A one-shot scene for the LCD (SHHH reactions etc.). */
export interface Cue { key: number; name: 'shush1' | 'shush2' | 'shush3' | 'shush4' | 'unshush' | 'sulkPoke' }

/** Minutes of silence per shush level: he holds a grudge longer each time. */
export const SHUSH_MINUTES = [15, 30, 60, 60] as const;

export interface Welcome {
  yesterday: LocalDate;
  steps: number | null;
  morning: string;
}

export interface GameState {
  screen: Screen;
  tab: Tab;
  save: StephonSave | null;
  today: LocalDate;
  now: number;
  remark: Remark | null;
  tapTick: number;
  tierUpTick: number;
  /** True while Stephon is saying something (mouth/bob animation). */
  talking: boolean;
  cue: Cue | null;
  /** Next planned reminder (ISO) — shown in Settings. */
  nextReminder: string | null;
  notifPermission: NotifPermission;
  walking: boolean;
  toast: { id: number; text: string } | null;
  welcome: Welcome | null;
  busy: boolean;
  authError: string | null;
  syncError: string | null;
  /** Game Center: signed in?, and this week's friends board (null = not loaded / not available). */
  gc?: { ok: boolean; name: string; entries: GCEntry[] | null; error?: boolean };
}

class GameStore {
  private state: GameState;
  private listeners = new Set<() => void>();
  private repo: SaveRepository = new LocalSaveRepository(SAVE_KEY);
  private clock = new Clock();
  private provider: StepProvider = new SimulatedStepProvider();
  /** Set only when steps are simulated (browser prototype). */
  private sim: SimulatedStepProvider | null = null;
  private unsubscribeProvider: (() => void) | null = null;
  private pollTimer: ReturnType<typeof setInterval> | null = null;
  private saveTimer: ReturnType<typeof setTimeout> | null = null;
  private walkTimer: ReturnType<typeof setInterval> | null = null;
  private recent: string[] = [];
  private seq = 0;
  private talkTimer: ReturnType<typeof setTimeout> | null = null;
  private replanTimer: ReturnType<typeof setTimeout> | null = null;
  private sulkTick = 0;
  private lastSaidAt = 0;
  private started = false;

  constructor() {
    this.state = {
      screen: 'loading', tab: 'stephon', save: null, today: this.clock.today(), now: Date.now(),
      remark: null, tapTick: 0, tierUpTick: 0, talking: false, cue: null, nextReminder: null, notifPermission: 'unsupported', walking: false, toast: null, welcome: null,
      busy: false, authError: null, syncError: null,
    };
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'hidden') void this.flush();
        else if (this.state.screen === 'game') this.onResume();
      });
      setInterval(() => {
        this.set({ now: Date.now() }); // keeps "synced Xm ago" fresh
        // Silent treatment ran out: he comes back on his own, loudly.
        const sh = this.state.save?.shush;
        if (sh && !sh.over && !this.isShushed() && this.state.screen === 'game') this.unshush();
        if (this.state.screen === 'game') this.checkDare(false, true); // the dare deadline can pass while you watch
      }, 15_000);
    }
  }

  // ---- plumbing ---------------------------------------------------------
  subscribe = (l: () => void) => {
    this.listeners.add(l);
    return () => this.listeners.delete(l);
  };
  getState = () => this.state;
  private set(p: Partial<GameState>) {
    this.state = { ...this.state, ...p };
    this.listeners.forEach((l) => l());
  }
  private setSave(save: StephonSave) {
    this.set({ save });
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
    const id = ++this.seq;
    this.set({ toast: { id, text } });
    setTimeout(() => this.state.toast?.id === id && this.set({ toast: null }), 2400);
  }

  // ---- derived helpers ----------------------------------------------------
  stepsToday() {
    return this.state.save?.steps[this.clock.today()] ?? 0;
  }
  isResting() {
    return !!this.state.save?.restDays.includes(this.clock.today());
  }
  /** SHHH! is active (he's sulking, voice off). */
  isShushed() {
    const sh = this.state.save?.shush;
    return !!sh && Date.parse(sh.until) > this.clock.now().getTime();
  }
  shushLevel() {
    return this.isShushed() ? this.state.save!.shush!.level : 0;
  }
  shushMinutesLeft() {
    const sh = this.state.save?.shush;
    return sh && this.isShushed() ? Math.max(1, Math.ceil((Date.parse(sh.until) - this.clock.now().getTime()) / 60_000)) : 0;
  }

  isStale() {
    const s = this.state.save;
    return !s || Date.now() - new Date(s.lastSyncAt).getTime() > STALE_MS;
  }
  syncAgeMinutes() {
    const s = this.state.save;
    return s ? Math.max(0, Math.round((Date.now() - new Date(s.lastSyncAt).getTime()) / 60000)) : 0;
  }
  daysSince(date: LocalDate) {
    return diffDays(date, this.clock.today());
  }
  private facts(): Facts {
    const s = this.state.save!;
    const steps = this.stepsToday();
    const mp = moodProgress(steps);
    const goal = s.settings.dailyGoal;
    const mins = this.syncAgeMinutes();
    return {
      steps,
      toNext: mp.next ? mp.stepsToNext : undefined,
      nextMood: mp.next?.name,
      goal,
      goalLeft: goal - steps > 0 ? goal - steps : undefined,
      syncAgo: mins >= 60 ? `${Math.floor(mins / 60)}h ago` : `${mins}m ago`,
    };
  }

  /** Pick and show a line. Rest and stale data override roasting (STEPHON_PERSONALITY §5). */
  private say(event: DialogueEvent, force = false, key?: string) {
    const s = this.state.save;
    if (!s) return null;
    let ev = event;
    if (!force && (event === 'idle' || event === 'tap')) {
      if (this.isStale()) ev = 'stale';
      else if (this.isResting()) ev = 'rest';
      // The name gag: every so often he stops to correct your pronunciation.
      else if (Math.random() < (event === 'tap' ? 0.15 : 0.1)) ev = 'name';
    }
    const line = pickLine({
      tier: moodForSteps(this.stepsToday()).id,
      event: ev,
      intensity: s.settings.intensity,
      facts: this.facts(),
      recent: this.recent,
      key: ev === event ? key : undefined,
    });
    if (!line) return null;
    this.lastSaidAt = Date.now();
    this.pushWidget(line.text);
    this.recent = [line.id, ...this.recent].slice(0, RECENT_MAX);
    this.set({ remark: { key: ++this.seq, id: line.id, text: line.text } });
    // Shushed: text only. Except the shush comeback itself: he always gets the last word.
    const quiet = this.isShushed() && !ev.startsWith('shush');
    const stopTalking = () => { if (this.talkTimer) clearTimeout(this.talkTimer); this.talkTimer = null; this.set({ talking: false }); };
    if (this.talkTimer) clearTimeout(this.talkTimer);
    if (!quiet && line.voiceable && playVoice(line.id, s.settings.muted || !!s.settings.voiceOff, stopTalking)) {
      this.set({ talking: true });
      this.talkTimer = setTimeout(stopTalking, 8000); // safety net
    } else if (!quiet && line.text.length > 3) {
      // No recording: still move his mouth for roughly the time it takes to read.
      this.set({ talking: true });
      this.talkTimer = setTimeout(stopTalking, Math.min(3200, 600 + line.text.length * 38));
    } else stopTalking();
    return line;
  }

  private log(kind: InboxItem['kind'], body: string, lineId?: string) {
    const s = this.state.save!;
    const item: InboxItem = { id: `${Date.now()}-${++this.seq}`, at: this.clock.now().toISOString(), kind, body, lineId };
    this.setSave({ ...s, inbox: [item, ...s.inbox].slice(0, 60) });
  }

  // ---- boot / accounts ----------------------------------------------------
  async init() {
    if (this.started) return;
    this.started = true;
    void loadVoiceManifest();
    let save: StephonSave | null = null;
    if (supabase) {
      const { data } = await supabase.auth.getSession();
      const user = data.session?.user;
      if (user) {
        this.repo = new SupabaseSaveRepository(supabase, user.id, user.email ?? undefined);
        save = await this.repo.load().catch(() => null);
      }
    }
    if (!save) {
      this.repo = new LocalSaveRepository(SAVE_KEY);
      save = await this.repo.load();
    }
    if (save) this.adopt(save);
    this.set({ screen: 'title' });
  }

  private adopt(save: StephonSave) {
    this.unsubscribeProvider?.();
    this.unsubscribeProvider = null;
    if (this.pollTimer) clearInterval(this.pollTimer);
    this.pollTimer = null;
    if (save.stepSource === 'healthkit') {
      this.clock.dayOffset = 0;
      this.sim = null;
      this.provider = new HealthKitStepProvider();
      // Wake-ups from HealthKit (≈hourly at best) plus a poll while the app is open.
      this.unsubscribeProvider = this.provider.subscribe?.(() => void this.syncSteps()) ?? null;
      this.pollTimer = setInterval(() => {
        if (this.state.screen === 'game' && document.visibilityState === 'visible') void this.syncSteps();
      }, 60_000);
    } else {
      this.clock.dayOffset = save.sim.dayOffset;
      this.sim = new SimulatedStepProvider(save.steps);
      this.provider = this.sim;
    }
    this.set({ save, today: this.clock.today() });
    void setupNotificationActions(() => this.shutUpNags());
    this.listenForDuels();
    void installNotificationSounds().then(() => this.scheduleReplan());
    void notifPermission().then((p) => this.set({ notifPermission: p }));
    this.scheduleReplan();
  }

  /** iOS: show Apple's permission sheet, then import history. */
  async connectHealth() {
    const s = this.state.save;
    if (!s || s.stepSource !== 'healthkit') return;
    sfx.play('button');
    const result = await this.provider.requestPermission();
    this.setSave({ ...this.state.save!, health: { asked: true, imported: s.health?.imported ?? false } });
    if (result === 'unavailable') {
      this.set({ syncError: 'Apple Health isn’t available on this device.' });
      return;
    }
    await this.syncSteps();
    this.say('idle');
  }

  pressStart() {
    sfx.unlock();
    sfx.muted = (this.state.save?.settings.muted || this.state.save?.settings.sfxOff) ?? false;
    sfx.play('button');
    if (this.state.save) this.enterGame();
    else this.set({ screen: 'auth' });
  }

  private enterGame() {
    const s = this.state.save!;
    const today = this.clock.today();
    const welcome = this.welcomeFor(s, today);
    this.setSave({ ...s, lastOpenedOn: today, lastSyncAt: s.sim.offline ? s.lastSyncAt : new Date().toISOString() });
    this.set({ screen: 'game', today, welcome });
    this.syncSiri();
    this.listenForDuels();
    if (IS_NATIVE && !this.state.gc) void gcAuthenticate(false).then((r) => { this.set({ gc: { ok: r.authenticated, name: r.name, entries: null } }); if (r.authenticated) void this.gcRefresh(true); });
    void this.syncSteps().then(() => {
      if (this.pendingDuel) { this.flushDuel(); return; }
      const greeted = this.greet();
      const dared = this.checkDare(true, !greeted);
      if (!greeted && !dared && !this.countOpen()) this.say(welcome ? 'morning' : 'idle', !!welcome);
    });
  }

  private welcomeFor(s: StephonSave, today: LocalDate): Welcome | null {
    if (!s.lastOpenedOn || s.lastOpenedOn >= today) return null;
    const y = addDays(today, -1);
    const line = pickLine({ tier: 'disgusted', event: 'morning', intensity: s.settings.intensity, facts: {} });
    return { yesterday: y, steps: y in s.steps ? s.steps[y] : null, morning: line?.text ?? 'Good morning. Allegedly.' };
  }

  createGuest(username: string, birthday?: string) {
    const fresh = newSave(username.trim() || 'civilian', this.clock.today(), undefined, IS_NATIVE ? 'healthkit' : 'simulated');
    const save = birthday ? { ...fresh, settings: { ...fresh.settings, birthday } } : fresh;
    this.repo = new LocalSaveRepository(SAVE_KEY);
    this.adopt(save);
    this.setSave(save);
    this.set({ screen: 'game', tab: 'stephon' });
    this.say('name', true); // first words: correct your pronunciation before you even try
    this.checkDare(true, false); // day one gets a dare too (quietly: he's busy with your name)
    this.listenForDuels();
    setTimeout(() => this.flushDuel(), 4000); // a duel link that brought them here: after his intro
    this.syncSiri();
  }

  async signUp(email: string, password: string, username: string) {
    if (!supabase) return;
    this.set({ busy: true, authError: null });
    const { data, error } = await supabase.auth.signUp({ email, password, options: { data: { username: username.toLowerCase() } } });
    if (error || !data.user) return this.set({ busy: false, authError: error?.message ?? 'Sign-up failed' });
    if (!data.session) return this.set({ busy: false, authError: 'Check your email to confirm your account, then sign in.' });
    await this.startCloud(data.user.id, email, username);
  }

  async signIn(email: string, password: string) {
    if (!supabase) return;
    this.set({ busy: true, authError: null });
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error || !data.user) return this.set({ busy: false, authError: error?.message ?? 'Sign-in failed' });
    await this.startCloud(data.user.id, email, email.split('@')[0]);
  }

  private async startCloud(userId: string, email: string, username: string) {
    this.repo = new SupabaseSaveRepository(supabase!, userId, email);
    try {
      const save = (await this.repo.load()) ?? newSave(username, this.clock.today(), { kind: 'cloud', userId, email }, IS_NATIVE ? 'healthkit' : 'simulated');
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
    this.repo = new LocalSaveRepository(SAVE_KEY);
    const local = await this.repo.load();
    this.set({ save: null, screen: 'title' });
    if (local) this.adopt(local);
  }

  // ---- activity -------------------------------------------------------------
  private onResume() {
    const today = this.clock.today();
    if (today !== this.state.today && this.state.save) {
      this.set({ today, welcome: this.welcomeFor(this.state.save, today) });
      this.setSave({ ...this.state.save, lastOpenedOn: today });
    }
    void this.syncSteps().then(() => {
      const greeted = this.greet();
      if (!this.checkDare(true, !greeted) && !greeted) this.countOpen();
    });
    void this.collectNags();
    this.scheduleReplan();
  }

  /**
   * Pull daily totals from the provider (ARCHITECTURE §6), then react:
   * tier-up milestone (once per tier per day), goal hit, personal record.
   */
  async syncSteps() {
    const s0 = this.state.save;
    if (!s0 || s0.sim.offline) return;
    if (s0.stepSource === 'healthkit' && !s0.health?.asked) return; // wait for "Connect Apple Health"
    const today = this.clock.today();
    // Simulated: whole history. HealthKit: a year on first import, then re-read the last week
    // (late Apple Watch uploads and edits) — ARCHITECTURE.md §6.
    const from = this.sim ? '2000-01-01' : s0.health?.imported ? addDays(today, -7) : addDays(today, -365);
    let totals;
    try {
      totals = await this.provider.getDailyTotals(from, today);
    } catch {
      // e.g. Health is locked while the phone is locked. Keep the old sync time so the
      // freshness rule kicks in instead of pretending we have data.
      return;
    }
    const s = this.state.save!;
    const { history, changed } = reconcileTotals(s.steps, totals);
    let next: StephonSave = {
      ...s,
      steps: history,
      lastSyncAt: new Date().toISOString(),
      health: s.stepSource === 'healthkit' ? { asked: true, imported: true } : s.health,
    };
    this.setSave(next);
    if (changed.length === 0) return;
    this.scheduleReplan(); // steps moved: drop nags you've already walked off
    this.pushWidget();
    this.checkUnlocks();
    this.checkDare(false, true, 3500);
    void this.gcRefresh(false);

    const before = s.steps[today] ?? 0;
    const after = history[today] ?? 0;
    const tier = moodForSteps(after).level;
    const peak = s.peakTier[today] ?? 0;

    if (tier > peak) {
      next = { ...next, peakTier: { ...next.peakTier, [today]: tier } };
      this.setSave(next);
      this.set({ tierUpTick: this.state.tierUpTick + 1 });
      sfx.play(tier === 7 ? 'ascended' : (`tier_${tier}` as SfxKey));
      if (s.settings.haptics !== false) buzz.win();
      const line = this.say('tierUp', true);
      this.toast(MOOD_TIERS[tier].name.toUpperCase());
      if (line && tier >= 5) this.log('milestone', line.text, line.id);
      return;
    }
    const goal = s.settings.dailyGoal;
    if (before < goal && after >= goal) {
      if (s.settings.haptics !== false) buzz.win();
      const streak = goalStreak(history, goal, today);
      const key = streak === 30 ? 'streak30' : streak === 7 ? 'streak7' : streak === 3 ? 'streak3' : null;
      const line = key ? this.say('moment', true, key) : this.say('goalHit', true);
      if (line) this.log('goal', line.text, line.id);
      return;
    }
    // Lifetime milestones (pack 3): history only grows, so each fires once.
    const sum = (h: Record<string, number>) => Object.values(h).reduce((a, v) => a + v, 0);
    const lifeBefore = sum(s.steps), lifeAfter = sum(history);
    const mark = [...LIFETIME_MARKS].reverse().find(([n]) => lifeBefore < n && lifeAfter >= n);
    if (mark) {
      const line = this.say('moment', true, mark[1]);
      if (line) this.log('milestone', line.text, line.id);
      return;
    }
    // Pack 2 moments, at most one per sync, rarest first.
    const log = next.momentLog ?? {};
    if (log.comeback !== today && before < 5000 && isComeback(history, today)) {
      this.setSave({ ...next, momentLog: { ...log, comeback: today } });
      this.say('moment', true, 'comeback');
      return;
    }
    const wk = weekVsLast(history, today);
    const beforeWeek = wk.thisWeek - (after - before);
    if (wk.lastWeek > 0 && log.beatLastWeek !== wk.weekId && beforeWeek <= wk.lastWeek && wk.thisWeek > wk.lastWeek) {
      this.setSave({ ...next, momentLog: { ...log, beatLastWeek: wk.weekId } });
      this.say('moment', true, 'beatLastWeek');
      return;
    }
    const k = thousandCrossed(before, after, Object.keys(THOUSANDS).map(Number));
    if (k) {
      this.say('thousand', true, String(k).padStart(2, '0'));
      return;
    }
    const prevBest = Math.max(0, ...Object.entries(s.steps).filter(([d]) => d < today).map(([, v]) => v));
    if (prevBest > 0 && before <= prevBest && after > prevBest) {
      const line = this.say('record', true);
      if (line) this.log('record', line.text, line.id);
    }
  }

  addSteps(n: number) {
    if (!this.state.save || !this.sim) return;
    this.sim.addSteps(this.clock.today(), n);
    void this.syncSteps();
  }

  toggleWalk() {
    if (this.walkTimer) return this.stopWalk();
    if (!this.sim) return;
    this.set({ walking: true });
    let tick = 0;
    this.walkTimer = setInterval(() => {
      this.addSteps(70 + Math.floor(Math.random() * 60)); // fast-forward: 0 → 20k in ~45 s
      if (tick++ % 3 === 0) sfx.play('step');
    }, 220);
  }

  private stopWalk() {
    if (this.walkTimer) clearInterval(this.walkTimer);
    this.walkTimer = null;
    if (this.state.walking) this.set({ walking: false });
  }

  /** Time travel: today becomes a recorded day (even at 0) and tomorrow starts. */
  nextDay() {
    if (!this.state.save || !this.sim) return;
    this.stopWalk();
    this.sim.touchDay(this.clock.today());
    void this.syncSteps().then(() => {
      const s = this.state.save!;
      this.clock.dayOffset += 1;
      const today = this.clock.today();
      const welcome = this.welcomeFor(s, today);
      this.setSave({ ...s, sim: { ...s.sim, dayOffset: this.clock.dayOffset }, lastOpenedOn: today, lastSyncAt: new Date().toISOString() });
      this.set({ today, welcome });
      sfx.play('tier_0');
      this.say('morning', true);
    });
  }

  seedHistory() {
    if (!this.sim) return;
    this.sim.seedHistory(this.clock.today(), 400);
    void this.syncSteps();
    this.toast('Added a year of history');
  }

  /** Simulate the phone not syncing (stale data) to test the freshness rule. */
  toggleOffline() {
    const s = this.state.save;
    if (!s || !this.sim) return;
    const offline = !s.sim.offline;
    const lastSyncAt = offline ? new Date(Date.now() - 4 * 3600_000).toISOString() : new Date().toISOString();
    this.setSave({ ...s, sim: { ...s.sim, offline }, lastSyncAt });
    if (!offline) void this.syncSteps();
    this.say('idle');
  }

  // ---- device buttons ---------------------------------------------------------
  /** A: next remark. */
  nextRemark(auto = false) {
    if (this.isShushed()) {
      if (!auto) return this.unshush();
      // Sulking: the odd passive-aggressive "…" instead of a roast.
      if (++this.sulkTick % 3 === 0) this.say('sulk', true);
      return;
    }
    if (!auto) sfx.play('button');
    this.say('idle');
  }

  /** B or tapping the face: poke Stephon. */
  poke() {
    if (this.isShushed()) {
      sfx.play('huff');
      this.cue('sulkPoke');
      this.say('sulk', true);
      return;
    }
    sfx.play('poke');
    if (this.state.save?.settings.haptics !== false) buzz.poke();
    this.set({ tapTick: this.state.tapTick + 1 });
    // Pack 2: a lot of pokes just get a grunt, a laugh or a scoff.
    if (!this.isStale() && !this.isResting() && Math.random() < 0.4) this.say('grunt', true);
    else this.say('tap');
  }

  /**
   * SHHH! Silences him (voice and roasts) for a while. He takes it personally:
   * each shush on the same day escalates — offended → formal complaint →
   * tantrum + walks off → full dramatic collapse. Never a penalty: steps, moods
   * and trophies are untouched, and A (TALK) brings him back any time.
   */
  shush() {
    const s = this.state.save;
    if (!s) return;
    if (this.isShushed()) return this.unshush();
    const today = this.clock.today();
    const level = Math.min(4, (s.shush?.day === today ? s.shush.level : 0) + 1);
    const until = new Date(this.clock.now().getTime() + SHUSH_MINUTES[level - 1] * 60_000).toISOString();
    stopVoice();
    sfx.play('shush');
    if (s.settings.haptics !== false) buzz.shush();
    this.cue(`shush${level}` as Cue['name']);
    this.setSave({ ...s, shush: { until, level, day: today }, flags: level >= 3 ? { ...s.flags, stormedOff: true } : s.flags });
    this.scheduleReplan(); // shushed means no nags either
    this.say(`shush${level}` as DialogueEvent, true);
  }

  /** End the silent treatment. He's thrilled. He'll never admit it. */
  unshush() {
    const s = this.state.save;
    if (!s?.shush || s.shush.over) return;
    sfx.play('button');
    this.setSave({ ...s, shush: { ...s.shush, until: this.clock.now().toISOString(), over: true } });
    this.cue('unshush');
    this.say('unshush', true);
  }

  private cue(name: Cue['name']) {
    this.set({ cue: { key: ++this.seq, name } });
  }

  /** C: rest-day toggle. Rest never breaks anything permanent. */
  toggleRest() {
    const s = this.state.save;
    if (!s) return;
    const today = this.clock.today();
    const resting = s.restDays.includes(today);
    this.setSave({ ...s, restDays: resting ? s.restDays.filter((d) => d !== today) : [...s.restDays, today] });
    this.scheduleReplan();
    sfx.play(resting ? 'button' : 'rest');
    if (resting) this.say('idle');
    else {
      const line = this.say('rest', true);
      if (line) this.log('rest', line.text, line.id);
    }
  }

  // ---- settings ---------------------------------------------------------------
  setTab(tab: Tab) {
    if (tab !== this.state.tab) sfx.play('button');
    this.set({ tab });
  }
  /** Keep the Siri shortcut's lines in step with the roast intensity and goal. */
  private syncSiri() {
    const s = this.state.save;
    if (IS_NATIVE && s) void setSiriLines(JSON.stringify(siriPack(s.settings.intensity, s.settings.dailyGoal)));
  }
  setIntensity(intensity: Intensity) {
    const s = this.state.save;
    if (!s) return;
    this.setSave({ ...s, settings: { ...s.settings, intensity } });
    this.syncSiri();
    this.recent = [];
    this.say('idle');
  }
  setGoal(goal: number) {
    const s = this.state.save;
    if (!s) return;
    const g = Math.min(50_000, Math.max(1_000, Math.round(goal / 500) * 500));
    const old = s.settings.dailyGoal;
    this.setSave({ ...s, settings: { ...s.settings, dailyGoal: g } });
    this.syncSiri();
    this.scheduleReplan();
    if (g !== old && Date.now() - this.lastGoalLine > 30_000) {
      this.lastGoalLine = Date.now();
      this.say('moment', true, g > old ? 'goalUp' : 'goalDown');
    }
  }
  setShell(shell: ShellId) {
    const s = this.state.save;
    if (!s) return;
    sfx.play('button');
    const changed = s.settings.shell !== shell;
    this.setSave({ ...s, settings: { ...s.settings, shell } });
    if (changed) this.say('moment', true, shell); // pack 3: one line per case
  }
  // ---- reminders & nag mode (local notifications, A-20) ---------------------------
  /** First ask: "Let Stephon nag you?" → iOS permission. */
  async enableReminders(yes: boolean) {
    const s = this.state.save;
    if (!s) return;
    let mode: NagMode = 'off';
    if (yes) {
      const ok = IS_NATIVE ? await requestNotifPermission() : true;
      mode = ok ? 'normal' : 'off';
      this.set({ notifPermission: await notifPermission() });
    }
    this.setSave({ ...this.state.save!, settings: { ...this.state.save!.settings, nag: mode } });
    this.scheduleReplan();
    if (yes && mode !== 'off') this.say('nag1', true);
  }
  async setNagMode(nag: NagMode) {
    const s = this.state.save;
    if (!s) return;
    sfx.play('button');
    if (nag !== 'off' && IS_NATIVE && (await notifPermission()) !== 'granted') {
      const ok = await requestNotifPermission();
      this.set({ notifPermission: await notifPermission() });
      if (!ok) nag = 'off';
    }
    this.setSave({ ...this.state.save!, settings: { ...this.state.save!.settings, nag } });
    this.scheduleReplan();
  }
  /** "Shut up, Stephon" (notification button or Settings): no more nags today. He's offended, obviously. */
  shutUpNags() {
    const s = this.state.save;
    if (!s) return;
    const end = new Date(this.clock.now());
    end.setHours(23, 59, 59, 0);
    this.setSave({ ...s, nagSnoozeUntil: end.toISOString() });
    this.scheduleReplan();
    this.cue('shush1');
    const line = this.say('shush1', true);
    if (line) this.log('nag', `You told me to shut up. ${line.text}`, line.id);
  }
  /** Rebuild the notification plan (debounced: steps, settings and shushes all call this). */
  scheduleReplan() {
    if (this.replanTimer) clearTimeout(this.replanTimer);
    this.replanTimer = setTimeout(() => void this.replanReminders(), 800);
  }
  private async replanReminders() {
    const s = this.state.save;
    if (!s) return;
    const today = this.clock.today();
    const quiet = [s.nagSnoozeUntil ?? '', this.isShushed() ? s.shush!.until : ''].filter(Boolean).sort().pop() ?? null;
    const plan = planReminders({
      mode: s.settings.nag ?? 'off',
      now: this.clock.now(),
      stepsToday: this.stepsToday(),
      goal: s.settings.dailyGoal,
      restingToday: s.restDays.includes(today),
      restingTomorrow: s.restDays.includes(addDays(today, 1)),
      quietUntil: quiet,
    });
    const used: string[] = [];
    const tier = moodForSteps(this.stepsToday()).id;
    await applyReminderPlan(plan, (r) => {
      const line = pickLine({ tier, event: r.kind, intensity: s.settings.intensity, facts: {}, recent: used });
      if (line) used.push(line.id);
      return line?.text ?? 'Walk. Now. Please.';
    }).catch(() => undefined);
    this.set({ nextReminder: plan[0]?.at.toISOString() ?? null });
  }
  /** Nags that fired while the app was closed go into the Texts inbox. */
  private async collectNags() {
    const got = await collectDelivered().catch(() => []);
    for (const n of got) this.log('nag', n.body);
  }

  /** What the player has done, for cosmetic unlocks. */
  progress() {
    const s = this.state.save!;
    return { steps: s.steps, peakTier: s.peakTier, goal: s.settings.dailyGoal, flags: s.flags, all: CAN_PREVIEW_ALL && !!s.settings.previewAll };
  }
  setStartScreen(startScreen: string) {
    const s = this.state.save;
    if (!s) return;
    sfx.play('button');
    this.setSave({ ...s, settings: { ...s.settings, startScreen } });
  }
  /** Keep the Home Screen widget in step (no-op until the widget exists). */
  private pushWidget(line?: string) {
    const s = this.state.save;
    if (!s) return;
    const steps = this.stepsToday();
    const mp = moodProgress(steps);
    void updateWidget(
      { steps, goal: s.settings.dailyGoal, tier: mp.current.level, mood: mp.current.name, toNext: mp.next ? mp.stepsToNext : undefined, line },
      (s.settings.faceStyle ?? 'art') === 'art',
      () => this.pushWidget(),
    );
  }

  /** Say a specific recorded line now (e.g. the report card verdict). */
  playLine(id: string, text: string) {
    const s = this.state.save;
    if (!s) return;
    sfx.play('button');
    this.set({ remark: { key: ++this.seq, id, text } });
    playVoice(id, s.settings.muted || !!s.settings.voiceOff);
  }

  /** An art scene just started: sometimes he narrates it (pack 2), never over another line. */
  sceneLine(key: string) {
    const s = this.state.save;
    if (!s || this.state.screen !== 'game' || this.state.tab !== 'stephon' || this.isShushed()) return;
    if (this.isStale() && key !== 'sleepWaiting') return;
    if (this.isResting() && key !== 'rest') return;
    if (Date.now() - this.lastSaidAt < 9000 || Math.random() > 0.45) return;
    this.say('scene', true, key);
  }
  /** Holiday / weekday / time-of-day hello, once each per day. Returns true if he said one. */
  private lastGoalLine = 0;
  /** New case or start screen earned since last time: toast it, and (if he's quiet) say so. */
  private checkUnlocks() {
    const s = this.state.save;
    if (!s) return;
    const p = { ...this.progress(), all: false }; // real progress only: previews never trigger announcements
    const now = [
      ...SHELLS.filter((x) => SHELL_UNLOCKS[x.id]?.unlocked(p)).map((x) => `shell:${x.id}`),
      ...START_SCREENS.filter((x) => x.unlocked(p)).map((x) => `start:${x.id}`),
    ];
    const seen = s.seenUnlocks;
    if (!seen) { this.setSave({ ...s, seenUnlocks: now }); return; } // first run: don't announce what you already had
    const fresh = now.filter((id) => !seen.includes(id));
    if (!fresh.length) return;
    this.setSave({ ...this.state.save!, seenUnlocks: [...seen, ...fresh] });
    const first = fresh[0];
    const name = first.startsWith('shell:') ? SHELLS.find((x) => `shell:${x.id}` === first)?.name : START_SCREENS.find((x) => `start:${x.id}` === first)?.name;
    this.toast(`${first.startsWith('shell:') ? 'NEW CASE' : 'NEW START SCREEN'}: ${(name ?? '').toUpperCase()}${fresh.length > 1 ? ` +${fresh.length - 1}` : ''}`);
    setTimeout(() => { if (Date.now() - this.lastSaidAt > 4000) this.say('moment', true, 'unlock'); }, 5000);
  }
  /**
   * Daily dare: judge the open one (win/lose), and on the first open of a day set a new one.
   * Returns true if he said something. `delay` lets a tier-up or goal line finish first.
   */
  checkDare(allowNew: boolean, speak: boolean, delay = 0): boolean {
    const s = this.state.save;
    if (!s) return false;
    const today = this.clock.today(), hour = this.clock.now().getHours();
    const talk = (key: string) => {
      if (!speak) return false;
      if (!delay) return !!this.say('moment', true, key);
      setTimeout(() => { if (Date.now() - this.lastSaidAt > delay - 500) this.say('moment', true, key); }, delay);
      return true;
    };
    const d = s.dare;
    if (d && d.status === 'open') {
      const status = judgeDare(d, s.steps[d.day] ?? 0, today, hour);
      if (status !== 'open') {
        const st = s.dareStats ?? { won: 0, lost: 0 };
        this.setSave({ ...s, dare: { ...d, status }, dareStats: { ...st, [status]: st[status] + 1 } });
        if (d.day !== today) return false; // settled quietly: it was yesterday's
        this.toast(status === 'won' ? 'DARE COMPLETE' : 'DARE FAILED');
        if (status === 'won' && s.settings.haptics !== false) buzz.win();
        return talk(status === 'won' ? 'dareWon' : 'dareLost');
      }
    }
    if (allowNew && s.dare?.day !== today && !this.isResting()) {
      const nd = makeDare(s.steps, today, hour, s.settings.dailyGoal);
      if (nd) {
        this.setSave({ ...this.state.save!, dare: nd });
        return talk('dareSet');
      }
    }
    return false;
  }
  // ---- duels: Stephon vs Stephon, by link (A-28) ------------------------------------
  private pendingDuel: string | null = null;
  private duelListening = false;
  /** stephon://duel#… (app) or ?duel= / #duel= (web prototype). Held until you're in the game. */
  private listenForDuels() {
    if (this.duelListening) return;
    this.duelListening = true;
    if (IS_NATIVE) {
      void CapApp.addListener('appUrlOpen', ({ url }) => { this.pendingDuel = url; this.flushDuel(); });
      void CapApp.getLaunchUrl().then((u) => { if (u?.url) { this.pendingDuel = u.url; this.flushDuel(); } }).catch(() => undefined);
    } else if (typeof location !== 'undefined' && /duel/.test(location.search + location.hash)) {
      this.pendingDuel = location.href;
    }
  }
  private flushDuel() {
    if (!this.pendingDuel || this.state.screen !== 'game' || !this.state.save) return;
    const url = this.pendingDuel;
    this.pendingDuel = null;
    this.receiveDuel(url);
  }
  /** A duel link arrived (opened or pasted). Returns false if it wasn't one. */
  receiveDuel(input: string): boolean {
    const s = this.state.save;
    if (!s) { this.pendingDuel = input; return true; }
    const card = parseDuel(input);
    if (!card) { this.toast('THAT’S NOT A DUEL LINK'); return false; }
    if (card.n.toLowerCase() === s.account.username.toLowerCase() && !card.r) { this.toast('THAT’S YOUR OWN DUEL. SEND IT TO SOMEONE.'); return false; }
    const id = `${card.n.toLowerCase()}|${card.w}`;
    const duels = [{ id, card, at: new Date().toISOString() }, ...(s.duels ?? []).filter((d) => d.id !== id)].slice(0, 12);
    this.setSave({ ...s, duels });
    this.set({ tab: 'stephon' });
    this.toast(`DUEL FROM ${card.n.toUpperCase()}`);
    const r = compareDuel(s.steps, card, this.clock.today());
    const reply = !!card.r && card.r.toLowerCase() === s.account.username.toLowerCase();
    this.say('moment', true, reply && Math.random() < 0.6 ? 'duelReply' : !r.current ? 'duelNew' : r.lead > 0 ? 'duelAhead' : r.lead < 0 ? 'duelBehind' : 'duelTie');
    return true;
  }
  removeDuel(id: string) {
    const s = this.state.save;
    if (s) this.setSave({ ...s, duels: (s.duels ?? []).filter((d) => d.id !== id) });
  }
  /** Share your week as a duel link (optionally as a reply to someone). */
  async shareDuel(replyTo?: string) {
    const s = this.state.save;
    if (!s) return;
    const today = this.clock.today();
    const card = myCard(s.steps, today, weekStart(today), s.account.username, replyTo);
    const total = card.d.reduce((a, v) => a + v, 0).toLocaleString('en-US');
    const url = duelLink(card);
    const text = replyTo
      ? `${replyTo}, your duel has been answered: ${total} steps this week. Stephon says hi. Rudely.`
      : `I challenge you to a STEPHON duel: ${total} steps this week. Beat that.`;
    try {
      if (IS_NATIVE) await Share.share({ title: 'STEPHON duel', text, url });
      else if (navigator.share) await navigator.share({ title: 'STEPHON duel', text, url });
      else { await navigator.clipboard.writeText(`${text} ${url}`); this.toast('DUEL LINK COPIED'); }
      this.say('moment', true, 'duelSent');
    } catch (e) {
      if (!/cancel|abort/i.test(String((e as Error)?.message ?? e))) {
        try { await navigator.clipboard.writeText(`${text} ${url}`); this.toast('DUEL LINK COPIED'); } catch { this.toast('COULDN’T SHARE. TRY AGAIN.'); }
      }
    }
  }
  // ---- Game Center weekly friends board (A-28) -------------------------------------------
  private gcLastRefresh = 0;
  /** Submit this week's total and reload friends. `force` skips the 10-minute throttle. */
  async gcRefresh(force: boolean) {
    const s = this.state.save;
    if (!IS_NATIVE || !s || !this.state.gc?.ok) return;
    if (!force && Date.now() - this.gcLastRefresh < 10 * 60_000) return;
    this.gcLastRefresh = Date.now();
    const today = this.clock.today();
    const week = sumRange(s.steps, weekStart(today), today);
    await gcSubmitWeekly(week);
    const entries = await gcFriendsWeekly();
    this.set({ gc: { ...this.state.gc!, entries, error: entries === null } });
    if (!entries) return;
    // Stephon reacts when your place among friends changes (once per change, per week).
    const st = standings(entries);
    if (st.friends < 1 || st.myRank < 1) return;
    const wk = weekStart(today);
    const last = this.state.save!.gcLast;
    if (last?.week === wk && last.rank === st.myRank) return;
    this.setSave({ ...this.state.save!, gcLast: { week: wk, rank: st.myRank } });
    if (last?.week === wk && Date.now() - this.lastSaidAt > 4000) {
      const key = st.myRank === 1 ? 'lbFirst'
        : st.myRank < last.rank ? 'lbClimb'
        : last.rank === 1 ? 'lbLostFirst'
        : Math.random() < 0.5 ? 'lbPassed' : 'lbBehind';
      this.say('moment', true, key);
    }
  }
  /** Ranks tab: sign in (shows Apple's sheet if needed), then load the board. */
  async gcSignIn() {
    const r = await gcAuthenticate(true);
    this.set({ gc: { ok: r.authenticated, name: r.name, entries: this.state.gc?.entries ?? null } });
    if (r.authenticated) await this.gcRefresh(true);
    else this.toast('GAME CENTER ISN’T AVAILABLE YET');
  }
  gcOpen() { void gcShowLeaderboard(); }
  /** Count today's opens; on the 6th, 12th and 20th he notices. */
  private countOpen(): boolean {
    const s = this.state.save;
    if (!s) return false;
    const today = this.clock.today();
    const n = (s.opens?.day === today ? s.opens.n : 0) + 1;
    this.setSave({ ...s, opens: { day: today, n } });
    return [6, 12, 20].includes(n) && !this.isShushed() ? !!this.say('moment', true, 'reopen') : false;
  }
  /** After a roast is shared: he's thrilled to be famous. */
  shared() {
    if (Date.now() - this.lastSaidAt > 2500) this.say('moment', true, 'shared');
  }
  /** Stats screen opened: sometimes he comments. */
  statsVisit() {
    if (this.isShushed() || Date.now() - this.lastSaidAt < 60_000 || Math.random() > 0.35) return;
    this.say('moment', true, 'stats');
  }
  /** HealthKit source, nothing today and it's 11:00 or later (and not a rest day). */
  healthLooksOff() {
    const s = this.state.save;
    if (!s || s.stepSource !== 'healthkit' || !s.health?.imported || this.isResting()) return false;
    return (s.steps[this.clock.today()] ?? 0) === 0 && this.clock.now().getHours() >= 11;
  }
  private greet(): boolean {
    const s = this.state.save;
    if (!s || this.isShushed() || this.isResting()) return false;
    const today = this.clock.today();
    const done = (s.greeted?.day === today ? s.greeted.parts : []) as GreetPart[];
    if (this.healthLooksOff() && !(done as string[]).includes('health')) {
      this.setSave({ ...s, greeted: { day: today, parts: [...done, 'health' as GreetPart] } });
      return !!this.say('moment', true, 'healthOff');
    }
    const g = greetingFor(this.clock.now(), done, s.settings.birthday);
    if (!g) return false;
    this.setSave({ ...this.state.save!, greeted: { day: today, parts: [...done, g.part] } });
    return !!this.say(g.event, true, g.key);
  }
  setAudio(which: 'voice' | 'sfx' | 'haptics', on: boolean) {
    const s = this.state.save;
    if (!s) return;
    const settings = { ...s.settings };
    if (which === 'voice') { settings.voiceOff = !on; if (!on) stopVoice(); }
    if (which === 'sfx') settings.sfxOff = !on;
    if (which === 'haptics') settings.haptics = on;
    if (on && settings.muted) settings.muted = false; // turning one on lifts the old master mute
    sfx.muted = !!(settings.muted || settings.sfxOff);
    this.setSave({ ...s, settings });
    if (which === 'sfx' && on) sfx.play('button');
    if (which === 'haptics' && on) buzz.tap();
  }

  setBirthday(birthday: string | undefined) {
    const s = this.state.save;
    if (!s) return;
    this.setSave({ ...s, settings: { ...s.settings, birthday } });
  }
  setPreviewAll(on: boolean) {
    const s = this.state.save;
    if (!s) return;
    sfx.play('button');
    const settings = { ...s.settings, previewAll: on };
    this.setSave({ ...s, settings });
  }
  setFaceStyle(faceStyle: FaceStyle) {
    const s = this.state.save;
    if (!s) return;
    sfx.play('button');
    this.setSave({ ...s, settings: { ...s.settings, faceStyle } });
  }
  toggleMute() {
    const s = this.state.save;
    if (!s) return;
    const muted = !s.settings.muted;
    sfx.muted = muted;
    this.setSave({ ...s, settings: { ...s.settings, muted } });
  }
  dismissWelcome() {
    this.set({ welcome: null });
  }
  async resetSave() {
    this.stopWalk();
    await this.repo.clear();
    this.clock.dayOffset = 0;
    this.unsubscribeProvider?.();
    this.unsubscribeProvider = null;
    this.sim = new SimulatedStepProvider();
    this.provider = this.sim;
    this.recent = [];
    this.set({ save: null, screen: 'auth', tab: 'stephon', welcome: null, remark: null, today: this.clock.today() });
  }
}

export const game = new GameStore();

export function useGame(): GameState {
  return useSyncExternalStore(game.subscribe, game.getState);
}
