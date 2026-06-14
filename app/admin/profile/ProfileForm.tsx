'use client'

import { useState } from 'react'
import { toast } from 'sonner'
import { updateProfile } from '@/app/actions/profile'
import { Save } from 'lucide-react'

interface ProfileFormProps {
  profile: {
    id: string
    full_name: string | null
    timezone: string | null
  }
}

export default function ProfileForm({ profile }: ProfileFormProps) {
  const [fullName, setFullName] = useState(profile.full_name || '')
  const [timezone, setTimezone] = useState(profile.timezone || 'UTC')
  const [saving, setSaving] = useState(false)

  async function handleSave() {
    setSaving(true)
    const res = await updateProfile(profile.id, { full_name: fullName, timezone })
    setSaving(false)

    if (res.error) {
      toast.error(res.error)
    } else {
      toast.success('Profile updated successfully')
    }
  }

  return (
    <div className="card p-6 max-w-lg">
      <div className="space-y-4">
        <div>
          <label className="block text-xs font-medium mb-1.5 text-[var(--text-2)]">Full Name</label>
          <input
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full rounded-xl px-4 py-2.5 text-sm outline-none text-white bg-[var(--bg-card-2)] border border-[var(--border)] focus:border-[var(--hawk-blue)] transition-colors"
          />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1.5 text-[var(--text-2)]">Timezone</label>
          <input
            type="text"
            value={timezone}
            onChange={(e) => setTimezone(e.target.value)}
            className="w-full rounded-xl px-4 py-2.5 text-sm outline-none text-white bg-[var(--bg-card-2)] border border-[var(--border)] focus:border-[var(--hawk-blue)] transition-colors"
          />
        </div>
        
        <div className="pt-4 flex justify-end">
          <button
            onClick={handleSave}
            disabled={saving}
            className="btn-primary flex items-center gap-2 text-xs py-2 px-4 disabled:opacity-50"
          >
            <Save size={14} />
            {saving ? 'Saving...' : 'Save Profile'}
          </button>
        </div>
      </div>
    </div>
  )
}
