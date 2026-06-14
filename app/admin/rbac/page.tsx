import { createSupabaseServerClient } from '@/lib/supabase-server'
import { Shield } from 'lucide-react'
import RbacClient from './RbacClient'

export default async function RbacPage() {
  const supabase = await createSupabaseServerClient()

  // Verify caller is admin
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return <div className="p-6">Unauthorized</div>

  const { data: callerRoles } = await supabase.from('user_roles').select('roles(name)').eq('user_id', user.id)
  const isAdmin = callerRoles?.some((r: any) => r.roles.name === 'admin')
  if (!isAdmin) {
    return <div className="p-6 text-red-400">Forbidden: Admins only</div>
  }

  const [
    { data: roles },
    { data: profiles },
    { data: userRoles }
  ] = await Promise.all([
    supabase.from('roles').select('*'),
    supabase.from('profiles').select('*'),
    supabase.from('user_roles').select('*')
  ])

  return (
    <div className="p-6">
      <div className="flex items-center gap-3 mb-6">
        <Shield size={20} style={{ color: 'var(--hawk-blue)' }} />
        <h1 className="text-lg font-semibold text-white" style={{ fontFamily: 'var(--font-syne)' }}>
          RBAC Management
        </h1>
      </div>
      
      <RbacClient 
        roles={roles || []} 
        profiles={profiles || []} 
        userRoles={userRoles || []} 
      />
    </div>
  )
}
