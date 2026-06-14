import { createSupabaseServerClient } from '@/lib/supabase-server'
import { Users } from 'lucide-react'

export default async function ClientsPage() {
  const supabase = await createSupabaseServerClient()
  const { data: clients } = await supabase.from('clients').select('*')

  return (
    <div className="p-6">
      <div className="flex items-center gap-3 mb-6">
        <Users size={20} style={{ color: 'var(--hawk-blue)' }} />
        <h1 className="text-lg font-semibold text-white" style={{ fontFamily: 'var(--font-syne)' }}>
          Clients
        </h1>
      </div>
      <div className="card overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr style={{ background: 'var(--bg-card-2)', borderBottom: '1px solid var(--border)' }}>
              <th className="text-left px-4 py-3 text-xs font-medium text-[var(--text-3)]">Name</th>
              <th className="text-left px-4 py-3 text-xs font-medium text-[var(--text-3)]">Company</th>
              <th className="text-left px-4 py-3 text-xs font-medium text-[var(--text-3)]">Email</th>
              <th className="text-left px-4 py-3 text-xs font-medium text-[var(--text-3)]">Status</th>
              <th className="text-left px-4 py-3 text-xs font-medium text-[var(--text-3)]">Action</th>
            </tr>
          </thead>
          <tbody>
            {(clients || []).map((client) => (
              <tr key={client.id} style={{ borderBottom: '1px solid var(--border)' }}>
                <td className="px-4 py-3 text-white">{client.name}</td>
                <td className="px-4 py-3 text-xs t-muted">{client.company || '—'}</td>
                <td className="px-4 py-3 text-xs t-muted">{client.email || '—'}</td>
                <td className="px-4 py-3 text-xs"><span className="badge-green">{client.status}</span></td>
                <td className="px-4 py-3 text-xs">
                  <a href={`/admin/clients/${client.id}`} className="text-[var(--hawk-blue)] hover:underline">Edit</a>
                </td>
              </tr>
            ))}
            {!clients?.length && (
              <tr><td colSpan={5} className="px-4 py-8 text-center t-muted">No clients found.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
