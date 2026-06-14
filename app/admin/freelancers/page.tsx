import type { Metadata } from 'next'
import { createSupabaseServerClient } from '@/lib/supabase-server'
import FreelancersClient from './FreelancersClient'

export const metadata: Metadata = { title: 'Freelancer Applications — Admin' }

export default async function AdminFreelancersPage() {
  const supabase = await createSupabaseServerClient()

  const { data: applications, error } = await supabase
    .from('freelancer_applications')
    .select('*')
    .order('created_at', { ascending: false })

  return (
    <div className="p-6 md:p-8">
      <div className="mb-8">
        <h1
          className="text-2xl font-bold text-[var(--text)]"
          style={{ fontFamily: 'var(--font-syne)' }}
        >
          Freelancer Applications
        </h1>
        <p className="text-sm text-[var(--text-2)] mt-0.5">
          Review and manage talent applications
        </p>
      </div>

      {error && (
        <div className="bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800 rounded-xl p-4 mb-6">
          <p className="text-red-600 dark:text-red-400 text-sm">{error.message}</p>
        </div>
      )}

      <FreelancersClient initialData={applications || []} />
    </div>
  )
}
