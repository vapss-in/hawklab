import type { Metadata } from 'next'
import { createSupabaseServerClient } from '@/lib/supabase-server'
import InvoicesClient from './InvoicesClient'

export const metadata: Metadata = { title: 'Invoices — Admin' }

export default async function AdminInvoicesPage() {
  const supabase = await createSupabaseServerClient()

  const [{ data: invoices, error }, { data: clients }] = await Promise.all([
    supabase.from('invoices').select('*').order('created_at', { ascending: false }),
    supabase.from('clients').select('id, name')
  ])

  return (
    <div className="p-6 md:p-8">
      <div className="mb-8">
        <h1
          className="text-2xl font-bold text-[var(--text)]"
          style={{ fontFamily: 'var(--font-syne)' }}
        >
          Invoices
        </h1>
        <p className="text-sm text-[var(--text-2)] mt-0.5">
          {invoices?.length ?? 0} invoices
        </p>
      </div>

      {error && (
        <div className="bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800 rounded-xl p-4 mb-6">
          <p className="text-red-600 dark:text-red-400 text-sm">{error.message}</p>
        </div>
      )}

      <InvoicesClient initialData={invoices || []} clients={clients || []} />
    </div>
  )
}
