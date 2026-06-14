import { createSupabaseServerClient } from '@/lib/supabase-server'
import { Settings } from 'lucide-react'
import SettingsForm from './SettingsForm'

export default async function SettingsPage() {
  const supabase = await createSupabaseServerClient()
  const { data: settings } = await supabase.from('settings').select('*')

  return (
    <div className="p-6">
      <div className="flex items-center gap-3 mb-6">
        <Settings size={20} style={{ color: 'var(--hawk-blue)' }} />
        <h1 className="text-lg font-semibold text-white" style={{ fontFamily: 'var(--font-syne)' }}>
          Settings
        </h1>
      </div>
      <div className="grid gap-4">
        {(settings || []).map((setting) => (
          <SettingsForm key={setting.id} setting={setting} />
        ))}
        {!settings?.length && <p className="text-sm t-muted">No settings found.</p>}
      </div>
    </div>
  )
}
