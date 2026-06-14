'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Trash2, CheckCircle, XCircle, Clock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { getSupabaseClient } from '@/lib/supabase'

export default function FreelancersClient({ initialData }: { initialData: any[] }) {
  const [applications, setApplications] = useState(initialData)
  const supabase = getSupabaseClient()
  const router = useRouter()

  const handleStatusChange = async (id: string, status: string) => {
    const { data, error } = await supabase
      .from('freelancer_applications')
      .update({ status })
      .eq('id', id)
      .select()
      .single()
      
    if (!error && data) {
      setApplications(applications.map(a => a.id === data.id ? data : a))
      router.refresh()
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this application?')) return
    await supabase.from('freelancer_applications').delete().eq('id', id)
    setApplications(applications.filter(a => a.id !== id))
    router.refresh()
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'approved':
        return <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800"><CheckCircle className="w-3 h-3"/> Approved</span>
      case 'rejected':
        return <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800"><XCircle className="w-3 h-3"/> Rejected</span>
      default:
        return <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800"><Clock className="w-3 h-3"/> Pending</span>
    }
  }

  return (
    <>
      <div className="bg-[var(--card-bg)] rounded-2xl border border-[var(--border)] shadow-sm overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[var(--border)]">
              {['Date', 'Applicant', 'Contact', 'Skills', 'Status', 'Actions'].map((col) => (
                <th key={col} className="text-left px-5 py-3.5 text-xs font-medium uppercase tracking-wide text-[var(--text-2)]">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {applications.length > 0 ? (
              applications.map((app) => (
                <tr key={app.id} className="border-b border-[var(--border)]/30 hover:bg-[color-mix(in_srgb,var(--bg)_97%,var(--text))] transition-colors">
                  <td className="px-5 py-3.5 text-[var(--text-2)] whitespace-nowrap">
                    {new Date(app.created_at).toLocaleDateString()}
                  </td>
                  <td className="px-5 py-3.5">
                    <p className="font-medium text-[var(--text)]">{app.name}</p>
                    <p className="text-xs text-[var(--text-2)]">{app.city}</p>
                  </td>
                  <td className="px-5 py-3.5 text-[var(--text-2)]">
                    <p>{app.email}</p>
                    <p>{app.phone}</p>
                  </td>
                  <td className="px-5 py-3.5 text-[var(--text-2)] max-w-xs truncate" title={app.skills?.join(', ')}>
                    {app.skills?.join(', ') || '—'}
                  </td>
                  <td className="px-5 py-3.5">
                    {getStatusBadge(app.status || 'pending')}
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2">
                      <select 
                        className="text-xs border border-[var(--border)] rounded px-2 py-1 bg-transparent text-[var(--text)]"
                        value={app.status || 'pending'}
                        onChange={(e) => handleStatusChange(app.id, e.target.value)}
                      >
                        <option value="pending">Pending</option>
                        <option value="approved">Approve</option>
                        <option value="rejected">Reject</option>
                      </select>
                      <button onClick={() => handleDelete(app.id)} className="p-1.5 text-[var(--text-2)] hover:text-red-500 transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="px-5 py-12 text-center text-[var(--text-2)] text-sm">No applications found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  )
}
