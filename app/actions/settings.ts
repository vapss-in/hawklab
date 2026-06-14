'use server'

import { createSupabaseServerClient } from '@/lib/supabase-server'
import { revalidatePath } from 'next/cache'

export async function updateSetting(id: string, key: string, value: any) {
  const supabase = await createSupabaseServerClient()

  // 1. Check auth
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    return { error: 'Unauthorized' }
  }

  // 2. Update setting
  const { error: updateError } = await supabase
    .from('settings')
    .update({ value, updated_at: new Date().toISOString() })
    .eq('id', id)

  if (updateError) {
    return { error: updateError.message }
  }

  // 3. Log to audit_logs
  await supabase.from('audit_logs').insert({
    user_id: user.id,
    action: 'update',
    entity_type: 'settings',
    entity_id: key,
    metadata: { new_value: value }
  })

  // 4. Revalidate cache
  revalidatePath('/admin/settings')
  return { success: true }
}
