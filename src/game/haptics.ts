import { Capacitor } from '@capacitor/core';
import { Haptics, ImpactStyle, NotificationType } from '@capacitor/haptics';

/** Small buzzes on the phone (no-ops in the browser). */
const on = () => Capacitor.isNativePlatform();
export const buzz = {
  poke: () => { if (on()) void Haptics.impact({ style: ImpactStyle.Light }).catch(() => undefined); },
  shush: () => { if (on()) void Haptics.notification({ type: NotificationType.Warning }).catch(() => undefined); },
  win: () => { if (on()) void Haptics.notification({ type: NotificationType.Success }).catch(() => undefined); },
  tap: () => { if (on()) void Haptics.selectionChanged().catch(() => undefined); },
};
