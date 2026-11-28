// Replace these public browser values with the URL and publishable key from Supabase.
// Never put a secret/service_role key here.
window.SUPABASE_URL = 'https://eovrrezdlnykwpzrflgl.supabase.co';
window.SUPABASE_PUBLISHABLE_KEY = 'sb_publishable__Flax3XpNZ0hdPJ2BOQliA_fD9reaex';
window.supabaseClient = window.supabase?.createClient(window.SUPABASE_URL, window.SUPABASE_PUBLISHABLE_KEY);
