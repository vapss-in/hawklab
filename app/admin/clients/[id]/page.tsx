import { createSupabaseServerClient } from '@/lib/supabase-server'
import { Users } from 'lucide-react'
import ClientDetail from './ClientDetail'
import Link from 'next/link'

export default async function ClientPage(props: { params: Promise<{ id: string }> }) {
  const params = await props.params
  const supabase = await createSupabaseServerClient()
  const { data: client } = await supabase.from('clients').select('*').eq('id', params.id).single()

  if (!client) return <div className="p-6">Client not found</div>

  return (
    <div className="p-6">
      <div className="flex items-center gap-3 mb-6">
        <Link href="/admin/clients" className="text-xs text-[var(--text-3)] hover:text-white transition-colors">
          ← Back
        </Link>
        <Users size={20} style={{ color: 'var(--hawk-blue)' }} className="ml-2" />
        <h1 className="text-lg font-semibold text-white" style={{ fontFamily: 'var(--font-syne)' }}>
          Edit Client
        </h1>
      </div>
      <ClientDetail client={client} />
    </div>
  )
}
