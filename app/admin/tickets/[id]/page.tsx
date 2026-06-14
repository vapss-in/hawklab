import { createSupabaseServerClient } from '@/lib/supabase-server'
import { Ticket } from 'lucide-react'
import TicketDetail from './TicketDetail'
import Link from 'next/link'

export default async function TicketPage(props: { params: Promise<{ id: string }> }) {
  const params = await props.params
  const supabase = await createSupabaseServerClient()
  const { data: ticket } = await supabase.from('tickets').select('*').eq('id', params.id).single()

  if (!ticket) return <div className="p-6">Ticket not found</div>

  return (
    <div className="p-6">
      <div className="flex items-center gap-3 mb-6">
        <Link href="/admin/tickets" className="text-xs text-[var(--text-3)] hover:text-white transition-colors">
          ← Back
        </Link>
        <Ticket size={20} style={{ color: 'var(--hawk-blue)' }} className="ml-2" />
        <h1 className="text-lg font-semibold text-white" style={{ fontFamily: 'var(--font-syne)' }}>
          Edit Ticket
        </h1>
      </div>
      <TicketDetail ticket={ticket} />
    </div>
  )
}
