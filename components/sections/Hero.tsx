'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { CalendarCheck, Play, ChevronRight, Users } from 'lucide-react'
import TypeWriter from '@/components/ui/TypeWriter'
import MagneticButton from '@/components/ui/MagneticButton'
import AnimatedCounter from '@/components/ui/AnimatedCounter'
import ServiceIcon from '@/components/ui/ServiceIcon'

const fw: React.CSSProperties = { fontFamily: 'var(--font-syne)', fontWeight: 700 }

const techLabels = [
  'Windows', 'Linux', 'AWS', 'Azure', 'Cisco', 'HP',
  'Dell', 'VMware', 'Hikvision', 'Tally', 'Google Workspace', 'Microsoft 365',
]

const metrics = [
  { target: 100, suffix: '+', label: 'Devices Repaired' },
  { target: 5,   suffix: '+', label: 'Years Experience' },
  { target: 50,  suffix: '+', label: 'Happy Clients' },
]

const tickets = [
  { slug: 'laptop-repair',  desc: 'Laptop repair — Coimbatore',   badge: <span className="badge-amber text-[10px]">In Progress</span> },
  { slug: 'cloud-networking', desc: 'Network setup — Client Office', badge: <span className="badge-green text-[10px]">Resolved</span> },
  { slug: 'cctv-intercom',  desc: 'CCTV install — 4 cameras',     badge: <span className="badge-blue text-[10px]">Scheduled</span> },
]

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay },
})

export default function Hero() {
  return (
    <section className="relative overflow-hidden" style={{ minHeight: '100svh' }}>
      {/* ── Background layers ── */}
      <div className="absolute inset-0 bg-hero" />
      <div className="absolute inset-0 bg-dot-grid bg-dot-28" style={{ opacity: 0.4 }} />
      <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full blur-3xl animate-float pointer-events-none" style={{ backgroundColor: 'rgba(24,95,165,0.10)', willChange: 'transform' }} />
        <div className="absolute bottom-1/3 left-[8%] w-64 h-64 rounded-full blur-3xl animate-float-delayed pointer-events-none" style={{ backgroundColor: 'rgba(239,159,39,0.07)', willChange: 'transform' }} />
      <div className="absolute top-16 inset-x-0 h-px" style={{ background: 'linear-gradient(to right, transparent, rgba(24,95,165,0.30), transparent)' }} />

      {/* ── Floating Dashboard Widget ── */}
      <div className="absolute right-8 top-36 hidden xl:block animate-float" style={{ zIndex: 20, willChange: 'transform', pointerEvents: 'auto' }}>
        <div className="card-glass w-72 p-5 rounded-2xl">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse-slow" />
            <span className="text-xs" style={{ color: 'var(--text-2)' }}>Live Dashboard</span>
          </div>
          {tickets.map(({ slug, desc, badge }, i) => (
            <div
              key={slug}
              className="flex items-center gap-3 py-2"
              style={{ borderBottom: i < tickets.length - 1 ? '1px solid var(--border)' : 'none' }}
            >
              <div className="icon-sm icon-blue">
                <ServiceIcon slug={slug} iconSize={14} />
              </div>
              <span className="flex-1 text-xs text-[var(--text)]">{desc}</span>
              {badge}
            </div>
          ))}
          <p className="text-xs mt-3" style={{ color: 'var(--text-3)' }}>3 open tickets · 12 today</p>
        </div>
      </div>

      {/* ── Main content ── */}
      <div className="wrap relative z-10 pt-40 pb-24 flex flex-col items-center text-center">

        {/* 1. Announcement pill */}
        <motion.div {...fade(0)}>
          <span
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs mb-8"
            style={{
              border: '1px solid rgba(24,95,165,0.3)',
              backgroundColor: 'rgba(24,95,165,0.1)',
              backdropFilter: 'blur(8px)',
              color: 'var(--hawk-blue)',
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse-slow" />
            Available for projects · Coimbatore, TN
            <ChevronRight size={12} />
          </span>
        </motion.div>

        {/* 2. H1 */}
        <motion.h1
            className="h-hero text-4xl sm:text-5xl md:text-7xl lg:text-8xl mt-2"
          style={{ letterSpacing: '-0.04em' }}
          {...fade(0.1)}
        >
          <span className="text-[var(--text)] block">Sharp Tech.</span>
          <span className="text-grad-amber block mt-1">Swift Solutions.</span>
        </motion.h1>

        {/* 3. Typewriter line */}
          <motion.p className="t-muted text-base sm:text-lg md:text-xl mt-6 max-w-2xl px-2" {...fade(0.2)}>
          We handle{' '}
          <TypeWriter
            words={['Laptop Repairs', 'Server Setup', 'IT Support', 'CCTV Installation', 'Software Dev', 'Automation & AI']}
          />{' '}
          — fast.
        </motion.p>

        {/* 4. CTAs */}
        <motion.div className="flex gap-4 justify-center flex-wrap mt-10" {...fade(0.3)}>
          <Link href="/booking">
            <MagneticButton className="btn-amber btn-lg">
              <CalendarCheck size={18} />
              Book a Service
            </MagneticButton>
          </Link>
          <Link href="/services">
            <MagneticButton className="btn-ghost btn-lg">
              <Play size={18} />
              View Services
            </MagneticButton>
          </Link>
          <Link href="/partner">
            <MagneticButton className="btn-dark btn-lg">
              <Users size={18} />
              Join HawkLab
            </MagneticButton>
          </Link>
        </motion.div>

        {/* 5. Trust metrics */}
        <motion.div className="flex justify-center gap-10 mt-14 flex-wrap" {...fade(0.4)}>
          {metrics.map(({ target, suffix, label }, i) => (
            <div key={label} className="flex items-center gap-10">
              <div className="flex flex-col items-center gap-1">
                <span className="h-section text-3xl text-[var(--text)]" style={fw}>
                  <AnimatedCounter target={target} suffix={suffix} />
                </span>
                <span className="t-muted text-xs">{label}</span>
              </div>
              {i < metrics.length - 1 && (
                <div className="hidden md:block h-10 w-px" style={{ backgroundColor: 'var(--border)' }} />
              )}
            </div>
          ))}
          <div className="flex items-center gap-10">
            <div className="hidden md:block h-10 w-px" style={{ backgroundColor: 'var(--border)' }} />
            <div className="flex flex-col items-center gap-1">
              <span className="text-grad-blue text-3xl" style={{ ...fw, fontFamily: 'var(--font-syne)' }}>24/7</span>
              <span className="t-muted text-xs">Support</span>
            </div>
          </div>
        </motion.div>

        {/* 6. Tech marquee */}
        <motion.div className="mt-16 w-full" {...fade(0.6)}>
          <p className="text-xs uppercase tracking-widest mb-6" style={{ color: 'var(--text-3)' }}>
            Trusted tools &amp; technologies
          </p>
          <div className="relative overflow-hidden">
            <div
              className="flex gap-3"
              style={{ animation: 'marqueeScroll 30s linear infinite', width: 'max-content' }}
            >
              {[...techLabels, ...techLabels].map((label, i) => (
                <span
                  key={i}
                  className="card flex items-center gap-2 px-4 py-2 rounded-xl text-xs flex-shrink-0"
                  style={{ color: 'var(--text-2)' }}
                >
                  {label}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Marquee keyframe — injected once */}
      <style>{`
        @keyframes marqueeScroll {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  )
}
