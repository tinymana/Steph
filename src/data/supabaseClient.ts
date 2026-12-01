import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

/** Null when Supabase isn't configured — the game then uses local guest saves. */
export const supabase: SupabaseClient | null = url && key ? createClient(url, key) : null;

export const isCloudEnabled = supabase !== null;
