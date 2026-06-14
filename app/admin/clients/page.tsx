import type { Metadata } from 'next'
import { createSupabaseServerClient } from '@/lib/supabase-server'
import ClientsClient from './ClientsClient'

export const metadata: Metadata = { title: 'Clients — Admin' }

export default async function AdminClientsPage() {
  const supabase = await createSupabaseServerClient()

  const { data: clients, error } = await supabase
    .from('clients')
    .select('*')
    .order('created_at', { ascending: false })

  return (
    <div className="p-6 md:p-8">
      <div className="mb-8">
        <h1
          className="text-2xl font-bold text-[var(--text)]"
          style={{ fontFamily: 'var(--font-syne)' }}
        >
          Clients
        </h1>
        <p className="text-sm text-[var(--text-2)] mt-0.5">
          {clients?.length ?? 0} clients registered
        </p>
      </div>

      {error && (
        <div className="bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800 rounded-xl p-4 mb-6">
          <p className="text-red-600 dark:text-red-400 text-sm">{error.message}</p>
        </div>
      )}

      <ClientsClient initialData={clients || []} />
    </div>
  )
}
