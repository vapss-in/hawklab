'use client'

import { useState } from 'react'
import { assignRole, revokeRole } from '@/app/actions/rbac'
import { toast } from 'sonner'
import { Shield, ShieldAlert, ShieldCheck } from 'lucide-react'

interface RbacClientProps {
  roles: any[]
  profiles: any[]
  userRoles: any[]
}

export default function RbacClient({ roles, profiles, userRoles }: RbacClientProps) {
  const [saving, setSaving] = useState(false)
  
  // local optimistic state
  const [localRoles, setLocalRoles] = useState(userRoles)

  async function handleAssign(userId: string, roleId: string) {
    setSaving(true)
    const res = await assignRole(userId, roleId)
    setSaving(false)
    if (res.error) {
      toast.error(res.error)
    } else {
      toast.success('Role assigned')
      setLocalRoles([...localRoles, { user_id: userId, role_id: roleId }])
    }
  }

  async function handleRevoke(userId: string, roleId: string) {
    setSaving(true)
    const res = await revokeRole(userId, roleId)
    setSaving(false)
    if (res.error) {
      toast.error(res.error)
    } else {
      toast.success('Role revoked')
      setLocalRoles(localRoles.filter(ur => !(ur.user_id === userId && ur.role_id === roleId)))
    }
  }

  return (
    <div className="card overflow-hidden">
      <table className="w-full text-sm">
        <thead>
          <tr style={{ background: 'var(--bg-card-2)', borderBottom: '1px solid var(--border)' }}>
            <th className="text-left px-4 py-3 text-xs font-medium text-[var(--text-3)]">User</th>
            <th className="text-left px-4 py-3 text-xs font-medium text-[var(--text-3)]">Roles</th>
          </tr>
        </thead>
        <tbody>
          {profiles.map(profile => {
            const usersAssignedRoleIds = localRoles.filter(ur => ur.user_id === profile.id).map(ur => ur.role_id)
            
            return (
              <tr key={profile.id} style={{ borderBottom: '1px solid var(--border)' }}>
                <td className="px-4 py-3">
                  <p className="text-white text-xs">{profile.full_name || 'Unknown'}</p>
                  <p className="font-mono text-[10px] t-muted mt-0.5">{profile.id}</p>
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-2 flex-wrap">
                    {roles.map(role => {
                      const hasRole = usersAssignedRoleIds.includes(role.id)
                      return (
                        <button
                          key={role.id}
                          disabled={saving}
                          onClick={() => hasRole ? handleRevoke(profile.id, role.id) : handleAssign(profile.id, role.id)}
                          className={`flex items-center gap-1.5 px-2 py-1 rounded border text-[11px] transition-colors ${
                            hasRole 
                              ? 'border-[var(--hawk-blue)] bg-[var(--hawk-blue)] text-white' 
                              : 'border-[var(--border)] text-[var(--text-3)] hover:text-white'
                          }`}
                        >
                          {hasRole ? <ShieldCheck size={12} /> : <Shield size={12} />}
                          {role.name}
                        </button>
                      )
                    })}
                  </div>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
