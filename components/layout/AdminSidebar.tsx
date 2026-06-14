'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import {
  LayoutDashboard,
  CalendarCheck,
  Mail,
  Package,
  Briefcase,
  BookOpen,
  Users,
  LogOut,
  FileText,
  Settings,
  Ticket,
  FileDigit,
  UserCircle,
  ShieldAlert,
} from 'lucide-react'
import Logo from '@/components/ui/Logo'
import { getSupabaseClient } from '@/lib/supabase'

interface NavItem {
  label: string
  href: string
  icon: React.ElementType
  badge?: number
}

interface AdminSidebarProps {
  userEmail?: string
  pendingBookings?: number
  unreadContacts?: number
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Dashboard',   href: '/admin',             icon: LayoutDashboard },
  { label: 'Bookings',    href: '/admin/bookings',     icon: CalendarCheck },
  { label: 'Contacts',    href: '/admin/contacts',     icon: Mail },
  { label: 'Products',    href: '/admin/products',     icon: Package },
  { label: 'Services',    href: '/admin/services',     icon: Briefcase },
  { label: 'Blog',        href: '/admin/blog',         icon: BookOpen },
  { label: 'Freelancers', href: '/admin/freelancers',  icon: Users },
  { label: 'Clients',     href: '/admin/clients',      icon: Users },
  { label: 'Tickets',     href: '/admin/tickets',      icon: Ticket },
  { label: 'Invoices',    href: '/admin/invoices',     icon: FileDigit },
  { label: 'Audit Logs',  href: '/admin/audit_logs',   icon: FileText },
  { label: 'Settings',    href: '/admin/settings',     icon: Settings },
  { label: 'RBAC',        href: '/admin/rbac',         icon: ShieldAlert },
  { label: 'Profile',     href: '/admin/profile',      icon: UserCircle },
]

export default function AdminSidebar({ userEmail, pendingBookings = 0, unreadContacts = 0 }: AdminSidebarProps) {
  const pathname = usePathname()
  const router = useRouter()

  async function handleSignOut() {
    await getSupabaseClient().auth.signOut()
    router.push('/admin/login')
  }

  function isActive(href: string) {
    if (href === '/admin') return pathname === '/admin'
    return pathname.startsWith(href)
  }

  function getBadge(item: NavItem) {
    if (item.href === '/admin/bookings' && pendingBookings > 0) return pendingBookings
    if (item.href === '/admin/contacts' && unreadContacts > 0) return unreadContacts
    return null
  }

  return (
    <aside
      className="fixed left-0 top-0 h-full w-60 flex flex-col border-r"
      style={{ background: '#0A0D13', borderColor: 'var(--border)', zIndex: 40 }}
    >
      {/* Logo + brand */}
      <div className="px-5 py-5 flex items-center gap-3">
        <Logo variant="white" size={26} />
        <span
          className="text-xs font-medium rounded-full px-2 py-0.5 shrink-0"
          style={{
            background: 'rgba(255,255,255,0.08)',
            color: 'rgba(255,255,255,0.5)',
            fontFamily: 'var(--font-dm-sans)',
          }}
        >
          Admin
        </span>
      </div>

      {/* Nav items */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon
          const active = isActive(item.href)
          const badge = getBadge(item)

          return (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 rounded-xl py-2.5 text-sm font-body cursor-pointer transition-all"
              style={{
                paddingLeft: active ? '10px' : '12px',
                paddingRight: '12px',
                color: active ? '#ffffff' : 'var(--text-2)',
                background: active ? 'var(--hawk-faint)' : 'transparent',
                borderLeft: active ? '2px solid var(--hawk-blue)' : '2px solid transparent',
              }}
              onMouseEnter={(e) => {
                if (!active) {
                  e.currentTarget.style.background = 'var(--bg-card)'
                  e.currentTarget.style.color = '#ffffff'
                }
              }}
              onMouseLeave={(e) => {
                if (!active) {
                  e.currentTarget.style.background = 'transparent'
                  e.currentTarget.style.color = 'var(--text-2)'
                }
              }}
            >
              <Icon size={16} style={{ flexShrink: 0 }} />
              <span className="flex-1">{item.label}</span>
              {badge !== null && (
                <span
                  className="text-[10px] font-semibold rounded-full px-1.5 py-0.5 min-w-[18px] text-center"
                  style={{
                    background: item.href === '/admin/bookings' ? 'var(--hawk-amber)' : 'var(--hawk-blue)',
                    color: item.href === '/admin/bookings' ? '#042C53' : '#ffffff',
                    fontFamily: 'var(--font-dm-sans)',
                  }}
                >
                  {badge}
                </span>
              )}
            </Link>
          )
        })}
      </nav>

      {/* Bottom */}
      <div className="px-5 py-5" style={{ borderTop: '1px solid var(--border)' }}>
        {userEmail && (
          <p
            className="text-xs truncate mb-2"
            style={{ color: 'var(--text-3)', fontFamily: 'var(--font-dm-sans)' }}
          >
            {userEmail}
          </p>
        )}
        <button
          onClick={handleSignOut}
          className="w-full flex items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm transition-all"
          style={{
            background: 'rgba(255,255,255,0.06)',
            color: 'rgba(255,255,255,0.6)',
            fontFamily: 'var(--font-dm-sans)',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(255,255,255,0.12)'
            e.currentTarget.style.color = '#ffffff'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'rgba(255,255,255,0.06)'
            e.currentTarget.style.color = 'rgba(255,255,255,0.6)'
          }}
        >
          <LogOut size={14} />
          Sign Out
        </button>
      </div>
    </aside>
  )
}
