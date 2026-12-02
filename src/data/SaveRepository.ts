import type { GameSave } from '../game/save';

export interface SaveRepository {
  readonly kind: 'local' | 'supabase';
  load(): Promise<GameSave | null>;
  save(save: GameSave): Promise<void>;
  clear(): Promise<void>;
}
