import { createSupabaseServerClient } from '@/lib/supabase-server'
import { Ticket } from 'lucide-react'

export default async function TicketsPage() {
  const supabase = await createSupabaseServerClient()
  const { data: tickets } = await supabase.from('tickets').select('*')

  return (
    <div className="p-6">
      <div className="flex items-center gap-3 mb-6">
        <Ticket size={20} style={{ color: 'var(--hawk-blue)' }} />
        <h1 className="text-lg font-semibold text-white" style={{ fontFamily: 'var(--font-syne)' }}>
          Support Tickets
        </h1>
      </div>
      <div className="card overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr style={{ background: 'var(--bg-card-2)', borderBottom: '1px solid var(--border)' }}>
              <th className="text-left px-4 py-3 text-xs font-medium text-[var(--text-3)]">Title</th>
              <th className="text-left px-4 py-3 text-xs font-medium text-[var(--text-3)]">Description</th>
              <th className="text-left px-4 py-3 text-xs font-medium text-[var(--text-3)]">Priority</th>
              <th className="text-left px-4 py-3 text-xs font-medium text-[var(--text-3)]">Status</th>
              <th className="text-left px-4 py-3 text-xs font-medium text-[var(--text-3)]">Action</th>
            </tr>
          </thead>
          <tbody>
            {(tickets || []).map((ticket) => (
              <tr key={ticket.id} style={{ borderBottom: '1px solid var(--border)' }}>
                <td className="px-4 py-3 text-white">{ticket.title}</td>
                <td className="px-4 py-3 text-xs t-muted">{ticket.description || '—'}</td>
                <td className="px-4 py-3 text-xs capitalize text-[var(--hawk-amber)]">{ticket.priority}</td>
                <td className="px-4 py-3 text-xs capitalize"><span className="badge-blue">{ticket.status}</span></td>
                <td className="px-4 py-3 text-xs">
                  <a href={`/admin/tickets/${ticket.id}`} className="text-[var(--hawk-blue)] hover:underline">Edit</a>
                </td>
              </tr>
            ))}
            {!tickets?.length && (
              <tr><td colSpan={5} className="px-4 py-8 text-center t-muted">No tickets found.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
