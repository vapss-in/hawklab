'use client'

import { useState } from 'react'
import { toast } from 'sonner'
import { updateTicket } from '@/app/actions/entities'
import { Save } from 'lucide-react'

export default function TicketDetail({ ticket }: { ticket: any }) {
  const [title, setTitle] = useState(ticket.title || '')
  const [description, setDescription] = useState(ticket.description || '')
  const [priority, setPriority] = useState(ticket.priority || 'medium')
  const [status, setStatus] = useState(ticket.status || 'open')
  const [saving, setSaving] = useState(false)

  async function handleSave() {
    setSaving(true)
    const res = await updateTicket(ticket.id, { title, description, priority, status })
    setSaving(false)

    if (res.error) {
      toast.error(res.error)
    } else {
      toast.success('Ticket updated')
    }
  }

  return (
    <div className="card p-6 max-w-2xl">
      <div className="grid grid-cols-2 gap-4">
        <div className="col-span-2">
          <label className="block text-xs font-medium mb-1.5 text-[var(--text-2)]">Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full rounded-xl px-4 py-2.5 text-sm outline-none text-white bg-[var(--bg-card-2)] border border-[var(--border)] focus:border-[var(--hawk-blue)] transition-colors"
          />
        </div>
        <div className="col-span-2">
          <label className="block text-xs font-medium mb-1.5 text-[var(--text-2)]">Description</label>
          <textarea
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full rounded-xl px-4 py-2.5 text-sm outline-none text-white bg-[var(--bg-card-2)] border border-[var(--border)] focus:border-[var(--hawk-blue)] transition-colors resize-none"
          />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1.5 text-[var(--text-2)]">Priority</label>
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="w-full rounded-xl px-4 py-2.5 text-sm outline-none text-white bg-[var(--bg-card-2)] border border-[var(--border)] focus:border-[var(--hawk-blue)] transition-colors"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="critical">Critical</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium mb-1.5 text-[var(--text-2)]">Status</label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-full rounded-xl px-4 py-2.5 text-sm outline-none text-white bg-[var(--bg-card-2)] border border-[var(--border)] focus:border-[var(--hawk-blue)] transition-colors"
          >
            <option value="open">Open</option>
            <option value="in_progress">In Progress</option>
            <option value="resolved">Resolved</option>
            <option value="closed">Closed</option>
          </select>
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
