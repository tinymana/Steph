export type Rarity = 'common' | 'uncommon' | 'rare' | 'legendary';
export type Stage = 'egg' | 'baby' | 'teen' | 'adult';

export interface Species {
  id: string;
  name: string;
  stage: Stage;
  rarity: Rarity;
  evolvesFrom: string | null;
  flavor: string;
  /** How this species is earned (shown in the collection book once discovered). */
  path: string;
  /** Base body colour for the placeholder sprite. */
  hue: string;
}

/**
 * Data-driven species table (mirrors public.species). Names and art are
 * PLACEHOLDERS awaiting creative-director approval (DECISIONS.md D-07, D-11).
 * Adding species needs no code changes elsewhere — the architecture targets 50+.
 */
export const SPECIES: readonly Species[] = [
  { id: 'nubbin', name: 'Nubbin', stage: 'baby', rarity: 'common', evolvesFrom: null, hue: '#ffe08a',
    flavor: 'A round little sprout who loves a good stroll.', path: 'Hatched from a Mysterious Egg' },
  { id: 'strollby', name: 'Strollby', stage: 'teen', rarity: 'common', evolvesFrom: 'nubbin', hue: '#a8e6cf',
    flavor: 'Shows up every day, rain or shine.', path: 'Walk on most days' },
  { id: 'dashling', name: 'Dashling', stage: 'teen', rarity: 'uncommon', evolvesFrom: 'nubbin', hue: '#ffaaa5',
    flavor: 'Zooms everywhere. Has never walked slowly.', path: 'High daily averages' },
  { id: 'dozebud', name: 'Dozebud', stage: 'teen', rarity: 'uncommon', evolvesFrom: 'nubbin', hue: '#c3b1e1',
    flavor: 'Knows the secret: rest makes you stronger.', path: 'Balance walking with rest days' },
  { id: 'sunnub', name: 'Sunnub', stage: 'teen', rarity: 'rare', evolvesFrom: 'nubbin', hue: '#ffd23f',
    flavor: 'Wakes before the birds to greet the sun.', path: 'Morning walker' },
  { id: 'moonub', name: 'Moonub', stage: 'teen', rarity: 'rare', evolvesFrom: 'nubbin', hue: '#9bb7ff',
    flavor: 'Glows softly on evening walks.', path: 'Evening walker' },
  { id: 'wanderleaf', name: 'Wanderleaf', stage: 'teen', rarity: 'rare', evolvesFrom: 'nubbin', hue: '#b8e994',
    flavor: 'Its leaf points toward places nobody has been.', path: 'Explore far-off destinations' },
];

export function speciesById(id: string): Species | undefined {
  return SPECIES.find((s) => s.id === id);
}

export const STARTER_SPECIES_ID = 'nubbin';
