import type { Metadata } from 'next'
import { createSupabaseServerClient } from '@/lib/supabase-server'
import { LayoutDashboard, CalendarCheck, Mail, Package } from 'lucide-react'
import Link from 'next/link'
import type { Database } from '@/types/database'

export const metadata: Metadata = { title: 'Dashboard — Admin' }

type Booking = Database['public']['Tables']['bookings']['Row']

const STATUS_BADGE: Record<string, string> = {
  pending:    'badge-amber',
  in_progress:'badge-blue',
  resolved:   'badge-green',
  cancelled:  'badge-gray',
}

function formatDate(d: string) {
  return new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
}

export default async function AdminPage() {
  const supabase = await createSupabaseServerClient()

  const [
    { count: totalBookings },
    { count: pendingBookings },
    { count: totalContacts },
    { count: totalProducts },
    { data: recentBookings },
  ] = await Promise.all([
    supabase.from('bookings').select('*', { count: 'exact', head: true }),
    supabase.from('bookings').select('*', { count: 'exact', head: true }).eq('status', 'pending'),
    supabase.from('contacts').select('*', { count: 'exact', head: true }).eq('is_read', false),
    supabase.from('products').select('*', { count: 'exact', head: true }),
    supabase.from('bookings').select('*').order('created_at', { ascending: false }).limit(8),
  ])

  const metrics = [
    { icon: CalendarCheck, label: 'Total Bookings',   value: totalBookings   ?? 0, color: 'var(--hawk-blue)' },
    { icon: CalendarCheck, label: 'Pending',           value: pendingBookings ?? 0, color: 'var(--hawk-amber)' },
    { icon: Mail,          label: 'New Enquiries',     value: totalContacts   ?? 0, color: '#22c55e' },
    { icon: Package,       label: 'Products Listed',   value: totalProducts   ?? 0, color: '#a78bfa' },
  ]

  return (
    <div className="p-6">
      {/* Page header */}
      <div className="flex items-center gap-3 mb-6">
        <LayoutDashboard size={20} style={{ color: 'var(--hawk-blue)' }} />
        <h1 className="text-lg font-semibold text-white" style={{ fontFamily: 'var(--font-syne)' }}>
          Dashboard
        </h1>
      </div>

      {/* Metric cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map(({ icon: Icon, label, value, color }) => (
          <div key={label} className="card p-6">
            <div
              className="w-9 h-9 rounded-lg flex items-center justify-center mb-3"
              style={{ background: `${color}1a` }}
            >
              <Icon size={18} style={{ color }} />
            </div>
            <p
              className="text-3xl font-bold text-white"
              style={{ fontFamily: 'var(--font-syne)', fontWeight: 700 }}
            >
              {value}
            </p>
            <p className="text-xs t-muted mt-1">{label}</p>
          </div>
        ))}
      </div>

      {/* Recent bookings */}
      <div className="card mt-6 overflow-hidden">
        <div className="px-6 py-4 flex items-center justify-between" style={{ borderBottom: '1px solid var(--border)' }}>
          <h2 className="font-semibold text-white text-sm" style={{ fontFamily: 'var(--font-syne)' }}>
            Recent Bookings
          </h2>
          <Link href="/admin/bookings" className="text-xs" style={{ color: 'var(--hawk-blue)' }}>
            View all →
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ background: 'var(--bg-card-2)', borderBottom: '1px solid var(--border)' }}>
                {['Ticket', 'Customer', 'Service', 'Status', 'Date', 'Action'].map((h) => (
                  <th
                    key={h}
                    className="text-left px-4 py-3 text-xs font-medium"
                    style={{ color: 'var(--text-3)', fontFamily: 'var(--font-dm-sans)' }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {(recentBookings ?? []).map((b) => (
                <tr
                  key={b.id}
                  style={{ borderBottom: '1px solid var(--border)' }}
                >
                  <td className="px-4 py-3 font-mono text-xs" style={{ color: 'var(--hawk-blue)' }}>
                    {b.ticket_no ?? '—'}
                  </td>
                  <td className="px-4 py-3 text-white">{b.name}</td>
                  <td className="px-4 py-3 t-muted">{b.service_type}</td>
                  <td className="px-4 py-3">
                    <span className={`${STATUS_BADGE[b.status || 'pending'] ?? 'badge-gray'} capitalize`}>
                      {(b.status || 'pending').replace('_', ' ')}
                    </span>
                  </td>
                  <td className="px-4 py-3 t-muted text-xs">{formatDate(b.created_at || new Date().toISOString())}</td>
                  <td className="px-4 py-3">
                    <Link
                      href={`/admin/bookings`}
                      className="text-xs px-3 py-1.5 rounded-lg transition-colors"
                      style={{ background: 'var(--bg-card-2)', color: 'var(--text-2)' }}
                    >
                      View
                    </Link>
                  </td>
                </tr>
              ))}
              {(recentBookings ?? []).length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center t-muted text-sm">
                    No bookings yet
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
