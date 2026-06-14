import { createSupabaseServerClient } from '@/lib/supabase-server'
import { FileText } from 'lucide-react'

export default async function AuditLogsPage() {
  const supabase = await createSupabaseServerClient()
  const { data: logs } = await supabase.from('audit_logs').select('*').order('created_at', { ascending: false }).limit(50)

  return (
    <div className="p-6">
      <div className="flex items-center gap-3 mb-6">
        <FileText size={20} style={{ color: 'var(--hawk-blue)' }} />
        <h1 className="text-lg font-semibold text-white" style={{ fontFamily: 'var(--font-syne)' }}>
          Audit Logs
        </h1>
      </div>
      <div className="card overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr style={{ background: 'var(--bg-card-2)', borderBottom: '1px solid var(--border)' }}>
              <th className="text-left px-4 py-3 text-xs font-medium text-[var(--text-3)]">Time</th>
              <th className="text-left px-4 py-3 text-xs font-medium text-[var(--text-3)]">Action</th>
              <th className="text-left px-4 py-3 text-xs font-medium text-[var(--text-3)]">Entity Type</th>
              <th className="text-left px-4 py-3 text-xs font-medium text-[var(--text-3)]">Entity ID</th>
              <th className="text-left px-4 py-3 text-xs font-medium text-[var(--text-3)]">User</th>
            </tr>
          </thead>
          <tbody>
            {(logs || []).map((log) => (
              <tr key={log.id} style={{ borderBottom: '1px solid var(--border)' }}>
                <td className="px-4 py-3 text-xs t-muted">{new Date(log.created_at || '').toLocaleString()}</td>
                <td className="px-4 py-3 text-white">{log.action}</td>
                <td className="px-4 py-3 text-xs t-muted">{log.entity_type}</td>
                <td className="px-4 py-3 text-xs font-mono">{log.entity_id}</td>
                <td className="px-4 py-3 text-xs t-muted">{log.user_id || 'System'}</td>
              </tr>
            ))}
            {!logs?.length && (
              <tr><td colSpan={5} className="px-4 py-8 text-center t-muted">No audit logs found.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
