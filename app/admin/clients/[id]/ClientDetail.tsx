'use client'

import { useState } from 'react'
import { toast } from 'sonner'
import { updateClient } from '@/app/actions/entities'
import { Save } from 'lucide-react'

export default function ClientDetail({ client }: { client: any }) {
  const [name, setName] = useState(client.name || '')
  const [company, setCompany] = useState(client.company || '')
  const [email, setEmail] = useState(client.email || '')
  const [phone, setPhone] = useState(client.phone || '')
  const [status, setStatus] = useState(client.status || 'active')
  const [saving, setSaving] = useState(false)

  async function handleSave() {
    setSaving(true)
    const res = await updateClient(client.id, { name, company, email, phone, status })
    setSaving(false)

    if (res.error) {
      toast.error(res.error)
    } else {
      toast.success('Client updated')
    }
  }

  return (
    <div className="card p-6 max-w-2xl">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-medium mb-1.5 text-[var(--text-2)]">Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-xl px-4 py-2.5 text-sm outline-none text-white bg-[var(--bg-card-2)] border border-[var(--border)] focus:border-[var(--hawk-blue)] transition-colors"
          />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1.5 text-[var(--text-2)]">Company</label>
          <input
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className="w-full rounded-xl px-4 py-2.5 text-sm outline-none text-white bg-[var(--bg-card-2)] border border-[var(--border)] focus:border-[var(--hawk-blue)] transition-colors"
          />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1.5 text-[var(--text-2)]">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-xl px-4 py-2.5 text-sm outline-none text-white bg-[var(--bg-card-2)] border border-[var(--border)] focus:border-[var(--hawk-blue)] transition-colors"
          />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1.5 text-[var(--text-2)]">Phone</label>
          <input
            type="text"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full rounded-xl px-4 py-2.5 text-sm outline-none text-white bg-[var(--bg-card-2)] border border-[var(--border)] focus:border-[var(--hawk-blue)] transition-colors"
          />
        </div>
        <div className="col-span-2">
          <label className="block text-xs font-medium mb-1.5 text-[var(--text-2)]">Status</label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-full rounded-xl px-4 py-2.5 text-sm outline-none text-white bg-[var(--bg-card-2)] border border-[var(--border)] focus:border-[var(--hawk-blue)] transition-colors"
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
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
