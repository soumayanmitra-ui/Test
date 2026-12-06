// Supabase integration readiness module.
// When deploying with live Supabase credentials, set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY
// in your .env file and install `@supabase/supabase-js`.

export const supabaseConfig = {
  url: import.meta.env.VITE_SUPABASE_URL || '',
  anonKey: import.meta.env.VITE_SUPABASE_ANON_KEY || '',
  isConfigured: Boolean(
    import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY
  ),
};

export function getAuthModeLabel() {
  return supabaseConfig.isConfigured
    ? 'Connected to Supabase Auth'
    : 'Local Demo Auth Mode (Supabase-ready)';
}
