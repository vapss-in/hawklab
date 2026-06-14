'use client'

import { useState } from 'react'
import { Search, Filter, ChevronDown, X, StickyNote } from 'lucide-react'
import { getSupabaseClient } from '@/lib/supabase'
import type { Database } from '@/types/database'
import { toast } from 'sonner'

type Booking = Database['public']['Tables']['bookings']['Row']
type Status = NonNullable<Booking['status']>

const ALL_STATUSES: Status[] = ['pending', 'in_progress', 'resolved', 'cancelled']

const STATUS_LABEL: Record<string, string> = {
  pending:    'Pending',
  in_progress:'In Progress',
  resolved:   'Resolved',
  cancelled:  'Cancelled',
}

const STATUS_BADGE: Record<string, string> = {
  pending:    'badge-amber',
  in_progress:'badge-blue',
  resolved:   'badge-green',
  cancelled:  'badge-gray',
}

function formatDate(d: string) {
  return new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
}

export default function AdminBookingsClient({ initial }: { initial: Booking[] }) {
  const [bookings, setBookings] = useState<Booking[]>(initial)
  const [filter, setFilter] = useState<Status | 'all'>('all')
  const [search, setSearch] = useState('')
  const [notesDialog, setNotesDialog] = useState<{ id: string; notes: string } | null>(null)
  const [savingNotes, setSavingNotes] = useState(false)

  const filtered = bookings.filter((b) => {
    const matchesStatus = filter === 'all' || b.status === filter
    const q = search.toLowerCase()
    const matchesSearch =
      !q ||
      b.name.toLowerCase().includes(q) ||
      b.email.toLowerCase().includes(q) ||
      (b.ticket_no ?? '').toLowerCase().includes(q) ||
      b.service_type.toLowerCase().includes(q)
    return matchesStatus && matchesSearch
  })

  async function updateStatus(id: string, status: Status) {
    const { error } = await getSupabaseClient()
      .from('bookings')
      .update({ status, updated_at: new Date().toISOString() })
      .eq('id', id)

    if (error) {
      toast.error('Failed to update status')
      return
    }
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status } : b)))
    toast.success(`Status updated to ${STATUS_LABEL[status || 'pending']}`)
  }

  async function saveNotes() {
    if (!notesDialog) return
    setSavingNotes(true)
    const { error } = await getSupabaseClient()
      .from('bookings')
      .update({ technician_notes: notesDialog.notes, updated_at: new Date().toISOString() })
      .eq('id', notesDialog.id)
    setSavingNotes(false)

    if (error) {
      toast.error('Failed to save notes')
      return
    }
    setBookings((prev) =>
      prev.map((b) => (b.id === notesDialog.id ? { ...b, technician_notes: notesDialog.notes } : b))
    )
    toast.success('Notes saved')
    setNotesDialog(null)
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <h1 className="text-lg font-semibold text-white flex-1" style={{ fontFamily: 'var(--font-syne)' }}>
          Bookings
          <span className="ml-2 text-xs t-muted font-normal">({filtered.length})</span>
        </h1>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-5">
        {/* Search */}
        <div
          className="flex items-center gap-2 px-3 py-2 rounded-xl flex-1 min-w-48"
          style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}
        >
          <Search size={14} style={{ color: 'var(--text-3)' }} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, ticket, service..."
            className="bg-transparent text-sm outline-none flex-1 text-white placeholder:text-[var(--text-3)]"
            style={{ fontFamily: 'var(--font-dm-sans)' }}
          />
          {search && (
            <button onClick={() => setSearch('')}>
              <X size={12} style={{ color: 'var(--text-3)' }} />
            </button>
          )}
        </div>

        {/* Status pills */}
        <div
          className="flex items-center gap-1.5 px-2 py-1.5 rounded-xl"
          style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}
        >
          <Filter size={12} style={{ color: 'var(--text-3)' }} />
          {(['all', ...ALL_STATUSES] as const).map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className="px-3 py-1 rounded-lg text-xs transition-all"
              style={{
                background: filter === s ? 'var(--hawk-blue)' : 'transparent',
                color: filter === s ? '#ffffff' : 'var(--text-2)',
                fontFamily: 'var(--font-dm-sans)',
              }}
            >
              {s === 'all' ? 'All' : (STATUS_LABEL[s] || s)}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ background: 'var(--bg-card-2)', borderBottom: '1px solid var(--border)' }}>
                {['Ticket', 'Customer', 'Service', 'Device', 'Status', 'Date', 'Notes', 'Actions'].map((h) => (
                  <th
                    key={h}
                    className="text-left px-4 py-3 text-xs font-medium whitespace-nowrap"
                    style={{ color: 'var(--text-3)', fontFamily: 'var(--font-dm-sans)' }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((b) => (
                <tr key={b.id} style={{ borderBottom: '1px solid var(--border)' }}>
                  <td className="px-4 py-3 font-mono text-xs" style={{ color: 'var(--hawk-blue)' }}>
                    {b.ticket_no ?? '—'}
                  </td>
                  <td className="px-4 py-3">
                    <p className="text-white text-xs font-medium">{b.name}</p>
                    <p className="t-muted text-[11px]">{b.email}</p>
                    <p className="t-muted text-[11px]">{b.phone}</p>
                  </td>
                  <td className="px-4 py-3 t-muted text-xs max-w-[120px] truncate">{b.service_type}</td>
                  <td className="px-4 py-3 t-muted text-xs">
                    {[b.device_brand, b.device_model].filter(Boolean).join(' ') || '—'}
                  </td>
                  <td className="px-4 py-3">
                    {/* Inline status select */}
                    <div className="relative inline-block">
                      <select
                        value={b.status || 'pending'}
                        onChange={(e) => updateStatus(b.id, e.target.value as Status)}
                        className={`${STATUS_BADGE[b.status || 'pending']} appearance-none pr-6 cursor-pointer text-xs rounded-full`}
                        style={{
                          background: 'transparent',
                          border: 'none',
                          outline: 'none',
                          fontFamily: 'var(--font-dm-sans)',
                        }}
                      >
                        {ALL_STATUSES.map((s) => (
                          <option key={s} value={s} style={{ background: '#0A0D13', color: '#ffffff' }}>
                            {STATUS_LABEL[s] || s}
                          </option>
                        ))}
                      </select>
                      <ChevronDown size={10} className="absolute right-1 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: 'var(--text-3)' }} />
                    </div>
                  </td>
                  <td className="px-4 py-3 t-muted text-xs whitespace-nowrap">{formatDate(b.created_at || new Date().toISOString())}</td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => setNotesDialog({ id: b.id, notes: b.technician_notes ?? '' })}
                      className="flex items-center gap-1 text-xs px-2 py-1 rounded-lg transition-colors"
                      style={{
                        background: b.technician_notes ? 'rgba(239,159,39,0.12)' : 'var(--bg-card-2)',
                        color: b.technician_notes ? 'var(--hawk-amber)' : 'var(--text-3)',
                      }}
                      title={b.technician_notes ?? 'Add notes'}
                    >
                      <StickyNote size={12} />
                      {b.technician_notes ? 'Edit' : 'Add'}
                    </button>
                  </td>
                  <td className="px-4 py-3">
                    <a
                      href={`mailto:${b.email}?subject=RE: Your HawkLab Booking ${b.ticket_no ?? ''}`}
                      className="text-xs px-3 py-1 rounded-lg"
                      style={{ background: 'var(--bg-card-2)', color: 'var(--text-2)' }}
                    >
                      Email
                    </a>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-4 py-10 text-center t-muted text-sm">
                    No bookings match your filters
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Notes dialog */}
      {notesDialog && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'rgba(0,0,0,0.7)' }}
          onClick={(e) => { if (e.target === e.currentTarget) setNotesDialog(null) }}
        >
          <div className="card w-full max-w-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-white text-sm" style={{ fontFamily: 'var(--font-syne)' }}>
                Technician Notes
              </h3>
              <button onClick={() => setNotesDialog(null)}>
                <X size={16} style={{ color: 'var(--text-3)' }} />
              </button>
            </div>
            <textarea
              value={notesDialog.notes}
              onChange={(e) => setNotesDialog({ ...notesDialog, notes: e.target.value })}
              rows={5}
              placeholder="Add internal technician notes..."
              className="w-full rounded-xl px-4 py-3 text-sm resize-none outline-none text-white placeholder:text-[var(--text-3)]"
              style={{
                background: 'var(--bg-card-2)',
                border: '1px solid var(--border)',
                fontFamily: 'var(--font-dm-sans)',
              }}
            />
            <div className="flex gap-3 mt-4">
              <button
                onClick={() => setNotesDialog(null)}
                className="flex-1 py-2 rounded-xl text-sm"
                style={{ background: 'var(--bg-card-2)', color: 'var(--text-2)' }}
              >
                Cancel
              </button>
              <button
                onClick={saveNotes}
                disabled={savingNotes}
                className="flex-1 py-2 rounded-xl text-sm font-medium disabled:opacity-60"
                style={{ background: 'var(--hawk-blue)', color: '#ffffff', fontFamily: 'var(--font-dm-sans)' }}
              >
                {savingNotes ? 'Saving…' : 'Save Notes'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
