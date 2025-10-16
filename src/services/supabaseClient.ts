import { createClient } from '@supabase/supabase-js';

// Optional Supabase client (enabled when env vars are present)
const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const anon = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const SUPABASE_ENABLED = Boolean(url && anon);

export const supabase = SUPABASE_ENABLED
  ? createClient(url!, anon!)
  : (null as unknown as ReturnType<typeof createClient>);