import type { ShellId } from '../../game/save';

export interface Shell {
  id: ShellId;
  name: string;
  unlock: string;
}

/** Device editions (brief §11). Unlock rules mirror public.cosmetics; all open in the prototype for review. */
export const SHELLS: readonly Shell[] = [
  { id: 'original_yellow', name: 'Original Yellow', unlock: 'Default' },
  { id: 'atomic_purple', name: 'Atomic Purple', unlock: 'Default' },
  { id: 'transparent_green', name: 'Transparent Green', unlock: 'Trophy: Neighborhood Menace' },
  { id: 'matte_black', name: 'Matte Black', unlock: 'Trophy: Sidewalk Specialist' },
  { id: 'chrome', name: 'Chrome', unlock: 'Pro' },
  { id: 'neon_orange', name: 'Neon Orange', unlock: 'Trophy: Baby Steps' },
  { id: 'retro_sports', name: 'Retro Sports Edition', unlock: 'Pro' },
  { id: 'gold_championship', name: 'Gold Championship Edition', unlock: 'Trophy: Million Step Chad' },
];

export const COSMETICS = [
  'Aviators', 'Wraparound Sport Shades', 'Mullet', 'Mustache', 'Beard', 'Gold Chain', 'Sweatband', 'Tracksuit', 'Retro Workout Accessories',
];
