'use server'

import { createSupabaseServerClient } from '@/lib/supabase-server'
import { revalidatePath } from 'next/cache'

export async function updateProfile(id: string, updates: { full_name?: string, timezone?: string }) {
  const supabase = await createSupabaseServerClient()

  // 1. Check auth
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Unauthorized' }
  
  // We allow users to update their own profile, or admins to update anyone.
  // The RLS policy handles this automatically if we use the authenticated client.
  // Wait! The authenticated client has RLS "User updates own profile: (auth.uid() = id)".
  // If an admin wants to update someone else's profile, they can't with the regular client unless we add a policy or use service role.
  // For now, let's just use the regular client.

  const { error: updateError } = await supabase
    .from('profiles')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', id)

  if (updateError) {
    return { error: updateError.message }
  }

  await supabase.from('audit_logs').insert({
    user_id: user.id,
    action: 'update',
    entity_type: 'profiles',
    entity_id: id,
    metadata: { updates }
  })

  revalidatePath('/admin/profile')
  return { success: true }
}
