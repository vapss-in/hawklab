'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Plus, Edit2, Trash2, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { getSupabaseClient } from '@/lib/supabase'

export default function TicketsClient({ initialData, clients }: { initialData: any[], clients: any[] }) {
  const [tickets, setTickets] = useState(initialData)
  const [isEditing, setIsEditing] = useState(false)
  const [currentTicket, setCurrentTicket] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const supabase = getSupabaseClient()
  const router = useRouter()

  const handleCreate = () => {
    setCurrentTicket({
      title: '', description: '', priority: 'medium', status: 'open', client_id: ''
    })
    setIsEditing(true)
  }

  const handleEdit = (ticket: any) => {
    setCurrentTicket(ticket)
    setIsEditing(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this ticket?')) return
    await supabase.from('tickets').delete().eq('id', id)
    setTickets(tickets.filter(t => t.id !== id))
    router.refresh()
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    const payload = {
      title: currentTicket.title,
      description: currentTicket.description,
      priority: currentTicket.priority,
      status: currentTicket.status,
      client_id: currentTicket.client_id || null,
      updated_at: new Date().toISOString()
    }

    if (currentTicket.id) {
      const { data, error } = await supabase.from('tickets').update(payload).eq('id', currentTicket.id).select().single()
      if (!error && data) {
        setTickets(tickets.map(t => t.id === data.id ? data : t))
      }
    } else {
      const { data, error } = await supabase.from('tickets').insert(payload).select().single()
      if (!error && data) {
        setTickets([data, ...tickets])
      }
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
          <h2 className="text-xl font-bold font-display">{currentTicket.id ? 'Edit Ticket' : 'New Ticket'}</h2>
          <Button variant="ghost" onClick={() => setIsEditing(false)}><X className="w-4 h-4" /></Button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <Label>Title</Label>
            <Input value={currentTicket.title} onChange={e => setCurrentTicket({...currentTicket, title: e.target.value})} required />
          </div>
          <div className="space-y-1">
            <Label>Description</Label>
            <Textarea value={currentTicket.description || ''} onChange={e => setCurrentTicket({...currentTicket, description: e.target.value})} rows={3} />
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="space-y-1">
              <Label>Client</Label>
              <select 
                value={currentTicket.client_id || ''} 
                onChange={e => setCurrentTicket({...currentTicket, client_id: e.target.value})}
                className="w-full bg-[var(--bg-input)] border border-[var(--border)] rounded-md px-3 py-2 text-sm text-[var(--text)] outline-none"
              >
                <option value="">None</option>
                {clients.map(c => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
            <div className="space-y-1">
              <Label>Priority</Label>
              <select 
                value={currentTicket.priority} 
                onChange={e => setCurrentTicket({...currentTicket, priority: e.target.value})}
                className="w-full bg-[var(--bg-input)] border border-[var(--border)] rounded-md px-3 py-2 text-sm text-[var(--text)] outline-none"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
            <div className="space-y-1">
              <Label>Status</Label>
              <select 
                value={currentTicket.status} 
                onChange={e => setCurrentTicket({...currentTicket, status: e.target.value})}
                className="w-full bg-[var(--bg-input)] border border-[var(--border)] rounded-md px-3 py-2 text-sm text-[var(--text)] outline-none"
              >
                <option value="open">Open</option>
                <option value="in_progress">In Progress</option>
                <option value="resolved">Resolved</option>
                <option value="closed">Closed</option>
              </select>
            </div>
          </div>
          <div className="pt-4 flex justify-end gap-2">
            <Button variant="outline" type="button" onClick={() => setIsEditing(false)}>Cancel</Button>
            <Button type="submit" disabled={loading}>{loading ? 'Saving...' : 'Save Ticket'}</Button>
          </div>
        </form>
      </div>
    )
  }

  return (
    <>
      <div className="flex justify-between items-center mb-6">
        <p className="text-sm text-[var(--text-2)]">{tickets.length} tickets</p>
        <Button onClick={handleCreate} className="gap-2"><Plus className="w-4 h-4" /> Add Ticket</Button>
      </div>
      
      <div className="bg-[var(--card-bg)] rounded-2xl border border-[var(--border)] shadow-sm overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[var(--border)]">
              {['Title', 'Client', 'Priority', 'Status', 'Last Updated', 'Actions'].map((col) => (
                <th key={col} className="text-left px-5 py-3.5 text-xs font-medium uppercase tracking-wide text-[var(--text-2)]">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {tickets.length > 0 ? (
              tickets.map((t) => (
                <tr key={t.id} className="border-b border-[var(--border)]/30 hover:bg-[color-mix(in_srgb,var(--bg)_97%,var(--text))] transition-colors">
                  <td className="px-5 py-3.5 font-medium text-[var(--text)]">{t.title}</td>
                  <td className="px-5 py-3.5 text-[var(--text-2)]">{getClientName(t.client_id)}</td>
                  <td className="px-5 py-3.5 text-[var(--text-2)] capitalize">
                    <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${t.priority === 'high' ? 'bg-red-100 text-red-800' : t.priority === 'medium' ? 'bg-amber-100 text-amber-800' : 'bg-green-100 text-green-800'}`}>
                      {t.priority}
                    </span>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium bg-[color-mix(in_srgb,var(--hawk-blue)_15%,transparent)] text-[var(--hawk-blue)] capitalize`}>
                      {t.status.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-[var(--text-2)]">
                    {t.updated_at ? new Date(t.updated_at).toLocaleDateString() : '—'}
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2">
                      <button onClick={() => handleEdit(t)} className="p-1.5 text-[var(--text-2)] hover:text-[var(--hawk-blue)] transition-colors"><Edit2 className="w-4 h-4" /></button>
                      <button onClick={() => handleDelete(t.id)} className="p-1.5 text-[var(--text-2)] hover:text-red-500 transition-colors"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="px-5 py-12 text-center text-[var(--text-2)] text-sm">No tickets found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  )
}
