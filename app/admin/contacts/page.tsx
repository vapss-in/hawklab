import type { Metadata } from 'next'
import { createSupabaseServerClient } from '@/lib/supabase-server'
import ContactsClient from './ContactsClient'

export const metadata: Metadata = { title: 'Contacts — Admin' }

export default async function AdminContactsPage() {
  const supabase = await createSupabaseServerClient()

  const { data: contacts, error } = await supabase
    .from('contacts')
    .select('*')
    .order('created_at', { ascending: false })

  return (
    <div className="p-6 md:p-8">
      <div className="mb-8">
        <h1
          className="text-2xl font-bold text-[var(--text)]"
          style={{ fontFamily: 'var(--font-syne)' }}
        >
          Contact Enquiries
        </h1>
        <p className="text-sm text-[var(--text-2)] mt-0.5">
          {contacts?.length ?? 0} total enquiries
        </p>
      </div>

      {error && (
        <div className="bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800 rounded-xl p-4 mb-6">
          <p className="text-red-600 dark:text-red-400 text-sm">{error.message}</p>
        </div>
      )}

      <ContactsClient initialData={contacts || []} />
    </div>
  )
}
