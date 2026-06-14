'use client'

import Link from 'next/link'
import { Github, Linkedin, Twitter, Phone, Mail, MapPin, ChevronRight, MessageCircle } from 'lucide-react'
import Logo from '@/components/ui/Logo'

const services = [
  { label: 'Hardware Sales',      href: '/services/hardware-sales' },
  { label: 'Laptop Repair',       href: '/services/laptop-repair' },
  { label: 'IT Support & AMC',    href: '/services/it-support-amc' },
  { label: 'Software Development',href: '/services/software-development' },
  { label: 'Website Development', href: '/services/website-development' },
  { label: 'CRM & E-commerce',    href: '/services/crm-ecommerce-development' },
  { label: 'Automation & AI',     href: '/services/automation-ai' },
  { label: 'Cloud & Networking',  href: '/services/cloud-networking' },
  { label: 'CCTV & Intercom',     href: '/services/cctv-intercom' },
  { label: 'Server Setup',        href: '/services/server-setup' },
]

const company = [
  { label: 'About',               href: '/about' },
  { label: 'Blog',                href: '/blog' },
  { label: 'Portfolio',           href: 'https://vaishal.hawklab.in' },
  { label: 'Contact',             href: '/contact' },
  { label: 'Book a Service',      href: '/booking' },
  { label: 'Freelancer Network',  href: '/about#freelancer' },
  { label: 'Privacy Policy',      href: '/privacy' },
  { label: 'Terms',               href: '/terms' },
]

const socials = [
  { icon: Github,   href: 'https://github.com/hawklab-in',            label: 'GitHub' },
  { icon: Linkedin, href: 'https://linkedin.com/company/hawklab-in',  label: 'LinkedIn' },
  { icon: Twitter,  href: 'https://twitter.com/hawklab_in',           label: 'Twitter' },
]

export default function Footer() {
  return (
    <footer style={{ backgroundColor: '#0A0D13' }}>
      {/* Top accent line */}
      <div
        className="h-px w-full"
        style={{ background: 'linear-gradient(to right, transparent, #185FA5, transparent)' }}
      />

      <div className="wrap py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-12">

          {/* ── Col 1: Brand ── */}
          <div>
            <Logo variant="white" size={32} />
            <p className="text-sm mt-5 leading-relaxed" style={{ color: 'var(--text-2)' }}>
              Sharp Tech. Swift Solutions.
            </p>
            <p className="text-sm mt-2 leading-relaxed" style={{ color: 'rgba(255,255,255,0.45)' }}>
              Full-service IT solutions for individuals, businesses and enterprises across India.
            </p>
            <div className="flex items-center gap-2 mt-5">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex items-center justify-center w-[34px] h-[34px] rounded-xl transition-colors duration-200"
                  style={{
                    border: '1px solid var(--border)',
                    backgroundColor: 'var(--bg-card)',
                    color: 'var(--text-2)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = '#185FA5'
                    e.currentTarget.style.color = '#ffffff'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'var(--border)'
                    e.currentTarget.style.color = 'var(--text-2)'
                  }}
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* ── Col 2: Services ── */}
          <div>
            <h3 className="t-label mb-5">Services</h3>
            <ul className="space-y-2.5">
              {services.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="group flex items-center gap-1 text-sm transition-colors duration-200"
                    style={{ color: 'rgba(255,255,255,0.5)' }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = '#ffffff')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.5)')}
                  >
                    <ChevronRight
                      size={12}
                      className="opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all duration-200"
                    />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Col 3: Company ── */}
          <div>
            <h3 className="t-label mb-5">Company</h3>
            <ul className="space-y-2.5">
              {company.map(({ label, href }) => {
                const isExternal = href.startsWith('http')
                return (
                  <li key={href}>
                    {isExternal ? (
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center gap-1 text-sm transition-colors duration-200"
                        style={{ color: 'rgba(255,255,255,0.5)' }}
                        onMouseEnter={(e) => (e.currentTarget.style.color = '#ffffff')}
                        onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.5)')}
                      >
                        <ChevronRight
                          size={12}
                          className="opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all duration-200"
                        />
                        {label}
                      </a>
                    ) : (
                      <Link
                        href={href}
                        className="group flex items-center gap-1 text-sm transition-colors duration-200"
                        style={{ color: 'rgba(255,255,255,0.5)' }}
                        onMouseEnter={(e) => (e.currentTarget.style.color = '#ffffff')}
                        onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.5)')}
                      >
                        <ChevronRight
                          size={12}
                          className="opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all duration-200"
                        />
                        {label}
                      </Link>
                    )}
                  </li>
                )
              })}
            </ul>
          </div>

          {/* ── Col 4: Contact ── */}
          <div>
            <h3 className="t-label mb-5">Contact</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="tel:+919500618899"
                  className="flex items-center gap-3 text-sm transition-colors duration-200"
                  style={{ color: 'rgba(255,255,255,0.6)' }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = '#ffffff')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.6)')}
                >
                  <Phone size={14} style={{ color: '#185FA5' }} />
                  +91 95006 18899
                </a>
              </li>
              <li>
                <a
                  href="mailto:support@hawklab.in"
                  className="flex items-center gap-3 text-sm transition-colors duration-200"
                  style={{ color: 'rgba(255,255,255,0.6)' }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = '#ffffff')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.6)')}
                >
                  <Mail size={14} style={{ color: '#185FA5' }} />
                  support@hawklab.in
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm" style={{ color: 'rgba(255,255,255,0.6)' }}>
                <MapPin size={14} style={{ color: '#EF9F27' }} />
                Coimbatore, Tamil Nadu
              </li>
            </ul>
            <a
              href="https://wa.me/919500618899?text=Hi+HawkLab%2C+I+need+IT+support."
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 w-full flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-medium text-white transition-opacity hover:opacity-90"
              style={{ backgroundColor: '#16a34a' }}
            >
              <MessageCircle size={16} />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t" style={{ borderColor: 'var(--border)' }}>
        <div className="wrap flex flex-col sm:flex-row items-center justify-between gap-2 py-5 text-xs" style={{ color: 'var(--text-3)' }}>
          <span>© 2026 HawkLab · All rights reserved.</span>
          <span>hawklab.in</span>
          <span>Built in Coimbatore 🇮🇳</span>
        </div>
      </div>
    </footer>
  )
}
