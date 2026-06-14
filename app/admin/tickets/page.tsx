import type { Metadata } from 'next'
import { createSupabaseServerClient } from '@/lib/supabase-server'
import TicketsClient from './TicketsClient'

export const metadata: Metadata = { title: 'Support Tickets — Admin' }

export default async function AdminTicketsPage() {
  const supabase = await createSupabaseServerClient()

  const [{ data: tickets, error }, { data: clients }] = await Promise.all([
    supabase.from('tickets').select('*').order('created_at', { ascending: false }),
    supabase.from('clients').select('id, name')
  ])

  return (
    <div className="p-6 md:p-8">
      <div className="mb-8">
        <h1
          className="text-2xl font-bold text-[var(--text)]"
          style={{ fontFamily: 'var(--font-syne)' }}
        >
          Support Tickets
        </h1>
        <p className="text-sm text-[var(--text-2)] mt-0.5">
          {tickets?.length ?? 0} active tickets
        </p>
      </div>

      {error && (
        <div className="bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800 rounded-xl p-4 mb-6">
          <p className="text-red-600 dark:text-red-400 text-sm">{error.message}</p>
        </div>
      )}

      <TicketsClient initialData={tickets || []} clients={clients || []} />
    </div>
  )
}
