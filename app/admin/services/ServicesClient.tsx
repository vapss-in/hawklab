'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Plus, Edit2, Trash2, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { getSupabaseClient } from '@/lib/supabase'

export default function ServicesClient({ initialData }: { initialData: any[] }) {
  const [services, setServices] = useState(initialData)
  const [isEditing, setIsEditing] = useState(false)
  const [currentService, setCurrentService] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const supabase = getSupabaseClient()
  const router = useRouter()

  const handleCreate = () => {
    setCurrentService({
      slug: '', title: '', description: '', long_description: '', icon: '', price_range: '', sort_order: services.length + 1, is_active: true
    })
    setIsEditing(true)
  }

  const handleEdit = (service: any) => {
    setCurrentService(service)
    setIsEditing(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this service?')) return
    await supabase.from('services').delete().eq('id', id)
    setServices(services.filter(s => s.id !== id))
    router.refresh()
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    const payload = {
      slug: currentService.slug,
      title: currentService.title,
      description: currentService.description,
      long_description: currentService.long_description,
      icon: currentService.icon,
      price_range: currentService.price_range,
      sort_order: Number(currentService.sort_order),
      is_active: currentService.is_active,
    }

    if (currentService.id) {
      const { data, error } = await supabase.from('services').update(payload).eq('id', currentService.id).select().single()
      if (!error && data) setServices(services.map(s => s.id === data.id ? data : s).sort((a,b)=>a.sort_order-b.sort_order))
    } else {
      const { data, error } = await supabase.from('services').insert(payload).select().single()
      if (!error && data) setServices([...services, data].sort((a,b)=>a.sort_order-b.sort_order))
    }
    
    setLoading(false)
    setIsEditing(false)
    router.refresh()
  }

  if (isEditing) {
    return (
      <div className="bg-[var(--card-bg)] rounded-2xl border border-[var(--border)] p-6 md:p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold font-display">{currentService.id ? 'Edit Service' : 'New Service'}</h2>
          <Button variant="ghost" onClick={() => setIsEditing(false)}><X className="w-4 h-4" /></Button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <Label>Title</Label>
              <Input value={currentService.title} onChange={e => setCurrentService({...currentService, title: e.target.value})} required />
            </div>
            <div className="space-y-1">
              <Label>Slug</Label>
              <Input value={currentService.slug} onChange={e => setCurrentService({...currentService, slug: e.target.value})} required />
            </div>
          </div>
          <div className="space-y-1">
            <Label>Short Description</Label>
            <Textarea value={currentService.description} onChange={e => setCurrentService({...currentService, description: e.target.value})} rows={2} required />
          </div>
          <div className="space-y-1">
            <Label>Long Description</Label>
            <Textarea value={currentService.long_description || ''} onChange={e => setCurrentService({...currentService, long_description: e.target.value})} rows={5} />
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="space-y-1">
              <Label>Icon</Label>
              <Input value={currentService.icon || ''} onChange={e => setCurrentService({...currentService, icon: e.target.value})} placeholder="e.g. 🖥️" />
            </div>
            <div className="space-y-1">
              <Label>Price Range</Label>
              <Input value={currentService.price_range || ''} onChange={e => setCurrentService({...currentService, price_range: e.target.value})} placeholder="e.g. ₹500 - ₹12,000" />
            </div>
            <div className="space-y-1">
              <Label>Sort Order</Label>
              <Input type="number" value={currentService.sort_order} onChange={e => setCurrentService({...currentService, sort_order: e.target.value})} required />
            </div>
          </div>
          <div className="flex items-center gap-2 mt-4">
            <input type="checkbox" id="is_active" checked={currentService.is_active} onChange={e => setCurrentService({...currentService, is_active: e.target.checked})} />
            <Label htmlFor="is_active">Active</Label>
          </div>
          <div className="pt-4 flex justify-end gap-2">
            <Button variant="outline" type="button" onClick={() => setIsEditing(false)}>Cancel</Button>
            <Button type="submit" disabled={loading}>{loading ? 'Saving...' : 'Save Service'}</Button>
          </div>
        </form>
      </div>
    )
  }

  return (
    <>
      <div className="flex justify-end mb-6">
        <Button onClick={handleCreate} className="gap-2"><Plus className="w-4 h-4" /> Add Service</Button>
      </div>
      
      <div className="bg-[var(--card-bg)] rounded-2xl border border-[var(--border)] shadow-sm overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[var(--border)]">
              {['#', 'Slug', 'Title', 'Price Range', 'Active', 'Actions'].map((col) => (
                <th key={col} className="text-left px-5 py-3.5 text-xs font-medium uppercase tracking-wide text-[var(--text-2)]">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {services.length > 0 ? (
              services.map((s) => (
                <tr key={s.id} className="border-b border-[var(--border)]/30 hover:bg-[color-mix(in_srgb,var(--bg)_97%,var(--text))] transition-colors">
                  <td className="px-5 py-3.5 text-[var(--text-muted)]">{s.sort_order}</td>
                  <td className="px-5 py-3.5 font-mono text-xs text-[var(--hawk-blue)]">{s.slug}</td>
                  <td className="px-5 py-3.5 font-medium text-[var(--text)]">{s.title}</td>
                  <td className="px-5 py-3.5 text-[var(--text-2)]">{s.price_range ?? '—'}</td>
                  <td className="px-5 py-3.5">
                    <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${s.is_active ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-600'}`}>
                      {s.is_active ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2">
                      <button onClick={() => handleEdit(s)} className="p-1.5 text-[var(--text-2)] hover:text-[var(--hawk-blue)] transition-colors"><Edit2 className="w-4 h-4" /></button>
                      <button onClick={() => handleDelete(s.id)} className="p-1.5 text-[var(--text-2)] hover:text-red-500 transition-colors"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="px-5 py-12 text-center text-[var(--text-muted)] text-sm">No services configured yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  )
}
