import { Capacitor } from '@capacitor/core';
import { LocalNotifications } from '@capacitor/local-notifications';
import type { PlannedReminder } from '../domain/reminders';

/**
 * Local notifications for reminders & nag mode (A-20: phone-only, no push server).
 * Ids 7000–7019 belong to this module; every plan replaces all of them.
 */
const BASE_ID = 7000;
const SLOTS = 20;
const native = () => Capacitor.isNativePlatform();

export type NotifPermission = 'granted' | 'denied' | 'prompt' | 'unsupported';

export async function notifPermission(): Promise<NotifPermission> {
  if (!native()) return 'unsupported';
  const p = await LocalNotifications.checkPermissions();
  return p.display === 'granted' ? 'granted' : p.display === 'denied' ? 'denied' : 'prompt';
}

export async function requestNotifPermission(): Promise<boolean> {
  if (!native()) return false;
  const p = await LocalNotifications.requestPermissions();
  return p.display === 'granted';
}

let actionsReady = false;
/** "Shut up, Stephon" button on every nag; tapping a nag just opens the app. */
export async function setupNotificationActions(onShutUp: () => void) {
  if (!native() || actionsReady) return;
  actionsReady = true;
  await LocalNotifications.registerActionTypes({
    types: [{ id: 'NAG', actions: [{ id: 'shutup', title: 'Shut up, Stephon', destructive: true }] }],
  });
  await LocalNotifications.addListener('localNotificationActionPerformed', (e) => {
    if (e.actionId === 'shutup') onShutUp();
  });
}

/** Replace every pending Stephon reminder with this plan. */
export async function applyReminderPlan(plan: PlannedReminder[], textFor: (r: PlannedReminder, i: number) => string) {
  if (!native()) return;
  if ((await notifPermission()) !== 'granted') return;
  await LocalNotifications.cancel({ notifications: Array.from({ length: SLOTS }, (_, i) => ({ id: BASE_ID + i })) });
  if (!plan.length) return;
  await LocalNotifications.schedule({
    notifications: plan.slice(0, SLOTS).map((r, i) => ({
      id: BASE_ID + i,
      title: 'STEPHON',
      body: textFor(r, i),
      schedule: { at: r.at, allowWhileIdle: true },
      actionTypeId: 'NAG',
      extra: { kind: r.kind },
    })),
  });
}

/** Nags that already went off while the app was closed (for the Texts inbox), then clear them. */
export async function collectDelivered(): Promise<{ body: string; at: string }[]> {
  if (!native()) return [];
  const { notifications } = await LocalNotifications.getDeliveredNotifications();
  const mine = notifications.filter((n) => n.id >= BASE_ID && n.id < BASE_ID + SLOTS);
  if (mine.length) await LocalNotifications.removeDeliveredNotifications({ notifications: mine });
  return mine.map((n) => ({ body: n.body ?? '', at: new Date().toISOString() }));
}
