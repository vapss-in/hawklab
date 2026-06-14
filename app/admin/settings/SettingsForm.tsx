'use client'

import { useState } from 'react'
import { toast } from 'sonner'
import { updateSetting } from '@/app/actions/settings'
import { Save } from 'lucide-react'

interface SettingsFormProps {
  setting: {
    id: string
    key: string
    value: any
    description: string | null
  }
}

export default function SettingsForm({ setting }: SettingsFormProps) {
  const [valueStr, setValueStr] = useState(JSON.stringify(setting.value, null, 2))
  const [saving, setSaving] = useState(false)

  async function handleSave() {
    let parsedValue
    try {
      parsedValue = JSON.parse(valueStr)
    } catch (e) {
      toast.error('Invalid JSON format')
      return
    }

    setSaving(true)
    const res = await updateSetting(setting.id, setting.key, parsedValue)
    setSaving(false)

    if (res.error) {
      toast.error(res.error)
    } else {
      toast.success('Setting updated successfully')
    }
  }

  return (
    <div className="card p-6">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-md font-semibold text-white mb-1">{setting.key}</h3>
          <p className="text-sm t-muted">{setting.description}</p>
        </div>
        <button
          onClick={handleSave}
          disabled={saving}
          className="btn-primary flex items-center gap-2 text-xs py-2 px-4 disabled:opacity-50"
        >
          <Save size={14} />
          {saving ? 'Saving...' : 'Save'}
        </button>
      </div>
      
      <textarea
        value={valueStr}
        onChange={(e) => setValueStr(e.target.value)}
        rows={8}
        className="w-full text-xs text-[var(--hawk-blue)] bg-[var(--bg-card-2)] p-4 rounded-xl outline-none border border-[var(--border)] font-mono focus:border-[var(--hawk-blue)] transition-colors"
        spellCheck={false}
      />
    </div>
  )
}
