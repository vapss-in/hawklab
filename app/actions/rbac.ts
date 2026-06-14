'use server'

import { createSupabaseServerClient } from '@/lib/supabase-server'
import { revalidatePath } from 'next/cache'

async function checkAdmin(supabase: any, userId: string) {
  const { data } = await supabase
    .from('user_roles')
    .select('role_id, roles!inner(name)')
    .eq('user_id', userId)

  const isAdmin = data?.some((r: any) => r.roles.name === 'admin')
  return isAdmin
}

export async function assignRole(targetUserId: string, roleId: string) {
  const supabase = await createSupabaseServerClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Unauthorized' }

  // Prevent privilege escalation by checking if caller is admin
  const isAdmin = await checkAdmin(supabase, user.id)
  if (!isAdmin) return { error: 'Forbidden: Admins only' }

  const { error } = await supabase
    .from('user_roles')
    .insert({ user_id: targetUserId, role_id: roleId })

  if (error) return { error: error.message }

  // Audit log
  await supabase.from('audit_logs').insert({
    user_id: user.id,
    action: 'assign_role',
    entity_type: 'user_roles',
    entity_id: targetUserId,
    metadata: { assigned_role: roleId }
  })

  revalidatePath('/admin/rbac')
  return { success: true }
}

export async function revokeRole(targetUserId: string, roleId: string) {
  const supabase = await createSupabaseServerClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Unauthorized' }

  const isAdmin = await checkAdmin(supabase, user.id)
  if (!isAdmin) return { error: 'Forbidden: Admins only' }

  // Prevent removing own admin role
  if (user.id === targetUserId) {
    const { data: role } = await supabase.from('roles').select('name').eq('id', roleId).single()
    if (role?.name === 'admin') {
      return { error: 'Cannot revoke your own admin access' }
    }
  }

  const { error } = await supabase
    .from('user_roles')
    .delete()
    .eq('user_id', targetUserId)
    .eq('role_id', roleId)

  if (error) return { error: error.message }

  // Audit log
  await supabase.from('audit_logs').insert({
    user_id: user.id,
    action: 'revoke_role',
    entity_type: 'user_roles',
    entity_id: targetUserId,
    metadata: { revoked_role: roleId }
  })

  revalidatePath('/admin/rbac')
  return { success: true }
}
