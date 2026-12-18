import { createClient } from '@supabase/supabase-js';

const url = process.env.EXPO_PUBLIC_SUPABASE_URL;
const key = process.env.EXPO_PUBLIC_SUPABASE_KEY;

// null when .env is missing; screens then show a configuration error
// instead of crashing or falling back to local data.
export const supabase = url && key ? createClient(url, key) : null;
