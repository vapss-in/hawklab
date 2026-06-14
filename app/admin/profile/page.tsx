import { createSupabaseServerClient } from '@/lib/supabase-server'
import { UserCircle } from 'lucide-react'
import ProfileForm from './ProfileForm'

export default async function ProfilePage() {
  const supabase = await createSupabaseServerClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return <div className="p-6">Not logged in</div>
  }

  // Fetch profile
  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single()

  return (
    <div className="p-6">
      <div className="flex items-center gap-3 mb-6">
        <UserCircle size={20} style={{ color: 'var(--hawk-blue)' }} />
        <h1 className="text-lg font-semibold text-white" style={{ fontFamily: 'var(--font-syne)' }}>
          My Profile
        </h1>
      </div>
      
      {profile ? (
        <ProfileForm profile={profile} />
      ) : (
        <p className="text-sm t-muted">Profile not found for this user.</p>
      )}
    </div>
  )
}
