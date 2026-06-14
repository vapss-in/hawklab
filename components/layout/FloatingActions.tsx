'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronUp, MessageCircle } from 'lucide-react'

export default function FloatingActions() {
  const [showScrollTop, setShowScrollTop] = useState(false)
  const [showTooltip, setShowTooltip] = useState(false)

  useEffect(() => {
    function onScroll() {
      setShowScrollTop(window.scrollY > 400)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {/* Scroll to top */}
      <AnimatePresence initial={false}>
        {showScrollTop && (
          <motion.button
            key="scroll-top"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Scroll to top"
            className="flex items-center justify-center rounded-full transition-colors"
            style={{
              width: 44,
              height: 44,
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              color: 'var(--text-2)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'var(--hawk-blue)'
              e.currentTarget.style.color = 'var(--hawk-blue)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'var(--border)'
              e.currentTarget.style.color = 'var(--text-2)'
            }}
          >
            <ChevronUp size={18} />
          </motion.button>
        )}
      </AnimatePresence>

      {/* WhatsApp FAB */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 2 }}
        className="relative"
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
      >
        {/* Pulsing ring */}
        <span
          className="absolute inset-0 rounded-full pointer-events-none"
          style={{ background: 'rgba(37,211,102,0.3)', animation: 'pingSlowCustom 2s cubic-bezier(0,0,0.2,1) infinite' }}
          aria-hidden="true"
        />

        {/* Tooltip */}
        <AnimatePresence initial={false}>
          {showTooltip && (
            <motion.div
              initial={{ opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 8 }}
              transition={{ duration: 0.15 }}
              className="absolute right-16 top-1/2 -translate-y-1/2 card px-3 py-2 text-xs text-white whitespace-nowrap pointer-events-none"
              style={{ fontFamily: 'var(--font-dm-sans)' }}
            >
              Chat on WhatsApp
            </motion.div>
          )}
        </AnimatePresence>

        <a
          href="https://wa.me/919500618899?text=Hi+HawkLab%2C+I+need+IT+support."
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="relative flex items-center justify-center rounded-full text-white transition-colors"
          style={{ width: 56, height: 56, background: '#16a34a' }}
          onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = '#15803d' }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = '#16a34a' }}
        >
          <MessageCircle size={24} />
        </a>
      </motion.div>

      <style>{`
        @keyframes pingSlowCustom {
          0%, 100% { transform: scale(1); opacity: 0.6; }
          50% { transform: scale(1.4); opacity: 0; }
        }
      `}</style>
    </div>
  )
}
