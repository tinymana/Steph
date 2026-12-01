import { migrateSave, type StephonSave } from '../game/save';
import type { SaveRepository } from './SaveRepository';

/**
 * localStorage save. Storage can be unavailable (private mode, sandboxed
 * previews), so every access is guarded and the game keeps working in memory.
 */
export class LocalSaveRepository implements SaveRepository {
  readonly kind = 'local' as const;
  private memory: string | null = null;

  constructor(private key = 'stephon.save.v1') {}

  async load(): Promise<StephonSave | null> {
    let raw: string | null = this.memory;
    try {
      raw = localStorage.getItem(this.key) ?? raw;
    } catch {
      /* storage unavailable */
    }
    if (!raw) return null;
    try {
      return migrateSave(JSON.parse(raw));
    } catch {
      return null;
    }
  }

  async save(save: StephonSave): Promise<void> {
    const raw = JSON.stringify(save);
    this.memory = raw;
    try {
      localStorage.setItem(this.key, raw);
    } catch {
      /* storage unavailable — kept in memory for this session */
    }
  }

  async clear(): Promise<void> {
    this.memory = null;
    try {
      localStorage.removeItem(this.key);
    } catch {
      /* ignore */
    }
  }

  static hasStorage(): boolean {
    try {
      const k = '__stephon_probe__';
      localStorage.setItem(k, '1');
      localStorage.removeItem(k);
      return true;
    } catch {
      return false;
    }
  }
}
