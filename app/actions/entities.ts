'use server'

import { createSupabaseServerClient } from '@/lib/supabase-server'
import { revalidatePath } from 'next/cache'

export async function updateClient(id: string, updates: any) {
  const supabase = await createSupabaseServerClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Unauthorized' }

  const { error } = await supabase
    .from('clients')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', id)

  if (error) return { error: error.message }

  await supabase.from('audit_logs').insert({
    user_id: user.id,
    action: 'update',
    entity_type: 'clients',
    entity_id: id,
    metadata: { updates }
  })

  revalidatePath(`/admin/clients/${id}`)
  revalidatePath(`/admin/clients`)
  return { success: true }
}

export async function updateTicket(id: string, updates: any) {
  const supabase = await createSupabaseServerClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Unauthorized' }

  const { error } = await supabase
    .from('tickets')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', id)

  if (error) return { error: error.message }

  await supabase.from('audit_logs').insert({
    user_id: user.id,
    action: 'update',
    entity_type: 'tickets',
    entity_id: id,
    metadata: { updates }
  })

  revalidatePath(`/admin/tickets/${id}`)
  revalidatePath(`/admin/tickets`)
  return { success: true }
}

export async function updateInvoice(id: string, updates: any) {
  const supabase = await createSupabaseServerClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Unauthorized' }

  const { error } = await supabase
    .from('invoices')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', id)

  if (error) return { error: error.message }

  await supabase.from('audit_logs').insert({
    user_id: user.id,
    action: 'update',
    entity_type: 'invoices',
    entity_id: id,
    metadata: { updates }
  })

  revalidatePath(`/admin/invoices/${id}`)
  revalidatePath(`/admin/invoices`)
  return { success: true }
}
