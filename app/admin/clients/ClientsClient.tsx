'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Plus, Edit2, Trash2, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { getSupabaseClient } from '@/lib/supabase'

export default function ClientsClient({ initialData }: { initialData: any[] }) {
  const [clients, setClients] = useState(initialData)
  const [isEditing, setIsEditing] = useState(false)
  const [currentClient, setCurrentClient] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const supabase = getSupabaseClient()
  const router = useRouter()

  const handleCreate = () => {
    setCurrentClient({
      name: '', company: '', email: '', phone: '', status: 'active'
    })
    setIsEditing(true)
  }

  const handleEdit = (client: any) => {
    setCurrentClient(client)
    setIsEditing(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this client?')) return
    await supabase.from('clients').delete().eq('id', id)
    setClients(clients.filter(c => c.id !== id))
    router.refresh()
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    const payload = {
      name: currentClient.name,
      company: currentClient.company,
      email: currentClient.email,
      phone: currentClient.phone,
      status: currentClient.status,
    }

    if (currentClient.id) {
      const { data, error } = await supabase.from('clients').update(payload).eq('id', currentClient.id).select().single()
      if (!error && data) {
        setClients(clients.map(c => c.id === data.id ? data : c))
      }
    } else {
      const { data, error } = await supabase.from('clients').insert(payload).select().single()
      if (!error && data) {
        setClients([data, ...clients])
      }
    }
    
    setLoading(false)
    setIsEditing(false)
    router.refresh()
  }

  if (isEditing) {
    return (
      <div className="bg-[var(--card-bg)] rounded-2xl border border-[var(--border)] p-6 md:p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold font-display">{currentClient.id ? 'Edit Client' : 'New Client'}</h2>
          <Button variant="ghost" onClick={() => setIsEditing(false)}><X className="w-4 h-4" /></Button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <Label>Name</Label>
              <Input value={currentClient.name} onChange={e => setCurrentClient({...currentClient, name: e.target.value})} required />
            </div>
            <div className="space-y-1">
              <Label>Company</Label>
              <Input value={currentClient.company || ''} onChange={e => setCurrentClient({...currentClient, company: e.target.value})} />
            </div>
            <div className="space-y-1">
              <Label>Email</Label>
              <Input type="email" value={currentClient.email || ''} onChange={e => setCurrentClient({...currentClient, email: e.target.value})} />
            </div>
            <div className="space-y-1">
              <Label>Phone</Label>
              <Input value={currentClient.phone || ''} onChange={e => setCurrentClient({...currentClient, phone: e.target.value})} />
            </div>
            <div className="space-y-1">
              <Label>Status</Label>
              <select 
                value={currentClient.status} 
                onChange={e => setCurrentClient({...currentClient, status: e.target.value})}
                className="w-full bg-[var(--bg-input)] border border-[var(--border)] rounded-md px-3 py-2 text-sm text-[var(--text)] outline-none"
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
          </div>
          <div className="pt-4 flex justify-end gap-2">
            <Button variant="outline" type="button" onClick={() => setIsEditing(false)}>Cancel</Button>
            <Button type="submit" disabled={loading}>{loading ? 'Saving...' : 'Save Client'}</Button>
          </div>
        </form>
      </div>
    )
  }

  return (
    <>
      <div className="flex justify-between items-center mb-6">
        <p className="text-sm text-[var(--text-2)]">{clients.length} clients</p>
        <Button onClick={handleCreate} className="gap-2"><Plus className="w-4 h-4" /> Add Client</Button>
      </div>
      
      <div className="bg-[var(--card-bg)] rounded-2xl border border-[var(--border)] shadow-sm overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[var(--border)]">
              {['Name', 'Company', 'Email', 'Status', 'Actions'].map((col) => (
                <th key={col} className="text-left px-5 py-3.5 text-xs font-medium uppercase tracking-wide text-[var(--text-2)]">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {clients.length > 0 ? (
              clients.map((c) => (
                <tr key={c.id} className="border-b border-[var(--border)]/30 hover:bg-[color-mix(in_srgb,var(--bg)_97%,var(--text))] transition-colors">
                  <td className="px-5 py-3.5 font-medium text-[var(--text)]">{c.name}</td>
                  <td className="px-5 py-3.5 text-[var(--text-2)]">{c.company ?? '—'}</td>
                  <td className="px-5 py-3.5 text-[var(--text-2)]">{c.email ?? '—'}</td>
                  <td className="px-5 py-3.5">
                    <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${c.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                      {c.status}
                    </span>
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2">
                      <button onClick={() => handleEdit(c)} className="p-1.5 text-[var(--text-2)] hover:text-[var(--hawk-blue)] transition-colors"><Edit2 className="w-4 h-4" /></button>
                      <button onClick={() => handleDelete(c.id)} className="p-1.5 text-[var(--text-2)] hover:text-red-500 transition-colors"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="px-5 py-12 text-center text-[var(--text-2)] text-sm">No clients found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  )
}
