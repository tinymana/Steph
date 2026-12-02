import { Capacitor, registerPlugin } from '@capacitor/core';

/** Game Center (A-28): weekly friends leaderboard. Native side: StephonGameCenterPlugin.swift. */
export interface GCEntry { name: string; score: number; rank: number; me: boolean }
interface GameCenterPlugin {
  authenticate(o: { interactive: boolean }): Promise<{ authenticated: boolean; name: string; error?: string }>;
  submitWeekly(o: { score: number }): Promise<{ submitted: boolean; error?: string }>;
  friendsWeekly(): Promise<{ entries: GCEntry[]; error?: string }>;
  showLeaderboard(): Promise<void>;
}
const GC = registerPlugin<GameCenterPlugin>('StephonGameCenter');
const native = Capacitor.isNativePlatform();

export async function gcAuthenticate(interactive: boolean) {
  if (!native) return { authenticated: false, name: '' };
  try { return await GC.authenticate({ interactive }); } catch { return { authenticated: false, name: '' }; }
}
export async function gcSubmitWeekly(score: number) {
  if (!native) return false;
  try { return (await GC.submitWeekly({ score })).submitted; } catch { return false; }
}
export async function gcFriendsWeekly(): Promise<GCEntry[] | null> {
  if (!native) return null;
  try { return (await GC.friendsWeekly()).entries; } catch { return null; }
}
export async function gcShowLeaderboard() {
  if (native) await GC.showLeaderboard().catch(() => undefined);
}

/** Who's where, and what changed since last time (for Stephon's commentary). */
export function standings(entries: GCEntry[]) {
  const sorted = [...entries].sort((a, b) => b.score - a.score);
  const myIndex = sorted.findIndex((e) => e.me);
  return { sorted, myRank: myIndex + 1, leader: sorted[0], friends: sorted.length - (myIndex >= 0 ? 1 : 0) };
}
