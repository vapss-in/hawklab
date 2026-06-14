'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Trash2, Mail, MailOpen } from 'lucide-react'
import { getSupabaseClient } from '@/lib/supabase'

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

export default function ContactsClient({ initialData }: { initialData: any[] }) {
  const [contacts, setContacts] = useState(initialData)
  const supabase = getSupabaseClient()
  const router = useRouter()

  const handleToggleRead = async (id: string, currentIsRead: boolean) => {
    const { data, error } = await supabase
      .from('contacts')
      .update({ is_read: !currentIsRead })
      .eq('id', id)
      .select()
      .single()
      
    if (!error && data) {
      setContacts(contacts.map(c => c.id === data.id ? data : c))
      router.refresh()
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this enquiry?')) return
    await supabase.from('contacts').delete().eq('id', id)
    setContacts(contacts.filter(c => c.id !== id))
    router.refresh()
  }

  return (
    <div className="space-y-4">
      {contacts && contacts.length > 0 ? (
        contacts.map((c) => (
          <div
            key={c.id}
            className={`bg-[var(--card-bg)] rounded-2xl p-5 border shadow-sm transition-all flex flex-col md:flex-row md:items-start gap-4 ${
              c.is_read
                ? 'border-[var(--border)] opacity-80'
                : 'border-[var(--hawk-blue)]/50 bg-[color-mix(in_srgb,var(--hawk-blue)_2%,var(--card-bg))]'
            }`}
          >
            <div className="flex-1">
              <div className="flex items-start justify-between gap-4 mb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-semibold text-[var(--text)]" style={{ fontFamily: 'var(--font-syne)' }}>
                      {c.name}
                    </p>
                    {!c.is_read && (
                      <span className="w-2 h-2 rounded-full bg-[var(--hawk-blue)] shrink-0" />
                    )}
                  </div>
                  <p className="text-xs text-[var(--text-2)] mt-0.5">
                    <a href={`mailto:${c.email}`} className="hover:text-white transition-colors">{c.email}</a>
                    {c.phone ? ` · ${c.phone}` : ''}
                    {c.service_interest ? ` · Interest: ${c.service_interest}` : ''}
                  </p>
                </div>
                <p className="text-xs text-[var(--text-2)] shrink-0">
                  {formatDate(c.created_at)}
                </p>
              </div>
              <p className="text-sm text-[var(--text-2)] leading-relaxed" style={{ fontFamily: 'var(--font-dm-sans)' }}>
                {c.message}
              </p>
            </div>
            <div className="flex items-center gap-2 md:flex-col md:self-stretch md:justify-start pt-1 border-t md:border-t-0 md:border-l border-[var(--border)]/30 md:pl-4">
              <button 
                onClick={() => handleToggleRead(c.id, c.is_read)} 
                className="p-2 text-[var(--text-2)] hover:text-[var(--hawk-blue)] transition-colors rounded-lg hover:bg-[var(--border)]/30 flex items-center gap-2 text-xs w-full justify-center md:justify-start"
                title={c.is_read ? 'Mark as unread' : 'Mark as read'}
              >
                {c.is_read ? <Mail className="w-4 h-4" /> : <MailOpen className="w-4 h-4" />}
                <span className="md:hidden">{c.is_read ? 'Mark Unread' : 'Mark Read'}</span>
              </button>
              <button 
                onClick={() => handleDelete(c.id)} 
                className="p-2 text-[var(--text-2)] hover:text-red-500 transition-colors rounded-lg hover:bg-red-500/10 flex items-center gap-2 text-xs w-full justify-center md:justify-start"
                title="Delete enquiry"
              >
                <Trash2 className="w-4 h-4" />
                <span className="md:hidden">Delete</span>
              </button>
            </div>
          </div>
        ))
      ) : (
        <div className="bg-[var(--card-bg)] rounded-2xl p-12 border border-[var(--border)] text-center">
          <p className="text-[var(--text-2)] text-sm">No enquiries yet.</p>
        </div>
      )}
    </div>
  )
}
