'use client'

import Link from 'next/link'
import { CalendarCheck, MessageCircle, Check } from 'lucide-react'
import MagneticButton from '@/components/ui/MagneticButton'

const trust = [
  'No commitment required',
  'Free diagnosis on most repairs',
  '2 hour response guarantee',
]

export default function CTABanner() {
  return (
    <section
      className="py-32 relative overflow-hidden bg-noise"
      style={{ backgroundColor: '#042C53' }}
    >
      {/* Dot grid */}
      <div className="absolute inset-0 bg-dot-grid bg-dot-28" style={{ opacity: 0.25 }} />
      {/* Top glow line */}
      <div className="absolute top-0 inset-x-0 h-px" style={{ background: 'linear-gradient(to right, transparent, rgba(24,95,165,0.5), transparent)' }} />
      {/* Bottom glow line */}
      <div className="absolute bottom-0 inset-x-0 h-px" style={{ background: 'linear-gradient(to right, transparent, rgba(239,159,39,0.3), transparent)' }} />
      {/* Center glow blob */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full blur-3xl" style={{ backgroundColor: 'rgba(24,95,165,0.12)' }} />

      <div className="wrap relative z-10 text-center">
        <span className="badge-blue mb-6 inline-flex mx-auto">🚀 Ready when you are</span>

        <h2
          className="h-section text-5xl md:text-6xl text-white"
          style={{ fontFamily: 'var(--font-syne)', fontWeight: 700 }}
        >
          Ready to get started?
        </h2>
        <p
          className="text-grad-amber text-4xl md:text-5xl mt-1"
          style={{ fontFamily: 'var(--font-syne)', fontWeight: 700 }}
        >
          Let&apos;s fix it today.
        </p>

        <p className="t-muted max-w-lg mx-auto mt-4">
          Book online or reach us directly. We respond within 2 hours.
        </p>

        <div className="mt-10 flex justify-center gap-4 flex-wrap">
          <Link href="/booking">
            <MagneticButton className="btn-amber btn-lg">
              <CalendarCheck size={18} />
              Book a Service
            </MagneticButton>
          </Link>
          <a
            href="https://wa.me/919500618899?text=Hi+HawkLab%2C+I+need+IT+support."
            target="_blank"
            rel="noopener noreferrer"
          >
            <MagneticButton className="btn-dark btn-lg">
              <MessageCircle size={18} />
              Chat on WhatsApp
            </MagneticButton>
          </a>
        </div>

        <div className="mt-10 flex justify-center gap-8 flex-wrap">
          {trust.map((t) => (
            <span key={t} className="text-xs flex items-center gap-1.5" style={{ color: 'rgba(255,255,255,0.4)' }}>
              <Check size={12} style={{ color: 'rgba(74,222,128,0.6)' }} />
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}


