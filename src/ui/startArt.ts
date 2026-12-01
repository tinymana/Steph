import type { StartScreenId } from '../domain/startScreens';
import neon_gym from '../assets/start/neon_gym.webp';
import lcd_portrait from '../assets/start/lcd_portrait.webp';
import lcd_flex from '../assets/start/lcd_flex.webp';
import lcd_classic from '../assets/start/lcd_classic.webp';
import lcd_victory from '../assets/start/lcd_victory.webp';

export const START_ART: Record<StartScreenId, string> = { neon_gym, lcd_portrait, lcd_flex, lcd_classic, lcd_victory };
