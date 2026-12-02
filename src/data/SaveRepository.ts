import type { StephonSave } from '../game/save';

export interface SaveRepository {
  readonly kind: 'local' | 'supabase';
  load(): Promise<StephonSave | null>;
  save(save: StephonSave): Promise<void>;
  clear(): Promise<void>;
}
