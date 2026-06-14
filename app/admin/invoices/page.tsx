import { createSupabaseServerClient } from '@/lib/supabase-server'
import { FileDigit } from 'lucide-react'

export default async function InvoicesPage() {
  const supabase = await createSupabaseServerClient()
  const { data: invoices } = await supabase.from('invoices').select('*')

  return (
    <div className="p-6">
      <div className="flex items-center gap-3 mb-6">
        <FileDigit size={20} style={{ color: 'var(--hawk-blue)' }} />
        <h1 className="text-lg font-semibold text-white" style={{ fontFamily: 'var(--font-syne)' }}>
          Invoices
        </h1>
      </div>
      <div className="card overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr style={{ background: 'var(--bg-card-2)', borderBottom: '1px solid var(--border)' }}>
              <th className="text-left px-4 py-3 text-xs font-medium text-[var(--text-3)]">Invoice #</th>
              <th className="text-left px-4 py-3 text-xs font-medium text-[var(--text-3)]">Total</th>
              <th className="text-left px-4 py-3 text-xs font-medium text-[var(--text-3)]">Due Date</th>
              <th className="text-left px-4 py-3 text-xs font-medium text-[var(--text-3)]">Action</th>
              <th className="text-left px-4 py-3 text-xs font-medium text-[var(--text-3)]">Currency</th>
              <th className="text-left px-4 py-3 text-xs font-medium text-[var(--text-3)]">Status</th>
            </tr>
          </thead>
          <tbody>
            {(invoices || []).map((invoice) => (
              <tr key={invoice.id} style={{ borderBottom: '1px solid var(--border)' }}>
                <td className="px-4 py-3 text-xs font-mono text-[var(--hawk-blue)]">{invoice.invoice_number || '—'}</td>
                <td className="px-4 py-3 text-white font-semibold">{invoice.total}</td>
                <td className="px-4 py-3 text-xs t-muted">{invoice.due_date || '—'}</td>
                <td className="px-4 py-3 text-xs">
                  <a href={`/admin/invoices/${invoice.id}`} className="text-[var(--hawk-blue)] hover:underline">Edit</a>
                </td>
                <td className="px-4 py-3 text-xs t-muted">{invoice.currency}</td>
                <td className="px-4 py-3 text-xs capitalize"><span className="badge-gray">{invoice.status}</span></td>
              </tr>
            ))}
            {!invoices?.length && (
              <tr><td colSpan={6} className="px-4 py-8 text-center t-muted">No invoices found.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
