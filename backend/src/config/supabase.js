const { createClient } = require('@supabase/supabase-js');
const env = require('./env');

let supabaseClient = null;

function getSupabaseClient() {
  if (supabaseClient) return supabaseClient;
  if (!env.supabaseUrl || !env.supabaseSecretKey) {
    return null;
  }
  supabaseClient = createClient(env.supabaseUrl, env.supabaseSecretKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
  return supabaseClient;
}

module.exports = { getSupabaseClient };
