'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Plus, Edit2, Trash2, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { getSupabaseClient } from '@/lib/supabase'

export default function InvoicesClient({ initialData, clients }: { initialData: any[], clients: any[] }) {
  const [invoices, setInvoices] = useState(initialData)
  const [isEditing, setIsEditing] = useState(false)
  const [currentInvoice, setCurrentInvoice] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const supabase = getSupabaseClient()
  const router = useRouter()

  const handleCreate = () => {
    setCurrentInvoice({
      invoice_number: `INV-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 10000)).padStart(4, '0')}`, 
      client_id: '', 
      total: 0, 
      currency: 'INR', 
      status: 'pending', 
      due_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      pdf_url: ''
    })
    setIsEditing(true)
  }

  const handleEdit = (invoice: any) => {
    setCurrentInvoice(invoice)
    setIsEditing(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this invoice?')) return
    await supabase.from('invoices').delete().eq('id', id)
    setInvoices(invoices.filter(i => i.id !== id))
    router.refresh()
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    const payload = {
      invoice_number: currentInvoice.invoice_number,
      client_id: currentInvoice.client_id || null,
      total: Number(currentInvoice.total),
      currency: currentInvoice.currency,
      status: currentInvoice.status,
      due_date: currentInvoice.due_date,
      pdf_url: currentInvoice.pdf_url,
      updated_at: new Date().toISOString()
    }

    if (currentInvoice.id) {
      const { data, error } = await supabase.from('invoices').update(payload).eq('id', currentInvoice.id).select().single()
      if (!error && data) setInvoices(invoices.map(i => i.id === data.id ? data : i))
    } else {
      const { data, error } = await supabase.from('invoices').insert(payload).select().single()
      if (!error && data) setInvoices([data, ...invoices])
    }
    
    setLoading(false)
    setIsEditing(false)
    router.refresh()
  }

  const getClientName = (clientId: string) => {
    if (!clientId) return '—'
    const c = clients.find(c => c.id === clientId)
    return c ? c.name : 'Unknown'
  }

  if (isEditing) {
    return (
      <div className="bg-[var(--card-bg)] rounded-2xl border border-[var(--border)] p-6 md:p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold font-display">{currentInvoice.id ? 'Edit Invoice' : 'New Invoice'}</h2>
          <Button variant="ghost" onClick={() => setIsEditing(false)}><X className="w-4 h-4" /></Button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <Label>Invoice Number</Label>
              <Input value={currentInvoice.invoice_number} onChange={e => setCurrentInvoice({...currentInvoice, invoice_number: e.target.value})} required />
            </div>
            <div className="space-y-1">
              <Label>Client</Label>
              <select 
                value={currentInvoice.client_id || ''} 
                onChange={e => setCurrentInvoice({...currentInvoice, client_id: e.target.value})}
                className="w-full bg-[var(--bg-input)] border border-[var(--border)] rounded-md px-3 py-2 text-sm text-[var(--text)] outline-none"
              >
                <option value="">None</option>
                {clients.map(c => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="space-y-1">
              <Label>Total Amount</Label>
              <Input type="number" step="0.01" value={currentInvoice.total} onChange={e => setCurrentInvoice({...currentInvoice, total: e.target.value})} required />
            </div>
            <div className="space-y-1">
              <Label>Currency</Label>
              <Input value={currentInvoice.currency} onChange={e => setCurrentInvoice({...currentInvoice, currency: e.target.value})} placeholder="e.g. INR or USD" required />
            </div>
            <div className="space-y-1">
              <Label>Status</Label>
              <select 
                value={currentInvoice.status} 
                onChange={e => setCurrentInvoice({...currentInvoice, status: e.target.value})}
                className="w-full bg-[var(--bg-input)] border border-[var(--border)] rounded-md px-3 py-2 text-sm text-[var(--text)] outline-none"
              >
                <option value="draft">Draft</option>
                <option value="pending">Pending</option>
                <option value="paid">Paid</option>
                <option value="overdue">Overdue</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <Label>Due Date</Label>
              <Input type="date" value={currentInvoice.due_date || ''} onChange={e => setCurrentInvoice({...currentInvoice, due_date: e.target.value})} />
            </div>
            <div className="space-y-1">
              <Label>PDF URL</Label>
              <Input value={currentInvoice.pdf_url || ''} onChange={e => setCurrentInvoice({...currentInvoice, pdf_url: e.target.value})} placeholder="https://..." />
            </div>
          </div>
          <div className="pt-4 flex justify-end gap-2">
            <Button variant="outline" type="button" onClick={() => setIsEditing(false)}>Cancel</Button>
            <Button type="submit" disabled={loading}>{loading ? 'Saving...' : 'Save Invoice'}</Button>
          </div>
        </form>
      </div>
    )
  }

  return (
    <>
      <div className="flex justify-between items-center mb-6">
        <p className="text-sm text-[var(--text-2)]">{invoices.length} invoices</p>
        <Button onClick={handleCreate} className="gap-2"><Plus className="w-4 h-4" /> Create Invoice</Button>
      </div>
      
      <div className="bg-[var(--card-bg)] rounded-2xl border border-[var(--border)] shadow-sm overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[var(--border)]">
              {['Invoice #', 'Client', 'Total', 'Due Date', 'Status', 'Actions'].map((col) => (
                <th key={col} className="text-left px-5 py-3.5 text-xs font-medium uppercase tracking-wide text-[var(--text-2)]">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {invoices.length > 0 ? (
              invoices.map((i) => (
                <tr key={i.id} className="border-b border-[var(--border)]/30 hover:bg-[color-mix(in_srgb,var(--bg)_97%,var(--text))] transition-colors">
                  <td className="px-5 py-3.5 font-medium font-mono text-[var(--hawk-blue)]">{i.invoice_number}</td>
                  <td className="px-5 py-3.5 text-[var(--text-2)]">{getClientName(i.client_id)}</td>
                  <td className="px-5 py-3.5 text-[var(--text)] font-medium">
                    {i.total != null ? `${i.currency} ${i.total.toLocaleString()}` : '—'}
                  </td>
                  <td className="px-5 py-3.5 text-[var(--text-2)]">
                    {i.due_date ? new Date(i.due_date).toLocaleDateString() : '—'}
                  </td>
                  <td className="px-5 py-3.5">
                    <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium capitalize ${
                      i.status === 'paid' ? 'bg-green-100 text-green-800' : 
                      i.status === 'overdue' ? 'bg-red-100 text-red-800' : 
                      i.status === 'pending' ? 'bg-amber-100 text-amber-800' : 
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {i.status}
                    </span>
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2">
                      <button onClick={() => handleEdit(i)} className="p-1.5 text-[var(--text-2)] hover:text-[var(--hawk-blue)] transition-colors"><Edit2 className="w-4 h-4" /></button>
                      <button onClick={() => handleDelete(i.id)} className="p-1.5 text-[var(--text-2)] hover:text-red-500 transition-colors"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="px-5 py-12 text-center text-[var(--text-2)] text-sm">No invoices found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  )
}
