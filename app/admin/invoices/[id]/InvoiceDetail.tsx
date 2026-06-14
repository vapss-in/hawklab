'use client'

import { useState } from 'react'
import { toast } from 'sonner'
import { updateInvoice } from '@/app/actions/entities'
import { Save } from 'lucide-react'

export default function InvoiceDetail({ invoice }: { invoice: any }) {
  const [status, setStatus] = useState(invoice.status || 'draft')
  const [currency, setCurrency] = useState(invoice.currency || 'INR')
  const [total, setTotal] = useState(invoice.total || 0)
  const [saving, setSaving] = useState(false)

  async function handleSave() {
    setSaving(true)
    const res = await updateInvoice(invoice.id, { status, currency, total: Number(total) })
    setSaving(false)

    if (res.error) {
      toast.error(res.error)
    } else {
      toast.success('Invoice updated')
    }
  }

  return (
    <div className="card p-6 max-w-2xl">
      <div className="mb-6">
        <h3 className="text-md font-semibold text-white">Invoice #{invoice.invoice_number}</h3>
        <p className="text-sm t-muted mt-1">Client ID: {invoice.client_id || 'N/A'}</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-medium mb-1.5 text-[var(--text-2)]">Status</label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-full rounded-xl px-4 py-2.5 text-sm outline-none text-white bg-[var(--bg-card-2)] border border-[var(--border)] focus:border-[var(--hawk-blue)] transition-colors"
          >
            <option value="draft">Draft</option>
            <option value="sent">Sent</option>
            <option value="paid">Paid</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium mb-1.5 text-[var(--text-2)]">Currency</label>
          <input
            type="text"
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            className="w-full rounded-xl px-4 py-2.5 text-sm outline-none text-white bg-[var(--bg-card-2)] border border-[var(--border)] focus:border-[var(--hawk-blue)] transition-colors"
          />
        </div>
        <div className="col-span-2">
          <label className="block text-xs font-medium mb-1.5 text-[var(--text-2)]">Total</label>
          <input
            type="number"
            value={total}
            onChange={(e) => setTotal(e.target.value)}
            className="w-full rounded-xl px-4 py-2.5 text-sm outline-none text-white bg-[var(--bg-card-2)] border border-[var(--border)] focus:border-[var(--hawk-blue)] transition-colors"
          />
        </div>
      </div>
      <div className="mt-6 flex justify-end">
        <button onClick={handleSave} disabled={saving} className="btn-primary flex items-center gap-2 text-xs py-2 px-4">
          <Save size={14} />
          {saving ? 'Saving...' : 'Save Changes'}
        </button>
      </div>
    </div>
  )
}
