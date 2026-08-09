import { createClient } from '@supabase/supabase-js';

// Get Supabase Configuration from Environment Variables
const env = (import.meta as any).env || {};
const supabaseUrl = env.VITE_SUPABASE_URL || 'https://ohygpqjtgmujlpdjwlwv.supabase.co';
const supabaseKey = 
  env.VITE_SUPABASE_PUBLISHABLE_KEY || 
  env.VITE_SUPABASE_ANON_KEY || 
  'sb_publishable_GmeEHgmlSgN9Vd_4q6Q1qA_ZJ6MLk2Q';

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseKey);

// Initialize standard Supabase client with anon/publishable key
export const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
});

export const SUPABASE_URL = supabaseUrl;
export const SUPABASE_ANON_KEY = supabaseKey;
