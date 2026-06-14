import { createClient, type SupabaseClient } from '@supabase/supabase-js'
import { createBrowserClient } from '@supabase/ssr'
// ✅ FIXED: Use lib/config.ts instead of raw process.env access
import { SUPABASE_URL, SUPABASE_ANON_KEY, getServiceRoleKey } from '@/lib/config'

// Lazy browser client — not instantiated at module load (avoids build-time env errors)
let _client: SupabaseClient | null = null

export function getSupabaseClient(): SupabaseClient {
  if (!_client) {
    _client = createBrowserClient(SUPABASE_URL, SUPABASE_ANON_KEY)
  }
  return _client
}

// Admin client using service role key — server-side only, never expose to client
export function createSupabaseAdminClient(): SupabaseClient {
  return createClient(
    SUPABASE_URL,
    getServiceRoleKey(),
    { auth: { autoRefreshToken: false, persistSession: false } }
  )
}
